"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Loader2, Save } from "lucide-react";

export function ProjectMilestoneTracker({
  projectId,
  milestones,
  initialCompleted,
  initialRepoUrl,
  initialLiveUrl,
  isLoggedIn,
}: {
  projectId: string;
  milestones: Array<{ id: string; orderIndex: number; title: string; whyItMatters: string; tasks: string[] }>;
  initialCompleted: string[];
  initialRepoUrl: string;
  initialLiveUrl: string;
  isLoggedIn: boolean;
}) {
  const router = useRouter();
  const [completed, setCompleted] = useState<string[]>(initialCompleted);
  const [repoUrl, setRepoUrl] = useState(initialRepoUrl);
  const [liveUrl, setLiveUrl] = useState(initialLiveUrl);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  async function persist(nextCompleted: string[], nextRepo = repoUrl, nextLive = liveUrl) {
    if (!isLoggedIn) {
      router.push("/auth/login");
      return;
    }
    setSaving(true);
    setMsg("");
    const res = await fetch("/api/projects/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        projectId,
        completedMilestones: nextCompleted,
        repoUrl: nextRepo,
        liveUrl: nextLive,
      }),
    });
    setSaving(false);
    if (res.ok) {
      setMsg("Saved to database ✓");
      router.refresh();
    } else {
      setMsg("Failed to save");
    }
  }

  function toggle(id: string) {
    const next = completed.includes(id) ? completed.filter((m) => m !== id) : [...completed, id];
    setCompleted(next);
    persist(next);
  }

  const pct = milestones.length > 0 ? Math.round((completed.length / milestones.length) * 100) : 0;

  return (
    <div className="glass-card rounded-2xl p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-bold text-white">Guided Build Milestones</h2>
          <p className="text-xs text-slate-400">Understand *why* each step matters instead of blindly copying code.</p>
        </div>
        <div className="text-right">
          <div className="text-sm font-bold text-cyan-300">{pct}% Complete</div>
          <div className="text-[11px] text-slate-400">{completed.length}/{milestones.length} milestones</div>
        </div>
      </div>

      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
        <div className="h-full rounded-full bg-gradient-to-r from-blue-500 to-emerald-400 transition-all" style={{ width: `${pct}%` }} />
      </div>

      <div className="space-y-3">
        {milestones.map((m) => {
          const done = completed.includes(m.id);
          return (
            <div
              key={m.id}
              className={`rounded-xl border p-4 transition ${
                done ? "border-emerald-500/40 bg-emerald-500/5" : "border-slate-800 bg-slate-950/60"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-sm font-bold text-white">
                    Milestone {m.orderIndex}: {m.title}
                  </div>
                  <p className="mt-1 text-xs text-cyan-200/90">Why it matters: {m.whyItMatters}</p>
                </div>
                <button
                  type="button"
                  onClick={() => toggle(m.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                    done ? "border-emerald-500/50 bg-emerald-500/20 text-emerald-200" : "border-slate-700 bg-slate-900 text-slate-300 hover:border-cyan-500/40"
                  }`}
                >
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  {done ? "Completed" : "Mark Done"}
                </button>
              </div>
              <ul className="mt-3 list-disc pl-5 text-xs text-slate-300 space-y-1">
                {m.tasks.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </div>
          );
        })}
      </div>

      <div className="border-t border-slate-800 pt-4 grid gap-3 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-300">GitHub Repository URL</label>
          <input
            value={repoUrl}
            onChange={(e) => setRepoUrl(e.target.value)}
            placeholder="https://github.com/you/project"
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white outline-none focus:border-blue-500"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-300">Live Deployed URL</label>
          <input
            value={liveUrl}
            onChange={(e) => setLiveUrl(e.target.value)}
            placeholder="https://your-project.vercel.app"
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white outline-none focus:border-blue-500"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => persist(completed)}
          disabled={saving}
          className="gradient-btn inline-flex items-center gap-2 rounded-xl px-5 py-2 text-xs font-bold text-white cursor-pointer"
        >
          {saving ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
          Save Project Links
        </button>
        {msg && <span className="text-xs text-emerald-300">{msg}</span>}
      </div>
    </div>
  );
}
