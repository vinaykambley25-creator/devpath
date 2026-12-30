import { prisma } from "@/lib/prisma";
import { BookOpen, ExternalLink, FileText, BookMarked } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function LibraryPage() {
  const [resources, glossary] = await Promise.all([
    prisma.resource.findMany({ where: { published: true }, orderBy: { createdAt: "desc" } }),
    prisma.glossaryTerm.findMany({ orderBy: { term: "asc" } }),
  ]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 space-y-12">
      <div>
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">Built-In Reference Centre</span>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-white">Resource Library &amp; Technical Glossary</h1>
        <p className="mt-2 max-w-2xl text-sm text-slate-400">
          Cheat sheets, reference guides, interview notes, and core terminology accessible right inside DEVPATH. Official docs are linked strictly as optional supplementary reading.
        </p>
      </div>

      {/* Resources */}
      <section className="space-y-4">
        <h2 className="flex items-center gap-2 text-xl font-bold text-white">
          <FileText className="h-5 w-5 text-cyan-400" /> Study Guides &amp; Cheat Sheets ({resources.length})
        </h2>
        <div className="stagger-grid grid gap-5 md:grid-cols-2">
          {resources.map((r) => (
            <article key={r.id} className="glass-card rounded-2xl p-6 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded bg-blue-500/15 border border-blue-500/30 px-2.5 py-0.5 text-[10px] font-bold text-cyan-300">
                  {r.resourceType}
                </span>
                <span className="text-[11px] text-slate-400">{r.category}</span>
              </div>
              <h3 className="text-lg font-bold text-white">{r.title}</h3>
              <p className="text-xs text-slate-400">{r.summary}</p>
              <details className="rounded-xl border border-slate-800 bg-[#050a18] p-4">
                <summary className="cursor-pointer text-xs font-semibold text-cyan-300 flex items-center gap-1.5">
                  <BookOpen className="h-3.5 w-3.5" /> Read Full Guide Inside DEVPATH
                </summary>
                <pre className="mt-3 whitespace-pre-wrap font-sans text-xs leading-6 text-slate-200">
                  {r.contentMarkdown}
                </pre>
              </details>
              {r.externalDocsUrl && (
                <a
                  href={r.externalDocsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] text-slate-400 hover:text-cyan-300"
                >
                  Optional: {r.externalDocsLabel || "Official Docs"} <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </article>
          ))}
        </div>
      </section>

      {/* Glossary */}
      <section id="glossary" className="space-y-4 scroll-mt-24">
        <h2 className="flex items-center gap-2 text-xl font-bold text-white">
          <BookMarked className="h-5 w-5 text-purple-400" /> Technical Glossary ({glossary.length} Terms)
        </h2>
        <div className="stagger-grid grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {glossary.map((g) => (
            <div key={g.id} className="glass-card rounded-2xl p-5 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-bold text-white">{g.term}</h3>
                <span className="rounded bg-purple-500/15 px-2 py-0.5 text-[10px] text-purple-200">{g.category}</span>
              </div>
              <p className="text-xs font-medium text-cyan-200">{g.shortDef}</p>
              <p className="text-xs text-slate-400 leading-relaxed whitespace-pre-line">{g.deepDef}</p>
              {g.example && (
                <p className="rounded-lg bg-slate-950/70 px-3 py-2 text-[11px] text-slate-300">
                  <strong>Example:</strong> {g.example}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
