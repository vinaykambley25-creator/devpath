import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { CheckCircle2, ArrowRight, Clock, BookOpen } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function RoadmapPage() {
  const user = await getCurrentUser();
  const [stages, progressRows] = await Promise.all([
    prisma.learningStage.findMany({
      where: { published: true },
      orderBy: { stageNumber: "asc" },
      include: {
        courses: {
          where: { published: true },
          orderBy: { orderIndex: "asc" },
          include: {
            modules: {
              where: { published: true },
              include: {
                lessons: {
                  where: { published: true },
                  orderBy: { orderIndex: "asc" },
                  select: { id: true, slug: true, title: true, difficulty: true, estimatedMinutes: true },
                },
              },
            },
          },
        },
      },
    }),
    user
      ? prisma.userProgress.findMany({
          where: { userId: user.id, status: "completed" },
          select: { lessonId: true },
        })
      : Promise.resolve([]),
  ]);

  const completedSet = new Set(progressRows.map((p) => p.lessonId));

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">Zero to Job-Ready</span>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-white">Complete 17-Stage Developer Roadmap</h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-400">
            Follow every stage sequentially or jump into the stages highlighted for your career track. Every topic is taught inside DEVPATH.
          </p>
        </div>
        <Link href="/tracks" className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-xs font-semibold text-slate-200 hover:border-cyan-500/50 shrink-0">
          Filter by Career Track <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="relative space-y-6 stagger-grid">
        <div className="hidden md:block absolute left-6 top-10 bottom-10 w-px bg-gradient-to-b from-cyan-500/60 via-blue-600/40 to-purple-600/60" />

        {stages.map((st) => {
          const allLessons = st.courses.flatMap((c) => c.modules.flatMap((m) => m.lessons));
          const doneCount = allLessons.filter((l) => completedSet.has(l.id)).length;
          const pct = allLessons.length > 0 ? Math.round((doneCount / allLessons.length) * 100) : 0;

          return (
            <section
              key={st.id}
              id={`stage-${st.stageNumber}`}
              className="relative md:pl-16 scroll-mt-24"
            >
              <div
                className="hidden md:flex absolute left-0 top-5 h-12 w-12 items-center justify-center rounded-2xl text-sm font-extrabold text-white shadow-lg"
                style={{ backgroundColor: `${st.accentColor}25`, border: `1px solid ${st.accentColor}70` }}
              >
                {String(st.stageNumber).padStart(2, "0")}
              </div>

              <div className="glass-card rounded-2xl p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="md:hidden rounded-md bg-slate-800 px-2 py-0.5 text-[11px] font-bold text-white">
                        Stage {String(st.stageNumber).padStart(2, "0")}
                      </span>
                      <span
                        className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                        style={{ backgroundColor: `${st.accentColor}20`, color: st.accentColor, border: `1px solid ${st.accentColor}40` }}
                      >
                        {st.levelBadge}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
                        <Clock className="h-3 w-3" /> ~{st.estimatedHours} hrs
                      </span>
                    </div>
                    <h2 className="text-xl font-bold text-white">{st.title}</h2>
                    <p className="mt-1.5 text-sm text-slate-300">{st.description}</p>
                    <p className="mt-2 text-xs text-cyan-300/90">
                      <strong>Outcome:</strong> {st.outcome}
                    </p>
                  </div>

                  {allLessons.length > 0 && (
                    <div className="text-right shrink-0">
                      <div className="text-xs font-semibold text-slate-300">
                        {doneCount}/{allLessons.length} done
                      </div>
                      <div className="mt-1.5 h-2 w-28 overflow-hidden rounded-full bg-slate-800">
                        <div
                          className="anim-bar-fill h-full rounded-full transition-all"
                          style={{ width: `${pct}%`, backgroundColor: st.accentColor }}
                        />
                      </div>
                    </div>
                  )}
                </div>

                {st.courses.length > 0 && (
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {st.courses.map((course) => {
                      const cLessons = course.modules.flatMap((m) => m.lessons);
                      return (
                        <div key={course.id} className="rounded-xl border border-slate-800 bg-slate-950/60 p-4">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <Link href={`/courses/${course.slug}`} className="text-sm font-bold text-white hover:text-cyan-300 transition">
                                {course.title}
                              </Link>
                              {course.pathGroup && (
                                <span className="ml-2 rounded bg-blue-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-blue-300">
                                  {course.pathGroup} Path
                                </span>
                              )}
                            </div>
                            <BookOpen className="h-4 w-4 text-slate-500 shrink-0" />
                          </div>
                          <div className="mt-3 space-y-1.5">
                            {cLessons.map((lesson) => {
                              const done = completedSet.has(lesson.id);
                              return (
                                <Link
                                  key={lesson.id}
                                  href={`/lessons/${lesson.slug}`}
                                  className="flex items-center justify-between rounded-lg border border-slate-800/70 bg-slate-900/60 px-3 py-2 text-xs hover:border-cyan-500/40 transition"
                                >
                                  <span className="flex items-center gap-2 text-slate-200 truncate">
                                    {done ? (
                                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                                    ) : (
                                      <span className="h-2 w-2 rounded-full bg-slate-600 shrink-0" />
                                    )}
                                    <span className="truncate">{lesson.title}</span>
                                  </span>
                                  <span className="ml-2 text-[10px] text-slate-500 shrink-0">{lesson.estimatedMinutes}m</span>
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
