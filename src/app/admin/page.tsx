import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AdminCmsClient } from "@/components/AdminCmsClient";
import { ShieldAlert } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/auth/login");

  if (user.role !== "ADMIN") {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center space-y-4">
        <ShieldAlert className="h-12 w-12 text-rose-400 mx-auto" />
        <h1 className="text-2xl font-bold text-white">Administrator Access Required</h1>
        <p className="text-sm text-slate-400">
          Your account role is <strong>{user.role}</strong>. Sign in with an administrator account to manage DEVPATH&apos;s curriculum CMS and student analytics.
        </p>
        <Link href="/dashboard" className="gradient-btn inline-block rounded-xl px-6 py-2.5 text-xs font-bold text-white">
          Return to Dashboard
        </Link>
      </div>
    );
  }

  const [courses, lessons, resources, interviews, users, projectsCount, attemptsCount] = await Promise.all([
    prisma.course.findMany({ orderBy: { orderIndex: "asc" }, select: { id: true, title: true } }),
    prisma.lesson.findMany({
      orderBy: { createdAt: "desc" },
      include: { module: { select: { course: { select: { title: true } } } } },
    }),
    prisma.resource.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.interviewQuestion.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.user.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        profile: { select: { streakDays: true } },
        _count: {
          select: {
            progress: true,
            assessmentAttempts: true,
          },
        },
      },
    }),
    prisma.project.count(),
    prisma.assessmentAttempt.count(),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 space-y-6">
      <div>
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-purple-400">Content Management System</span>
        <h1 className="mt-1.5 text-3xl font-extrabold text-white">DEVPATH Admin Dashboard</h1>
        <p className="mt-1 text-sm text-slate-400">
          Create, publish, unpublish, and delete lessons, resources, and interview questions directly in the database without modifying source code.
        </p>
      </div>

      <AdminCmsClient
        stats={{
          users: users.length,
          courses: courses.length,
          lessons: lessons.length,
          projects: projectsCount,
          resources: resources.length,
          interviews: interviews.length,
          attempts: attemptsCount,
        }}
        courses={courses}
        lessons={lessons.map((l) => ({
          id: l.id,
          slug: l.slug,
          title: l.title,
          difficulty: l.difficulty,
          published: l.published,
          courseTitle: l.module.course.title,
        }))}
        resources={resources.map((r) => ({
          id: r.id,
          title: r.title,
          resourceType: r.resourceType,
          category: r.category,
          published: r.published,
        }))}
        interviews={interviews.map((q) => ({
          id: q.id,
          category: q.category,
          difficulty: q.difficulty,
          question: q.question,
          published: q.published,
        }))}
        students={users.map((u) => ({
          id: u.id,
          name: u.name,
          email: u.email,
          role: u.role,
          completedCount: u._count.progress,
          attemptsCount: u._count.assessmentAttempts,
          streak: u.profile?.streakDays || 0,
        }))}
      />
    </div>
  );
}
