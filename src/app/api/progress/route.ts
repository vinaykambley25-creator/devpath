import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser, logUserActivity } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const progressSchema = z.object({
  lessonId: z.string().min(1),
  status: z.enum(["in_progress", "completed", "needs_revision"]).optional(),
  activeLevel: z.enum(["beginner", "intermediate", "advanced"]).optional(),
  checklistDone: z.array(z.string()).optional(),
  timeSpentMinutes: z.number().min(0).max(600).optional(),
});

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Sign in to save learning progress" }, { status: 401 });

  try {
    const body = await req.json();
    const parsed = progressSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid progress payload" }, { status: 400 });
    }

    const lesson = await prisma.lesson.findUnique({
      where: { id: parsed.data.lessonId },
      include: { module: { include: { course: { include: { stage: true } } } } },
    });
    if (!lesson) return NextResponse.json({ error: "Lesson not found" }, { status: 404 });

    const existing = await prisma.userProgress.findUnique({
      where: { userId_lessonId: { userId: user.id, lessonId: lesson.id } },
    });

    const nextStatus = parsed.data.status ?? existing?.status ?? "in_progress";
    const saved = await prisma.userProgress.upsert({
      where: { userId_lessonId: { userId: user.id, lessonId: lesson.id } },
      update: {
        status: nextStatus,
        activeLevel: parsed.data.activeLevel ?? existing?.activeLevel ?? "beginner",
        checklistDoneJson:
          parsed.data.checklistDone !== undefined
            ? JSON.stringify(parsed.data.checklistDone)
            : existing?.checklistDoneJson ?? "[]",
        timeSpentMinutes: parsed.data.timeSpentMinutes ?? existing?.timeSpentMinutes ?? 0,
        completedAt: nextStatus === "completed" ? existing?.completedAt ?? new Date() : null,
      },
      create: {
        userId: user.id,
        lessonId: lesson.id,
        status: nextStatus,
        activeLevel: parsed.data.activeLevel ?? "beginner",
        checklistDoneJson: JSON.stringify(parsed.data.checklistDone ?? []),
        timeSpentMinutes: parsed.data.timeSpentMinutes ?? 15,
        completedAt: nextStatus === "completed" ? new Date() : null,
      },
    });

    await prisma.userProfile.updateMany({
      where: { userId: user.id },
      data: {
        currentLessonId: lesson.id,
        currentStageOrder: lesson.module.course.stage.stageNumber,
      },
    });

    if (nextStatus === "completed" && existing?.status !== "completed") {
      await logUserActivity(user.id, "lesson_complete", lesson.estimatedMinutes, { lessonSlug: lesson.slug });
    }

    return NextResponse.json({ progress: saved });
  } catch (err) {
    console.error("Progress error:", err);
    return NextResponse.json({ error: "Failed to save progress" }, { status: 500 });
  }
}
