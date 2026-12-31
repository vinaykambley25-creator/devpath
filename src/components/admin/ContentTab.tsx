"use client";

import { useState } from "react";
import {
  Edit3,
  ExternalLink,
  Eye,
  EyeOff,
  Loader2,
  Plus,
  Sparkles,
  Trash2,
} from "lucide-react";
import {
  deleteSiteContent,
  saveSiteContent,
  type CustomContentCategory,
  type SiteContentItem,
} from "@/lib/firebase-site";
import { formatFirebaseAuthError } from "@/lib/firebase-client";

const CATEGORIES: CustomContentCategory[] = [
  "New Feature",
  "Platform Update",
  "Resource",
  "Interview Tip",
  "Project Idea",
];

const EMPTY = {
  title: "",
  category: "New Feature" as CustomContentCategory,
  summary: "",
  body: "",
  url: "",
  published: true,
};

export function ContentTab({
  items,
  onNotify,
  onError,
}: {
  items: SiteContentItem[];
  onNotify: (msg: string, tone?: "ok" | "warn") => void;
  onError: (msg: string) => void;
}) {
  const [form, setForm] = useState(EMPTY);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.title.trim()) return;
    setSaving(true);
    try {
      await saveSiteContent(
        {
          title: form.title.trim(),
          category: form.category,
          summary: form.summary.trim(),
          body: form.body.trim(),
          url: form.url.trim(),
          published: form.published,
        },
        editingId || undefined
      );
      onNotify(
        editingId
          ? "Item updated live!"
          : "Added live! Students see it immediately in Updates & Notifications."
      );
      setForm(EMPTY);
      setEditingId(null);
    } catch (err) {
      onError(formatFirebaseAuthError(err));
    } finally {
      setSaving(false);
    }
  }

  function startEdit(item: SiteContentItem) {
    setEditingId(item.id);
    setForm({
      title: item.title,
      category: item.category,
      summary: item.summary || "",
      body: item.body || "",
      url: item.url || "",
      published: item.published,
    });
  }

  async function togglePublished(item: SiteContentItem) {
    try {
      await saveSiteContent(
        {
          title: item.title,
          category: item.category,
          summary: item.summary || "",
          body: item.body || "",
          url: item.url || "",
          published: !item.published,
        },
        item.id
      );
      onNotify(item.published ? "Moved to draft." : "Published live!");
    } catch (err) {
      onError(formatFirebaseAuthError(err));
    }
  }

  async function remove(item: SiteContentItem) {
    if (typeof window !== "undefined" && !window.confirm(`Delete "${item.title}"?`)) return;
    try {
      await deleteSiteContent(item.id);
      onNotify("Content removed.", "warn");
    } catch (err) {
      onError(formatFirebaseAuthError(err));
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-2 rounded-2xl border border-[#253454] bg-[#0d1427] p-5 space-y-4 h-fit"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-extrabold text-white flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-[#a66bff]" />
            {editingId ? "Edit Content" : "Add New Feature / Info"}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm(EMPTY);
              }}
              className="text-[11px] text-[#7886a5] hover:text-white cursor-pointer"
            >
              Cancel
            </button>
          )}
        </div>

        <div>
          <label className="mb-1 block text-xs text-[#a7b2cb]">Title</label>
          <input
            required
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="e.g., System Design Cheat Sheet PDF"
            className="w-full rounded-xl border border-[#253454] bg-[#080d1b] px-3 py-2 text-xs text-white outline-none focus:border-[#3478ff]"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs text-[#a7b2cb]">Category</label>
          <select
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value as CustomContentCategory })}
            className="w-full rounded-xl border border-[#253454] bg-[#080d1b] px-3 py-2 text-xs text-white outline-none focus:border-[#3478ff]"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="mb-1 block text-xs text-[#a7b2cb]">Short Summary</label>
          <input
            required
            value={form.summary}
            onChange={(e) => setForm({ ...form, summary: e.target.value })}
            placeholder="One crisp line shown in the student feed..."
            className="w-full rounded-xl border border-[#253454] bg-[#080d1b] px-3 py-2 text-xs text-white outline-none focus:border-[#3478ff]"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs text-[#a7b2cb]">Details / Notes (optional)</label>
          <textarea
            rows={4}
            value={form.body}
            onChange={(e) => setForm({ ...form, body: e.target.value })}
            placeholder="Write instructions, tips, or feature explanation..."
            className="w-full rounded-xl border border-[#253454] bg-[#080d1b] px-3 py-2 text-xs text-white outline-none focus:border-[#3478ff]"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs text-[#a7b2cb]">Link URL (optional)</label>
          <input
            value={form.url}
            onChange={(e) => setForm({ ...form, url: e.target.value })}
            placeholder="/ai-tools or https://developer.mozilla.org/..."
            className="w-full rounded-xl border border-[#253454] bg-[#080d1b] px-3 py-2 text-xs text-white outline-none focus:border-[#3478ff]"
          />
        </div>

        <label className="flex items-center gap-2 text-xs text-[#a7b2cb] cursor-pointer">
          <input
            type="checkbox"
            checked={form.published}
            onChange={(e) => setForm({ ...form, published: e.target.checked })}
            className="accent-[#20c997]"
          />
          Publish live immediately
        </label>

        <button
          type="submit"
          disabled={saving}
          className="gradient-btn flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-bold text-white cursor-pointer disabled:opacity-60"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
          {editingId ? "Save Updates" : "Add to Live Website"}
        </button>
      </form>

      <div className="lg:col-span-3 space-y-3">
        {items.length === 0 ? (
          <div className="rounded-2xl border border-[#253454] bg-[#0d1427] p-12 text-center text-xs text-[#7886a5]">
            No custom items added yet. Post new features, notes, tips, or links on the left — students see them live without redeploying!
          </div>
        ) : (
          items.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-[#253454] bg-[#0d1427] p-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-[#8055ff]/20 px-2 py-0.5 text-[10px] font-bold text-[#c4b5fd]">
                    {item.category}
                  </span>
                  <span className="font-bold text-sm text-white">{item.title}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                      item.published ? "bg-[#20c997]/15 text-[#20c997]" : "bg-slate-800 text-[#7886a5]"
                    }`}
                  >
                    {item.published ? "Published" : "Draft"}
                  </span>
                </div>
                <p className="text-xs text-[#a7b2cb]">{item.summary}</p>
                {item.body && (
                  <p className="text-[11px] text-[#7886a5] whitespace-pre-wrap">{item.body}</p>
                )}
                {item.url && (
                  <div className="inline-flex items-center gap-1 text-[11px] text-[#20c8f5]">
                    <ExternalLink className="h-3 w-3" /> {item.url}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => togglePublished(item)}
                  title={item.published ? "Unpublish" : "Publish"}
                  className="rounded-lg border border-[#253454] p-1.5 text-[#a7b2cb] hover:text-white cursor-pointer"
                >
                  {item.published ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => startEdit(item)}
                  title="Edit"
                  className="rounded-lg border border-[#253454] p-1.5 text-[#a7b2cb] hover:text-[#20c8f5] cursor-pointer"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => remove(item)}
                  title="Delete"
                  className="rounded-lg border border-[#253454] p-1.5 text-[#7886a5] hover:border-[#f16c75] hover:text-[#f16c75] cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
