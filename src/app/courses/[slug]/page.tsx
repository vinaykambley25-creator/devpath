import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [course, user] = await Promise.all([
    prisma.course.findUnique({
      where: { slug },
      include: {
        stage: true,
        modules: {
          where: { published: true },
          orderBy: { orderIndex: "asc" },
          include: {
            lessons: {
              where: { published: true },
              orderBy: { orderIndex: "asc" },
            },
          },
        },
      },
    }),
    getCurrentUser(),
  ]);
  if (!course) notFound();

  const progressRows = user
    ? await prisma.userProgress.findMany({
        where: { userId: user.id, status: "completed" },
        select: { lessonId: true },
      })
    : [];
  const completedSet = new Set(progressRows.map((p) => p.lessonId));

  const firstLesson = course.modules[0]?.lessons[0];

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 space-y-8">
      <Link href="/courses" className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 hover:text-cyan-300">
        <ArrowLeft className="h-3.5 w-3.5" /> Back to Course Catalogue
      </Link>

      <div className="glass-card rounded-3xl p-7 sm:p-9">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span
            className="rounded-md px-2.5 py-0.5 text-[11px] font-bold"
            style={{ backgroundColor: `${course.stage.accentColor}25`, color: course.stage.accentColor }}
          >
            Stage {String(course.stage.stageNumber).padStart(2, "0")} — {course.stage.title}
          </span>
          <span className="rounded-full border border-slate-700 px-2.5 py-0.5 text-[11px] text-slate-300">{course.level}</span>
        </div>
        <h1 className="text-3xl font-extrabold text-white">{course.title}</h1>
        <p className="mt-3 text-sm leading-relaxed text-slate-300 max-w-3xl">{course.description}</p>
        {firstLesson && (
          <Link
            href={`/lessons/${firstLesson.slug}`}
            className="gradient-btn mt-6 inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-white"
          >
            Start Course Lesson <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </div>

      <div className="space-y-4">
        {course.modules.map((mod) => (
          <div key={mod.id} className="glass-card rounded-2xl p-6">
            <h2 className="text-lg font-bold text-white">{mod.title}</h2>
            <p className="mt-1 text-xs text-slate-400">{mod.description}</p>
            <div className="mt-4 space-y-2.5">
              {mod.lessons.map((lesson) => {
                const done = completedSet.has(lesson.id);
                return (
                  <Link
                    key={lesson.id}
                    href={`/lessons/${lesson.slug}`}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl border border-slate-800 bg-slate-950/60 p-4 hover:border-cyan-500/50 transition"
                  >
                    <div className="flex items-start gap-3">
                      {done ? (
                        <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
                      ) : (
                        <div className="h-5 w-5 rounded-full border-2 border-slate-600 shrink-0 mt-0.5" />
                      )}
                      <div>
                        <div className="text-sm font-bold text-white">{lesson.title}</div>
                        <div className="mt-0.5 text-xs text-slate-400">{lesson.summary}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-[11px] text-slate-400 shrink-0 pl-8 sm:pl-0">
                      <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> {lesson.estimatedMinutes}m</span>
                      <span className="rounded bg-slate-800 px-2 py-0.5 text-cyan-300">{lesson.difficulty}</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
