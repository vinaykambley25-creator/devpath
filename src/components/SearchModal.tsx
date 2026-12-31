"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { Search, X, ArrowRight, Loader2 } from "lucide-react";

interface SearchResult {
  category: string;
  title: string;
  description: string;
  href: string;
}

export function SearchModal() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [q, setQ] = useState("");
  const [loading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [results, setResults] = useState<SearchResult[]>([]);

  useEffect(() => {
    setMounted(true);
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    const trimmed = q.trim();
    if (!open || trimmed.length < 2) {
      setResults([]);
      setHasSearched(false);
      setLoading(false);
      return;
    }
    setLoading(true);
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(trimmed)}`);
        if (res.ok) {
          const data = await res.json();
          setResults(data.results || []);
          return;
        }
        throw new Error("Search API unavailable");
      } catch {
        try {
          const idxRes = await fetch("/search-index.json");
          if (idxRes.ok) {
            const idx = (await idxRes.json()) as SearchResult[];
            const needle = trimmed.toLowerCase();
            const hits = idx
              .filter(
                (item) =>
                  item.title.toLowerCase().includes(needle) ||
                  item.description.toLowerCase().includes(needle) ||
                  item.category.toLowerCase().includes(needle)
              )
              .slice(0, 20);
            setResults(hits);
          }
        } catch {
          setResults([]);
        }
      } finally {
        setLoading(false);
        setHasSearched(true);
      }
    }, 200);
    return () => clearTimeout(timer);
  }, [q, open]);

  const modal =
    open && mounted
      ? createPortal(
          <div
            className="fixed inset-0 z-[200] flex items-start justify-center bg-black/70 backdrop-blur-sm px-4 pt-20"
            onClick={() => setOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Search DEVPATH"
          >
            <div
              className="w-full max-w-2xl rounded-2xl border border-[#253454] bg-[#0d1427] shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 border-b border-[#253454] px-4 py-3">
                <Search className="h-4 w-4 text-[#20c8f5] shrink-0" />
                <input
                  autoFocus
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search lessons, stages, coding labs, projects, interviews, glossary..."
                  className="flex-1 bg-transparent text-sm text-white outline-none placeholder:text-[#7886a5]"
                />
                {loading && <Loader2 className="h-4 w-4 animate-spin text-[#3478ff]" />}
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-lg p-1 text-[#7886a5] hover:text-white cursor-pointer"
                  aria-label="Close search"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="max-h-[60vh] overflow-y-auto p-3 space-y-1.5">
                {q.trim().length < 2 ? (
                  <div className="p-6 text-center text-xs text-[#7886a5]">
                    Type at least 2 characters — try <strong className="text-[#a7b2cb]">flexbox</strong>, <strong className="text-[#a7b2cb]">closure</strong>, <strong className="text-[#a7b2cb]">JWT</strong>, <strong className="text-[#a7b2cb]">PostgreSQL</strong>, or <strong className="text-[#a7b2cb]">RAG</strong>.
                  </div>
                ) : loading && !hasSearched ? (
                  <div className="p-6 text-center text-xs text-[#7886a5] flex items-center justify-center gap-2">
                    <Loader2 className="h-3.5 w-3.5 animate-spin text-[#20c8f5]" /> Searching curriculum...
                  </div>
                ) : results.length === 0 && hasSearched && !loading ? (
                  <div className="p-6 text-center text-xs text-[#7886a5]">
                    No matches found for &ldquo;{q}&rdquo;.
                  </div>
                ) : (
                  results.map((r, i) => (
                    <Link
                      key={`${r.href}-${i}`}
                      href={r.href}
                      onClick={() => setOpen(false)}
                      className="flex items-start justify-between gap-3 rounded-xl border border-transparent bg-[#111b33]/80 px-3.5 py-2.5 hover:border-[#3478ff]/60 hover:bg-[#15213c] transition"
                    >
                      <div className="min-w-0">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-[#20c8f5]">
                          {r.category}
                        </div>
                        <div className="text-xs font-semibold text-white truncate">{r.title}</div>
                        <div className="mt-0.5 text-[11px] text-[#a7b2cb] truncate">{r.description}</div>
                      </div>
                      <ArrowRight className="h-3.5 w-3.5 text-[#7886a5] shrink-0 mt-2" />
                    </Link>
                  ))
                )}
              </div>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="search-trigger-btn flex w-full max-w-lg items-center justify-between gap-3 rounded-full border border-[#253454] bg-[#111b33]/90 px-4 py-2 text-xs text-[#a7b2cb] hover:border-[#3478ff] hover:text-white transition cursor-pointer"
        aria-label="Search DEVPATH (Ctrl+K)"
      >
        <span className="flex items-center gap-2 min-w-0">
          <Search className="h-3.5 w-3.5 text-[#20c8f5] shrink-0" />
          <span className="hidden sm:inline truncate">Search lessons, projects, or topics...</span>
        </span>
        <kbd className="hidden md:inline shrink-0 rounded-md border border-[#253454] bg-[#080d1b] px-1.5 py-0.5 text-[10px] text-[#7886a5]">
          Ctrl + K
        </kbd>
      </button>
      {modal}
    </>
  );
}
