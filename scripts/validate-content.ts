import vm from "vm";
import { LESSONS_BATCH_1 } from "../prisma/seed-data/expanded/lessons-s01-s05";
import { LESSONS_BATCH_2 } from "../prisma/seed-data/expanded/lessons-s06-s07";
import { LESSONS_BATCH_3 } from "../prisma/seed-data/expanded/lessons-s08-s12";
import { LESSONS_BATCH_4 } from "../prisma/seed-data/expanded/lessons-s13-s14";
import { LESSONS_BATCH_5 } from "../prisma/seed-data/expanded/lessons-s15-s17";
import { EXPANDED_LABS } from "../prisma/seed-data/expanded/labs-30";
import { EXPANDED_PROJECTS } from "../prisma/seed-data/expanded/projects-12";
import { EXPANDED_INTERVIEWS } from "../prisma/seed-data/expanded/interviews-60";
import { EXPANDED_GLOSSARY, EXPANDED_CHEAT_SHEETS } from "../prisma/seed-data/expanded/glossary-and-sheets";

const errors: string[] = [];
const warnings: string[] = [];

function check(cond: boolean, msg: string) {
  if (!cond) errors.push(msg);
}

const VALID_DIFF = new Set(["Beginner", "Intermediate", "Advanced"]);
const allLessons = [
  ...LESSONS_BATCH_1,
  ...LESSONS_BATCH_2,
  ...LESSONS_BATCH_3,
  ...LESSONS_BATCH_4,
  ...LESSONS_BATCH_5,
];

console.log(`Validating ${allLessons.length} expanded lessons...`);
const lessonSlugs = new Set<string>();
for (const l of allLessons) {
  check(!lessonSlugs.has(l.slug), `Duplicate lesson slug: ${l.slug}`);
  lessonSlugs.add(l.slug);
  check(Boolean(l.title && l.stageSlug && l.summary), `Lesson missing core metadata: ${l.slug}`);
  check(VALID_DIFF.has(l.difficulty), `Invalid difficulty on ${l.slug}: ${l.difficulty}`);
  check(l.content.objectives.length >= 3 && l.content.objectives.length <= 5, `${l.slug}: objectives count ${l.content.objectives.length}`);
  check(l.content.terminology.length >= 3 && l.content.terminology.length <= 5, `${l.slug}: terminology count ${l.content.terminology.length}`);
  check(l.content.diagramNodes.length >= 3 && l.content.diagramNodes.length <= 4, `${l.slug}: diagramNodes count ${l.content.diagramNodes.length}`);
  check(l.content.realWorldExamples.length === 2, `${l.slug}: realWorldExamples must be 2`);
  check(l.content.commonMistakes.length === 2, `${l.slug}: commonMistakes must be 2`);
  check(l.content.debuggingGuidance.length === 2, `${l.slug}: debuggingGuidance must be 2`);
  check(l.content.bestPractices.length === 2, `${l.slug}: bestPractices must be 2`);
  check(l.content.interviewQuestions.length === 2, `${l.slug}: interviewQuestions must be 2`);
  check(l.content.practicePrompts.length === 2, `${l.slug}: practicePrompts must be 2`);
  check(l.content.completionChecklist.length === 3, `${l.slug}: completionChecklist must be 3`);
  check(Boolean(l.content.beginnerExplanation && l.content.intermediateExplanation && l.content.advancedExplanation), `${l.slug}: missing 3-level explanations`);
  check(l.content.beginnerExplanation !== l.content.intermediateExplanation, `${l.slug}: beginner === intermediate`);
  check(Boolean(l.quiz && l.quiz.questions.length === 3), `${l.slug}: quiz must have 3 MCQs`);
  if (l.quiz) {
    for (const q of l.quiz.questions) {
      check(q.options.length === 4, `${l.slug}: quiz options must be 4`);
      check(q.correctIdx >= 0 && q.correctIdx < q.options.length, `${l.slug}: invalid correctIdx`);
    }
  }
  check(Boolean(l.assignment?.title && l.assignment?.deliverables.length && l.assignment?.rubric.length), `${l.slug}: missing assignment`);
  check(l.officialReferences.length >= 2, `${l.slug}: needs >=2 official references`);
  for (const r of l.officialReferences) {
    check(/^https:\/\/.+/.test(r.url), `${l.slug}: invalid URL ${r.url}`);
  }
}

console.log(`Validating & executing ${EXPANDED_LABS.length} coding labs...`);
check(EXPANDED_LABS.length === 30, `Expected 30 labs, got ${EXPANDED_LABS.length}`);
const labSlugs = new Set<string>();
let jsRunPass = 0;
let jsRunTotal = 0;
const countsByBucket = { js: 0, dsa: 0, sql: 0, python: 0 };

for (const lab of EXPANDED_LABS) {
  check(!labSlugs.has(lab.slug), `Duplicate lab slug: ${lab.slug}`);
  labSlugs.add(lab.slug);
  check(lab.testCases.length === 3, `Lab ${lab.slug}: expected 3 testCases, got ${lab.testCases.length}`);
  check(lab.hints.length >= 2, `Lab ${lab.slug}: expected >=2 hints`);
  if (lab.language === "javascript" && lab.category === "DSA") countsByBucket.dsa++;
  else if (lab.language === "javascript") countsByBucket.js++;
  else if (lab.language === "sql") countsByBucket.sql++;
  else if (lab.language === "python") countsByBucket.python++;

  if (lab.language === "javascript") {
    for (const tc of lab.testCases) {
      jsRunTotal++;
      try {
        const ctx = vm.createContext({ Math, JSON, Array, Object, String, Number, Map, Set, Promise, Error, RegExp, console: { log: () => {} } });
        const script = new vm.Script(`${lab.solutionCode}\n;(${tc.input})`);
        const out = script.runInContext(ctx, { timeout: 1000 });
        const actual = typeof out === "object" ? JSON.stringify(out) : String(out);
        if (actual === tc.expectedOutput) {
          jsRunPass++;
        } else {
          errors.push(`LAB FAIL [${lab.slug}] "${tc.name}": expected=${tc.expectedOutput} actual=${actual}`);
        }
      } catch (e) {
        errors.push(`LAB THROW [${lab.slug}] "${tc.name}": ${(e as Error).message}`);
      }
    }
  } else {
    warnings.push(`Skipped live runtime exec for ${lab.language.toUpperCase()} lab "${lab.slug}" (no local ${lab.language} runtime). Verified structurally.`);
  }
}
check(countsByBucket.js === 12, `Expected 12 JS labs, got ${countsByBucket.js}`);
check(countsByBucket.dsa === 8, `Expected 8 DSA labs, got ${countsByBucket.dsa}`);
check(countsByBucket.sql === 5, `Expected 5 SQL labs, got ${countsByBucket.sql}`);
check(countsByBucket.python === 5, `Expected 5 Python labs, got ${countsByBucket.python}`);

console.log(`Validating ${EXPANDED_PROJECTS.length} project blueprints...`);
check(EXPANDED_PROJECTS.length === 12, `Expected 12 projects, got ${EXPANDED_PROJECTS.length}`);
const projLevels = { Beginner: 0, Intermediate: 0, Advanced: 0 };
for (const p of EXPANDED_PROJECTS) {
  projLevels[p.level]++;
  check(p.milestones.length >= 3 && p.milestones.length <= 4, `Project ${p.slug}: expected 3-4 milestones`);
  check(p.features.length >= 5, `Project ${p.slug}: expected >=5 features`);
  check(p.techStack.length >= 2, `Project ${p.slug}: expected techStack with reasons`);
  check(Boolean(p.databaseSchema && p.folderStructure && p.frontendGuide && p.backendGuide && p.authGuide && p.validationGuide && p.testingGuide && p.deploymentGuide && p.githubGuide), `Project ${p.slug}: missing guide section`);
}
check(projLevels.Beginner === 4 && projLevels.Intermediate === 4 && projLevels.Advanced === 4, `Project levels invalid: ${JSON.stringify(projLevels)}`);

console.log(`Validating ${EXPANDED_INTERVIEWS.length} interview Q&As...`);
check(EXPANDED_INTERVIEWS.length === 60, `Expected 60 interview Qs, got ${EXPANDED_INTERVIEWS.length}`);
const expectedCats: Record<string, number> = {
  "Programming Fundamentals": 3,
  HTML: 3,
  CSS: 2,
  JavaScript: 5,
  React: 4,
  "Node.js": 3,
  Java: 3,
  Python: 3,
  SQL: 4,
  Databases: 3,
  "REST APIs": 3,
  Git: 2,
  Testing: 3,
  DSA: 5,
  "System Design": 4,
  "Software Engineering": 4,
  "HR Interview": 6,
};
const catCounts: Record<string, number> = {};
const seenQ = new Set<string>();
for (const q of EXPANDED_INTERVIEWS) {
  const norm = q.question.toLowerCase().trim();
  check(!seenQ.has(norm), `Duplicate interview question: ${q.question}`);
  seenQ.add(norm);
  catCounts[q.category] = (catCounts[q.category] || 0) + 1;
  check(q.followUps.length === 2, `Interview Q ${q.slug}: needs exactly 2 followUps`);
  check(Boolean(q.simpleExplanation && q.detailedAnswer && q.practicalExample), `Interview Q ${q.slug}: missing explanations`);
}
for (const [cat, expected] of Object.entries(expectedCats)) {
  check(catCounts[cat] === expected, `Interview category ${cat}: expected ${expected}, got ${catCounts[cat] || 0}`);
}

console.log(`Validating ${EXPANDED_GLOSSARY.length} glossary terms & ${EXPANDED_CHEAT_SHEETS.length} cheat sheets...`);
check(EXPANDED_GLOSSARY.length === 35, `Expected 35 glossary terms, got ${EXPANDED_GLOSSARY.length}`);
check(EXPANDED_CHEAT_SHEETS.length === 6, `Expected 6 cheat sheets, got ${EXPANDED_CHEAT_SHEETS.length}`);

console.log("\n=== VALIDATION SUMMARY ===");
console.log(`Lessons validated: ${allLessons.length}`);
console.log(`JS/DSA lab tests executed & passed: ${jsRunPass}/${jsRunTotal}`);
console.log(`Projects: ${EXPANDED_PROJECTS.length} | Interviews: ${EXPANDED_INTERVIEWS.length} | Glossary: ${EXPANDED_GLOSSARY.length} | Cheat Sheets: ${EXPANDED_CHEAT_SHEETS.length}`);
console.log(`Warnings (${warnings.length}): ${warnings.length > 0 ? "SQL & Python labs skipped live exec locally (no psql/python3)" : "none"}`);

if (errors.length > 0) {
  console.error(`\nERRORS (${errors.length}):`);
  for (const e of errors) console.error("  ✗", e);
  process.exit(1);
}
console.log("ALL AUTOMATED VALIDATIONS PASSED! ✓");
