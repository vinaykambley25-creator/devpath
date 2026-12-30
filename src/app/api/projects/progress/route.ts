import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser, logUserActivity } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const schema = z.object({
  projectId: z.string().min(1),
  completedMilestones: z.array(z.string()),
  repoUrl: z.string().max(300).optional(),
  liveUrl: z.string().max(300).optional(),
});

export async function POST(req: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Sign in to track project milestones" }, { status: 401 });

  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Invalid project progress payload" }, { status: 400 });

    const project = await prisma.project.findUnique({
      where: { id: parsed.data.projectId },
      include: { milestones: { select: { id: true } } },
    });
    if (!project) return NextResponse.json({ error: "Project not found" }, { status: 404 });

    const validIds = new Set(project.milestones.map((m) => m.id));
    const cleaned = parsed.data.completedMilestones.filter((id) => validIds.has(id));
    const status = cleaned.length >= project.milestones.length && project.milestones.length > 0 ? "completed" : "in_progress";

    const progress = await prisma.userProjectProgress.upsert({
      where: { userId_projectId: { userId: user.id, projectId: project.id } },
      update: {
        completedMilestonesJson: JSON.stringify(cleaned),
        status,
        ...(parsed.data.repoUrl !== undefined ? { repoUrl: parsed.data.repoUrl } : {}),
        ...(parsed.data.liveUrl !== undefined ? { liveUrl: parsed.data.liveUrl } : {}),
      },
      create: {
        userId: user.id,
        projectId: project.id,
        completedMilestonesJson: JSON.stringify(cleaned),
        status,
        repoUrl: parsed.data.repoUrl ?? "",
        liveUrl: parsed.data.liveUrl ?? "",
      },
    });

    await logUserActivity(user.id, "project_milestone", 25, { projectSlug: project.slug, done: cleaned.length });
    return NextResponse.json({ progress, status });
  } catch (err) {
    console.error("Project progress error:", err);
    return NextResponse.json({ error: "Failed to save project progress" }, { status: 500 });
  }
}
