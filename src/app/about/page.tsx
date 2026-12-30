import Link from "next/link";
import { BookOpen, Code2, ShieldCheck, Compass, ArrowRight } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 space-y-12">
      <div className="text-center max-w-3xl mx-auto">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">About DEVPATH</span>
        <h1 className="mt-3 text-4xl font-extrabold text-white">Built to Teach Software Engineering Honestly From Zero</h1>
        <p className="mt-4 text-base text-slate-300 leading-relaxed">
          Most learning platforms either throw raw link lists at beginners or hide behind shallow videos. DEVPATH is a self-contained programming university engineered around depth, clarity, practical exercises, and verifiable readiness.
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {[
          { icon: BookOpen, title: "Complete In-Platform Teaching", desc: "Every lesson covers Beginner, Intermediate, and Advanced perspectives with analogies, diagrams, line-by-line code explanations, mistakes, debugging, quizzes, and assignments." },
          { icon: Compass, title: "Guided Progression", desc: "Whether you start knowing nothing about computers or already write Python scripts, DEVPATH tailors your starting stage, career track, and weekly goals." },
          { icon: Code2, title: "Hands-On Practice Over Passive Watching", desc: "Browser-sandboxed coding exercises, SQL & Python practice, and milestone-guided real-world projects turn concepts into portfolio proof." },
          { icon: ShieldCheck, title: "Honest Career Standards", desc: "Zero invented salary claims, zero fake placement statistics, and zero deceptive job guarantees — only real engineering skills evaluated transparently." },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div key={card.title} className="glass-card rounded-2xl p-6">
              <Icon className="h-6 w-6 text-cyan-400 mb-3" />
              <h2 className="text-lg font-bold text-white">{card.title}</h2>
              <p className="mt-2 text-sm text-slate-400 leading-relaxed">{card.desc}</p>
            </div>
          );
        })}
      </div>

      <div className="glass-card rounded-2xl p-8 text-center">
        <h2 className="text-2xl font-bold text-white">Start Your Journey Today</h2>
        <p className="mt-2 text-sm text-slate-400">Open Stage 01 Computer Fundamentals directly or create an account to save progress across devices.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link href="/auth/register" className="gradient-btn rounded-xl px-6 py-3 text-sm font-semibold text-white inline-flex items-center gap-2">
            Start Free <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/roadmap" className="rounded-xl border border-slate-700 bg-slate-900 px-6 py-3 text-sm font-semibold text-slate-200 hover:border-cyan-500/40">
            Explore 17 Stages
          </Link>
        </div>
      </div>
    </div>
  );
}
