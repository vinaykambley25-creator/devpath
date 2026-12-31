"use client";

import { useEffect, useMemo, useState } from "react";
import { onAuthStateChanged, type User as FirebaseUser } from "firebase/auth";
import {
  Ban,
  CheckCircle2,
  Clock,
  ExternalLink,
  Loader2,
  Search,
  Shield,
  Trash2,
  UserCheck,
  Users,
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

type FilterTab = "all" | UserApprovalStatus;

export function SparkAdminPanel() {
  const [authUser, setAuthUser] = useState<FirebaseUser | null>(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [users, setUsers] = useState<SparkUserRecord[]>([]);
  const [loadingList, setLoadingList] = useState(true);
  const [dbError, setDbError] = useState("");
  const [filter, setFilter] = useState<FilterTab>("all");
  const [search, setSearch] = useState("");
  const [busyUid, setBusyUid] = useState<string | null>(null);
  const [toast, setToast] = useState("");

  useEffect(() => {
    const auth = getFirebaseAuth();
    let unsubUsers: (() => void) | null = null;

    const unsubAuth = onAuthStateChanged(auth, (u) => {
      if (unsubUsers) {
        unsubUsers();
        unsubUsers = null;
      }
      setAuthUser(u);
      setAuthChecked(true);

      if (!u || !isAdminFirebaseUser(u.email)) {
        setLoadingList(false);
        return;
      }

      setLoadingList(true);
      setDbError("");
      unsubUsers = subscribeAllUsers(
        (records) => {
          setUsers(records);
          setLoadingList(false);
        },
        (err) => {
          setDbError(formatFirebaseAuthError(err));
          setLoadingList(false);
        }
      );
    });

    return () => {
      unsubAuth();
      if (unsubUsers) unsubUsers();
    };
  }, []);

  const counts = useMemo(() => {
    const pending = users.filter((u) => u.status === "pending").length;
    const approved = users.filter((u) => u.status === "approved").length;
    const rejectedOrDisabled = users.filter(
      (u) => u.status === "rejected" || u.status === "disabled"
    ).length;
    return { total: users.length, pending, approved, rejectedOrDisabled };
  }, [users]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return users.filter((u) => {
      if (filter !== "all" && u.status !== filter) return false;
      if (!q) return true;
      return (
        u.username.toLowerCase().includes(q) ||
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q)
      );
    });
  }, [users, filter, search]);

  function flash(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(""), 2800);
  }

  async function setStatus(u: SparkUserRecord, next: UserApprovalStatus) {
    setBusyUid(u.uid);
    try {
      await adminSetUserStatus(u.uid, next);
      flash(
        next === "approved"
          ? `Approved @${u.username} — they can access DEVPATH now!`
          : `Updated @${u.username} to ${next}.`
      );
    } catch (err) {
      setDbError(formatFirebaseAuthError(err));
    } finally {
      setBusyUid(null);
    }
  }

  async function removeUser(u: SparkUserRecord) {
    if (u.role === "ADMIN") return;
    if (
      typeof window !== "undefined" &&
      !window.confirm(`Remove @${u.username} from the DEVPATH user list?`)
    ) {
      return;
    }
    setBusyUid(u.uid);
    try {
      await adminDeleteUserRecord(u.uid);
      flash(`Removed @${u.username} record.`);
    } catch (err) {
      setDbError(formatFirebaseAuthError(err));
    } finally {
      setBusyUid(null);
    }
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
      <div className="mx-auto max-w-xl px-4 py-16 text-center space-y-4">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f16c75]/15 border border-[#f16c75]/35">
          <Shield className="h-7 w-7 text-[#f16c75]" />
        </div>
        <h1 className="text-2xl font-extrabold text-white">Admin Access Only</h1>
        <p className="text-sm text-[#a7b2cb]">
          This panel is restricted to the DEVPATH administrator account (<strong className="text-white">Devpath2026</strong>).
        </p>
      </div>
    );
  }

  const formatDate = (ts?: { toDate?: () => Date } | null) => {
    try {
      if (!ts || typeof ts.toDate !== "function") return "Just now";
      return ts.toDate().toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
      });
    } catch {
      return "—";
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 space-y-7">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8055ff]/40 bg-[#8055ff]/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#c4b5fd]">
            <Shield className="h-3.5 w-3.5" /> Admin Control Panel
          </span>
          <h1 className="mt-2 text-3xl font-extrabold text-white">
            User Approvals &amp; Management
          </h1>
          <p className="mt-1 text-sm text-[#a7b2cb]">
            Signed in as <strong className="text-[#20c8f5]">Devpath2026</strong>. Approve new registrations live — unlocked students enter DEVPATH instantly.
          </p>
        </div>

        <a
          href="https://console.firebase.google.com/project/devpath-c0b7e/authentication/users"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl border border-[#253454] bg-[#111b33] px-4 py-2.5 text-xs font-semibold text-[#a7b2cb] hover:border-[#3478ff] hover:text-white transition shrink-0"
        >
          Firebase Auth Console <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      {toast && (
        <div className="flex items-center gap-2 rounded-xl border border-[#20c997]/40 bg-[#20c997]/15 px-4 py-3 text-xs font-semibold text-emerald-200 anim-fade-up">
          <CheckCircle2 className="h-4 w-4 text-[#20c997]" /> {toast}
        </div>
      )}

      {dbError && (
        <div className="rounded-2xl border border-[#f6b94a]/45 bg-[#f6b94a]/10 p-5 space-y-2 text-xs text-amber-100">
          <div className="font-bold text-sm text-[#f6b94a]">
            One-time Cloud Firestore setup needed (free Spark plan)
          </div>
          <p>{dbError}</p>
          <p>
            Open{" "}
            <a
              href="https://console.firebase.google.com/project/devpath-c0b7e/firestore"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-[#20c8f5]"
            >
              Firebase Console → Firestore Database
            </a>{" "}
            and click <strong>Create database</strong> (choose <strong>Start in production mode</strong>), then let the rules deploy.
          </p>
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-[#a7b2cb]">
            Total Users <Users className="h-4 w-4 text-[#3478ff]" />
          </div>
          <div className="mt-2 text-3xl font-extrabold text-white">{counts.total}</div>
        </div>
        <div className="glass-card rounded-2xl p-5 border-[#f6b94a]/40">
          <div className="flex items-center justify-between text-xs text-[#f6b94a] font-semibold">
            Pending Approval <Clock className="h-4 w-4" />
          </div>
          <div className="mt-2 text-3xl font-extrabold text-[#f6b94a]">{counts.pending}</div>
        </div>
        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-[#20c997]">
            Approved <UserCheck className="h-4 w-4" />
          </div>
          <div className="mt-2 text-3xl font-extrabold text-white">{counts.approved}</div>
        </div>
        <div className="glass-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs text-[#f16c75]">
            Rejected / Disabled <Ban className="h-4 w-4" />
          </div>
          <div className="mt-2 text-3xl font-extrabold text-white">{counts.rejectedOrDisabled}</div>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {(
            [
              ["all", "All"],
              ["pending", `Pending (${counts.pending})`],
              ["approved", "Approved"],
              ["rejected", "Rejected"],
              ["disabled", "Disabled"],
            ] as Array<[FilterTab, string]>
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setFilter(id)}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition cursor-pointer ${
                filter === id
                  ? "bg-gradient-to-r from-[#8055ff] to-[#3478ff] text-white"
                  : "border border-[#253454] bg-[#111b33] text-[#a7b2cb] hover:text-white"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7886a5]" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name or username..."
            className="w-full rounded-xl border border-[#253454] bg-[#0d1427] py-2 pl-9 pr-3 text-xs text-white outline-none focus:border-[#3478ff]"
          />
        </div>
      </div>

      {/* Users Table */}
      <div className="glass-card rounded-2xl overflow-hidden">
        {loadingList ? (
          <div className="flex items-center justify-center gap-2 p-12 text-xs text-[#a7b2cb]">
            <Loader2 className="h-4 w-4 animate-spin text-[#20c8f5]" /> Loading users live...
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center text-sm text-[#7886a5]">
            {users.length === 0
              ? "No user registrations yet. When a new user registers, they'll appear here instantly for approval."
              : "No users match this filter."}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#253454] bg-[#0d1427]/80 text-[11px] uppercase tracking-wider text-[#7886a5]">
                <tr>
                  <th className="px-5 py-3.5">User</th>
                  <th className="px-4 py-3.5">Username</th>
                  <th className="px-4 py-3.5">Role</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5">Registered</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#253454]/60">
                {filtered.map((u) => {
                  const isBusy = busyUid === u.uid;
                  const isSelfAdmin = u.role === "ADMIN";
                  return (
                    <tr key={u.uid} className="hover:bg-[#15213c]/45 transition">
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
                          className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${
                            isSelfAdmin
                              ? "bg-[#8055ff]/20 text-[#c4b5fd]"
                              : "bg-slate-800 text-[#a7b2cb]"
                          }`}
                        >
                          {u.role}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                            u.status === "approved"
                              ? "bg-[#20c997]/15 text-[#20c997]"
                              : u.status === "pending"
                              ? "bg-[#f6b94a]/15 text-[#f6b94a]"
                              : "bg-[#f16c75]/15 text-[#f16c75]"
                          }`}
                        >
                          {u.status}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-[#a7b2cb] whitespace-nowrap">
                        {formatDate(u.createdAt)}
                      </td>
                      <td className="px-5 py-3.5">
                        {isSelfAdmin ? (
                          <div className="text-right text-[11px] text-[#7886a5]">Owner</div>
                        ) : (
                          <div className="flex items-center justify-end gap-1.5">
                            {u.status !== "approved" && (
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => setStatus(u, "approved")}
                                className="inline-flex items-center gap-1 rounded-lg bg-[#20c997]/20 border border-[#20c997]/40 px-2.5 py-1.5 text-[11px] font-bold text-[#20c997] hover:bg-[#20c997]/30 transition cursor-pointer disabled:opacity-50"
                              >
                                <CheckCircle2 className="h-3.5 w-3.5" /> Approve
                              </button>
                            )}
                            {u.status === "pending" && (
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => setStatus(u, "rejected")}
                                className="inline-flex items-center gap-1 rounded-lg bg-[#f16c75]/15 border border-[#f16c75]/40 px-2.5 py-1.5 text-[11px] font-bold text-[#f16c75] hover:bg-[#f16c75]/25 transition cursor-pointer disabled:opacity-50"
                              >
                                <XCircle className="h-3.5 w-3.5" /> Reject
                              </button>
                            )}
                            {u.status === "approved" && (
                              <button
                                type="button"
                                disabled={isBusy}
                                onClick={() => setStatus(u, "disabled")}
                                className="inline-flex items-center gap-1 rounded-lg bg-[#f6b94a]/15 border border-[#f6b94a]/40 px-2.5 py-1.5 text-[11px] font-bold text-[#f6b94a] hover:bg-[#f6b94a]/25 transition cursor-pointer disabled:opacity-50"
                              >
                                <Ban className="h-3.5 w-3.5" /> Disable
                              </button>
                            )}
                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() => removeUser(u)}
                              title="Remove record"
                              className="rounded-lg border border-[#253454] p-1.5 text-[#7886a5] hover:border-[#f16c75] hover:text-[#f16c75] transition cursor-pointer disabled:opacity-50"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
