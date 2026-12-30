"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { DiagramView } from "./DiagramView";
import { RichText } from "./RichText";
import {
  CheckCircle2,
  Bookmark,
  BookOpen,
  AlertTriangle,
  Wrench,
  Lightbulb,
  Code2,
  Sparkles,
  ExternalLink,
  Send,
  Loader2,
  ArrowRight,
  ClipboardCheck,
  Award,
  RotateCcw,
} from "lucide-react";

export interface LessonPayload {
  id: string;
  slug: string;
  title: string;
  summary: string;
  estimatedMinutes: number;
  difficulty: string;
  stageNumber: number;
  stageTitle: string;
  courseTitle: string;
  courseSlug: string;
  references: Array<{ label: string; url: string; source: string }>;
  content: {
    introduction: string;
    objectives: string[];
    whatIsConcept: string;
    whyImportant: string;
    whereUsed: string;
    beginnerExplanation: string;
    intermediateExplanation: string;
    advancedExplanation: string;
    terminology: Array<{ term: string; definition: string }>;
    diagramSvgType: string;
    diagramTitle: string;
    diagramCaption: string;
    diagramNodes: Array<{ label: string; sublabel: string; tone: string }>;
    realWorldExamples: Array<{ title: string; scenario: string; explanation: string }>;
    syntaxBlock: string;
    syntaxLanguage: string;
    codeExamples: Array<{
      title: string;
      language: string;
      code: string;
      lineByLine: Array<{ line: string; explanation: string }>;
    }>;
    practicalDemo: string;
    commonMistakes: Array<{ mistake: string; why: string; fix: string }>;
    debuggingGuidance: string[];
    bestPractices: string[];
    interviewQuestions: Array<{ question: string; answer: string; difficulty: string }>;
    lessonSummary: string;
    practicePrompts: string[];
    completionChecklist: string[];
  };
  quiz?: {
    id: string;
    title: string;
    passScore: number;
    questions: Array<{ id: string; prompt: string; options: string[]; topicTag: string }>;
  } | null;
  assignment?: {
    title: string;
    prompt: string;
    deliverables: string[];
    rubric: string[];
    estimatedMinutes: number;
  } | null;
}

export function LessonPlayerClient({
  lesson,
  navLessons,
  nextLesson,
  initialStatus,
  initialLevel,
  initialChecklist,
  initialNote,
  initialBookmarked,
  isLoggedIn,
}: {
  lesson: LessonPayload;
  navLessons: Array<{ slug: string; title: string; stageNumber: number; completed: boolean }>;
  nextLesson: { slug: string; title: string } | null;
  initialStatus: string;
  initialLevel: string;
  initialChecklist: string[];
  initialNote: string;
  initialBookmarked: boolean;
  isLoggedIn: boolean;
}) {
  const router = useRouter();
  const [level, setLevel] = useState<"beginner" | "intermediate" | "advanced">(
    (initialLevel as "beginner" | "intermediate" | "advanced") || "beginner"
  );
  const [status, setStatus] = useState(initialStatus || "in_progress");
  const [checklist, setChecklist] = useState<string[]>(initialChecklist);
  const [note, setNote] = useState(initialNote);
  const [noteSaved, setNoteSaved] = useState("");
  const [bookmarked, setBookmarked] = useState(initialBookmarked);
  const [savingProgress, setSavingProgress] = useState(false);

  // Quiz state
  const [answers, setAnswers] = useState<number[]>(
    lesson.quiz ? lesson.quiz.questions.map(() => -1) : []
  );
  const [quizResult, setQuizResult] = useState<null | {
    percent: number;
    passed: boolean;
    score: number;
    total: number;
    breakdown: Array<{ questionId: string; isCorrect: boolean; correctIdx: number; explanation: string }>;
  }>(null);
  const [submittingQuiz, setSubmittingQuiz] = useState(false);

  // Inline AI tutor state
  const [tutorInput, setTutorInput] = useState("");
  const [tutorMode, setTutorMode] = useState<"tutor" | "hint" | "debug" | "interview">("tutor");
  const [tutorMessages, setTutorMessages] = useState<Array<{ role: "user" | "assistant"; text: string }>>([]);
  const [tutorLoading, setTutorLoading] = useState(false);

  async function saveProgress(nextStatus: string, nextChecklist = checklist, nextLevel = level) {
    setStatus(nextStatus);
    if (!isLoggedIn) return;
    setSavingProgress(true);
    await fetch("/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        lessonId: lesson.id,
        status: nextStatus,
        activeLevel: nextLevel,
        checklistDone: nextChecklist,
      }),
    });
    setSavingProgress(false);
    router.refresh();
  }

  function toggleChecklistItem(item: string) {
    const next = checklist.includes(item)
      ? checklist.filter((i) => i !== item)
      : [...checklist, item];
    setChecklist(next);
    if (isLoggedIn) {
      saveProgress(status, next, level);
    }
  }

  async function handleSaveNote() {
    if (!isLoggedIn) {
      setNoteSaved("Sign in to save notes permanently.");
      return;
    }
    setNoteSaved("Saving...");
    const res = await fetch("/api/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lessonId: lesson.id, content: note }),
    });
    setNoteSaved(res.ok ? "Saved to database ✓" : "Error saving");
    setTimeout(() => setNoteSaved(""), 2500);
  }

  async function handleToggleBookmark() {
    if (!isLoggedIn) {
      router.push("/auth/login");
      return;
    }
    const res = await fetch("/api/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lessonId: lesson.id, toggleBookmark: true }),
    });
    if (res.ok) {
      const data = await res.json();
      setBookmarked(Boolean(data.bookmarked));
    }
  }

  async function handleQuizSubmit() {
    if (!lesson.quiz) return;
    if (!isLoggedIn) {
      router.push("/auth/login");
      return;
    }
    setSubmittingQuiz(true);
    const res = await fetch("/api/quizzes/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ quizId: lesson.quiz.id, answers }),
    });
    setSubmittingQuiz(false);
    if (res.ok) {
      const data = await res.json();
      setQuizResult(data);
      router.refresh();
    }
  }

  async function handleAskTutor(customPrompt?: string) {
    const text = (customPrompt ?? tutorInput).trim();
    if (!text) return;
    if (!isLoggedIn) {
      setTutorMessages((prev) => [
        ...prev,
        { role: "assistant", text: "Please sign in so your personal AI Tutor can save conversation history and read your progress." },
      ]);
      return;
    }
    setTutorMessages((prev) => [...prev, { role: "user", text }]);
    setTutorInput("");
    setTutorLoading(true);
    const res = await fetch("/api/assistant", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: text, mode: tutorMode, lessonSlug: lesson.slug }),
    });
    setTutorLoading(false);
    if (res.ok) {
      const data = await res.json();
      setTutorMessages((prev) => [...prev, { role: "assistant", text: data.reply }]);
    } else {
      const data = await res.json().catch(() => ({}));
      setTutorMessages((prev) => [
        ...prev,
        { role: "assistant", text: data.error || "Unable to reach tutor right now." },
      ]);
    }
  }

  const levelExplanation =
    level === "beginner"
      ? lesson.content.beginnerExplanation
      : level === "intermediate"
        ? lesson.content.intermediateExplanation
        : lesson.content.advancedExplanation;

  return (
    <div className="mx-auto max-w-[1600px] px-4 py-6 sm:px-6">
      <div className="grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)] xl:grid-cols-[260px_minmax(0,1fr)_310px]">
        {/* LEFT SIDEBAR: Curriculum Navigation */}
        <aside className="hidden lg:block">
          <div className="glass-card sticky top-20 rounded-2xl p-4 max-h-[calc(100vh-6rem)] overflow-y-auto">
            <Link
              href={`/courses/${lesson.courseSlug}`}
              className="mb-3 block text-[11px] font-semibold uppercase tracking-wider text-cyan-400 hover:underline"
            >
              ← {lesson.courseTitle}
            </Link>
            <div className="space-y-1.5">
              {navLessons.map((nl) => {
                const active = nl.slug === lesson.slug;
                return (
                  <Link
                    key={nl.slug}
                    href={`/lessons/${nl.slug}`}
                    className={`flex items-start gap-2 rounded-xl px-3 py-2 text-xs transition ${
                      active
                        ? "bg-blue-500/20 border border-blue-500/40 text-white font-semibold"
                        : "text-slate-400 hover:bg-slate-800/70 hover:text-slate-200 border border-transparent"
                    }`}
                  >
                    {nl.completed ? (
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    ) : (
                      <span className="mt-1 h-2 w-2 rounded-full bg-slate-600 shrink-0" />
                    )}
                    <span className="leading-snug">
                      <span className="text-[10px] text-slate-500 mr-1">{String(nl.stageNumber).padStart(2, "0")}</span>
                      {nl.title}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        </aside>

        {/* CENTER: Deep 24-Section Lesson Reader */}
        <article className="space-y-6 min-w-0">
          {/* Header */}
          <div className="glass-card rounded-3xl p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-blue-500/15 border border-blue-500/30 px-2.5 py-0.5 text-[11px] font-bold text-cyan-300">
                  Stage {String(lesson.stageNumber).padStart(2, "0")} · {lesson.stageTitle}
                </span>
                <span className="rounded-full border border-slate-700 bg-slate-900 px-2.5 py-0.5 text-[11px] text-slate-300">
                  {lesson.difficulty} · {lesson.estimatedMinutes} min
                </span>
              </div>
              <button
                type="button"
                onClick={handleToggleBookmark}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                  bookmarked
                    ? "border-amber-400/50 bg-amber-500/15 text-amber-200"
                    : "border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500"
                }`}
              >
                <Bookmark className="h-3.5 w-3.5" fill={bookmarked ? "currentColor" : "none"} />
                {bookmarked ? "Bookmarked" : "Bookmark"}
              </button>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">{lesson.title}</h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-300"><RichText text={lesson.content.introduction} /></p>

            {/* Learning Objectives */}
            <div className="mt-5 rounded-2xl border border-cyan-500/20 bg-cyan-500/5 p-4">
              <h2 className="text-xs font-bold uppercase tracking-wider text-cyan-300 mb-2">Learning Objectives</h2>
              <ul className="space-y-1.5 text-xs text-slate-200">
                {lesson.content.objectives.map((obj) => (
                  <li key={obj} className="flex items-start gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400 shrink-0 mt-0.5" />
                    <RichText text={obj} />
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Core Concept Triad */}
          <div className="grid gap-4 md:grid-cols-3">
            <div className="glass-card rounded-2xl p-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-blue-300 mb-2">What Is It?</h3>
              <p className="text-xs leading-relaxed text-slate-300"><RichText text={lesson.content.whatIsConcept} /></p>
            </div>
            <div className="glass-card rounded-2xl p-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-purple-300 mb-2">Why Important?</h3>
              <p className="text-xs leading-relaxed text-slate-300"><RichText text={lesson.content.whyImportant} /></p>
            </div>
            <div className="glass-card rounded-2xl p-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-300 mb-2">Where Used?</h3>
              <p className="text-xs leading-relaxed text-slate-300"><RichText text={lesson.content.whereUsed} /></p>
            </div>
          </div>

          {/* 3-Level Teaching Engine */}
          <section className="glass-card rounded-2xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-cyan-400" />
                <h2 className="text-base font-bold text-white">Guided Explanation — Choose Your Depth</h2>
              </div>
              <div className="inline-flex rounded-xl border border-slate-700 bg-slate-950 p-1">
                {(["beginner", "intermediate", "advanced"] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => {
                      setLevel(lvl);
                      if (isLoggedIn) saveProgress(status, checklist, lvl);
                    }}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold capitalize transition cursor-pointer ${
                      level === lvl
                        ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white"
                        : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {lvl}
                  </button>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-[#070c1e] p-5 text-sm leading-7 text-slate-200 whitespace-pre-line">
              <RichText text={levelExplanation} />
            </div>
          </section>

          {/* Visual Diagram */}
          {lesson.content.diagramNodes.length > 0 && (
            <DiagramView
              title={lesson.content.diagramTitle}
              caption={lesson.content.diagramCaption}
              nodes={lesson.content.diagramNodes}
              type={lesson.content.diagramSvgType}
            />
          )}

          {/* Important Terminology & Real-World Examples */}
          <div className="grid gap-4 md:grid-cols-2">
            {lesson.content.terminology.length > 0 && (
              <div className="glass-card rounded-2xl p-5">
                <h3 className="text-sm font-bold text-white mb-3">Important Terminology</h3>
                <dl className="space-y-2.5 text-xs">
                  {lesson.content.terminology.map((t) => (
                    <div key={t.term} className="rounded-lg border border-slate-800 bg-slate-950/60 p-3">
                      <dt className="font-bold text-cyan-300">{t.term}</dt>
                      <dd className="mt-0.5 text-slate-300"><RichText text={t.definition} /></dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
            {lesson.content.realWorldExamples.length > 0 && (
              <div className="glass-card rounded-2xl p-5">
                <h3 className="text-sm font-bold text-white mb-3">Real-World Examples</h3>
                <div className="space-y-2.5 text-xs">
                  {lesson.content.realWorldExamples.map((ex) => (
                    <div key={ex.title} className="rounded-lg border border-slate-800 bg-slate-950/60 p-3">
                      <div className="font-bold text-white">{ex.title}</div>
                      <div className="mt-0.5 text-slate-400 italic"><RichText text={ex.scenario} /></div>
                      <div className="mt-1 text-slate-300"><RichText text={ex.explanation} /></div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Syntax & Line-by-Line Code Walkthrough */}
          <section className="glass-card rounded-2xl p-6 space-y-5">
            <div className="flex items-center gap-2">
              <Code2 className="h-5 w-5 text-cyan-400" />
              <h2 className="text-base font-bold text-white">Syntax &amp; Line-by-Line Code Examples</h2>
            </div>

            {lesson.content.syntaxBlock && (
              <div>
                <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Core Syntax ({lesson.content.syntaxLanguage})
                </div>
                <pre className="overflow-x-auto rounded-xl border border-slate-800 bg-[#040713] p-4 text-xs leading-relaxed text-cyan-200">
                  <code>{lesson.content.syntaxBlock}</code>
                </pre>
              </div>
            )}

            {lesson.content.codeExamples.map((ce) => (
              <div key={ce.title} className="space-y-3">
                <div className="text-sm font-bold text-white">{ce.title}</div>
                <pre className="overflow-x-auto rounded-xl border border-slate-800 bg-[#040713] p-4 text-xs leading-relaxed text-slate-100">
                  <code>{ce.code}</code>
                </pre>
                {ce.lineByLine.length > 0 && (
                  <div className="rounded-xl border border-slate-800/80 bg-slate-950/60 p-4 space-y-2">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-blue-300">Line-by-Line Explanation</div>
                    {ce.lineByLine.map((lb, idx) => (
                      <div key={idx} className="text-xs grid sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] gap-2 border-t border-slate-800/60 pt-2 first:border-0 first:pt-0">
                        <code className="text-cyan-300 break-all">{lb.line}</code>
                        <span className="text-slate-300"><RichText text={lb.explanation} /></span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {lesson.content.practicalDemo && (
              <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-4 text-xs text-emerald-100">
                <strong className="block text-emerald-300 mb-1">Practical Hands-On Demo</strong>
                <RichText text={lesson.content.practicalDemo} />
              </div>
            )}
          </section>

          {/* Mistakes, Debugging & Best Practices */}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="glass-card rounded-2xl p-5 space-y-3">
              <h3 className="flex items-center gap-2 text-sm font-bold text-amber-300">
                <AlertTriangle className="h-4 w-4" /> Common Mistakes
              </h3>
              {lesson.content.commonMistakes.map((m) => (
                <div key={m.mistake} className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-3 text-xs space-y-1">
                  <div className="font-bold text-white"><RichText text={m.mistake} /></div>
                  <div className="text-slate-400">Why: <RichText text={m.why} /></div>
                  <div className="text-emerald-300">Fix: <RichText text={m.fix} /></div>
                </div>
              ))}
            </div>
            <div className="glass-card rounded-2xl p-5 space-y-4">
              <div>
                <h3 className="flex items-center gap-2 text-sm font-bold text-cyan-300 mb-2">
                  <Wrench className="h-4 w-4" /> Debugging Guidance
                </h3>
                <ul className="space-y-1.5 text-xs text-slate-300 list-disc pl-4">
                  {lesson.content.debuggingGuidance.map((d) => <li key={d}><RichText text={d} /></li>)}
                </ul>
              </div>
              <div>
                <h3 className="flex items-center gap-2 text-sm font-bold text-purple-300 mb-2">
                  <Lightbulb className="h-4 w-4" /> Best Practices
                </h3>
                <ul className="space-y-1.5 text-xs text-slate-300 list-disc pl-4">
                  {lesson.content.bestPractices.map((b) => <li key={b}><RichText text={b} /></li>)}
                </ul>
              </div>
            </div>
          </div>

          {/* Interview Questions */}
          {lesson.content.interviewQuestions.length > 0 && (
            <section className="glass-card rounded-2xl p-6 space-y-3">
              <h2 className="text-base font-bold text-white">Interview Questions From This Lesson</h2>
              {lesson.content.interviewQuestions.map((iq) => (
                <details key={iq.question} className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
                  <summary className="cursor-pointer text-xs font-bold text-white flex items-center justify-between gap-2">
                    <span><RichText text={iq.question} /></span>
                    <span className="rounded bg-purple-500/15 px-2 py-0.5 text-[10px] text-purple-200 shrink-0">{iq.difficulty}</span>
                  </summary>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-300"><RichText text={iq.answer} /></p>
                </details>
              ))}
            </section>
          )}

          {/* Summary & Practice Prompts */}
          <div className="glass-card rounded-2xl p-6 space-y-4">
            <div>
              <h2 className="text-base font-bold text-white">Lesson Summary</h2>
              <p className="mt-2 text-sm text-slate-300 leading-relaxed"><RichText text={lesson.content.lessonSummary} /></p>
            </div>
            {lesson.content.practicePrompts.length > 0 && (
              <div className="border-t border-slate-800 pt-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-300 mb-2">Practice Exercises</h3>
                <ol className="space-y-1.5 text-xs text-slate-300 list-decimal pl-5">
                  {lesson.content.practicePrompts.map((p) => <li key={p}><RichText text={p} /></li>)}
                </ol>
              </div>
            )}
            {lesson.references.length > 0 && (
              <div className="border-t border-slate-800 pt-4">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                  Optional Supplementary Official Docs
                </div>
                <div className="flex flex-wrap gap-2">
                  {lesson.references.map((ref) => (
                    <a
                      key={ref.url}
                      href={ref.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs text-cyan-300 hover:border-cyan-500/50"
                    >
                      {ref.label} ({ref.source}) <ExternalLink className="h-3 w-3" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Interactive Knowledge Quiz */}
          {lesson.quiz && (
            <section className="glass-card rounded-2xl p-6 space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-base font-bold text-white">
                  <Award className="h-5 w-5 text-cyan-400" /> Knowledge Assessment: {lesson.quiz.title}
                </h2>
                <span className="text-xs text-slate-400">Pass mark: {lesson.quiz.passScore}%</span>
              </div>

              <div className="space-y-4">
                {lesson.quiz.questions.map((q, qIdx) => {
                  const resItem = quizResult?.breakdown.find((b) => b.questionId === q.id);
                  return (
                    <div key={q.id} className="rounded-xl border border-slate-800 bg-slate-950/60 p-4 space-y-2.5">
                      <div className="text-xs font-semibold text-white">
                        {qIdx + 1}. {q.prompt}
                      </div>
                      <div className="grid gap-2 sm:grid-cols-2">
                        {q.options.map((opt, optIdx) => {
                          const selected = answers[qIdx] === optIdx;
                          let style = selected
                            ? "border-cyan-400 bg-cyan-500/15 text-white"
                            : "border-slate-700/80 bg-slate-900/70 text-slate-300 hover:border-slate-500";
                          if (resItem) {
                            if (optIdx === resItem.correctIdx) style = "border-emerald-500 bg-emerald-500/15 text-emerald-100";
                            else if (selected && !resItem.isCorrect) style = "border-rose-500 bg-rose-500/15 text-rose-100";
                          }
                          return (
                            <button
                              key={optIdx}
                              type="button"
                              disabled={Boolean(quizResult)}
                              onClick={() => {
                                const copy = [...answers];
                                copy[qIdx] = optIdx;
                                setAnswers(copy);
                              }}
                              className={`rounded-lg border px-3 py-2 text-left text-xs transition cursor-pointer ${style}`}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                      {resItem && (
                        <p className={`text-[11px] pt-1 ${resItem.isCorrect ? "text-emerald-300" : "text-amber-200"}`}>
                          {resItem.isCorrect ? "Correct! " : "Review: "}
                          {resItem.explanation}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {!quizResult ? (
                  <button
                    type="button"
                    onClick={handleQuizSubmit}
                    disabled={submittingQuiz || answers.some((a) => a === -1)}
                    className="gradient-btn rounded-xl px-5 py-2.5 text-xs font-bold text-white cursor-pointer disabled:opacity-50"
                  >
                    {submittingQuiz ? "Grading..." : isLoggedIn ? "Submit Quiz & Save Score" : "Sign In to Submit Quiz"}
                  </button>
                ) : (
                  <>
                    <div
                      className={`rounded-xl border px-4 py-2 text-xs font-bold ${
                        quizResult.passed
                          ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                          : "border-amber-500/40 bg-amber-500/15 text-amber-200"
                      }`}
                    >
                      Score: {quizResult.score}/{quizResult.total} ({quizResult.percent}%) — {quizResult.passed ? "PASSED!" : "Needs Revision"}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setQuizResult(null);
                        setAnswers(lesson.quiz!.questions.map(() => -1));
                      }}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-xs text-slate-300 cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" /> Retake
                    </button>
                  </>
                )}
              </div>
            </section>
          )}

          {/* Assignment */}
          {lesson.assignment && (
            <section className="glass-card rounded-2xl p-6 space-y-3 border-l-4 border-l-purple-500">
              <div className="flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-base font-bold text-white">
                  <ClipboardCheck className="h-5 w-5 text-purple-400" /> Assignment: {lesson.assignment.title}
                </h2>
                <span className="text-xs text-slate-400">~{lesson.assignment.estimatedMinutes} min</span>
              </div>
              <p className="text-xs leading-relaxed text-slate-300"><RichText text={lesson.assignment.prompt} /></p>
              <div className="grid gap-3 sm:grid-cols-2 pt-2 text-xs">
                <div>
                  <div className="font-bold text-slate-200 mb-1">Deliverables</div>
                  <ul className="list-disc pl-4 space-y-1 text-slate-400">
                    {lesson.assignment.deliverables.map((d) => <li key={d}><RichText text={d} /></li>)}
                  </ul>
                </div>
                <div>
                  <div className="font-bold text-slate-200 mb-1">Evaluation Rubric</div>
                  <ul className="list-disc pl-4 space-y-1 text-slate-400">
                    {lesson.assignment.rubric.map((r) => <li key={r}><RichText text={r} /></li>)}
                  </ul>
                </div>
              </div>
            </section>
          )}

          {/* Bottom Completion & Next Lesson */}
          <div className="glass-card rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => (isLoggedIn ? saveProgress("completed") : router.push("/auth/login"))}
                disabled={savingProgress}
                className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold transition cursor-pointer ${
                  status === "completed"
                    ? "border border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                    : "gradient-btn text-white"
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                {status === "completed" ? "Lesson Completed ✓" : "Mark Lesson Complete"}
              </button>
              {isLoggedIn && (
                <button
                  type="button"
                  onClick={() => saveProgress("needs_revision")}
                  className={`rounded-xl border px-3.5 py-2.5 text-xs font-medium cursor-pointer ${
                    status === "needs_revision"
                      ? "border-amber-400/50 bg-amber-500/15 text-amber-200"
                      : "border-slate-700 bg-slate-900 text-slate-300"
                  }`}
                >
                  Flag for Revision
                </button>
              )}
            </div>
            {nextLesson && (
              <Link
                href={`/lessons/${nextLesson.slug}`}
                className="inline-flex items-center gap-2 rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-4 py-2.5 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/20"
              >
                Next: {nextLesson.title.slice(0, 28)}... <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        </article>

        {/* RIGHT SIDEBAR: Checklist, Notes & Grounded AI Tutor */}
        <aside className="space-y-5">
          <div className="xl:sticky xl:top-20 space-y-5">
            {/* Completion Checklist */}
            <div className="glass-card rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider text-white">Completion Checklist</h3>
                <span className="text-[11px] font-semibold text-cyan-300">
                  {checklist.length}/{lesson.content.completionChecklist.length}
                </span>
              </div>
              <div className="space-y-2">
                {lesson.content.completionChecklist.map((item) => {
                  const checked = checklist.includes(item);
                  return (
                    <label key={item} className="flex items-start gap-2 text-xs text-slate-300 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleChecklistItem(item)}
                        className="mt-0.5 accent-cyan-400"
                      />
                      <span className={checked ? "line-through text-slate-500" : ""}><RichText text={item} /></span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Personal Lesson Notes */}
            <div className="glass-card rounded-2xl p-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider text-white">My Notes</h3>
                {noteSaved && <span className="text-[10px] text-emerald-300">{noteSaved}</span>}
              </div>
              <textarea
                rows={4}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Write key takeaways, questions, or reminders..."
                className="w-full rounded-xl border border-slate-700 bg-slate-950/70 p-2.5 text-xs text-slate-200 outline-none focus:border-blue-500"
              />
              <button
                type="button"
                onClick={handleSaveNote}
                className="w-full rounded-lg border border-blue-500/40 bg-blue-500/15 py-1.5 text-xs font-semibold text-blue-200 hover:bg-blue-500/25 cursor-pointer"
              >
                Save Notes
              </button>
            </div>

            {/* Inline Curriculum-Grounded AI Assistant */}
            <div className="glass-card rounded-2xl p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-purple-300">
                  <Sparkles className="h-3.5 w-3.5" /> Lesson AI Tutor
                </h3>
                <Link href={`/assistant?lesson=${lesson.slug}`} className="text-[10px] text-cyan-300 hover:underline">
                  Full view
                </Link>
              </div>
              <div className="flex gap-1">
                {(["tutor", "hint", "debug", "interview"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setTutorMode(m)}
                    className={`flex-1 rounded-md py-1 text-[10px] font-semibold capitalize cursor-pointer ${
                      tutorMode === m ? "bg-purple-500/25 text-purple-200 border border-purple-400/40" : "bg-slate-900 text-slate-400"
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-1">
                {["Simple explanation", "Common mistakes", "Give me a hint"].map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => handleAskTutor(p)}
                    className="rounded-md border border-slate-700 bg-slate-950 px-2 py-1 text-[10px] text-slate-300 hover:border-cyan-500/40 cursor-pointer"
                  >
                    {p}
                  </button>
                ))}
              </div>
              {tutorMessages.length > 0 && (
                <div className="max-h-52 overflow-y-auto space-y-2 rounded-xl border border-slate-800 bg-slate-950/70 p-2.5 text-[11px]">
                  {tutorMessages.map((msg, i) => (
                    <div
                      key={i}
                      className={`rounded-lg p-2 whitespace-pre-line ${
                        msg.role === "user" ? "bg-blue-500/15 text-blue-100 ml-4" : "bg-slate-900 text-slate-200 mr-2"
                      }`}
                    >
                      {msg.text}
                    </div>
                  ))}
                </div>
              )}
              <div className="flex gap-1.5">
                <input
                  value={tutorInput}
                  onChange={(e) => setTutorInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleAskTutor()}
                  placeholder="Ask about this lesson..."
                  className="flex-1 rounded-lg border border-slate-700 bg-slate-950 px-2.5 py-1.5 text-xs text-white outline-none focus:border-purple-500"
                />
                <button
                  type="button"
                  onClick={() => handleAskTutor()}
                  disabled={tutorLoading}
                  className="flex h-8 w-8 items-center justify-center rounded-lg bg-purple-600 text-white hover:bg-purple-500 cursor-pointer"
                  aria-label="Send tutor question"
                >
                  {tutorLoading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
                </button>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
