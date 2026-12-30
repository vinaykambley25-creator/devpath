import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { safeJsonParse } from "@/lib/utils";
import { computeSkillGapReport } from "@/lib/readiness";
import { Target, CheckCircle2, AlertTriangle, ArrowRight, ShieldAlert } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function ReadinessPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/auth/login");

  const [progress, attempts, submissions, projectProg, mocks] = await Promise.all([
    prisma.userProgress.findMany({
      where: { userId: user.id, status: "completed" },
      include: { lesson: { select: { slug: true, skillTagsJson: true, module: { select: { course: { select: { stage: { select: { stageNumber: true } } } } } } } } },
    }),
    prisma.assessmentAttempt.findMany({
      where: { userId: user.id },
      include: { quiz: { select: { category: true } } },
    }),
    prisma.exerciseSubmission.findMany({
      where: { userId: user.id, passed: true },
      include: { exercise: { select: { id: true, category: true } } },
    }),
    prisma.userProjectProgress.findMany({ where: { userId: user.id } }),
    prisma.mockInterviewAttempt.findMany({ where: { userId: user.id } }),
  ]);

  const quizScoresByTag: Record<string, number[]> = {};
  for (const a of attempts) {
    const key = a.quiz.category;
    if (!quizScoresByTag[key]) quizScoresByTag[key] = [];
    quizScoresByTag[key].push(a.percent);
  }

  const uniquePassedEx = new Set(submissions.map((s) => s.exercise.id));
  const uniqueDsaEx = new Set(submissions.filter((s) => s.exercise.category === "DSA").map((s) => s.exercise.id));
  const totalMilestonesDone = projectProg.reduce(
    (sum, p) => sum + safeJsonParse<string[]>(p.completedMilestonesJson, []).length,
    0
  );
  const completedProjectsCount = projectProg.filter((p) => p.status === "completed").length;
  const avgMockScore =
    mocks.length > 0 ? Math.round(mocks.reduce((s, m) => s + m.scorePercent, 0) / mocks.length) : 0;

  const report = computeSkillGapReport({
    completedLessonSlugs: progress.map((p) => p.lesson.slug),
    completedStageNumbers: Array.from(new Set(progress.map((p) => p.lesson.module.course.stage.stageNumber))),
    stageSkillTags: progress.flatMap((p) => safeJsonParse<string[]>(p.lesson.skillTagsJson, [])),
    quizScoresByTag,
    passedExercisesCount: uniquePassedEx.size,
    passedDsaExercisesCount: uniqueDsaEx.size,
    completedProjectsCount,
    totalProjectMilestonesDone: totalMilestonesDone,
    mockInterviewsCount: mocks.length,
    avgMockScore,
    hasGithubUrl: Boolean(user.profile?.githubUrl),
    hasPortfolioUrl: Boolean(user.profile?.portfolioUrl),
    hasLinkedinUrl: Boolean(user.profile?.linkedinUrl),
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">Honest Evaluation</span>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-white">Job Readiness &amp; Skill-Gap Centre</h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Calculated directly from your stored DEVPATH lessons, quiz scores, coding lab passes, project milestones, and mock interviews.
          </p>
        </div>
        <div className="glass-card rounded-2xl px-6 py-4 text-center shrink-0">
          <div className="text-[11px] uppercase tracking-wider text-slate-400">Overall Readiness</div>
          <div className="text-3xl font-extrabold gradient-text">{report.overallScore}%</div>
        </div>
      </div>

      <div className="rounded-2xl border border-amber-500/25 bg-amber-500/5 p-4 flex items-start gap-3 text-xs text-amber-100">
        <ShieldAlert className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
        <p>
          <strong>Important note:</strong> Completing DEVPATH builds real, verifiable engineering foundations — it does <strong>not</strong> guarantee employment. Use this report to close real skill gaps before applying.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="glass-card rounded-2xl p-5">
          <div className="text-xs text-emerald-300 font-semibold">Strong Domains</div>
          <div className="text-2xl font-extrabold text-white mt-1">{report.strongCount}</div>
        </div>
        <div className="glass-card rounded-2xl p-5">
          <div className="text-xs text-blue-300 font-semibold">Developing Domains</div>
          <div className="text-2xl font-extrabold text-white mt-1">{report.developingCount}</div>
        </div>
        <div className="glass-card rounded-2xl p-5">
          <div className="text-xs text-rose-300 font-semibold">Needs Focus</div>
          <div className="text-2xl font-extrabold text-white mt-1">{report.missingCount}</div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {report.domains.map((d) => (
          <div key={d.domain} className="glass-card rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-sm font-bold text-white">
                <Target className="h-4 w-4 text-cyan-400" /> {d.domain}
              </h2>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold border ${
                  d.status === "Strong"
                    ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                    : d.status === "Developing"
                      ? "border-blue-500/40 bg-blue-500/15 text-blue-300"
                      : "border-rose-500/40 bg-rose-500/15 text-rose-300"
                }`}
              >
                {d.status} · {d.score}%
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
              <div
                className={`anim-bar-fill h-full rounded-full ${
                  d.status === "Strong" ? "bg-emerald-400" : d.status === "Developing" ? "bg-blue-400" : "bg-rose-400"
                }`}
                style={{ width: `${d.score}%` }}
              />
            </div>
            <div className="text-[11px] text-slate-400">Evidence: {d.evidence}</div>
            <p className="text-xs text-slate-300">{d.recommendation}</p>
            {d.recommendedLessonSlug && (
              <Link href={`/lessons/${d.recommendedLessonSlug}`} className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-300 hover:underline">
                Revise recommended lesson <ArrowRight className="h-3 w-3" />
              </Link>
            )}
          </div>
        ))}
      </div>

      {/* Job-Readiness Checklist */}
      <div className="glass-card rounded-2xl p-6 space-y-3">
        <h2 className="text-base font-bold text-white">Pre-Application Job-Readiness Checklist</h2>
        <div className="grid gap-2.5 sm:grid-cols-2 text-xs">
          {[
            { done: progress.length >= 4, label: "Completed core foundation lessons" },
            { done: uniquePassedEx.size >= 3, label: "Passed at least 3 Coding Lab challenges" },
            { done: totalMilestonesDone >= 2, label: "Completed real project milestones" },
            { done: Boolean(user.profile?.githubUrl), label: "Added GitHub profile link" },
            { done: Boolean(user.profile?.linkedinUrl), label: "Added LinkedIn profile link" },
            { done: Boolean(user.profile?.portfolioUrl), label: "Added deployed portfolio link" },
            { done: mocks.length >= 1, label: "Completed at least 1 timed mock interview" },
            { done: attempts.length >= 2, label: "Completed 2+ knowledge assessments" },
          ].map((c) => (
            <div key={c.label} className="flex items-center gap-2.5 rounded-xl border border-slate-800 bg-slate-950/60 px-4 py-3">
              {c.done ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
              ) : (
                <AlertTriangle className="h-4 w-4 text-amber-400 shrink-0" />
              )}
              <span className={c.done ? "text-emerald-200" : "text-slate-300"}>{c.label}</span>
            </div>
          ))}
        </div>
        <div className="pt-2">
          <Link href="/profile" className="text-xs font-semibold text-cyan-300 hover:underline">
            Update GitHub / LinkedIn / Portfolio links in Profile →
          </Link>
        </div>
      </div>
    </div>
  );
}
