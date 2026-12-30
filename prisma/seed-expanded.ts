import { PrismaClient } from "@prisma/client";
import { LESSONS_BATCH_1 } from "./seed-data/expanded/lessons-s01-s05";
import { LESSONS_BATCH_2 } from "./seed-data/expanded/lessons-s06-s07";
import { LESSONS_BATCH_3 } from "./seed-data/expanded/lessons-s08-s12";
import { LESSONS_BATCH_4 } from "./seed-data/expanded/lessons-s13-s14";
import { LESSONS_BATCH_5 } from "./seed-data/expanded/lessons-s15-s17";
import { EXPANDED_LABS } from "./seed-data/expanded/labs-30";
import { EXPANDED_PROJECTS } from "./seed-data/expanded/projects-12";
import { EXPANDED_INTERVIEWS } from "./seed-data/expanded/interviews-60";
import { EXPANDED_GLOSSARY, EXPANDED_CHEAT_SHEETS } from "./seed-data/expanded/glossary-and-sheets";

const prisma = new PrismaClient();

async function main() {
  console.log("Integrating expanded DEVPATH content (preserving all existing records & Stage 03)...");

  // Load existing stages into map
  const stages = await prisma.learningStage.findMany();
  const stageMap = new Map(stages.map((s) => [s.slug, s.id]));

  // 1. Expanded Lessons (69 standalone lessons across S01-02 & S04-17; Stage 03 preserved untouched)
  const allExpandedLessons = [
    ...LESSONS_BATCH_1,
    ...LESSONS_BATCH_2,
    ...LESSONS_BATCH_3,
    ...LESSONS_BATCH_4,
    ...LESSONS_BATCH_5,
  ];
  const lessonMap = new Map<string, string>();
  let lessonUpserts = 0;

  for (const l of allExpandedLessons) {
    const stageId = stageMap.get(l.stageSlug);
    if (!stageId) throw new Error(`Missing stage for slug: ${l.stageSlug}`);

    // Preserve existing course if slug exists
    let course = await prisma.course.findUnique({ where: { slug: l.courseSlug } });
    if (!course) {
      course = await prisma.course.create({
        data: {
          slug: l.courseSlug,
          stageId,
          title: l.courseTitle,
          subtitle: l.courseSubtitle,
          description: l.courseDescription,
          level: l.courseLevel,
          languageTag: l.languageTag ?? null,
          pathGroup: l.pathGroup ?? null,
          iconName: l.courseIcon,
          orderIndex: 10,
          published: true,
        },
      });
    }

    let mod = await prisma.module.findUnique({
      where: { courseId_slug: { courseId: course.id, slug: l.moduleSlug } },
    });
    if (!mod) {
      mod = await prisma.module.create({
        data: {
          courseId: course.id,
          slug: l.moduleSlug,
          title: l.moduleTitle,
          description: l.moduleDescription,
          orderIndex: 2,
          published: true,
        },
      });
    }

    const existingCount = await prisma.lesson.count({ where: { moduleId: mod.id } });
    const lesson = await prisma.lesson.upsert({
      where: { slug: l.slug },
      update: {
        moduleId: mod.id,
        title: l.title,
        summary: l.summary,
        estimatedMinutes: l.estimatedMinutes,
        difficulty: l.difficulty,
        prerequisitesJson: JSON.stringify(l.prerequisites),
        skillTagsJson: JSON.stringify(l.skillTags),
        referencesJson: JSON.stringify(l.officialReferences),
        published: true,
      },
      create: {
        slug: l.slug,
        moduleId: mod.id,
        title: l.title,
        summary: l.summary,
        estimatedMinutes: l.estimatedMinutes,
        difficulty: l.difficulty,
        orderIndex: existingCount + 1,
        prerequisitesJson: JSON.stringify(l.prerequisites),
        skillTagsJson: JSON.stringify(l.skillTags),
        referencesJson: JSON.stringify(l.officialReferences),
        published: true,
      },
    });
    lessonMap.set(l.slug, lesson.id);

    await prisma.lessonContent.upsert({
      where: { lessonId: lesson.id },
      update: {
        introduction: l.content.introduction,
        objectivesJson: JSON.stringify(l.content.objectives),
        whatIsConcept: l.content.whatIsConcept,
        whyImportant: l.content.whyImportant,
        whereUsed: l.content.whereUsed,
        beginnerExplanation: l.content.beginnerExplanation,
        intermediateExplanation: l.content.intermediateExplanation,
        advancedExplanation: l.content.advancedExplanation,
        terminologyJson: JSON.stringify(l.content.terminology),
        diagramSvgType: l.content.diagramSvgType,
        diagramTitle: l.content.diagramTitle,
        diagramCaption: l.content.diagramCaption,
        diagramNodesJson: JSON.stringify(l.content.diagramNodes),
        realWorldExamplesJson: JSON.stringify(l.content.realWorldExamples),
        syntaxBlock: l.content.syntaxBlock,
        syntaxLanguage: l.content.syntaxLanguage,
        codeExamplesJson: JSON.stringify(l.content.codeExamples),
        practicalDemo: l.content.practicalDemo,
        commonMistakesJson: JSON.stringify(l.content.commonMistakes),
        debuggingGuidanceJson: JSON.stringify(l.content.debuggingGuidance),
        bestPracticesJson: JSON.stringify(l.content.bestPractices),
        interviewQuestionsJson: JSON.stringify(l.content.interviewQuestions),
        lessonSummary: l.content.lessonSummary,
        practicePromptsJson: JSON.stringify(l.content.practicePrompts),
        completionChecklistJson: JSON.stringify(l.content.completionChecklist),
      },
      create: {
        lessonId: lesson.id,
        introduction: l.content.introduction,
        objectivesJson: JSON.stringify(l.content.objectives),
        whatIsConcept: l.content.whatIsConcept,
        whyImportant: l.content.whyImportant,
        whereUsed: l.content.whereUsed,
        beginnerExplanation: l.content.beginnerExplanation,
        intermediateExplanation: l.content.intermediateExplanation,
        advancedExplanation: l.content.advancedExplanation,
        terminologyJson: JSON.stringify(l.content.terminology),
        diagramSvgType: l.content.diagramSvgType,
        diagramTitle: l.content.diagramTitle,
        diagramCaption: l.content.diagramCaption,
        diagramNodesJson: JSON.stringify(l.content.diagramNodes),
        realWorldExamplesJson: JSON.stringify(l.content.realWorldExamples),
        syntaxBlock: l.content.syntaxBlock,
        syntaxLanguage: l.content.syntaxLanguage,
        codeExamplesJson: JSON.stringify(l.content.codeExamples),
        practicalDemo: l.content.practicalDemo,
        commonMistakesJson: JSON.stringify(l.content.commonMistakes),
        debuggingGuidanceJson: JSON.stringify(l.content.debuggingGuidance),
        bestPracticesJson: JSON.stringify(l.content.bestPractices),
        interviewQuestionsJson: JSON.stringify(l.content.interviewQuestions),
        lessonSummary: l.content.lessonSummary,
        practicePromptsJson: JSON.stringify(l.content.practicePrompts),
        completionChecklistJson: JSON.stringify(l.content.completionChecklist),
      },
    });

    if (l.quiz) {
      const quiz = await prisma.quiz.upsert({
        where: { slug: l.quiz.slug },
        update: {
          lessonId: lesson.id,
          title: l.quiz.title,
          category: l.quiz.category,
          published: true,
        },
        create: {
          slug: l.quiz.slug,
          lessonId: lesson.id,
          title: l.quiz.title,
          category: l.quiz.category,
          timeMinutes: 10,
          passScore: 70,
          published: true,
        },
      });
      await prisma.quizQuestion.deleteMany({ where: { quizId: quiz.id } });
      for (let i = 0; i < l.quiz.questions.length; i++) {
        const q = l.quiz.questions[i];
        await prisma.quizQuestion.create({
          data: {
            quizId: quiz.id,
            prompt: q.prompt,
            optionsJson: JSON.stringify(q.options),
            correctIdx: q.correctIdx,
            explanation: q.explanation,
            topicTag: q.topicTag,
            orderIndex: i + 1,
          },
        });
      }
    }

    if (l.assignment) {
      const existingA = await prisma.assignment.findFirst({ where: { lessonId: lesson.id } });
      if (!existingA) {
        await prisma.assignment.create({
          data: {
            lessonId: lesson.id,
            title: l.assignment.title,
            prompt: l.assignment.prompt,
            deliverablesJson: JSON.stringify(l.assignment.deliverables),
            rubricJson: JSON.stringify(l.assignment.rubric),
            estimatedMinutes: l.assignment.estimatedMinutes,
          },
        });
      }
    }
    lessonUpserts++;
  }
  console.log(`Upserted ${lessonUpserts} expanded standalone lessons`);

  // 2. 30 Expanded Coding Labs
  for (let i = 0; i < EXPANDED_LABS.length; i++) {
    const lab = EXPANDED_LABS[i];
    const mappedTests = lab.testCases.map((tc) => ({
      name: tc.name,
      input: tc.input,
      expected: tc.expectedOutput,
      ...(tc.type ? { type: tc.type } : {}),
    }));
    const fullDesc = lab.sqlSetup
      ? `${lab.description}\n\nPostgreSQL Table Setup:\n\`\`\`sql\n${lab.sqlSetup}\n\`\`\``
      : lab.description;

    await prisma.codeExercise.upsert({
      where: { slug: lab.slug },
      update: {
        title: lab.title,
        description: fullDesc,
        language: lab.language,
        difficulty: lab.difficulty,
        category: lab.category,
        starterCode: lab.starterCode,
        solutionCode: lab.solutionCode,
        hintsJson: JSON.stringify(lab.hints),
        testCasesJson: JSON.stringify(mappedTests),
        explanation: lab.explanation,
        orderIndex: 20 + i,
        published: true,
      },
      create: {
        slug: lab.slug,
        title: lab.title,
        description: fullDesc,
        language: lab.language,
        difficulty: lab.difficulty,
        category: lab.category,
        starterCode: lab.starterCode,
        solutionCode: lab.solutionCode,
        hintsJson: JSON.stringify(lab.hints),
        testCasesJson: JSON.stringify(mappedTests),
        explanation: lab.explanation,
        orderIndex: 20 + i,
        published: true,
      },
    });
  }
  console.log(`Upserted ${EXPANDED_LABS.length} expanded coding labs`);

  // 3. 12 Expanded Project Blueprints
  for (let i = 0; i < EXPANDED_PROJECTS.length; i++) {
    const p = EXPANDED_PROJECTS[i];
    const stackNames = p.techStack.map((t) => t.technology);
    const stackReasons = p.techStack.map((t) => `${t.technology}: ${t.reason}`).join(" • ");
    const saved = await prisma.project.upsert({
      where: { slug: p.slug },
      update: {
        title: p.title,
        level: p.level,
        category: p.category,
        estimatedHours: p.estimatedHours,
        problemStatement: p.problemStatement,
        objective: p.objective,
        featuresJson: JSON.stringify(p.features),
        techStackJson: JSON.stringify(stackNames),
        techRationale: stackReasons,
        prerequisitesJson: JSON.stringify(p.prerequisites),
        installStepsJson: JSON.stringify(p.installSteps),
        folderStructure: p.folderStructure,
        architectureNodesJson: JSON.stringify(p.architectureNodes),
        databaseSchema: p.databaseSchema,
        apiDesignJson: JSON.stringify(p.apiDesign),
        frontendGuide: p.frontendGuide,
        backendGuide: p.backendGuide,
        authGuide: p.authGuide,
        validationGuide: p.validationGuide,
        testingGuide: p.testingGuide,
        deploymentGuide: p.deploymentGuide,
        githubGuide: p.githubGuide,
        evaluationChecklistJson: JSON.stringify(p.evaluationChecklist),
        orderIndex: 10 + i,
        published: true,
      },
      create: {
        slug: p.slug,
        title: p.title,
        level: p.level,
        category: p.category,
        estimatedHours: p.estimatedHours,
        problemStatement: p.problemStatement,
        objective: p.objective,
        featuresJson: JSON.stringify(p.features),
        techStackJson: JSON.stringify(stackNames),
        techRationale: stackReasons,
        prerequisitesJson: JSON.stringify(p.prerequisites),
        installStepsJson: JSON.stringify(p.installSteps),
        folderStructure: p.folderStructure,
        architectureNodesJson: JSON.stringify(p.architectureNodes),
        databaseSchema: p.databaseSchema,
        apiDesignJson: JSON.stringify(p.apiDesign),
        frontendGuide: p.frontendGuide,
        backendGuide: p.backendGuide,
        authGuide: p.authGuide,
        validationGuide: p.validationGuide,
        testingGuide: p.testingGuide,
        deploymentGuide: p.deploymentGuide,
        githubGuide: p.githubGuide,
        evaluationChecklistJson: JSON.stringify(p.evaluationChecklist),
        orderIndex: 10 + i,
        published: true,
      },
    });

    const msCount = await prisma.projectMilestone.count({ where: { projectId: saved.id } });
    if (msCount === 0) {
      for (let m = 0; m < p.milestones.length; m++) {
        await prisma.projectMilestone.create({
          data: {
            projectId: saved.id,
            orderIndex: m + 1,
            title: p.milestones[m].title,
            whyItMatters: p.milestones[m].whyItMatters,
            tasksJson: JSON.stringify(p.milestones[m].tasks),
          },
        });
      }
    }
  }
  console.log(`Upserted ${EXPANDED_PROJECTS.length} expanded project blueprints`);

  // 4. 60 Interview Q&As
  for (const iq of EXPANDED_INTERVIEWS) {
    await prisma.interviewQuestion.upsert({
      where: { slug: iq.slug },
      update: {
        category: iq.category,
        difficulty: iq.difficulty,
        question: iq.question,
        detailedAnswer: iq.detailedAnswer,
        simpleExplanation: iq.simpleExplanation,
        practicalExample: iq.practicalExample,
        codeExample: iq.codeExample,
        codeLanguage: iq.codeLanguage,
        followUpsJson: JSON.stringify(iq.followUps),
        published: true,
      },
      create: {
        slug: iq.slug,
        category: iq.category,
        difficulty: iq.difficulty,
        question: iq.question,
        detailedAnswer: iq.detailedAnswer,
        simpleExplanation: iq.simpleExplanation,
        practicalExample: iq.practicalExample,
        codeExample: iq.codeExample,
        codeLanguage: iq.codeLanguage,
        followUpsJson: JSON.stringify(iq.followUps),
        published: true,
      },
    });
  }
  console.log(`Upserted ${EXPANDED_INTERVIEWS.length} expanded interview Q&As`);

  // 5. 35 Glossary Terms (packed cleanly with misunderstanding + related + official ref inside deepDef/example without schema break!)
  for (const g of EXPANDED_GLOSSARY) {
    const enrichedDeep = `${g.deepDef}\n\nCommon Misunderstanding: ${g.commonMisunderstanding}\nRelated Terms: ${g.relatedTerms.join(", ")}\nOfficial Reference: ${g.officialLabel} (${g.officialUrl})`;
    await prisma.glossaryTerm.upsert({
      where: { term: g.term },
      update: {
        category: g.category,
        shortDef: g.shortDef,
        deepDef: enrichedDeep,
        example: g.example,
      },
      create: {
        term: g.term,
        category: g.category,
        shortDef: g.shortDef,
        deepDef: enrichedDeep,
        example: g.example,
      },
    });
  }
  console.log(`Upserted ${EXPANDED_GLOSSARY.length} glossary terms`);

  // 6. 6 Practical Cheat Sheets
  for (const cs of EXPANDED_CHEAT_SHEETS) {
    await prisma.resource.upsert({
      where: { slug: cs.slug },
      update: {
        title: cs.title,
        resourceType: "Cheat Sheet",
        category: cs.category,
        summary: cs.summary,
        contentMarkdown: cs.contentMarkdown,
        externalDocsUrl: cs.externalDocsUrl,
        externalDocsLabel: cs.externalDocsLabel,
        published: true,
      },
      create: {
        slug: cs.slug,
        title: cs.title,
        resourceType: "Cheat Sheet",
        category: cs.category,
        summary: cs.summary,
        contentMarkdown: cs.contentMarkdown,
        externalDocsUrl: cs.externalDocsUrl,
        externalDocsLabel: cs.externalDocsLabel,
        published: true,
      },
    });
  }
  console.log(`Upserted ${EXPANDED_CHEAT_SHEETS.length} cheat sheets`);

  // Totals report
  const [totalStages, totalLessons, totalLabs, totalProjects, totalInterviews, totalResources, totalGlossary] =
    await Promise.all([
      prisma.learningStage.count(),
      prisma.lesson.count(),
      prisma.codeExercise.count(),
      prisma.project.count(),
      prisma.interviewQuestion.count(),
      prisma.resource.count(),
      prisma.glossaryTerm.count(),
    ]);
  console.log("\n=== DATABASE TOTALS AFTER INTEGRATION ===");
  console.log({ totalStages, totalLessons, totalLabs, totalProjects, totalInterviews, totalResources, totalGlossary });
}

main()
  .catch((err) => {
    console.error("Expanded seed error:", err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
