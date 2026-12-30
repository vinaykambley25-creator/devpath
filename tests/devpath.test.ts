import { describe, it, expect } from "vitest";
import { hashPassword, verifyPassword, hashSessionToken } from "../src/lib/auth";
import { computeSkillGapReport } from "../src/lib/readiness";
import { buildCurriculumGroundedReply } from "../src/lib/ai-tutor";
import { runBuiltinAiTool } from "../src/lib/ai-tools-engine";
import { safeJsonParse, slugify } from "../src/lib/utils";

describe("DEVPATH Security & Auth Helpers", () => {
  it("hashes passwords with random salt and verifies accurately", () => {
    const h1 = hashPassword("StrongPass@123");
    const h2 = hashPassword("StrongPass@123");
    expect(h1).not.toEqual(h2);
    expect(verifyPassword("StrongPass@123", h1)).toBe(true);
    expect(verifyPassword("WrongPass!", h1)).toBe(false);
    expect(verifyPassword("anything", "malformed")).toBe(false);
  });

  it("produces deterministic HMAC session token hashes", () => {
    const t1 = hashSessionToken("sample-token");
    const t2 = hashSessionToken("sample-token");
    expect(t1).toBe(t2);
    expect(t1.length).toBe(64);
  });
});

describe("DEVPATH Skill-Gap & Job Readiness Calculator", () => {
  it("returns zero/low baseline for a brand-new student", () => {
    const report = computeSkillGapReport({
      completedLessonSlugs: [],
      completedStageNumbers: [],
      stageSkillTags: [],
      quizScoresByTag: {},
      passedExercisesCount: 0,
      passedDsaExercisesCount: 0,
      completedProjectsCount: 0,
      totalProjectMilestonesDone: 0,
      mockInterviewsCount: 0,
      avgMockScore: 0,
      hasGithubUrl: false,
      hasPortfolioUrl: false,
      hasLinkedinUrl: false,
    });
    expect(report.overallScore).toBe(0);
    expect(report.missingCount).toBe(11);
  });

  it("scores domains higher when backed by real completed lessons, quizzes, projects & links", () => {
    const report = computeSkillGapReport({
      completedLessonSlugs: [
        "variables-data-types-and-memory",
        "react-components-props-and-state",
        "nodejs-express-rest-apis",
        "sql-fundamentals-and-postgresql",
      ],
      completedStageNumbers: [2, 7, 8, 9],
      stageSkillTags: ["React", "SQL"],
      quizScoresByTag: { React: [90], SQL: [85], Programming: [80] },
      passedExercisesCount: 4,
      passedDsaExercisesCount: 2,
      completedProjectsCount: 1,
      totalProjectMilestonesDone: 3,
      mockInterviewsCount: 1,
      avgMockScore: 78,
      hasGithubUrl: true,
      hasPortfolioUrl: true,
      hasLinkedinUrl: true,
    });
    expect(report.overallScore).toBeGreaterThan(30);
    const prog = report.domains.find((d) => d.domain === "Programming");
    expect(prog?.status).toBe("Strong");
  });
});

describe("DEVPATH Curriculum-Grounded AI Tutor", () => {
  it("gives hint-first guidance anchored in the active lesson", () => {
    const reply = buildCurriculumGroundedReply({
      mode: "hint",
      message: "I am stuck on variables",
      context: {
        studentName: "Aarav",
        knowledgeLevel: "complete_beginner",
        careerTrackName: "Full-Stack Developer",
        completedLessonsCount: 1,
        weakTags: ["HTTP"],
        lesson: {
          slug: "variables-data-types-and-memory",
          title: "Variables & Data Types",
          summary: "Store data cleanly using const and let.",
          beginnerExplanation: "Boxes with labels.",
          intermediateExplanation: "Block scoping.",
          advancedExplanation: "Memory layout.",
          terminology: [{ term: "const", definition: "Cannot be reassigned." }],
          commonMistakes: [{ mistake: "Using = inside if", why: "Overwrites value", fix: "Use ===" }],
          interviewQuestions: [],
          syntaxBlock: "const x = 1;",
        },
      },
    });
    expect(reply).toContain("Hint-First");
    expect(reply).toContain("Variables & Data Types");
    expect(reply).toContain("Using = inside if");
  });
});

describe("DEVPATH AI Developer Tools Engine", () => {
  it("flags SQL injection and localStorage JWT risks in Security Review", () => {
    const res = runBuiltinAiTool({
      tool: "review",
      input: `const q = "SELECT * FROM users WHERE email = '" + email + "'"; localStorage.setItem("jwt", tok);`,
    });
    expect(res.findings?.some((f) => f.title.includes("SQL Injection"))).toBe(true);
    expect(res.findings?.some((f) => f.title.includes("localStorage"))).toBe(true);
  });

  it("generates Vitest scaffolding matching function name", () => {
    const res = runBuiltinAiTool({
      tool: "tests",
      input: `export function addTax(price: number, rate: number) { return price * rate; }`,
    });
    expect(res.outputText).toContain(`import { addTax } from "./module"`);
    expect(res.outputText).toContain(`describe("addTax"`);
  });

  it("diagnoses Hydration errors cleanly", () => {
    const res = runBuiltinAiTool({
      tool: "debug",
      input: "Hydration failed because the initial UI does not match what was rendered on the server",
    });
    expect(res.title).toContain("Hydration");
  });
});

describe("Utilities", () => {
  it("parses JSON safely and slugifies titles", () => {
    expect(safeJsonParse("[1,2]", [])).toEqual([1, 2]);
    expect(safeJsonParse("{bad", { ok: false })).toEqual({ ok: false });
    expect(slugify("Hello React & Next.js!")).toBe("hello-react-nextjs");
  });
});
