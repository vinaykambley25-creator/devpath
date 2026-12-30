import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser, logUserActivity } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const submitSchema = z.object({
  quizId: z.string().min(1),
  answers: z.array(z.number().int().min(-1).max(10)),
  durationSec: z.number().min(0).max(7200).optional(),
});

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Sign in to submit quizzes and save scores" }, { status: 401 });

  try {
    const body = await req.json();
    const parsed = submitSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Invalid quiz payload" }, { status: 400 });

    const quiz = await prisma.quiz.findUnique({
      where: { id: parsed.data.quizId },
      include: { questions: { orderBy: { orderIndex: "asc" } } },
    });
    if (!quiz) return NextResponse.json({ error: "Quiz not found" }, { status: 404 });

    let correctCount = 0;
    const weakTags: string[] = [];
    const breakdown = quiz.questions.map((q, idx) => {
      const selected = parsed.data.answers[idx] ?? -1;
      const isCorrect = selected === q.correctIdx;
      if (isCorrect) correctCount += 1;
      else weakTags.push(q.topicTag);
      return {
        questionId: q.id,
        selected,
        correctIdx: q.correctIdx,
        isCorrect,
        explanation: q.explanation,
        topicTag: q.topicTag,
      };
    });

    const total = quiz.questions.length || 1;
    const percent = Math.round((correctCount / total) * 100);
    const passed = percent >= quiz.passScore;

    const attempt = await prisma.assessmentAttempt.create({
      data: {
        userId: user.id,
        quizId: quiz.id,
        score: correctCount,
        total,
        percent,
        passed,
        answersJson: JSON.stringify(parsed.data.answers),
        weakTagsJson: JSON.stringify(Array.from(new Set(weakTags))),
        durationSec: parsed.data.durationSec ?? 0,
      },
    });

    await logUserActivity(user.id, "quiz_attempt", 10, { quizSlug: quiz.slug, percent });
    return NextResponse.json({ attempt, breakdown, percent, passed, score: correctCount, total });
  } catch (err) {
    console.error("Quiz submit error:", err);
    return NextResponse.json({ error: "Unable to grade quiz" }, { status: 500 });
  }
}
