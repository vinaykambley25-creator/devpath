import { safeJsonParse } from "./utils";

export interface SkillDomainReport {
  domain: string;
  score: number;
  status: "Strong" | "Developing" | "Missing";
  evidence: string;
  recommendation: string;
  recommendedLessonSlug?: string;
}

export interface ReadinessInput {
  completedLessonSlugs: string[];
  completedStageNumbers: number[];
  stageSkillTags: string[];
  quizScoresByTag: Record<string, number[]>;
  passedExercisesCount: number;
  passedDsaExercisesCount: number;
  completedProjectsCount: number;
  totalProjectMilestonesDone: number;
  mockInterviewsCount: number;
  avgMockScore: number;
  hasGithubUrl: boolean;
  hasPortfolioUrl: boolean;
  hasLinkedinUrl: boolean;
}

const DOMAIN_CONFIG: Array<{
  domain: string;
  lessonKeywords: string[];
  quizKeywords: string[];
  recommendation: string;
  recommendedLessonSlug: string;
}> = [
  {
    domain: "Programming",
    lessonKeywords: ["program", "variable", "loop", "function", "computer", "python", "java", "cpp", "algorithm"],
    quizKeywords: ["Programming", "Fundamentals", "Variables", "Loops", "Functions", "Computer"],
    recommendation: "Finish Stage 01 & Stage 02 core lessons and pass 3 beginner coding exercises.",
    recommendedLessonSlug: "variables-data-types-and-memory",
  },
  {
    domain: "Frontend",
    lessonKeywords: ["html", "css", "dom", "react", "flexbox", "grid", "responsive", "nextjs", "frontend"],
    quizKeywords: ["HTML", "CSS", "React", "Frontend", "DOM", "JavaScript"],
    recommendation: "Master semantic HTML, CSS Flexbox/Grid, async JavaScript, and React hooks.",
    recommendedLessonSlug: "react-components-props-and-state",
  },
  {
    domain: "Backend",
    lessonKeywords: ["node", "express", "rest", "api", "spring", "django", "fastapi", "auth", "backend", "jwt"],
    quizKeywords: ["Node", "Backend", "REST", "API", "Auth", "Spring", "FastAPI"],
    recommendation: "Build a secure REST API with validation, authentication, and error handling.",
    recommendedLessonSlug: "nodejs-express-rest-apis",
  },
  {
    domain: "Databases",
    lessonKeywords: ["sql", "postgres", "mysql", "mongo", "database", "join", "index", "normalization"],
    quizKeywords: ["SQL", "Database", "PostgreSQL", "JOIN", "Indexes"],
    recommendation: "Practice relational modeling, JOIN queries, indexing, and ACID transactions.",
    recommendedLessonSlug: "sql-fundamentals-and-postgresql",
  },
  {
    domain: "DSA",
    lessonKeywords: ["big-o", "array", "linked", "stack", "queue", "hash", "tree", "graph", "dp", "binary-search"],
    quizKeywords: ["DSA", "Big O", "Algorithms", "Arrays", "Trees", "Graphs"],
    recommendation: "Solve daily problems on arrays, hash maps, two pointers, and binary search.",
    recommendedLessonSlug: "big-o-arrays-and-two-pointers",
  },
  {
    domain: "Git & GitHub",
    lessonKeywords: ["git", "github", "branch", "pull-request", "terminal", "linux", "vscode"],
    quizKeywords: ["Git", "GitHub", "CLI", "Tools"],
    recommendation: "Set up your GitHub profile URL, practice feature branches, PRs, and merge conflicts.",
    recommendedLessonSlug: "git-github-and-team-workflows",
  },
  {
    domain: "Software Testing",
    lessonKeywords: ["test", "jest", "vitest", "playwright", "tdd", "qa"],
    quizKeywords: ["Testing", "Vitest", "Jest", "Playwright"],
    recommendation: "Add unit and integration tests using Vitest and write one Playwright E2E flow.",
    recommendedLessonSlug: "automated-testing-vitest-playwright",
  },
  {
    domain: "Projects",
    lessonKeywords: ["project", "deploy", "docker", "cloud"],
    quizKeywords: ["Deployment", "DevOps"],
    recommendation: "Complete milestones in at least 2 full-stack projects and attach live/repo links.",
    recommendedLessonSlug: "docker-cicd-and-cloud-deployment",
  },
  {
    domain: "System Design",
    lessonKeywords: ["system-design", "architecture", "scalability", "caching", "microservice", "load-balanc"],
    quizKeywords: ["System Design", "Architecture", "Caching", "Scalability"],
    recommendation: "Review client-server scaling, caching, indexing, and monolith vs microservices.",
    recommendedLessonSlug: "system-design-architecture-basics",
  },
  {
    domain: "Communication",
    lessonKeywords: ["clean-code", "solid", "resume", "linkedin", "interview", "ai-", "agile"],
    quizKeywords: ["Engineering", "AI", "Career", "HR"],
    recommendation: "Document READMEs clearly, practice explaining trade-offs, and complete your profile links.",
    recommendedLessonSlug: "job-prep-resume-portfolio-interviews",
  },
  {
    domain: "Interview Readiness",
    lessonKeywords: ["interview", "job-prep", "resume", "big-o", "system-design"],
    quizKeywords: ["Interview", "HR", "DSA", "System Design"],
    recommendation: "Complete timed mock interviews and review follow-up questions across your target track.",
    recommendedLessonSlug: "job-prep-resume-portfolio-interviews",
  },
];

export function computeSkillGapReport(input: ReadinessInput): {
  overallScore: number;
  domains: SkillDomainReport[];
  strongCount: number;
  developingCount: number;
  missingCount: number;
} {
  const loweredSlugs = input.completedLessonSlugs.map((s) => s.toLowerCase());

  const domains: SkillDomainReport[] = DOMAIN_CONFIG.map((cfg) => {
    const matchedLessons = loweredSlugs.filter((slug) =>
      cfg.lessonKeywords.some((kw) => slug.includes(kw))
    ).length;

    const matchedScores: number[] = [];
    for (const [tag, scores] of Object.entries(input.quizScoresByTag)) {
      if (cfg.quizKeywords.some((kw) => tag.toLowerCase().includes(kw.toLowerCase()))) {
        matchedScores.push(...scores);
      }
    }
    const quizAvg =
      matchedScores.length > 0
        ? Math.round(matchedScores.reduce((a, b) => a + b, 0) / matchedScores.length)
        : 0;

    let score = Math.min(45, matchedLessons * 22);
    score += Math.round(quizAvg * 0.35);

    if (cfg.domain === "Programming" || cfg.domain === "Frontend" || cfg.domain === "Backend") {
      score += Math.min(20, input.passedExercisesCount * 5);
    }
    if (cfg.domain === "DSA") {
      score += Math.min(35, input.passedDsaExercisesCount * 10);
    }
    if (cfg.domain === "Projects") {
      score += Math.min(60, input.completedProjectsCount * 30 + input.totalProjectMilestonesDone * 5);
    }
    if (cfg.domain === "Git & GitHub" && input.hasGithubUrl) {
      score += 25;
    }
    if (cfg.domain === "Communication") {
      if (input.hasPortfolioUrl) score += 12;
      if (input.hasLinkedinUrl) score += 12;
    }
    if (cfg.domain === "Interview Readiness") {
      score += Math.min(40, input.mockInterviewsCount * 15 + Math.round(input.avgMockScore * 0.25));
    }

    score = Math.max(0, Math.min(100, score));
    const status: SkillDomainReport["status"] =
      score >= 70 ? "Strong" : score >= 35 ? "Developing" : "Missing";

    const evidenceParts: string[] = [];
    if (matchedLessons > 0) evidenceParts.push(`${matchedLessons} lesson(s) done`);
    if (matchedScores.length > 0) evidenceParts.push(`Quiz avg ${quizAvg}%`);
    if (cfg.domain === "Projects" && input.totalProjectMilestonesDone > 0) {
      evidenceParts.push(`${input.totalProjectMilestonesDone} milestone(s)`);
    }
    if (cfg.domain === "Interview Readiness" && input.mockInterviewsCount > 0) {
      evidenceParts.push(`${input.mockInterviewsCount} mock interview(s)`);
    }

    return {
      domain: cfg.domain,
      score,
      status,
      evidence: evidenceParts.length > 0 ? evidenceParts.join(" · ") : "No verified activity yet",
      recommendation: cfg.recommendation,
      recommendedLessonSlug: cfg.recommendedLessonSlug,
    };
  });

  const overallScore = Math.round(
    domains.reduce((sum, d) => sum + d.score, 0) / domains.length
  );

  return {
    overallScore,
    domains,
    strongCount: domains.filter((d) => d.status === "Strong").length,
    developingCount: domains.filter((d) => d.status === "Developing").length,
    missingCount: domains.filter((d) => d.status === "Missing").length,
  };
}

export function extractWeakTags(rawAnswersJson: string): string[] {
  return safeJsonParse<string[]>(rawAnswersJson, []);
}
