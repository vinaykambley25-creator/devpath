import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { safeJsonParse } from "@/lib/utils";
import { SwitchTrackButton } from "@/components/SwitchTrackButton";
import { ArrowLeft, CheckCircle2, FolderGit2, MessageSquareText, ArrowRight } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function TrackDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [track, user] = await Promise.all([
    prisma.careerTrack.findUnique({ where: { slug } }),
    getCurrentUser(),
  ]);
  if (!track) notFound();

  const stageSlugs = safeJsonParse<string[]>(track.stageSlugsJson, []);
  const responsibilities = safeJsonParse<string[]>(track.responsibilitiesJson, []);
  const requiredSkills = safeJsonParse<string[]>(track.requiredSkillsJson, []);
  const prerequisites = safeJsonParse<string[]>(track.prerequisitesJson, []);
  const requiredTech = safeJsonParse<string[]>(track.requiredTechJson, []);
  const optionalTech = safeJsonParse<string[]>(track.optionalTechJson, []);
  const projectSlugs = safeJsonParse<string[]>(track.projectSlugsJson, []);
  const interviewCats = safeJsonParse<string[]>(track.interviewCatsJson, []);
  const readiness = safeJsonParse<string[]>(track.readinessCriteriaJson, []);

  const [stages, projects] = await Promise.all([
    prisma.learningStage.findMany({
      where: { slug: { in: stageSlugs } },
      orderBy: { stageNumber: "asc" },
    }),
    prisma.project.findMany({
      where: { slug: { in: projectSlugs } },
      select: { slug: true, title: true, level: true, category: true },
    }),
  ]);

  const isActive = user?.profile?.careerGoalSlug === track.slug;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 space-y-8">
      <Link href="/tracks" className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-cyan-300">
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Career Tracks
      </Link>

      <div className="glass-card rounded-3xl p-7 sm:p-9">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="max-w-3xl">
            <span
              className="inline-block rounded-full px-3 py-1 text-[11px] font-bold mb-3"
              style={{ backgroundColor: `${track.accentColor}22`, color: track.accentColor, border: `1px solid ${track.accentColor}55` }}
            >
              ~{track.estimatedWeeks} Weeks Guided Path
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-white">{track.name}</h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">{track.overview}</p>
          </div>
          <SwitchTrackButton trackSlug={track.slug} isActive={isActive} isLoggedIn={Boolean(user)} />
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="glass-card rounded-2xl p-6 space-y-3">
          <h2 className="text-base font-bold text-white">Job Responsibilities</h2>
          <ul className="space-y-2 text-xs text-slate-300">
            {responsibilities.map((r) => (
              <li key={r} className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                {r}
              </li>
            ))}
          </ul>
        </div>
        <div className="glass-card rounded-2xl p-6 space-y-3">
          <h2 className="text-base font-bold text-white">Required Skills &amp; Prerequisites</h2>
          <div className="flex flex-wrap gap-2">
            {requiredSkills.map((s) => (
              <span key={s} className="rounded-lg border border-blue-500/30 bg-blue-500/10 px-2.5 py-1 text-xs font-medium text-blue-200">{s}</span>
            ))}
          </div>
          <p className="pt-2 text-xs text-slate-400">
            <strong className="text-slate-200">Prerequisites:</strong> {prerequisites.join(" ")}
          </p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="glass-card rounded-2xl p-6">
          <h2 className="mb-3 text-base font-bold text-white">Required Technologies</h2>
          <div className="flex flex-wrap gap-2">
            {requiredTech.map((t) => (
              <span key={t} className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-200">{t}</span>
            ))}
          </div>
          <h3 className="mt-5 mb-2 text-xs font-semibold uppercase tracking-wider text-slate-400">Optional / Bonus Technologies</h3>
          <div className="flex flex-wrap gap-2">
            {optionalTech.map((t) => (
              <span key={t} className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1 text-xs text-slate-300">{t}</span>
            ))}
          </div>
        </div>

        <div className="glass-card rounded-2xl p-6 space-y-3">
          <h2 className="text-base font-bold text-white">Job Readiness Criteria</h2>
          <ul className="space-y-2 text-xs text-slate-300">
            {readiness.map((c) => (
              <li key={c} className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Learning Sequence */}
      <div className="glass-card rounded-2xl p-6">
        <h2 className="mb-4 text-base font-bold text-white">Recommended Learning Sequence ({stages.length} Stages)</h2>
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {stages.map((st) => (
            <Link
              key={st.id}
              href={`/roadmap#stage-${st.stageNumber}`}
              className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/60 px-4 py-3 text-xs hover:border-cyan-500/40 transition"
            >
              <span className="font-semibold text-white">
                <span className="text-cyan-400 mr-2">{String(st.stageNumber).padStart(2, "0")}</span>
                {st.title}
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-slate-500" />
            </Link>
          ))}
        </div>
      </div>

      {/* Projects & Interview Categories */}
      <div className="grid gap-6 md:grid-cols-2">
        <div className="glass-card rounded-2xl p-6">
          <h2 className="mb-3 flex items-center gap-2 text-base font-bold text-white">
            <FolderGit2 className="h-4 w-4 text-blue-400" /> Track Projects
          </h2>
          <div className="space-y-2">
            {projects.map((p) => (
              <Link key={p.slug} href={`/projects/${p.slug}`} className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-950/60 px-4 py-3 text-xs hover:border-blue-500/40">
                <span className="font-semibold text-white">{p.title}</span>
                <span className="rounded bg-slate-800 px-2 py-0.5 text-[10px] text-cyan-300">{p.level}</span>
              </Link>
            ))}
          </div>
        </div>
        <div className="glass-card rounded-2xl p-6">
          <h2 className="mb-3 flex items-center gap-2 text-base font-bold text-white">
            <MessageSquareText className="h-4 w-4 text-purple-400" /> Interview Focus Areas
          </h2>
          <div className="flex flex-wrap gap-2">
            {interviewCats.map((cat) => (
              <Link key={cat} href={`/interviews?category=${encodeURIComponent(cat)}`} className="rounded-lg border border-purple-500/30 bg-purple-500/10 px-3 py-1.5 text-xs font-medium text-purple-200 hover:bg-purple-500/20">
                {cat}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
