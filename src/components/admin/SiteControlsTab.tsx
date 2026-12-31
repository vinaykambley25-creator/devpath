"use client";

import { useEffect, useState } from "react";
import { Loader2, Save, Sliders } from "lucide-react";
import { saveSiteConfig, type SiteConfig } from "@/lib/firebase-site";
import { formatFirebaseAuthError } from "@/lib/firebase-client";

export function SiteControlsTab({
  config,
  onNotify,
  onError,
}: {
  config: SiteConfig;
  onNotify: (msg: string, tone?: "ok" | "warn") => void;
  onError: (msg: string) => void;
}) {
  const [draft, setDraft] = useState<SiteConfig>(config);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setDraft(config);
  }, [config]);

  async function save(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      await saveSiteConfig({
        siteName: draft.siteName.trim() || "DEVPATH",
        tagline: draft.tagline.trim(),
        allowRegistrations: draft.allowRegistrations,
        requireApproval: draft.requireApproval,
        maintenanceMode: draft.maintenanceMode,
        maintenanceMessage: draft.maintenanceMessage.trim(),
        showAnnouncementsBanner: draft.showAnnouncementsBanner,
        featureAiTools: draft.featureAiTools,
        featureCodingLabs: draft.featureCodingLabs,
      });
      onNotify("Site settings saved live!");
    } catch (err) {
      onError(formatFirebaseAuthError(err));
    } finally {
      setSaving(false);
    }
  }

  const toggles: Array<{
    key: keyof SiteConfig;
    title: string;
    desc: string;
    warn?: boolean;
  }> = [
    {
      key: "allowRegistrations",
      title: "Allow New User Registrations",
      desc: "Turn off to temporarily pause new sign-ups on the Register screen.",
    },
    {
      key: "requireApproval",
      title: "Require Admin Approval",
      desc: "When ON, new users wait in your Pending queue until you click Approve. When OFF, they enter immediately.",
    },
    {
      key: "showAnnouncementsBanner",
      title: "Show Live Announcements Banner",
      desc: "Display active announcements at the top of student pages.",
    },
    {
      key: "featureAiTools",
      title: "Enable AI Tools Hub",
      desc: "Show or hide the AI Tools Hub link for students.",
    },
    {
      key: "featureCodingLabs",
      title: "Enable Coding Labs",
      desc: "Show or hide the Coding Labs link for students.",
    },
    {
      key: "maintenanceMode",
      title: "Maintenance Mode",
      desc: "Pauses student access with your message below while Admin Console stays open.",
      warn: true,
    },
  ];

  return (
    <form onSubmit={save} className="max-w-3xl space-y-6">
      <div className="rounded-2xl border border-[#253454] bg-[#0d1427] p-6 space-y-4">
        <h2 className="text-sm font-extrabold text-white flex items-center gap-2">
          <Sliders className="h-4 w-4 text-[#20c8f5]" /> Live Feature &amp; Access Controls
        </h2>

        <div className="divide-y divide-[#253454]/60">
          {toggles.map((t) => {
            const val = Boolean(draft[t.key]);
            return (
              <div key={t.key} className="flex items-center justify-between gap-4 py-3.5">
                <div>
                  <div className={`text-sm font-bold ${t.warn && val ? "text-[#f6b94a]" : "text-white"}`}>
                    {t.title}
                  </div>
                  <div className="text-xs text-[#7886a5]">{t.desc}</div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={val}
                  onClick={() => setDraft({ ...draft, [t.key]: !val })}
                  className={`relative h-6 w-11 shrink-0 rounded-full transition cursor-pointer ${
                    val
                      ? t.warn
                        ? "bg-[#f6b94a]"
                        : "bg-[#20c997]"
                      : "bg-slate-700"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
                      val ? "left-[22px]" : "left-0.5"
                    }`}
                  />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <div className="rounded-2xl border border-[#253454] bg-[#0d1427] p-6 space-y-4">
        <h2 className="text-sm font-extrabold text-white">Branding &amp; Notices</h2>

        <div>
          <label className="mb-1 block text-xs text-[#a7b2cb]">Site Name</label>
          <input
            value={draft.siteName}
            onChange={(e) => setDraft({ ...draft, siteName: e.target.value })}
            className="w-full rounded-xl border border-[#253454] bg-[#080d1b] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#3478ff]"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs text-[#a7b2cb]">Login / Gate Tagline</label>
          <input
            value={draft.tagline}
            onChange={(e) => setDraft({ ...draft, tagline: e.target.value })}
            className="w-full rounded-xl border border-[#253454] bg-[#080d1b] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#3478ff]"
          />
        </div>

        <div>
          <label className="mb-1 block text-xs text-[#a7b2cb]">Maintenance Mode Message</label>
          <textarea
            rows={2}
            value={draft.maintenanceMessage}
            onChange={(e) => setDraft({ ...draft, maintenanceMessage: e.target.value })}
            className="w-full rounded-xl border border-[#253454] bg-[#080d1b] px-3.5 py-2.5 text-sm text-white outline-none focus:border-[#3478ff]"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="gradient-btn inline-flex items-center gap-2 rounded-xl px-6 py-2.5 text-xs font-bold text-white cursor-pointer disabled:opacity-60"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Save Live Site Controls
        </button>
      </div>
    </form>
  );
}
