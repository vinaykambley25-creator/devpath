import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { safeJsonParse } from "@/lib/utils";
import { DiagramView } from "@/components/DiagramView";
import { ProjectMilestoneTracker } from "@/components/ProjectMilestoneTracker";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [project, user] = await Promise.all([
    prisma.project.findUnique({
      where: { slug },
      include: { milestones: { orderBy: { orderIndex: "asc" } } },
    }),
    getCurrentUser(),
  ]);
  if (!project) notFound();

  const progress = user
    ? await prisma.userProjectProgress.findUnique({
        where: { userId_projectId: { userId: user.id, projectId: project.id } },
      })
    : null;

  const features = safeJsonParse<string[]>(project.featuresJson, []);
  const stack = safeJsonParse<string[]>(project.techStackJson, []);
  const prereqs = safeJsonParse<string[]>(project.prerequisitesJson, []);
  const install = safeJsonParse<string[]>(project.installStepsJson, []);
  const archNodes = safeJsonParse<Array<{ label: string; sublabel: string; tone: string }>>(project.architectureNodesJson, []);
  const apis = safeJsonParse<Array<{ method: string; path: string; description: string; auth?: string; requestBody?: string; response?: string }>>(project.apiDesignJson, []);
  const evalList = safeJsonParse<string[]>(project.evaluationChecklistJson, []);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 space-y-8">
      <Link href="/projects" className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-cyan-300">
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Project Lab
      </Link>

      <div className="glass-card rounded-3xl p-7 sm:p-9 space-y-4">
        <div className="flex flex-wrap gap-2">
          <span className="rounded-md bg-blue-500/15 border border-blue-500/30 px-2.5 py-0.5 text-[11px] font-bold text-cyan-300">{project.level}</span>
          <span className="rounded-md bg-slate-800 px-2.5 py-0.5 text-[11px] text-slate-300">{project.category} · ~{project.estimatedHours} hrs</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">{project.title}</h1>
        <p className="text-sm text-slate-300"><strong className="text-white">Problem Statement:</strong> {project.problemStatement}</p>
        <p className="text-sm text-slate-300"><strong className="text-white">Objective:</strong> {project.objective}</p>
        <div className="flex flex-wrap gap-2 pt-2">
          {stack.map((t) => (
            <span key={t} className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-200">{t}</span>
          ))}
        </div>
        <p className="text-xs text-slate-400"><strong className="text-slate-200">Why this stack:</strong> {project.techRationale}</p>
      </div>

      {/* Milestones Tracker */}
      <ProjectMilestoneTracker
        projectId={project.id}
        isLoggedIn={Boolean(user)}
        milestones={project.milestones.map((m) => ({
          id: m.id,
          orderIndex: m.orderIndex,
          title: m.title,
          whyItMatters: m.whyItMatters,
          tasks: safeJsonParse<string[]>(m.tasksJson, []),
        }))}
        initialCompleted={safeJsonParse<string[]>(progress?.completedMilestonesJson, [])}
        initialRepoUrl={progress?.repoUrl || ""}
        initialLiveUrl={progress?.liveUrl || ""}
      />

      {/* Features & Prerequisites */}
      <div className="grid gap-5 md:grid-cols-2">
        <div className="glass-card rounded-2xl p-6 space-y-3">
          <h2 className="text-base font-bold text-white">Core Features to Implement</h2>
          <ul className="space-y-2 text-xs text-slate-300">
            {features.map((f) => (
              <li key={f} className="flex items-start gap-2"><CheckCircle2 className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" /> {f}</li>
            ))}
          </ul>
        </div>
        <div className="glass-card rounded-2xl p-6 space-y-3">
          <h2 className="text-base font-bold text-white">Prerequisites &amp; Setup Commands</h2>
          <p className="text-xs text-slate-400">{prereqs.join(" · ")}</p>
          <pre className="rounded-xl bg-[#040713] p-4 text-xs text-cyan-200 overflow-x-auto">
            <code>{install.join("\n")}</code>
          </pre>
        </div>
      </div>

      {/* Architecture Diagram & Folder Structure */}
      <DiagramView title="System Architecture" nodes={archNodes} type="flow" />

      <div className="grid gap-5 md:grid-cols-2">
        <div className="glass-card rounded-2xl p-6 space-y-2">
          <h2 className="text-base font-bold text-white">Folder Structure</h2>
          <pre className="rounded-xl bg-[#040713] p-4 text-xs text-slate-200 overflow-x-auto"><code>{project.folderStructure}</code></pre>
        </div>
        <div className="glass-card rounded-2xl p-6 space-y-2">
          <h2 className="text-base font-bold text-white">Database Schema</h2>
          <pre className="rounded-xl bg-[#040713] p-4 text-xs text-emerald-200 overflow-x-auto"><code>{project.databaseSchema}</code></pre>
        </div>
      </div>

      {/* API Design */}
      {apis.length > 0 && (
        <div className="glass-card rounded-2xl p-6 space-y-3 overflow-x-auto">
          <h2 className="text-base font-bold text-white">API Endpoint Design</h2>
          <table className="w-full text-left text-xs min-w-[500px]">
            <thead className="border-b border-slate-700 text-slate-400">
              <tr><th className="pb-2 pr-4">Method</th><th className="pb-2 pr-4">Path</th><th className="pb-2 pr-4">Purpose</th><th className="pb-2">Auth / Notes</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {apis.map((a, idx) => (
                <tr key={`${a.method}-${a.path}-${idx}`}>
                  <td className="py-2.5 pr-4"><span className="rounded bg-blue-500/15 px-2 py-0.5 font-mono font-bold text-cyan-300">{a.method}</span></td>
                  <td className="py-2.5 pr-4 font-mono text-white">{a.path}</td>
                  <td className="py-2.5 pr-4 text-slate-300">
                    <div>{a.description}</div>
                    {a.requestBody && <div className="mt-1 text-[10px] text-slate-400">Req: <code>{a.requestBody}</code></div>}
                    {a.response && <div className="mt-0.5 text-[10px] text-emerald-300">Res: <code>{a.response}</code></div>}
                  </td>
                  <td className="py-2.5 text-[11px] text-slate-400">{a.auth || "Standard"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Implementation Guides */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {[
          { title: "Frontend Guide", text: project.frontendGuide },
          { title: "Backend Guide", text: project.backendGuide },
          { title: "Authentication & Security", text: project.authGuide },
          { title: "Validation", text: project.validationGuide },
          { title: "Testing", text: project.testingGuide },
          { title: "Deployment & GitHub", text: `${project.deploymentGuide} ${project.githubGuide}` },
        ].map((g) => (
          <div key={g.title} className="glass-card rounded-2xl p-5 space-y-2">
            <h3 className="text-sm font-bold text-white">{g.title}</h3>
            <p className="text-xs leading-relaxed text-slate-300">{g.text}</p>
          </div>
        ))}
      </div>

      {/* Evaluation Checklist */}
      <div className="glass-card rounded-2xl p-6 space-y-3">
        <h2 className="text-base font-bold text-white">Final Evaluation Checklist</h2>
        <div className="grid gap-2 sm:grid-cols-2">
          {evalList.map((e) => (
            <div key={e} className="flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-950/60 px-3.5 py-2.5 text-xs text-slate-200">
              <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" /> {e}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
