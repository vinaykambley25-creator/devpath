import { PrismaClient } from "@prisma/client";
import crypto from "crypto";
import { CAREER_TRACKS, LEARNING_STAGES } from "./seed-data/tracks-and-stages";
import { CORE_LESSONS } from "./seed-data/lessons-core";
import { ENGINEERING_LESSONS } from "./seed-data/lessons-engineering";
import {
  CODE_EXERCISES,
  PROJECTS,
  INTERVIEW_QUESTIONS,
  RESOURCES,
  GLOSSARY_TERMS,
} from "./seed-data/labs-and-career";

const prisma = new PrismaClient();

function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

async function main() {
  console.log("Seeding DEVPATH database...");

  // 1. Career Tracks
  for (const track of CAREER_TRACKS) {
    await prisma.careerTrack.upsert({
      where: { slug: track.slug },
      update: {
        name: track.name,
        shortName: track.shortName,
        tagline: track.tagline,
        overview: track.overview,
        accentColor: track.accentColor,
        iconName: track.iconName,
        estimatedWeeks: track.estimatedWeeks,
        orderIndex: track.orderIndex,
        responsibilitiesJson: JSON.stringify(track.responsibilities),
        requiredSkillsJson: JSON.stringify(track.requiredSkills),
        prerequisitesJson: JSON.stringify(track.prerequisites),
        stageSlugsJson: JSON.stringify(track.stageSlugs),
        requiredTechJson: JSON.stringify(track.requiredTech),
        optionalTechJson: JSON.stringify(track.optionalTech),
        projectSlugsJson: JSON.stringify(track.projectSlugs),
        interviewCatsJson: JSON.stringify(track.interviewCats),
        readinessCriteriaJson: JSON.stringify(track.readinessCriteria),
        published: true,
      },
      create: {
        slug: track.slug,
        name: track.name,
        shortName: track.shortName,
        tagline: track.tagline,
        overview: track.overview,
        accentColor: track.accentColor,
        iconName: track.iconName,
        estimatedWeeks: track.estimatedWeeks,
        orderIndex: track.orderIndex,
        responsibilitiesJson: JSON.stringify(track.responsibilities),
        requiredSkillsJson: JSON.stringify(track.requiredSkills),
        prerequisitesJson: JSON.stringify(track.prerequisites),
        stageSlugsJson: JSON.stringify(track.stageSlugs),
        requiredTechJson: JSON.stringify(track.requiredTech),
        optionalTechJson: JSON.stringify(track.optionalTech),
        projectSlugsJson: JSON.stringify(track.projectSlugs),
        interviewCatsJson: JSON.stringify(track.interviewCats),
        readinessCriteriaJson: JSON.stringify(track.readinessCriteria),
        published: true,
      },
    });
  }
  console.log(`Seeded ${CAREER_TRACKS.length} career tracks`);

  // 2. Learning Stages
  const stageMap = new Map<string, string>();
  for (const st of LEARNING_STAGES) {
    const saved = await prisma.learningStage.upsert({
      where: { slug: st.slug },
      update: st,
      create: st,
    });
    stageMap.set(st.slug, saved.id);
  }
  console.log(`Seeded ${LEARNING_STAGES.length} learning stages`);

  // 3. Courses, Modules, Lessons, 24-section Content, Quizzes & Assignments
  const allLessons = [...CORE_LESSONS, ...ENGINEERING_LESSONS];
  const lessonMap = new Map<string, string>();
  let courseOrder = 1;

  for (const l of allLessons) {
    const stageId = stageMap.get(l.stageSlug);
    if (!stageId) throw new Error(`Missing stage: ${l.stageSlug}`);

    const course = await prisma.course.upsert({
      where: { slug: l.courseSlug },
      update: {
        stageId,
        title: l.courseTitle,
        subtitle: l.courseSubtitle,
        description: l.courseDescription,
        level: l.courseLevel,
        languageTag: l.languageTag ?? null,
        pathGroup: l.pathGroup ?? null,
        iconName: l.courseIcon,
        published: true,
      },
      create: {
        slug: l.courseSlug,
        stageId,
        title: l.courseTitle,
        subtitle: l.courseSubtitle,
        description: l.courseDescription,
        level: l.courseLevel,
        languageTag: l.languageTag ?? null,
        pathGroup: l.pathGroup ?? null,
        iconName: l.courseIcon,
        orderIndex: courseOrder++,
        published: true,
      },
    });

    const mod = await prisma.module.upsert({
      where: { courseId_slug: { courseId: course.id, slug: l.moduleSlug } },
      update: {
        title: l.moduleTitle,
        description: l.moduleDescription,
        published: true,
      },
      create: {
        courseId: course.id,
        slug: l.moduleSlug,
        title: l.moduleTitle,
        description: l.moduleDescription,
        orderIndex: 1,
        published: true,
      },
    });

    const existingLessonsInMod = await prisma.lesson.count({ where: { moduleId: mod.id } });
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
        referencesJson: JSON.stringify(l.references),
        published: true,
      },
      create: {
        slug: l.slug,
        moduleId: mod.id,
        title: l.title,
        summary: l.summary,
        estimatedMinutes: l.estimatedMinutes,
        difficulty: l.difficulty,
        orderIndex: existingLessonsInMod + 1,
        prerequisitesJson: JSON.stringify(l.prerequisites),
        skillTagsJson: JSON.stringify(l.skillTags),
        referencesJson: JSON.stringify(l.references),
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
      const existingAssignment = await prisma.assignment.findFirst({ where: { lessonId: lesson.id } });
      if (!existingAssignment) {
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
  }
  console.log(`Seeded ${allLessons.length} comprehensive 24-section lessons`);

  // 4. Coding Lab Exercises
  for (let i = 0; i < CODE_EXERCISES.length; i++) {
    const ex = CODE_EXERCISES[i];
    await prisma.codeExercise.upsert({
      where: { slug: ex.slug },
      update: {
        lessonId: ex.lessonSlug ? lessonMap.get(ex.lessonSlug) ?? null : null,
        title: ex.title,
        description: ex.description,
        language: ex.language,
        difficulty: ex.difficulty,
        category: ex.category,
        starterCode: ex.starterCode,
        solutionCode: ex.solutionCode,
        hintsJson: JSON.stringify(ex.hints),
        testCasesJson: JSON.stringify(ex.testCases),
        explanation: ex.explanation,
        orderIndex: i + 1,
        published: true,
      },
      create: {
        slug: ex.slug,
        lessonId: ex.lessonSlug ? lessonMap.get(ex.lessonSlug) ?? null : null,
        title: ex.title,
        description: ex.description,
        language: ex.language,
        difficulty: ex.difficulty,
        category: ex.category,
        starterCode: ex.starterCode,
        solutionCode: ex.solutionCode,
        hintsJson: JSON.stringify(ex.hints),
        testCasesJson: JSON.stringify(ex.testCases),
        explanation: ex.explanation,
        orderIndex: i + 1,
        published: true,
      },
    });
  }
  console.log(`Seeded ${CODE_EXERCISES.length} coding exercises`);

  // 5. Projects + Milestones
  for (let i = 0; i < PROJECTS.length; i++) {
    const p = PROJECTS[i];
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
        techStackJson: JSON.stringify(p.techStack),
        techRationale: p.techRationale,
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
        orderIndex: i + 1,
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
        techStackJson: JSON.stringify(p.techStack),
        techRationale: p.techRationale,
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
        orderIndex: i + 1,
        published: true,
      },
    });
    const existingMs = await prisma.projectMilestone.count({ where: { projectId: saved.id } });
    if (existingMs === 0) {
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
  console.log(`Seeded ${PROJECTS.length} guided projects`);

  // 6. Interview Questions
  for (const iq of INTERVIEW_QUESTIONS) {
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
  console.log(`Seeded ${INTERVIEW_QUESTIONS.length} interview questions`);

  // 7. Resources & Glossary
  for (const r of RESOURCES) {
    await prisma.resource.upsert({
      where: { slug: r.slug },
      update: { ...r, published: true },
      create: { ...r, published: true },
    });
  }
  for (const g of GLOSSARY_TERMS) {
    await prisma.glossaryTerm.upsert({
      where: { term: g.term },
      update: g,
      create: g,
    });
  }
  console.log(`Seeded ${RESOURCES.length} resources and ${GLOSSARY_TERMS.length} glossary terms`);

  // 8. Remove legacy dummy accounts and configure primary admin account via environment or secure defaults
  await prisma.user.deleteMany({
    where: { email: { in: ["admin@devpath.local", "student@devpath.local"] } },
  });

  const adminUsername = (process.env.ADMIN_USERNAME || "devpath2026").trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || "";
  if (adminPassword) {
    await prisma.user.upsert({
      where: { email: adminUsername },
      update: {
        role: "ADMIN",
        passwordHash: hashPassword(adminPassword),
      },
      create: {
        email: adminUsername,
        name: "DEVPATH Admin",
        passwordHash: hashPassword(adminPassword),
        role: "ADMIN",
        profile: {
          create: {
            knowledgeLevel: "advanced",
            isCompleteBeginner: false,
            knownLanguagesJson: JSON.stringify(["TypeScript", "Python", "Java", "SQL"]),
            careerGoalSlug: "software-engineer",
            dailyStudyHours: 2,
            jobObjective: "upskill",
            onboardingCompleted: true,
            currentStageOrder: 1,
          },
        },
      },
    });
    console.log(`Configured ADMIN account for username: ${adminUsername}`);
  } else {
    console.log("Skipped admin seed (set ADMIN_USERNAME and ADMIN_PASSWORD in .env to seed admin account).");
  }

  console.log("DEVPATH database seeded successfully!");
}

main()
  .catch((err) => {
    console.error("Seed error:", err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
