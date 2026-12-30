"use client";

import { useState } from "react";
import Link from "next/link";
import { Sparkles, Send, Loader2, ShieldCheck, BookOpen } from "lucide-react";

interface Message {
  role: string;
  content: string;
  mode: string;
}

interface ConversationSummary {
  id: string;
  title: string;
  lessonSlug: string | null;
  messages: Message[];
}

export function AssistantClient({
  lessons,
  initialLessonSlug,
  conversations,
  trackName,
  completedCount,
  isLoggedIn,
}: {
  lessons: Array<{ slug: string; title: string; stageNumber: number }>;
  initialLessonSlug: string;
  conversations: ConversationSummary[];
  trackName: string;
  completedCount: number;
  isLoggedIn: boolean;
}) {
  const [lessonSlug, setLessonSlug] = useState(initialLessonSlug || "");
  const [mode, setMode] = useState<"tutor" | "hint" | "debug" | "quiz" | "interview">("tutor");
  const [conversationId, setConversationId] = useState<string | null>(conversations[0]?.id || null);
  const [messages, setMessages] = useState<Message[]>(conversations[0]?.messages || []);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [providerBadge, setProviderBadge] = useState("DEVPATH Curriculum Engine");

  async function send(textOverride?: string) {
    const text = (textOverride ?? input).trim();
    if (!text) return;
    if (!isLoggedIn) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", mode, content: "Sign in to chat with your curriculum-grounded personal AI assistant and save conversation threads." },
      ]);
      return;
    }

    setMessages((prev) => [...prev, { role: "user", mode, content: text }]);
    setInput("");
    setLoading(true);
    const res = await fetch("/api/assistant", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: text, mode, lessonSlug: lessonSlug || null, conversationId }),
    });
    setLoading(false);
    if (res.ok) {
      const data = await res.json();
      setConversationId(data.conversationId);
      setProviderBadge(
        data.provider === "openai"
          ? "OpenAI (Curriculum RAG)"
          : data.provider === "gemini"
            ? "Gemini (Curriculum RAG)"
            : "DEVPATH Curriculum Tutor"
      );
      setMessages((prev) => [...prev, { role: "assistant", mode, content: data.reply }]);
    } else {
      const data = await res.json().catch(() => ({}));
      setMessages((prev) => [
        ...prev,
        { role: "assistant", mode, content: data.error || "Unable to respond right now." },
      ]);
    }
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[280px_minmax(0,1fr)]">
      {/* Left Context Panel */}
      <aside className="space-y-4">
        <div className="glass-card rounded-2xl p-4 space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-purple-300">Active Context</h2>
          <div className="text-xs space-y-1 text-slate-300">
            <div><strong className="text-white">Track:</strong> {trackName}</div>
            <div><strong className="text-white">Completed:</strong> {completedCount} lesson(s)</div>
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-medium text-slate-400">Ground in Lesson</label>
            <select
              value={lessonSlug}
              onChange={(e) => setLessonSlug(e.target.value)}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-2.5 py-2 text-xs text-slate-200"
            >
              <option value="">General Curriculum</option>
              {lessons.map((l) => (
                <option key={l.slug} value={l.slug}>
                  Stage {String(l.stageNumber).padStart(2, "0")}: {l.title}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-center gap-1.5 text-[10px] text-emerald-300 pt-1">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
            Rate-limited · Keys server-only
          </div>
        </div>

        <div className="glass-card rounded-2xl p-4 space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">Saved Threads</h3>
            <button
              type="button"
              onClick={() => {
                setConversationId(null);
                setMessages([]);
              }}
              className="text-[10px] text-cyan-300 hover:underline cursor-pointer"
            >
              + New
            </button>
          </div>
          {conversations.length === 0 ? (
            <p className="text-[11px] text-slate-500">No threads yet.</p>
          ) : (
            <div className="space-y-1.5 max-h-60 overflow-y-auto">
              {conversations.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setConversationId(c.id);
                    setMessages(c.messages);
                    if (c.lessonSlug) setLessonSlug(c.lessonSlug);
                  }}
                  className={`w-full rounded-lg border px-2.5 py-2 text-left text-[11px] truncate cursor-pointer ${
                    conversationId === c.id ? "border-purple-400/50 bg-purple-500/15 text-white" : "border-slate-800 bg-slate-950/60 text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {c.title}
                </button>
              ))}
            </div>
          )}
        </div>
      </aside>

      {/* Chat Pane */}
      <div className="glass-card rounded-2xl flex flex-col min-h-[600px] overflow-hidden">
        <div className="border-b border-slate-800 bg-[#070b1a] p-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-purple-400" />
            <span className="text-sm font-bold text-white">DEVPATH Personal Learning Assistant</span>
          </div>
          <span className="rounded-full border border-purple-500/30 bg-purple-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-purple-200">
            {providerBadge}
          </span>
        </div>

        <div className="border-b border-slate-800/80 px-4 py-2.5 flex flex-wrap gap-1.5 bg-slate-950/40">
          {(["tutor", "hint", "debug", "quiz", "interview"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`rounded-lg px-3 py-1 text-xs font-semibold capitalize transition cursor-pointer ${
                mode === m ? "bg-purple-600 text-white" : "border border-slate-700 bg-slate-900 text-slate-300 hover:text-white"
              }`}
            >
              {m} Mode
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {messages.length === 0 ? (
            <div className="my-10 text-center space-y-4 max-w-lg mx-auto">
              <BookOpen className="h-10 w-10 text-cyan-400 mx-auto" />
              <h3 className="text-lg font-bold text-white">Ask Anything About Your Curriculum</h3>
              <p className="text-xs text-slate-400">
                Your assistant pulls your active career track, selected lesson notes, and recent quiz mistakes — giving **hints before full solutions**.
              </p>
              <div className="flex flex-wrap justify-center gap-2 pt-2">
                {["Give me a simple explanation", "What common mistakes happen here?", "Give me a hint before solving", "Ask me an interview question"].map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => send(p)}
                    className="rounded-xl border border-slate-700 bg-slate-900/80 px-3 py-2 text-xs text-slate-200 hover:border-cyan-500/50 cursor-pointer"
                  >
                    {p}
                  </button>
                ))}
              </div>
              {!isLoggedIn && (
                <Link href="/auth/login" className="inline-block mt-3 text-xs font-semibold text-cyan-300 underline">
                  Sign in to persist conversations →
                </Link>
              )}
            </div>
          ) : (
            messages.map((msg, i) => (
              <div
                key={i}
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs leading-relaxed whitespace-pre-line ${
                  msg.role === "user"
                    ? "ml-auto bg-blue-600/25 border border-blue-500/40 text-blue-50"
                    : "mr-auto bg-slate-900/90 border border-slate-800 text-slate-200"
                }`}
              >
                <div className="mb-1 text-[10px] font-bold uppercase tracking-wider opacity-60">
                  {msg.role === "user" ? "You" : `DEVPATH Tutor · ${msg.mode}`}
                </div>
                {msg.content}
              </div>
            ))
          )}
          {loading && (
            <div className="flex items-center gap-2 text-xs text-purple-300">
              <Loader2 className="h-4 w-4 animate-spin" /> Reviewing curriculum context...
            </div>
          )}
        </div>

        <div className="border-t border-slate-800 bg-[#070b1a] p-4 flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="Ask a lesson question, paste an error message, or answer a mock prompt..."
            className="flex-1 rounded-xl border border-slate-700 bg-slate-950 px-4 py-2.5 text-xs text-white outline-none focus:border-purple-500"
          />
          <button
            type="button"
            onClick={() => send()}
            disabled={loading}
            className="gradient-btn inline-flex items-center gap-1.5 rounded-xl px-5 py-2.5 text-xs font-bold text-white cursor-pointer"
          >
            <Send className="h-3.5 w-3.5" /> Send
          </button>
        </div>
      </div>
    </div>
  );
}
