"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { onAuthStateChanged, type User as FirebaseUser } from "firebase/auth";
import {
  ArrowRight,
  AtSign,
  Ban,
  Clock,
  Loader2,
  Lock,
  LogOut,
  ShieldCheck,
  User as UserIcon,
} from "lucide-react";
import {
  ensureUserRecord,
  extractUsername,
  firebaseLogin,
  firebaseLogout,
  firebaseRegister,
  formatDisplayName,
  formatFirebaseAuthError,
  getFirebaseAuth,
  isAdminFirebaseUser,
  isFirebaseAuthEnabled,
  subscribeUserRecord,
  type SparkUserRecord,
} from "@/lib/firebase-client";
import {
  DEFAULT_SITE_CONFIG,
  subscribeSiteConfig,
  type SiteConfig,
} from "@/lib/firebase-site";
import { DevPathLogo } from "./DevPathLogo";
import { ThemeToggle } from "./ThemeToggle";

export interface GateUser {
  id: string;
  name: string;
  email: string;
  role: string;
}

export function AuthGate({
  onAuthUser,
  children,
}: {
  onAuthUser: (user: GateUser | null) => void;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const enabled = isFirebaseAuthEnabled();
  const [checking, setChecking] = useState(enabled);
  const [fbUser, setFbUser] = useState<FirebaseUser | null>(null);
  const [userRecord, setUserRecord] = useState<SparkUserRecord | null>(null);
  const [siteCfg, setSiteCfg] = useState<SiteConfig>(DEFAULT_SITE_CONFIG);
  const [recordError, setRecordError] = useState("");
  const [mode, setMode] = useState<"register" | "login">("register");

  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!enabled) return;
    return subscribeSiteConfig(setSiteCfg);
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;
    const auth = getFirebaseAuth();
    let unsubRecord: (() => void) | null = null;

    const unsubAuth = onAuthStateChanged(auth, async (u) => {
      if (unsubRecord) {
        unsubRecord();
        unsubRecord = null;
      }
      setFbUser(u);
      setRecordError("");

      if (!u) {
        setUserRecord(null);
        onAuthUser(null);
        setChecking(false);
        return;
      }

      const isAdmin = isAdminFirebaseUser(u.email);
      onAuthUser({
        id: u.uid,
        name: formatDisplayName(u.displayName, u.email),
        email: u.email || "",
        role: isAdmin ? "ADMIN" : "STUDENT",
      });

      // Ensure Firestore profile document exists (admin auto-approved, students start pending)
      try {
        await ensureUserRecord(u);
      } catch (err) {
        if (!isAdmin) {
          setRecordError(formatFirebaseAuthError(err));
          setChecking(false);
          return;
        }
      }

      if (isAdmin) {
        // Admin Devpath2026 always gets immediate access
        setUserRecord({
          uid: u.uid,
          username: extractUsername(u.email),
          name: formatDisplayName(u.displayName, u.email),
          email: u.email || "",
          role: "ADMIN",
          status: "approved",
        });
        setChecking(false);
        return;
      }

      // Live approval listener — unlocks instantly when admin clicks Approve!
      unsubRecord = subscribeUserRecord(
        u.uid,
        (rec) => {
          setUserRecord(rec);
          setChecking(false);
        },
        (err) => {
          setRecordError(formatFirebaseAuthError(err));
          setChecking(false);
        }
      );
    });

    return () => {
      unsubAuth();
      if (unsubRecord) unsubRecord();
    };
  }, [enabled, onAuthUser]);

  if (!enabled) {
    return <>{children}</>;
  }

  const isAuthPage =
    pathname?.startsWith("/auth/login") || pathname?.startsWith("/auth/register");

  if (checking && !isAuthPage) {
    return (
      <div className="fixed inset-0 z-[150] flex flex-col items-center justify-center bg-[#080d1b] text-white">
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-[#0d1427] shadow-xl shadow-indigo-600/20">
          <DevPathLogo size={34} />
        </div>
        <div className="flex items-center gap-2 text-xs text-[#a7b2cb]">
          <Loader2 className="h-4 w-4 animate-spin text-[#20c8f5]" />
          Checking account status...
        </div>
      </div>
    );
  }

  // Signed in & (Admin OR Approved and not under maintenance) → Full access!
  if (
    isAuthPage ||
    (fbUser &&
      (isAdminFirebaseUser(fbUser.email) ||
        (userRecord?.status === "approved" && !siteCfg.maintenanceMode)))
  ) {
    return <>{children}</>;
  }

  // Maintenance mode screen for approved students (Admin still has full console access!)
  if (fbUser && userRecord?.status === "approved" && siteCfg.maintenanceMode) {
    return (
      <div className="fixed inset-0 z-[150] flex items-center justify-center bg-[#080d1b] px-4 py-8">
        <div className="w-full max-w-md rounded-3xl border border-[#f6b94a]/45 bg-[#0d1427] p-8 text-center shadow-2xl space-y-4">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f6b94a]/15 border border-[#f6b94a]/40">
            <Clock className="h-7 w-7 text-[#f6b94a]" />
          </div>
          <h1 className="text-2xl font-extrabold text-white">{siteCfg.siteName} Maintenance</h1>
          <p className="text-sm text-[#a7b2cb]">{siteCfg.maintenanceMessage}</p>
          <button
            type="button"
            onClick={() => firebaseLogout()}
            className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl border border-[#253454] bg-[#111b33] px-5 py-2.5 text-xs font-bold text-[#a7b2cb] hover:text-white cursor-pointer"
          >
            <LogOut className="h-4 w-4" /> Sign Out
          </button>
        </div>
      </div>
    );
  }

  // Signed in as student, waiting for admin approval / rejected / disabled / DB setup needed
  if (fbUser) {
    const status = userRecord?.status || "pending";
    const isRejected = status === "rejected" || status === "disabled";
    return (
      <div className="fixed inset-0 z-[150] flex items-center justify-center bg-[#080d1b] px-4 py-8">
        <div className="fixed right-4 top-4 z-20">
          <ThemeToggle />
        </div>
        <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
          <div className="bg-aurora-1 absolute -top-24 left-[18%] h-[420px] w-[420px] rounded-full bg-[#3478ff]/15 blur-[120px]" />
          <div className="bg-aurora-2 absolute bottom-0 right-[15%] h-[380px] w-[380px] rounded-full bg-[#8055ff]/18 blur-[120px]" />
        </div>

        <div className="relative z-10 w-full max-w-md rounded-3xl border border-[#253454] bg-[#0d1427]/95 p-8 text-center shadow-2xl anim-fade-up">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-[#111b33]">
            {recordError ? (
              <ShieldCheck className="h-8 w-8 text-[#f16c75]" />
            ) : isRejected ? (
              <Ban className="h-8 w-8 text-[#f16c75]" />
            ) : (
              <Clock className="h-8 w-8 text-[#f6b94a] animate-pulse" />
            )}
          </div>

          <h1 className="text-2xl font-extrabold text-white">
            {recordError
              ? "Approval Database Pending"
              : isRejected
              ? status === "disabled"
                ? "Account Disabled"
                : "Registration Not Approved"
              : "Waiting for Admin Approval"}
          </h1>

          <p className="mt-2 text-xs leading-relaxed text-[#a7b2cb]">
            {recordError ? (
              recordError
            ) : isRejected ? (
              <>
                Your account (<strong className="text-white">@{extractUsername(fbUser.email)}</strong>) currently does not have access. Contact the DEVPATH admin (<strong className="text-[#20c8f5]">Devpath2026</strong>) if you believe this is a mistake.
              </>
            ) : (
              <>
                Hi <strong className="text-white">{formatDisplayName(fbUser.displayName, fbUser.email)}</strong> (<strong className="text-[#20c8f5]">@{extractUsername(fbUser.email)}</strong>)! Your registration is received and waiting for admin approval. This screen unlocks automatically the moment <strong className="text-white">Devpath2026</strong> approves you.
              </>
            )}
          </p>

          <div className="mt-5 rounded-xl border border-[#253454] bg-[#080d1b]/80 px-4 py-3 text-left text-xs space-y-1">
            <div className="flex justify-between">
              <span className="text-[#7886a5]">Username</span>
              <span className="font-semibold text-white">{extractUsername(fbUser.email)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#7886a5]">Status</span>
              <span
                className={`font-bold uppercase tracking-wider text-[10px] px-2 py-0.5 rounded-full ${
                  isRejected
                    ? "bg-[#f16c75]/15 text-[#f16c75]"
                    : "bg-[#f6b94a]/15 text-[#f6b94a]"
                }`}
              >
                {recordError ? "Setup Needed" : status}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={async () => {
              await firebaseLogout();
              setUserRecord(null);
              setRecordError("");
            }}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-[#253454] bg-[#111b33] py-2.5 text-xs font-bold text-[#a7b2cb] hover:border-[#f16c75] hover:text-white transition cursor-pointer"
          >
            <LogOut className="h-4 w-4" /> Sign Out
          </button>
        </div>
      </div>
    );
  }

  function switchMode(next: "register" | "login") {
    setMode(next);
    setError("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (mode === "register") {
        if (!siteCfg.allowRegistrations) {
          setError("New registrations are currently paused by the administrator.");
          setLoading(false);
          return;
        }
        if (name.trim().length < 2) {
          setError("Please enter your full name (at least 2 characters).");
          setLoading(false);
          return;
        }
        await firebaseRegister(name, username, password);
      } else {
        const signedIn = await firebaseLogin(username, password);
        if (isAdminFirebaseUser(signedIn.email)) {
          router.push("/admin");
        }
      }
    } catch (err) {
      setError(formatFirebaseAuthError(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center overflow-y-auto bg-[#080d1b] px-4 py-8">
      <div className="fixed right-4 top-4 z-20">
        <ThemeToggle />
      </div>
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <div className="bg-aurora-1 absolute -top-24 left-[18%] h-[420px] w-[420px] rounded-full bg-[#3478ff]/15 blur-[120px]" />
        <div className="bg-aurora-2 absolute bottom-0 right-[15%] h-[380px] w-[380px] rounded-full bg-[#8055ff]/18 blur-[120px]" />
      </div>

      <div className="relative z-10 w-full max-w-md rounded-3xl border border-[#253454] bg-[#0d1427]/95 p-7 sm:p-8 shadow-2xl shadow-black/50 backdrop-blur-xl anim-fade-up">
        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-[#111b33] shadow-lg shadow-indigo-600/25">
            <DevPathLogo size={34} />
          </div>
          <div className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#20c8f5]">
            {siteCfg.siteName || "DEVPATH"}
          </div>
          <h1 className="mt-1 text-2xl font-extrabold text-white">
            {mode === "register" ? "Create Your Account" : "Welcome Back"}
          </h1>
          <p className="mt-1 text-xs text-[#a7b2cb]">
            {mode === "register"
              ? !siteCfg.allowRegistrations
                ? "New registrations are currently paused by the administrator."
                : siteCfg.requireApproval
                ? "Register with a username. Access unlocks once approved by the admin."
                : "Create your account to start learning right away."
              : siteCfg.tagline || "Enter your username and password to continue."}
          </p>
        </div>

        <div className="mb-5 grid grid-cols-2 rounded-xl border border-[#253454] bg-[#080d1b]/80 p-1">
          <button
            type="button"
            onClick={() => switchMode("register")}
            className={`rounded-lg py-2 text-xs font-bold transition cursor-pointer ${
              mode === "register"
                ? "bg-gradient-to-r from-[#8055ff] to-[#3478ff] text-white shadow-md"
                : "text-[#a7b2cb] hover:text-white"
            }`}
          >
            Register
          </button>
          <button
            type="button"
            onClick={() => switchMode("login")}
            className={`rounded-lg py-2 text-xs font-bold transition cursor-pointer ${
              mode === "login"
                ? "bg-gradient-to-r from-[#8055ff] to-[#3478ff] text-white shadow-md"
                : "text-[#a7b2cb] hover:text-white"
            }`}
          >
            Login
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="rounded-xl border border-[#f16c75]/45 bg-[#f16c75]/10 px-3.5 py-2.5 text-xs leading-relaxed text-rose-200">
              {error}
            </div>
          )}

          {mode === "register" && (
            <div>
              <label
                htmlFor="gate-name"
                className="mb-1.5 block text-xs font-medium text-[#a7b2cb]"
              >
                Full Name
              </label>
              <div className="relative">
                <UserIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7886a5]" />
                <input
                  id="gate-name"
                  type="text"
                  required
                  minLength={2}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-[#253454] bg-[#080d1b]/90 py-2.5 pl-10 pr-3.5 text-sm text-white outline-none transition focus:border-[#3478ff]"
                />
              </div>
            </div>
          )}

          <div>
            <label
              htmlFor="gate-username"
              className="mb-1.5 block text-xs font-medium text-[#a7b2cb]"
            >
              Username
            </label>
            <div className="relative">
              <AtSign className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7886a5]" />
              <input
                id="gate-username"
                type="text"
                required
                minLength={3}
                autoComplete="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder={
                  mode === "register" ? "Choose a username" : "Enter your username"
                }
                className="w-full rounded-xl border border-[#253454] bg-[#080d1b]/90 py-2.5 pl-10 pr-3.5 text-sm text-white outline-none transition focus:border-[#3478ff]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="gate-password"
              className="mb-1.5 block text-xs font-medium text-[#a7b2cb]"
            >
              {mode === "register" ? "Password (min 6 chars)" : "Password"}
            </label>
            <div className="relative">
              <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7886a5]" />
              <input
                id="gate-password"
                type="password"
                required
                minLength={6}
                autoComplete={mode === "register" ? "new-password" : "current-password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-[#253454] bg-[#080d1b]/90 py-2.5 pl-10 pr-3.5 text-sm text-white outline-none transition focus:border-[#3478ff]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="gradient-btn btn-shimmer flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold text-white cursor-pointer disabled:opacity-60"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : mode === "register" ? (
              <>
                Register &amp; Request Access <ArrowRight className="h-4 w-4" />
              </>
            ) : username.trim().toLowerCase() === "devpath2026" ? (
              <>
                Sign In to Admin Console <ArrowRight className="h-4 w-4" />
              </>
            ) : (
              <>
                Sign In <ArrowRight className="h-4 w-4" />
              </>
            )}
          </button>
        </form>

        <div className="mt-5 text-center text-xs text-[#a7b2cb]">
          {mode === "register" ? (
            <>
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => switchMode("login")}
                className="font-semibold text-[#20c8f5] hover:underline cursor-pointer"
              >
                Login here
              </button>
            </>
          ) : (
            <>
              New to DEVPATH?{" "}
              <button
                type="button"
                onClick={() => switchMode("register")}
                className="font-semibold text-[#20c8f5] hover:underline cursor-pointer"
              >
                Create an account
              </button>
            </>
          )}
        </div>

        <div className="mt-5 flex items-center justify-center gap-1.5 border-t border-[#253454]/80 pt-4 text-[11px] text-[#7886a5]">
          <ShieldCheck className="h-3.5 w-3.5 text-[#20c997]" />
          Secured by Firebase Authentication · Admin approval required
        </div>
      </div>
    </div>
  );
}
