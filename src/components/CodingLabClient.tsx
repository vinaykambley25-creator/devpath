"use client";

import { useState, useRef, useEffect } from "react";
import {
  Play,
  RotateCcw,
  Lightbulb,
  Eye,
  CheckCircle2,
  XCircle,
  Terminal,
  ShieldCheck,
  Code2,
} from "lucide-react";

export interface LabExercise {
  id: string;
  slug: string;
  title: string;
  description: string;
  language: string;
  difficulty: string;
  category: string;
  starterCode: string;
  solutionCode: string;
  hints: string[];
  testCases: Array<{ name: string; input: string; expected: string; type?: string }>;
  explanation: string;
  solved: boolean;
}

interface TestResult {
  name: string;
  expected: string;
  actual: string;
  passed: boolean;
}

export function CodingLabClient({
  exercises,
  isLoggedIn,
}: {
  exercises: LabExercise[];
  isLoggedIn: boolean;
}) {
  const [selectedId, setSelectedId] = useState(exercises[0]?.id || "");
  const [filterLang, setFilterLang] = useState("all");
  const [code, setCode] = useState(exercises[0]?.starterCode || "");
  const [running, setRunning] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [errorLog, setErrorLog] = useState("");
  const [results, setResults] = useState<TestResult[]>([]);
  const [showHintIdx, setShowHintIdx] = useState(-1);
  const [showSolution, setShowSolution] = useState(false);
  const [solvedIds, setSolvedIds] = useState<Set<string>>(
    () => new Set(exercises.filter((e) => e.solved).map((e) => e.id))
  );
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [sandboxSrcDoc, setSandboxSrcDoc] = useState("");
  const [runNonce, setRunNonce] = useState(0);

  const current = exercises.find((e) => e.id === selectedId) || exercises[0];
  const filtered = filterLang === "all" ? exercises : exercises.filter((e) => e.language === filterLang);

  function selectExercise(ex: LabExercise) {
    setSelectedId(ex.id);
    setCode(ex.starterCode);
    setLogs([]);
    setErrorLog("");
    setResults([]);
    setShowHintIdx(-1);
    setShowSolution(false);
    setSandboxSrcDoc("");
  }

  useEffect(() => {
    function onMessage(ev: MessageEvent) {
      if (!ev.data || ev.data.source !== "devpath-sandbox") return;
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      setRunning(false);
      const { testResults = [], consoleLogs = [], error = "" } = ev.data;
      setLogs(consoleLogs);
      setErrorLog(error);
      setResults(testResults);

      const passedCount = testResults.filter((r: TestResult) => r.passed).length;
      const totalCount = testResults.length;
      const passed = totalCount > 0 && passedCount === totalCount && !error;

      if (passed && current) {
        setSolvedIds((prev) => new Set(prev).add(current.id));
      }
      if (isLoggedIn && current) {
        fetch("/api/lab/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            exerciseId: current.id,
            code,
            passed,
            passedCount,
            totalCount,
            outputLog: consoleLogs.join("\n"),
            errorLog: error,
          }),
        }).catch(() => {});
      }
    }

    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [code, current, isLoggedIn]);

  function runCode() {
    if (!current) return;
    setErrorLog("");
    setLogs([]);
    setResults([]);

    if (current.language === "javascript") {
      setRunning(true);
      const payload = JSON.stringify({ code, tests: current.testCases });
      const escapedPayload = payload.replace(/<\/script>/gi, "<\\/script>");
      const doc = `<!doctype html><html><body><script>
        (function(){
          const logs = [];
          const origLog = console.log;
          console.log = (...args) => {
            logs.push(args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' '));
          };
          const payload = ${escapedPayload};
          let error = '';
          const testResults = [];
          try {
            const evalSource = payload.code;
            for (const tc of payload.tests) {
              try {
                const fn = new Function(evalSource + '; return String(' + tc.input + ');');
                const actual = fn();
                testResults.push({
                  name: tc.name,
                  expected: String(tc.expected),
                  actual: String(actual),
                  passed: String(actual) === String(tc.expected)
                });
              } catch (inner) {
                testResults.push({
                  name: tc.name,
                  expected: String(tc.expected),
                  actual: 'Error: ' + inner.message,
                  passed: false
                });
              }
            }
          } catch (e) {
            error = e.name + ': ' + e.message;
          }
          parent.postMessage({ source: 'devpath-sandbox', testResults, consoleLogs: logs, error }, '*');
        })();
      <\/script></body></html>`;
      setRunNonce((n) => n + 1);
      setSandboxSrcDoc(doc);
      timeoutRef.current = setTimeout(() => {
        setRunning(false);
        setErrorLog("Execution timed out after 2 seconds. Check for infinite loops!");
      }, 2500);
      return;
    }

    // Safe structural validation for HTML, SQL, Python, Java, C++ (never executes untrusted code on server!)
    const staticResults: TestResult[] = current.testCases.map((tc) => {
      const rule = tc.input;
      let passed = false;
      if (rule.startsWith("contains:")) {
        passed = code.includes(rule.slice("contains:".length));
      } else if (rule.startsWith("icontains:")) {
        passed = code.toLowerCase().includes(rule.slice("icontains:".length).toLowerCase());
      } else {
        passed = code.trim().length > 20;
      }
      return {
        name: tc.name,
        expected: "Requirement satisfied",
        actual: passed ? "Found in solution" : "Missing required pattern",
        passed,
      };
    });
    setResults(staticResults);
    setLogs([
      current.language === "html"
        ? "HTML preview rendered in sandboxed frame below."
        : `Structural checks ran safely in browser (arbitrary ${current.language.toUpperCase()} code is never executed on DEVPATH servers).`,
    ]);
    const passedCount = staticResults.filter((r) => r.passed).length;
    const allPass = passedCount === staticResults.length && staticResults.length > 0;
    if (allPass) setSolvedIds((prev) => new Set(prev).add(current.id));
    if (isLoggedIn) {
      fetch("/api/lab/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          exerciseId: current.id,
          code,
          passed: allPass,
          passedCount,
          totalCount: staticResults.length,
        }),
      }).catch(() => {});
    }
  }

  if (!current) return <div className="p-8 text-slate-400">No coding exercises published yet.</div>;

  return (
    <div className="grid gap-5 lg:grid-cols-[300px_minmax(0,1fr)]">
      {/* Hidden isolated execution sandbox iframe for JS (no allow-same-origin!) */}
      {sandboxSrcDoc && (
        <iframe
          key={runNonce}
          title="devpath-js-sandbox"
          sandbox="allow-scripts"
          srcDoc={sandboxSrcDoc}
          className="hidden"
        />
      )}

      {/* Left Exercise List */}
      <aside className="glass-card rounded-2xl p-4 h-fit space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-xs font-bold uppercase tracking-wider text-white">Challenges ({filtered.length})</h2>
          <select
            value={filterLang}
            onChange={(e) => setFilterLang(e.target.value)}
            className="rounded-lg border border-slate-700 bg-slate-950 px-2 py-1 text-[11px] text-slate-200"
          >
            <option value="all">All Languages</option>
            <option value="javascript">JavaScript</option>
            <option value="html">HTML</option>
            <option value="sql">SQL</option>
            <option value="python">Python</option>
          </select>
        </div>
        <div className="space-y-1.5 max-h-[65vh] overflow-y-auto pr-1">
          {filtered.map((ex) => {
            const active = ex.id === current.id;
            const solved = solvedIds.has(ex.id);
            return (
              <button
                key={ex.id}
                type="button"
                onClick={() => selectExercise(ex)}
                className={`w-full rounded-xl border p-3 text-left transition cursor-pointer ${
                  active
                    ? "border-cyan-400/60 bg-cyan-500/10"
                    : "border-slate-800 bg-slate-950/60 hover:border-slate-600"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-white truncate">{ex.title}</span>
                  {solved && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />}
                </div>
                <div className="mt-1 flex items-center gap-1.5 text-[10px]">
                  <span className="rounded bg-blue-500/15 px-1.5 py-0.5 uppercase text-cyan-300 font-semibold">{ex.language}</span>
                  <span className="rounded bg-slate-800 px-1.5 py-0.5 text-slate-300">{ex.difficulty}</span>
                  <span className="text-slate-500">{ex.category}</span>
                </div>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Right Editor + Output */}
      <div className="space-y-5 min-w-0">
        <div className="glass-card rounded-2xl p-6 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-blue-500/15 border border-blue-500/30 px-2.5 py-0.5 text-[11px] font-bold uppercase text-cyan-300">
                {current.language}
              </span>
              <span className="rounded-md bg-slate-800 px-2 py-0.5 text-[11px] text-slate-300">{current.difficulty}</span>
              <span className="rounded-md bg-purple-500/15 px-2 py-0.5 text-[11px] text-purple-200">{current.category}</span>
            </div>
            <span className="inline-flex items-center gap-1.5 text-[11px] text-emerald-300">
              <ShieldCheck className="h-3.5 w-3.5" /> Isolated Browser Sandbox
            </span>
          </div>
          <h1 className="text-xl font-extrabold text-white">{current.title}</h1>
          <p className="text-sm leading-relaxed text-slate-300">{current.description}</p>
        </div>

        {/* Code Editor Card */}
        <div className="glass-card rounded-2xl overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-[#070b1a] px-4 py-2.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300">
              <Code2 className="h-4 w-4 text-cyan-400" /> editor.{current.language === "python" ? "py" : current.language === "sql" ? "sql" : current.language === "html" ? "html" : "js"}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setCode(current.starterCode);
                  setResults([]);
                  setErrorLog("");
                  setLogs([]);
                }}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs text-slate-300 hover:text-white cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" /> Reset
              </button>
              <button
                type="button"
                onClick={() => setShowHintIdx((i) => Math.min(current.hints.length - 1, i + 1))}
                className="inline-flex items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-500/10 px-2.5 py-1.5 text-xs text-amber-200 cursor-pointer"
              >
                <Lightbulb className="h-3.5 w-3.5" /> Hint
              </button>
              <button
                type="button"
                onClick={() => setShowSolution((s) => !s)}
                className="inline-flex items-center gap-1 rounded-lg border border-purple-500/40 bg-purple-500/10 px-2.5 py-1.5 text-xs text-purple-200 cursor-pointer"
              >
                <Eye className="h-3.5 w-3.5" /> {showSolution ? "Hide Solution" : "Solution"}
              </button>
              <button
                type="button"
                onClick={runCode}
                disabled={running}
                className="gradient-btn inline-flex items-center gap-1.5 rounded-lg px-4 py-1.5 text-xs font-bold text-white cursor-pointer"
              >
                <Play className="h-3.5 w-3.5" /> {running ? "Running..." : "Run Tests"}
              </button>
            </div>
          </div>

          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            spellCheck={false}
            rows={12}
            className="w-full resize-y bg-[#040713] p-4 font-mono text-xs leading-6 text-cyan-100 outline-none"
          />
        </div>

        {/* Live HTML Preview */}
        {current.language === "html" && (
          <div className="glass-card rounded-2xl overflow-hidden">
            <div className="border-b border-slate-800 bg-[#070b1a] px-4 py-2 text-xs font-semibold text-slate-300">
              Live Sandboxed HTML Preview
            </div>
            <iframe
              title="html-preview"
              sandbox=""
              srcDoc={`<!doctype html><body style="margin:20px;background:#0a1024;">${code}</body>`}
              className="h-56 w-full bg-[#0a1024]"
            />
          </div>
        )}

        {/* Hints & Solution */}
        {showHintIdx >= 0 && current.hints.length > 0 && (
          <div className="rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 space-y-1.5 text-xs text-amber-100">
            <div className="font-bold text-amber-300">Hint {showHintIdx + 1} of {current.hints.length}:</div>
            {current.hints.slice(0, showHintIdx + 1).map((h, idx) => (
              <p key={idx}>• {h}</p>
            ))}
          </div>
        )}

        {showSolution && (
          <div className="glass-card rounded-2xl p-4 space-y-2 border border-purple-500/30">
            <div className="text-xs font-bold text-purple-300">Reference Solution</div>
            <pre className="overflow-x-auto rounded-xl bg-[#040713] p-3 text-xs text-emerald-200">
              <code>{current.solutionCode}</code>
            </pre>
            <p className="text-xs text-slate-300">{current.explanation}</p>
          </div>
        )}

        {/* Output, Errors & Test Cases */}
        <div className="grid gap-4 md:grid-cols-2">
          <div className="glass-card rounded-2xl p-4 space-y-2">
            <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-200">
              <Terminal className="h-3.5 w-3.5 text-cyan-400" /> Console &amp; Error Panel
            </h3>
            {errorLog && (
              <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-3 font-mono text-xs text-rose-200">
                {errorLog}
              </div>
            )}
            {logs.length > 0 ? (
              <pre className="rounded-xl bg-[#040713] p-3 font-mono text-xs text-slate-200 whitespace-pre-wrap">
                {logs.join("\n")}
              </pre>
            ) : (
              !errorLog && <p className="text-xs text-slate-500">Click &ldquo;Run Tests&rdquo; to inspect output safely.</p>
            )}
          </div>

          <div className="glass-card rounded-2xl p-4 space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">Test Cases</h3>
            {results.length > 0 ? (
              <div className="space-y-2">
                {results.map((r, i) => (
                  <div
                    key={i}
                    style={{ animationDelay: `${i * 90}ms` }}
                    className={`anim-pop-in rounded-xl border p-2.5 text-xs ${
                      r.passed ? "border-emerald-500/30 bg-emerald-500/10" : "border-rose-500/30 bg-rose-500/10"
                    }`}
                  >
                    <div className="flex items-center justify-between font-semibold text-white">
                      <span>{r.name}</span>
                      {r.passed ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                      ) : (
                        <XCircle className="h-4 w-4 text-rose-400" />
                      )}
                    </div>
                    {!r.passed && (
                      <div className="mt-1 font-mono text-[11px] text-slate-200">
                        Expected: <span className="text-emerald-300">{r.expected}</span> · Got:{" "}
                        <span className="text-rose-300">{r.actual}</span>
                      </div>
                    )}
                  </div>
                ))}
                {results.every((r) => r.passed) && (
                  <p className="pt-1 text-xs text-emerald-300">
                    All checks passed! {current.explanation}
                  </p>
                )}
              </div>
            ) : (
              <div className="space-y-1.5 text-xs text-slate-400">
                {current.testCases.map((tc, i) => (
                  <div key={i} className="rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-2">
                    <span className="text-slate-200 font-medium">{tc.name}</span>
                    {!tc.type && (
                      <div className="font-mono text-[10px] text-slate-500 mt-0.5">
                        {tc.input} → {tc.expected}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
