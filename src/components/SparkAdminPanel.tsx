"use client";

import { useEffect, useMemo, useState } from "react";
import { onAuthStateChanged, type User as FirebaseUser } from "firebase/auth";
import {
  Ban,
  BarChart3,
  BellRing,
  Check,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  Loader2,
  RefreshCw,
  Search,
  Shield,
  Sliders,
  Sparkles,
  StickyNote,
  Trash2,
  UserCheck,
  Users,
  X,
  XCircle,
} from "lucide-react";
import {
  adminDeleteUserRecord,
  adminSetUserStatus,
  formatFirebaseAuthError,
  getFirebaseAuth,
  isAdminFirebaseUser,
  subscribeAllUsers,
  type SparkUserRecord,
  type UserApprovalStatus,
} from "@/lib/firebase-client";
import {
  DEFAULT_SITE_CONFIG,
  adminSaveUserNote,
  subscribeAllAnnouncements,
  subscribeAllSiteContent,
  subscribeSiteConfig,
  type SiteAnnouncement,
  type SiteConfig,
  type SiteContentItem,
} from "@/lib/firebase-site";
import { AnnouncementsTab } from "./admin/AnnouncementsTab";
import { ContentTab } from "./admin/ContentTab";
import { SiteControlsTab } from "./admin/SiteControlsTab";
import { AnalyticsTab } from "./admin/AnalyticsTab";

type AdminSection = "users" | "announcements" | "content" | "controls" | "analytics";
type FilterTab = "pending" | "approved" | "rejected" | "disabled" | "blocked" | "all";

function formatDate(ts?: { toDate?: () => Date } | null): string {
  try {
    if (!ts || typeof ts.toDate !== "function") return "Just now";
    return ts.toDate().toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "—";
  }
}

export function SparkAdminPanel() {
  const [authUser, setAuthUser] = useState<FirebaseUser | null>(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [section, setSection] = useState<AdminSection>("users");

  const [users, setUsers] = useState<SparkUserRecord[]>([]);
  const [announcements, setAnnouncements] = useState<SiteAnnouncement[]>([]);
  const [contentItems, setContentItems] = useState<SiteContentItem[]>([]);
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(DEFAULT_SITE_CONFIG);

  const [loadingList, setLoadingList] = useState(true);
  const [dbError, setDbError] = useState("");
  const [filter, setFilter] = useState<FilterTab>("all");
  const [search, setSearch] = useState("");
  const [busyUid, setBusyUid] = useState<string | null>(null);
  const [editingNoteUid, setEditingNoteUid] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState("");
  const [toast, setToast] = useState<{ text: string; tone: "ok" | "warn" } | null>(null);
  const [subKey, setSubKey] = useState(0);

  useEffect(() => {
    const auth = getFirebaseAuth();
    let unsubs: Array<() => void> = [];

    const unsubAuth = onAuthStateChanged(auth, (u) => {
      unsubs.forEach((fn) => fn());
      unsubs = [];
      setAuthUser(u);
      setAuthChecked(true);

      if (!u || !isAdminFirebaseUser(u.email)) {
        setLoadingList(false);
        return;
      }

      setLoadingList(true);
      setDbError("");

      unsubs.push(
        subscribeAllUsers(
          (records) => {
            setUsers(records);
            setLoadingList(false);
          },
          (err) => {
            setDbError(formatFirebaseAuthError(err));
            setLoadingList(false);
          }
        )
      );
      unsubs.push(
        subscribeAllAnnouncements(setAnnouncements, (err) =>
          setDbError(formatFirebaseAuthError(err))
        )
      );
      unsubs.push(
        subscribeAllSiteContent(setContentItems, (err) =>
          setDbError(formatFirebaseAuthError(err))
        )
      );
      unsubs.push(subscribeSiteConfig(setSiteConfig));
    });

    return () => {
      unsubAuth();
      unsubs.forEach((fn) => fn());
    };
  }, [subKey]);

  const studentUsers = useMemo(() => users.filter((u) => u.role !== "ADMIN"), [users]);
  const pendingUsers = useMemo(
    () => studentUsers.filter((u) => u.status === "pending"),
    [studentUsers]
  );

  const counts = useMemo(() => {
    const pending = pendingUsers.length;
    const approved = studentUsers.filter((u) => u.status === "approved").length;
    const rejected = studentUsers.filter((u) => u.status === "rejected").length;
    const disabled = studentUsers.filter((u) => u.status === "disabled").length;
    return {
      total: studentUsers.length,
      pending,
      approved,
      rejected,
      disabled,
      blocked: rejected + disabled,
    };
  }, [studentUsers, pendingUsers]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return studentUsers.filter((u) => {
      if (filter === "blocked") {
        if (u.status !== "rejected" && u.status !== "disabled") return false;
      } else if (filter !== "all" && u.status !== filter) {
        return false;
      }
      if (!q) return true;
      return (
        u.username.toLowerCase().includes(q) ||
        (u.name || "").toLowerCase().includes(q) ||
        (u.adminNote || "").toLowerCase().includes(q)
      );
    });
  }, [studentUsers, filter, search]);

  function notify(text: string, tone: "ok" | "warn" = "ok") {
    setToast({ text, tone });
    setTimeout(() => setToast(null), 3200);
  }

  async function setStatus(u: SparkUserRecord, next: UserApprovalStatus) {
    setBusyUid(u.uid);
    setDbError("");
    try {
      await adminSetUserStatus(u.uid, next);
      if (next === "approved") {
        notify(`Approved @${u.username}. They now have access!`, "ok");
      } else if (next === "rejected") {
        notify(`Rejected @${u.username}.`, "warn");
      } else {
        notify(`Updated @${u.username} to ${next}.`, "warn");
      }
    } catch (err) {
      setDbError(formatFirebaseAuthError(err));
    } finally {
      setBusyUid(null);
    }
  }

  async function saveNote(u: SparkUserRecord) {
    setBusyUid(u.uid);
    try {
      await adminSaveUserNote(u.uid, noteDraft);
      setEditingNoteUid(null);
      notify(`Saved note for @${u.username}.`);
    } catch (err) {
      setDbError(formatFirebaseAuthError(err));
    } finally {
      setBusyUid(null);
    }
  }

  async function removeUser(u: SparkUserRecord) {
    if (
      typeof window !== "undefined" &&
      !window.confirm(`Permanently remove @${u.username} from the DEVPATH users list?`)
    ) {
      return;
    }
    setBusyUid(u.uid);
    setDbError("");
    try {
      await adminDeleteUserRecord(u.uid);
      notify(`Removed @${u.username}.`, "warn");
    } catch (err) {
      setDbError(formatFirebaseAuthError(err));
    } finally {
      setBusyUid(null);
    }
  }

  function exportCsv() {
    const header = ["Name", "Username", "Status", "Note", "Registered"];
    const esc = (v: string) => `"${String(v || "").replaceAll('"', '""')}"`;
    const rows = studentUsers.map((u) => [
      esc(u.name || ""),
      esc(u.username || ""),
      esc(u.status || ""),
      esc(u.adminNote || ""),
      esc(formatDate(u.createdAt)),
    ]);
    const csv = [header.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `devpath-users-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    notify(`Exported ${studentUsers.length} user records to CSV.`);
  }

  if (!authChecked) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-[#20c8f5]" />
      </div>
    );
  }

  if (!authUser || !isAdminFirebaseUser(authUser.email)) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center space-y-4">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f16c75]/15 border border-[#f16c75]/35">
          <Shield className="h-7 w-7 text-[#f16c75]" />
        </div>
        <h1 className="text-2xl font-extrabold text-white">Admin Access Only</h1>
        <p className="text-sm text-[#a7b2cb]">
          Sign in with the <strong className="text-white">Devpath2026</strong> admin account to manage DEVPATH.
        </p>
      </div>
    );
  }

  const navTabs: Array<{
    id: AdminSection;
    label: string;
    icon: typeof Users;
    badge?: number;
  }> = [
    { id: "users", label: "Users & Approvals", icon: Users, badge: counts.pending || undefined },
    { id: "announcements", label: "Announcements", icon: BellRing, badge: announcements.filter((a) => a.active).length || undefined },
    { id: "content", label: "Add Content & Features", icon: Sparkles },
    { id: "controls", label: "Site Controls", icon: Sliders },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
  ];

  const statCards: Array<{
    tab: FilterTab;
    label: string;
    value: number;
    icon: typeof Users;
    accent: string;
    ring: string;
  }> = [
    { tab: "all", label: "All Registered", value: counts.total, icon: Users, accent: "text-[#3478ff]", ring: "border-[#3478ff]/45 bg-[#3478ff]/8" },
    { tab: "pending", label: "Pending Approval", value: counts.pending, icon: Clock, accent: "text-[#f6b94a]", ring: counts.pending > 0 ? "border-[#f6b94a]/60 bg-[#f6b94a]/10" : "border-[#253454]" },
    { tab: "approved", label: "Approved Users", value: counts.approved, icon: UserCheck, accent: "text-[#20c997]", ring: "border-[#20c997]/40 bg-[#20c997]/5" },
    { tab: "blocked", label: "Rejected / Disabled", value: counts.blocked, icon: Ban, accent: "text-[#f16c75]", ring: "border-[#f16c75]/35 bg-[#f16c75]/5" },
  ];

  const userTabs: Array<{ id: FilterTab; label: string; count: number }> = [
    { id: "pending", label: "Pending", count: counts.pending },
    { id: "approved", label: "Approved", count: counts.approved },
    { id: "rejected", label: "Rejected", count: counts.rejected },
    { id: "disabled", label: "Disabled", count: counts.disabled },
    { id: "all", label: "All Users", count: counts.total },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-7 sm:px-6 space-y-6">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Admin Control Centre
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-[#a7b2cb]">
            Manage user approvals, post live announcements, add new features/resources, and control site settings — changes apply live immediately.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {section === "users" && (
            <button
              type="button"
              onClick={exportCsv}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#253454] bg-[#111b33] px-3 py-2 text-xs font-semibold text-[#a7b2cb] hover:border-[#20c997] hover:text-white transition cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" /> Export CSV
            </button>
          )}
          <button
            type="button"
            onClick={() => setSubKey((k) => k + 1)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#253454] bg-[#111b33] px-3 py-2 text-xs font-semibold text-[#a7b2cb] hover:border-[#3478ff] hover:text-white transition cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5" /> Refresh
          </button>
          <a
            href="https://console.firebase.google.com/project/devpath-c0b7e/authentication/users"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-[#253454] bg-[#111b33] px-3 py-2 text-xs font-semibold text-[#a7b2cb] hover:border-[#3478ff] hover:text-white transition"
          >
            Auth Console <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Primary Section Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-[#253454] pb-3">
        {navTabs.map((t) => {
          const Icon = t.icon;
          const active = section === t.id;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setSection(t.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                active
                  ? "bg-gradient-to-r from-[#8055ff] to-[#3478ff] text-white shadow-md"
                  : "border border-[#253454] bg-[#0d1427] text-[#a7b2cb] hover:text-white hover:border-[#3478ff]/50"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{t.label}</span>
              {t.badge !== undefined && t.badge > 0 && (
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-extrabold ${
                    active
                      ? "bg-white/25 text-white"
                      : t.id === "users"
                      ? "bg-[#f6b94a]/25 text-[#f6b94a]"
                      : "bg-[#20c8f5]/20 text-[#20c8f5]"
                  }`}
                >
                  {t.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Toast */}
      {toast && (
        <div
          className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-xs font-semibold anim-fade-up ${
            toast.tone === "ok"
              ? "border-[#20c997]/40 bg-[#20c997]/15 text-emerald-200"
              : "border-[#f6b94a]/40 bg-[#f6b94a]/15 text-amber-100"
          }`}
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          {toast.text}
        </div>
      )}

      {/* DB Error */}
      {dbError && (
        <div className="rounded-2xl border border-[#f16c75]/45 bg-[#f16c75]/10 p-4 text-xs text-rose-100 space-y-1">
          <div className="font-bold text-sm text-[#f16c75]">Database Notice</div>
          <p>{dbError}</p>
        </div>
      )}

      {/* TAB 1: USERS & APPROVALS */}
      {section === "users" && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
            {statCards.map((c) => {
              const Icon = c.icon;
              const active = filter === c.tab;
              return (
                <button
                  key={c.tab}
                  type="button"
                  onClick={() => setFilter(c.tab)}
                  className={`text-left rounded-2xl border p-4 sm:p-5 transition cursor-pointer bg-[#0d1427] hover:bg-[#111b33] ${
                    active ? "ring-2 ring-[#3478ff] " + c.ring : c.ring
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-medium text-[#a7b2cb]">
                    <span>{c.label}</span>
                    <Icon className={`h-4 w-4 ${c.accent}`} />
                  </div>
                  <div className={`mt-2 text-3xl font-extrabold ${c.tab === "pending" && c.value > 0 ? "text-[#f6b94a]" : "text-white"}`}>
                    {c.value}
                  </div>
                </button>
              );
            })}
          </div>

          {pendingUsers.length > 0 && (
            <section className="rounded-2xl border border-[#f6b94a]/45 bg-[#f6b94a]/[0.06] p-5 space-y-3.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="flex h-2.5 w-2.5 rounded-full bg-[#f6b94a] animate-pulse" />
                  <h2 className="text-sm font-extrabold text-white">
                    Needs Your Approval ({pendingUsers.length})
                  </h2>
                </div>
                <span className="text-[11px] text-[#f6b94a] font-medium">
                  Live — approved users unlock immediately
                </span>
              </div>

              <div className="grid gap-3 md:grid-cols-2">
                {pendingUsers.map((u) => {
                  const isBusy = busyUid === u.uid;
                  return (
                    <div
                      key={u.uid}
                      className="flex items-center justify-between gap-3 rounded-xl border border-[#253454] bg-[#0d1427] p-4"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f6b94a]/20 border border-[#f6b94a]/40 text-sm font-extrabold text-[#f6b94a]">
                          {(u.name || u.username || "U").slice(0, 1).toUpperCase()}
                        </span>
                        <div className="min-w-0">
                          <div className="font-bold text-sm text-white truncate">
                            {u.name || u.username}
                          </div>
                          <div className="text-xs font-mono text-[#20c8f5] truncate">
                            @{u.username}
                          </div>
                          <div className="text-[11px] text-[#7886a5]">
                            {formatDate(u.createdAt)}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => setStatus(u, "approved")}
                          className="inline-flex items-center gap-1 rounded-lg bg-[#20c997] px-3 py-2 text-xs font-bold text-[#08121a] hover:brightness-110 transition cursor-pointer disabled:opacity-50"
                        >
                          <Check className="h-3.5 w-3.5 stroke-[3]" /> Approve
                        </button>
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => setStatus(u, "rejected")}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#f16c75]/50 bg-[#f16c75]/15 px-3 py-2 text-xs font-bold text-[#f16c75] hover:bg-[#f16c75]/25 transition cursor-pointer disabled:opacity-50"
                        >
                          <X className="h-3.5 w-3.5 stroke-[3]" /> Reject
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          <section className="rounded-2xl border border-[#253454] bg-[#0d1427] overflow-hidden">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-[#253454] px-4 py-3.5">
              <div className="flex flex-wrap items-center gap-1.5">
                {userTabs.map((t) => {
                  const active = filter === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setFilter(t.id)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                        active ? "bg-[#3478ff] text-white" : "text-[#a7b2cb] hover:bg-[#15213c] hover:text-white"
                      }`}
                    >
                      {t.label}
                      <span className={`rounded-full px-1.5 py-0.5 text-[10px] ${active ? "bg-white/20 text-white" : "bg-[#15213c] text-[#a7b2cb]"}`}>
                        {t.count}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full lg:w-64">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#7886a5]" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search name, username, note..."
                  className="w-full rounded-lg border border-[#253454] bg-[#080d1b] py-2 pl-9 pr-3 text-xs text-white outline-none focus:border-[#3478ff]"
                />
              </div>
            </div>

            {loadingList ? (
              <div className="flex items-center justify-center gap-2 py-16 text-xs text-[#a7b2cb]">
                <Loader2 className="h-4 w-4 animate-spin text-[#20c8f5]" /> Loading registered users...
              </div>
            ) : filtered.length === 0 ? (
              <div className="py-16 px-4 text-center space-y-1.5">
                <div className="text-sm font-bold text-white">
                  {studentUsers.length === 0
                    ? "No users registered yet"
                    : filter === "blocked"
                    ? "No rejected or disabled users found"
                    : `No ${filter === "all" ? "" : filter + " "}users found`}
                </div>
                <p className="text-xs text-[#7886a5]">
                  {studentUsers.length === 0
                    ? "As soon as someone registers on DEVPATH, they'll appear here immediately."
                    : "Try switching tabs or clearing your search."}
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-[#253454]/80 bg-[#080d1b]/60 text-[11px] font-semibold uppercase tracking-wider text-[#7886a5]">
                    <tr>
                      <th className="px-5 py-3">Name</th>
                      <th className="px-4 py-3">Username</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3">Batch / Note</th>
                      <th className="px-4 py-3">Registered</th>
                      <th className="px-5 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#253454]/55">
                    {filtered.map((u) => {
                      const isBusy = busyUid === u.uid;
                      const isEditingNote = editingNoteUid === u.uid;
                      return (
                        <tr key={u.uid} className="hover:bg-[#15213c]/40 transition">
                          <td className="px-5 py-3.5">
                            <div className="flex items-center gap-2.5">
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#3478ff] to-[#8055ff] text-[11px] font-bold text-white">
                                {(u.name || u.username || "U").slice(0, 1).toUpperCase()}
                              </span>
                              <span className="font-semibold text-white">{u.name || u.username}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3.5 font-mono text-[#20c8f5]">@{u.username}</td>
                          <td className="px-4 py-3.5">
                            <span
                              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide ${
                                u.status === "approved"
                                  ? "bg-[#20c997]/15 text-[#20c997]"
                                  : u.status === "pending"
                                  ? "bg-[#f6b94a]/15 text-[#f6b94a]"
                                  : "bg-[#f16c75]/15 text-[#f16c75]"
                              }`}
                            >
                              {u.status === "approved" && <CheckCircle2 className="h-3 w-3" />}
                              {u.status === "pending" && <Clock className="h-3 w-3" />}
                              {(u.status === "rejected" || u.status === "disabled") && <XCircle className="h-3 w-3" />}
                              {u.status}
                            </span>
                          </td>
                          <td className="px-4 py-3.5">
                            {isEditingNote ? (
                              <div className="flex items-center gap-1.5">
                                <input
                                  value={noteDraft}
                                  onChange={(e) => setNoteDraft(e.target.value)}
                                  placeholder="e.g., Batch 2026-A"
                                  className="w-32 rounded-lg border border-[#3478ff] bg-[#080d1b] px-2 py-1 text-[11px] text-white outline-none"
                                />
                                <button
                                  type="button"
                                  onClick={() => saveNote(u)}
                                  className="rounded-md bg-[#20c997] px-2 py-1 text-[10px] font-bold text-[#08121a] cursor-pointer"
                                >
                                  Save
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setEditingNoteUid(null)}
                                  className="text-[10px] text-[#7886a5] hover:text-white cursor-pointer"
                                >
                                  ×
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingNoteUid(u.uid);
                                  setNoteDraft(u.adminNote || "");
                                }}
                                className="inline-flex items-center gap-1 text-[11px] text-[#a7b2cb] hover:text-[#20c8f5] cursor-pointer"
                              >
                                <StickyNote className="h-3 w-3" />
                                {u.adminNote ? u.adminNote : "Add note"}
                              </button>
                            )}
                          </td>
                          <td className="px-4 py-3.5 text-[#a7b2cb] whitespace-nowrap">
                            {formatDate(u.createdAt)}
                          </td>
                          <td className="px-5 py-3.5">
                            <div className="flex items-center justify-end gap-1.5">
                              {u.status !== "approved" && (
                                <button
                                  type="button"
                                  disabled={isBusy}
                                  onClick={() => setStatus(u, "approved")}
                                  className="inline-flex items-center gap-1 rounded-lg bg-[#20c997]/20 border border-[#20c997]/40 px-2.5 py-1.5 text-[11px] font-bold text-[#20c997] hover:bg-[#20c997]/30 transition cursor-pointer disabled:opacity-50"
                                >
                                  <Check className="h-3 w-3 stroke-[2.5]" /> Approve
                                </button>
                              )}
                              {u.status === "pending" && (
                                <button
                                  type="button"
                                  disabled={isBusy}
                                  onClick={() => setStatus(u, "rejected")}
                                  className="inline-flex items-center gap-1 rounded-lg bg-[#f16c75]/15 border border-[#f16c75]/40 px-2.5 py-1.5 text-[11px] font-bold text-[#f16c75] hover:bg-[#f16c75]/25 transition cursor-pointer disabled:opacity-50"
                                >
                                  <X className="h-3 w-3 stroke-[2.5]" /> Reject
                                </button>
                              )}
                              {u.status === "approved" && (
                                <button
                                  type="button"
                                  disabled={isBusy}
                                  onClick={() => setStatus(u, "disabled")}
                                  className="inline-flex items-center gap-1 rounded-lg bg-[#f6b94a]/15 border border-[#f6b94a]/40 px-2.5 py-1.5 text-[11px] font-bold text-[#f6b94a] hover:bg-[#f6b94a]/25 transition cursor-pointer disabled:opacity-50"
                                >
                                  <Ban className="h-3 w-3" /> Disable
                                </button>
                              )}
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => removeUser(u)}
                                title="Delete user record"
                                className="rounded-lg border border-[#253454] p-1.5 text-[#7886a5] hover:border-[#f16c75] hover:text-[#f16c75] transition cursor-pointer disabled:opacity-50"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </div>
      )}

      {/* TAB 2: ANNOUNCEMENTS */}
      {section === "announcements" && (
        <AnnouncementsTab
          items={announcements}
          onNotify={notify}
          onError={(msg) => setDbError(msg)}
        />
      )}

      {/* TAB 3: CONTENT & FEATURES */}
      {section === "content" && (
        <ContentTab
          items={contentItems}
          onNotify={notify}
          onError={(msg) => setDbError(msg)}
        />
      )}

      {/* TAB 4: SITE CONTROLS */}
      {section === "controls" && (
        <SiteControlsTab
          config={siteConfig}
          onNotify={notify}
          onError={(msg) => setDbError(msg)}
        />
      )}

      {/* TAB 5: ANALYTICS */}
      {section === "analytics" && (
        <AnalyticsTab
          students={studentUsers}
          announcements={announcements}
          contentItems={contentItems}
          config={siteConfig}
        />
      )}
    </div>
  );
}
