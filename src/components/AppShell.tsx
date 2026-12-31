"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Network,
  Home,
  Compass,
  LayoutDashboard,
  BookOpen,
  Code2,
  Binary,
  FolderGit2,
  MessageSquareText,
  Target,
  BookMarked,
  FileCode2,
  Sparkles,
  User,
  Shield,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  LogOut,
  LogIn,
  Bell,
  Briefcase,
  Bookmark,
  ExternalLink,
} from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { SearchModal } from "./SearchModal";
import { DevPathLogo } from "./DevPathLogo";
import { IntroExperience } from "./motion/IntroExperience";
import { PageTransition } from "./motion/PageTransition";
import { AuthGate, type GateUser } from "./AuthGate";
import { SparkAdminPanel } from "./SparkAdminPanel";
import { LiveSiteBanner } from "./LiveSiteBanner";
import { firebaseLogout, isFirebaseAuthEnabled } from "@/lib/firebase-client";
import {
  DEFAULT_SITE_CONFIG,
  subscribePublishedSiteContent,
  subscribeSiteConfig,
  type SiteConfig,
  type SiteContentItem,
} from "@/lib/firebase-site";

interface NavUser {
  id: string;
  name: string;
  email: string;
  role: string;
}

const GROUPS = [
  {
    label: "",
    items: [
      { href: "/", label: "Home", icon: Home },
      { href: "/roadmap", label: "Developer Roadmap", icon: Compass },
      { href: "/dashboard", label: "My Learning", icon: LayoutDashboard },
      { href: "/courses", label: "All Lessons", icon: BookOpen },
    ],
  },
  {
    label: "Practice",
    items: [
      { href: "/lab", label: "Coding Labs", icon: Code2 },
      { href: "/roadmap#stage-13", label: "Data Structures & Algorithms", icon: Binary },
      { href: "/projects", label: "Real-World Projects", icon: FolderGit2 },
      { href: "/ai-tools", label: "AI Tools Hub", icon: Sparkles },
    ],
  },
  {
    label: "Career",
    items: [
      { href: "/interviews", label: "Interview Preparation", icon: MessageSquareText },
      { href: "/tracks", label: "Resume & Portfolio", icon: Briefcase },
      { href: "/readiness", label: "Job Preparation", icon: Target },
      { href: "/assistant", label: "AI Learning Tutor", icon: Sparkles },
    ],
  },
  {
    label: "Reference",
    items: [
      { href: "/library#glossary", label: "Technical Glossary", icon: BookMarked },
      { href: "/library", label: "Cheat Sheets", icon: FileCode2 },
      { href: "/about", label: "Official Documentation", icon: ExternalLink },
    ],
  },
];

export function AppShell({
  user: initialUser,
  children,
}: {
  user: NavUser | null;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [fbUser, setFbUser] = useState<GateUser | null>(null);
  const [liveCfg, setLiveCfg] = useState<SiteConfig>(DEFAULT_SITE_CONFIG);
  const [liveUpdates, setLiveUpdates] = useState<SiteContentItem[]>([]);
  const user = isFirebaseAuthEnabled() ? fbUser : initialUser;
  const isAdminOnlyView =
    user?.role === "ADMIN" &&
    (pathname?.startsWith("/admin") || (isFirebaseAuthEnabled() && pathname === "/"));

  useEffect(() => {
    if (!isFirebaseAuthEnabled()) return;
    const u1 = subscribeSiteConfig(setLiveCfg);
    const u2 = user ? subscribePublishedSiteContent(setLiveUpdates) : () => {};
    return () => {
      u1();
      u2();
    };
  }, [user]);

  const visibleGroups = GROUPS.map((g) => ({
    ...g,
    items: g.items.filter((item) => {
      if (isFirebaseAuthEnabled()) {
        if (!liveCfg.featureAiTools && item.href === "/ai-tools") return false;
        if (!liveCfg.featureCodingLabs && item.href === "/lab") return false;
      }
      return true;
    }),
  }));

  const handleAuthUser = useCallback((u: GateUser | null) => {
    setFbUser(u);
  }, []);

  async function handleLogout() {
    if (isFirebaseAuthEnabled()) {
      await firebaseLogout();
      setFbUser(null);
      router.push("/");
      return;
    }
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/");
    router.refresh();
  }

  // Dedicated, clutter-free Admin Console shell (ZERO student learning menus!)
  if (isAdminOnlyView) {
    return (
      <AuthGate onAuthUser={handleAuthUser}>
        <div className="min-h-screen flex flex-col bg-[#080d1b] text-white">
          <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-[#253454] bg-[#0d1427]/95 px-4 sm:px-6 backdrop-blur-xl">
            <div className="flex items-center gap-3 min-w-0">
              <Link href="/admin" className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0b132b] border border-white/10">
                  <DevPathLogo size={24} />
                </div>
                <span className="font-extrabold tracking-tight text-white">DEVPATH</span>
              </Link>
              <span className="inline-flex items-center gap-1 rounded-full border border-[#8055ff]/45 bg-[#8055ff]/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#c4b5fd]">
                <Shield className="h-3 w-3" /> Admin Console
              </span>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <Link
                href="/roadmap"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-[#253454] bg-[#111b33] px-3 py-1.5 text-xs font-medium text-[#a7b2cb] hover:border-[#3478ff] hover:text-white transition"
              >
                Student View
              </Link>
              <ThemeToggle />
              <div className="hidden md:flex items-center gap-2 rounded-full border border-[#253454] bg-[#111b33] py-1 pl-1 pr-3 text-xs font-semibold text-white">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#8055ff] to-[#3478ff] text-[11px] font-bold text-white keep-white">
                  A
                </span>
                <span>Devpath2026</span>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#f16c75]/40 bg-[#f16c75]/10 px-3 py-1.5 text-xs font-bold text-[#f16c75] hover:bg-[#f16c75]/20 transition cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" /> Sign Out
              </button>
            </div>
          </header>
          <main className="flex-1 min-w-0">
            <PageTransition>
              {isFirebaseAuthEnabled() && pathname === "/" ? <SparkAdminPanel /> : children}
            </PageTransition>
          </main>
        </div>
      </AuthGate>
    );
  }

  return (
    <>
      <IntroExperience />
      <AuthGate onAuthUser={handleAuthUser}>
      <div className="flex min-h-screen">
        {/* Persistent Desktop Expandable Sidebar (matches user Bento reference UI on EVERY page incl. Home!) */}
      <aside
        className={`app-sidebar hidden lg:flex flex-col sticky top-0 h-screen shrink-0 border-r border-[#253454] bg-[#0d1427] transition-all duration-300 ease-out z-40 ${
          collapsed ? "w-[76px]" : "w-[258px]"
        }`}
      >
        {/* Brand Header */}
        <div
          className={`relative flex h-16 items-center border-b border-[#253454]/80 ${
            collapsed ? "justify-center px-2" : "justify-between px-4"
          }`}
        >
          <Link href="/" className="flex items-center gap-2.5 min-w-0 group">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0b132b] border border-white/10 shadow-lg shadow-indigo-600/20 transition-transform duration-200 group-hover:scale-105">
              <DevPathLogo size={26} />
            </div>
            {!collapsed && (
              <span className="text-base font-extrabold tracking-tight text-white">DEVPATH</span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setCollapsed((v) => !v)}
            className={`flex h-7 w-7 items-center justify-center rounded-full border border-[#253454] bg-[#111b33] text-[#a7b2cb] hover:border-[#3478ff] hover:text-white transition cursor-pointer ${
              collapsed ? "absolute -right-3.5 top-5 shadow-md z-50" : ""
            }`}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? <ChevronRight className="h-3.5 w-3.5" /> : <ChevronLeft className="h-3.5 w-3.5" />}
          </button>
        </div>

        {/* Navigation Groups */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5" aria-label="Main navigation">
          {visibleGroups.map((group, gi) => (
            <div key={gi}>
              {group.label && !collapsed && (
                <div className="mb-1.5 px-3 text-[10px] font-bold uppercase tracking-[0.14em] text-[#7886a5]">
                  {group.label}
                </div>
              )}
              <div className="space-y-1">
                {group.items.map((item) => {
                  const hasHash = item.href.includes("#");
                  const active = hasHash
                    ? false
                    : item.href === "/"
                      ? pathname === "/"
                      : pathname === item.href || pathname.startsWith(`${item.href}/`);
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      title={collapsed ? item.label : undefined}
                      className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-xs font-medium transition-all duration-200 ${
                        collapsed ? "justify-center px-0" : ""
                      } ${
                        active
                          ? "gradient-btn text-white font-semibold shadow-lg shadow-indigo-600/30 keep-white"
                          : "text-[#a7b2cb] hover:bg-[#15213c] hover:text-white hover:translate-x-0.5"
                      }`}
                    >
                      <Icon
                        className={`h-4 w-4 shrink-0 transition-transform duration-200 group-hover:scale-110 ${
                          active ? "text-white keep-white" : "text-[#7886a5] group-hover:text-[#20c8f5]"
                        }`}
                      />
                      {!collapsed && <span className="truncate">{item.label}</span>}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Account */}
          <div className="border-t border-[#253454]/80 pt-4 space-y-1">
            <Link
              href="/dashboard"
              title={collapsed ? "My Progress" : undefined}
              className={`group flex items-center gap-3 rounded-xl px-3 py-2 text-xs font-medium text-[#a7b2cb] hover:bg-[#15213c] hover:text-white transition ${
                collapsed ? "justify-center px-0" : ""
              }`}
            >
              <Bookmark className="h-4 w-4 shrink-0 text-[#7886a5] group-hover:text-[#20c8f5]" />
              {!collapsed && <span>My Progress</span>}
            </Link>
            <Link
              href="/profile"
              title={collapsed ? "Settings" : undefined}
              className={`group flex items-center gap-3 rounded-xl px-3 py-2 text-xs font-medium text-[#a7b2cb] hover:bg-[#15213c] hover:text-white transition ${
                collapsed ? "justify-center px-0" : ""
              }`}
            >
              <User className="h-4 w-4 shrink-0 text-[#7886a5] group-hover:text-[#20c8f5]" />
              {!collapsed && <span>Profile &amp; Settings</span>}
            </Link>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("devpath:replay-intro"))}
              title="Replay Cinematic Intro"
              className={`group flex w-full items-center gap-3 rounded-xl px-3 py-2 text-xs font-medium text-[#a7b2cb] hover:bg-[#15213c] hover:text-[#20c8f5] transition cursor-pointer ${
                collapsed ? "justify-center px-0" : ""
              }`}
            >
              <Sparkles className="h-4 w-4 shrink-0 text-[#a66bff] group-hover:scale-110 transition-transform" />
              {!collapsed && <span>Replay Intro</span>}
            </button>
            {user?.role === "ADMIN" && (
              <Link
                href="/admin"
                title={collapsed ? "Admin Panel" : undefined}
                className={`group flex items-center gap-3 rounded-xl px-3 py-2 text-xs font-semibold text-[#c4b5fd] hover:bg-[#8055ff]/15 hover:text-white transition ${
                  collapsed ? "justify-center px-0" : ""
                }`}
              >
                <Shield className="h-4 w-4 shrink-0 text-[#a66bff]" />
                {!collapsed && <span>Admin &amp; Approvals</span>}
              </Link>
            )}
          </div>
        </nav>

        {/* Bottom Auth Action */}
        <div className="border-t border-[#253454]/80 p-3">
          {user ? (
            <button
              type="button"
              onClick={handleLogout}
              title="Sign Out"
              className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-[#a7b2cb] hover:bg-[#15213c] hover:text-[#f16c75] transition cursor-pointer ${
                collapsed ? "justify-center px-0" : ""
              }`}
            >
              <LogOut className="h-4 w-4 shrink-0" />
              {!collapsed && <span>Sign Out</span>}
            </button>
          ) : (
            <Link
              href="/auth/login"
              title="Sign In"
              className="gradient-btn btn-shimmer flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-bold text-white"
            >
              <LogIn className="h-4 w-4 shrink-0" />
              {!collapsed && <span>Sign In</span>}
            </Link>
          )}
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[120] lg:hidden bg-black/65 backdrop-blur-xs" onClick={() => setMobileOpen(false)}>
          <aside
            className="app-sidebar h-full w-72 border-r border-[#253454] bg-[#0d1427] p-4 overflow-y-auto anim-fade-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#253454]">
              <Link href="/" onClick={() => setMobileOpen(false)} className="flex items-center gap-2 font-extrabold text-white">
                <DevPathLogo size={24} /> DEVPATH
              </Link>
              <button onClick={() => setMobileOpen(false)} className="text-[#a7b2cb]" aria-label="Close menu">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 space-y-4">
              {visibleGroups.map((g, gi) => (
                <div key={gi}>
                  {g.label && (
                    <div className="mb-1 text-[10px] font-bold uppercase tracking-wider text-[#7886a5]">{g.label}</div>
                  )}
                  {g.items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium text-[#a7b2cb] hover:bg-[#15213c] hover:text-white"
                      >
                        <Icon className="h-4 w-4 text-[#20c8f5]" /> {item.label}
                      </Link>
                    );
                  })}
                </div>
              ))}
              {user?.role === "ADMIN" && (
                <div className="pt-2 border-t border-[#253454]">
                  <Link
                    href="/admin"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2.5 rounded-lg bg-[#8055ff]/15 px-2.5 py-2 text-xs font-bold text-[#c4b5fd] hover:text-white"
                  >
                    <Shield className="h-4 w-4 text-[#a66bff]" /> Admin &amp; Approvals
                  </Link>
                </div>
              )}
            </div>
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="relative flex-1 flex flex-col min-w-0 overflow-x-clip">
        {/* Living ambient drifting aurora orbs behind ALL pages (ultra-soft, non-distracting) */}
        <div className="pointer-events-none fixed inset-0 overflow-hidden -z-10" aria-hidden="true">
          <div className="bg-aurora-1 absolute -top-24 left-[28%] h-[420px] w-[420px] rounded-full bg-[#3478ff]/[0.09] blur-[110px]" />
          <div className="bg-aurora-2 absolute bottom-10 right-[12%] h-[380px] w-[380px] rounded-full bg-[#8055ff]/[0.09] blur-[120px]" />
        </div>
        {/* Clean Floating Top Header (centered Search pill, Bell, Theme Toggle, Profile Chip) */}
        <header className="app-header sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-[#253454]/80 bg-[#080d1b]/90 px-4 sm:px-6 backdrop-blur-xl">
          <div className="flex items-center gap-3 flex-1 min-w-0 max-w-2xl">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden rounded-xl border border-[#253454] p-2 text-[#a7b2cb] hover:text-white"
              aria-label="Open navigation menu"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="flex-1">
              <SearchModal />
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("devpath:replay-intro"))}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#8055ff]/45 bg-[#8055ff]/15 px-3 py-1.5 text-[11px] font-semibold text-[#c4b5fd] hover:bg-[#8055ff]/25 hover:text-white transition cursor-pointer"
              title="Play cinematic intro animation"
            >
              <Sparkles className="h-3 w-3 text-[#20c8f5]" />
              Intro
            </button>
            {/* Notification Bell */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifOpen((v) => !v)}
                className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[#253454] bg-[#111b33] text-[#a7b2cb] hover:border-[#3478ff] hover:text-white transition cursor-pointer"
                aria-label="Learning updates"
              >
                <Bell className="h-4 w-4" />
                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#f16c75] anim-pulse-dot" />
              </button>
              {notifOpen && (
                <div className="glass-card absolute right-0 mt-2 w-72 rounded-2xl p-4 shadow-2xl z-50 anim-fade-up">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs font-bold text-white">Learning Updates</span>
                    <button onClick={() => setNotifOpen(false)} className="text-[11px] text-[#7886a5] hover:text-white cursor-pointer">
                      Close
                    </button>
                  </div>
                  <div className="space-y-2 text-xs text-[#a7b2cb] max-h-72 overflow-y-auto">
                    {liveUpdates.length > 0 &&
                      liveUpdates.slice(0, 5).map((u) => (
                        <div key={u.id} className="rounded-xl border border-[#8055ff]/35 bg-[#8055ff]/10 p-2.5">
                          <span className="text-[9px] font-bold uppercase tracking-wider text-[#c4b5fd]">
                            {u.category}
                          </span>
                          <strong className="text-white block">{u.title}</strong>
                          <span>{u.summary}</span>
                          {u.url && (
                            <a
                              href={u.url}
                              target={u.url.startsWith("/") ? undefined : "_blank"}
                              rel={u.url.startsWith("/") ? undefined : "noopener noreferrer"}
                              className="mt-1 inline-block text-[11px] font-semibold text-[#20c8f5] hover:underline"
                            >
                              Open →
                            </a>
                          )}
                        </div>
                      ))}
                    <div className="rounded-xl border border-[#253454] bg-[#0d1427] p-2.5">
                      <strong className="text-white block">92 Lessons Ready</strong>
                      Stages 01–17 are live with 3 depth levels &amp; quizzes.
                    </div>
                    <div className="rounded-xl border border-[#253454] bg-[#0d1427] p-2.5">
                      <strong className="text-white block">40 Coding Labs</strong>
                      Practice JS, DSA, SQL, and Python right inside DEVPATH.
                    </div>
                  </div>
                </div>
              )}
            </div>

            <ThemeToggle />

            {user ? (
              <Link
                href={user.role === "ADMIN" ? "/admin" : "/profile"}
                className="flex items-center gap-2 rounded-full border border-[#253454] bg-[#111b33] py-1 pl-1 pr-3 text-xs font-semibold text-white hover:border-[#3478ff] transition"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#3478ff] to-[#8055ff] text-[11px] font-bold text-white keep-white">
                  {user.name.slice(0, 1).toUpperCase()}
                </span>
                <span className="hidden sm:inline max-w-[110px] truncate">{user.name.split(" ")[0]}</span>
                {user.role === "ADMIN" && (
                  <span className="hidden md:inline rounded-full bg-[#8055ff]/25 px-1.5 py-0.5 text-[9px] font-bold uppercase text-[#c4b5fd]">
                    Admin
                  </span>
                )}
              </Link>
            ) : (
              <Link
                href="/auth/login"
                className="gradient-btn btn-shimmer rounded-full px-4 py-2 text-xs font-bold text-white"
              >
                Sign In
              </Link>
            )}
          </div>
        </header>

        <LiveSiteBanner />

        <main className="flex-1 min-w-0">
          <PageTransition>{children}</PageTransition>
        </main>
      </div>
    </div>
    </AuthGate>
    </>
  );
}
