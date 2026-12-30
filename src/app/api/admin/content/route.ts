import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getCurrentUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/utils";

const createLessonSchema = z.object({
  entity: z.literal("lesson"),
  courseId: z.string().min(1),
  title: z.string().trim().min(3).max(160),
  summary: z.string().trim().min(10).max(500),
  difficulty: z.enum(["Beginner", "Intermediate", "Advanced"]).default("Beginner"),
  estimatedMinutes: z.number().int().min(5).max(300).default(35),
  beginnerExplanation: z.string().min(10),
  intermediateExplanation: z.string().min(10).optional(),
  advancedExplanation: z.string().min(10).optional(),
  published: z.boolean().default(true),
});

const togglePublishSchema = z.object({
  entity: z.enum(["lesson", "course", "project", "interview", "resource", "track"]),
  id: z.string().min(1),
  published: z.boolean(),
});

const createResourceSchema = z.object({
  entity: z.literal("resource"),
  title: z.string().trim().min(3).max(160),
  resourceType: z.string().min(2).max(60),
  category: z.string().min(2).max(60),
  summary: z.string().min(5).max(400),
  contentMarkdown: z.string().min(10),
  externalDocsUrl: z.string().max(300).optional(),
  externalDocsLabel: z.string().max(100).optional(),
});

const createInterviewSchema = z.object({
  entity: z.literal("interview"),
  category: z.string().min(2).max(60),
  difficulty: z.enum(["Beginner", "Intermediate", "Advanced"]),
  question: z.string().min(8).max(400),
  detailedAnswer: z.string().min(10),
  simpleExplanation: z.string().min(5),
});

async function assertAdmin() {
  const user = await getCurrentUser();
  if (!user) return { error: NextResponse.json({ error: "Unauthorized" }, { status: 401 }) };
  if (user.role !== "ADMIN") return { error: NextResponse.json({ error: "Admin access required" }, { status: 403 }) };
  return { user };
}

export async function POST(req: NextRequest) {
  const auth = await assertAdmin();
  if (auth.error) return auth.error;

  try {
    const body = await req.json();

    if (body?.entity === "lesson") {
      const parsed = createLessonSchema.safeParse(body);
      if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message || "Invalid lesson" }, { status: 400 });
      const mod = await prisma.module.findFirst({ where: { courseId: parsed.data.courseId }, orderBy: { orderIndex: "asc" } });
      if (!mod) return NextResponse.json({ error: "Course has no module" }, { status: 404 });

      const baseSlug = slugify(parsed.data.title);
      const uniqueSlug = `${baseSlug}-${Date.now().toString(36).slice(-4)}`;
      const count = await prisma.lesson.count({ where: { moduleId: mod.id } });

      const created = await prisma.lesson.create({
        data: {
          moduleId: mod.id,
          slug: uniqueSlug,
          title: parsed.data.title,
          summary: parsed.data.summary,
          difficulty: parsed.data.difficulty,
          estimatedMinutes: parsed.data.estimatedMinutes,
          orderIndex: count + 1,
          published: parsed.data.published,
          skillTagsJson: JSON.stringify([parsed.data.difficulty]),
          content: {
            create: {
              introduction: parsed.data.summary,
              whatIsConcept: parsed.data.beginnerExplanation,
              whyImportant: "Essential concept authored via DEVPATH Admin CMS.",
              whereUsed: "Used across modern software engineering projects.",
              beginnerExplanation: parsed.data.beginnerExplanation,
              intermediateExplanation: parsed.data.intermediateExplanation || parsed.data.beginnerExplanation,
              advancedExplanation: parsed.data.advancedExplanation || parsed.data.beginnerExplanation,
              lessonSummary: parsed.data.summary,
              objectivesJson: JSON.stringify([`Understand ${parsed.data.title}`]),
              completionChecklistJson: JSON.stringify(["Reviewed core explanation", "Practiced examples"]),
            },
          },
        },
      });
      return NextResponse.json({ item: created }, { status: 201 });
    }

    if (body?.entity === "resource") {
      const parsed = createResourceSchema.safeParse(body);
      if (!parsed.success) return NextResponse.json({ error: "Invalid resource" }, { status: 400 });
      const created = await prisma.resource.create({
        data: {
          slug: `${slugify(parsed.data.title)}-${Date.now().toString(36).slice(-4)}`,
          title: parsed.data.title,
          resourceType: parsed.data.resourceType,
          category: parsed.data.category,
          summary: parsed.data.summary,
          contentMarkdown: parsed.data.contentMarkdown,
          externalDocsUrl: parsed.data.externalDocsUrl ?? "",
          externalDocsLabel: parsed.data.externalDocsLabel ?? "",
          published: true,
        },
      });
      return NextResponse.json({ item: created }, { status: 201 });
    }

    if (body?.entity === "interview") {
      const parsed = createInterviewSchema.safeParse(body);
      if (!parsed.success) return NextResponse.json({ error: "Invalid interview question" }, { status: 400 });
      const created = await prisma.interviewQuestion.create({
        data: {
          slug: `${slugify(parsed.data.question).slice(0, 48)}-${Date.now().toString(36).slice(-4)}`,
          category: parsed.data.category,
          difficulty: parsed.data.difficulty,
          question: parsed.data.question,
          detailedAnswer: parsed.data.detailedAnswer,
          simpleExplanation: parsed.data.simpleExplanation,
          published: true,
        },
      });
      return NextResponse.json({ item: created }, { status: 201 });
    }

    return NextResponse.json({ error: "Unsupported entity" }, { status: 400 });
  } catch (err) {
    console.error("Admin create error:", err);
    return NextResponse.json({ error: "Failed to create content" }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  const auth = await assertAdmin();
  if (auth.error) return auth.error;

  const body = await req.json();
  const parsed = togglePublishSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "Invalid update" }, { status: 400 });

  const { entity, id, published } = parsed.data;
  if (entity === "lesson") await prisma.lesson.update({ where: { id }, data: { published } });
  else if (entity === "course") await prisma.course.update({ where: { id }, data: { published } });
  else if (entity === "project") await prisma.project.update({ where: { id }, data: { published } });
  else if (entity === "interview") await prisma.interviewQuestion.update({ where: { id }, data: { published } });
  else if (entity === "resource") await prisma.resource.update({ where: { id }, data: { published } });
  else if (entity === "track") await prisma.careerTrack.update({ where: { id }, data: { published } });

  return NextResponse.json({ ok: true });
}

export async function DELETE(req: NextRequest) {
  const auth = await assertAdmin();
  if (auth.error) return auth.error;

  const entity = req.nextUrl.searchParams.get("entity");
  const id = req.nextUrl.searchParams.get("id");
  if (!entity || !id) return NextResponse.json({ error: "Missing entity or id" }, { status: 400 });

  if (entity === "lesson") await prisma.lesson.delete({ where: { id } });
  else if (entity === "resource") await prisma.resource.delete({ where: { id } });
  else if (entity === "interview") await prisma.interviewQuestion.delete({ where: { id } });
  else return NextResponse.json({ error: "Unsupported delete entity" }, { status: 400 });

  return NextResponse.json({ ok: true });
}
