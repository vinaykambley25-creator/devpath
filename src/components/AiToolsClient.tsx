"use client";

import { useState } from "react";
import {
  Wand2,
  FileSearch,
  Bug,
  ShieldCheck,
  FlaskConical,
  FileText,
  Play,
  Copy,
  Check,
  Loader2,
  ExternalLink,
  Sparkles,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";
import { runBuiltinAiTool, type AiToolId, type AiToolOutput } from "@/lib/ai-tools-engine";

const TOOLS: Array<{
  id: AiToolId;
  label: string;
  desc: string;
  icon: typeof Wand2;
  color: string;
  placeholder: string;
  extraLabel?: string;
  extraPlaceholder?: string;
  sample: string;
  sampleExtra?: string;
}> = [
  {
    id: "prompt",
    label: "Prompt Enhancer",
    desc: "Turn a rough idea into a structured 4-part prompt for Copilot, Cursor, or Antigravity.",
    icon: Wand2,
    color: "#8055ff",
    placeholder: "Describe the feature, API route, or bug fix you want to build...",
    extraLabel: "Target Stack (optional)",
    extraPlaceholder: "e.g., Next.js, TypeScript, PostgreSQL, Prisma",
    sample: "Add a rate-limited POST /api/contact endpoint that validates name, email, and message and saves inquiries safely.",
    sampleExtra: "Next.js 15, TypeScript, Zod, PostgreSQL",
  },
  {
    id: "explain",
    label: "Code Explainer",
    desc: "Paste any snippet to get a plain-English structural breakdown and edge-case tips.",
    icon: FileSearch,
    color: "#20c8f5",
    placeholder: "Paste JavaScript, TypeScript, Python, Java, C++, or SQL code...",
    sample: `async function loadUsers(url) {\n  const res = await fetch(url);\n  if (!res.ok) throw new Error("Failed");\n  const data = await res.json();\n  return data.filter(u => u.active).map(u => u.name);\n}`,
  },
  {
    id: "debug",
    label: "Error Debugger",
    desc: "Paste an error message or stack trace for root-cause diagnosis & fix steps.",
    icon: Bug,
    color: "#f16c75",
    placeholder: "Paste TypeError, ReferenceError, SyntaxError, CORS, Hydration, 401/403, or SQL error...",
    sample: "TypeError: Cannot read properties of undefined (reading 'map') at DashboardPage",
  },
  {
    id: "review",
    label: "Security & Code Review",
    desc: "Scan code for XSS, SQL injection, localStorage tokens, hardcoded secrets, & bugs.",
    icon: ShieldCheck,
    color: "#f6b94a",
    placeholder: "Paste code to audit for common OWASP & reliability mistakes...",
    sample: `const query = "SELECT * FROM users WHERE email = '" + email + "'";\nlocalStorage.setItem("jwt_token", token);\nconst res = await fetch("/api/profile");\nif (x == 0) {}`,
  },
  {
    id: "tests",
    label: "Test Case Generator",
    desc: "Generate a clean Arrange-Act-Assert Vitest starter test suite for any function.",
    icon: FlaskConical,
    color: "#20c997",
    placeholder: "Paste a function signature or code block...",
    sample: `export function calculateDiscount(price: number, percent: number) {\n  if (percent < 0 || percent > 100) throw new Error("Invalid percent");\n  return Number((price - price * (percent / 100)).toFixed(2));\n}`,
  },
  {
    id: "resume",
    label: "Resume Bullet Improver",
    desc: "Turn plain project descriptions into crisp, honest, ATS-clean bullets (no fake metrics).",
    icon: FileText,
    color: "#3478ff",
    placeholder: "Describe what you built in plain English...",
    extraLabel: "Technologies Used",
    extraPlaceholder: "e.g., React, Node.js, PostgreSQL, Vitest",
    sample: "a multi-user task management app with login and kanban columns",
    sampleExtra: "Next.js, TypeScript, PostgreSQL, Prisma, Zod, Vitest",
  },
];

const OFFICIAL_AI_ASSISTANTS = [
  { name: "GitHub Copilot", role: "IDE autocomplete, inline chat & PR reviews", url: "https://github.com/features/copilot" },
  { name: "Cursor", role: "AI-native code editor for multi-file edits", url: "https://www.cursor.com/" },
  { name: "Google Gemini / Antigravity", role: "Agentic coding, planning & research workflows", url: "https://ai.google.dev/gemini-api/docs" },
  { name: "OWASP AI Security Guide", role: "Securing LLM apps & defending prompt injection", url: "https://owasp.org/www-project-top-10-for-large-language-model-applications/" },
];

export function AiToolsClient() {
  const [activeId, setActiveId] = useState<AiToolId>("prompt");
  const [input, setInput] = useState(TOOLS[0].sample);
  const [extra, setExtra] = useState(TOOLS[0].sampleExtra || "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<AiToolOutput | null>(null);
  const [copied, setCopied] = useState(false);

  const activeTool = TOOLS.find((t) => t.id === activeId) || TOOLS[0];

  function switchTool(id: AiToolId) {
    const next = TOOLS.find((t) => t.id === id) || TOOLS[0];
    setActiveId(id);
    setInput(next.sample);
    setExtra(next.sampleExtra || "");
    setResult(null);
    setError("");
    setCopied(false);
  }

  async function runTool() {
    setError("");
    setLoading(true);
    setCopied(false);
    try {
      const res = await fetch("/api/ai-tools", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tool: activeId, input, extra }),
      });
      if (!res.ok) {
        if (res.status === 404 || res.status === 405) {
          setResult(runBuiltinAiTool({ tool: activeId, input, extra }));
          return;
        }
        const data = await res.json().catch(() => ({}));
        setError(data.error || "Unable to run tool");
        return;
      }
      const data = await res.json();
      setResult(data.result);
    } catch {
      if (input.trim().length < 5) {
        setError("Please enter at least 5 characters.");
      } else {
        setResult(runBuiltinAiTool({ tool: activeId, input, extra }));
      }
    } finally {
      setLoading(false);
    }
  }

  async function copyOutput() {
    if (!result) return;
    await navigator.clipboard.writeText(result.outputText);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <div className="space-y-8">
      {/* Tool Selector Bento Grid */}
      <div className="stagger-grid grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {TOOLS.map((t) => {
          const Icon = t.icon;
          const active = t.id === activeId;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => switchTool(t.id)}
              className={`bento-tile rounded-2xl border p-4 text-left transition cursor-pointer ${
                active
                  ? "border-[#3478ff] bg-[#15213c] shadow-lg shadow-blue-600/20"
                  : "glass-card hover:border-[#3478ff]/50"
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className="bento-icon flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                  style={{ backgroundColor: `${t.color}24`, border: `1px solid ${t.color}50`, color: t.color }}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-bold text-white">{t.label}</div>
                  <p className="mt-1 text-[11px] leading-relaxed text-[#a7b2cb]">{t.desc}</p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Interactive Workspace */}
      <div className="grid gap-5 lg:grid-cols-2">
        {/* Input Panel */}
        <div className="glass-card rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="flex items-center gap-2 text-base font-bold text-white">
              <activeTool.icon className="h-4 w-4" style={{ color: activeTool.color }} />
              {activeTool.label}
            </h2>
            <button
              type="button"
              onClick={() => {
                setInput(activeTool.sample);
                setExtra(activeTool.sampleExtra || "");
              }}
              className="text-[11px] font-semibold text-[#20c8f5] hover:underline cursor-pointer"
            >
              Load Sample
            </button>
          </div>

          {activeTool.extraLabel && (
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#a7b2cb]">{activeTool.extraLabel}</label>
              <input
                value={extra}
                onChange={(e) => setExtra(e.target.value)}
                placeholder={activeTool.extraPlaceholder}
                className="w-full rounded-xl border border-[#253454] bg-[#080d1b] px-3.5 py-2 text-xs text-white outline-none focus:border-[#3478ff]"
              />
            </div>
          )}

          <div>
            <label className="mb-1.5 block text-xs font-medium text-[#a7b2cb]">Your Input</label>
            <textarea
              rows={9}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={activeTool.placeholder}
              spellCheck={false}
              className="w-full rounded-xl border border-[#253454] bg-[#080d1b] p-3.5 font-mono text-xs leading-relaxed text-slate-100 outline-none focus:border-[#3478ff]"
            />
          </div>

          {error && (
            <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-200">
              {error}
            </div>
          )}

          <button
            type="button"
            onClick={runTool}
            disabled={loading || input.trim().length < 3}
            className="gradient-btn btn-shimmer inline-flex w-full items-center justify-center gap-2 rounded-xl py-3 text-xs sm:text-sm font-bold text-white cursor-pointer disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Running {activeTool.label}...
              </>
            ) : (
              <>
                <Play className="h-4 w-4" /> Run {activeTool.label}
              </>
            )}
          </button>
        </div>

        {/* Output Panel */}
        <div className="glass-card rounded-2xl p-6 flex flex-col space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-bold text-white">Result Output</h2>
              <p className="text-[11px] text-[#7886a5]">
                {result
                  ? `Provider: ${result.provider === "gemini" ? "Gemini API" : "DEVPATH Built-In Engine (No API Key Needed)"}`
                  : "Always review, understand, and test AI-assisted suggestions before shipping."}
              </p>
            </div>
            {result && (
              <button
                type="button"
                onClick={copyOutput}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#253454] bg-[#15213c] px-3 py-1.5 text-xs font-semibold text-white hover:border-[#3478ff] cursor-pointer"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-[#20c997]" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? "Copied!" : "Copy"}
              </button>
            )}
          </div>

          {!result ? (
            <div className="flex flex-1 flex-col items-center justify-center rounded-xl border border-dashed border-[#253454] bg-[#080d1b]/50 p-10 text-center">
              <Sparkles className="h-9 w-9 text-[#a66bff] mb-3 animate-pulse" />
              <div className="text-sm font-bold text-white">Ready to Run</div>
              <p className="mt-1 max-w-xs text-xs text-[#7886a5]">
                Click <strong className="text-white">Run {activeTool.label}</strong> to inspect structured output directly inside DEVPATH.
              </p>
            </div>
          ) : (
            <div className="anim-pop-in space-y-4 flex-1 flex flex-col">
              <div className="rounded-xl border border-[#3478ff]/30 bg-[#3478ff]/10 px-4 py-3">
                <div className="text-xs font-bold text-white">{result.title}</div>
                <div className="text-[11px] text-[#a7b2cb] mt-0.5">{result.summary}</div>
              </div>

              {result.findings && result.findings.length > 0 && (
                <div className="space-y-2">
                  {result.findings.map((f, i) => (
                    <div
                      key={i}
                      style={{ animationDelay: `${i * 70}ms` }}
                      className={`anim-pop-in rounded-xl border p-3 text-xs space-y-1 ${
                        f.severity === "high"
                          ? "border-rose-500/40 bg-rose-500/10"
                          : f.severity === "medium"
                            ? "border-amber-500/40 bg-amber-500/10"
                            : f.severity === "good"
                              ? "border-emerald-500/40 bg-emerald-500/10"
                              : "border-blue-500/30 bg-blue-500/10"
                      }`}
                    >
                      <div className="flex items-center gap-1.5 font-bold text-white">
                        {f.severity === "good" ? (
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                        ) : (
                          <AlertTriangle className="h-3.5 w-3.5 text-amber-300" />
                        )}
                        <span className="uppercase text-[10px] opacity-80">[{f.severity}]</span>
                        {f.title}
                      </div>
                      <div className="text-[#a7b2cb]">{f.detail}</div>
                      <div className="text-[#20c997]">Fix: {f.fix}</div>
                    </div>
                  ))}
                </div>
              )}

              <pre className="flex-1 max-h-96 overflow-auto rounded-xl border border-[#253454] bg-[#060a16] p-4 text-xs leading-relaxed text-slate-100 whitespace-pre-wrap">
                <code>{result.outputText}</code>
              </pre>

              <div className="flex flex-wrap gap-1.5">
                {result.highlights.map((h) => (
                  <span key={h} className="rounded-md border border-[#253454] bg-[#0d1427] px-2.5 py-1 text-[10px] font-medium text-[#a7b2cb]">
                    ✓ {h}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Industry AI Coding Tools Reference Strip */}
      <section className="glass-card rounded-2xl p-6 space-y-4">
        <div>
          <h3 className="text-base font-bold text-white">Official AI Developer Tools &amp; Guides</h3>
          <p className="text-xs text-[#7886a5]">Optional external AI coding assistants developers pair with core engineering fundamentals.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {OFFICIAL_AI_ASSISTANTS.map((a) => (
            <a
              key={a.name}
              href={a.url}
              target="_blank"
              rel="noreferrer"
              className="bento-tile rounded-xl border border-[#253454] bg-[#0d1427] p-4 flex flex-col justify-between gap-2 hover:border-[#3478ff]"
            >
              <div>
                <div className="text-xs font-bold text-white">{a.name}</div>
                <p className="mt-1 text-[11px] text-[#7886a5]">{a.role}</p>
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#20c8f5]">
                Official Site <ExternalLink className="h-3 w-3" />
              </span>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
