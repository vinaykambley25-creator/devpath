"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Plus, Trash2, Eye, EyeOff, Users, BookOpen, FileText, MessageSquareText } from "lucide-react";

interface AdminProps {
  stats: { users: number; lessons: number; courses: number; projects: number; resources: number; interviews: number; attempts: number };
  courses: Array<{ id: string; title: string }>;
  lessons: Array<{ id: string; slug: string; title: string; difficulty: string; published: boolean; courseTitle: string }>;
  resources: Array<{ id: string; title: string; resourceType: string; category: string; published: boolean }>;
  interviews: Array<{ id: string; category: string; difficulty: string; question: string; published: boolean }>;
  students: Array<{ id: string; name: string; email: string; role: string; completedCount: number; attemptsCount: number; streak: number }>;
}

export function AdminCmsClient({ stats, courses, lessons: initLessons, resources: initResources, interviews: initInterviews, students }: AdminProps) {
  const router = useRouter();
  const [tab, setTab] = useState<"lessons" | "resources" | "interviews" | "students">("lessons");
  const [lessons, setLessons] = useState(initLessons);
  const [resources, setResources] = useState(initResources);
  const [interviews, setInterviews] = useState(initInterviews);
  const [msg, setMsg] = useState("");

  // Create Lesson form
  const [courseId, setCourseId] = useState(courses[0]?.id || "");
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [difficulty, setDifficulty] = useState<"Beginner" | "Intermediate" | "Advanced">("Beginner");
  const [beginnerExp, setBeginnerExp] = useState("");

  // Create Resource form
  const [resTitle, setResTitle] = useState("");
  const [resType, setResType] = useState("Cheat Sheet");
  const [resCat, setResCat] = useState("Web");
  const [resSummary, setResSummary] = useState("");
  const [resBody, setResBody] = useState("");

  // Create Interview Q form
  const [iqCat, setIqCat] = useState("JavaScript");
  const [iqDiff, setIqDiff] = useState<"Beginner" | "Intermediate" | "Advanced">("Intermediate");
  const [iqPrompt, setIqPrompt] = useState("");
  const [iqAns, setIqAns] = useState("");
  const [iqSimple, setIqSimple] = useState("");

  async function togglePublish(entity: "lesson" | "resource" | "interview", id: string, next: boolean) {
    await fetch("/api/admin/content", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity, id, published: next }),
    });
    if (entity === "lesson") setLessons((p) => p.map((x) => (x.id === id ? { ...x, published: next } : x)));
    if (entity === "resource") setResources((p) => p.map((x) => (x.id === id ? { ...x, published: next } : x)));
    if (entity === "interview") setInterviews((p) => p.map((x) => (x.id === id ? { ...x, published: next } : x)));
    router.refresh();
  }

  async function deleteItem(entity: "lesson" | "resource" | "interview", id: string) {
    if (!confirm("Delete this item permanently?")) return;
    const res = await fetch(`/api/admin/content?entity=${entity}&id=${encodeURIComponent(id)}`, { method: "DELETE" });
    if (res.ok) {
      if (entity === "lesson") setLessons((p) => p.filter((x) => x.id !== id));
      if (entity === "resource") setResources((p) => p.filter((x) => x.id !== id));
      if (entity === "interview") setInterviews((p) => p.filter((x) => x.id !== id));
      router.refresh();
    }
  }

  async function createLesson(e: React.FormEvent) {
    e.preventDefault();
    setMsg("");
    const res = await fetch("/api/admin/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity: "lesson", courseId, title, summary, difficulty, beginnerExplanation: beginnerExp, published: true }),
    });
    if (res.ok) {
      setMsg("Lesson created & published directly to database!");
      setTitle(""); setSummary(""); setBeginnerExp("");
      router.refresh();
    } else {
      const d = await res.json().catch(() => ({}));
      setMsg(d.error || "Failed to create lesson");
    }
  }

  async function createResource(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity: "resource", title: resTitle, resourceType: resType, category: resCat, summary: resSummary, contentMarkdown: resBody }),
    });
    if (res.ok) {
      setMsg("Resource added to Library!");
      setResTitle(""); setResSummary(""); setResBody("");
      router.refresh();
    }
  }

  async function createInterview(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/admin/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ entity: "interview", category: iqCat, difficulty: iqDiff, question: iqPrompt, detailedAnswer: iqAns, simpleExplanation: iqSimple }),
    });
    if (res.ok) {
      setMsg("Interview question published!");
      setIqPrompt(""); setIqAns(""); setIqSimple("");
      router.refresh();
    }
  }

  return (
    <div className="space-y-8">
      {/* KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        {[
          { label: "Users", val: stats.users },
          { label: "Courses", val: stats.courses },
          { label: "Lessons", val: stats.lessons },
          { label: "Projects", val: stats.projects },
          { label: "Resources", val: stats.resources },
          { label: "Interview Qs", val: stats.interviews },
          { label: "Quiz Runs", val: stats.attempts },
        ].map((s) => (
          <div key={s.label} className="glass-card rounded-2xl p-4 text-center">
            <div className="text-xl font-extrabold text-white">{s.val}</div>
            <div className="text-[10px] text-slate-400 uppercase mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      {msg && (
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 text-xs text-emerald-200">{msg}</div>
      )}

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: "lessons", label: "Lessons CMS", icon: BookOpen },
          { id: "resources", label: "Resources CMS", icon: FileText },
          { id: "interviews", label: "Interview Bank", icon: MessageSquareText },
          { id: "students", label: "Students & Analytics", icon: Users },
        ].map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as typeof tab)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold cursor-pointer ${
                tab === t.id ? "gradient-btn text-white" : "border border-slate-700 bg-slate-900 text-slate-300"
              }`}
            >
              <Icon className="h-3.5 w-3.5" /> {t.label}
            </button>
          );
        })}
      </div>

      {tab === "lessons" && (
        <div className="space-y-6">
          <form onSubmit={createLesson} className="glass-card rounded-2xl p-6 space-y-4">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Plus className="h-4 w-4 text-cyan-400" /> Author New Database-Driven Lesson
            </h2>
            <div className="grid gap-3 sm:grid-cols-3">
              <select value={courseId} onChange={(e) => setCourseId(e.target.value)} className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white">
                {courses.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
              </select>
              <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Lesson title" className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white" />
              <select value={difficulty} onChange={(e) => setDifficulty(e.target.value as typeof difficulty)} className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white">
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>
            <input required value={summary} onChange={(e) => setSummary(e.target.value)} placeholder="Short summary (min 10 chars)" className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white" />
            <textarea required rows={4} value={beginnerExp} onChange={(e) => setBeginnerExp(e.target.value)} placeholder="Beginner-friendly teaching content..." className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-xs text-white" />
            <button type="submit" className="gradient-btn rounded-xl px-5 py-2 text-xs font-bold text-white cursor-pointer">
              Create &amp; Publish Lesson
            </button>
          </form>

          <div className="glass-card rounded-2xl p-5 overflow-x-auto">
            <table className="w-full text-left text-xs min-w-[640px]">
              <thead className="border-b border-slate-700 text-slate-400">
                <tr><th className="pb-2 pr-3">Lesson</th><th className="pb-2 pr-3">Course</th><th className="pb-2 pr-3">Level</th><th className="pb-2">Actions</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {lessons.map((l) => (
                  <tr key={l.id}>
                    <td className="py-3 pr-3 font-semibold text-white">
                      <Link href={`/lessons/${l.slug}`} className="hover:text-cyan-300">{l.title}</Link>
                    </td>
                    <td className="py-3 pr-3 text-slate-400">{l.courseTitle}</td>
                    <td className="py-3 pr-3 text-slate-300">{l.difficulty}</td>
                    <td className="py-3 flex items-center gap-2">
                      <button type="button" onClick={() => togglePublish("lesson", l.id, !l.published)} className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] cursor-pointer ${l.published ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-300" : "border-slate-700 bg-slate-900 text-slate-400"}`}>
                        {l.published ? <><Eye className="h-3 w-3" /> Live</> : <><EyeOff className="h-3 w-3" /> Draft</>}
                      </button>
                      <button type="button" onClick={() => deleteItem("lesson", l.id)} className="text-slate-500 hover:text-rose-400 cursor-pointer" aria-label="Delete lesson">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === "resources" && (
        <div className="space-y-6">
          <form onSubmit={createResource} className="glass-card rounded-2xl p-6 space-y-3">
            <h2 className="text-base font-bold text-white">Add Built-In Resource Guide</h2>
            <div className="grid gap-3 sm:grid-cols-3">
              <input required value={resTitle} onChange={(e) => setResTitle(e.target.value)} placeholder="Title" className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white" />
              <input required value={resType} onChange={(e) => setResType(e.target.value)} placeholder="Type (Cheat Sheet)" className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white" />
              <input required value={resCat} onChange={(e) => setResCat(e.target.value)} placeholder="Category" className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white" />
            </div>
            <input required value={resSummary} onChange={(e) => setResSummary(e.target.value)} placeholder="Short summary" className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white" />
            <textarea required rows={3} value={resBody} onChange={(e) => setResBody(e.target.value)} placeholder="Markdown study guide content..." className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-xs text-white" />
            <button type="submit" className="gradient-btn rounded-xl px-5 py-2 text-xs font-bold text-white cursor-pointer">Add Resource</button>
          </form>
          <div className="space-y-2">
            {resources.map((r) => (
              <div key={r.id} className="glass-card rounded-xl px-4 py-3 flex items-center justify-between text-xs">
                <div><span className="font-bold text-white">{r.title}</span> <span className="text-slate-400">· {r.resourceType}</span></div>
                <div className="flex items-center gap-2">
                  <button type="button" onClick={() => togglePublish("resource", r.id, !r.published)} className="rounded border border-slate-700 px-2 py-1 text-[11px] text-slate-300 cursor-pointer">{r.published ? "Published" : "Hidden"}</button>
                  <button type="button" onClick={() => deleteItem("resource", r.id)} className="text-slate-500 hover:text-rose-400 cursor-pointer"><Trash2 className="h-4 w-4" /></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "interviews" && (
        <div className="space-y-6">
          <form onSubmit={createInterview} className="glass-card rounded-2xl p-6 space-y-3">
            <h2 className="text-base font-bold text-white">Add Interview Question</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <input required value={iqCat} onChange={(e) => setIqCat(e.target.value)} placeholder="Category" className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white" />
              <select value={iqDiff} onChange={(e) => setIqDiff(e.target.value as typeof iqDiff)} className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white">
                <option value="Beginner">Beginner</option><option value="Intermediate">Intermediate</option><option value="Advanced">Advanced</option>
              </select>
            </div>
            <input required value={iqPrompt} onChange={(e) => setIqPrompt(e.target.value)} placeholder="Question" className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white" />
            <input required value={iqSimple} onChange={(e) => setIqSimple(e.target.value)} placeholder="Simple analogy / explanation" className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white" />
            <textarea required rows={3} value={iqAns} onChange={(e) => setIqAns(e.target.value)} placeholder="Detailed technical answer" className="w-full rounded-xl border border-slate-700 bg-slate-950 p-3 text-xs text-white" />
            <button type="submit" className="gradient-btn rounded-xl px-5 py-2 text-xs font-bold text-white cursor-pointer">Publish Question</button>
          </form>
          <div className="space-y-2">
            {interviews.map((q) => (
              <div key={q.id} className="glass-card rounded-xl px-4 py-3 flex items-center justify-between gap-2 text-xs">
                <div className="truncate"><span className="text-cyan-300 font-semibold mr-2">[{q.category}]</span><span className="text-white">{q.question}</span></div>
                <button type="button" onClick={() => deleteItem("interview", q.id)} className="text-slate-500 hover:text-rose-400 cursor-pointer shrink-0"><Trash2 className="h-4 w-4" /></button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "students" && (
        <div className="glass-card rounded-2xl p-6 overflow-x-auto">
          <table className="w-full text-left text-xs min-w-[600px]">
            <thead className="border-b border-slate-700 text-slate-400">
              <tr><th className="pb-2 pr-3">Name</th><th className="pb-2 pr-3">Email</th><th className="pb-2 pr-3">Role</th><th className="pb-2 pr-3">Lessons Done</th><th className="pb-2 pr-3">Quizzes</th><th className="pb-2">Streak</th></tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {students.map((st) => (
                <tr key={st.id}>
                  <td className="py-3 pr-3 font-semibold text-white">{st.name}</td>
                  <td className="py-3 pr-3 text-slate-400">{st.email}</td>
                  <td className="py-3 pr-3"><span className="rounded bg-purple-500/15 px-2 py-0.5 text-[10px] text-purple-200">{st.role}</span></td>
                  <td className="py-3 pr-3 text-cyan-300 font-bold">{st.completedCount}</td>
                  <td className="py-3 pr-3 text-slate-300">{st.attemptsCount}</td>
                  <td className="py-3 text-amber-300">{st.streak}d</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
