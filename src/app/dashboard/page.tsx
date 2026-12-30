import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getLast7DayKeys, safeJsonParse, shortDayLabel } from "@/lib/utils";
import { computeSkillGapReport } from "@/lib/readiness";
import { DashboardCharts } from "@/components/DashboardCharts";
import {
  BookOpen,
  Code2,
  Flame,
  FolderGit2,
  Target,
  Award,
  ArrowRight,
  Compass,
  Sparkles,
  AlertTriangle,
} from "lucide-react";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/auth/login");

  const [
    track,
    allLessons,
    progress,
    attempts,
    submissions,
    projectProgress,
    goals,
    activityLogs,
    mocks,
  ] = await Promise.all([
    prisma.careerTrack.findUnique({ where: { slug: user.profile?.careerGoalSlug || "full-stack-developer" } }),
    prisma.lesson.findMany({
      where: { published: true },
      orderBy: [{ module: { course: { stage: { stageNumber: "asc" } } } }, { orderIndex: "asc" }],
      select: { id: true, slug: true, title: true, skillTagsJson: true, module: { select: { course: { select: { stage: { select: { stageNumber: true, title: true } } } } } } },
    }),
    prisma.userProgress.findMany({ where: { userId: user.id } }),
    prisma.assessmentAttempt.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      include: { quiz: { select: { title: true, category: true } } },
    }),
    prisma.exerciseSubmission.findMany({
      where: { userId: user.id },
      include: { exercise: { select: { id: true, category: true } } },
    }),
    prisma.userProjectProgress.findMany({ where: { userId: user.id } }),
    prisma.learningSchedule.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" }, take: 5 }),
    prisma.activityLog.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" }, take: 200 }),
    prisma.mockInterviewAttempt.findMany({ where: { userId: user.id } }),
  ]);

  const completedIds = new Set(progress.filter((p) => p.status === "completed").map((p) => p.lessonId));
  const revisionIds = progress.filter((p) => p.status === "needs_revision").map((p) => p.lessonId);
  const overallPct = allLessons.length > 0 ? Math.round((completedIds.size / allLessons.length) * 100) : 0;

  const nextLesson = allLessons.find((l) => !completedIds.has(l.id)) || allLessons[0];
  const passedExSet = new Set(submissions.filter((s) => s.passed).map((s) => s.exercise.id));
  const passedDsaSet = new Set(submissions.filter((s) => s.passed && s.exercise.category === "DSA").map((s) => s.exercise.id));
  const completedProjects = projectProgress.filter((p) => p.status === "completed").length;
  const totalMilestonesDone = projectProgress.reduce(
    (s, p) => s + safeJsonParse<string[]>(p.completedMilestonesJson, []).length,
    0
  );

  // Weekly activity from stored ActivityLog
  const last7 = getLast7DayKeys();
  const minByDay = new Map<string, number>();
  for (const log of activityLogs) {
    minByDay.set(log.dateKey, (minByDay.get(log.dateKey) || 0) + log.minutes);
  }
  const weeklyActivity = last7.map((k) => ({ day: shortDayLabel(k), minutes: minByDay.get(k) || 0 }));

  // Quiz averages & weak tags
  const quizScoresByTag: Record<string, number[]> = {};
  const weakTagSet = new Set<string>();
  for (const a of attempts) {
    if (!quizScoresByTag[a.quiz.category]) quizScoresByTag[a.quiz.category] = [];
    quizScoresByTag[a.quiz.category].push(a.percent);
    for (const tag of safeJsonParse<string[]>(a.weakTagsJson, [])) weakTagSet.add(tag);
  }

  const avgQuiz = attempts.length > 0 ? Math.round(attempts.reduce((s, a) => s + a.percent, 0) / attempts.length) : 0;
  const avgMock = mocks.length > 0 ? Math.round(mocks.reduce((s, m) => s + m.scorePercent, 0) / mocks.length) : 0;

  const readiness = computeSkillGapReport({
    completedLessonSlugs: allLessons.filter((l) => completedIds.has(l.id)).map((l) => l.slug),
    completedStageNumbers: Array.from(
      new Set(allLessons.filter((l) => completedIds.has(l.id)).map((l) => l.module.course.stage.stageNumber))
    ),
    stageSkillTags: allLessons.filter((l) => completedIds.has(l.id)).flatMap((l) => safeJsonParse<string[]>(l.skillTagsJson, [])),
    quizScoresByTag,
    passedExercisesCount: passedExSet.size,
    passedDsaExercisesCount: passedDsaSet.size,
    completedProjectsCount: completedProjects,
    totalProjectMilestonesDone: totalMilestonesDone,
    mockInterviewsCount: mocks.length,
    avgMockScore: avgMock,
    hasGithubUrl: Boolean(user.profile?.githubUrl),
    hasPortfolioUrl: Boolean(user.profile?.portfolioUrl),
    hasLinkedinUrl: Boolean(user.profile?.linkedinUrl),
  });

  const stageBars = readiness.domains.slice(0, 7).map((d) => ({ name: d.domain.split(" ")[0], score: d.score }));

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 space-y-8">
      {/* Greeting Banner */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold">
            <span className="rounded-full bg-blue-500/15 border border-blue-500/30 px-2.5 py-0.5 text-cyan-300">
              {track?.name || "Full-Stack Developer"}
            </span>
            <span className="rounded-full bg-amber-500/15 border border-amber-500/30 px-2.5 py-0.5 text-amber-200 inline-flex items-center gap-1">
              <Flame className="h-3 w-3" /> {user.profile?.streakDays || 0}-day streak
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            Welcome back, {user.name.split(" ")[0]}
          </h1>
          <p className="text-xs text-slate-400">
            Overall progress: <strong className="text-white">{completedIds.size}/{allLessons.length}</strong> core lessons ({overallPct}%) ·{" "}
            <strong className="text-cyan-300">{readiness.overallScore}%</strong> job readiness index.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {nextLesson && (
            <Link href={`/lessons/${nextLesson.slug}`} className="gradient-btn inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold text-white">
              Continue Learning <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
          <Link href="/guide" className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:border-cyan-500/50">
            <Compass className="h-3.5 w-3.5 text-cyan-400" /> Learning Guide
          </Link>
        </div>
      </div>

      {/* KPI Grid (100% Real Stored Data) */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Lessons Completed", val: `${completedIds.size}/${allLessons.length}`, sub: `${allLessons.length - completedIds.size} pending`, icon: BookOpen, color: "text-cyan-400" },
          { label: "Coding Challenges Passed", val: `${passedExSet.size}`, sub: `${submissions.length} total submissions`, icon: Code2, color: "text-blue-400" },
          { label: "Projects & Milestones", val: `${completedProjects} done`, sub: `${totalMilestonesDone} milestone(s) checked`, icon: FolderGit2, color: "text-purple-400" },
          { label: "Assessment Average", val: attempts.length > 0 ? `${avgQuiz}%` : "—", sub: `${attempts.length} quiz attempt(s)`, icon: Award, color: "text-emerald-400" },
        ].map((k) => {
          const Icon = k.icon;
          return (
            <div key={k.label} className="glass-card rounded-2xl p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-400">{k.label}</span>
                <Icon className={`h-4 w-4 ${k.color}`} />
              </div>
              <div className="mt-2 text-2xl font-extrabold text-white">{k.val}</div>
              <div className="mt-1 text-[11px] text-slate-500">{k.sub}</div>
            </div>
          );
        })}
      </div>

      {/* Progress Charts */}
      <DashboardCharts weeklyActivity={weeklyActivity} stageBars={stageBars} />

      {/* Goals, Next Lesson & Weak Topics */}
      <div className="grid gap-5 lg:grid-cols-3">
        <div className="glass-card rounded-2xl p-6 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <Target className="h-4 w-4 text-cyan-400" /> Next Lesson Up
            </h2>
          </div>
          {nextLesson ? (
            <div className="space-y-3">
              <div className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
                <div className="text-[10px] uppercase tracking-wider text-cyan-300 font-bold">
                  Stage {String(nextLesson.module.course.stage.stageNumber).padStart(2, "0")} · {nextLesson.module.course.stage.title}
                </div>
                <div className="mt-1 text-sm font-bold text-white">{nextLesson.title}</div>
              </div>
              <Link href={`/lessons/${nextLesson.slug}`} className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:underline">
                Open Lesson Player <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            <p className="text-xs text-slate-400">All core lessons completed!</p>
          )}

          <div className="border-t border-slate-800 pt-4 space-y-2">
            <h3 className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
              <AlertTriangle className="h-3.5 w-3.5 text-amber-400" /> Weak Topics / Revision Queue
            </h3>
            {weakTagSet.size === 0 && revisionIds.length === 0 ? (
              <p className="text-[11px] text-slate-500">No weak topics flagged yet — take a quiz to get personalized revision tips.</p>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {Array.from(weakTagSet).map((t) => (
                  <span key={t} className="rounded-md border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[10px] text-amber-200">
                    Revise: {t}
                  </span>
                ))}
                {revisionIds.length > 0 && (
                  <span className="rounded-md border border-blue-500/30 bg-blue-500/10 px-2 py-0.5 text-[10px] text-blue-200">
                    {revisionIds.length} lesson(s) flagged
                  </span>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="glass-card rounded-2xl p-6 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-white">Active Learning Goals</h2>
            <Link href="/guide" className="text-[11px] text-cyan-300 hover:underline">Manage</Link>
          </div>
          {goals.length === 0 ? (
            <p className="text-xs text-slate-400">Add daily/weekly goals inside your Personal Learning Guide.</p>
          ) : (
            <div className="space-y-2">
              {goals.map((g) => (
                <div key={g.id} className="rounded-xl border border-slate-800 bg-slate-950/60 px-3.5 py-2.5 text-xs flex items-center justify-between gap-2">
                  <span className={g.completed ? "line-through text-slate-500" : "text-slate-200"}>{g.title}</span>
                  <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[9px] uppercase text-cyan-300 shrink-0">{g.targetType}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="glass-card rounded-2xl p-6 space-y-3">
          <h2 className="text-sm font-bold text-white flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-purple-400" /> Quick Career Actions
          </h2>
          <div className="space-y-2">
            {[
              { href: "/readiness", label: "Open Skill-Gap & Job Readiness Report" },
              { href: "/assistant", label: "Chat with Personal AI Tutor" },
              { href: "/interviews", label: "Launch Timed Mock Interview" },
              { href: "/lab", label: "Solve Daily DSA Challenge" },
              { href: "/projects", label: "Track Project Milestones" },
            ].map((a) => (
              <Link key={a.href} href={a.href} className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/60 px-3.5 py-2.5 text-xs text-slate-200 hover:border-cyan-500/40 transition">
                {a.label} <ArrowRight className="h-3.5 w-3.5 text-slate-500" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
