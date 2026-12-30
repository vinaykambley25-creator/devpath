import Link from "next/link";
import { DevPathLogo } from "./DevPathLogo";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-[#253454] bg-[#080d1b]">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="space-y-3">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0d1427] border border-white/10">
                <DevPathLogo size={22} />
              </div>
              <span className="text-base font-extrabold text-white">DEVPATH</span>
            </Link>
            <p className="text-xs font-semibold text-[#20c8f5]">
              Learn. Build. Practice. Become a Software Engineer.
            </p>
            <p className="text-xs leading-relaxed text-[#7886a5]">
              Structured 17-stage developer roadmap with verified official documentation references, hands-on coding labs, and real-world project blueprints.
            </p>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-white">Learning</h4>
            <ul className="space-y-2 text-xs text-[#a7b2cb]">
              <li><Link href="/roadmap" className="hover:text-[#20c8f5]">17-Stage Roadmap</Link></li>
              <li><Link href="/courses" className="hover:text-[#20c8f5]">All Lessons</Link></li>
              <li><Link href="/tracks" className="hover:text-[#20c8f5]">Career Tracks</Link></li>
              <li><Link href="/dashboard" className="hover:text-[#20c8f5]">My Learning</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-white">Practice &amp; Career</h4>
            <ul className="space-y-2 text-xs text-[#a7b2cb]">
              <li><Link href="/lab" className="hover:text-[#20c8f5]">Coding Labs</Link></li>
              <li><Link href="/projects" className="hover:text-[#20c8f5]">Real-World Projects</Link></li>
              <li><Link href="/interviews" className="hover:text-[#20c8f5]">Interview Preparation</Link></li>
              <li><Link href="/readiness" className="hover:text-[#20c8f5]">Job Preparation</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-white">Reference</h4>
            <ul className="space-y-2 text-xs text-[#a7b2cb]">
              <li><Link href="/library#glossary" className="hover:text-[#20c8f5]">Technical Glossary</Link></li>
              <li><Link href="/library" className="hover:text-[#20c8f5]">Developer Cheat Sheets</Link></li>
              <li><Link href="/assistant" className="hover:text-[#20c8f5]">AI Learning Tutor</Link></li>
              <li><Link href="/about" className="hover:text-[#20c8f5]">About DEVPATH</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[#253454] pt-6 text-[11px] text-[#7886a5]">
          <p>© 2026 DEVPATH. No invented salary figures, placement rates, or guarantees.</p>
          <p>Grounded in official documentation links (MDN, React, Next.js, PostgreSQL, OWASP, AWS &amp; more).</p>
        </div>
      </div>
    </footer>
  );
}
