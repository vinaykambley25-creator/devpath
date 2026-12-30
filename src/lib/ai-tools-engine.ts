export type AiToolId =
  | "prompt"
  | "explain"
  | "debug"
  | "review"
  | "tests"
  | "resume";

export interface AiToolInput {
  tool: AiToolId;
  input: string;
  extra?: string;
}

export interface ReviewFinding {
  severity: "high" | "medium" | "low" | "good";
  title: string;
  detail: string;
  fix: string;
}

export interface AiToolOutput {
  provider: "openai" | "gemini" | "devpath-builtin-engine";
  title: string;
  summary: string;
  outputText: string;
  highlights: string[];
  findings?: ReviewFinding[];
}

const toolRateMap = new Map<string, { count: number; resetAt: number }>();

export function checkToolRateLimit(key: string): { allowed: boolean; remaining: number } {
  const max = Number(process.env.AI_RATE_LIMIT_PER_HOUR || "40");
  const now = Date.now();
  const entry = toolRateMap.get(key);
  if (!entry || entry.resetAt <= now) {
    toolRateMap.set(key, { count: 1, resetAt: now + 3600_000 });
    return { allowed: true, remaining: max - 1 };
  }
  if (entry.count >= max) return { allowed: false, remaining: 0 };
  entry.count += 1;
  return { allowed: true, remaining: max - entry.count };
}

function detectLanguage(code: string): string {
  if (/^\s*(SELECT|INSERT|UPDATE|DELETE|CREATE TABLE|WITH)\b/im.test(code)) return "SQL";
  if (/\bdef\s+\w+\s*\(|\bimport\s+\w+\s*$|:\s*$/m.test(code) && !code.includes("{")) return "Python";
  if (/\bpublic\s+(class|static|record|interface)\b/.test(code)) return "Java";
  if (/#include\s*</.test(code)) return "C++";
  if (/\binterface\s+\w+|\b:\s*(string|number|boolean)\b/.test(code)) return "TypeScript";
  if (/<\w+[\s>]/.test(code) && /return\s*\(/.test(code)) return "React / JSX";
  return "JavaScript";
}

export function runBuiltinAiTool({ tool, input, extra = "" }: AiToolInput): AiToolOutput {
  const clean = input.trim();

  if (tool === "prompt") {
    const stack = extra.trim() || "Next.js, TypeScript, Tailwind CSS, PostgreSQL";
    const output = [
      `## Role & Context`,
      `You are a senior software engineer working inside a ${stack} codebase.`,
      ``,
      `## Task`,
      clean,
      ``,
      `## Technical Requirements & Constraints`,
      `- Reuse existing helpers, components, and conventions — do not duplicate logic.`,
      `- Validate all user inputs server-side (e.g., Zod / Pydantic / Bean Validation).`,
      `- Handle loading, empty, and error states cleanly with clear HTTP status codes.`,
      `- Keep code modular, strongly typed, and accessible (semantic HTML & keyboard support).`,
      `- Never hardcode secrets, API keys, or mock data as final output.`,
      ``,
      `## Security & Verification`,
      `- Explain any database/auth changes before editing.`,
      `- List 3 test cases (happy path, edge case, error/unauthorized case).`,
      `- Run typecheck and tests and report exact results honestly.`,
    ].join("\n");

    return {
      provider: "devpath-builtin-engine",
      title: "Structured Engineering Prompt",
      summary: `Ready to paste into GitHub Copilot, Cursor, or Antigravity targeting ${stack}.`,
      outputText: output,
      highlights: [
        "Separates role, task, constraints, and verification cleanly",
        "Includes server-side validation and security guardrails",
        "Requests explicit test cases so you can verify AI output",
      ],
    };
  }

  if (tool === "explain") {
    const lang = detectLanguage(clean);
    const lines = clean.split(/\r?\n/).filter((l) => l.trim().length > 0);
    const fnMatches = Array.from(
      clean.matchAll(/(?:function\s+(\w+)|const\s+(\w+)\s*=\s*(?:async\s*)?\(|def\s+(\w+)\s*\()/g)
    ).map((m) => m[1] || m[2] || m[3]);
    const hasAsync = /\basync\b|\bawait\b|\.then\(|Promise/.test(clean);
    const hasLoop = /\b(for|while)\s*\(|\.map\(|\.filter\(|\.reduce\(|\.forEach\(|for\s+\w+\s+in\b/.test(clean);
    const hasBranch = /\b(if|else|switch|case)\b|\?.*:/.test(clean);
    const hasTry = /\btry\s*\{|\btry\s*:|\bcatch\s*\(/.test(clean);

    const bullets = [
      `• Detected language: **${lang}** (${lines.length} non-empty line${lines.length === 1 ? "" : "s"}).`,
      fnMatches.length > 0
        ? `• Defined function(s): ${Array.from(new Set(fnMatches)).map((n) => `\`${n}()\``).join(", ")}.`
        : `• Runs top-level statements (no named function declaration detected).`,
      hasAsync ? `• Uses **asynchronous execution** (\`async/await\` or Promises) — verify errors and \`res.ok\` are handled.` : null,
      hasLoop ? `• Iterates over data using loops or array methods — check empty-array edge cases.` : null,
      hasBranch ? `• Contains conditional branching — test both truthy and falsy paths.` : null,
      hasTry ? `• Includes explicit error handling (\`try/catch\`).` : `• No \`try/catch\` detected — add error handling around I/O, JSON parsing, or network calls.`,
    ].filter(Boolean) as string[];

    return {
      provider: "devpath-builtin-engine",
      title: `${lang} Code Breakdown`,
      summary: `Plain-English structural walkthrough of your ${lines.length}-line ${lang} snippet.`,
      outputText: `${bullets.join("\n")}\n\nNext Step to Deepen Understanding:\n1. Trace a tiny sample input through every branch manually.\n2. Ask: what happens if the input is empty, null, or invalid?\n3. Write one unit test checking the expected output.`,
      highlights: [
        `Language detected: ${lang}`,
        `${fnMatches.length} function declaration(s) identified`,
        `Async: ${hasAsync ? "Yes" : "No"} · Loops: ${hasLoop ? "Yes" : "No"}`,
      ],
    };
  }

  if (tool === "debug") {
    const low = clean.toLowerCase();
    let diagnosis = "General Runtime / Logic Error";
    let cause = "An assumption in your code did not match the actual runtime value or environment.";
    let steps = [
      "Read the very first error line and locate the exact file + line number.",
      "Log both the value and `typeof` of inputs right before the failing line.",
      "Reproduce with the smallest possible input and change one line at a time.",
    ];

    if (low.includes("cannot read propert") || low.includes("undefined") || low.includes("typeerror")) {
      diagnosis = "TypeError — Accessing Property on undefined / null";
      cause = "A variable you expected to be an object/array is actually `undefined` or `null` (common before async data arrives or when an API field name differs).";
      steps = [
        "Verify the exact variable name and API JSON key spelling.",
        "Use optional chaining (`user?.profile?.name`) or an explicit guard (`if (!data) return null;`).",
        "Check if you forgot `await` on an async function returning a Promise.",
      ];
    } else if (low.includes("syntaxerror") || low.includes("unexpected token")) {
      diagnosis = "SyntaxError — Code Structure / JSON Parse Issue";
      cause = "Missing bracket `}`, parenthesis `)`, comma, quote, OR calling `response.json()` on an HTML error page instead of JSON.";
      steps = [
        "Check the line *immediately above* the reported line for an unclosed quote or brace.",
        "If parsing `fetch`, verify `response.ok` and `Content-Type: application/json` first.",
        "Check for smart/curly quotes (`“”`) accidentally pasted into code.",
      ];
    } else if (low.includes("referenceerror") || low.includes("is not defined")) {
      diagnosis = "ReferenceError — Missing Import or Scope Issue";
      cause = "The identifier was never imported, misspelled, or declared inside a tighter block scope (`let`/`const`).";
      steps = [
        "Check exact casing (`userName` vs `username`).",
        "Confirm the module is imported at the top of the file.",
        "Verify the variable is not declared only inside an `if` block or another function.",
      ];
    } else if (low.includes("cors")) {
      diagnosis = "CORS Policy Blocked Browser Request";
      cause = "Your frontend origin (e.g., `localhost:3000`) called a backend origin lacking an explicit `Access-Control-Allow-Origin` header.";
      steps = [
        "Configure an explicit allowed-origin list on the backend API (avoid `*` with credentials).",
        "Handle `OPTIONS` preflight requests cleanly on the server.",
        "In Next.js, proxy external APIs through your own `/api/...` Route Handler.",
      ];
    } else if (low.includes("hydration")) {
      diagnosis = "React Hydration Mismatch";
      cause = "HTML rendered on the server differed from the first render in the browser (often caused by `new Date()`, `Math.random()`, `window`, or invalid nested tags like `<p><div>`).";
      steps = [
        "Move browser-only reads (`localStorage`, `window`, live clock) inside `useEffect`.",
        "Ensure valid HTML nesting (never put `<div>` inside `<p>` or `<button>` inside `<button>`).",
        "Format dates with an explicit fixed timezone on SSR or render after mount.",
      ];
    } else if (low.includes("401") || low.includes("403")) {
      diagnosis = low.includes("401") ? "HTTP 401 — Unauthenticated Request" : "HTTP 403 — Forbidden Permission";
      cause = low.includes("401")
        ? "Missing, expired, or invalid login cookie/token."
        : "You are logged in, but your role or ownership check denied access.";
      steps = [
        "Inspect Request Headers in DevTools → Network tab to confirm Cookie / Authorization header is sent.",
        "Verify server session verification and role check logic.",
        "Check cookie flags (`SameSite`, `Secure`) when testing localhost vs HTTPS.",
      ];
    } else if (low.includes("econnrefused") || low.includes("prisma") || low.includes("sql")) {
      diagnosis = "Database Connection / Query Error";
      cause = "Database service is stopped, `DATABASE_URL` is wrong, schema wasn't pushed, or a constraint/column name failed.";
      steps = [
        "Confirm `.env` `DATABASE_URL` points to a running database instance.",
        "Run `npx prisma generate && npx prisma db push` after schema edits.",
        "Check exact column names, types, and `UNIQUE` / `FOREIGN KEY` constraints.",
      ];
    }

    return {
      provider: "devpath-builtin-engine",
      title: diagnosis,
      summary: cause,
      outputText: `## Root Cause\n${cause}\n\n## Step-by-Step Fix Checklist\n${steps.map((s, i) => `${i + 1}. ${s}`).join("\n")}`,
      highlights: [
        `Matched pattern: ${diagnosis.split("—")[0].trim()}`,
        "Isolate the exact line before changing code",
        "Add a regression test once fixed",
      ],
    };
  }

  if (tool === "review") {
    const findings: ReviewFinding[] = [];
    if (/\beval\s*\(|new\s+Function\s*\(/.test(clean)) {
      findings.push({ severity: "high", title: "Dynamic code execution (`eval` / `new Function`)", detail: "Executes arbitrary strings and enables critical code injection / XSS.", fix: "Replace with explicit lookup maps, safe parsers, or isolated sandbox iframes." });
    }
    if (/dangerouslySetInnerHTML|\.innerHTML\s*=/.test(clean)) {
      findings.push({ severity: "high", title: "Potential XSS sink (`innerHTML` / `dangerouslySetInnerHTML`)", detail: "Injecting raw HTML allows attackers to run scripts in users' browsers.", fix: "Render plain JSX text or sanitize strictly with DOMPurify before injection." });
    }
    if (/SELECT\s+.*['"]\s*\+|DELETE\s+.*['"]\s*\+|WHERE\s+.*\$?\{/i.test(clean)) {
      findings.push({ severity: "high", title: "Possible SQL Injection (string concatenation)", detail: "Interpolating user input directly inside SQL lets attackers alter query logic.", fix: "Use parameterized placeholders (`$1`, `?`) or Prisma/ORM query builders." });
    }
    if (/localStorage\.setItem\([^)]*(token|jwt|auth|secret|password)/i.test(clean)) {
      findings.push({ severity: "high", title: "Sensitive token stored in `localStorage`", detail: "Any XSS script on the page can steal tokens stored in Web Storage.", fix: "Store session identifiers inside `HttpOnly`, `SameSite=Lax`, `Secure` cookies." });
    }
    if (/(api[_-]?key|secret|password)\s*[:=]\s*['"][A-Za-z0-9_\-]{8,}['"]/i.test(clean)) {
      findings.push({ severity: "high", title: "Hardcoded secret or credential detected", detail: "Secrets committed to source code can be scraped immediately.", fix: "Move secrets into `.env` (gitignored) and rotate any exposed key." });
    }
    if (/fetch\s*\(/.test(clean) && !/\.ok\b/.test(clean)) {
      findings.push({ severity: "medium", title: "`fetch()` missing `res.ok` check", detail: "`fetch` does not reject on HTTP 404 or 500 — code may parse an error page as JSON.", fix: "Check `if (!res.ok) throw new Error(\`HTTP \${res.status}\`);` before `res.json()`." });
    }
    if (/[^=!]==[^=]|!=[^=]/.test(clean) && !/SQL/i.test(detectLanguage(clean))) {
      findings.push({ severity: "medium", title: "Loose equality (`==` / `!=`) used", detail: "Type coercion can produce bugs like `\"0\" == false` being `true`.", fix: "Use strict equality `===` and `!==`." });
    }
    if (/catch\s*\([^)]*\)\s*\{\s*\}/.test(clean)) {
      findings.push({ severity: "medium", title: "Empty `catch` block swallows errors silently", detail: "Makes bugs invisible in production logs.", fix: "Log/surface a contextual error or return a typed error state." });
    }
    if (/\bvar\s+\w+/.test(clean)) {
      findings.push({ severity: "low", title: "Legacy `var` declaration", detail: "`var` is function-scoped and hoisted, risking subtle loop/shadowing bugs.", fix: "Use `const` by default and `let` only when reassigning." });
    }
    if (findings.length === 0) {
      findings.push({ severity: "good", title: "No common static risk patterns spotted", detail: "Always combine automated checks with peer review, TypeScript strictness, and runtime tests.", fix: "Verify server-side auth/ownership checks and edge-case unit tests." });
    }

    const highCount = findings.filter((f) => f.severity === "high").length;
    return {
      provider: "devpath-builtin-engine",
      title: `Security & Quality Review (${highCount} high-risk)`,
      summary: `Scanned snippet against common OWASP & JavaScript/SQL reliability checks.`,
      outputText: findings.map((f) => `[${f.severity.toUpperCase()}] ${f.title}\n  ${f.detail}\n  Fix: ${f.fix}`).join("\n\n"),
      highlights: [
        `${findings.filter((f) => f.severity === "high").length} high-severity finding(s)`,
        `${findings.filter((f) => f.severity === "medium").length} medium-severity finding(s)`,
        "Note: static heuristics supplement — never replace — full security audits",
      ],
      findings,
    };
  }

  if (tool === "tests") {
    const fnMatch = clean.match(/(?:function\s+(\w+)|const\s+(\w+)\s*=)\s*(?:async\s*)?\(([^)]*)\)/);
    const fnName = fnMatch?.[1] || fnMatch?.[2] || "targetFn";
    const params = (fnMatch?.[3] || "input")
      .split(",")
      .map((p) => p.trim())
      .filter(Boolean);
    const suite = `import { describe, it, expect } from "vitest";\nimport { ${fnName} } from "./module";\n\ndescribe("${fnName}", () => {\n  it("handles a standard valid input (happy path)", () => {\n    // Arrange\n    const result = ${fnName}(${params.map((_, i) => `/* validArg${i + 1} */`).join(", ")});\n    // Assert\n    expect(result).toBeDefined();\n  });\n\n  it("handles empty or boundary input safely", () => {\n    // Replace with realistic empty string / [] / 0 boundary\n    expect(() => ${fnName}(${params.map(() => `""`).join(", ")})).not.toThrow();\n  });\n\n  it("rejects invalid input clearly", () => {\n    // Verify explicit error or fallback behavior\n    expect(${fnName}(${params.map(() => `null as never`).join(", ")})).toBeDefined();\n  });\n});`;

    return {
      provider: "devpath-builtin-engine",
      title: `Vitest Starter Suite for ${fnName}()`,
      summary: `Generated Arrange-Act-Assert scaffolding covering happy path, boundary, and invalid input.`,
      outputText: suite,
      highlights: [
        "Follows Arrange-Act-Assert pattern",
        "Replace placeholder assertions with exact expected outputs",
        "Run with: npx vitest run",
      ],
    };
  }

  // Resume Bullet Improver
  const stackText = extra.trim() || "React, TypeScript, Node.js, PostgreSQL";
  const improved = [
    `Option 1 (Balanced — Recommended):`,
    `• Built ${clean.replace(/\.$/, "")} using ${stackText}, implementing server-side validation, clean REST API contracts, and responsive accessible UI.`,
    ``,
    `Option 2 (Engineering Depth):`,
    `• Engineered ${clean.replace(/\.$/, "")} (${stackText}) with modular layered architecture, relational database modeling, and automated test coverage.`,
    ``,
    `Option 3 (Action-First for Freshers):`,
    `• Designed, tested, and deployed ${clean.replace(/\.$/, "")} in ${stackText} — documented setup steps, architecture, and live demo link in README.`,
    ``,
    `Honesty Tip: Replace generic phrases only with real facts you actually built and can explain in an interview. Never invent user counts or percentages.`,
  ].join("\n");

  return {
    provider: "devpath-builtin-engine",
    title: "Truthful Developer Resume Bullets",
    summary: "Rewritten using Action Verb + Project Scope + Real Stack + Honest Engineering Proof.",
    outputText: improved,
    highlights: [
      "Zero fabricated percentages or fake user stats",
      "ATS-friendly action verbs",
      "Easy to defend in technical interviews",
    ],
  };
}

export async function executeAiTool(payload: AiToolInput): Promise<AiToolOutput> {
  const builtin = runBuiltinAiTool(payload);

  // Optional live Gemini API upgrade when configured in .env
  if (process.env.GEMINI_API_KEY && payload.tool !== "review") {
    try {
      const prompt = `You are DEVPATH's concise software engineering tool (${payload.tool}). Never invent fake stats or salaries. Give practical, accurate, developer-ready output.\n\nInput:\n${payload.input}\n${payload.extra ? `\nContext/Stack: ${payload.extra}` : ""}`;
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: prompt }] }] }),
        }
      );
      if (res.ok) {
        const data = await res.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) {
          return { ...builtin, provider: "gemini", outputText: text };
        }
      }
    } catch {
      // fall back cleanly to built-in deterministic engine
    }
  }

  return builtin;
}
