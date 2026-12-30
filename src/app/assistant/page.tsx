import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { AssistantClient } from "@/components/AssistantClient";

export const dynamic = "force-dynamic";

export default async function AssistantPage({
  searchParams,
}: {
  searchParams: Promise<{ lesson?: string }>;
}) {
  const sp = await searchParams;
  const [user, lessons] = await Promise.all([
    getCurrentUser(),
    prisma.lesson.findMany({
      where: { published: true },
      orderBy: [{ module: { course: { stage: { stageNumber: "asc" } } } }, { orderIndex: "asc" }],
      select: {
        slug: true,
        title: true,
        module: { select: { course: { select: { stage: { select: { stageNumber: true } } } } } },
      },
    }),
  ]);

  const [track, completedCount, conversations] = user
    ? await Promise.all([
        prisma.careerTrack.findUnique({ where: { slug: user.profile?.careerGoalSlug || "full-stack-developer" } }),
        prisma.userProgress.count({ where: { userId: user.id, status: "completed" } }),
        prisma.aiConversation.findMany({
          where: { userId: user.id },
          orderBy: { updatedAt: "desc" },
          take: 10,
          include: { messages: { orderBy: { createdAt: "asc" } } },
        }),
      ])
    : [null, 0, []];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 space-y-6">
      <div>
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-purple-400">Curriculum-Grounded Tutor</span>
        <h1 className="mt-1.5 text-3xl font-extrabold text-white">Personal AI Learning Assistant</h1>
        <p className="mt-1 text-sm text-slate-400">
          Hint-first tutoring powered by your actual DEVPATH lessons, active track, and revision history.
        </p>
      </div>

      <AssistantClient
        lessons={lessons.map((l) => ({
          slug: l.slug,
          title: l.title,
          stageNumber: l.module.course.stage.stageNumber,
        }))}
        initialLessonSlug={sp.lesson || ""}
        trackName={track?.name || "Full-Stack Developer"}
        completedCount={completedCount}
        isLoggedIn={Boolean(user)}
        conversations={conversations.map((c) => ({
          id: c.id,
          title: c.title,
          lessonSlug: c.lessonSlug,
          messages: c.messages.map((m) => ({ role: m.role, content: m.content, mode: m.mode })),
        }))}
      />
    </div>
  );
}
