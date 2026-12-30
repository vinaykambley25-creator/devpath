import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser, logUserActivity } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const onboardingSchema = z.object({
  knowledgeLevel: z.enum(["complete_beginner", "basic", "intermediate", "advanced"]),
  isCompleteBeginner: z.boolean(),
  knownLanguages: z.array(z.string()).max(10),
  careerGoalSlug: z.string().min(2).max(80),
  dailyStudyHours: z.number().min(0.5).max(12),
  jobObjective: z.enum(["first_job", "upskill", "switch_career"]),
});

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Please sign in first" }, { status: 401 });

  try {
    const body = await req.json();
    const parsed = onboardingSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid onboarding selections" }, { status: 400 });
    }

    const track = await prisma.careerTrack.findUnique({ where: { slug: parsed.data.careerGoalSlug } });
    if (!track) {
      return NextResponse.json({ error: "Selected career track not found" }, { status: 404 });
    }

    const startingStage =
      parsed.data.knowledgeLevel === "complete_beginner"
        ? 1
        : parsed.data.knowledgeLevel === "basic"
          ? 2
          : parsed.data.knowledgeLevel === "intermediate"
            ? 6
            : 13;

    await prisma.userProfile.upsert({
      where: { userId: user.id },
      update: {
        knowledgeLevel: parsed.data.knowledgeLevel,
        isCompleteBeginner: parsed.data.isCompleteBeginner,
        knownLanguagesJson: JSON.stringify(parsed.data.knownLanguages),
        careerGoalSlug: track.slug,
        dailyStudyHours: parsed.data.dailyStudyHours,
        jobObjective: parsed.data.jobObjective,
        onboardingCompleted: true,
        currentStageOrder: startingStage,
      },
      create: {
        userId: user.id,
        knowledgeLevel: parsed.data.knowledgeLevel,
        isCompleteBeginner: parsed.data.isCompleteBeginner,
        knownLanguagesJson: JSON.stringify(parsed.data.knownLanguages),
        careerGoalSlug: track.slug,
        dailyStudyHours: parsed.data.dailyStudyHours,
        jobObjective: parsed.data.jobObjective,
        onboardingCompleted: true,
        currentStageOrder: startingStage,
      },
    });

    // Generate personalized initial goals if none exist yet
    const existingGoals = await prisma.learningSchedule.count({ where: { userId: user.id } });
    if (existingGoals === 0) {
      const today = new Date().toISOString().slice(0, 10);
      await prisma.learningSchedule.createMany({
        data: [
          {
            userId: user.id,
            title: `Study ${parsed.data.dailyStudyHours}h/day on ${track.shortName} path`,
            targetType: "daily",
            dueDate: today,
            targetCount: 1,
            currentCount: 0,
          },
          {
            userId: user.id,
            title: `Complete 3 core lessons starting at Stage ${String(startingStage).padStart(2, "0")}`,
            targetType: "weekly",
            dueDate: today,
            targetCount: 3,
            currentCount: 0,
          },
          {
            userId: user.id,
            title: `Pass 2 Coding Lab challenges & review Skill-Gap report`,
            targetType: "milestone",
            dueDate: today,
            targetCount: 2,
            currentCount: 0,
          },
        ],
      });
    }

    await logUserActivity(user.id, "onboarding_complete", 10, { track: track.slug });
    return NextResponse.json({ ok: true, trackSlug: track.slug, startingStage });
  } catch (err) {
    console.error("Onboarding error:", err);
    return NextResponse.json({ error: "Failed to save learning plan" }, { status: 500 });
  }
}
