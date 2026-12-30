"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Timer, ChevronDown, CheckCircle2, Play, Loader2 } from "lucide-react";

interface InterviewQ {
  id: string;
  slug: string;
  category: string;
  difficulty: string;
  question: string;
  detailedAnswer: string;
  simpleExplanation: string;
  practicalExample: string;
  codeExample: string;
  codeLanguage: string;
  followUps: Array<string | { question: string; answer: string }>;
}

interface MockAttempt {
  id: string;
  category: string;
  difficulty: string;
  scorePercent: number;
  feedback: string;
  durationSec: number;
  createdAt: string;
}

export function InterviewPrepClient({
  questions,
  categories,
  initialCategory,
  attempts,
  isLoggedIn,
}: {
  questions: InterviewQ[];
  categories: string[];
  initialCategory: string;
  attempts: MockAttempt[];
  isLoggedIn: boolean;
}) {
  const router = useRouter();
  const [tab, setTab] = useState<"bank" | "mock">("bank");
  const [category, setCategory] = useState(initialCategory || "All");
  const [difficulty, setDifficulty] = useState("All");
  const [search, setSearch] = useState("");

  // Mock interview state
  const [mockCat, setMockCat] = useState("All");
  const [mockActive, setMockActive] = useState(false);
  const [mockQs, setMockQs] = useState<InterviewQ[]>([]);
  const [mockResponses, setMockResponses] = useState<string[]>([]);
  const [elapsed, setElapsed] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [mockResult, setMockResult] = useState<{ scorePercent: number; feedback: string } | null>(null);

  useEffect(() => {
    if (!mockActive) return;
    const t = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(t);
  }, [mockActive]);

  const filtered = questions.filter((q) => {
    const matchCat = category === "All" || q.category === category;
    const matchDiff = difficulty === "All" || q.difficulty === difficulty;
    const matchText =
      !search.trim() ||
      q.question.toLowerCase().includes(search.toLowerCase()) ||
      q.detailedAnswer.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchDiff && matchText;
  });

  function startMock() {
    const pool = mockCat === "All" ? questions : questions.filter((q) => q.category === mockCat);
    const chosen = pool.slice(0, Math.min(4, pool.length));
    setMockQs(chosen);
    setMockResponses(chosen.map(() => ""));
    setElapsed(0);
    setMockResult(null);
    setMockActive(true);
  }

  async function submitMock() {
    if (!isLoggedIn) {
      router.push("/auth/login");
      return;
    }
    setSubmitting(true);
    const res = await fetch("/api/interviews/mock", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        category: mockCat,
        difficulty: "Mixed",
        questions: mockQs.map((q) => q.question),
        responses: mockResponses,
        durationSec: elapsed,
      }),
    });
    setSubmitting(false);
    if (res.ok) {
      const data = await res.json();
      setMockResult({ scorePercent: data.scorePercent, feedback: data.feedback });
      setMockActive(false);
      router.refresh();
    }
  }

  const mm = String(Math.floor(elapsed / 60)).padStart(2, "0");
  const ss = String(elapsed % 60).padStart(2, "0");

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setTab("bank")}
          className={`rounded-xl px-4 py-2 text-xs font-bold transition cursor-pointer ${
            tab === "bank" ? "gradient-btn text-white" : "border border-slate-700 bg-slate-900 text-slate-300"
          }`}
        >
          Question Bank ({questions.length})
        </button>
        <button
          type="button"
          onClick={() => setTab("mock")}
          className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition cursor-pointer ${
            tab === "mock" ? "gradient-btn text-white" : "border border-slate-700 bg-slate-900 text-slate-300"
          }`}
        >
          <Timer className="h-3.5 w-3.5" /> Timed Mock Interview
        </button>
      </div>

      {tab === "bank" ? (
        <div className="space-y-5">
          <div className="glass-card rounded-2xl p-4 flex flex-wrap gap-3 items-center">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search questions (closure, JOIN, useEffect, STAR...)"
              className="flex-1 min-w-[220px] rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-xs text-white outline-none focus:border-blue-500"
            />
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-slate-200"
            >
              <option value="All">All Categories</option>
              {categories.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-slate-200"
            >
              <option value="All">All Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>

          <div className="space-y-3">
            {filtered.map((q) => (
              <details key={q.id} className="glass-card rounded-2xl p-5 group">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap gap-2">
                      <span className="rounded bg-blue-500/15 px-2 py-0.5 text-[10px] font-bold text-cyan-300">{q.category}</span>
                      <span className="rounded bg-slate-800 px-2 py-0.5 text-[10px] text-slate-300">{q.difficulty}</span>
                    </div>
                    <h3 className="text-sm font-bold text-white">{q.question}</h3>
                  </div>
                  <ChevronDown className="h-4 w-4 text-slate-400 shrink-0 mt-1 transition group-open:rotate-180" />
                </summary>
                <div className="mt-4 space-y-3 border-t border-slate-800 pt-4 text-xs leading-relaxed">
                  <div className="rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-3">
                    <strong className="text-cyan-300 block mb-0.5">Simple Analogy</strong>
                    <span className="text-slate-200">{q.simpleExplanation}</span>
                  </div>
                  <div>
                    <strong className="text-white">Detailed Answer:</strong>{" "}
                    <span className="text-slate-300">{q.detailedAnswer}</span>
                  </div>
                  {q.practicalExample && (
                    <div>
                      <strong className="text-white">Practical Example:</strong>{" "}
                      <span className="text-slate-300">{q.practicalExample}</span>
                    </div>
                  )}
                  {q.codeExample && (
                    <pre className="overflow-x-auto rounded-xl bg-[#040713] p-3 text-cyan-200">
                      <code>{q.codeExample}</code>
                    </pre>
                  )}
                  {q.followUps.length > 0 && (
                    <div>
                      <strong className="text-purple-300">Common Follow-Up Questions:</strong>
                      <ul className="mt-1.5 space-y-2 text-slate-300">
                        {q.followUps.map((f, idx) =>
                          typeof f === "string" ? (
                            <li key={idx} className="list-disc ml-5 text-slate-400">{f}</li>
                          ) : (
                            <li key={idx} className="rounded-lg border border-slate-800 bg-slate-950/60 p-2.5">
                              <div className="font-semibold text-white">Q: {f.question}</div>
                              <div className="mt-1 text-slate-300">A: {f.answer}</div>
                            </li>
                          )
                        )}
                      </ul>
                    </div>
                  )}
                </div>
              </details>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {!mockActive && (
            <div className="glass-card rounded-2xl p-6 space-y-4">
              <h2 className="text-lg font-bold text-white">Launch a Timed Mock Interview</h2>
              <p className="text-xs text-slate-400">
                Practice writing clear, structured answers under a live timer. Results save to your score history and Job Readiness report.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <select
                  value={mockCat}
                  onChange={(e) => setMockCat(e.target.value)}
                  className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-slate-200"
                >
                  <option value="All">Mixed Categories (4 Qs)</option>
                  {categories.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
                <button
                  type="button"
                  onClick={startMock}
                  className="gradient-btn inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold text-white cursor-pointer"
                >
                  <Play className="h-3.5 w-3.5" /> Start Timed Session
                </button>
              </div>
              {mockResult && (
                <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-xs text-emerald-100">
                  <div className="flex items-center gap-2 font-bold text-emerald-300 text-sm mb-1">
                    <CheckCircle2 className="h-4 w-4" /> Session Recorded: {mockResult.scorePercent}%
                  </div>
                  <p>{mockResult.feedback}</p>
                </div>
              )}
            </div>
          )}

          {mockActive && (
            <div className="glass-card rounded-2xl p-6 space-y-5">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="text-base font-bold text-white">Mock Interview in Progress ({mockQs.length} Questions)</h3>
                <span className="rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-3 py-1 font-mono text-sm font-bold text-cyan-300">
                  {mm}:{ss}
                </span>
              </div>
              <div className="space-y-4">
                {mockQs.map((q, i) => (
                  <div key={q.id} className="space-y-2">
                    <div className="text-sm font-semibold text-white">
                      {i + 1}. {q.question}
                      <span className="ml-2 text-[10px] text-cyan-300 uppercase">{q.category}</span>
                    </div>
                    <textarea
                      rows={4}
                      value={mockResponses[i] || ""}
                      onChange={(e) => {
                        const copy = [...mockResponses];
                        copy[i] = e.target.value;
                        setMockResponses(copy);
                      }}
                      placeholder="Write your explanation (definition → example → trade-off)..."
                      className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-xs text-slate-100 outline-none focus:border-blue-500"
                    />
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={submitMock}
                  disabled={submitting}
                  className="gradient-btn inline-flex items-center gap-2 rounded-xl px-6 py-2.5 text-xs font-bold text-white cursor-pointer"
                >
                  {submitting ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : "Finish & Save Score"}
                </button>
                <button
                  type="button"
                  onClick={() => setMockActive(false)}
                  className="rounded-xl border border-slate-700 px-4 py-2.5 text-xs text-slate-300 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* Score History */}
          <div className="glass-card rounded-2xl p-6 space-y-3">
            <h3 className="text-base font-bold text-white">Your Mock Interview History</h3>
            {attempts.length === 0 ? (
              <p className="text-xs text-slate-400">No saved sessions yet. Complete your first mock interview above!</p>
            ) : (
              <div className="space-y-2.5">
                {attempts.map((a) => (
                  <div key={a.id} className="rounded-xl border border-slate-800 bg-slate-950/60 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                    <div>
                      <div className="font-bold text-white">{a.category} · {a.difficulty}</div>
                      <p className="text-slate-400 mt-0.5">{a.feedback}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-sm font-extrabold text-cyan-300">{a.scorePercent}%</span>
                      <div className="text-[10px] text-slate-500">{Math.round(a.durationSec / 60)}m · {a.createdAt.slice(0, 10)}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
