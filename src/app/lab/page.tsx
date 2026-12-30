import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { safeJsonParse } from "@/lib/utils";
import { CodingLabClient } from "@/components/CodingLabClient";

export const dynamic = "force-dynamic";

export default async function CodingLabPage() {
  const [exercises, user] = await Promise.all([
    prisma.codeExercise.findMany({
      where: { published: true },
      orderBy: { orderIndex: "asc" },
    }),
    getCurrentUser(),
  ]);

  const passedRows = user
    ? await prisma.exerciseSubmission.findMany({
        where: { userId: user.id, passed: true },
        select: { exerciseId: true },
      })
    : [];
  const solvedSet = new Set(passedRows.map((p) => p.exerciseId));

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 space-y-6">
      <div>
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">Practice Inside DEVPATH</span>
        <h1 className="mt-1.5 text-3xl font-extrabold text-white">In-Platform Coding Laboratory</h1>
        <p className="mt-1 text-sm text-slate-400">
          Solve beginner, debugging, SQL, Python, HTML, and DSA challenges inside an isolated browser sandbox with hints and test cases.
        </p>
      </div>

      <CodingLabClient
        isLoggedIn={Boolean(user)}
        exercises={exercises.map((ex) => ({
          id: ex.id,
          slug: ex.slug,
          title: ex.title,
          description: ex.description,
          language: ex.language,
          difficulty: ex.difficulty,
          category: ex.category,
          starterCode: ex.starterCode,
          solutionCode: ex.solutionCode,
          hints: safeJsonParse(ex.hintsJson, []),
          testCases: safeJsonParse(ex.testCasesJson, []),
          explanation: ex.explanation,
          solved: solvedSet.has(ex.id),
        }))}
      />
    </div>
  );
}
