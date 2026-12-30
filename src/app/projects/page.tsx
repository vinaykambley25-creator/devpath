import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { safeJsonParse } from "@/lib/utils";
import { FolderGit2, Clock, ArrowRight, CheckCircle2 } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function ProjectsPage() {
  const [projects, user] = await Promise.all([
    prisma.project.findMany({
      where: { published: true },
      orderBy: { orderIndex: "asc" },
      include: { milestones: { select: { id: true } } },
    }),
    getCurrentUser(),
  ]);

  const progressRows = user
    ? await prisma.userProjectProgress.findMany({ where: { userId: user.id } })
    : [];
  const progMap = new Map(progressRows.map((p) => [p.projectId, p]));

  const levels = ["Beginner", "Intermediate", "Advanced"];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 space-y-10">
      <div>
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-400">Proof of Work</span>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-white">Project Learning Lab</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-400">
          Build portfolio-worthy applications step by step with architecture diagrams, database schemas, REST API designs, security, testing, deployment, and milestone tracking.
        </p>
      </div>

      {levels.map((level) => {
        const list = projects.filter((p) => p.level === level);
        if (list.length === 0) return null;
        return (
          <section key={level} className="space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <span className={`h-2.5 w-2.5 rounded-full ${level === "Beginner" ? "bg-emerald-400" : level === "Intermediate" ? "bg-blue-400" : "bg-purple-400"}`} />
              {level} Projects
            </h2>
            <div className="stagger-grid grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {list.map((p) => {
                const stack = safeJsonParse<string[]>(p.techStackJson, []);
                const prog = progMap.get(p.id);
                const doneMs = prog ? safeJsonParse<string[]>(prog.completedMilestonesJson, []).length : 0;
                const totalMs = p.milestones.length;
                const pct = totalMs > 0 ? Math.round((doneMs / totalMs) * 100) : 0;

                return (
                  <Link key={p.id} href={`/projects/${p.slug}`} className="glass-card glass-card-hover flex flex-col justify-between rounded-2xl p-6">
                    <div>
                      <div className="mb-3 flex items-center justify-between text-[11px]">
                        <span className="inline-flex items-center gap-1 rounded bg-slate-800 px-2 py-0.5 text-cyan-300 font-semibold">
                          <FolderGit2 className="h-3 w-3" /> {p.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-slate-400">
                          <Clock className="h-3 w-3" /> ~{p.estimatedHours}h
                        </span>
                      </div>
                      <h3 className="text-lg font-bold text-white">{p.title}</h3>
                      <p className="mt-2 text-xs leading-relaxed text-slate-400 line-clamp-3">{p.objective}</p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {stack.slice(0, 4).map((t) => (
                          <span key={t} className="rounded border border-slate-700 bg-slate-900 px-2 py-0.5 text-[10px] text-slate-300">{t}</span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 border-t border-slate-800 pt-3 space-y-2">
                      {prog && (
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="inline-flex items-center gap-1 text-emerald-300">
                            <CheckCircle2 className="h-3 w-3" /> {doneMs}/{totalMs} milestones
                          </span>
                          <span className="text-slate-400">{pct}%</span>
                        </div>
                      )}
                      <div className="flex items-center justify-between text-xs font-semibold text-cyan-300">
                        <span>Open Blueprint</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
