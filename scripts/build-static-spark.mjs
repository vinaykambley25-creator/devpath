import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { PrismaClient } from "@prisma/client";

const root = process.cwd();
const appDir = path.join(root, "src", "app");
const apiDir = path.join(appDir, "api");
const apiHiddenDir = path.join(root, ".static-spark-api-bak");

const backups = new Map();

function backupAndWrite(filePath, newContent) {
  if (!backups.has(filePath)) {
    backups.set(filePath, fs.readFileSync(filePath, "utf8"));
  }
  fs.writeFileSync(filePath, newContent, "utf8");
}

function makeServerModeStub(title, subtitle) {
  return `import Link from "next/link";
export const dynamic = "force-static";
export default function StaticNoticePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 text-center space-y-5">
      <span className="inline-block rounded-full border border-[#3478ff]/40 bg-[#3478ff]/10 px-3 py-1 text-xs font-semibold text-[#20c8f5]">
        Full-Stack Feature
      </span>
      <h1 className="text-3xl font-extrabold text-white">${title}</h1>
      <p className="text-sm text-[#a7b2cb]">${subtitle}</p>
      <div className="flex flex-wrap justify-center gap-3 pt-2">
        <Link href="/roadmap" className="btn-primary rounded-xl px-5 py-2.5 text-sm font-semibold">Explore Roadmap</Link>
        <Link href="/lab" className="btn-secondary rounded-xl px-5 py-2.5 text-sm font-semibold">Coding Labs</Link>
        <Link href="/ai-tools" className="btn-secondary rounded-xl px-5 py-2.5 text-sm font-semibold">AI Dev Tools</Link>
      </div>
    </div>
  );
}
`;
}

async function generateSearchIndex() {
  const prisma = new PrismaClient();
  try {
    const [stages, lessons, exercises, projects, interviews, glossary, resources, tracks] =
      await Promise.all([
        prisma.learningStage.findMany({ where: { published: true }, orderBy: { stageNumber: "asc" } }),
        prisma.lesson.findMany({
          where: { published: true },
          select: { slug: true, title: true, summary: true },
        }),
        prisma.codeExercise.findMany({
          where: { published: true },
          select: { slug: true, title: true, language: true, difficulty: true },
        }),
        prisma.project.findMany({
          where: { published: true },
          select: { slug: true, title: true, level: true, category: true },
        }),
        prisma.interviewQuestion.findMany({
          where: { published: true },
          select: { category: true, difficulty: true, question: true },
        }),
        prisma.glossaryTerm.findMany({
          select: { term: true, shortDef: true },
        }),
        prisma.resource.findMany({
          where: { published: true },
          select: { title: true, summary: true, category: true },
        }),
        prisma.careerTrack.findMany({
          where: { published: true },
          select: { slug: true, name: true, tagline: true },
        }),
      ]);

    const items = [
      ...stages.map((s) => ({
        category: `Stage ${String(s.stageNumber).padStart(2, "0")}`,
        title: s.title,
        description: s.description.slice(0, 140),
        href: `/roadmap#stage-${String(s.stageNumber).padStart(2, "0")}`,
      })),
      ...lessons.map((l) => ({
        category: "Lesson",
        title: l.title,
        description: (l.summary || "").slice(0, 140),
        href: `/lessons/${l.slug}`,
      })),
      ...exercises.map((e) => ({
        category: `Coding Lab · ${e.language}`,
        title: e.title,
        description: `${e.difficulty} practice lab`,
        href: `/lab`,
      })),
      ...projects.map((p) => ({
        category: `Project · ${p.level}`,
        title: p.title,
        description: p.category,
        href: `/projects/${p.slug}`,
      })),
      ...interviews.map((q) => ({
        category: `Interview · ${q.category}`,
        title: q.question,
        description: `${q.difficulty} interview Q&A`,
        href: `/interviews`,
      })),
      ...glossary.map((g) => ({
        category: "Glossary",
        title: g.term,
        description: g.shortDef.slice(0, 140),
        href: `/library#glossary`,
      })),
      ...resources.map((r) => ({
        category: r.category,
        title: r.title,
        description: (r.summary || "").slice(0, 140),
        href: `/library`,
      })),
      ...tracks.map((t) => ({
        category: "Career Track",
        title: t.name,
        description: t.tagline.slice(0, 140),
        href: `/tracks/${t.slug}`,
      })),
    ];

    fs.writeFileSync(path.join(root, "public", "search-index.json"), JSON.stringify(items), "utf8");
    console.log(`[spark] Generated public/search-index.json (${items.length} entries)`);
  } finally {
    await prisma.$disconnect();
  }
}

function patchStaticPages() {
  // Replace dynamic = "force-dynamic" with force-static on all page.tsx files
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (full === apiDir) continue;
        walk(full);
      } else if (entry.name === "page.tsx") {
        const content = fs.readFileSync(full, "utf8");
        if (content.includes('export const dynamic = "force-dynamic"')) {
          backupAndWrite(full, content.replaceAll('export const dynamic = "force-dynamic"', 'export const dynamic = "force-static"'));
        }
      }
    }
  };
  walk(appDir);

  // Add generateStaticParams() to the 4 [slug] dynamic routes
  const dynamicSpecs = [
    {
      rel: "courses/[slug]/page.tsx",
      fn: `export async function generateStaticParams() { const rows = await prisma.course.findMany({ where: { published: true }, select: { slug: true } }); return rows.map((r) => ({ slug: r.slug })); }\n`,
    },
    {
      rel: "lessons/[slug]/page.tsx",
      fn: `export async function generateStaticParams() { const rows = await prisma.lesson.findMany({ where: { published: true }, select: { slug: true } }); return rows.map((r) => ({ slug: r.slug })); }\n`,
    },
    {
      rel: "projects/[slug]/page.tsx",
      fn: `export async function generateStaticParams() { const rows = await prisma.project.findMany({ where: { published: true }, select: { slug: true } }); return rows.map((r) => ({ slug: r.slug })); }\n`,
    },
    {
      rel: "tracks/[slug]/page.tsx",
      fn: `export async function generateStaticParams() { const rows = await prisma.careerTrack.findMany({ where: { published: true }, select: { slug: true } }); return rows.map((r) => ({ slug: r.slug })); }\n`,
    },
  ];
  for (const spec of dynamicSpecs) {
    const file = path.join(appDir, spec.rel);
    const cur = fs.readFileSync(file, "utf8");
    backupAndWrite(file, cur + "\n" + spec.fn);
  }

  // Remove searchParams access in assistant/page.tsx and interviews/page.tsx for static export
  const assistantFile = path.join(appDir, "assistant/page.tsx");
  backupAndWrite(
    assistantFile,
    fs
      .readFileSync(assistantFile, "utf8")
      .replace(
        /export default async function AssistantPage\(\{[\s\S]*?\}\)\s*\{[\s\S]*?const sp = await searchParams;/,
        `export default async function AssistantPage() {\n  const sp: { lesson?: string } = {};`
      )
  );

  const interviewsFile = path.join(appDir, "interviews/page.tsx");
  backupAndWrite(
    interviewsFile,
    fs
      .readFileSync(interviewsFile, "utf8")
      .replace(
        /export default async function InterviewsPage\(\{[\s\S]*?\}\)\s*\{[\s\S]*?const sp = await searchParams;/,
        `export default async function InterviewsPage() {\n  const sp: { category?: string } = {};`
      )
  );

  // Replace /admin with the live Firebase Admin Approvals Panel for Spark hosting
  backupAndWrite(
    path.join(appDir, "admin/page.tsx"),
    `import { SparkAdminPanel } from "@/components/SparkAdminPanel";
export const dynamic = "force-static";
export default function AdminPage() {
  return <SparkAdminPanel />;
}
`
  );

  // Replace server-auth redirect stubs with clean static notices so static export succeeds
  const stubs = [
    ["dashboard/page.tsx", "Student Dashboard", "Live per-account progress tracking requires a backend database. Explore all 17 stages, 92 lessons, labs, projects, interviews, and AI tools freely on this site!"],
    ["guide/page.tsx", "Personal Learning Guide", "Personalized account schedules require the DEVPATH backend server. Start learning immediately from the 17-stage Developer Roadmap."],
    ["onboarding/page.tsx", "Student Onboarding", "Account onboarding saves to a backend database. You can jump straight into any stage or career track right now without signing up."],
    ["profile/page.tsx", "Account Profile", "Saved user profiles require the DEVPATH backend server. All DEVPATH curriculum content is open to read and practice here."],
    ["readiness/page.tsx", "Job Readiness Report", "Personal skill-gap scoring uses stored account progress on the DEVPATH server. Review Interview Prep and Career Tracks freely right here."],
  ];
  for (const [rel, title, subtitle] of stubs) {
    backupAndWrite(path.join(appDir, rel), makeServerModeStub(title, subtitle));
  }
}

async function main() {
  let movedApi = false;
  try {
    await generateSearchIndex();

    if (fs.existsSync(apiHiddenDir)) {
      fs.rmSync(apiHiddenDir, { recursive: true, force: true });
    }
    if (fs.existsSync(apiDir)) {
      fs.renameSync(apiDir, apiHiddenDir);
      movedApi = true;
    }

    patchStaticPages();

    // Clean old .next/types cache to avoid stale references to moved api routes
    fs.rmSync(path.join(root, ".next"), { recursive: true, force: true });
    fs.rmSync(path.join(root, "out"), { recursive: true, force: true });

    console.log("[spark] Building static export (out/)...");
    const result = spawnSync(
      process.platform === "win32" ? "npx.cmd" : "npx",
      ["next", "build"],
      {
        stdio: "inherit",
        shell: process.platform === "win32",
        env: {
          ...process.env,
          STATIC_EXPORT: "1",
          NEXT_PUBLIC_USE_FIREBASE_AUTH: "1",
        },
      }
    );

    if (result.status !== 0) {
      process.exitCode = result.status || 1;
      return;
    }

    if (!fs.existsSync(path.join(root, "out", "index.html"))) {
      console.error("[spark] ERROR: out/index.html was not generated!");
      process.exitCode = 1;
      return;
    }
    console.log("[spark] Static export ready in out/!");
  } finally {
    // Restore every modified source file & API directory unconditionally
    for (const [filePath, original] of backups.entries()) {
      fs.writeFileSync(filePath, original, "utf8");
    }
    if (movedApi && fs.existsSync(apiHiddenDir)) {
      if (fs.existsSync(apiDir)) {
        fs.rmSync(apiDir, { recursive: true, force: true });
      }
      fs.renameSync(apiHiddenDir, apiDir);
    }
    console.log(`[spark] Restored ${backups.size} source files and API routes cleanly.`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
