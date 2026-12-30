import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { safeJsonParse } from "@/lib/utils";
import { LessonPlayerClient } from "@/components/LessonPlayerClient";

export const dynamic = "force-dynamic";

export default async function LessonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [lesson, user, allLessons] = await Promise.all([
    prisma.lesson.findUnique({
      where: { slug },
      include: {
        content: true,
        module: {
          include: {
            course: { include: { stage: true } },
          },
        },
        quizzes: {
          where: { published: true },
          take: 1,
          include: { questions: { orderBy: { orderIndex: "asc" } } },
        },
        assignments: { take: 1 },
      },
    }),
    getCurrentUser(),
    prisma.lesson.findMany({
      where: { published: true },
      orderBy: [{ module: { course: { stage: { stageNumber: "asc" } } } }, { orderIndex: "asc" }],
      select: {
        id: true,
        slug: true,
        title: true,
        module: { select: { course: { select: { stage: { select: { stageNumber: true } } } } } },
      },
    }),
  ]);

  if (!lesson || !lesson.content) notFound();

  const [progressRows, currentProgress, currentNote, currentBookmark] = user
    ? await Promise.all([
        prisma.userProgress.findMany({
          where: { userId: user.id, status: "completed" },
          select: { lessonId: true },
        }),
        prisma.userProgress.findUnique({
          where: { userId_lessonId: { userId: user.id, lessonId: lesson.id } },
        }),
        prisma.note.findUnique({
          where: { userId_lessonId: { userId: user.id, lessonId: lesson.id } },
        }),
        prisma.bookmark.findUnique({
          where: { userId_lessonId: { userId: user.id, lessonId: lesson.id } },
        }),
      ])
    : [[], null, null, null];

  const completedSet = new Set(progressRows.map((p) => p.lessonId));
  const navLessons = allLessons.map((l) => ({
    slug: l.slug,
    title: l.title,
    stageNumber: l.module.course.stage.stageNumber,
    completed: completedSet.has(l.id),
  }));

  const currentIdx = allLessons.findIndex((l) => l.slug === lesson.slug);
  const nextRow = currentIdx >= 0 && currentIdx < allLessons.length - 1 ? allLessons[currentIdx + 1] : null;
  const quiz = lesson.quizzes[0] ?? null;
  const assignment = lesson.assignments[0] ?? null;

  return (
    <LessonPlayerClient
      lesson={{
        id: lesson.id,
        slug: lesson.slug,
        title: lesson.title,
        summary: lesson.summary,
        estimatedMinutes: lesson.estimatedMinutes,
        difficulty: lesson.difficulty,
        stageNumber: lesson.module.course.stage.stageNumber,
        stageTitle: lesson.module.course.stage.title,
        courseTitle: lesson.module.course.title,
        courseSlug: lesson.module.course.slug,
        references: safeJsonParse(lesson.referencesJson, []),
        content: {
          introduction: lesson.content.introduction,
          objectives: safeJsonParse(lesson.content.objectivesJson, []),
          whatIsConcept: lesson.content.whatIsConcept,
          whyImportant: lesson.content.whyImportant,
          whereUsed: lesson.content.whereUsed,
          beginnerExplanation: lesson.content.beginnerExplanation,
          intermediateExplanation: lesson.content.intermediateExplanation,
          advancedExplanation: lesson.content.advancedExplanation,
          terminology: safeJsonParse(lesson.content.terminologyJson, []),
          diagramSvgType: lesson.content.diagramSvgType,
          diagramTitle: lesson.content.diagramTitle,
          diagramCaption: lesson.content.diagramCaption,
          diagramNodes: safeJsonParse(lesson.content.diagramNodesJson, []),
          realWorldExamples: safeJsonParse(lesson.content.realWorldExamplesJson, []),
          syntaxBlock: lesson.content.syntaxBlock,
          syntaxLanguage: lesson.content.syntaxLanguage,
          codeExamples: safeJsonParse(lesson.content.codeExamplesJson, []),
          practicalDemo: lesson.content.practicalDemo,
          commonMistakes: safeJsonParse(lesson.content.commonMistakesJson, []),
          debuggingGuidance: safeJsonParse(lesson.content.debuggingGuidanceJson, []),
          bestPractices: safeJsonParse(lesson.content.bestPracticesJson, []),
          interviewQuestions: safeJsonParse(lesson.content.interviewQuestionsJson, []),
          lessonSummary: lesson.content.lessonSummary,
          practicePrompts: safeJsonParse(lesson.content.practicePromptsJson, []),
          completionChecklist: safeJsonParse(lesson.content.completionChecklistJson, []),
        },
        quiz: quiz
          ? {
              id: quiz.id,
              title: quiz.title,
              passScore: quiz.passScore,
              questions: quiz.questions.map((q) => ({
                id: q.id,
                prompt: q.prompt,
                options: safeJsonParse<string[]>(q.optionsJson, []),
                topicTag: q.topicTag,
              })),
            }
          : null,
        assignment: assignment
          ? {
              title: assignment.title,
              prompt: assignment.prompt,
              deliverables: safeJsonParse(assignment.deliverablesJson, []),
              rubric: safeJsonParse(assignment.rubricJson, []),
              estimatedMinutes: assignment.estimatedMinutes,
            }
          : null,
      }}
      navLessons={navLessons}
      nextLesson={nextRow ? { slug: nextRow.slug, title: nextRow.title } : null}
      initialStatus={currentProgress?.status || "in_progress"}
      initialLevel={currentProgress?.activeLevel || "beginner"}
      initialChecklist={safeJsonParse<string[]>(currentProgress?.checklistDoneJson, [])}
      initialNote={currentNote?.content || ""}
      initialBookmarked={Boolean(currentBookmark)}
      isLoggedIn={Boolean(user)}
    />
  );
}
