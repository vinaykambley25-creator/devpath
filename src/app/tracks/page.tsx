import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { safeJsonParse } from "@/lib/utils";
import { ArrowRight, CheckCircle2, Layers } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function TracksPage() {
  const user = await getCurrentUser();
  const tracks = await prisma.careerTrack.findMany({
    where: { published: true },
    orderBy: { orderIndex: "asc" },
  });

  const activeSlug = user?.profile?.careerGoalSlug;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="mb-10">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-purple-400">Career Specialization</span>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-white">Choose Your Software Developer Track</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-400">
          Compare all 8 industry-aligned career paths. Switching tracks never deletes your completed lessons, quiz history, or project milestones.
        </p>
      </div>

      <div className="stagger-grid grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {tracks.map((tr) => {
          const reqTech = safeJsonParse<string[]>(tr.requiredTechJson, []);
          const stageSlugs = safeJsonParse<string[]>(tr.stageSlugsJson, []);
          const isCurrent = tr.slug === activeSlug;

          return (
            <div
              key={tr.id}
              className={`glass-card glass-card-hover flex flex-col justify-between rounded-2xl p-6 ${
                isCurrent ? "border-cyan-400/60 ring-1 ring-cyan-400/30" : ""
              }`}
            >
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-xl"
                    style={{ backgroundColor: `${tr.accentColor}22`, border: `1px solid ${tr.accentColor}55`, color: tr.accentColor }}
                  >
                    <Layers className="h-5 w-5" />
                  </div>
                  {isCurrent && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-cyan-500/15 border border-cyan-500/40 px-2.5 py-0.5 text-[10px] font-bold text-cyan-300">
                      <CheckCircle2 className="h-3 w-3" /> Active Track
                    </span>
                  )}
                </div>
                <h2 className="text-lg font-bold text-white">{tr.name}</h2>
                <p className="mt-2 text-xs leading-relaxed text-slate-400">{tr.tagline}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {reqTech.slice(0, 5).map((t) => (
                    <span key={t} className="rounded-md border border-slate-700/70 bg-slate-900/70 px-2 py-0.5 text-[10px] font-medium text-slate-300">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 border-t border-slate-800/80 pt-4 flex items-center justify-between text-xs">
                <span className="text-slate-400">{stageSlugs.length} stages · ~{tr.estimatedWeeks}w</span>
                <Link
                  href={`/tracks/${tr.slug}`}
                  className="inline-flex items-center gap-1 font-semibold text-cyan-300 hover:text-cyan-200"
                >
                  Details <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* Clear Side-by-Side Comparison Table */}
      <section className="mt-14 glass-card rounded-2xl p-6 overflow-x-auto">
        <h2 className="mb-4 text-lg font-bold text-white">Career Track Comparison Matrix</h2>
        <table className="w-full text-left text-xs min-w-[680px]">
          <thead className="border-b border-slate-700/80 text-slate-400">
            <tr>
              <th className="pb-3 pr-4">Track</th>
              <th className="pb-3 pr-4">Primary Focus</th>
              <th className="pb-3 pr-4">Core Tech</th>
              <th className="pb-3 pr-4">Stages</th>
              <th className="pb-3">Est. Pace</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/70 text-slate-300">
            {tracks.map((tr) => {
              const reqTech = safeJsonParse<string[]>(tr.requiredTechJson, []);
              const stages = safeJsonParse<string[]>(tr.stageSlugsJson, []);
              return (
                <tr key={tr.id}>
                  <td className="py-3 pr-4 font-bold text-white">
                    <Link href={`/tracks/${tr.slug}`} className="hover:text-cyan-300">{tr.name}</Link>
                  </td>
                  <td className="py-3 pr-4 max-w-xs text-slate-400">{tr.shortName}</td>
                  <td className="py-3 pr-4">{reqTech.slice(0, 4).join(", ")}</td>
                  <td className="py-3 pr-4">{stages.length} stages</td>
                  <td className="py-3">{tr.estimatedWeeks} weeks</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>
    </div>
  );
}
