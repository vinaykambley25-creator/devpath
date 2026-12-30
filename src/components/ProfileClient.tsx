"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Save, Loader2, CheckCircle2 } from "lucide-react";

export function ProfileClient({
  user,
  tracks,
}: {
  user: {
    name: string;
    email: string;
    role: string;
    bio: string;
    githubUrl: string;
    linkedinUrl: string;
    portfolioUrl: string;
    dailyStudyHours: number;
    careerGoalSlug: string;
  };
  tracks: Array<{ slug: string; name: string }>;
}) {
  const router = useRouter();
  const [name, setName] = useState(user.name);
  const [bio, setBio] = useState(user.bio);
  const [githubUrl, setGithubUrl] = useState(user.githubUrl);
  const [linkedinUrl, setLinkedinUrl] = useState(user.linkedinUrl);
  const [portfolioUrl, setPortfolioUrl] = useState(user.portfolioUrl);
  const [dailyStudyHours, setDailyStudyHours] = useState(user.dailyStudyHours);
  const [careerGoalSlug, setCareerGoalSlug] = useState(user.careerGoalSlug);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    const res = await fetch("/api/profile", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, bio, githubUrl, linkedinUrl, portfolioUrl, dailyStudyHours, careerGoalSlug }),
    });
    setSaving(false);
    if (res.ok) {
      setSaved(true);
      router.refresh();
    }
  }

  return (
    <form onSubmit={handleSave} className="glass-card rounded-3xl p-6 sm:p-8 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-lg font-bold text-white">{user.email}</h2>
          <p className="text-xs text-cyan-300 font-semibold uppercase">{user.role} ACCOUNT</p>
        </div>
        {saved && (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-500/40 px-3 py-1 text-xs text-emerald-300">
            <CheckCircle2 className="h-3.5 w-3.5" /> Saved
          </span>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-300">Display Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-xs text-white" />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-300">Active Career Track</label>
          <select value={careerGoalSlug} onChange={(e) => setCareerGoalSlug(e.target.value)} className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-xs text-white">
            {tracks.map((t) => <option key={t.slug} value={t.slug}>{t.name}</option>)}
          </select>
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-medium text-slate-300">Short Bio / Developer Headline</label>
        <textarea rows={3} value={bio} onChange={(e) => setBio(e.target.value)} className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-xs text-white" />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-300">GitHub URL</label>
          <input value={githubUrl} onChange={(e) => setGithubUrl(e.target.value)} placeholder="https://github.com/..." className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white" />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-300">LinkedIn URL</label>
          <input value={linkedinUrl} onChange={(e) => setLinkedinUrl(e.target.value)} placeholder="https://linkedin.com/in/..." className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white" />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-300">Portfolio URL</label>
          <input value={portfolioUrl} onChange={(e) => setPortfolioUrl(e.target.value)} placeholder="https://..." className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white" />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-medium text-slate-300">Daily Study Goal: <strong className="text-cyan-300">{dailyStudyHours}h</strong></label>
        <input type="range" min={0.5} max={8} step={0.5} value={dailyStudyHours} onChange={(e) => setDailyStudyHours(Number(e.target.value))} className="w-full max-w-xs accent-blue-500" />
      </div>

      <button type="submit" disabled={saving} className="gradient-btn inline-flex items-center gap-2 rounded-xl px-6 py-2.5 text-xs font-bold text-white cursor-pointer">
        {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
        Save Profile
      </button>
    </form>
  );
}
