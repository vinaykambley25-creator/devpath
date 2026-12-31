import crypto from "crypto";
import { cookies } from "next/headers";
import { prisma } from "./prisma";

export const SESSION_COOKIE_NAME = "devpath_session";
const SESSION_DAYS = 14;

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(":");
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  if (!salt || !keyHex) return false;
  try {
    const derived = crypto.scryptSync(password, salt, 64);
    const stored = Buffer.from(keyHex, "hex");
    if (derived.length !== stored.length) return false;
    return crypto.timingSafeEqual(derived, stored);
  } catch {
    return false;
  }
}

export function hashSessionToken(token: string): string {
  const secret = process.env.SESSION_SECRET || "devpath-dev-secret-change-in-production";
  return crypto.createHmac("sha256", secret).update(token).digest("hex");
}

export async function createSession(userId: string) {
  const rawToken = crypto.randomBytes(32).toString("base64url");
  const tokenHash = hashSessionToken(rawToken);
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);

  await prisma.session.create({
    data: {
      userId,
      tokenHash,
      expiresAt,
    },
  });

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE_NAME, rawToken, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: expiresAt,
  });

  return { token: rawToken, expiresAt };
}

export async function destroySession() {
  const cookieStore = await cookies();
  const rawToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (rawToken) {
    const tokenHash = hashSessionToken(rawToken);
    await prisma.session.deleteMany({ where: { tokenHash } });
  }
  cookieStore.set(SESSION_COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    expires: new Date(0),
  });
}

export interface SafeUser {
  id: string;
  email: string;
  name: string;
  role: string;
  profile: {
    knowledgeLevel: string;
    isCompleteBeginner: boolean;
    knownLanguagesJson: string;
    careerGoalSlug: string;
    dailyStudyHours: number;
    jobObjective: string;
    onboardingCompleted: boolean;
    currentStageOrder: number;
    currentLessonId: string | null;
    streakDays: number;
    longestStreak: number;
    lastActiveDate: string | null;
    bio: string;
    githubUrl: string;
    linkedinUrl: string;
    portfolioUrl: string;
  } | null;
}

export async function getCurrentUser(): Promise<SafeUser | null> {
  if (process.env.STATIC_EXPORT === "1") return null;
  const cookieStore = await cookies();
  const rawToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  if (!rawToken) return null;

  const tokenHash = hashSessionToken(rawToken);
  const session = await prisma.session.findUnique({
    where: { tokenHash },
    include: {
      user: {
        select: {
          id: true,
          email: true,
          name: true,
          role: true,
          profile: {
            select: {
              knowledgeLevel: true,
              isCompleteBeginner: true,
              knownLanguagesJson: true,
              careerGoalSlug: true,
              dailyStudyHours: true,
              jobObjective: true,
              onboardingCompleted: true,
              currentStageOrder: true,
              currentLessonId: true,
              streakDays: true,
              longestStreak: true,
              lastActiveDate: true,
              bio: true,
              githubUrl: true,
              linkedinUrl: true,
              portfolioUrl: true,
            },
          },
        },
      },
    },
  });

  if (!session) return null;
  if (session.expiresAt < new Date()) {
    await prisma.session.delete({ where: { id: session.id } }).catch(() => {});
    return null;
  }

  return session.user;
}

export async function requireUser(): Promise<SafeUser> {
  const user = await getCurrentUser();
  if (!user) {
    throw new Error("UNAUTHORIZED");
  }
  return user;
}

export async function requireAdmin(): Promise<SafeUser> {
  const user = await requireUser();
  if (user.role !== "ADMIN") {
    throw new Error("FORBIDDEN");
  }
  return user;
}

export async function logUserActivity(
  userId: string,
  actionType: string,
  minutes = 15,
  meta: Record<string, unknown> = {}
) {
  const todayKey = new Date().toISOString().slice(0, 10);
  await prisma.activityLog.create({
    data: {
      userId,
      actionType,
      minutes,
      dateKey: todayKey,
      metaJson: JSON.stringify(meta),
    },
  });

  const profile = await prisma.userProfile.findUnique({ where: { userId } });
  if (!profile) return;

  let nextStreak = profile.streakDays;
  if (profile.lastActiveDate !== todayKey) {
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    if (profile.lastActiveDate === yesterday) {
      nextStreak = Math.max(1, profile.streakDays + 1);
    } else {
      nextStreak = 1;
    }
  } else if (nextStreak === 0) {
    nextStreak = 1;
  }

  await prisma.userProfile.update({
    where: { userId },
    data: {
      lastActiveDate: todayKey,
      streakDays: nextStreak,
      longestStreak: Math.max(profile.longestStreak, nextStreak),
    },
  });
}
