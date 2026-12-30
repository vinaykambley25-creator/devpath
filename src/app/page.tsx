import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { AnimatedCounter } from "@/components/motion/AnimatedCounter";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import {
  Play,
  ArrowRight,
  BookOpen,
  Code2,
  FolderGit2,
  Trophy,
  Star,
  Check,
  Zap,
  Shield,
  Rocket,
  MessageSquareText,
  FileCode2,
  BookMarked,
  ChevronRight,
  MapPin,
} from "lucide-react";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const user = await getCurrentUser();

  const [
    stagesCount,
    lessonsCount,
    labsCount,
    projectsCount,
    interviewsCount,
    glossaryCount,
    resourcesCount,
    firstStages,
    firstLesson,
  ] = await Promise.all([
    prisma.learningStage.count({ where: { published: true } }),
    prisma.lesson.count({ where: { published: true } }),
    prisma.codeExercise.count({ where: { published: true } }),
    prisma.project.count({ where: { published: true } }),
    prisma.interviewQuestion.count({ where: { published: true } }),
    prisma.glossaryTerm.count(),
    prisma.resource.count({ where: { published: true } }),
    prisma.learningStage.findMany({
      where: { published: true },
      orderBy: { stageNumber: "asc" },
      take: 3,
      include: {
        courses: {
          where: { published: true },
          include: {
            modules: {
              where: { published: true },
              include: { lessons: { where: { published: true }, select: { id: true, slug: true, title: true } } },
            },
          },
        },
      },
    }),
    prisma.lesson.findFirst({
      where: { published: true },
      orderBy: [{ module: { course: { stage: { stageNumber: "asc" } } } }, { orderIndex: "asc" }],
      include: { module: { include: { course: { include: { stage: true } } } } },
    }),
  ]);

  let completedLessonIds = new Set<string>();
  let passedLabsCount = 0;
  let completedProjectsCount = 0;
  let continueLesson = firstLesson;

  if (user) {
    const [doneProgress, passedSubs, doneProjects, allPublishedLessons] = await Promise.all([
      prisma.userProgress.findMany({ where: { userId: user.id, status: "completed" }, select: { lessonId: true } }),
      prisma.exerciseSubmission.findMany({ where: { userId: user.id, passed: true }, select: { exerciseId: true } }),
      prisma.userProjectProgress.count({ where: { userId: user.id, status: "completed" } }),
      prisma.lesson.findMany({
        where: { published: true },
        orderBy: [{ module: { course: { stage: { stageNumber: "asc" } } } }, { orderIndex: "asc" }],
        include: { module: { include: { course: { include: { stage: true } } } } },
      }),
    ]);
    completedLessonIds = new Set(doneProgress.map((d) => d.lessonId));
    passedLabsCount = new Set(passedSubs.map((s) => s.exerciseId)).size;
    completedProjectsCount = doneProjects;
    continueLesson = allPublishedLessons.find((l) => !completedLessonIds.has(l.id)) || firstLesson;
  }

  const stageProgressList = firstStages.map((st, idx) => {
    const sLessons = st.courses.flatMap((c) => c.modules.flatMap((m) => m.lessons));
    const doneInStage = sLessons.filter((l) => completedLessonIds.has(l.id)).length;
    const isCompleted = sLessons.length > 0 && doneInStage >= sLessons.length;
    const isInProgress = user && doneInStage > 0 && !isCompleted;
    const statusLabel = isCompleted ? "Completed" : isInProgress ? "In Progress" : idx === 0 && !user ? "Start Here" : "Open";
    return {
      stageNumber: st.stageNumber,
      title: st.title,
      shortLesson: sLessons[0]?.title || st.shortTitle,
      slug: sLessons[0]?.slug || "",
      statusLabel,
      isCompleted,
      isInProgress,
    };
  });

  const completedCount = completedLessonIds.size;
  const roadmapPercent = user && lessonsCount > 0 ? Math.round((completedCount / lessonsCount) * 100) : 0;
  const circumference = 2 * Math.PI * 45; // r=45 -> 282.74
  const ringTarget = circumference - (circumference * roadmapPercent) / 100;

  const statCards = [
    { href: "/roadmap", value: stagesCount, label: "Stages", sub: "Complete roadmap", color: "#8055ff", bg: "from-purple-600/25 to-indigo-900/35", icon: BookOpen },
    { href: "/lab", value: labsCount, label: "Coding Labs", sub: "Practice your skills", color: "#20c8f5", bg: "from-sky-600/25 to-blue-900/35", icon: Code2 },
    { href: "/projects", value: projectsCount, label: "Projects", sub: "Build real apps", color: "#20c997", bg: "from-emerald-600/25 to-teal-900/35", icon: FolderGit2 },
    { href: "/interviews", value: interviewsCount, label: "Interview Q&A", sub: "Prepare for career", color: "#f6b94a", bg: "from-amber-600/25 to-orange-900/35", icon: Trophy },
    { href: "/library#glossary", value: glossaryCount, label: "Glossary Terms", sub: "Learn key concepts", color: "#f59e0b", bg: "from-yellow-600/20 to-amber-900/35", icon: Star },
  ];

  const achievements = [
    { label: "First Lesson", earned: completedCount >= 1, color: "#f6b94a", icon: Star },
    { label: "Code Champion", earned: passedLabsCount >= 1, color: "#20c8f5", icon: Code2 },
    { label: "Project Builder", earned: completedProjectsCount >= 1, color: "#a66bff", icon: Rocket },
  ];

  const quickAccess = [
    { href: "/lab", label: "Coding Labs", color: "#20c8f5", icon: Code2 },
    { href: "/projects", label: "Projects", color: "#f6b94a", icon: FolderGit2 },
    { href: "/ai-tools", label: "AI Tools", color: "#a66bff", icon: Zap },
    { href: "/interviews", label: "Interview Prep", color: "#3478ff", icon: MessageSquareText },
    { href: "/library#glossary", label: "Glossary", color: "#8055ff", icon: BookMarked },
    { href: "/library", label: "Cheat Sheets", color: "#20c997", icon: FileCode2 },
  ];

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-5 sm:px-6 space-y-5">
      {/* ROW 1 — ANIMATED HERO BENTO BANNER */}
      <section className="devpath-hero-bg hero-beam anim-fade-up relative overflow-hidden rounded-[22px] border border-[#3478ff]/40 shadow-2xl">
        {/* Ambient animated orbs */}
        <div className="bg-aurora-1 pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-[#8055ff]/30 blur-3xl" />
        <div className="bg-aurora-2 pointer-events-none absolute right-20 bottom-0 h-80 w-80 rounded-full bg-[#20c8f5]/25 blur-3xl" />

        <div className="relative grid items-center gap-6 px-6 py-8 sm:px-10 sm:py-10 lg:grid-cols-[1.15fr_0.85fr] z-10">
          {/* Left Copy */}
          <div className="space-y-4 z-10">
            <h1 className="text-3xl sm:text-4xl lg:text-[2.85rem] font-extrabold tracking-tight leading-[1.1] text-white keep-white">
              Learn. Build. Practice.
              <br />
              <span className="anim-gradient-text bg-gradient-to-r from-[#a78bfa] via-[#38bdf8] to-[#20c997] bg-clip-text text-transparent">
                Become a Software Engineer.
              </span>
            </h1>
            <p className="max-w-lg text-sm leading-relaxed text-slate-200/90 keep-white">
              Your complete developer learning platform from beginner to professional through structured lessons, interactive labs, and real-world projects.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href={user ? "/dashboard" : "/auth/register"}
                className="gradient-btn btn-shimmer group inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs sm:text-sm font-bold text-white"
              >
                <Play className="h-3.5 w-3.5 fill-current transition-transform group-hover:scale-110" />
                Start Learning
              </Link>
              <Link
                href="/roadmap"
                className="group inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-6 py-3 text-xs sm:text-sm font-semibold text-white hover:bg-white/15 transition keep-white"
              >
                Explore Roadmap <ArrowRight className="h-4 w-4 anim-arrow-nudge" />
              </Link>
            </div>
          </div>

          {/* Right Animated Illustration + Floating Tech Chips */}
          <div className="relative mx-auto flex h-[230px] sm:h-[260px] w-full max-w-[440px] items-center justify-center">
            <img
              src="/images/hero-developer.jpg"
              alt="Developer learning software engineering on a laptop"
              className="anim-hero-float h-full w-full rounded-2xl object-cover shadow-2xl border border-white/20"
            />
            {/* Soft gradient edge fade so illustration blends seamlessly into hero */}
            <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-r from-[#0b1742]/55 via-transparent to-transparent" />

            {/* Floating gently bobbing tech chips */}
            <div className="anim-float-a absolute -left-2 top-5 rounded-xl border border-cyan-300/40 bg-[#0b1430]/90 px-2.5 py-1.5 text-[11px] font-bold text-cyan-300 shadow-xl backdrop-blur-md">
              React
            </div>
            <div className="anim-float-b absolute right-14 top-2 rounded-xl border border-yellow-300/50 bg-[#facc15] px-2.5 py-1.5 text-[11px] font-extrabold text-slate-900 shadow-xl">
              JS
            </div>
            <div className="anim-float-c absolute -right-2 top-12 rounded-xl border border-blue-300/50 bg-[#2563eb] px-2.5 py-1.5 text-[11px] font-extrabold text-white shadow-xl">
              TS
            </div>
            <div className="anim-float-a absolute -right-1 bottom-12 rounded-xl border border-emerald-300/50 bg-[#059669] px-2.5 py-1.5 text-[11px] font-bold text-white shadow-xl">
              Node
            </div>
            <div className="anim-float-b absolute right-16 bottom-2 rounded-xl border border-sky-300/40 bg-[#0f172a]/95 px-2.5 py-1 text-[11px] font-bold text-sky-300 shadow-xl">
              &lt;/&gt;
            </div>
          </div>
        </div>
      </section>

      {/* ROW 2 — 5-CARD STAT BENTO STRIP (LIVE DB COUNTS!) */}
      <section className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-5">
        {statCards.map((s, idx) => {
          const Icon = s.icon;
          return (
            <Link
              key={s.label}
              href={s.href}
              className={`bento-tile anim-fade-up anim-delay-${idx + 1} glass-card group rounded-2xl p-4 flex items-center gap-3.5 relative overflow-hidden`}
            >
              <div
                className="bento-icon flex h-11 w-11 shrink-0 items-center justify-center rounded-xl shadow-md"
                style={{ backgroundColor: `${s.color}26`, border: `1px solid ${s.color}55`, color: s.color }}
              >
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between">
                  <span className="text-xl font-extrabold text-white leading-none">
                    <AnimatedCounter value={s.value} durationMs={850 + idx * 90} />
                  </span>
                  <ChevronRight className="h-3.5 w-3.5 text-[#7886a5] group-hover:text-white group-hover:translate-x-0.5 transition" />
                </div>
                <div className="mt-1 text-xs font-semibold text-white truncate">{s.label}</div>
                <div className="text-[10px] text-[#7886a5] truncate">{s.sub}</div>
              </div>
            </Link>
          );
        })}
      </section>

      {/* ROW 3 — 3-COLUMN BENTO WORKSPACE */}
      <section className="grid gap-4 lg:grid-cols-2 xl:grid-cols-[1.25fr_1fr_0.92fr]">
        {/* Left: Your Developer Roadmap + Animated Progress Ring */}
        <div className="anim-fade-up anim-delay-2 glass-card rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <h2 className="flex items-center gap-2 text-sm font-bold text-white">
              <MapPin className="h-4 w-4 text-[#a66bff]" /> Your Developer Roadmap
            </h2>
            <Link href="/roadmap" className="inline-flex items-center gap-1 text-xs font-semibold text-[#a66bff] hover:text-[#20c8f5] transition">
              View All <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-[1fr_140px] gap-5 items-center">
            <div className="relative space-y-4">
              <div className="absolute left-[13px] top-3 bottom-3 w-px bg-[#253454]" />
              {stageProgressList.map((st, idx) => (
                <Link
                  key={st.stageNumber}
                  href={`/roadmap#stage-${st.stageNumber}`}
                  className="relative flex items-center justify-between gap-3 group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className={`relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-xs font-bold ${
                        st.isCompleted
                          ? "bg-[#20c997] border-[#20c997] text-slate-950"
                          : st.isInProgress || (idx === 0 && !user)
                            ? "bg-[#8055ff] border-[#a66bff] text-white anim-pulse-dot keep-white"
                            : "bg-[#15213c] border-[#334770] text-[#7886a5]"
                      }`}
                    >
                      {st.isCompleted ? <Check className="h-3.5 w-3.5" /> : String(st.stageNumber).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-white group-hover:text-[#20c8f5] transition truncate">
                        Stage {String(st.stageNumber).padStart(2, "0")}
                      </div>
                      <div className="text-[11px] text-[#7886a5] truncate">{st.title}</div>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold border ${
                      st.isCompleted
                        ? "border-[#20c997]/40 bg-[#20c997]/15 text-[#20c997]"
                        : st.isInProgress || (idx === 0 && !user)
                          ? "border-[#8055ff]/50 bg-[#8055ff]/20 text-[#c4b5fd]"
                          : "border-[#253454] bg-[#15213c] text-[#a7b2cb]"
                    }`}
                  >
                    {st.statusLabel}
                  </span>
                </Link>
              ))}
            </div>

            {/* Animated SVG Circular Progress Ring */}
            <div className="flex flex-col items-center justify-center text-center">
              <div className="relative h-28 w-28">
                <svg className="h-28 w-28 -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(148,163,184,0.18)" strokeWidth="8" />
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    stroke="url(#devpathRingGrad)"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={ringTarget}
                    className="anim-ring-progress"
                    style={
                      {
                        "--ring-circumference": `${circumference}`,
                        "--ring-target": `${ringTarget}`,
                      } as React.CSSProperties
                    }
                  />
                  <defs>
                    <linearGradient id="devpathRingGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#20c997" />
                      <stop offset="100%" stopColor="#3478ff" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center text-xl font-extrabold text-white">
                  {user ? `${roadmapPercent}%` : `${stagesCount}`}
                </div>
              </div>
              <div className="mt-2 text-xs font-bold text-white">
                {user ? "Roadmap Progress" : "Open Stages"}
              </div>
              <div className="text-[10px] text-[#7886a5]">
                {user ? `${completedCount} of ${lessonsCount} lessons` : `${lessonsCount} lessons ready`}
              </div>
            </div>
          </div>
        </div>

        {/* Center: Continue Learning */}
        <div className="anim-fade-up anim-delay-3 glass-card rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center gap-2 text-sm font-bold text-white mb-4">
            <Zap className="h-4 w-4 text-[#a66bff]" /> Continue Learning
          </div>

          {continueLesson && (
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#3478ff] via-[#6366f1] to-[#8055ff] shadow-xl shadow-indigo-600/30 bento-icon">
                <div className="rounded-lg bg-[#facc15] px-2.5 py-1.5 text-sm font-extrabold text-slate-900 shadow-md">
                  {String(continueLesson.module.course.stage.stageNumber).padStart(2, "0")}
                </div>
              </div>
              <div className="min-w-0 space-y-1.5 flex-1">
                <div className="text-[11px] font-semibold text-[#7886a5]">
                  Stage {String(continueLesson.module.course.stage.stageNumber).padStart(2, "0")} · {continueLesson.difficulty}
                </div>
                <div className="text-sm font-bold text-white leading-snug line-clamp-2">
                  {continueLesson.title}
                </div>
                <Link
                  href={`/lessons/${continueLesson.slug}`}
                  className="gradient-btn btn-shimmer mt-2 inline-flex whitespace-nowrap items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold text-white"
                >
                  Continue Learning <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                </Link>
              </div>
            </div>
          )}

          <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#253454]/80 pt-3 text-[11px] text-[#7886a5]">
            <span className="truncate">{user ? "Picked from your live history" : "Recommended zero-start entry"}</span>
            <Link href="/courses" className="text-[#20c8f5] hover:underline font-semibold whitespace-nowrap shrink-0">All Lessons →</Link>
          </div>
        </div>

        {/* Right: Your Achievements */}
        <div className="anim-fade-up anim-delay-4 glass-card rounded-2xl p-5 flex flex-col justify-between">
          <div className="flex items-center gap-2 text-sm font-bold text-white mb-4">
            <Trophy className="h-4 w-4 text-[#f6b94a]" /> Your Achievements
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {achievements.map((a) => {
              const Icon = a.icon;
              return (
                <div
                  key={a.label}
                  className={`bento-tile flex flex-col items-center text-center rounded-xl border p-3 ${
                    a.earned
                      ? "border-[#3478ff]/50 bg-[#15213c]"
                      : "border-[#253454] bg-[#0d1427]/60 opacity-75"
                  }`}
                >
                  <div
                    className="bento-icon mb-2 flex h-11 w-11 items-center justify-center rounded-2xl shadow-md"
                    style={{
                      backgroundColor: `${a.color}${a.earned ? "30" : "18"}`,
                      border: `1px solid ${a.color}${a.earned ? "70" : "35"}`,
                      color: a.color,
                    }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="text-[10px] font-bold text-white leading-tight">{a.label}</div>
                </div>
              );
            })}
          </div>

          <Link
            href="/readiness"
            className="mt-4 block w-full whitespace-nowrap rounded-full border border-[#253454] bg-[#15213c]/70 py-2 text-center text-[11px] font-semibold text-white hover:border-[#3478ff] transition"
          >
            View All Achievements →
          </Link>
        </div>
      </section>

      {/* ROW 4 — QUICK ACCESS + TROPHY CTA BENTO */}
      <ScrollReveal>
      <section className="grid gap-4 lg:grid-cols-[1.65fr_0.95fr]">
        {/* Left: Quick Access 6 tiles */}
        <div className="anim-fade-up anim-delay-4 glass-card rounded-2xl p-5 space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <Rocket className="h-4 w-4 text-[#f6b94a]" /> Quick Access
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {quickAccess.map((q) => {
              const Icon = q.icon;
              return (
                <Link
                  key={q.label}
                  href={q.href}
                  className="bento-tile group rounded-xl border border-[#253454] bg-[#0d1427]/80 px-3 py-4 flex flex-col items-center gap-2 text-center hover:border-[#3478ff]/60"
                >
                  <div
                    className="bento-icon flex h-10 w-10 items-center justify-center rounded-xl"
                    style={{ backgroundColor: `${q.color}22`, color: q.color }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-[11px] font-semibold text-white leading-tight">{q.label}</span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Right: Golden Trophy CTA Banner */}
        <div className="anim-fade-up anim-delay-5 relative overflow-hidden rounded-2xl border border-[#8055ff]/45 bg-gradient-to-br from-[#1e1b4b] via-[#312e81] to-[#4c1d95] p-5 shadow-xl flex items-center justify-between gap-4">
          <img
            src="/images/cta-trophy.jpg"
            alt=""
            aria-hidden="true"
            className="anim-trophy-glow pointer-events-none absolute right-0 top-0 h-full w-3/5 object-cover opacity-90"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1e1b4b] via-[#1e1b4b]/80 to-transparent" />
          <div className="relative z-10 space-y-2.5 max-w-[210px]">
            <h3 className="text-lg font-extrabold leading-tight text-white keep-white">
              Start Your Developer Journey Today.
            </h3>
            <p className="text-[11px] leading-relaxed text-indigo-100/85 keep-white">
              Learn foundations, build projects, and grow real engineering skills.
            </p>
            <Link
              href={user ? "/roadmap" : "/auth/register"}
              className="gradient-btn btn-shimmer inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold text-white"
            >
              {user ? "Explore Roadmap" : "Join DEVPATH"} <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="relative z-10 hidden sm:flex items-center justify-center shrink-0 pr-2">
            <Shield className="h-0 w-0 opacity-0" />
          </div>
        </div>
      </section>
      </ScrollReveal>
    </div>
  );
}
