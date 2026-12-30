"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2, CheckCircle2 } from "lucide-react";

interface Goal {
  id: string;
  title: string;
  targetType: string;
  dueDate: string;
  completed: boolean;
}

export function GuideGoalsClient({ initialGoals }: { initialGoals: Goal[] }) {
  const router = useRouter();
  const [goals, setGoals] = useState<Goal[]>(initialGoals);
  const [title, setTitle] = useState("");
  const [targetType, setTargetType] = useState<"daily" | "weekly" | "milestone">("daily");

  async function addGoal(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    const res = await fetch("/api/schedule", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, targetType }),
    });
    if (res.ok) {
      const data = await res.json();
      setGoals((prev) => [data.goal, ...prev]);
      setTitle("");
      router.refresh();
    }
  }

  async function toggleGoal(id: string, next: boolean) {
    setGoals((prev) => prev.map((g) => (g.id === id ? { ...g, completed: next } : g)));
    await fetch("/api/schedule", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, completed: next }),
    });
  }

  async function removeGoal(id: string) {
    setGoals((prev) => prev.filter((g) => g.id !== id));
    await fetch(`/api/schedule?id=${encodeURIComponent(id)}`, { method: "DELETE" });
  }

  return (
    <div className="glass-card rounded-2xl p-6 space-y-5">
      <h2 className="text-lg font-bold text-white">Personal Study Goals &amp; Milestones</h2>
      <form onSubmit={addGoal} className="flex flex-wrap gap-2">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Add a goal (e.g., Finish Stage 02 quiz & Two Sum)"
          className="flex-1 min-w-[220px] rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-xs text-white outline-none focus:border-blue-500"
        />
        <select
          value={targetType}
          onChange={(e) => setTargetType(e.target.value as typeof targetType)}
          className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-slate-200"
        >
          <option value="daily">Daily Goal</option>
          <option value="weekly">Weekly Goal</option>
          <option value="milestone">Milestone</option>
        </select>
        <button type="submit" className="gradient-btn inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-white cursor-pointer">
          <Plus className="h-3.5 w-3.5" /> Add
        </button>
      </form>

      <div className="space-y-2">
        {goals.map((g) => (
          <div key={g.id} className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950/60 px-4 py-3 text-xs">
            <button
              type="button"
              onClick={() => toggleGoal(g.id, !g.completed)}
              className="flex items-center gap-2.5 text-left cursor-pointer flex-1"
            >
              <CheckCircle2 className={`h-4 w-4 shrink-0 ${g.completed ? "text-emerald-400" : "text-slate-600"}`} />
              <span className={g.completed ? "line-through text-slate-500" : "text-slate-200 font-medium"}>{g.title}</span>
            </button>
            <div className="flex items-center gap-2 shrink-0">
              <span className="rounded bg-slate-800 px-2 py-0.5 text-[10px] uppercase text-cyan-300">{g.targetType}</span>
              <button type="button" onClick={() => removeGoal(g.id)} className="text-slate-500 hover:text-rose-400 cursor-pointer" aria-label="Delete goal">
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
        {goals.length === 0 && <p className="text-xs text-slate-500">No study goals yet — add your first daily target above.</p>}
      </div>
    </div>
  );
}
