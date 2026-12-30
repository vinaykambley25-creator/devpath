"use client";

import { useEffect, useState } from "react";
import { ArrowRight, BookOpen, Code2, Wrench, TrendingUp } from "lucide-react";
import { DevPathLogo } from "../DevPathLogo";

const STORAGE_KEY = "devpath-intro-seen";

const ORBIT_TECHS = [
  { label: "JS", bg: "#facc15", fg: "#0f172a", top: "14%", left: "14%", delay: "0ms" },
  { label: "TS", bg: "#2563eb", fg: "#ffffff", top: "10%", left: "78%", delay: "120ms" },
  { label: "React", bg: "#083344", fg: "#22d3ee", top: "36%", left: "6%", delay: "220ms" },
  { label: "Next.js", bg: "#0f172a", fg: "#f8fafc", top: "34%", left: "84%", delay: "320ms" },
  { label: "Node", bg: "#064e3b", fg: "#34d399", top: "62%", left: "10%", delay: "420ms" },
  { label: "Python", bg: "#1e3a8a", fg: "#fde047", top: "64%", left: "82%", delay: "520ms" },
  { label: "Java", bg: "#451a03", fg: "#fb923c", top: "82%", left: "22%", delay: "600ms" },
  { label: "Postgres", bg: "#172554", fg: "#93c5fd", top: "84%", left: "70%", delay: "680ms" },
  { label: "Docker", bg: "#0c4a6e", fg: "#38bdf8", top: "4%", left: "46%", delay: "760ms" },
  { label: "AWS", bg: "#1c1917", fg: "#fbbf24", top: "90%", left: "47%", delay: "820ms" },
];

const MILESTONES = [
  { label: "LEARN", icon: BookOpen, color: "#20c8f5" },
  { label: "PRACTICE", icon: Code2, color: "#3478ff" },
  { label: "BUILD", icon: Wrench, color: "#8055ff" },
  { label: "GROW", icon: TrendingUp, color: "#20c997" },
];

const PARTICLES = [
  { top: "18%", left: "28%", size: 3, delay: "0s" },
  { top: "24%", left: "72%", size: 4, delay: "0.25s" },
  { top: "42%", left: "22%", size: 3, delay: "0.4s" },
  { top: "55%", left: "77%", size: 4, delay: "0.6s" },
  { top: "70%", left: "34%", size: 3, delay: "0.3s" },
  { top: "76%", left: "65%", size: 3, delay: "0.7s" },
  { top: "12%", left: "58%", size: 2, delay: "0.5s" },
  { top: "86%", left: "42%", size: 3, delay: "0.8s" },
];

export function IntroExperience() {
  const [visible, setVisible] = useState(false);
  const [exiting, setExiting] = useState(false);
  const [scene, setScene] = useState(0); // 1..6

  function startSequence() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setScene(6);
      setExiting(false);
      setVisible(true);
      return;
    }
    setExiting(false);
    setScene(1);
    setVisible(true);
  }

  useEffect(() => {
    // Check per-session so every fresh visit sees the cinematic intro,
    // while navigating between pages inside the session stays uninterrupted.
    try {
      const seen = sessionStorage.getItem(STORAGE_KEY);
      if (!seen) {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          sessionStorage.setItem(STORAGE_KEY, "1");
          return;
        }
        startSequence();
      }
    } catch {
      // ignore storage restrictions
    }

    const onReplay = () => startSequence();
    window.addEventListener("devpath:replay-intro", onReplay);
    return () => window.removeEventListener("devpath:replay-intro", onReplay);
  }, []);

  useEffect(() => {
    if (!visible || exiting) return;
    const timers: Array<ReturnType<typeof setTimeout>> = [
      setTimeout(() => setScene((s) => Math.max(s, 2)), 700),  // Scene 02: Logo draw
      setTimeout(() => setScene((s) => Math.max(s, 3)), 1800), // Scene 03: Typography
      setTimeout(() => setScene((s) => Math.max(s, 4)), 2900), // Scene 04: Tech orbit
      setTimeout(() => setScene((s) => Math.max(s, 5)), 3850), // Scene 05: Journey path
      setTimeout(() => setScene((s) => Math.max(s, 6)), 4750), // Scene 06: CTA
    ];
    return () => timers.forEach(clearTimeout);
  }, [visible, exiting]);

  function finishIntro() {
    setExiting(true);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {}
    setTimeout(() => {
      setVisible(false);
      setExiting(false);
    }, 450);
  }

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[250] flex items-center justify-center overflow-hidden bg-[#060a16] text-[#f4f6ff] transition-all duration-500 ${
        exiting ? "opacity-0 scale-105 pointer-events-none" : "opacity-100 scale-100"
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="DEVPATH Cinematic Intro"
    >
      {/* Scene 01 — Ambient Gradient Orbs & Twinkling Particles */}
      <div className="pointer-events-none absolute inset-0 intro-ambient-bg" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#3478ff]/20 blur-[110px] intro-ambient-pulse" />
      <div className="pointer-events-none absolute left-[62%] top-[42%] h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8055ff]/22 blur-[100px]" />

      {/* Subtle Particles (hidden on narrow mobile to keep frames silky smooth) */}
      <div className="pointer-events-none hidden sm:block absolute inset-0">
        {PARTICLES.map((p, idx) => (
          <span
            key={idx}
            className="absolute rounded-full bg-[#20c8f5] intro-particle"
            style={{
              top: p.top,
              left: p.left,
              width: p.size,
              height: p.size,
              animationDelay: p.delay,
              boxShadow: "0 0 12px rgba(32,200,245,0.8)",
            }}
          />
        ))}
      </div>

      {/* Skip Intro Button (always accessible) */}
      <button
        type="button"
        onClick={finishIntro}
        className="absolute right-5 top-5 z-20 rounded-full border border-white/20 bg-white/5 px-4 py-1.5 text-xs font-semibold text-slate-200 backdrop-blur-md hover:border-[#20c8f5] hover:text-white transition cursor-pointer"
      >
        Skip Intro →
      </button>

      {/* Scene 04 — Technology Orbit Badges */}
      {scene >= 4 && (
        <div className="pointer-events-none hidden md:block absolute inset-0 max-w-5xl mx-auto">
          {ORBIT_TECHS.map((t, i) => (
            <div
              key={t.label}
              className={`absolute rounded-xl border border-white/20 px-3 py-1.5 text-[11px] font-extrabold shadow-xl intro-orbit-enter ${
                i % 2 === 0 ? "anim-float-a" : "anim-float-b"
              }`}
              style={{
                top: t.top,
                left: t.left,
                backgroundColor: t.bg,
                color: t.fg,
                animationDelay: t.delay,
              }}
            >
              {t.label}
            </div>
          ))}
        </div>
      )}

      {/* Center Stage */}
      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center px-6 text-center space-y-6">
        {/* Scene 02 — Animated DEVPATH Logo & Wordmark */}
        <div
          className={`flex flex-col sm:flex-row items-center gap-4 transition-all duration-700 ${
            scene >= 2 ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-4 scale-90"
          }`}
        >
          <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-white/15 bg-[#0d1427]/80 shadow-2xl shadow-blue-600/30 intro-logo-glow">
            <DevPathLogo size={54} animated={scene >= 2} />
          </div>
          <span className="intro-wordmark text-4xl sm:text-5xl font-extrabold tracking-[0.06em] text-white">
            DEV<span className="bg-gradient-to-r from-[#20c8f5] via-[#3478ff] to-[#a66bff] bg-clip-text text-transparent">PATH</span>
          </span>
        </div>

        {/* Scene 03 — Staggered Tagline Typography */}
        <div className="min-h-[82px] flex flex-col items-center justify-center space-y-2">
          {scene >= 3 && (
            <>
              <div className="flex flex-wrap items-center justify-center gap-3 text-lg sm:text-2xl font-extrabold tracking-widest">
                <span className="anim-fade-up text-[#20c8f5]" style={{ animationDelay: "0ms" }}>LEARN.</span>
                <span className="anim-fade-up text-[#3478ff]" style={{ animationDelay: "220ms" }}>BUILD.</span>
                <span className="anim-fade-up text-[#a66bff]" style={{ animationDelay: "440ms" }}>PRACTICE.</span>
              </div>
              <p
                className="anim-fade-up text-xl sm:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-[#a66bff] via-[#3478ff] to-[#20c8f5] bg-clip-text text-transparent"
                style={{ animationDelay: "660ms" }}
              >
                BECOME A SOFTWARE ENGINEER.
              </p>
            </>
          )}
        </div>

        {/* Scene 05 — Animated Glowing Learning Journey Path */}
        <div
          className={`w-full max-w-lg transition-opacity duration-500 ${
            scene >= 5 ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="relative flex items-center justify-between px-2">
            <div className="absolute left-6 right-6 top-5 h-[2px] bg-slate-800" />
            <div
              className={`absolute left-6 top-5 h-[2px] bg-gradient-to-r from-[#20c8f5] via-[#3478ff] to-[#20c997] transition-all duration-1000 ease-out ${
                scene >= 5 ? "right-6" : "right-full"
              }`}
              style={{ boxShadow: "0 0 12px rgba(32,200,245,0.75)" }}
            />
            {MILESTONES.map((m, idx) => {
              const Icon = m.icon;
              return (
                <div
                  key={m.label}
                  className="relative z-10 flex flex-col items-center gap-1.5 anim-fade-up"
                  style={{ animationDelay: `${idx * 170}ms` }}
                >
                  <div
                    className="flex h-10 w-10 items-center justify-center rounded-full border-2 bg-[#0d1427]"
                    style={{ borderColor: m.color, color: m.color, boxShadow: `0 0 16px ${m.color}45` }}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="text-[10px] font-bold tracking-widest text-slate-200">{m.label}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Scene 06 — Final Enter DEVPATH CTA */}
        <div
          className={`pt-2 space-y-3 transition-all duration-500 ${
            scene >= 6 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
          }`}
        >
          <h2 className="text-lg sm:text-xl font-extrabold tracking-wide text-white">
            YOUR DEVELOPER JOURNEY STARTS HERE.
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
            Master programming. Build real applications. Develop professional engineering skills.
          </p>
          <button
            type="button"
            onClick={finishIntro}
            className="gradient-btn btn-shimmer group mt-2 inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-extrabold tracking-wide text-white cursor-pointer"
          >
            ENTER DEVPATH
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </div>
  );
}
