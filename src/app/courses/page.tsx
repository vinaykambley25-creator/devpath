import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { BookOpen, Clock, ArrowRight } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function CoursesPage() {
  const courses = await prisma.course.findMany({
    where: { published: true },
    orderBy: [{ stage: { stageNumber: "asc" } }, { orderIndex: "asc" }],
    include: {
      stage: { select: { stageNumber: true, title: true, accentColor: true } },
      modules: {
        where: { published: true },
        include: {
          lessons: { where: { published: true }, select: { id: true, estimatedMinutes: true } },
        },
      },
    },
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="mb-10">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">Self-Contained Catalogue</span>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-white">Courses Across All 17 Stages</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-400">
          Choose separate language tracks (JavaScript, Python, Java, C++) and backend paths (Node.js, Spring Boot, Django/FastAPI) tailored to your career goal.
        </p>
      </div>

      <div className="stagger-grid grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => {
          const lessonCount = course.modules.reduce((sum, m) => sum + m.lessons.length, 0);
          const totalMin = course.modules.reduce(
            (sum, m) => sum + m.lessons.reduce((s, l) => s + l.estimatedMinutes, 0),
            0
          );
          return (
            <Link
              key={course.id}
              href={`/courses/${course.slug}`}
              className="glass-card glass-card-hover flex flex-col justify-between rounded-2xl p-6"
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span
                    className="rounded-md px-2 py-0.5 text-[10px] font-bold"
                    style={{
                      backgroundColor: `${course.stage.accentColor}22`,
                      color: course.stage.accentColor,
                      border: `1px solid ${course.stage.accentColor}44`,
                    }}
                  >
                    STAGE {String(course.stage.stageNumber).padStart(2, "0")}
                  </span>
                  <span className="rounded-full border border-slate-700 bg-slate-900 px-2.5 py-0.5 text-[10px] font-medium text-slate-300">
                    {course.level}
                  </span>
                </div>
                <h2 className="text-lg font-bold text-white">{course.title}</h2>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{course.subtitle}</p>
                {course.pathGroup && (
                  <span className="mt-3 inline-block rounded bg-purple-500/15 border border-purple-500/30 px-2 py-0.5 text-[10px] font-semibold text-purple-200">
                    {course.pathGroup} Specialization Path
                  </span>
                )}
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-slate-800/80 pt-3 text-xs text-slate-400">
                <span className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1">
                    <BookOpen className="h-3.5 w-3.5 text-cyan-400" /> {lessonCount} lesson(s)
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" /> {totalMin}m core
                  </span>
                </span>
                <span className="font-semibold text-cyan-300 inline-flex items-center gap-1">
                  Open <ArrowRight className="h-3 w-3" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
