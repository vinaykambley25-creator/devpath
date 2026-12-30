import type { SeedLessonData } from "../lessons-core";

export interface ExpandedLesson extends SeedLessonData {
  officialReferences: Array<{
    label: string;
    url: string;
    source: string;
    verification: "page read" | "excerpt read" | "link only";
  }>;
}

export interface ExpandedLab {
  id: string;
  slug: string;
  title: string;
  language: "javascript" | "sql" | "python";
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  category: "Topic Practice" | "Debugging" | "Interview" | "DSA";
  description: string;
  starterCode: string;
  solutionCode: string;
  hints: string[];
  testCases: Array<{
    name: string;
    input: string;
    expectedOutput: string;
    type?: "static";
  }>;
  explanation: string;
  sqlSetup?: string;
}

export interface ExpandedProject {
  slug: string;
  title: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  category: string;
  estimatedHours: number;
  problemStatement: string;
  objective: string;
  features: string[];
  techStack: Array<{ technology: string; reason: string }>;
  prerequisites: string[];
  installSteps: string[];
  folderStructure: string;
  architectureNodes: Array<{ label: string; sublabel: string; tone: string }>;
  databaseSchema: string;
  apiDesign: Array<{
    method: string;
    path: string;
    description: string;
    auth?: string;
    requestBody?: string;
    response?: string;
  }>;
  frontendGuide: string;
  backendGuide: string;
  authGuide: string;
  validationGuide: string;
  testingGuide: string;
  deploymentGuide: string;
  githubGuide: string;
  evaluationChecklist: string[];
  milestones: Array<{ title: string; whyItMatters: string; tasks: string[] }>;
}

export interface ExpandedInterviewQ {
  slug: string;
  category: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  question: string;
  simpleExplanation: string;
  detailedAnswer: string;
  practicalExample: string;
  codeExample: string;
  codeLanguage: string;
  followUps: Array<{ question: string; answer: string }>;
}

export interface ExpandedGlossaryTerm {
  term: string;
  category: string;
  shortDef: string;
  deepDef: string;
  example: string;
  commonMisunderstanding: string;
  relatedTerms: string[];
  officialUrl: string;
  officialLabel: string;
}

export interface ExpandedCheatSheet {
  slug: string;
  title: string;
  category: string;
  summary: string;
  contentMarkdown: string;
  externalDocsUrl: string;
  externalDocsLabel: string;
}
