"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
  Terminal,
  Compass,
  BookOpen,
  Code2,
  FolderGit2,
  MessageSquareText,
  Sparkles,
  LayoutDashboard,
  Shield,
  Menu,
  X,
  LogOut,
  User,
  Library,
  Target,
} from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";

interface NavUser {
  id: string;
  name: string;
  email: string;
  role: string;
}

const PRIMARY_LINKS = [
  { href: "/roadmap", label: "Roadmap", icon: Compass },
  { href: "/tracks", label: "Tracks", icon: Target },
  { href: "/courses", label: "Courses", icon: BookOpen },
  { href: "/lab", label: "Coding Lab", icon: Code2 },
  { href: "/projects", label: "Projects", icon: FolderGit2 },
  { href: "/interviews", label: "Interviews", icon: MessageSquareText },
  { href: "/library", label: "Library", icon: Library },
  { href: "/assistant", label: "AI Tutor", icon: Sparkles },
];

export function Navbar({ user }: { user: NavUser | null }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#050816]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5 group shrink-0">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 shadow-lg shadow-blue-600/30 group-hover:scale-105 transition">
            <Terminal className="h-5 w-5 text-white" />
          </div>
          <div className="leading-none">
            <div className="text-base font-extrabold tracking-tight text-white">
              DEV<span className="text-cyan-400">PATH</span>
            </div>
            <div className="text-[9px] font-medium tracking-[0.14em] text-slate-400 hidden sm:block">
              START FROM ZERO
            </div>
          </div>
        </Link>

        <nav className="hidden xl:flex items-center gap-1">
          {PRIMARY_LINKS.map((item) => {
            const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition ${
                  active
                    ? "bg-blue-500/15 text-cyan-300 border border-blue-500/30"
                    : "text-slate-300 hover:bg-slate-800/70 hover:text-white border border-transparent"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-2 shrink-0">
          <ThemeToggle />
          {user ? (
            <>
              <Link
                href="/dashboard"
                className="flex items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-blue-500/50 hover:text-white transition"
              >
                <LayoutDashboard className="h-3.5 w-3.5 text-cyan-400" />
                Dashboard
              </Link>
              {user.role === "ADMIN" && (
                <Link
                  href="/admin"
                  className="flex items-center gap-1.5 rounded-lg border border-purple-500/40 bg-purple-500/10 px-3 py-1.5 text-xs font-medium text-purple-200 hover:bg-purple-500/20 transition"
                >
                  <Shield className="h-3.5 w-3.5" />
                  Admin
                </Link>
              )}
              <Link
                href="/profile"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-300 hover:text-white"
                title={user.name}
              >
                <User className="h-4 w-4" />
              </Link>
              <button
                onClick={handleLogout}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-400 hover:border-rose-500/50 hover:text-rose-300 transition cursor-pointer"
                title="Sign out"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </>
          ) : (
            <>
              <Link
                href="/auth/login"
                className="rounded-lg px-3.5 py-1.5 text-xs font-medium text-slate-300 hover:text-white transition"
              >
                Sign In
              </Link>
              <Link
                href="/auth/register"
                className="gradient-btn rounded-lg px-4 py-1.5 text-xs font-semibold text-white"
              >
                Start Free
              </Link>
            </>
          )}
        </div>

        <div className="xl:hidden flex items-center gap-2">
          <ThemeToggle />
          <button
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-200"
            aria-label="Toggle navigation menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="xl:hidden border-t border-slate-800 bg-[#070b1a] px-4 py-4 space-y-2">
          <div className="grid grid-cols-2 gap-2">
            {PRIMARY_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2 text-xs font-medium text-slate-200"
                >
                  <Icon className="h-3.5 w-3.5 text-cyan-400" />
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/guide"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2 text-xs font-medium text-slate-200"
            >
              <Compass className="h-3.5 w-3.5 text-blue-400" />
              Personal Guide
            </Link>
            <Link
              href="/readiness"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2 text-xs font-medium text-slate-200"
            >
              <Target className="h-3.5 w-3.5 text-emerald-400" />
              Job Readiness
            </Link>
          </div>
          <div className="pt-2 border-t border-slate-800 flex items-center gap-2">
            {user ? (
              <>
                <Link
                  href="/dashboard"
                  onClick={() => setOpen(false)}
                  className="flex-1 text-center rounded-lg bg-blue-600/20 border border-blue-500/40 px-3 py-2 text-xs font-semibold text-blue-200"
                >
                  Dashboard
                </Link>
                {user.role === "ADMIN" && (
                  <Link
                    href="/admin"
                    onClick={() => setOpen(false)}
                    className="rounded-lg bg-purple-600/20 border border-purple-500/40 px-3 py-2 text-xs font-semibold text-purple-200"
                  >
                    Admin
                  </Link>
                )}
                <button
                  onClick={() => {
                    setOpen(false);
                    handleLogout();
                  }}
                  className="rounded-lg border border-slate-700 px-3 py-2 text-xs text-slate-300"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/auth/login"
                  onClick={() => setOpen(false)}
                  className="flex-1 text-center rounded-lg border border-slate-700 px-3 py-2 text-xs font-medium text-slate-200"
                >
                  Sign In
                </Link>
                <Link
                  href="/auth/register"
                  onClick={() => setOpen(false)}
                  className="flex-1 text-center gradient-btn rounded-lg px-3 py-2 text-xs font-semibold text-white"
                >
                  Start Your Journey
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
