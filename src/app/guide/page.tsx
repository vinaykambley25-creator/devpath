import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { safeJsonParse } from "@/lib/utils";
import { GuideGoalsClient } from "@/components/GuideGoalsClient";
import { Compass, ArrowRight, CheckCircle2, AlertTriangle, Code2 } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function PersonalGuidePage() {
  const user = await getCurrentUser();
  if (!user) redirect("/auth/login");

  const [track, allLessons, progress, attempts, goals] = await Promise.all([
    prisma.careerTrack.findUnique({ where: { slug: user.profile?.careerGoalSlug || "full-stack-developer" } }),
    prisma.lesson.findMany({
      where: { published: true },
      orderBy: [{ module: { course: { stage: { stageNumber: "asc" } } } }, { orderIndex: "asc" }],
      include: { module: { include: { course: { include: { stage: true } } } } },
    }),
    prisma.userProgress.findMany({ where: { userId: user.id } }),
    prisma.assessmentAttempt.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" }, take: 10 }),
    prisma.learningSchedule.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" } }),
  ]);

  const completedIds = new Set(progress.filter((p) => p.status === "completed").map((p) => p.lessonId));
  const completedLessons = allLessons.filter((l) => completedIds.has(l.id));
  const currentLesson = allLessons.find((l) => !completedIds.has(l.id)) || allLessons[0];
  const weakTags = Array.from(new Set(attempts.flatMap((a) => safeJsonParse<string[]>(a.weakTagsJson, []))));

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">Personal Learning Guide</span>
          <h1 className="mt-2 text-3xl font-extrabold text-white">Your Guided Roadmap, {user.name.split(" ")[0]}</h1>
          <p className="mt-1 text-sm text-slate-400">
            Track: <strong className="text-white">{track?.name}</strong> · Daily target:{" "}
            <strong className="text-cyan-300">{user.profile?.dailyStudyHours || 2}h/day</strong>
          </p>
        </div>
        <Link href="/onboarding" className="rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-200 hover:border-cyan-500/40 shrink-0">
          Update Preferences
        </Link>
      </div>

      {/* Clear 4-Question Guide Card */}
      {currentLesson && (
        <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-5 border border-blue-500/30">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-300">
            <Compass className="h-4 w-4" /> Your Current Focus Step
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
              <div className="text-[11px] font-bold text-blue-300 uppercase">What You Are Learning</div>
              <div className="mt-1 text-sm font-bold text-white">{currentLesson.title}</div>
              <p className="mt-1 text-xs text-slate-400">{currentLesson.summary}</p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
              <div className="text-[11px] font-bold text-purple-300 uppercase">Why It Matters</div>
              <p className="mt-1 text-xs text-slate-300 leading-relaxed">{currentLesson.module.course.stage.outcome}</p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
              <div className="text-[11px] font-bold text-emerald-300 uppercase">Prerequisites</div>
              <p className="mt-1 text-xs text-slate-300">
                {safeJsonParse<string[]>(currentLesson.prerequisitesJson, []).length === 0
                  ? "Zero prerequisites required — perfect starting point!"
                  : `Recommended first: ${safeJsonParse<string[]>(currentLesson.prerequisitesJson, []).join(", ")}`}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-950/60 p-4">
              <div className="text-[11px] font-bold text-amber-300 uppercase">Recommended Practical Work</div>
              <p className="mt-1 text-xs text-slate-300">
                Read Beginner → Intermediate levels, complete the lesson quiz, then solve a matching Coding Lab exercise.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link href={`/lessons/${currentLesson.slug}`} className="gradient-btn inline-flex items-center gap-2 rounded-xl px-6 py-2.5 text-xs font-bold text-white">
              Start / Resume This Lesson <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link href="/lab" className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-2.5 text-xs font-semibold text-slate-200 hover:border-cyan-500/40">
              <Code2 className="h-3.5 w-3.5 text-cyan-400" /> Open Coding Lab
            </Link>
          </div>
        </div>
      )}

      {/* Goals Manager */}
      <GuideGoalsClient initialGoals={goals} />

      {/* Completed & Revision Recommendations */}
      <div className="grid gap-5 md:grid-cols-2">
        <div className="glass-card rounded-2xl p-6 space-y-3">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" /> Completed History ({completedLessons.length})
          </h2>
          {completedLessons.length === 0 ? (
            <p className="text-xs text-slate-400">Your completed lessons will appear here as you finish them.</p>
          ) : (
            <div className="space-y-2">
              {completedLessons.map((l) => (
                <Link key={l.id} href={`/lessons/${l.slug}`} className="block rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-3.5 py-2.5 text-xs text-emerald-100 hover:border-emerald-400/50">
                  Stage {String(l.module.course.stage.stageNumber).padStart(2, "0")}: {l.title}
                </Link>
              ))}
            </div>
          )}
        </div>

        <div className="glass-card rounded-2xl p-6 space-y-3">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-amber-400" /> Revision Recommendations
          </h2>
          {weakTags.length === 0 ? (
            <p className="text-xs text-slate-400">Take lesson quizzes to unlock smart weak-topic revision suggestions.</p>
          ) : (
            <div className="space-y-2">
              {weakTags.map((t) => (
                <div key={t} className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-3.5 py-2.5 text-xs text-amber-100">
                  Review topic: <strong>{t}</strong> — try asking the AI Tutor in <em>Simple</em> mode.
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
