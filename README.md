# DEVPATH — Complete Software Developer Learning & Career Platform

> **"START FROM ZERO. BUILD YOUR FUTURE."**

A complete, self-contained software engineering education platform built with **Next.js 15**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Prisma ORM**, **Recharts**, and **Vitest**.

## Quick Start

```bash
cd devpath
npm install
npx prisma generate
npx prisma db push
npx tsx prisma/seed.ts
npm run dev
```

Open `http://localhost:3000`.

### Admin Account Setup
No dummy student or demo admin accounts are shipped. Set `ADMIN_USERNAME` and `ADMIN_PASSWORD` in your local `.env` before running `npm run db:seed` to provision your administrator account cleanly.

## Key Features Implemented

- **17-Stage Curriculum Roadmap** (`/roadmap`) — From Computer Fundamentals (zero prior knowledge) to DSA, System Design, AI for Developers, Clean Code/SOLID, and Job Preparation.
- **8 Career Tracks** (`/tracks`) — Full-Stack, Frontend, Backend, Java, Python, React, Software Engineer, and AI Application Developer, with track comparison matrix and progress-preserving track switching.
- **Deep 3-Pane Lesson Player** (`/lessons/[slug]`) — Full 24-section structured lessons with Beginner / Intermediate / Advanced teaching levels, visual diagrams, terminology, real-world examples, line-by-line code walkthroughs, common mistakes, debugging, best practices, interview Q&As, quizzes (graded server-side), assignments, persistent DB notes, bookmarks, checklist, and inline curriculum-grounded AI Tutor.
- **In-Platform Coding Lab** (`/lab`) — Isolated browser-sandboxed iframe (`sandbox="allow-scripts"`, no `allow-same-origin`) for JavaScript test execution with timeout guard, live HTML preview, plus safe structural checks for SQL and Python exercises.
- **Project Learning Lab** (`/projects`) — Beginner, Intermediate, and Advanced projects with architecture diagrams, database schemas, API specs, security/testing/deployment guides, and persistent milestone tracking.
- **Interview Preparation Centre** (`/interviews`) — Searchable Q&A bank with simple analogies, code snippets, follow-up questions, plus timed mock interviews saved to score history.
- **Curriculum-Grounded AI Assistant** (`/assistant`) — Hint-first tutor powered by actual stored lesson content, active track, and quiz weak tags. Optional `OPENAI_API_KEY` or `GEMINI_API_KEY` support with rate limiting (`429`).
- **Personal Learning Guide & Student Dashboard** (`/guide`, `/dashboard`, `/readiness`) — Real stored metrics, Recharts activity & skill readiness charts, study goals CRUD, streaks, weak-topic revision queue, and 11-domain Skill-Gap Report.
- **Built-In Resource Library & Glossary** (`/library`) — Cheat sheets, reference guides, interview notes, and glossary terms.
- **Role-Protected Admin CMS** (`/admin`) — Create, publish/unpublish, and delete lessons, resources, and interview questions directly in the database, plus student analytics.

## Verification Commands

```bash
npm run typecheck
npm test
npm run build
```

## Production PostgreSQL Deployment

The local workspace uses SQLite (`prisma/dev.db`) so everything runs persistently with zero external database setup. To deploy on PostgreSQL:
1. Switch `provider = "postgresql"` in `prisma/schema.prisma` (see `prisma/schema.postgresql.prisma`).
2. Update `DATABASE_URL` in `.env` to your PostgreSQL connection string and set a strong `SESSION_SECRET`.
3. Run `npx prisma migrate deploy && npx tsx prisma/seed.ts`.
