"use client";

import { BarChart3, BellRing, ShieldCheck, Sparkles, Users } from "lucide-react";
import type { SparkUserRecord } from "@/lib/firebase-client";
import type { SiteAnnouncement, SiteConfig, SiteContentItem } from "@/lib/firebase-site";

export function AnalyticsTab({
  students,
  announcements,
  contentItems,
  config,
}: {
  students: SparkUserRecord[];
  announcements: SiteAnnouncement[];
  contentItems: SiteContentItem[];
  config: SiteConfig;
}) {
  const total = students.length;
  const pending = students.filter((u) => u.status === "pending").length;
  const approved = students.filter((u) => u.status === "approved").length;
  const rejected = students.filter((u) => u.status === "rejected").length;
  const disabled = students.filter((u) => u.status === "disabled").length;
  const approvalRate = total > 0 ? Math.round((approved / total) * 100) : 0;

  const bars = [
    { label: "Approved", value: approved, color: "#20c997" },
    { label: "Pending", value: pending, color: "#f6b94a" },
    { label: "Rejected", value: rejected, color: "#f16c75" },
    { label: "Disabled", value: disabled, color: "#7886a5" },
  ];

  const liveAnnouncements = announcements.filter((a) => a.active).length;
  const publishedContent = contentItems.filter((c) => c.published).length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="rounded-2xl border border-[#253454] bg-[#0d1427] p-5">
          <div className="flex items-center justify-between text-xs text-[#a7b2cb]">
            Approval Rate <ShieldCheck className="h-4 w-4 text-[#20c997]" />
          </div>
          <div className="mt-2 text-3xl font-extrabold text-white">{approvalRate}%</div>
          <div className="mt-1 text-[11px] text-[#7886a5]">
            {approved} of {total} students approved
          </div>
        </div>
        <div className="rounded-2xl border border-[#253454] bg-[#0d1427] p-5">
          <div className="flex items-center justify-between text-xs text-[#a7b2cb]">
            Live Announcements <BellRing className="h-4 w-4 text-[#20c8f5]" />
          </div>
          <div className="mt-2 text-3xl font-extrabold text-white">{liveAnnouncements}</div>
          <div className="mt-1 text-[11px] text-[#7886a5]">{announcements.length} total</div>
        </div>
        <div className="rounded-2xl border border-[#253454] bg-[#0d1427] p-5">
          <div className="flex items-center justify-between text-xs text-[#a7b2cb]">
            Custom Updates <Sparkles className="h-4 w-4 text-[#a66bff]" />
          </div>
          <div className="mt-2 text-3xl font-extrabold text-white">{publishedContent}</div>
          <div className="mt-1 text-[11px] text-[#7886a5]">{contentItems.length} total</div>
        </div>
        <div className="rounded-2xl border border-[#253454] bg-[#0d1427] p-5">
          <div className="flex items-center justify-between text-xs text-[#a7b2cb]">
            Site Mode <Users className="h-4 w-4 text-[#3478ff]" />
          </div>
          <div className="mt-2 text-xl font-extrabold text-white">
            {config.maintenanceMode ? "Maintenance" : "Live"}
          </div>
          <div className="mt-1 text-[11px] text-[#7886a5]">
            {config.requireApproval ? "Manual approval ON" : "Auto-approve ON"}
          </div>
        </div>
      </div>

      {/* Real Status Breakdown */}
      <div className="rounded-2xl border border-[#253454] bg-[#0d1427] p-6 space-y-4">
        <div className="flex items-center gap-2 text-sm font-extrabold text-white">
          <BarChart3 className="h-4 w-4 text-[#20c8f5]" /> User Status Breakdown
        </div>
        <div className="space-y-3.5">
          {bars.map((b) => {
            const pct = total > 0 ? Math.round((b.value / total) * 100) : 0;
            return (
              <div key={b.label} className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="font-semibold text-white">{b.label}</span>
                  <span className="text-[#a7b2cb]">
                    {b.value} ({pct}%)
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-[#080d1b] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${pct}%`, backgroundColor: b.color }}
                  />
                </div>
              </div>
            );
          })}
        </div>
        <p className="text-[11px] text-[#7886a5]">
          All counts reflect real stored records from Cloud Firestore (`users`, `announcements`, `siteContent`, `siteConfig`).
        </p>
      </div>
    </div>
  );
}
