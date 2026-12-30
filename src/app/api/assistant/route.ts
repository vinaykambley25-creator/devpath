import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { safeJsonParse } from "@/lib/utils";
import {
  checkAiRateLimit,
  generateTutorReply,
  parseWeakTagsFromAttempts,
  type TutorContext,
} from "@/lib/ai-tutor";

const chatSchema = z.object({
  message: z.string().trim().min(1).max(2000),
  mode: z.enum(["tutor", "hint", "debug", "quiz", "interview"]).default("tutor"),
  lessonSlug: z.string().max(120).optional().nullable(),
  conversationId: z.string().max(120).optional().nullable(),
});

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Please sign in to chat with your personal tutor" }, { status: 401 });

  const limit = checkAiRateLimit(user.id);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Hourly tutor rate limit reached. Please pause briefly and review your notes." },
      { status: 429 }
    );
  }

  try {
    const body = await req.json();
    const parsed = chatSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Please enter a valid question (up to 2000 chars)." }, { status: 400 });
    }

    const [track, completedCount, attempts, lesson] = await Promise.all([
      prisma.careerTrack.findUnique({ where: { slug: user.profile?.careerGoalSlug || "full-stack-developer" } }),
      prisma.userProgress.count({ where: { userId: user.id, status: "completed" } }),
      prisma.assessmentAttempt.findMany({
        where: { userId: user.id },
        orderBy: { createdAt: "desc" },
        take: 10,
        select: { weakTagsJson: true },
      }),
      parsed.data.lessonSlug
        ? prisma.lesson.findUnique({
            where: { slug: parsed.data.lessonSlug },
            include: { content: true },
          })
        : Promise.resolve(null),
    ]);

    const context: TutorContext = {
      studentName: user.name.split(" ")[0] || user.name,
      knowledgeLevel: user.profile?.knowledgeLevel || "complete_beginner",
      careerTrackName: track?.name || "Full-Stack Developer",
      completedLessonsCount: completedCount,
      weakTags: parseWeakTagsFromAttempts(attempts),
      lesson: lesson?.content
        ? {
            slug: lesson.slug,
            title: lesson.title,
            summary: lesson.summary,
            beginnerExplanation: lesson.content.beginnerExplanation,
            intermediateExplanation: lesson.content.intermediateExplanation,
            advancedExplanation: lesson.content.advancedExplanation,
            terminology: safeJsonParse(lesson.content.terminologyJson, []),
            commonMistakes: safeJsonParse(lesson.content.commonMistakesJson, []),
            interviewQuestions: safeJsonParse(lesson.content.interviewQuestionsJson, []),
            syntaxBlock: lesson.content.syntaxBlock,
          }
        : null,
    };

    const { reply, provider } = await generateTutorReply({
      message: parsed.data.message,
      mode: parsed.data.mode,
      context,
    });

    let conversationId = parsed.data.conversationId || null;
    if (conversationId) {
      const owns = await prisma.aiConversation.findFirst({ where: { id: conversationId, userId: user.id } });
      if (!owns) conversationId = null;
    }
    if (!conversationId) {
      const created = await prisma.aiConversation.create({
        data: {
          userId: user.id,
          title: lesson ? `${lesson.title.slice(0, 42)} Tutor` : parsed.data.message.slice(0, 48),
          lessonSlug: lesson?.slug ?? null,
          careerTrackSlug: track?.slug ?? null,
        },
      });
      conversationId = created.id;
    }

    await prisma.aiMessage.createMany({
      data: [
        { conversationId, role: "user", content: parsed.data.message, mode: parsed.data.mode },
        { conversationId, role: "assistant", content: reply, mode: parsed.data.mode },
      ],
    });

    return NextResponse.json({
      conversationId,
      reply,
      provider,
      remainingQuota: limit.remaining,
    });
  } catch (err) {
    console.error("Assistant error:", err);
    return NextResponse.json({ error: "Tutor temporarily unavailable" }, { status: 500 });
  }
}

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const conversations = await prisma.aiConversation.findMany({
    where: { userId: user.id },
    orderBy: { updatedAt: "desc" },
    take: 15,
    include: { messages: { orderBy: { createdAt: "asc" } } },
  });
  return NextResponse.json({ conversations });
}
