"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, CheckCircle2, Sparkles, Loader2 } from "lucide-react";

interface TrackOption {
  slug: string;
  name: string;
  tagline: string;
  accentColor: string;
}

const LANGUAGES = ["None yet", "JavaScript", "Python", "Java", "C++", "HTML/CSS", "SQL"];

export function OnboardingClient({
  tracks,
  initialTrackSlug,
}: {
  tracks: TrackOption[];
  initialTrackSlug: string;
}) {
  const router = useRouter();
  const [knowledgeLevel, setKnowledgeLevel] = useState<"complete_beginner" | "basic" | "intermediate" | "advanced">("complete_beginner");
  const [isCompleteBeginner, setIsCompleteBeginner] = useState(true);
  const [knownLanguages, setKnownLanguages] = useState<string[]>(["None yet"]);
  const [careerGoalSlug, setCareerGoalSlug] = useState(initialTrackSlug || tracks[0]?.slug || "full-stack-developer");
  const [dailyStudyHours, setDailyStudyHours] = useState(2);
  const [jobObjective, setJobObjective] = useState<"first_job" | "upskill" | "switch_career">("first_job");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function toggleLang(lang: string) {
    if (lang === "None yet") {
      setKnownLanguages(["None yet"]);
      setIsCompleteBeginner(true);
      return;
    }
    setKnownLanguages((prev) => {
      const cleaned = prev.filter((l) => l !== "None yet");
      const next = cleaned.includes(lang) ? cleaned.filter((l) => l !== lang) : [...cleaned, lang];
      if (next.length === 0) return ["None yet"];
      setIsCompleteBeginner(false);
      return next;
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      const res = await fetch("/api/onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          knowledgeLevel,
          isCompleteBeginner,
          knownLanguages: knownLanguages.filter((l) => l !== "None yet"),
          careerGoalSlug,
          dailyStudyHours,
          jobObjective,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to save learning plan");
        setSaving(false);
        return;
      }
      router.push("/guide");
      router.refresh();
    } catch {
      setError("Network error while saving plan");
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {error && (
        <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 text-xs text-rose-200">{error}</div>
      )}

      {/* Q1 & Q2 */}
      <div className="glass-card rounded-2xl p-6 space-y-4">
        <h2 className="text-base font-bold text-white">1. What is your current programming knowledge?</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            { id: "complete_beginner", title: "Complete Beginner", desc: "Never coded before — start from Stage 01 Computer Fundamentals." },
            { id: "basic", title: "Know Basics", desc: "Seen variables/loops before — start from Stage 02 Logic." },
            { id: "intermediate", title: "Intermediate", desc: "Comfortable coding simple apps — jump into Stage 06+ Web/APIs." },
            { id: "advanced", title: "Advanced", desc: "Targeting DSA, System Design, Testing & Interview polish." },
          ].map((lvl) => (
            <button
              key={lvl.id}
              type="button"
              onClick={() => {
                setKnowledgeLevel(lvl.id as typeof knowledgeLevel);
                setIsCompleteBeginner(lvl.id === "complete_beginner");
              }}
              className={`rounded-xl border p-4 text-left transition cursor-pointer ${
                knowledgeLevel === lvl.id
                  ? "border-cyan-400 bg-cyan-500/10"
                  : "border-slate-700/80 bg-slate-950/50 hover:border-slate-600"
              }`}
            >
              <div className="flex items-center justify-between text-sm font-semibold text-white">
                {lvl.title}
                {knowledgeLevel === lvl.id && <CheckCircle2 className="h-4 w-4 text-cyan-400" />}
              </div>
              <p className="mt-1 text-xs text-slate-400">{lvl.desc}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Q3 */}
      <div className="glass-card rounded-2xl p-6 space-y-4">
        <h2 className="text-base font-bold text-white">2. Do you know any programming languages already?</h2>
        <div className="flex flex-wrap gap-2">
          {LANGUAGES.map((lang) => {
            const active = knownLanguages.includes(lang);
            return (
              <button
                key={lang}
                type="button"
                onClick={() => toggleLang(lang)}
                className={`rounded-full border px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                  active
                    ? "border-blue-400 bg-blue-500/20 text-cyan-200"
                    : "border-slate-700 bg-slate-950/60 text-slate-300 hover:border-slate-500"
                }`}
              >
                {lang}
              </button>
            );
          })}
        </div>
      </div>

      {/* Q4 */}
      <div className="glass-card rounded-2xl p-6 space-y-4">
        <h2 className="text-base font-bold text-white">3. Choose your preferred career goal</h2>
        <p className="text-xs text-slate-400">You can switch career tracks anytime later without losing completed lessons.</p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {tracks.map((tr) => {
            const active = careerGoalSlug === tr.slug;
            return (
              <button
                key={tr.slug}
                type="button"
                onClick={() => setCareerGoalSlug(tr.slug)}
                className={`rounded-xl border p-3.5 text-left transition cursor-pointer ${
                  active
                    ? "border-cyan-400 bg-cyan-500/10"
                    : "border-slate-700/80 bg-slate-950/50 hover:border-slate-600"
                }`}
              >
                <div className="flex items-center justify-between text-xs font-bold text-white">
                  {tr.name}
                  {active && <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400 shrink-0" />}
                </div>
                <p className="mt-1 text-[11px] text-slate-400 line-clamp-2">{tr.tagline}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Q5 & Q6 */}
      <div className="grid gap-5 md:grid-cols-2">
        <div className="glass-card rounded-2xl p-6 space-y-4">
          <h2 className="text-base font-bold text-white">4. Daily study time commitment</h2>
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-400">Hours per day</span>
            <span className="text-xl font-extrabold text-cyan-300">{dailyStudyHours}h / day</span>
          </div>
          <input
            type="range"
            min={0.5}
            max={8}
            step={0.5}
            value={dailyStudyHours}
            onChange={(e) => setDailyStudyHours(Number(e.target.value))}
            className="w-full accent-blue-500"
          />
          <p className="text-xs text-slate-500">Consistency beats cramming — even 1 hour daily builds real momentum.</p>
        </div>

        <div className="glass-card rounded-2xl p-6 space-y-4">
          <h2 className="text-base font-bold text-white">5. What is your primary objective?</h2>
          <div className="space-y-2">
            {[
              { id: "first_job", label: "Preparing for my first developer job / internship" },
              { id: "upskill", label: "Improving existing software engineering skills" },
              { id: "switch_career", label: "Switching careers into software development" },
            ].map((obj) => (
              <button
                key={obj.id}
                type="button"
                onClick={() => setJobObjective(obj.id as typeof jobObjective)}
                className={`w-full rounded-xl border px-4 py-2.5 text-left text-xs font-medium transition cursor-pointer ${
                  jobObjective === obj.id
                    ? "border-purple-400 bg-purple-500/15 text-purple-100"
                    : "border-slate-700 bg-slate-950/60 text-slate-300"
                }`}
              >
                {obj.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={saving}
          className="gradient-btn inline-flex items-center gap-2 rounded-xl px-8 py-3.5 text-sm font-bold text-white cursor-pointer disabled:opacity-60"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <><Sparkles className="h-4 w-4" /> Build My Personal Learning Plan <ArrowRight className="h-4 w-4" /></>}
        </button>
      </div>
    </form>
  );
}
