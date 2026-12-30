import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { safeJsonParse } from "@/lib/utils";
import { InterviewPrepClient } from "@/components/InterviewPrepClient";

export const dynamic = "force-dynamic";

export default async function InterviewsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const sp = await searchParams;
  const [questions, user] = await Promise.all([
    prisma.interviewQuestion.findMany({
      where: { published: true },
      orderBy: [{ category: "asc" }, { difficulty: "asc" }],
    }),
    getCurrentUser(),
  ]);

  const attempts = user
    ? await prisma.mockInterviewAttempt.findMany({
        where: { userId: user.id },
        orderBy: { createdAt: "desc" },
        take: 15,
      })
    : [];

  const categories = Array.from(new Set(questions.map((q) => q.category)));

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 space-y-6">
      <div>
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-purple-400">Interview Readiness</span>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-white">Interview Preparation Centre</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-400">
          Review technical &amp; HR questions with plain-English analogies, code snippets, follow-up prompts, and timed mock interviews saved to your score history.
        </p>
      </div>

      <InterviewPrepClient
        categories={categories}
        initialCategory={sp.category || "All"}
        isLoggedIn={Boolean(user)}
        questions={questions.map((q) => ({
          id: q.id,
          slug: q.slug,
          category: q.category,
          difficulty: q.difficulty,
          question: q.question,
          detailedAnswer: q.detailedAnswer,
          simpleExplanation: q.simpleExplanation,
          practicalExample: q.practicalExample,
          codeExample: q.codeExample,
          codeLanguage: q.codeLanguage,
          followUps: safeJsonParse<Array<string | { question: string; answer: string }>>(q.followUpsJson, []),
        }))}
        attempts={attempts.map((a) => ({
          id: a.id,
          category: a.category,
          difficulty: a.difficulty,
          scorePercent: a.scorePercent,
          feedback: a.feedback,
          durationSec: a.durationSec,
          createdAt: a.createdAt.toISOString(),
        }))}
      />
    </div>
  );
}
