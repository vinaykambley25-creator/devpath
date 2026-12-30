import { safeJsonParse } from "./utils";

export interface TutorContext {
  studentName: string;
  knowledgeLevel: string;
  careerTrackName: string;
  completedLessonsCount: number;
  weakTags: string[];
  lesson?: {
    slug: string;
    title: string;
    summary: string;
    beginnerExplanation: string;
    intermediateExplanation: string;
    advancedExplanation: string;
    terminology: Array<{ term: string; definition: string }>;
    commonMistakes: Array<{ mistake: string; why: string; fix: string }>;
    interviewQuestions: Array<{ question: string; answer: string; difficulty: string }>;
    syntaxBlock: string;
  } | null;
}

export interface TutorRequest {
  message: string;
  mode: "tutor" | "hint" | "debug" | "quiz" | "interview";
  context: TutorContext;
}

const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

export function checkAiRateLimit(userId: string): { allowed: boolean; remaining: number } {
  const maxPerHour = Number(process.env.AI_RATE_LIMIT_PER_HOUR || "40");
  const now = Date.now();
  const entry = rateLimitMap.get(userId);
  if (!entry || entry.resetAt <= now) {
    rateLimitMap.set(userId, { count: 1, resetAt: now + 3600_000 });
    return { allowed: true, remaining: maxPerHour - 1 };
  }
  if (entry.count >= maxPerHour) {
    return { allowed: false, remaining: 0 };
  }
  entry.count += 1;
  return { allowed: true, remaining: maxPerHour - entry.count };
}

export function buildSystemPrompt(ctx: TutorContext, mode: TutorRequest["mode"]): string {
  const lessonBlock = ctx.lesson
    ? `\nCURRENT LESSON: ${ctx.lesson.title}\nSUMMARY: ${ctx.lesson.summary}\nBEGINNER NOTES: ${ctx.lesson.beginnerExplanation.slice(0, 600)}\nCOMMON MISTAKES: ${ctx.lesson.commonMistakes.map((m) => m.mistake).join("; ")}`
    : "\nNo specific lesson is pinned right now.";

  return `You are DEVPATH's personal software engineering tutor.
Student: ${ctx.studentName} | Level: ${ctx.knowledgeLevel} | Career Track: ${ctx.careerTrackName}
Completed Lessons: ${ctx.completedLessonsCount} | Weak Topics: ${ctx.weakTags.join(", ") || "None recorded yet"}
Teaching Mode: ${mode}
Rules:
- Stay grounded in the DEVPATH curriculum and current lesson.
- Give hints BEFORE revealing complete solutions.
- Use simple, encouraging English and define jargon before using it.
- Never claim DEVPATH guarantees employment or invent salary statistics.${lessonBlock}`;
}

export async function generateTutorReply(req: TutorRequest): Promise<{
  reply: string;
  provider: "openai" | "gemini" | "devpath-curriculum-engine";
}> {
  const systemPrompt = buildSystemPrompt(req.context, req.mode);

  // Optional live Gemini API integration if configured
  if (process.env.GEMINI_API_KEY) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            system_instruction: { parts: [{ text: systemPrompt }] },
            contents: [{ role: "user", parts: [{ text: req.message }] }],
          }),
        }
      );
      if (res.ok) {
        const data = await res.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) return { reply: text, provider: "gemini" };
      }
    } catch {
      // Fallback cleanly to deterministic curriculum-grounded tutor
    }
  }

  // Optional live OpenAI API integration if configured
  if (process.env.OPENAI_API_KEY) {
    try {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          max_tokens: 650,
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: req.message },
          ],
        }),
      });
      if (res.ok) {
        const data = await res.json();
        const text = data?.choices?.[0]?.message?.content;
        if (text) return { reply: text, provider: "openai" };
      }
    } catch {
      // Fallback cleanly
    }
  }

  return {
    reply: buildCurriculumGroundedReply(req),
    provider: "devpath-curriculum-engine",
  };
}

export function buildCurriculumGroundedReply({ message, mode, context }: TutorRequest): string {
  const q = message.toLowerCase();
  const lesson = context.lesson;

  if (mode === "hint") {
    if (lesson) {
      return `### Hint-First Guide for **${lesson.title}**\n\nBefore looking at a full solution, break the problem into 3 tiny steps:\n\n1. **Identify the input & output** — what exact data goes in, and what should come back?\n2. **Recall the core rule:** ${lesson.summary}\n3. **Check the most common trap:** ${lesson.commonMistakes[0]?.mistake || "Verify your variable types and boundary conditions."}\n\n${lesson.syntaxBlock ? `**Syntax reminder (skeleton only):**\n\`\`\`\n${lesson.syntaxBlock.slice(0, 260)}\n\`\`\`\n` : ""}Reply with what you have tried so far, and I will give you the next targeted hint!`;
    }
    return `### Hint-First Problem Solving\n\n1. Restate the problem in one plain English sentence.\n2. Write down one small example input and manually trace the expected output.\n3. Check edge cases: empty input, zero, negative numbers, or duplicate values.\n\nPaste the exercise prompt or your draft attempt and I will guide you step by step without spoiling the full solution.`;
  }

  if (mode === "debug") {
    const commonFix = lesson?.commonMistakes[0]
      ? `\n\n**Common bug in ${lesson.title}:**\n- *Mistake:* ${lesson.commonMistakes[0].mistake}\n- *Why it happens:* ${lesson.commonMistakes[0].why}\n- *How to fix:* ${lesson.commonMistakes[0].fix}`
      : "";
    return `### Systematic Debugging Checklist\n\nLet's trace your issue like a senior engineer:\n\n1. **Read the first line of the error** — find the exact file name, line number, and error type (\`SyntaxError\`, \`TypeError\`, \`ReferenceError\`).\n2. **Check assumptions with logs** — print the value *and* type right before the failing line.\n3. **Compare expected vs actual** — did a function return \`undefined\`, an array instead of an object, or a string instead of a number?\n4. **Isolate one change** — fix one line at a time and re-run the smallest failing test.${commonFix}\n\nPaste your exact error message and the snippet around that line for a line-by-line hint.`;
  }

  if (mode === "interview") {
    if (lesson && lesson.interviewQuestions.length > 0) {
      const iq = lesson.interviewQuestions[0];
      return `### Mock Interview Prompt (**${lesson.title}** — ${iq.difficulty})\n\n**Question:** ${iq.question}\n\nHow to structure a strong answer:\n1. **Direct definition** in 1–2 simple sentences.\n2. **Practical example** from a real app on your **${context.careerTrackName}** track.\n3. **Trade-off or edge case** (why it matters in production).\n\nWrite your answer below and I will compare it against the key points.\n\n*(When you're ready, ask "reveal answer" to inspect the reference explanation.)*`;
    }
    return `### Interview Practice — **${context.careerTrackName}** Track\n\nLet's practice explaining concepts clearly:\n\n**Prompt:** Pick a recent project or lesson you completed and explain *one technical decision you made*, *why you chose it*, and *what you would improve with more time*.\n\nTip: Avoid memorized buzzwords — interviewers listen for clear reasoning and honest understanding.`;
  }

  if (mode === "quiz") {
    if (lesson && lesson.terminology.length > 0) {
      const term = lesson.terminology[0];
      return `### Quick Concept Check — **${lesson.title}**\n\n**Question:** In your own words, what is **${term.term}**, and where would you actually use it when building a real app?\n\n*Bonus challenge:* Name one mistake beginners commonly make with ${lesson.title.toLowerCase()}.`;
    }
    return `### Quick Check for **${context.careerTrackName}**\n\nTry answering without notes:\n1. What problem does HTTP solve between a browser and a server?\n2. Why do we use variables and functions instead of repeating raw values?\n3. What is the difference between a bug in *syntax* and a bug in *logic*?`;
  }

  // Default tutor mode grounded in current lesson
  if (lesson) {
    if (q.includes("reveal") && lesson.interviewQuestions.length > 0) {
      return `### Reference Answer — **${lesson.title}**\n\n**Q:** ${lesson.interviewQuestions[0].question}\n\n**Answer:** ${lesson.interviewQuestions[0].answer}\n\nNotice how the answer stays concise, practical, and accurate.`;
    }
    if (q.includes("simple") || q.includes("beginner") || q.includes("eli5") || q.includes("zero")) {
      return `### Simple Explanation — **${lesson.title}**\n\n${lesson.beginnerExplanation}\n\n**Key terms to remember:**\n${lesson.terminology.slice(0, 3).map((t) => `- **${t.term}:** ${t.definition}`).join("\n")}\n\nWant an **intermediate practical example**, a **debugging hint**, or a **quick check question** next?`;
    }
    if (q.includes("advanced") || q.includes("production") || q.includes("scale")) {
      return `### Advanced / Production View — **${lesson.title}**\n\n${lesson.advancedExplanation}\n\n**Avoid this pitfall:** ${lesson.commonMistakes[0]?.mistake || "Skipping validation and edge-case tests."}`;
    }
    if (q.includes("mistake") || q.includes("error") || q.includes("wrong")) {
      return `### Common Mistakes in **${lesson.title}**\n\n${lesson.commonMistakes.map((m, i) => `${i + 1}. **${m.mistake}**\n   - *Why:* ${m.why}\n   - *Fix:* ${m.fix}`).join("\n\n")}`;
    }
    return `### DEVPATH Tutor — **${lesson.title}**\n\nHi ${context.studentName}! You're studying on the **${context.careerTrackName}** track (${context.completedLessonsCount} lesson(s) completed so far).\n\n**Direct takeaway for your question:**\n${lesson.summary}\n\n**Beginner lens:** ${lesson.beginnerExplanation.slice(0, 380)}...\n\n**Next smart action:**\n- Switch to **Intermediate** mode when you understand the basics.\n- Ask me for **"simple explanation"**, **"common mistakes"**, **"hint"**, or **"interview question"** tied directly to this lesson.${context.weakTags.length > 0 ? `\n\n*Revision note:* Your recent quiz history shows extra practice will help with **${context.weakTags.slice(0, 3).join(", ")}**.` : ""}`;
  }

  return `### DEVPATH Personal Tutor\n\nHi ${context.studentName}! I have your **${context.careerTrackName}** track context loaded (${context.completedLessonsCount} completed lesson(s)).\n\nHere is how I can help right now:\n- **Understand concepts:** Open any lesson or ask about HTML, CSS, JavaScript, React, Node.js, Java/Spring Boot, Python/FastAPI, SQL, Git, Testing, DSA, System Design, or AI engineering.\n- **Hint-first coding help:** Switch mode to **Hint** and paste your attempt.\n- **Debug errors:** Switch mode to **Debug** and paste the exact error output.\n- **Practice interviews:** Switch mode to **Interview** for role-specific prompts.${context.weakTags.length > 0 ? `\n\n**Topics flagged for revision:** ${context.weakTags.slice(0, 4).join(", ")}` : ""}\n\n*Note: Live LLM keys (\`OPENAI_API_KEY\` or \`GEMINI_API_KEY\`) can be added in \`.env\` to enable generative responses; right now DEVPATH is running its built-in curriculum-grounded tutor engine.*`;
}

export function parseWeakTagsFromAttempts(attempts: Array<{ weakTagsJson: string }>): string[] {
  const counts = new Map<string, number>();
  for (const a of attempts) {
    const tags = safeJsonParse<string[]>(a.weakTagsJson, []);
    for (const tag of tags) {
      counts.set(tag, (counts.get(tag) || 0) + 1);
    }
  }
  return Array.from(counts.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([t]) => t)
    .slice(0, 6);
}
