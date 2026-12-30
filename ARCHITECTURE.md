# DEVPATH — Phase 1 Research, Curriculum & Technical Architecture Plan

> **"START FROM ZERO. BUILD YOUR FUTURE."**

## 1. 2026 Market Research Synthesis (India & Global)

Based on current industry hiring standards and official developer roadmaps (without inventing salary figures, employment statistics, or placement guarantees):

### Key Shifts in Fresher & Junior Hiring
- **Execution over syntax memorization:** Automated skill assessments and live project portfolios (GitHub + deployed URLs + tests) weigh far more heavily than textbook definitions alone.
- **Depth in one complete stack + solid CS fundamentals:** Hiring teams prefer candidates who can ship end-to-end with one cohesive stack (e.g., React + Node.js + PostgreSQL, Java + Spring Boot + PostgreSQL, or Python + FastAPI/Django + PostgreSQL) supported by DSA, Git, HTTP/REST, and debugging fundamentals.
- **AI-assisted workflow literacy:** Developers are expected to use tools like GitHub Copilot, Cursor, and Antigravity responsibly — writing clear prompts, understanding generated code, catching security flaws, and validating behavior with tests.
- **Production readiness basics:** Environment variables, authentication/authorization, SQL indexing/normalization, Docker fundamentals, CI/CD concepts, and basic cloud deployment (AWS / Azure) distinguish job-ready juniors.

### Core Authoritative Reference Links (Optional Supplementary Reading)
- Web Standards (HTML, CSS, JS, HTTP): [MDN Web Docs](https://developer.mozilla.org/)
- Developer Roadmaps: [roadmap.sh](https://roadmap.sh/)
- Frontend Library: [React Official Docs](https://react.dev/)
- Full-Stack React Framework: [Next.js Documentation](https://nextjs.org/docs)
- TypeScript: [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- JavaScript Runtime: [Node.js Documentation](https://nodejs.org/docs/latest/api/)
- Relational Database: [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- Java Backend: [Spring Boot Documentation](https://docs.spring.io/spring-boot/index.html)
- Python Web Frameworks: [Django Docs](https://docs.djangoproject.com/) · [FastAPI Docs](https://fastapi.tiangolo.com/)
- Version Control: [Git Documentation](https://git-scm.com/doc)
- Testing: [Vitest](https://vitest.dev/) · [Playwright](https://playwright.dev/) · [Jest](https://jestjs.io/)
- Cloud & Enterprise: [AWS Documentation](https://docs.aws.amazon.com/) · [Microsoft Learn](https://learn.microsoft.com/)
- Containers: [Docker Documentation](https://docs.docker.com/)

---

## 2. Complete 17-Stage Curriculum Architecture

All teaching is **self-contained inside DEVPATH** with three depth levels (`BEGINNER`, `INTERMEDIATE`, `ADVANCED`) and the full 24-section structured lesson blueprint:

1. **Stage 01 — Computer Fundamentals** (Zero-prior-knowledge: hardware, OS, Windows/Linux, files, processes, internet, DNS, HTTP/HTTPS, client-server, domains)
2. **Stage 02 — Programming Fundamentals** (Compilers/interpreters, variables, types, operators, conditionals, loops, functions, arrays, strings, objects, debugging, logic)
3. **Stage 03 — Programming Languages** (4 separate paths: JavaScript, Python, Java, C++ — career suitability guidance without forcing all four)
4. **Stage 04 — HTML** (Document structure, tags, forms, semantic HTML, multimedia, accessibility, SEO)
5. **Stage 05 — CSS** (Selectors, colors, typography, box model, positioning, Flexbox, Grid, responsive design, animations, CSS variables)
6. **Stage 06 — Advanced JavaScript** (ES6+, scope, hoisting, closures, DOM, events, delegation, promises, async/await, Fetch, JSON, modules, storage, OOP, FP)
7. **Stage 07 — Frontend Development** (React components, JSX, props, state, hooks, Router, forms, validation, Context, performance, TypeScript, Next.js RSC, security, deployment)
8. **Stage 08 — Backend Development** (3 separate paths: Node.js/Express, Java/Spring Boot/JPA, Python/Django/FastAPI)
9. **Stage 09 — Database Management** (Relational modeling, SQL, PostgreSQL, MySQL, MongoDB, CRUD, JOINs, subqueries, indexes, transactions, normalization, optimization)
10. **Stage 10 — Development Tools** (VS Code, CLI/Linux, Git/GitHub, PRs, npm, Postman, DevTools, debugging, code review, Agile/Scrum)
11. **Stage 11 — Software Testing** (Manual, unit, integration, E2E, Jest, Vitest, Playwright, API testing, TDD, coverage)
12. **Stage 12 — DevOps & Cloud** (Deployment, Linux servers, hosting, domains, SSL, env vars, Docker, CI/CD, GitHub Actions, AWS, Azure, monitoring, logging)
13. **Stage 13 — Data Structures & Algorithms** (Big O, arrays, strings, linked lists, stacks, queues, hash maps, trees, binary search, sorting, recursion, two pointers, sliding window, graphs, BFS/DFS, greedy, DP)
14. **Stage 14 — System Design** (Architecture, monolith vs microservices, REST, DB scaling, caching, load balancing, auth architecture, distributed fundamentals)
15. **Stage 15 — AI for Software Developers** (AI assistants: Copilot/Cursor/Antigravity, prompt engineering, debugging, review, LLM APIs, RAG, security, validating AI output)
16. **Stage 16 — Professional Software Engineering** (Clean code, SOLID, design patterns, SDLC, documentation, security, performance, communication, troubleshooting)
17. **Stage 17 — Job Preparation** (Resume, portfolio, GitHub, LinkedIn, technical/coding/HR interviews, mock interviews, job descriptions, internship & workplace readiness)

## 3. Eight Career Tracks
1. Frontend Developer
2. Backend Developer
3. Full-Stack Developer
4. Java Developer
5. Python Developer
6. React Developer
7. Software Engineer
8. AI Application Developer

Students can switch tracks at any time without losing completed lesson, quiz, project, or coding challenge history.

---

## 4. Technical Architecture

- **Framework:** Next.js 15 (App Router, React 19, TypeScript)
- **Styling:** Tailwind CSS v4 with custom DEVPATH deep-navy / near-black / electric-blue / deep-purple / cyan design system
- **Icons:** Lucide React
- **Charts:** Recharts (student dashboard progress & skill radar/bars)
- **ORM & Persistence:** Prisma 6 ORM
  - Local runnable zero-external-setup DB: **SQLite** (`prisma/dev.db`) so every registration, progress update, note, quiz attempt, project milestone, AI conversation, and Admin CMS edit persists immediately across restarts.
  - Production PostgreSQL schema: **`prisma/schema.postgresql.prisma`** (exact mirror ready to swap `provider = "postgresql"` + `DATABASE_URL` when deploying to Postgres).
- **Authentication:** Custom hardened session-based auth using Node `crypto.scryptSync` salted password hashing + HMAC/opaque DB-backed `Session` tokens stored in `HttpOnly`, `SameSite=Lax` cookies, with role-based access control (`STUDENT`, `ADMIN`).
- **Validation:** Zod schemas on all API routes.
- **Coding Laboratory Execution:**
  - Safe isolated **Web Worker / sandboxed iframe** execution for JavaScript & HTML/CSS preview inside the browser (never executing arbitrary student code on the Next.js server).
  - Real test-case runner with timeout protection, console capture, error explanations, hints, and solutions.
  - Python, Java, C++, and SQL challenges include interactive syntax editor, trace walkthroughs, structured logic checks, and instant sample test verification without server RCE risk.
- **AI Learning Assistant:**
  - Curriculum-grounded RAG engine querying the actual Prisma database (`Lesson`, `CareerTrack`, `UserProgress`, `AssessmentAttempt`, `Note`, `InterviewQuestion`) to assemble rich context about the student's active track, lesson, weak areas, and completed work.
  - Supports live LLM provider via `OPENAI_API_KEY` / `GEMINI_API_KEY` env vars with rate limiting & cost guards, AND a deterministic curriculum-aware tutoring engine when no API key is configured so students always get accurate, hint-first, lesson-specific guidance inside DEVPATH.
- **Testing:** Vitest unit & integration tests covering auth hashing/session validation, skill-gap analyzer, coding test grader, and AI context builder.

## 5. Prisma Data Model Coverage
- `User`, `UserProfile`, `Session`
- `CareerTrack`, `LearningStage`, `Course`, `Module`, `Lesson`
- `LessonContent` (full 24-section structured payload + 3 teaching levels)
- `CodeExercise`, `Quiz`, `QuizQuestion`, `Assignment`
- `Project`, `ProjectMilestone`, `UserProjectProgress`
- `InterviewQuestion`, `MockInterviewAttempt`
- `Resource`, `GlossaryTerm`
- `UserProgress`, `ExerciseSubmission`, `AssessmentAttempt`
- `Bookmark`, `Note`, `LearningSchedule`, `SkillAssessment`
- `AiConversation`, `AiMessage`
- `SiteAnalyticsEvent`
