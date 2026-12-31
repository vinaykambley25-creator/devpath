"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AlertTriangle, CheckCircle2, Info, Sparkles, X, ExternalLink } from "lucide-react";
import { isFirebaseAuthEnabled } from "@/lib/firebase-client";
import {
  subscribeActiveAnnouncements,
  subscribeSiteConfig,
  DEFAULT_SITE_CONFIG,
  type SiteAnnouncement,
  type SiteConfig,
} from "@/lib/firebase-site";

export function LiveSiteBanner() {
  const enabled = isFirebaseAuthEnabled();
  const [cfg, setCfg] = useState<SiteConfig>(DEFAULT_SITE_CONFIG);
  const [items, setItems] = useState<SiteAnnouncement[]>([]);
  const [dismissedIds, setDismissedIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (!enabled) return;
    const u1 = subscribeSiteConfig(setCfg);
    const u2 = subscribeActiveAnnouncements(setItems);
    return () => {
      u1();
      u2();
    };
  }, [enabled]);

  if (!enabled || !cfg.showAnnouncementsBanner) return null;

  const visible = items.filter((a) => !dismissedIds.has(a.id));
  if (visible.length === 0) return null;

  const top = visible[0];
  const toneClass =
    top.tone === "success"
      ? "border-[#20c997]/40 bg-[#20c997]/12 text-emerald-100"
      : top.tone === "warning"
      ? "border-[#f6b94a]/45 bg-[#f6b94a]/12 text-amber-100"
      : top.tone === "feature"
      ? "border-[#8055ff]/45 bg-gradient-to-r from-[#8055ff]/20 via-[#3478ff]/15 to-[#20c8f5]/15 text-indigo-100"
      : "border-[#3478ff]/40 bg-[#3478ff]/12 text-sky-100";

  const Icon =
    top.tone === "success"
      ? CheckCircle2
      : top.tone === "warning"
      ? AlertTriangle
      : top.tone === "feature"
      ? Sparkles
      : Info;

  return (
    <div className="px-4 sm:px-6 pt-3">
      <div
        className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-4 py-2.5 text-xs ${toneClass} anim-fade-up`}
      >
        <div className="flex items-start sm:items-center gap-2.5 min-w-0 flex-1">
          <Icon className="h-4 w-4 shrink-0 mt-0.5 sm:mt-0" />
          <div className="min-w-0">
            <strong className="font-bold text-white mr-1.5">{top.title}</strong>
            <span className="opacity-90">{top.message}</span>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {top.linkUrl && (
            top.linkUrl.startsWith("/") ? (
              <Link
                href={top.linkUrl}
                className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-white/20 transition"
              >
                {top.linkLabel || "View"} <ExternalLink className="h-3 w-3" />
              </Link>
            ) : (
              <a
                href={top.linkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-white/20 transition"
              >
                {top.linkLabel || "Open"} <ExternalLink className="h-3 w-3" />
              </a>
            )
          )}
          <button
            type="button"
            onClick={() => setDismissedIds((prev) => new Set(prev).add(top.id))}
            className="rounded-lg p-1 text-white/70 hover:text-white cursor-pointer"
            aria-label="Dismiss announcement"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
