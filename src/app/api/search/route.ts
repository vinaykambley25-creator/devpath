import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

function trimSnippet(text: string, max = 96): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > 40 ? cut.slice(0, lastSpace) : cut).trim() + "…";
}

export async function GET(req: NextRequest) {
  const q = (req.nextUrl.searchParams.get("q") || "").trim();
  if (q.length < 2) {
    return NextResponse.json({ results: [] });
  }

  try {
    const [lessons, stages, labs, projects, interviews, glossary, resources] = await Promise.all([
      prisma.lesson.findMany({
        where: {
          published: true,
          OR: [{ title: { contains: q } }, { summary: { contains: q } }],
        },
        take: 6,
        select: { slug: true, title: true, summary: true, difficulty: true },
      }),
      prisma.learningStage.findMany({
        where: {
          published: true,
          OR: [{ title: { contains: q } }, { description: { contains: q } }],
        },
        take: 4,
        select: { stageNumber: true, title: true, description: true },
      }),
      prisma.codeExercise.findMany({
        where: {
          published: true,
          OR: [{ title: { contains: q } }, { description: { contains: q } }, { language: { contains: q } }],
        },
        take: 4,
        select: { slug: true, title: true, language: true, difficulty: true },
      }),
      prisma.project.findMany({
        where: {
          published: true,
          OR: [{ title: { contains: q } }, { objective: { contains: q } }],
        },
        take: 4,
        select: { slug: true, title: true, level: true, category: true },
      }),
      prisma.interviewQuestion.findMany({
        where: {
          published: true,
          OR: [{ question: { contains: q } }, { category: { contains: q } }],
        },
        take: 4,
        select: { slug: true, question: true, category: true, difficulty: true },
      }),
      prisma.glossaryTerm.findMany({
        where: {
          OR: [{ term: { contains: q } }, { shortDef: { contains: q } }],
        },
        take: 4,
        select: { term: true, shortDef: true, category: true },
      }),
      prisma.resource.findMany({
        where: {
          published: true,
          OR: [{ title: { contains: q } }, { summary: { contains: q } }],
        },
        take: 4,
        select: { slug: true, title: true, resourceType: true, summary: true },
      }),
    ]);

    const staticTools = [
      { category: "AI Tool", title: "Prompt Enhancer", description: "Turn rough ideas into structured engineering prompts", href: "/ai-tools", keys: "ai prompt copilot cursor antigravity" },
      { category: "AI Tool", title: "Code Explainer & Simplifier", description: "Plain-English breakdown of pasted JS/TS/Python/SQL code", href: "/ai-tools", keys: "ai explain code simplify" },
      { category: "AI Tool", title: "Error & Bug Debugger", description: "Diagnose TypeError, CORS, Hydration, 401/403, and SQL errors", href: "/ai-tools", keys: "ai debug error bug stack trace cors hydration" },
      { category: "AI Tool", title: "Security & Code Reviewer", description: "Check snippets for SQLi, XSS, secrets, and localStorage JWT risks", href: "/ai-tools", keys: "ai review security owasp xss sql injection" },
      { category: "AI Tool", title: "Vitest Test Case Generator", description: "Generate Arrange-Act-Assert starter unit tests", href: "/ai-tools", keys: "ai test generator vitest jest" },
      { category: "AI Tool", title: "Resume Bullet Improver", description: "Rewrite project lines honestly without fake stats", href: "/ai-tools", keys: "ai resume bullet portfolio career" },
    ].filter((t) => `${t.title} ${t.description} ${t.keys}`.toLowerCase().includes(q.toLowerCase()));

    const results = [
      ...staticTools.map(({ keys: _k, ...rest }) => rest),
      ...stages.map((s) => ({
        category: "Stage",
        title: `Stage ${String(s.stageNumber).padStart(2, "0")}: ${s.title}`,
        description: trimSnippet(s.description),
        href: `/roadmap#stage-${s.stageNumber}`,
      })),
      ...lessons.map((l) => ({
        category: `Lesson · ${l.difficulty}`,
        title: l.title,
        description: trimSnippet(l.summary),
        href: `/lessons/${l.slug}`,
      })),
      ...labs.map((e) => ({
        category: `Coding Lab · ${e.language.toUpperCase()}`,
        title: e.title,
        description: `${e.difficulty} interactive exercise`,
        href: `/lab`,
      })),
      ...projects.map((p) => ({
        category: `Project · ${p.level}`,
        title: p.title,
        description: `${p.category} blueprint with SQL & API design`,
        href: `/projects/${p.slug}`,
      })),
      ...interviews.map((i) => ({
        category: `Interview · ${i.category}`,
        title: i.question,
        description: `${i.difficulty} Q&A with follow-ups`,
        href: `/interviews?category=${encodeURIComponent(i.category)}`,
      })),
      ...glossary.map((g) => ({
        category: `Glossary · ${g.category}`,
        title: g.term,
        description: trimSnippet(g.shortDef),
        href: `/library#glossary`,
      })),
      ...resources.map((r) => ({
        category: r.resourceType,
        title: r.title,
        description: trimSnippet(r.summary),
        href: `/library`,
      })),
    ];

    return NextResponse.json({ results: results.slice(0, 20) });
  } catch (err) {
    console.error("Search error:", err);
    return NextResponse.json({ results: [] }, { status: 500 });
  }
}
