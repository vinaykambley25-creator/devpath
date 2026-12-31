"use client";

import { useState } from "react";
import {
  BellRing,
  Edit3,
  ExternalLink,
  Eye,
  EyeOff,
  Loader2,
  Pin,
  Plus,
  Trash2,
} from "lucide-react";
import {
  deleteAnnouncement,
  saveAnnouncement,
  type AnnouncementTone,
  type SiteAnnouncement,
} from "@/lib/firebase-site";
import { formatFirebaseAuthError } from "@/lib/firebase-client";

const EMPTY_FORM = {
  title: "",
  message: "",
  tone: "info" as AnnouncementTone,
  active: true,
  pinned: false,
  linkLabel: "",
  linkUrl: "",
};

export function AnnouncementsTab({
  items,
  onNotify,
  onError,
}: {
  items: SiteAnnouncement[];
  onNotify: (msg: string, tone?: "ok" | "warn") => void;
  onError: (msg: string) => void;
}) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.title.trim() || !form.message.trim()) return;
    setSaving(true);
    try {
      await saveAnnouncement(
        {
          title: form.title.trim(),
          message: form.message.trim(),
          tone: form.tone,
          active: form.active,
          pinned: form.pinned,
          linkLabel: form.linkLabel.trim(),
          linkUrl: form.linkUrl.trim(),
        },
        editingId || undefined
      );
      onNotify(editingId ? "Announcement updated live!" : "Announcement published live to students!");
      setForm(EMPTY_FORM);
      setEditingId(null);
    } catch (err) {
      onError(formatFirebaseAuthError(err));
    } finally {
      setSaving(false);
    }
  }

  function startEdit(item: SiteAnnouncement) {
    setEditingId(item.id);
    setForm({
      title: item.title,
      message: item.message,
      tone: item.tone,
      active: item.active,
      pinned: item.pinned,
      linkLabel: item.linkLabel || "",
      linkUrl: item.linkUrl || "",
    });
  }

  async function toggleActive(item: SiteAnnouncement) {
    try {
      await saveAnnouncement(
        {
          title: item.title,
          message: item.message,
          tone: item.tone,
          active: !item.active,
          pinned: item.pinned,
          linkLabel: item.linkLabel || "",
          linkUrl: item.linkUrl || "",
        },
        item.id
      );
      onNotify(item.active ? "Announcement hidden." : "Announcement is now live!");
    } catch (err) {
      onError(formatFirebaseAuthError(err));
    }
  }

  async function remove(item: SiteAnnouncement) {
    if (typeof window !== "undefined" && !window.confirm(`Delete announcement "${item.title}"?`)) return;
    try {
      await deleteAnnouncement(item.id);
      onNotify("Announcement deleted.", "warn");
    } catch (err) {
      onError(formatFirebaseAuthError(err));
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-2 rounded-2xl border border-[#253454] bg-[#0d1427] p-5 space-y-4 h-fit"
      >
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-extrabold text-white flex items-center gap-2">
            <BellRing className="h-4 w-4 text-[#20c8f5]" />
            {editingId ? "Edit Announcement" : "Post Live Announcement"}
          </h2>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm(EMPTY_FORM);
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
            placeholder="e.g., New Interview Batch Added"
            className="w-full rounded-xl border border-[#253454] bg-[#080d1b] px-3 py-2 text-xs text-white outline-none focus:border-[#3478ff]"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs text-[#a7b2cb]">Message</label>
          <textarea
            required
            rows={3}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="Shown live at the top of the student site..."
            className="w-full rounded-xl border border-[#253454] bg-[#080d1b] px-3 py-2 text-xs text-white outline-none focus:border-[#3478ff]"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="mb-1 block text-xs text-[#a7b2cb]">Style</label>
            <select
              value={form.tone}
              onChange={(e) => setForm({ ...form, tone: e.target.value as AnnouncementTone })}
              className="w-full rounded-xl border border-[#253454] bg-[#080d1b] px-3 py-2 text-xs text-white outline-none focus:border-[#3478ff]"
            >
              <option value="info">Info (Blue)</option>
              <option value="feature">New Feature (Purple)</option>
              <option value="success">Success (Green)</option>
              <option value="warning">Important (Amber)</option>
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs text-[#a7b2cb]">Button Label</label>
            <input
              value={form.linkLabel}
              onChange={(e) => setForm({ ...form, linkLabel: e.target.value })}
              placeholder="e.g., Open Now"
              className="w-full rounded-xl border border-[#253454] bg-[#080d1b] px-3 py-2 text-xs text-white outline-none focus:border-[#3478ff]"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs text-[#a7b2cb]">Optional Link URL</label>
          <input
            value={form.linkUrl}
            onChange={(e) => setForm({ ...form, linkUrl: e.target.value })}
            placeholder="/roadmap or https://..."
            className="w-full rounded-xl border border-[#253454] bg-[#080d1b] px-3 py-2 text-xs text-white outline-none focus:border-[#3478ff]"
          />
        </div>

        <div className="flex items-center gap-5 text-xs text-[#a7b2cb]">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={form.active}
              onChange={(e) => setForm({ ...form, active: e.target.checked })}
              className="accent-[#20c997]"
            />
            Visible live
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={form.pinned}
              onChange={(e) => setForm({ ...form, pinned: e.target.checked })}
              className="accent-[#8055ff]"
            />
            Pin to top
          </label>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="gradient-btn flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-bold text-white cursor-pointer disabled:opacity-60"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
          {editingId ? "Save Changes" : "Publish Announcement"}
        </button>
      </form>

      {/* List */}
      <div className="lg:col-span-3 space-y-3">
        {items.length === 0 ? (
          <div className="rounded-2xl border border-[#253454] bg-[#0d1427] p-12 text-center text-xs text-[#7886a5]">
            No announcements posted yet. Create one on the left — approved students see it live immediately.
          </div>
        ) : (
          items.map((a) => (
            <div
              key={a.id}
              className="rounded-2xl border border-[#253454] bg-[#0d1427] p-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
            >
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold text-sm text-white">{a.title}</span>
                  {a.pinned && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#8055ff]/20 px-2 py-0.5 text-[10px] font-bold text-[#c4b5fd]">
                      <Pin className="h-2.5 w-2.5" /> Pinned
                    </span>
                  )}
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                      a.active ? "bg-[#20c997]/15 text-[#20c997]" : "bg-slate-800 text-[#7886a5]"
                    }`}
                  >
                    {a.active ? "Live" : "Hidden"}
                  </span>
                </div>
                <p className="text-xs text-[#a7b2cb] leading-relaxed">{a.message}</p>
                {a.linkUrl && (
                  <div className="inline-flex items-center gap-1 text-[11px] text-[#20c8f5]">
                    <ExternalLink className="h-3 w-3" /> {a.linkLabel || a.linkUrl}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => toggleActive(a)}
                  title={a.active ? "Hide" : "Show live"}
                  className="rounded-lg border border-[#253454] p-1.5 text-[#a7b2cb] hover:text-white cursor-pointer"
                >
                  {a.active ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => startEdit(a)}
                  title="Edit"
                  className="rounded-lg border border-[#253454] p-1.5 text-[#a7b2cb] hover:text-[#20c8f5] cursor-pointer"
                >
                  <Edit3 className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => remove(a)}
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
