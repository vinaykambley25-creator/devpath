import Link from "next/link";
import { Sparkles, ArrowRight } from "lucide-react";
import { AiToolsClient } from "@/components/AiToolsClient";

export default function AiToolsPage() {
  return (
    <div className="mx-auto max-w-[1400px] px-4 py-8 sm:px-6 space-y-7">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#a66bff]">
            <Sparkles className="h-3.5 w-3.5" /> Interactive Developer Utilities
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-white">AI Developer Tools Hub</h1>
          <p className="mt-2 max-w-2xl text-sm text-[#a7b2cb]">
            Six real, ready-to-use utilities inside DEVPATH — Prompt Enhancer, Code Explainer, Error Debugger, Security Reviewer, Vitest Test Generator, and Honest Resume Bullet Improver.
          </p>
        </div>
        <Link
          href="/assistant"
          className="inline-flex items-center gap-1.5 rounded-full border border-[#8055ff]/45 bg-[#8055ff]/15 px-4 py-2 text-xs font-bold text-[#c4b5fd] hover:bg-[#8055ff]/25 shrink-0"
        >
          Open Curriculum AI Tutor <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <AiToolsClient />
    </div>
  );
}
