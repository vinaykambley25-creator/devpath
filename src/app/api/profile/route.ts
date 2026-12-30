import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const profileSchema = z.object({
  name: z.string().trim().min(2).max(80).optional(),
  bio: z.string().trim().max(500).optional(),
  githubUrl: z.string().trim().max(250).optional(),
  linkedinUrl: z.string().trim().max(250).optional(),
  portfolioUrl: z.string().trim().max(250).optional(),
  dailyStudyHours: z.number().min(0.5).max(12).optional(),
  careerGoalSlug: z.string().min(2).max(80).optional(),
});

export async function PATCH(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const body = await req.json();
    const parsed = profileSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid profile fields" }, { status: 400 });
    }

    if (parsed.data.name) {
      await prisma.user.update({ where: { id: user.id }, data: { name: parsed.data.name } });
    }

    const updateData: Record<string, unknown> = {};
    if (parsed.data.bio !== undefined) updateData.bio = parsed.data.bio;
    if (parsed.data.githubUrl !== undefined) updateData.githubUrl = parsed.data.githubUrl;
    if (parsed.data.linkedinUrl !== undefined) updateData.linkedinUrl = parsed.data.linkedinUrl;
    if (parsed.data.portfolioUrl !== undefined) updateData.portfolioUrl = parsed.data.portfolioUrl;
    if (parsed.data.dailyStudyHours !== undefined) updateData.dailyStudyHours = parsed.data.dailyStudyHours;

    if (parsed.data.careerGoalSlug) {
      const exists = await prisma.careerTrack.findUnique({ where: { slug: parsed.data.careerGoalSlug } });
      if (!exists) return NextResponse.json({ error: "Career track not found" }, { status: 404 });
      updateData.careerGoalSlug = exists.slug;
    }

    const profile = await prisma.userProfile.upsert({
      where: { userId: user.id },
      update: updateData,
      create: { userId: user.id, ...updateData },
    });

    return NextResponse.json({ ok: true, profile });
  } catch (err) {
    console.error("Profile update error:", err);
    return NextResponse.json({ error: "Unable to update profile" }, { status: 500 });
  }
}
