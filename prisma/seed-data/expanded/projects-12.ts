import type { ExpandedProject } from "./types";

export const EXPANDED_PROJECTS: ExpandedProject[] = [
  // =========================================================================
  // BEGINNER PROJECTS (4)
  // =========================================================================
  {
    slug: "proj-calculator-app",
    title: "Calculator Application",
    level: "Beginner",
    category: "Frontend",
    estimatedHours: 6,
    problemStatement:
      "Many beginners rely on JavaScript's unsafe eval() or fragile string concatenation to build calculators, leading to floating-point bugs, broken operator chaining, and poor keyboard accessibility.",
    objective:
      "Build an accessible, keyboard-friendly calculator using a deterministic state machine that supports chained arithmetic, decimal precision handling, clear/backspace controls, and an optional calculation history persisted locally.",
    features: [
      "Four basic arithmetic operations (+, -, ×, ÷) with proper operator chaining (e.g., 5 + 3 × 2)",
      "Safe decimal point handling preventing duplicate dots and IEEE-754 display artifacts (e.g., 0.1 + 0.2 → 0.3)",
      "Full keyboard support (digits, operators, Enter/=, Backspace, Escape for All Clear)",
      "Clear Entry (CE) vs All Clear (AC) and single-character Backspace editing",
      "Graceful divide-by-zero and overflow error state with instant recovery",
      "Toggleable calculation history panel saved in localStorage with one-click recall",
      "Accessible ARIA live region announcing display updates and errors for screen readers",
    ],
    techStack: [
      {
        technology: "HTML5",
        reason: "Provides semantic button controls, accessible roles, and aria-live announcements without extra libraries.",
      },
      {
        technology: "CSS3 (Grid & Custom Properties)",
        reason: "CSS Grid maps cleanly to keypad rows/columns, and custom properties simplify light/dark theme tokens.",
      },
      {
        technology: "TypeScript (or Vanilla JS ES2022)",
        reason: "Strong typing on calculator state transitions prevents invalid operator/operand combinations.",
      },
      {
        technology: "Vitest",
        reason: "Fast unit testing for the pure arithmetic engine independent of the DOM.",
      },
      {
        technology: "Vite",
        reason: "Instant dev server and zero-config production bundling for a lightweight frontend app.",
      },
    ],
    prerequisites: [
      "HTML semantic elements and button accessibility",
      "CSS Grid, Flexbox, and responsive sizing",
      "JavaScript functions, events, and immutable state updates",
      "Basic understanding of floating-point precision in JS",
    ],
    installSteps: [
      "npm create vite@latest calculator-app -- --template vanilla-ts",
      "cd calculator-app",
      "npm install",
      "npm install -D vitest",
      "npm run dev",
    ],
    folderStructure: `calculator-app/
├── index.html
├── package.json
├── tsconfig.json
└── src/
    ├── main.ts
    ├── style.css
    ├── engine/
    │   ├── calculator.ts
    │   └── calculator.test.ts
    ├── ui/
    │   ├── display.ts
    │   ├── keypad.ts
    │   └── history.ts
    └── storage/
        └── historyStorage.ts`,
    architectureNodes: [
      { label: "User Input", sublabel: "Click / Keyboard Events", tone: "blue" },
      { label: "State Machine", sublabel: "Pure Reducer Engine", tone: "purple" },
      { label: "DOM Renderer", sublabel: "Display + ARIA Live", tone: "cyan" },
      { label: "localStorage", sublabel: "Optional History Log", tone: "emerald" },
    ],
    databaseSchema: `-- OPTIONAL: Pure frontend project — no database is required for the core version.
-- Use this PostgreSQL schema only if you extend the app with synced user calculation history.

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE calculation_history (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expression VARCHAR(255) NOT NULL CHECK (char_length(expression) > 0),
  result VARCHAR(64) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_calc_history_user_created
  ON calculation_history (user_id, created_at DESC);`,
    apiDesign: [
      {
        method: "NONE",
        path: "N/A (Client-Side Core)",
        description:
          "No backend API required for core version. All computation runs synchronously in the browser via a pure state machine; history is persisted in localStorage.",
        auth: "None",
        requestBody: "N/A",
        response: "N/A",
      },
      {
        method: "GET",
        path: "/api/history (Optional Extension)",
        description: "Fetch the authenticated user's last 50 synced calculations.",
        auth: "Bearer JWT / Session Cookie",
        requestBody: "None (query param: ?limit=50)",
        response: '{ "items": [{ "id": "uuid", "expression": "12 × 4", "result": "48", "createdAt": "2026-01-01T10:00:00Z" }] }',
      },
      {
        method: "POST",
        path: "/api/history (Optional Extension)",
        description: "Persist a completed calculation expression and formatted result.",
        auth: "Bearer JWT / Session Cookie",
        requestBody: '{ "expression": "0.1 + 0.2", "result": "0.3" }',
        response: '{ "id": "uuid", "expression": "0.1 + 0.2", "result": "0.3", "createdAt": "2026-01-01T10:00:05Z" }',
      },
      {
        method: "DELETE",
        path: "/api/history (Optional Extension)",
        description: "Clear all saved calculation history records for the current user.",
        auth: "Bearer JWT / Session Cookie",
        requestBody: "None",
        response: '{ "deletedCount": 14 }',
      },
    ],
    frontendGuide:
      "Model calculator state as `{ currentOperand, previousOperand, operator, overwrite, error }`. Separate the pure reducer (`engine/calculator.ts`) from DOM listeners so every button uses `data-action` attributes and a single delegated click handler on the keypad container. Format results with `Number(result.toPrecision(12)).toString()` (or integer scaling for decimals) to avoid `0.30000000000000004`. Bind `keydown` globally, calling `e.preventDefault()` on `Enter` and `/` so browsers do not trigger quick-find or re-click focused buttons.",
    backendGuide:
      "No backend is required for the core application. If you build the optional cloud-sync extension, expose the three `/api/history` endpoints behind a lightweight Express or Next.js Route Handler backed by PostgreSQL, cap stored records per user (e.g., retain the newest 100 entries), and never execute client-sent expressions with `eval()` on the server.",
    authGuide:
      "The core frontend calculator requires zero authentication. If adding cloud-synced history, authenticate requests using HttpOnly session cookies or short-lived access tokens and scope every SELECT/DELETE query strictly with `WHERE user_id = $authenticatedUserId`.",
    validationGuide:
      "Prevent multiple decimal points in a single operand, reject leading zeroes like `007` (normalize to `7`), enforce a maximum digit length (e.g., 15 characters) to prevent display overflow, guard division by zero with a clear `'Cannot divide by 0'` state, and sanitize any strings read from `localStorage` inside a `try/catch` before rendering.",
    testingGuide:
      "Write unit tests in Vitest covering: chained operations (`2 + 3 × 4`), repeated `=` presses, `0.1 + 0.2 === 0.3`, negative numbers, divide-by-zero recovery, backspace down to empty string, and AC vs CE behavior. Manually test keyboard-only operation and verify focus rings and screen reader announcements in NVDA/VoiceOver.",
    deploymentGuide:
      "Run `npm run build` to verify TypeScript compilation and bundle output in `dist/`. Deploy as a static site to Netlify, Vercel, or GitHub Pages. Enable HTTPS and verify there are zero console errors in the production build.",
    githubGuide:
      "Commit logically: `feat: pure calculator state machine`, `test: arithmetic and edge-case unit tests`, `feat: accessible keypad UI and keyboard bindings`, `feat: localStorage history panel`, `docs: add README with demo GIF and keymap`. Add a GitHub Actions workflow running `npm test && npm run build` on pull requests.",
    evaluationChecklist: [
      "Zero usage of eval() or new Function() anywhere in the codebase",
      "0.1 + 0.2 displays cleanly as 0.3",
      "Divide by zero displays a friendly error and recovers cleanly on next digit press",
      "Full keyboard navigation works without touching the mouse",
      "All pure engine unit tests pass with `npm test`",
      "Responsive layout fits comfortably from 320px mobile to desktop with >= 4.5:1 contrast",
    ],
    milestones: [
      {
        title: "Pure Arithmetic State Machine",
        whyItMatters: "Keeping calculation logic free of DOM code eliminates entire classes of UI bugs and makes testing effortless.",
        tasks: [
          "Define CalculatorState and CalculatorAction types",
          "Implement inputDigit, inputDecimal, chooseOperator, evaluate, backspace, clearEntry, and allClear",
          "Add precision formatting and divide-by-zero guardrails",
        ],
      },
      {
        title: "Keypad UI & Keyboard Accessibility",
        whyItMatters: "A calculator feels broken if users cannot type numbers rapidly or read results clearly on mobile.",
        tasks: [
          "Build 4×5 CSS Grid keypad with distinct operator/action visual hierarchy",
          "Wire event delegation and global keydown handler with pressed-key feedback",
          "Add aria-live region for screen-reader result and error announcements",
        ],
      },
      {
        title: "History, Tests & Deployment",
        whyItMatters: "Edge-case tests and a shipped URL demonstrate engineering discipline beyond a basic tutorial.",
        tasks: [
          "Add toggleable localStorage calculation history with recall and clear actions",
          "Write >= 15 Vitest unit tests covering decimals, chaining, and error recovery",
          "Deploy production bundle and document keyboard shortcuts in README",
        ],
      },
    ],
  },

  {
    slug: "proj-todo-app",
    title: "To-Do Application",
    level: "Beginner",
    category: "Frontend",
    estimatedHours: 8,
    problemStatement:
      "Users juggling daily tasks lose track of priorities when task lists reset on refresh, lack filtering/search, or make editing and deleting cumbersome on touch devices.",
    objective:
      "Create a fast, responsive To-Do application with full CRUD operations, priority tags, due dates, filtering, inline editing, accessible keyboard controls, and persistent localStorage state (with a clean repository layer ready for a future REST API).",
    features: [
      "Create, read, inline-edit, toggle complete, and delete tasks with instant visual feedback",
      "Priority levels (Low, Medium, High) and optional due date with overdue indicator",
      "Filter bar for All, Active, and Completed tasks plus live keyword search",
      "Live remaining-count summary and one-click 'Clear Completed' bulk action",
      "Automatic persistence via localStorage with schema versioning and safe recovery",
      "Undo toast notification for accidental deletions before permanent removal",
      "Empty-state illustrations and keyboard shortcut (`/` to focus search, `Enter` to save, `Esc` to cancel edit)",
    ],
    techStack: [
      {
        technology: "React + TypeScript",
        reason: "Declarative rendering and strict Task interfaces keep CRUD state and filters predictable.",
      },
      {
        technology: "Tailwind CSS",
        reason: "Rapid, consistent styling for priority badges, focus rings, and mobile-first list rows.",
      },
      {
        technology: "Vite",
        reason: "Fast local HMR and optimized static output.",
      },
      {
        technology: "Vitest + React Testing Library",
        reason: "Verifies user interactions (add, toggle, filter, edit, delete) rather than implementation details.",
      },
    ],
    prerequisites: [
      "React components, props, useState, and useEffect",
      "Immutable array operations (map, filter, spread)",
      "Basic TypeScript interfaces and union types",
      "Browser localStorage API and JSON serialization",
    ],
    installSteps: [
      "npm create vite@latest todo-app -- --template react-ts",
      "cd todo-app",
      "npm install",
      "npm install -D tailwindcss @tailwindcss/vite vitest @testing-library/react @testing-library/jest-dom jsdom",
      "npm run dev",
    ],
    folderStructure: `todo-app/
├── index.html
├── package.json
└── src/
    ├── main.tsx
    ├── App.tsx
    ├── types/
    │   └── task.ts
    ├── hooks/
    │   └── useTodos.ts
    ├── services/
    │   └── todoStorage.ts
    └── components/
        ├── TaskForm.tsx
        ├── TaskItem.tsx
        ├── FilterBar.tsx
        └── UndoToast.tsx`,
    architectureNodes: [
      { label: "React UI", sublabel: "Form + List + Filters", tone: "blue" },
      { label: "useTodos Hook", sublabel: "CRUD + Derived Views", tone: "purple" },
      { label: "Storage Adapter", sublabel: "localStorage / REST", tone: "cyan" },
      { label: "Browser Storage", sublabel: "Versioned JSON Key", tone: "emerald" },
    ],
    databaseSchema: `-- OPTIONAL: Pure frontend project — core version persists tasks in localStorage.
-- Use this PostgreSQL schema if you upgrade to a multi-user full-stack To-Do API.

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  display_name VARCHAR(100) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE todos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(200) NOT NULL CHECK (char_length(trim(title)) > 0),
  completed BOOLEAN NOT NULL DEFAULT FALSE,
  priority VARCHAR(10) NOT NULL DEFAULT 'medium'
    CHECK (priority IN ('low', 'medium', 'high')),
  due_date DATE,
  position INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_todos_user_completed ON todos (user_id, completed);
CREATE INDEX idx_todos_user_due_date ON todos (user_id, due_date) WHERE due_date IS NOT NULL;`,
    apiDesign: [
      {
        method: "NONE",
        path: "N/A (Client-Side Core)",
        description:
          "No backend API required for core version. Tasks are read and written through `todoStorage.ts` backed by localStorage.",
        auth: "None",
        requestBody: "N/A",
        response: "N/A",
      },
      {
        method: "GET",
        path: "/api/todos (Optional Extension)",
        description: "List todos for the signed-in user with optional status, priority, and search query filters.",
        auth: "Session Cookie / Bearer JWT",
        requestBody: "None (?status=active&priority=high&q=groceries)",
        response: '{ "todos": [{ "id": "uuid", "title": "Buy milk", "completed": false, "priority": "high", "dueDate": "2026-02-01" }] }',
      },
      {
        method: "POST",
        path: "/api/todos (Optional Extension)",
        description: "Create a new task for the authenticated user.",
        auth: "Session Cookie / Bearer JWT",
        requestBody: '{ "title": "Write unit tests", "priority": "medium", "dueDate": "2026-02-03" }',
        response: '{ "id": "uuid", "title": "Write unit tests", "completed": false, "priority": "medium", "dueDate": "2026-02-03" }',
      },
      {
        method: "PATCH",
        path: "/api/todos/:id (Optional Extension)",
        description: "Partially update a task's title, completed status, priority, or due date.",
        auth: "Session Cookie / Bearer JWT (owner only)",
        requestBody: '{ "completed": true }',
        response: '{ "id": "uuid", "title": "Write unit tests", "completed": true, "updatedAt": "2026-02-01T12:00:00Z" }',
      },
      {
        method: "DELETE",
        path: "/api/todos/:id (Optional Extension)",
        description: "Delete a single task owned by the authenticated user.",
        auth: "Session Cookie / Bearer JWT (owner only)",
        requestBody: "None",
        response: '{ "deleted": true, "id": "uuid" }',
      },
    ],
    frontendGuide:
      "Keep raw `todos`, `filter`, and `searchQuery` as minimal state in `useTodos`, and derive `visibleTodos` and `activeCount` during render instead of duplicating them in state. Use `crypto.randomUUID()` for stable task IDs (never array indices as React `key`s). Wrap `localStorage.getItem`/`setItem` in `try/catch` and store a version field (`{ version: 1, items: [...] }`) so corrupted JSON falls back gracefully to an empty array.",
    backendGuide:
      "No backend is needed for the core version. When upgrading to full-stack, swap the implementation of `todoStorage.ts` with `fetch()` calls to the optional REST endpoints. Use parameterized SQL queries and auto-update `updated_at` via a PostgreSQL trigger or application query on every PATCH.",
    authGuide:
      "No authentication is required for the localStorage version. For the optional synced API, require authenticated sessions on every `/api/todos` route and enforce ownership checks (`WHERE id = $1 AND user_id = $2`) to prevent Insecure Direct Object Reference (IDOR) bugs.",
    validationGuide:
      "Trim task titles before saving, reject empty or whitespace-only inputs with an inline message, cap title length at 200 characters, allow only `'low' | 'medium' | 'high'` priorities, and validate due dates are valid ISO date strings (`YYYY-MM-DD`).",
    testingGuide:
      "Use React Testing Library to assert: adding a trimmed task, blocking blank submissions, toggling completion updates the remaining count, switching between All/Active/Completed filters, inline editing and canceling with Escape, deleting with undo restore, and surviving a simulated reload from localStorage.",
    deploymentGuide:
      "Build with `npm run build` and deploy `dist/` to Vercel, Netlify, or Cloudflare Pages. Configure SPA fallback routing only if you later add client-side routes. Test the live URL in both desktop and mobile browsers.",
    githubGuide:
      "Use small atomic commits (`feat: task CRUD hook`, `feat: filter and search controls`, `feat: undo delete toast`, `test: RTL interaction specs`). Include screenshots of empty, populated, and mobile states in README.md.",
    evaluationChecklist: [
      "Tasks persist accurately across hard browser refreshes",
      "No duplicate derived state or array-index React keys",
      "Inline edit works cleanly with Enter to save and Escape to cancel",
      "Search and status filters combine correctly",
      "Undo delete restores the exact task with its original priority and due date",
      "All checkboxes, edit, and delete buttons have accessible labels",
    ],
    milestones: [
      {
        title: "Core Task State & Persistence",
        whyItMatters: "A clean data layer prevents state bugs and prepares the app for an optional backend later.",
        tasks: [
          "Define Task interface and versioned localStorage adapter",
          "Build useTodos hook with add, toggle, update, delete, and clearCompleted",
          "Verify persistence across page reloads",
        ],
      },
      {
        title: "Filtering, Search & Inline Editing",
        whyItMatters: "Real task lists grow quickly; fast filtering and frictionless edits turn a demo into a daily tool.",
        tasks: [
          "Add All / Active / Completed tabs with live counters",
          "Add keyword search and priority/overdue badges",
          "Implement inline task editing with keyboard shortcuts",
        ],
      },
      {
        title: "Undo UX, Tests & Launch",
        whyItMatters: "Forgiving UX and automated tests set a beginner portfolio piece apart from generic tutorials.",
        tasks: [
          "Add 5-second undo toast on delete",
          "Write React Testing Library specs for all core flows",
          "Deploy publicly and document architecture in README",
        ],
      },
    ],
  },

  {
    slug: "proj-digital-clock",
    title: "Digital Clock",
    level: "Beginner",
    category: "Frontend",
    estimatedHours: 5,
    problemStatement:
      "Naive clock implementations drift out of sync with system seconds, leak intervals on unmount, flicker due to proportional font widths, or mishandle international time zones.",
    objective:
      "Build a precision, zero-drift digital clock with 12/24-hour formatting, multiple world time zones using `Intl.DateTimeFormat`, a clean date readout, theme switching, and an integrated stopwatch/timer mode.",
    features: [
      "Drift-free real-time clock aligned to exact second boundaries",
      "Instant 12-hour (AM/PM) and 24-hour format toggle saved to localStorage",
      "World clock selector powered by the native IANA `Intl.DateTimeFormat` API",
      "Full formatted weekday, month, day, year, and UTC offset display",
      "Tabular monospace numerals (`font-variant-numeric: tabular-nums`) eliminating horizontal jitter",
      "Integrated lightweight Stopwatch mode with start, pause, lap, and reset",
      "Multiple accessible color themes (High-Contrast Dark, Paper Light, Retro Terminal)",
    ],
    techStack: [
      {
        technology: "HTML5 & Semantic Time Element",
        reason: "Using `<time datetime='...'>` provides machine-readable timestamps and proper accessibility.",
      },
      {
        technology: "CSS3 (tabular-nums & clamp())",
        reason: "`tabular-nums` stops digits from shifting width each second; `clamp()` scales typography smoothly across devices.",
      },
      {
        technology: "TypeScript / JavaScript Intl API",
        reason: "Native `Intl.DateTimeFormat` handles DST rules and IANA time zones without heavyweight date libraries.",
      },
      {
        technology: "Vite + Vitest",
        reason: "Fast tooling plus fake-timer unit testing (`vi.useFakeTimers()`) to verify formatting and rollover edge cases.",
      },
    ],
    prerequisites: [
      "JavaScript Date object and Intl.DateTimeFormat",
      "setTimeout / setInterval cleanup patterns",
      "CSS Flexbox, custom properties, and responsive typography",
      "Browser localStorage for user preferences",
    ],
    installSteps: [
      "npm create vite@latest digital-clock -- --template vanilla-ts",
      "cd digital-clock",
      "npm install",
      "npm install -D vitest",
      "npm run dev",
    ],
    folderStructure: `digital-clock/
├── index.html
├── package.json
└── src/
    ├── main.ts
    ├── style.css
    ├── core/
    │   ├── timeFormat.ts
    │   ├── stopwatch.ts
    │   └── timeFormat.test.ts
    ├── state/
    │   └── preferences.ts
    └── ui/
        ├── clockView.ts
        ├── worldClocks.ts
        └── stopwatchView.ts`,
    architectureNodes: [
      { label: "System Clock", sublabel: "Date.now() + Boundary Tick", tone: "blue" },
      { label: "Intl Formatter", sublabel: "12/24h + IANA Zones", tone: "purple" },
      { label: "Clock / Stopwatch UI", sublabel: "tabular-nums <time>", tone: "cyan" },
      { label: "Preferences Store", sublabel: "Theme + Zones in localStorage", tone: "emerald" },
    ],
    databaseSchema: `-- OPTIONAL: Pure frontend project — no database is required for the core version.
-- Use this PostgreSQL schema only if you extend the app with synced user world-clock lists & alarms.

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE user_clock_preferences (
  user_id UUID PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  hour_format SMALLINT NOT NULL DEFAULT 24 CHECK (hour_format IN (12, 24)),
  theme VARCHAR(24) NOT NULL DEFAULT 'dark',
  show_seconds BOOLEAN NOT NULL DEFAULT TRUE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE saved_timezones (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  iana_zone VARCHAR(64) NOT NULL,
  label VARCHAR(64) NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  UNIQUE (user_id, iana_zone)
);

CREATE INDEX idx_saved_timezones_user ON saved_timezones (user_id, sort_order);`,
    apiDesign: [
      {
        method: "NONE",
        path: "N/A (Client-Side Core)",
        description:
          "No backend API required for core version. Time formatting, world clocks, and stopwatch timing run purely client-side using the browser clock and Intl API.",
        auth: "None",
        requestBody: "N/A",
        response: "N/A",
      },
      {
        method: "GET",
        path: "/api/clock/preferences (Optional Extension)",
        description: "Fetch the signed-in user's display preferences and pinned world time zones.",
        auth: "Bearer JWT / Session Cookie",
        requestBody: "None",
        response: '{ "hourFormat": 24, "theme": "dark", "showSeconds": true, "timezones": [{ "ianaZone": "Asia/Tokyo", "label": "Tokyo" }] }',
      },
      {
        method: "PUT",
        path: "/api/clock/preferences (Optional Extension)",
        description: "Update format, theme, and ordered list of saved time zones.",
        auth: "Bearer JWT / Session Cookie",
        requestBody: '{ "hourFormat": 12, "theme": "terminal", "showSeconds": true, "timezones": ["UTC", "America/New_York"] }',
        response: '{ "updated": true, "updatedAt": "2026-01-01T10:00:00Z" }',
      },
    ],
    frontendGuide:
      "Avoid blind `setInterval(fn, 1000)` which drifts over time; instead compute `const delay = 1000 - (Date.now() % 1000)` and schedule the next tick with `setTimeout`. For the stopwatch, track `accumulatedMs` and `startedAt = performance.now()` instead of incrementing a counter by 10ms per tick — that guarantees accuracy even when a tab is throttled. Apply `font-variant-numeric: tabular-nums` and avoid announcing every single second change via `aria-live='polite'` (announce only mode/timezone changes).",
    backendGuide:
      "No backend is needed for the core clock. In the optional sync extension, validate submitted `ianaZone` values against `Intl.supportedValuesOf('timeZone')` on the server before writing to PostgreSQL.",
    authGuide:
      "No authentication is required for the core app. If persisting user time zone dashboards remotely, protect `/api/clock/preferences` behind authenticated sessions scoped by `user_id`.",
    validationGuide:
      "Validate time zone strings with a safe helper calling `new Intl.DateTimeFormat('en-US', { timeZone })` inside `try/catch` before adding to the list, enforce a maximum of e.g. 8 pinned world clocks, and whitelist theme names against a fixed union.",
    testingGuide:
      "Use `vi.useFakeTimers()` in Vitest to test midnight rollover (`23:59:59 → 00:00:00`), noon/midnight AM-PM boundaries (`12:00 AM`, `12:00 PM`), leap year dates (`Feb 29, 2028`), DST-aware zones (`America/New_York` vs `UTC`), and stopwatch pause/resume accumulation accuracy.",
    deploymentGuide:
      "Run `npm run build` and host `dist/` on GitHub Pages, Netlify, or Vercel. Verify the app renders immediately without layout shift on mobile portrait and landscape screens.",
    githubGuide:
      "Commit incrementally (`feat: drift-free formatter`, `feat: world clock cards`, `feat: stopwatch with laps`, `test: fake-timer rollover specs`, `docs: add README`).",
    evaluationChecklist: [
      "Clock ticks align tightly with system seconds and never leak timers",
      "Digits stay horizontally rock-steady via tabular-nums",
      "12:00 AM and 12:00 PM format accurately in 12-hour mode",
      "World clock handles DST transitions cleanly using Intl.DateTimeFormat",
      "Stopwatch stays accurate even after switching browser tabs briefly",
      "No spammy aria-live announcements on every second tick",
    ],
    milestones: [
      {
        title: "Drift-Free Core & Formatting",
        whyItMatters: "Accurate timekeeping and DST-safe formatting are the foundation of any clock utility.",
        tasks: [
          "Implement timeFormat.ts using Intl.DateTimeFormat for 12h/24h and date readouts",
          "Schedule updates aligned to 1000 - (Date.now() % 1000)",
          "Use semantic <time> element and tabular-nums CSS",
        ],
      },
      {
        title: "World Clocks & Theme Switcher",
        whyItMatters: "Demonstrates real-world browser API usage and CSS custom property theming.",
        tasks: [
          "Add selector for pinning/removing IANA time zones",
          "Create Dark, Light, and Retro Terminal themes via CSS variables",
          "Persist preferences safely in localStorage",
        ],
      },
      {
        title: "Stopwatch Mode, Tests & Ship",
        whyItMatters: "Comparing Date.now() vs performance.now() teaches critical browser timing behavior.",
        tasks: [
          "Build stopwatch using monotonic performance.now() deltas and lap list",
          "Add Vitest specs with fake timers for rollover and DST cases",
          "Deploy static build and document features in README",
        ],
      },
    ],
  },

  {
    slug: "proj-responsive-landing-page",
    title: "Responsive Landing Page",
    level: "Beginner",
    category: "Frontend",
    estimatedHours: 8,
    problemStatement:
      "Many landing pages look polished on a 1440px laptop but break on 375px phones, ship unoptimized images that tank Core Web Vitals, or omit clear conversion hierarchy and accessibility.",
    objective:
      "Design and build a mobile-first, accessible SaaS/product landing page with semantic HTML, responsive Flexbox/Grid sections, smooth mobile navigation, validated newsletter/waitlist form, SEO/Open Graph metadata, and strong Lighthouse scores.",
    features: [
      "Sticky responsive header with accessible mobile hamburger drawer and focus management",
      "High-conversion hero section with clear value proposition, primary/secondary CTAs, and optimized visual",
      "Responsive feature grid and 'How It Works' 3-step section adapting from 1 to 3 columns",
      "Interactive pricing tier comparison with monthly/annual billing toggle",
      "Accessible FAQ accordion built with native `<details>`/`<summary>` or ARIA-compliant buttons",
      "Client-side validated waitlist/contact email form with clear success, error, and loading feedback",
      "SEO metadata, Open Graph preview tags, favicon, and Lighthouse >= 90 across Performance and Accessibility",
    ],
    techStack: [
      {
        technology: "HTML5 & Semantic Landmarks",
        reason: "Structured `<header>`, `<nav>`, `<main>`, `<section>`, and `<footer>` improve SEO and assistive technology navigation.",
      },
      {
        technology: "Tailwind CSS (or Modern CSS3)",
        reason: "Mobile-first breakpoint utilities make responsive layouts consistent and maintainable.",
      },
      {
        technology: "TypeScript (Vanilla or React/Next.js)",
        reason: "Minimal JS powers only interactive parts (menu drawer, pricing toggle, waitlist validation) for fast load speed.",
      },
      {
        technology: "Lighthouse & WebP/AVIF Assets",
        reason: "Measures Largest Contentful Paint (LCP), Cumulative Layout Shift (CLS), and accessibility contrast.",
      },
    ],
    prerequisites: [
      "HTML semantics, forms, and meta tags",
      "CSS Flexbox, CSS Grid, and mobile-first media queries",
      "Responsive image attributes (`srcset`, `width`, `height`, `loading='lazy'`)",
      "Basic DOM event handling for nav drawer and form validation",
    ],
    installSteps: [
      "npx create-next-app@latest landing-page --typescript --tailwind --eslint",
      "cd landing-page",
      "npm run dev",
    ],
    folderStructure: `landing-page/
├── public/
│   ├── og-image.png
│   └── images/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── data/
│   │   └── content.ts
│   └── components/
│       ├── Navbar.tsx
│       ├── Hero.tsx
│       ├── Features.tsx
│       ├── Pricing.tsx
│       ├── FaqAccordion.tsx
│       ├── WaitlistForm.tsx
│       └── Footer.tsx
└── package.json`,
    architectureNodes: [
      { label: "Mobile / Desktop", sublabel: "320px to 1440px+", tone: "blue" },
      { label: "CDN Edge", sublabel: "Static HTML + WebP", tone: "cyan" },
      { label: "Semantic UI Layer", sublabel: "SEO + OG + Landmarks", tone: "purple" },
      { label: "Waitlist API (Opt.)", sublabel: "POST /api/waitlist", tone: "emerald" },
    ],
    databaseSchema: `-- OPTIONAL: Pure frontend project — core version runs fully statically (form simulates submit).
-- Use this PostgreSQL schema if you store real waitlist signups or contact inquiries.

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE waitlist_signups (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) NOT NULL UNIQUE,
  full_name VARCHAR(120),
  source VARCHAR(64) NOT NULL DEFAULT 'landing_hero',
  consent_marketing BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_waitlist_created_at ON waitlist_signups (created_at DESC);`,
    apiDesign: [
      {
        method: "NONE",
        path: "N/A (Client-Side Core)",
        description:
          "No backend API required for core version. All marketing sections render statically and the waitlist form demonstrates client-side validation with a simulated confirmation state.",
        auth: "None",
        requestBody: "N/A",
        response: "N/A",
      },
      {
        method: "POST",
        path: "/api/waitlist (Optional Extension)",
        description: "Validate, deduplicate, and store an email signup with basic IP rate limiting.",
        auth: "Public (rate-limited + honeypot anti-spam)",
        requestBody: '{ "email": "dev@example.com", "fullName": "Alex Rivera", "source": "pricing_cta" }',
        response: '{ "status": "subscribed", "message": "You are on the waitlist!" }',
      },
    ],
    frontendGuide:
      "Design mobile-first starting at 375px with zero horizontal overflow (`overflow-x` check). Reserve explicit `width` and `height` (or aspect-ratio classes) on every image and hero mockup to keep CLS near 0. Use a single `<h1>` per page with logical heading order (`h1 → h2 → h3`). Keep interactive JS minimal: close the mobile menu on `Escape`, link click, or viewport resize past desktop breakpoint.",
    backendGuide:
      "No backend is required for the static core landing page. If enabling real waitlist signups, add a Next.js Route Handler (or serverless function) that validates email format, checks a hidden honeypot field against bots, handles PostgreSQL unique-constraint (`23505`) gracefully as an idempotent success, and applies simple rate limiting.",
    authGuide:
      "Public marketing pages require no authentication. If you later add an internal dashboard to view/export `waitlist_signups`, protect it with strong admin authentication and never expose subscriber emails on public routes.",
    validationGuide:
      "Validate email syntax using both HTML5 `type='email' required` and a JavaScript/Zod check before submission, trim whitespace, show inline error messages linked via `aria-describedby`, and prevent double-submission while loading.",
    testingGuide:
      "Test viewports at 320px, 375px, 768px, 1024px, and 1440px in DevTools. Run Lighthouse (mobile preset) targeting Performance >= 90, Accessibility >= 95, Best Practices >= 95, and SEO >= 95. Verify keyboard tab order across nav drawer, pricing toggle, FAQ accordions, and waitlist form.",
    deploymentGuide:
      "Deploy to Vercel, Netlify, or Cloudflare Pages connected to GitHub. Verify `og-image.png` resolves properly with absolute URL metadata and test the live site on a real phone.",
    githubGuide:
      "Keep content separate from layout (`src/data/content.ts`). Commit per section (`feat: responsive navbar drawer`, `feat: hero and features grid`, `feat: pricing toggle and FAQ`, `perf: optimize hero image and SEO meta`). Include a Lighthouse screenshot in README.md.",
    evaluationChecklist: [
      "Zero horizontal scrolling at 320px and 375px widths",
      "Single h1, proper landmark elements, and logical heading hierarchy",
      "All images have explicit dimensions/aspect ratios and meaningful alt text",
      "Color contrast >= 4.5:1 on body copy, buttons, and footer links",
      "Waitlist form validates bad emails cleanly and handles duplicate submissions",
      "Lighthouse mobile Performance and Accessibility scores >= 90",
    ],
    milestones: [
      {
        title: "Structure, Content & Mobile Layout",
        whyItMatters: "Building mobile-first avoids awkward desktop-to-phone hacks and clarifies messaging hierarchy.",
        tasks: [
          "Write product copy, tiers, and FAQs inside src/data/content.ts",
          "Build semantic layout shell with Header, Main sections, and Footer",
          "Style single-column mobile layout verifying 375px width first",
        ],
      },
      {
        title: "Responsive Grid & Interactive Controls",
        whyItMatters: "Deliberate interactions make the page feel like a real shipped product rather than a flat poster.",
        tasks: [
          "Add tablet/desktop Grid layouts for features and pricing cards",
          "Implement accessible mobile nav drawer and monthly/annual pricing toggle",
          "Build FAQ accordion and validated waitlist email form",
        ],
      },
      {
        title: "Performance, SEO & Deploy",
        whyItMatters: "Speed, accessibility, and link previews determine real-world conversion and recruiter impression.",
        tasks: [
          "Optimize images, add Open Graph tags, and run Lighthouse audit",
          "Fix contrast, focus-ring, or CLS issues discovered in audit",
          "Deploy over HTTPS and verify on mobile device",
        ],
      },
    ],
  },

  // =========================================================================
  // INTERMEDIATE PROJECTS (4)
  // =========================================================================
  {
    slug: "proj-blog-application",
    title: "Blog Application",
    level: "Intermediate",
    category: "Full-Stack",
    estimatedHours: 24,
    problemStatement:
      "Publishing technical or editorial articles requires clean authoring, SEO-friendly slugs, reliable draft/published workflows, safe rich content rendering without XSS vulnerabilities, and fast paginated discovery by tag.",
    objective:
      "Build a full-stack publishing platform where authenticated authors draft, edit, publish, and tag Markdown posts, while readers browse paginated articles, search by keyword/tag, and leave moderated comments.",
    features: [
      "Public SEO-friendly article pages routed by unique URL slug (`/posts/:slug`) with dynamic metadata",
      "Markdown authoring editor with live sanitized preview (preventing stored XSS)",
      "Draft, Published, and Archived post lifecycle states controlled by the author",
      "Many-to-many tagging system with tag filter pages and full-text search",
      "Cursor or offset pagination on the homepage and search results",
      "Authenticated reader commenting with owner-only edit/delete and author moderation",
      "Estimated reading time calculation and responsive typography tuned for long-form readability",
    ],
    techStack: [
      {
        technology: "Next.js (App Router) + TypeScript",
        reason: "Server Components deliver SEO-ready HTML and fast TTFB while Route Handlers expose clean REST APIs.",
      },
      {
        technology: "PostgreSQL + Prisma ORM",
        reason: "Strong relational integrity for posts, tags, users, and comments with type-safe queries and migrations.",
      },
      {
        technology: "Tailwind CSS (@tailwindcss/typography)",
        reason: "Consistent, readable prose styling for rendered Markdown headings, lists, blockquotes, and code blocks.",
      },
      {
        technology: "Zod + DOMPurify / remark-rehype",
        reason: "Validates API payloads rigorously and strips unsafe HTML/script tags from rendered Markdown.",
      },
      {
        technology: "Auth.js / HttpOnly JWT Sessions",
        reason: "Protects authoring and comment mutations without exposing tokens to client-side JavaScript.",
      },
    ],
    prerequisites: [
      "REST API design, HTTP status codes, and pagination",
      "Relational SQL modeling (1:N and M:N join tables)",
      "Authentication basics and XSS prevention",
      "React/Next.js dynamic routes and form validation",
    ],
    installSteps: [
      "npx create-next-app@latest dev-blog --typescript --tailwind --app",
      "cd dev-blog",
      "npm install prisma @prisma/client zod bcryptjs marked isomorphic-dompurify",
      "npx prisma init",
      "npx prisma migrate dev --name init",
      "npm run dev",
    ],
    folderStructure: `dev-blog/
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
└── src/
    ├── app/
    │   ├── page.tsx
    │   ├── posts/[slug]/page.tsx
    │   ├── studio/
    │   │   ├── page.tsx
    │   │   └── [id]/edit/page.tsx
    │   └── api/
    │       ├── posts/route.ts
    │       ├── posts/[slug]/route.ts
    │       ├── posts/[slug]/comments/route.ts
    │       └── auth/[...nextauth]/route.ts
    ├── components/
    │   ├── MarkdownEditor.tsx
    │   ├── PostCard.tsx
    │   ├── TagFilter.tsx
    │   └── CommentSection.tsx
    └── lib/
        ├── db.ts
        ├── auth.ts
        ├── markdown.ts
        └── validators.ts`,
    architectureNodes: [
      { label: "Reader / Author", sublabel: "SSR Pages + Editor UI", tone: "blue" },
      { label: "Next.js Server", sublabel: "RSC + REST API + Zod", tone: "purple" },
      { label: "Auth & Sanitizer", sublabel: "Sessions + XSS Guard", tone: "cyan" },
      { label: "PostgreSQL", sublabel: "Posts, Tags & Comments", tone: "emerald" },
    ],
    databaseSchema: `CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  display_name VARCHAR(100) NOT NULL,
  role VARCHAR(20) NOT NULL DEFAULT 'reader'
    CHECK (role IN ('reader', 'author', 'admin')),
  bio TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  author_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  slug VARCHAR(180) NOT NULL UNIQUE,
  title VARCHAR(200) NOT NULL CHECK (char_length(trim(title)) >= 3),
  excerpt VARCHAR(320) NOT NULL,
  content_md TEXT NOT NULL,
  cover_image_url TEXT,
  status VARCHAR(16) NOT NULL DEFAULT 'draft'
    CHECK (status IN ('draft', 'published', 'archived')),
  reading_time_min SMALLINT NOT NULL DEFAULT 1 CHECK (reading_time_min >= 1),
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE tags (
  id SERIAL PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE,
  slug VARCHAR(60) NOT NULL UNIQUE
);

CREATE TABLE post_tags (
  post_id UUID NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  tag_id INTEGER NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (post_id, tag_id)
);

CREATE TABLE comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id UUID NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  body TEXT NOT NULL CHECK (char_length(trim(body)) BETWEEN 2 AND 2000),
  is_hidden BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_posts_status_published ON posts (status, published_at DESC);
CREATE INDEX idx_posts_author_status ON posts (author_id, status);
CREATE INDEX idx_post_tags_tag ON post_tags (tag_id);
CREATE INDEX idx_comments_post_created ON comments (post_id, created_at ASC);`,
    apiDesign: [
      {
        method: "GET",
        path: "/api/posts",
        description: "Fetch paginated published posts with optional tag slug and search query.",
        auth: "Public",
        requestBody: "None (?page=1&limit=10&tag=typescript&q=hooks)",
        response: '{ "items": [{ "id": "uuid", "slug": "mastering-ts", "title": "...", "tags": ["typescript"] }], "total": 42, "page": 1 }',
      },
      {
        method: "GET",
        path: "/api/posts/:slug",
        description: "Fetch full article details and tags; draft posts return 404 unless requester is the author or admin.",
        auth: "Public for published; Author/Admin for drafts",
        requestBody: "None",
        response: '{ "id": "uuid", "slug": "mastering-ts", "contentMd": "...", "author": { "displayName": "Maya" }, "readingTimeMin": 6 }',
      },
      {
        method: "POST",
        path: "/api/posts",
        description: "Create a new blog post draft or published article with normalized tags.",
        auth: "Authenticated (author or admin)",
        requestBody: '{ "title": "Intro to Indexes", "contentMd": "## Why...", "status": "draft", "tags": ["postgresql", "backend"] }',
        response: '{ "id": "uuid", "slug": "intro-to-indexes", "status": "draft", "createdAt": "..." }',
      },
      {
        method: "PATCH",
        path: "/api/posts/:slug",
        description: "Update article content, tags, or publish status (author/admin only).",
        auth: "Authenticated (post owner or admin)",
        requestBody: '{ "status": "published" }',
        response: '{ "id": "uuid", "slug": "intro-to-indexes", "status": "published", "publishedAt": "..." }',
      },
      {
        method: "POST",
        path: "/api/posts/:slug/comments",
        description: "Append a new comment to a published article.",
        auth: "Authenticated (any role)",
        requestBody: '{ "body": "Great explanation of B-tree indexes!" }',
        response: '{ "id": "uuid", "body": "...", "user": { "displayName": "Sam" }, "createdAt": "..." }',
      },
      {
        method: "DELETE",
        path: "/api/comments/:id",
        description: "Delete a comment owned by the requester, or moderate as admin/post author.",
        auth: "Authenticated (owner, post author, or admin)",
        requestBody: "None",
        response: '{ "deleted": true }',
      },
    ],
    frontendGuide:
      "Render public article pages as Server Components for fast SEO indexing and call `generateMetadata()` for per-post Open Graph tags. Keep the Markdown editor split-pane with live sanitized preview. Display explicit draft badges inside `/studio` and confirm before deleting or unpublishing an article.",
    backendGuide:
      "Generate URL-safe slugs on the server (append a short suffix on unique collision rather than throwing a raw 500). Compute `reading_time_min` server-side from word count (~200 wpm). Always sanitize Markdown output with DOMPurify before returning/rendering HTML. Wrap post + tag upsert logic inside a single database transaction.",
    authGuide:
      "Store passwords with bcrypt (cost >= 10) or Argon2id and use HttpOnly, Secure, SameSite=Lax cookies for sessions. Enforce role and ownership checks inside every mutation handler — never trust a client-supplied `authorId`. Return `404` (not `403`) for unpublished drafts requested by non-owners to avoid leaking draft existence.",
    validationGuide:
      "Validate title (3–200 chars), excerpt (<= 320 chars), Markdown body (<= 100 KB), tag array (max 5 tags, lowercase alphanumeric slugs), cover image URLs (allow `https:` only — block `javascript:`), and comment body (2–2000 chars) using Zod on both client and server.",
    testingGuide:
      "Test slug collision handling, XSS payload stripping (`<script>`, `onerror=`), draft visibility authorization (anonymous vs other user vs owner), pagination boundaries, and comment deletion authorization using Vitest + Supertest or Playwright E2E.",
    deploymentGuide:
      "Provision a managed PostgreSQL database (Neon, Supabase, or Railway), run `npx prisma migrate deploy` as part of release, set `DATABASE_URL` and `SESSION_SECRET` environment variables, and deploy Next.js to Vercel or Render.",
    githubGuide:
      "Include `prisma/seed.ts` with 2 sample authors, 6 realistic articles, and tags so reviewers can boot locally fast. Never commit `.env`. Document API routes and test credentials in README.md.",
    evaluationChecklist: [
      "Malicious HTML/JS inside Markdown or comments is stripped completely",
      "Draft articles cannot be accessed by anonymous visitors or other users",
      "Duplicate post titles resolve to unique slugs without crashing",
      "Tag filtering and pagination return accurate totals and results",
      "Dynamic SEO meta tags appear in page source on `/posts/:slug`",
      "All database mutations enforce ownership and role checks server-side",
    ],
    milestones: [
      {
        title: "Database Schema & Seed Data",
        whyItMatters: "Proper relational modeling of posts, tags, and comments avoids painful schema migrations later.",
        tasks: [
          "Write Prisma schema matching users, posts, tags, post_tags, and comments",
          "Add indexes on status/published_at and post comments",
          "Create seed script with realistic Markdown articles and tags",
        ],
      },
      {
        title: "REST API & Auth Guards",
        whyItMatters: "Server-side validation, slug generation, and XSS sanitization protect both readers and authors.",
        tasks: [
          "Build paginated GET/POST/PATCH/DELETE handlers for posts",
          "Add server-side Zod validation, slugifier, and reading-time calculator",
          "Protect draft visibility and mutation routes with role/owner checks",
        ],
      },
      {
        title: "Reader Experience & Studio UI",
        whyItMatters: "Polished typography and live Markdown preview make the platform genuinely enjoyable to use.",
        tasks: [
          "Build public homepage with tag filters, search, and pagination",
          "Build SSR article page with sanitized Markdown rendering and SEO meta",
          "Create Author Studio with split-pane editor and draft/publish toggle",
        ],
      },
      {
        title: "Comments, Testing & Deployment",
        whyItMatters: "End-to-end verification of security and UX proves production readiness.",
        tasks: [
          "Implement authenticated comment creation and moderated deletion",
          "Test XSS stripping and authorization rules",
          "Deploy app + PostgreSQL DB over HTTPS with seeded demo data",
        ],
      },
    ],
  },

  {
    slug: "proj-authentication-system",
    title: "Authentication System",
    level: "Intermediate",
    category: "Backend & Security",
    estimatedHours: 22,
    problemStatement:
      "Home-grown authentication is one of the top sources of critical vulnerabilities: plaintext passwords, stolen long-lived JWTs in localStorage, missing refresh-token rotation, email enumeration, and brute-force abuse.",
    objective:
      "Engineer a secure, reusable authentication service supporting Argon2id password hashing, short-lived access tokens + rotating HttpOnly refresh tokens, email verification, password reset flows, CSRF/rate-limit defenses, and active session management.",
    features: [
      "User registration with email uniqueness normalization and Argon2id/bcrypt password hashing",
      "Login issuing short-lived access tokens (15m) and rotating opaque refresh tokens in HttpOnly cookies",
      "Refresh-token reuse detection that immediately revokes the entire compromised token family",
      "Single-use, time-limited email verification tokens stored as SHA-256 hashes",
      "Enumeration-safe forgot-password and reset-password workflow (identical responses for known/unknown emails)",
      "Active sessions dashboard letting users view devices/IPs and revoke individual or all sessions",
      "Account lockout / sliding-window rate limiting plus append-only security audit log",
    ],
    techStack: [
      {
        technology: "Node.js + Express (or Fastify) + TypeScript",
        reason: "Explicit middleware pipeline makes cookie handling, rate limiting, and token verification transparent to learn.",
      },
      {
        technology: "PostgreSQL",
        reason: "ACID transactions guarantee atomic refresh-token rotation and single-use reset token consumption.",
      },
      {
        technology: "argon2 (or bcrypt)",
        reason: "Memory-hard Argon2id hashing resists GPU cracking far better than fast hashes like SHA-256.",
      },
      {
        technology: "Zod",
        reason: "Enforces strict password complexity, email normalization, and token payload schemas.",
      },
      {
        technology: "Vitest + Supertest",
        reason: "Automates critical security tests (reuse detection, expired tokens, brute-force 429s, timing/enumeration parity).",
      },
    ],
    prerequisites: [
      "HTTP cookies (HttpOnly, Secure, SameSite) and CORS credentials",
      "Hashing vs encryption vs signing (Argon2, SHA-256, JWT)",
      "SQL transactions and indexing",
      "Express/Node middleware and environment secrets",
    ],
    installSteps: [
      "mkdir auth-system && cd auth-system && npm init -y",
      "npm install express pg argon2 jsonwebtoken zod cookie-parser express-rate-limit helmet cors dotenv",
      "npm install -D typescript tsx @types/express @types/node @types/pg @types/jsonwebtoken @types/cookie-parser vitest supertest",
      "npx tsc --init",
      "npm run dev",
    ],
    folderStructure: `auth-system/
├── sql/
│   └── 001_init.sql
├── src/
│   ├── server.ts
│   ├── config/
│   │   └── env.ts
│   ├── db/
│   │   └── pool.ts
│   ├── middleware/
│   │   ├── requireAuth.ts
│   │   └── rateLimiters.ts
│   ├── modules/
│   │   └── auth/
│   │       ├── auth.routes.ts
│   │       ├── auth.service.ts
│   │       ├── auth.schemas.ts
│   │       └── tokens.ts
│   └── utils/
│       └── mailer.ts
└── tests/
    └── auth.integration.test.ts`,
    architectureNodes: [
      { label: "Web Client", sublabel: "HttpOnly Cookie + Access JWT", tone: "blue" },
      { label: "Security Middleware", sublabel: "Helmet + Rate Limit + CORS", tone: "cyan" },
      { label: "Auth Service", sublabel: "Argon2id + Token Rotation", tone: "purple" },
      { label: "PostgreSQL", sublabel: "Users, Sessions & Audit Log", tone: "emerald" },
    ],
    databaseSchema: `CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  full_name VARCHAR(120) NOT NULL,
  role VARCHAR(24) NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  email_verified_at TIMESTAMPTZ,
  failed_login_attempts INTEGER NOT NULL DEFAULT 0,
  locked_until TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE refresh_tokens (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  family_id UUID NOT NULL,
  token_hash CHAR(64) NOT NULL UNIQUE,
  user_agent VARCHAR(255),
  ip_address INET,
  expires_at TIMESTAMPTZ NOT NULL,
  revoked_at TIMESTAMPTZ,
  replaced_by_id UUID REFERENCES refresh_tokens(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE one_time_tokens (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  purpose VARCHAR(24) NOT NULL CHECK (purpose IN ('verify_email', 'reset_password')),
  token_hash CHAR(64) NOT NULL UNIQUE,
  expires_at TIMESTAMPTZ NOT NULL,
  used_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE auth_audit_logs (
  id BIGSERIAL PRIMARY KEY,
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  event_type VARCHAR(48) NOT NULL,
  ip_address INET,
  user_agent VARCHAR(255),
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_refresh_user_active ON refresh_tokens (user_id) WHERE revoked_at IS NULL;
CREATE INDEX idx_refresh_family ON refresh_tokens (family_id);
CREATE INDEX idx_ott_user_purpose ON one_time_tokens (user_id, purpose) WHERE used_at IS NULL;
CREATE INDEX idx_audit_user_created ON auth_audit_logs (user_id, created_at DESC);`,
    apiDesign: [
      {
        method: "POST",
        path: "/api/auth/register",
        description: "Register a new account, hash password with Argon2id, and dispatch verification email.",
        auth: "Public (rate-limited)",
        requestBody: '{ "email": "ada@example.com", "password": "StrongPassword!99", "fullName": "Ada Lovelace" }',
        response: '{ "message": "Account created. Please verify your email." }',
      },
      {
        method: "POST",
        path: "/api/auth/login",
        description: "Verify credentials, record audit log, return access token and set HttpOnly refresh cookie.",
        auth: "Public (strict rate limit + lockout)",
        requestBody: '{ "email": "ada@example.com", "password": "StrongPassword!99" }',
        response: '{ "accessToken": "eyJ...", "user": { "id": "uuid", "email": "ada@example.com", "role": "user" } }',
      },
      {
        method: "POST",
        path: "/api/auth/refresh",
        description: "Rotate refresh token inside a DB transaction; revoke entire family on reuse.",
        auth: "HttpOnly refresh cookie",
        requestBody: "None (cookie: refresh_token)",
        response: '{ "accessToken": "eyJ..." }',
      },
      {
        method: "POST",
        path: "/api/auth/logout",
        description: "Revoke the active refresh token family and clear the cookie.",
        auth: "HttpOnly refresh cookie",
        requestBody: "None",
        response: '{ "loggedOut": true }',
      },
      {
        method: "POST",
        path: "/api/auth/forgot-password",
        description: "Create hashed reset token (if user exists) and always return identical 200 message.",
        auth: "Public (rate-limited)",
        requestBody: '{ "email": "ada@example.com" }',
        response: '{ "message": "If that email is registered, a reset link has been sent." }',
      },
      {
        method: "POST",
        path: "/api/auth/reset-password",
        description: "Atomically consume reset token, update Argon2id hash, and revoke all existing refresh sessions.",
        auth: "Single-use reset token",
        requestBody: '{ "token": "raw-hex-token", "newPassword": "NewStrongPassword!42" }',
        response: '{ "message": "Password updated. Please sign in again." }',
      },
      {
        method: "GET",
        path: "/api/auth/sessions",
        description: "List active non-revoked sessions for the signed-in user.",
        auth: "Bearer Access JWT",
        requestBody: "None",
        response: '{ "sessions": [{ "id": "uuid", "userAgent": "Chrome/130", "ipAddress": "203.0.113.10", "createdAt": "..." }] }',
      },
      {
        method: "DELETE",
        path: "/api/auth/sessions/:id",
        description: "Revoke a specific refresh token family owned by the current user.",
        auth: "Bearer Access JWT",
        requestBody: "None",
        response: '{ "revoked": true }',
      },
    ],
    frontendGuide:
      "Store the short-lived access JWT strictly in React/JS memory — NEVER in `localStorage`. On page reload, silently call `POST /api/auth/refresh` (with `credentials: 'include'`) to bootstrap the session. Add a single-flight mutex on the fetch interceptor so concurrent 401 responses trigger only one refresh call instead of accidentally triggering reuse-detection revocation.",
    backendGuide:
      "Never store raw refresh, verification, or reset tokens in PostgreSQL — generate 32 random bytes (`crypto.randomBytes(32).toString('hex')`), email/cookie the raw value, and store only `SHA-256(raw)`. Wrap token rotation in `BEGIN ... SELECT ... FOR UPDATE ... COMMIT`. When `revoked_at IS NOT NULL` is encountered on refresh, immediately revoke every row with the same `family_id` and log a `REFRESH_REUSE_DETECTED` security event.",
    authGuide:
      "This project IS the auth layer: set cookie flags `HttpOnly`, `Secure` (in production), `SameSite=Lax` (or `Strict`), and `Path=/api/auth`. Sign access JWTs with a strong random secret (>= 256 bits) and always pin `algorithms: ['HS256']` (or RS256/EdDSA) during verification. Check `email_verified_at` before allowing sensitive actions.",
    validationGuide:
      "Lowercase and trim emails before lookup/insert. Enforce passwords between 12 and 128 characters (blocking known common passwords rather than forcing clunky symbols only). Validate all secrets exist at boot via Zod (`env.ts`) so the server fails fast instead of starting insecurely.",
    testingGuide:
      "Write integration tests verifying: password hash is never plaintext or returned in JSON, wrong password returns 401 with generic error, 5+ rapid failures trigger lockout/429, rotating a refresh token invalidates the old token, reusing an old token kills the entire family, password reset revokes all sessions, and unknown email on forgot-password returns the exact same status/body.",
    deploymentGuide:
      "Deploy behind HTTPS (required for `Secure` cookies) on Render/Fly.io/Railway with managed PostgreSQL. Configure exact CORS `origin` (never `*` with `credentials: true`), connect an email provider like Resend/Postmark for real tokens, and schedule periodic cleanup of expired tokens.",
    githubGuide:
      "Include an architecture sequence diagram of login + rotation + reuse detection in README.md. Commit a `.env.example` with placeholder keys only and document every security decision clearly.",
    evaluationChecklist: [
      "Zero passwords or raw opaque tokens stored in the database",
      "Access token stored in memory only; refresh token in HttpOnly Secure cookie",
      "Reusing an already-rotated refresh token revokes the entire session family",
      "Password reset invalidates all active sessions atomically",
      "Forgot-password and login endpoints prevent email enumeration",
      "Strict CORS origin, Helmet headers, and rate limits active on auth routes",
    ],
    milestones: [
      {
        title: "Database, Hashing & Register/Login",
        whyItMatters: "Solid storage and hashing eliminate the most damaging credential-leak risks immediately.",
        tasks: [
          "Apply PostgreSQL schema for users, refresh_tokens, one_time_tokens, and auth_audit_logs",
          "Add Zod env validation, Helmet, CORS, and Argon2id password helper",
          "Implement /register and /login with failed-attempt lockout",
        ],
      },
      {
        title: "Refresh Rotation & Reuse Detection",
        whyItMatters: "Rotating tokens with family tracking neutralizes stolen refresh cookies safely.",
        tasks: [
          "Implement transactional /refresh endpoint using SELECT ... FOR UPDATE",
          "Trigger family-wide revocation and audit event on token reuse",
          "Implement /logout and /sessions listing + revocation",
        ],
      },
      {
        title: "Email Verification & Password Reset",
        whyItMatters: "Account recovery flows are frequently weaker than login and must stay single-use and enumeration-safe.",
        tasks: [
          "Implement hashed single-use token generator and mailer abstraction",
          "Build /verify-email, /forgot-password, and transactional /reset-password",
          "Revoke all user sessions automatically after password change",
        ],
      },
      {
        title: "Integration Tests & Demo Client",
        whyItMatters: "Automated attack-scenario tests prove your defenses actually fire under pressure.",
        tasks: [
          "Write Supertest suite covering reuse detection, lockouts, and enumeration parity",
          "Build minimal client demo showing silent refresh with single-flight lock",
          "Deploy over HTTPS and publish threat-model notes in README",
        ],
      },
    ],
  },

  {
    slug: "proj-employee-management-portal",
    title: "Employee Management Portal",
    level: "Intermediate",
    category: "Full-Stack",
    estimatedHours: 28,
    problemStatement:
      "Growing teams lose visibility into org structure, department headcount, and leave requests when records live across disconnected spreadsheets with no role boundaries or audit history.",
    objective:
      "Build an internal HR portal with role-based access (Employee, Manager, HR Admin), searchable/paginated employee directory, department hierarchy management, leave-request approval workflows, and audit logging of sensitive HR changes.",
    features: [
      "Role-based views: Employees edit limited self-profile; Managers approve team leave; HR Admins manage all records",
      "Searchable, filterable (department, status, role), and server-paginated employee directory",
      "Department management with headcount rollups and assigned department head",
      "Self-service leave request submission with date validation and overlap detection",
      "Manager/HR approval queue with approve/reject actions, comments, and balance deduction",
      "Soft-delete / offboarding status (`active`, `on_leave`, `terminated`) preserving historical audit data",
      "Audit trail recording who changed salary bands, titles, departments, or leave statuses",
      "CSV export of filtered directory records (restricted to HR Admin)",
    ],
    techStack: [
      {
        technology: "Next.js + TypeScript",
        reason: "Full-stack app with clean separation of Server Components, API Route Handlers, and typed forms.",
      },
      {
        technology: "PostgreSQL + Prisma ORM",
        reason: "Models self-referencing manager trees, department FKs, and atomic leave-balance transactions reliably.",
      },
      {
        technology: "Tailwind CSS + TanStack Table",
        reason: "Handles complex sorting, pagination, column visibility, and responsive data tables cleanly.",
      },
      {
        technology: "Zod + React Hook Form",
        reason: "Validates nested onboarding forms, date ranges, and salary/status updates consistently.",
      },
      {
        technology: "Recharts",
        reason: "Displays concise department headcount and leave-utilization charts on the HR overview.",
      },
    ],
    prerequisites: [
      "Role-Based Access Control (RBAC) design",
      "Self-referencing foreign keys and SQL aggregations (GROUP BY, COUNT)",
      "Multi-step CRUD forms and server-side table pagination",
      "Database transactions for state transitions",
    ],
    installSteps: [
      "npx create-next-app@latest employee-portal --typescript --tailwind --app",
      "cd employee-portal",
      "npm install prisma @prisma/client @tanstack/react-table react-hook-form @hookform/resolvers zod bcryptjs recharts",
      "npx prisma init",
      "npx prisma migrate dev --name init",
      "npm run dev",
    ],
    folderStructure: `employee-portal/
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
└── src/
    ├── app/
    │   ├── (dashboard)/
    │   │   ├── overview/page.tsx
    │   │   ├── employees/page.tsx
    │   │   ├── employees/[id]/page.tsx
    │   │   ├── departments/page.tsx
    │   │   ├── leave/page.tsx
    │   │   └── audit/page.tsx
    │   └── api/
    │       ├── employees/route.ts
    │       ├── employees/[id]/route.ts
    │       ├── departments/route.ts
    │       ├── leave-requests/route.ts
    │       └── leave-requests/[id]/decision/route.ts
    ├── components/
    │   ├── EmployeeTable.tsx
    │   ├── LeaveRequestForm.tsx
    │   └── ApprovalQueue.tsx
    └── lib/
        ├── rbac.ts
        ├── audit.ts
        └── validators.ts`,
    architectureNodes: [
      { label: "HR / Manager UI", sublabel: "TanStack Table + Forms", tone: "blue" },
      { label: "RBAC Policy Layer", sublabel: "Employee/Manager/Admin", tone: "purple" },
      { label: "Domain Services", sublabel: "Leave TX + Audit Writer", tone: "cyan" },
      { label: "PostgreSQL", sublabel: "Employees, Depts & Logs", tone: "emerald" },
    ],
    databaseSchema: `CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE departments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(100) NOT NULL UNIQUE,
  code VARCHAR(20) NOT NULL UNIQUE,
  budget_cents BIGINT CHECK (budget_cents IS NULL OR budget_cents >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE employees (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  employee_code VARCHAR(24) NOT NULL UNIQUE,
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  full_name VARCHAR(120) NOT NULL,
  job_title VARCHAR(100) NOT NULL,
  department_id UUID NOT NULL REFERENCES departments(id) ON DELETE RESTRICT,
  manager_id UUID REFERENCES employees(id) ON DELETE SET NULL,
  role VARCHAR(20) NOT NULL DEFAULT 'employee'
    CHECK (role IN ('employee', 'manager', 'hr_admin')),
  employment_status VARCHAR(20) NOT NULL DEFAULT 'active'
    CHECK (employment_status IN ('active', 'on_leave', 'terminated')),
  hire_date DATE NOT NULL,
  annual_leave_balance SMALLINT NOT NULL DEFAULT 20 CHECK (annual_leave_balance >= 0),
  salary_cents BIGINT CHECK (salary_cents IS NULL OR salary_cents >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE leave_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  employee_id UUID NOT NULL REFERENCES employees(id) ON DELETE CASCADE,
  leave_type VARCHAR(20) NOT NULL CHECK (leave_type IN ('annual', 'sick', 'unpaid')),
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  days_requested SMALLINT NOT NULL CHECK (days_requested > 0),
  reason TEXT,
  status VARCHAR(16) NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending', 'approved', 'rejected', 'cancelled')),
  reviewer_id UUID REFERENCES employees(id) ON DELETE SET NULL,
  reviewer_note TEXT,
  reviewed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CHECK (end_date >= start_date)
);

CREATE TABLE hr_audit_logs (
  id BIGSERIAL PRIMARY KEY,
  actor_id UUID NOT NULL REFERENCES employees(id) ON DELETE RESTRICT,
  entity_type VARCHAR(40) NOT NULL,
  entity_id UUID NOT NULL,
  action VARCHAR(40) NOT NULL,
  changes_json JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_employees_dept_status ON employees (department_id, employment_status);
CREATE INDEX idx_employees_manager ON employees (manager_id);
CREATE INDEX idx_leave_employee_status ON leave_requests (employee_id, status);
CREATE INDEX idx_leave_dates ON leave_requests (start_date, end_date);
CREATE INDEX idx_hr_audit_entity ON hr_audit_logs (entity_type, entity_id, created_at DESC);`,
    apiDesign: [
      {
        method: "GET",
        path: "/api/employees",
        description: "Server-paginated directory filtered by department, status, and keyword; hides salary_cents for non-HR roles.",
        auth: "Authenticated (column-level projection by role)",
        requestBody: "None (?q=patel&departmentId=uuid&status=active&page=1&limit=20)",
        response: '{ "items": [{ "id": "uuid", "fullName": "Riya Patel", "jobTitle": "Backend Engineer", "department": "Engineering" }], "total": 64 }',
      },
      {
        method: "POST",
        path: "/api/employees",
        description: "Onboard a new employee and write an audit entry.",
        auth: "hr_admin only",
        requestBody: '{ "fullName": "Jon Lee", "email": "jon@corp.test", "departmentId": "uuid", "jobTitle": "QA Engineer", "hireDate": "2026-03-01", "role": "employee" }',
        response: '{ "id": "uuid", "employeeCode": "EMP-1042", "employmentStatus": "active" }',
      },
      {
        method: "PATCH",
        path: "/api/employees/:id",
        description: "Update employee record; HR edits all fields, employee edits only safe self-profile fields.",
        auth: "hr_admin (full) or self (restricted fields)",
        requestBody: '{ "jobTitle": "Senior Backend Engineer", "departmentId": "uuid" }',
        response: '{ "id": "uuid", "updatedAt": "2026-03-10T09:00:00Z" }',
      },
      {
        method: "POST",
        path: "/api/leave-requests",
        description: "Submit a leave request after checking overlapping active requests and balance.",
        auth: "Authenticated (self)",
        requestBody: '{ "leaveType": "annual", "startDate": "2026-04-10", "endDate": "2026-04-14", "reason": "Family trip" }',
        response: '{ "id": "uuid", "daysRequested": 3, "status": "pending" }',
      },
      {
        method: "POST",
        path: "/api/leave-requests/:id/decision",
        description: "Approve or reject a pending request; approval deducts balance inside a DB transaction.",
        auth: "hr_admin or direct manager of requester",
        requestBody: '{ "decision": "approved", "reviewerNote": "Enjoy your time off!" }',
        response: '{ "id": "uuid", "status": "approved", "remainingBalance": 17 }',
      },
      {
        method: "GET",
        path: "/api/audit-logs",
        description: "Inspect paginated HR change history.",
        auth: "hr_admin only",
        requestBody: "None (?entityType=employee&page=1)",
        response: '{ "items": [{ "actorName": "HR Admin", "action": "employee.update", "changesJson": { "jobTitle": ["QA", "Senior QA"] } }] }',
      },
    ],
    frontendGuide:
      "Use TanStack Table in manual server-pagination/sorting mode driven by URL search params (`?q=&dept=&page=1`) so filtered views are shareable and survive refresh. Show sensitive fields (salary, audit log tab, CSV export) only when role permits, and clearly highlight pending leave badges on the manager sidebar.",
    backendGuide:
      "Perform column-level field stripping on `/api/employees` so `salary_cents` and `password_hash` are NEVER leaked to non-HR responses. Wrap leave approval in a transaction that locks the employee row, verifies `status = 'pending'` (preventing double deduction), decrements `annual_leave_balance` for `'annual'` leave, updates `leave_requests`, and inserts an `hr_audit_logs` record. Prevent managers from approving their own leave requests.",
    authGuide:
      "Centralize permissions in `src/lib/rbac.ts` (`canViewSalary`, `canEditEmployee`, `canReviewLeave`). Verify direct-report hierarchy (`employee.manager_id === session.userId`) on the server for manager approvals rather than checking role string alone.",
    validationGuide:
      "Reject leave requests where `end_date < start_date`, overlap existing pending/approved dates (`existing.start_date <= new_end AND existing.end_date >= new_start`), or exceed available annual leave balance. Prevent deleting departments that still have assigned employees (`ON DELETE RESTRICT`). Escape CSV formula injection (`=`, `+`, `-`, `@` prefixes) when exporting CSV.",
    testingGuide:
      "Write integration tests checking: employee cannot query another employee's salary or hit `/api/audit-logs`, manager cannot approve a non-report or self leave request, concurrent approval requests cannot double-deduct leave balance, overlapping leave dates are rejected with 409, and offboarding preserves historical leave/audit rows.",
    deploymentGuide:
      "Deploy Next.js + managed PostgreSQL on Vercel/Neon or Railway. Run `prisma migrate deploy` and seed demo users (one `hr_admin`, one `manager`, several `employee` accounts) with clearly documented sample credentials for portfolio reviewers.",
    githubGuide:
      "Commit by vertical slice (`feat: departments and employee directory`, `feat: RBAC policy helper`, `feat: transactional leave workflow`, `feat: HR audit trail and CSV export`). Include an ER diagram in README.md.",
    evaluationChecklist: [
      "Server never returns password_hash or unauthorized salary_cents fields",
      "Manager can only approve/reject leave for direct reports (and never themselves)",
      "Approving leave deducts balance atomically and writes an audit log entry",
      "Overlapping leave requests are rejected cleanly with 409 Conflict",
      "Directory pagination, filters, and search stay synced in URL query params",
      "CSV export neutralizes spreadsheet formula injection",
    ],
    milestones: [
      {
        title: "Org Schema, Auth & RBAC Matrix",
        whyItMatters: "Defining role boundaries early keeps sensitive HR data safe as features expand.",
        tasks: [
          "Build departments, employees (self-referencing manager_id), leave_requests, and hr_audit_logs tables",
          "Implement centralized rbac.ts policy helpers and column projection",
          "Seed realistic departments, reporting hierarchy, and demo accounts",
        ],
      },
      {
        title: "Directory & Department Management",
        whyItMatters: "Fast search and clean pagination make the portal usable at real company headcounts.",
        tasks: [
          "Create server-paginated TanStack Table directory synced to URL params",
          "Add HR-only create/edit/offboard employee drawer with Zod validation",
          "Build departments overview with SQL headcount rollup chart",
        ],
      },
      {
        title: "Transactional Leave Workflow & Audit",
        whyItMatters: "Atomic balance deductions and audit logs model authentic enterprise backend engineering.",
        tasks: [
          "Build leave submission with date-range and overlap validation",
          "Implement manager/HR approval queue using DB transactions",
          "Add HR-only audit trail view and safe CSV export",
        ],
      },
      {
        title: "Security Tests & Launch",
        whyItMatters: "Testing authorization bypasses proves your RBAC works outside happy paths.",
        tasks: [
          "Verify self-approval block, salary masking, and double-approval race safety",
          "Deploy live with seeded demo accounts for all 3 roles",
        ],
      },
    ],
  },

  {
    slug: "proj-notes-application",
    title: "Notes Application",
    level: "Intermediate",
    category: "Full-Stack",
    estimatedHours: 20,
    problemStatement:
      "Plain-text note tools make organizing growing knowledge messy, while heavy document apps feel sluggish, lose unsaved typing on network hiccups, and lack fast full-text search across titles and bodies.",
    objective:
      "Build a snappy, keyboard-centric cloud Notes application with notebook folders, tags, pinned notes, debounced autosave with save-status indicators, PostgreSQL full-text search, and soft-delete Trash recovery.",
    features: [
      "Three-pane desktop layout (notebooks/tags sidebar, note list, distraction-free editor) collapsing cleanly on mobile",
      "Debounced autosave (~600ms) with explicit `Saving…`, `Saved`, and `Offline / Retry` state indicators",
      "PostgreSQL full-text search (`tsvector` + GIN index) across titles and content with instant highlighting",
      "Pin/unpin notes, organize into notebooks, and attach multiple color-coded tags",
      "Soft-delete Trash view supporting restore and permanent deletion",
      "Markdown formatting toolbar plus keyboard shortcuts (`Cmd/Ctrl+K` quick search, `Cmd/Ctrl+N` new note)",
      "Optimistic conflict detection via `version` column preventing silent overwrites across two open tabs",
    ],
    techStack: [
      {
        technology: "React / Next.js + TypeScript",
        reason: "Smooth client-side editor ergonomics paired with fast server-backed persistence.",
      },
      {
        technology: "PostgreSQL (tsvector + GIN)",
        reason: "Built-in full-text search ranks title and body matches without deploying a separate search cluster.",
      },
      {
        technology: "Prisma ORM (or Drizzle)",
        reason: "Type-safe CRUD plus clean raw SQL access for weighted `tsvector` ranking queries.",
      },
      {
        technology: "Tailwind CSS",
        reason: "Clean typographic hierarchy for distraction-free writing in light and dark modes.",
      },
      {
        technology: "Zod",
        reason: "Validates note payloads, tag colors, notebook names, and optimistic concurrency versions.",
      },
    ],
    prerequisites: [
      "Debouncing and optimistic UI updates",
      "Full-stack CRUD and user ownership authorization",
      "PostgreSQL indexing concepts (B-tree and GIN)",
      "Handling async race conditions and stale responses",
    ],
    installSteps: [
      "npx create-next-app@latest cloud-notes --typescript --tailwind --app",
      "cd cloud-notes",
      "npm install prisma @prisma/client zod lucide-react",
      "npx prisma init",
      "npx prisma migrate dev --name init",
      "npm run dev",
    ],
    folderStructure: `cloud-notes/
├── prisma/
│   └── schema.prisma
└── src/
    ├── app/
    │   ├── notes/page.tsx
    │   ├── trash/page.tsx
    │   └── api/
    │       ├── notes/route.ts
    │       ├── notes/[id]/route.ts
    │       ├── notes/[id]/restore/route.ts
    │       ├── notes/search/route.ts
    │       └── notebooks/route.ts
    ├── components/
    │   ├── Sidebar.tsx
    │   ├── NoteList.tsx
    │   ├── NoteEditor.tsx
    │   └── QuickSearchModal.tsx
    └── hooks/
        └── useAutosave.ts`,
    architectureNodes: [
      { label: "3-Pane Editor UI", sublabel: "Autosave + Shortcuts", tone: "blue" },
      { label: "Notes REST API", sublabel: "Version Check + Auth", tone: "purple" },
      { label: "Full-Text Search", sublabel: "tsvector + GIN Rank", tone: "cyan" },
      { label: "PostgreSQL", sublabel: "Notes, Notebooks & Tags", tone: "emerald" },
    ],
    databaseSchema: `CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  display_name VARCHAR(100) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE notebooks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(80) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, name)
);

CREATE TABLE notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  notebook_id UUID REFERENCES notebooks(id) ON DELETE SET NULL,
  title VARCHAR(200) NOT NULL DEFAULT 'Untitled Note',
  content TEXT NOT NULL DEFAULT '',
  is_pinned BOOLEAN NOT NULL DEFAULT FALSE,
  version INTEGER NOT NULL DEFAULT 1,
  deleted_at TIMESTAMPTZ,
  search_vector TSVECTOR GENERATED ALWAYS AS (
    setweight(to_tsvector('english', coalesce(title, '')), 'A') ||
    setweight(to_tsvector('english', coalesce(content, '')), 'B')
  ) STORED,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE tags (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(40) NOT NULL,
  color VARCHAR(16) NOT NULL DEFAULT 'slate',
  UNIQUE (user_id, name)
);

CREATE TABLE note_tags (
  note_id UUID NOT NULL REFERENCES notes(id) ON DELETE CASCADE,
  tag_id UUID NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (note_id, tag_id)
);

CREATE INDEX idx_notes_user_active ON notes (user_id, is_pinned DESC, updated_at DESC)
  WHERE deleted_at IS NULL;
CREATE INDEX idx_notes_user_trash ON notes (user_id, deleted_at DESC)
  WHERE deleted_at IS NOT NULL;
CREATE INDEX idx_notes_search_gin ON notes USING GIN (search_vector);`,
    apiDesign: [
      {
        method: "GET",
        path: "/api/notes",
        description: "List user's active notes sorted by pinned then updated_at, filterable by notebookId or tagId.",
        auth: "Authenticated (owner only)",
        requestBody: "None (?notebookId=uuid&trash=false)",
        response: '{ "notes": [{ "id": "uuid", "title": "System Design Notes", "isPinned": true, "version": 4, "updatedAt": "..." }] }',
      },
      {
        method: "GET",
        path: "/api/notes/search",
        description: "Full-text search using websearch_to_tsquery with weighted ranking and highlighted snippet.",
        auth: "Authenticated (owner only)",
        requestBody: "None (?q=postgresql+index)",
        response: '{ "results": [{ "id": "uuid", "title": "SQL Tuning", "snippet": "Use <b>GIN</b> indexes for...", "rank": 0.61 }] }',
      },
      {
        method: "POST",
        path: "/api/notes",
        description: "Create a new empty or prefilled note inside an optional notebook.",
        auth: "Authenticated",
        requestBody: '{ "title": "Meeting Prep", "content": "", "notebookId": "uuid" }',
        response: '{ "id": "uuid", "title": "Meeting Prep", "version": 1, "createdAt": "..." }',
      },
      {
        method: "PATCH",
        path: "/api/notes/:id",
        description: "Update note content/metadata with optimistic concurrency check using expectedVersion.",
        auth: "Authenticated (owner only)",
        requestBody: '{ "title": "Meeting Prep", "content": "- Review roadmap", "expectedVersion": 1 }',
        response: '{ "id": "uuid", "version": 2, "updatedAt": "..." } (or 409 Conflict if stale)',
      },
      {
        method: "DELETE",
        path: "/api/notes/:id",
        description: "Soft-delete note to Trash (or permanently delete when ?permanent=true).",
        auth: "Authenticated (owner only)",
        requestBody: "None",
        response: '{ "status": "trashed", "deletedAt": "..." }',
      },
      {
        method: "POST",
        path: "/api/notes/:id/restore",
        description: "Restore a soft-deleted note from Trash back to active notes.",
        auth: "Authenticated (owner only)",
        requestBody: "None",
        response: '{ "id": "uuid", "deletedAt": null }',
      },
    ],
    frontendGuide:
      "Use `useAutosave` with a 600ms debounce, flush pending saves on note switch or `beforeunload`, and cancel stale search requests using `AbortController` so fast typing never overwrites newer search results with slower old ones. On a `409 Conflict`, pause autosave and offer a clean banner to reload the latest server copy or save as a duplicate note.",
    backendGuide:
      "Perform atomic optimistic locking with `UPDATE notes SET title = $1, content = $2, version = version + 1, updated_at = NOW() WHERE id = $3 AND user_id = $4 AND version = $5 RETURNING version`. If zero rows return, check whether the note exists (409 Conflict vs 404 Not Found). Use `websearch_to_tsquery('english', $q)` so user punctuation never throws SQL syntax errors.",
    authGuide:
      "Scope EVERY query (`notes`, `notebooks`, `tags`, `search`) strictly by `user_id = session.userId`. Also verify the target `notebook_id` belongs to the same user before attaching a note to it.",
    validationGuide:
      "Limit title length to 200 chars, note content to 500 KB, notebook names to 80 chars, and tag colors to an allowlisted enum. Sanitize any HTML snippets returned by `ts_headline` before rendering highlights.",
    testingGuide:
      "Test debounced autosave firing once for rapid typing, `AbortController` handling out-of-order search responses, two-tab 409 version conflict handling, soft-delete + restore workflow, and cross-user isolation (user B cannot read/edit/delete user A's note ID).",
    deploymentGuide:
      "Deploy to Vercel/Render with PostgreSQL 15+ (required for generated `TSVECTOR` columns). Confirm the GIN index is picked up by running `EXPLAIN ANALYZE` on a seeded dataset of 1,000+ notes.",
    githubGuide:
      "Commit incrementally (`feat: notebooks and notes schema`, `feat: debounced autosave hook`, `feat: weighted tsvector search`, `feat: optimistic version conflict handling`). Document keyboard shortcuts in README.md.",
    evaluationChecklist: [
      "Autosave handles rapid typing smoothly with clear Saving/Saved/Error status",
      "PostgreSQL full-text search handles multi-word queries and punctuation without crashing",
      "Editing the same note in two tabs triggers a 409 conflict instead of silently losing work",
      "Deleted notes move to Trash and restore cleanly with tags intact",
      "Cross-user notebook/tag/note access is strictly blocked",
      "Responsive layout transitions cleanly from 3-pane desktop to stacked mobile view",
    ],
    milestones: [
      {
        title: "Schema, Notebooks & Basic CRUD",
        whyItMatters: "Generated search vectors and soft-delete columns simplify both search and Trash UX.",
        tasks: [
          "Create PostgreSQL schema with generated tsvector column and GIN index",
          "Implement authenticated CRUD APIs for notebooks, notes, and tags",
          "Build 3-pane responsive layout with empty states",
        ],
      },
      {
        title: "Autosave & Optimistic Locking",
        whyItMatters: "Users expect cloud notes to save seamlessly without clobbering edits from another tab.",
        tasks: [
          "Build debounced useAutosave hook with flush-on-switch behavior",
          "Add version check on PATCH returning 409 on stale writes",
          "Build conflict banner allowing reload or save-as-copy",
        ],
      },
      {
        title: "Full-Text Search, Trash & Polish",
        whyItMatters: "Fast retrieval and forgiving deletion elevate a note app into a daily productivity tool.",
        tasks: [
          "Implement /api/notes/search using websearch_to_tsquery and ts_rank",
          "Add Cmd/Ctrl+K quick search modal with AbortController",
          "Build Trash view with restore and permanent delete actions",
        ],
      },
    ],
  },

  // =========================================================================
  // ADVANCED PROJECTS (4)
  // =========================================================================
  {
    slug: "proj-job-portal",
    title: "Job Portal",
    level: "Advanced",
    category: "Full-Stack",
    estimatedHours: 45,
    problemStatement:
      "Hiring marketplaces fail when applicants submit duplicate applications, resumes are publicly downloadable from guessable URLs, employers accidentally view candidates from rival companies, or search slows to a crawl under multi-facet filters.",
    objective:
      "Architect a production-grade two-sided Job Portal supporting Candidates and Employers with multi-facet full-text job search, secure presigned S3 resume uploads, duplicate-proof applications, Kanban-style hiring pipeline transitions, saved jobs, and asynchronous email notifications.",
    features: [
      "Dual-role experience: Candidates browse/save/apply; Employers manage company profile, post jobs, and triage applicants",
      "Multi-facet search combining full-text keywords, location, remote type, experience level, and salary range",
      "Private resume PDF uploads using presigned S3/R2 URLs (zero public bucket exposure, short-lived signed downloads)",
      "Duplicate-proof applications enforced at the database layer via composite unique constraint",
      "Structured applicant pipeline (`applied → screening → interview → offer | rejected`) with transition history",
      "Admin moderation dashboard for verifying companies and flagging spam job postings",
      "Asynchronous job-alert and status-change email queue preventing slow API responses",
      "SEO-friendly job detail pages with JobPosting JSON-LD structured data",
    ],
    techStack: [
      {
        technology: "Next.js (App Router) + TypeScript",
        reason: "SSR job listings maximize search engine discoverability while API Route Handlers coordinate backend workflows.",
      },
      {
        technology: "PostgreSQL + Prisma ORM",
        reason: "Enforces strict FKs, unique `(job_id, candidate_id)` constraints, salary range checks, and GIN full-text search.",
      },
      {
        technology: "S3-Compatible Object Storage (Cloudflare R2 / AWS S3)",
        reason: "Stores PDF resumes outside the app server using private buckets and short-lived presigned URLs.",
      },
      {
        technology: "Redis + BullMQ (Optional Async Queue)",
        reason: "Offloads email notifications and saved-search alerts so application requests stay under 150ms.",
      },
      {
        technology: "Zod + Playwright",
        reason: "Strict payload validation plus end-to-end tests covering both Candidate and Employer journeys.",
      },
    ],
    prerequisites: [
      "Advanced relational modeling and composite indexing",
      "Multi-role authorization (Candidate, Employer, Admin)",
      "Presigned object storage uploads and security",
      "Background jobs and idempotent state machines",
    ],
    installSteps: [
      "npx create-next-app@latest job-portal --typescript --tailwind --app",
      "cd job-portal",
      "npm install prisma @prisma/client zod @aws-sdk/client-s3 @aws-sdk/s3-request-presigner bcryptjs bullmq ioredis",
      "npx prisma init",
      "npx prisma migrate dev --name init",
      "npm run dev",
    ],
    folderStructure: `job-portal/
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
└── src/
    ├── app/
    │   ├── jobs/
    │   │   ├── page.tsx
    │   │   └── [slug]/page.tsx
    │   ├── candidate/
    │   │   └── applications/page.tsx
    │   ├── employer/
    │   │   ├── jobs/new/page.tsx
    │   │   └── jobs/[id]/applicants/page.tsx
    │   └── api/
    │       ├── jobs/route.ts
    │       ├── jobs/[id]/apply/route.ts
    │       ├── uploads/resume-presign/route.ts
    │       └── applications/[id]/stage/route.ts
    ├── workers/
    │   └── emailWorker.ts
    └── lib/
        ├── s3.ts
        ├── rbac.ts
        └── pipeline.ts`,
    architectureNodes: [
      { label: "Candidate / Employer", sublabel: "SSR Search + Pipeline UI", tone: "blue" },
      { label: "API + AuthZ Layer", sublabel: "Role + Company Ownership", tone: "purple" },
      { label: "Object Storage + Queue", sublabel: "Private S3 + BullMQ", tone: "cyan" },
      { label: "PostgreSQL", sublabel: "Jobs, Apps & GIN Search", tone: "emerald" },
    ],
    databaseSchema: `CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  full_name VARCHAR(120) NOT NULL,
  role VARCHAR(20) NOT NULL CHECK (role IN ('candidate', 'employer', 'admin')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE companies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  name VARCHAR(140) NOT NULL,
  slug VARCHAR(160) NOT NULL UNIQUE,
  website_url TEXT,
  is_verified BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE jobs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id UUID NOT NULL REFERENCES companies(id) ON DELETE CASCADE,
  slug VARCHAR(200) NOT NULL UNIQUE,
  title VARCHAR(180) NOT NULL,
  description_md TEXT NOT NULL,
  location VARCHAR(120) NOT NULL,
  work_mode VARCHAR(16) NOT NULL CHECK (work_mode IN ('onsite', 'hybrid', 'remote')),
  employment_type VARCHAR(20) NOT NULL CHECK (employment_type IN ('full_time', 'part_time', 'contract', 'internship')),
  salary_min_cents BIGINT CHECK (salary_min_cents IS NULL OR salary_min_cents >= 0),
  salary_max_cents BIGINT CHECK (salary_max_cents IS NULL OR salary_max_cents >= salary_min_cents),
  status VARCHAR(16) NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'open', 'closed')),
  search_vector TSVECTOR GENERATED ALWAYS AS (
    setweight(to_tsvector('english', coalesce(title, '')), 'A') ||
    setweight(to_tsvector('english', coalesce(location, '')), 'B') ||
    setweight(to_tsvector('english', coalesce(description_md, '')), 'C')
  ) STORED,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE applications (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  job_id UUID NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
  candidate_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  resume_object_key TEXT NOT NULL,
  cover_letter TEXT,
  stage VARCHAR(20) NOT NULL DEFAULT 'applied'
    CHECK (stage IN ('applied', 'screening', 'interview', 'offer', 'rejected', 'withdrawn')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (job_id, candidate_id)
);

CREATE TABLE application_events (
  id BIGSERIAL PRIMARY KEY,
  application_id UUID NOT NULL REFERENCES applications(id) ON DELETE CASCADE,
  actor_id UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  from_stage VARCHAR(20),
  to_stage VARCHAR(20) NOT NULL,
  note TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE saved_jobs (
  candidate_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  job_id UUID NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (candidate_id, job_id)
);

CREATE INDEX idx_jobs_open_published ON jobs (status, work_mode, published_at DESC);
CREATE INDEX idx_jobs_company ON jobs (company_id, status);
CREATE INDEX idx_jobs_search_gin ON jobs USING GIN (search_vector);
CREATE INDEX idx_apps_job_stage ON applications (job_id, stage, created_at DESC);
CREATE INDEX idx_apps_candidate ON applications (candidate_id, created_at DESC);`,
    apiDesign: [
      {
        method: "GET",
        path: "/api/jobs",
        description: "Multi-facet paginated search across open jobs (keyword, workMode, location, minSalary).",
        auth: "Public",
        requestBody: "None (?q=react&workMode=remote&minSalary=100000&page=1)",
        response: '{ "items": [{ "id": "uuid", "slug": "sr-react-dev", "title": "Senior React Dev", "company": { "name": "Acme" } }], "total": 128 }',
      },
      {
        method: "POST",
        path: "/api/uploads/resume-presign",
        description: "Generate a short-lived presigned PUT URL (PDF only, <= 5 MB) scoped to the candidate's prefix.",
        auth: "Authenticated (candidate)",
        requestBody: '{ "filename": "resume.pdf", "contentType": "application/pdf", "sizeBytes": 420100 }',
        response: '{ "uploadUrl": "https://s3...", "objectKey": "resumes/{userId}/{uuid}.pdf", "expiresIn": 120 }',
      },
      {
        method: "POST",
        path: "/api/jobs/:id/apply",
        description: "Submit an application referencing a verified candidate-owned resume key; rejects duplicates with 409.",
        auth: "Authenticated (candidate)",
        requestBody: '{ "resumeObjectKey": "resumes/{userId}/{uuid}.pdf", "coverLetter": "Excited to contribute..." }',
        response: '{ "id": "uuid", "stage": "applied", "createdAt": "..." }',
      },
      {
        method: "GET",
        path: "/api/applications/:id/resume-url",
        description: "Return a 60-second presigned GET URL only if requester is the candidate or the owning employer.",
        auth: "Candidate owner or owning company employer/admin",
        requestBody: "None",
        response: '{ "downloadUrl": "https://s3...", "expiresIn": 60 }',
      },
      {
        method: "PATCH",
        path: "/api/applications/:id/stage",
        description: "Transition an applicant through valid hiring stages, append application_events, and enqueue email notification.",
        auth: "Owning company employer or admin",
        requestBody: '{ "toStage": "interview", "note": "Schedule technical screen" }',
        response: '{ "id": "uuid", "stage": "interview", "updatedAt": "..." }',
      },
    ],
    frontendGuide:
      "Persist all job-board filters in the URL query string for bookmarkable searches. Show clear upload progress during the direct-to-S3 PUT request. Provide a clean tabbed or Kanban pipeline board for employers with explicit stage badges and confirmation modals before sending rejection notifications.",
    backendGuide:
      "Never proxy resume PDFs through Node RAM; issue presigned PUT URLs capped with `Content-Type: application/pdf` and size limit. When `/apply` executes, verify `resumeObjectKey.startsWith('resumes/' + userId + '/')` AND confirm the object exists (`HeadObject`) before inserting. Define an explicit `ALLOWED_TRANSITIONS` map in `src/lib/pipeline.ts` so stages cannot jump illegally.",
    authGuide:
      "Enforce both role checks AND resource-ownership checks: an employer at Company A must receive `404`/`403` when requesting jobs, applications, or resume URLs belonging to Company B. Never expose raw S3 URLs; mint 60-second signed GET URLs on demand after authorization.",
    validationGuide:
      "Enforce `salary_max_cents >= salary_min_cents`, PDF MIME type + max 5 MB size, cover letter max 4,000 chars, valid job state transitions, and unique `(job_id, candidate_id)` catching PostgreSQL `23505` as `409 Conflict`.",
    testingGuide:
      "Write integration and Playwright tests covering: duplicate apply returning 409, Employer A blocked from viewing Employer B's applicants and resume download URL, candidate submitting forged resume key from another user's prefix rejected, invalid stage transitions blocked, and multi-facet search accuracy.",
    deploymentGuide:
      "Deploy Next.js on Vercel/Render, PostgreSQL on Neon/RDS, private R2/S3 bucket with strict CORS for direct uploads, and optional Redis/BullMQ worker on Railway/Fly.io. Add JSON-LD `JobPosting` script tags to `/jobs/:slug`.",
    githubGuide:
      "Include architecture diagram of the presigned upload flow + pipeline state machine in README.md. Provide seed data with verified companies, 20+ varied jobs, and sample candidate applications.",
    evaluationChecklist: [
      "Private S3 resumes cannot be accessed without passing server-side ownership checks",
      "Double-clicking Apply never creates duplicate rows (DB unique constraint)",
      "Employer cannot read or mutate jobs/applicants belonging to another company",
      "Stage transitions are validated against an explicit state machine and logged in application_events",
      "Multi-facet search remains responsive using GIN + composite indexes",
      "JobPosting JSON-LD metadata renders on public job pages",
    ],
    milestones: [
      {
        title: "Schema, Search & Public Job Board",
        whyItMatters: "Faceted search and SEO pages drive the entire marketplace discovery funnel.",
        tasks: [
          "Create PostgreSQL schema with companies, jobs (tsvector), applications, events, and saved_jobs",
          "Build multi-facet GET /api/jobs endpoint with pagination",
          "Implement public SSR job board and /jobs/:slug detail page with JSON-LD",
        ],
      },
      {
        title: "Presigned Resumes & Application Flow",
        whyItMatters: "Direct-to-object-storage uploads scale safely and keep private PDFs off public URLs.",
        tasks: [
          "Configure private S3/R2 bucket and /uploads/resume-presign endpoint",
          "Build /jobs/:id/apply validating key prefix and unique constraint",
          "Implement authorized 60-second signed resume download endpoint",
        ],
      },
      {
        title: "Employer Pipeline & Async Alerts",
        whyItMatters: "State-machine auditability and queued emails reflect production marketplace architecture.",
        tasks: [
          "Build employer job CRUD and applicant Kanban/table pipeline view",
          "Implement validated stage transition endpoint writing application_events",
          "Wire BullMQ (or outbox table) to dispatch candidate status emails",
        ],
      },
      {
        title: "Cross-Company Security Tests & Ship",
        whyItMatters: "Marketplace breaches almost always stem from broken tenant/company ownership checks.",
        tasks: [
          "Write E2E & API tests verifying company isolation and duplicate apply rejection",
          "Deploy app, DB, and private bucket with realistic seeded demo data",
        ],
      },
    ],
  },

  {
    slug: "proj-saas-analytics-dashboard",
    title: "SaaS Analytics Dashboard",
    level: "Advanced",
    category: "Full-Stack & Data",
    estimatedHours: 48,
    problemStatement:
      "Product teams ingesting thousands of telemetry events per day watch dashboards grind to a halt when running unindexed `COUNT(*)`/`GROUP BY` scans directly on raw event logs, or accidentally leak cross-workspace metrics in multi-tenant views.",
    objective:
      "Build a multi-tenant SaaS Analytics Dashboard featuring an authenticated event-ingestion API, idempotent daily rollup aggregations, fast workspace-scoped KPI cards (DAU, MRR, Conversion, Retention), date-range comparisons, cohort charts, and background CSV report exports.",
    features: [
      "Workspace-scoped multi-tenant dashboard with strict `workspace_id` isolation across every query and API key",
      "High-throughput batch event ingestion endpoint (`/api/v1/ingest`) authenticated via hashed workspace API keys",
      "Pre-aggregated `daily_metrics` rollup table keeping dashboard chart queries under ~50ms",
      "KPI cards showing active users, signups, revenue (MRR), conversion rate, and % delta vs previous period",
      "Interactive time-series area/bar charts, funnel breakdown, and top-events table synced to URL date ranges",
      "Cohort retention matrix visualizing Week 0 → Week 4 returning user percentages",
      "Server-side CSV export streaming large result sets safely without blowing Node heap memory",
      "Saved dashboard filter presets and scheduled digest preferences per workspace",
    ],
    techStack: [
      {
        technology: "Next.js (App Router) + TypeScript",
        reason: "Fast shell rendering, typed Server Components, and clean API endpoints for both UI and ingestion.",
      },
      {
        technology: "PostgreSQL (Partition-ready + Rollups)",
        reason: "Supports raw event ingestion, JSONB metadata, window functions for retention cohorts, and fast rollup tables.",
      },
      {
        technology: "Recharts (or Apache ECharts)",
        reason: "Composable responsive charts for time-series comparisons, funnels, and tooltips.",
      },
      {
        technology: "Redis + Rate Limiter (Optional Cache)",
        reason: "Caches hot date-range queries and protects `/ingest` from burst abuse.",
      },
      {
        technology: "Zod + Vitest",
        reason: "Validates event batches strictly and verifies rollup/delta math with deterministic test fixtures.",
      },
    ],
    prerequisites: [
      "SQL aggregations, CTEs, window functions, and date_trunc()",
      "Query performance tuning and EXPLAIN ANALYZE",
      "API key hashing and multi-tenant data isolation",
      "Data visualization UX and UTC timezone handling",
    ],
    installSteps: [
      "npx create-next-app@latest saas-analytics --typescript --tailwind --app",
      "cd saas-analytics",
      "npm install pg recharts zod lucide-react date-fns ioredis",
      "npm install -D @types/pg vitest tsx",
      "npm run dev",
    ],
    folderStructure: `saas-analytics/
├── sql/
│   ├── 001_schema.sql
│   └── 002_seed_events.ts
└── src/
    ├── app/
    │   ├── w/[workspaceSlug]/
    │   │   ├── page.tsx
    │   │   ├── funnels/page.tsx
    │   │   ├── cohorts/page.tsx
    │   │   └── settings/api-keys/page.tsx
    │   └── api/
    │       ├── v1/ingest/route.ts
    │       └── workspaces/[id]/
    │           ├── metrics/route.ts
    │           ├── cohorts/route.ts
    │           └── export/route.ts
    ├── jobs/
    │   └── rollupDailyMetrics.ts
    ├── components/
    │   ├── KpiCard.tsx
    │   ├── TimeSeriesChart.tsx
    │   ├── RetentionHeatmap.tsx
    │   └── DateRangePicker.tsx
    └── lib/
        ├── db.ts
        ├── apiKeys.ts
        └── dateWindows.ts`,
    architectureNodes: [
      { label: "Client SDK / App", sublabel: "Batch POST + API Key", tone: "blue" },
      { label: "Ingest & Rollup Job", sublabel: "Zod + Idempotent Upsert", tone: "cyan" },
      { label: "PostgreSQL", sublabel: "Events + Daily Rollups", tone: "emerald" },
      { label: "Analytics UI", sublabel: "KPIs, Cohorts & Exports", tone: "purple" },
    ],
    databaseSchema: `CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE workspaces (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(120) NOT NULL,
  slug VARCHAR(120) NOT NULL UNIQUE,
  timezone VARCHAR(64) NOT NULL DEFAULT 'UTC',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE workspace_members (
  workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  user_id UUID NOT NULL,
  role VARCHAR(20) NOT NULL CHECK (role IN ('owner', 'analyst', 'viewer')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (workspace_id, user_id)
);

CREATE TABLE api_keys (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  label VARCHAR(80) NOT NULL,
  key_prefix VARCHAR(12) NOT NULL,
  key_hash CHAR(64) NOT NULL UNIQUE,
  revoked_at TIMESTAMPTZ,
  last_used_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE analytics_events (
  id BIGSERIAL PRIMARY KEY,
  workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  idempotency_key VARCHAR(128) NOT NULL,
  event_name VARCHAR(80) NOT NULL,
  distinct_user_id VARCHAR(128) NOT NULL,
  revenue_cents BIGINT NOT NULL DEFAULT 0 CHECK (revenue_cents >= 0),
  properties JSONB NOT NULL DEFAULT '{}'::jsonb,
  occurred_at TIMESTAMPTZ NOT NULL,
  received_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (workspace_id, idempotency_key)
);

CREATE TABLE daily_metrics (
  workspace_id UUID NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  metric_date DATE NOT NULL,
  event_name VARCHAR(80) NOT NULL,
  event_count BIGINT NOT NULL DEFAULT 0,
  unique_users BIGINT NOT NULL DEFAULT 0,
  revenue_cents BIGINT NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (workspace_id, metric_date, event_name)
);

CREATE INDEX idx_events_ws_time ON analytics_events (workspace_id, occurred_at DESC);
CREATE INDEX idx_events_ws_name_time ON analytics_events (workspace_id, event_name, occurred_at DESC);
CREATE INDEX idx_daily_metrics_ws_date ON daily_metrics (workspace_id, metric_date DESC);`,
    apiDesign: [
      {
        method: "POST",
        path: "/api/v1/ingest",
        description: "Ingest up to 100 telemetry events idempotently via `ON CONFLICT DO NOTHING`.",
        auth: "Workspace API Key (Authorization: Bearer dp_live_...)",
        requestBody: '{ "events": [{ "idempotencyKey": "evt_123", "eventName": "subscription_paid", "distinctUserId": "u_42", "revenueCents": 4900, "occurredAt": "2026-04-01T14:20:00Z" }] }',
        response: '{ "accepted": 1, "duplicatesIgnored": 0 }',
      },
      {
        method: "GET",
        path: "/api/workspaces/:id/metrics",
        description: "Fetch KPI totals, previous-period comparison deltas, and gap-filled daily time series from `daily_metrics`.",
        auth: "Session member of workspace (:id)",
        requestBody: "None (?from=2026-03-01&to=2026-03-31&compare=true)",
        response: '{ "kpis": { "activeUsers": 1420, "prevActiveUsers": 1210, "revenueCents": 4820000 }, "series": [{ "date": "2026-03-01", "events": 512, "revenueCents": 149000 }] }',
      },
      {
        method: "GET",
        path: "/api/workspaces/:id/cohorts",
        description: "Compute weekly signup-to-activity retention matrix using SQL CTEs.",
        auth: "Session member of workspace (:id)",
        requestBody: "None (?weeks=6)",
        response: '{ "cohorts": [{ "cohortWeek": "2026-02-16", "size": 120, "retention": [100, 48, 35, 29] }] }',
      },
      {
        method: "GET",
        path: "/api/workspaces/:id/export",
        description: "Stream filtered daily metrics as `text/csv` attachment.",
        auth: "Workspace owner or analyst",
        requestBody: "None (?from=2026-01-01&to=2026-03-31)",
        response: "Streaming CSV (metric_date,event_name,event_count,unique_users,revenue_cents)",
      },
      {
        method: "POST",
        path: "/api/workspaces/:id/api-keys",
        description: "Create a new ingestion API key, returning the raw key once while storing only its SHA-256 hash.",
        auth: "Workspace owner only",
        requestBody: '{ "label": "Production Backend" }',
        response: '{ "id": "uuid", "prefix": "dp_live_ab12", "secretKey": "dp_live_ab12... (shown once)" }',
      },
    ],
    frontendGuide:
      "Always gap-fill missing calendar days on time-series charts so zero-activity days plot as `0` instead of connecting misleading diagonal lines. Display loading skeletons matching card dimensions to avoid layout shift, keep date ranges in URL query params, and allow toggling between raw counts and percentage change.",
    backendGuide:
      "Show raw API keys exactly once at creation and store only `SHA-256(key)`. Use `INSERT ... ON CONFLICT (workspace_id, idempotency_key) DO NOTHING` on `/ingest` so client retries never double-count revenue. Run `rollupDailyMetrics.ts` on a schedule (e.g. every 5 minutes or nightly) using `INSERT INTO daily_metrics ... ON CONFLICT (workspace_id, metric_date, event_name) DO UPDATE` so rollups remain completely idempotent. Stream CSV exports row-by-row rather than loading all rows into memory.",
    authGuide:
      "Separately enforce ingestion API-key auth (write-only to `/api/v1/ingest`, strictly scoped to `api_keys.workspace_id`) and interactive user session auth (must verify row exists in `workspace_members` for `:id`). Viewers cannot rotate API keys or export bulk data.",
    validationGuide:
      "Cap ingest batch size at 100 events and `properties` JSONB payload at 8 KB, reject timestamps more than 24h in the future or 1 year in the past, enforce `from <= to` and max 366-day dashboard queries, and verify all division denominators (`prev === 0`) avoid `NaN`/`Infinity` percentage deltas.",
    testingGuide:
      "Seed 50,000+ realistic events spanning 90 days across 2 workspaces. Test: duplicate idempotency key never inflates revenue, rollup re-runs yield identical numbers, Workspace A cannot query Workspace B's metrics or ingest with revoked key, zero-division deltas render `'N/A'` or `'New'`, and benchmark `EXPLAIN ANALYZE` proving rollup query beats raw scan.",
    deploymentGuide:
      "Deploy Next.js + managed PostgreSQL (Neon/RDS) and run the rollup worker via cron job (Railway Cron, GitHub Actions, or Fly machine). Enable connection pooling (PgBouncer) to absorb concurrent ingest bursts.",
    githubGuide:
      "Include before/after `EXPLAIN ANALYZE` timings (raw event scan vs `daily_metrics` rollup) in README.md — recruiters love seeing measurable query optimization. Add a seed script generating realistic growth and churn curves.",
    evaluationChecklist: [
      "Idempotent ingestion safely deduplicates retried event batches",
      "API keys are hashed with SHA-256 and shown only once on creation",
      "Dashboard charts query pre-aggregated daily_metrics with gap-filled dates",
      "Zero cross-workspace leakage on metrics, cohorts, exports, or ingest",
      "Cohort retention matrix and period-over-period delta math handle edge cases (0 baseline)",
      "CSV export streams safely and escapes formula characters",
    ],
    milestones: [
      {
        title: "Workspace Schema & Event Ingestion",
        whyItMatters: "Idempotent ingestion and hashed API keys are the core reliability contract of an analytics pipeline.",
        tasks: [
          "Apply schema for workspaces, members, api_keys, analytics_events, and daily_metrics",
          "Build key generation/revocation UI and POST /api/v1/ingest batch endpoint",
          "Seed 50k+ multi-workspace events across 90 days",
        ],
      },
      {
        title: "Idempotent Rollups & Cohort Queries",
        whyItMatters: "Pre-aggregation keeps dashboards fast even as raw event volume grows 100x.",
        tasks: [
          "Write idempotent rollupDailyMetrics job using PostgreSQL upsert",
          "Build gap-filled time-series and previous-period delta API",
          "Write weekly cohort retention CTE query and verify against fixtures",
        ],
      },
      {
        title: "Interactive Dashboard & Exports",
        whyItMatters: "Clear comparisons, date syncing, and streaming exports make insights actionable.",
        tasks: [
          "Build KPI cards, Recharts time-series, and retention heatmap",
          "Sync date-range picker with URL params and workspace switcher",
          "Add streaming CSV export gated to owner/analyst roles",
        ],
      },
      {
        title: "Benchmarks, Security Tests & Deploy",
        whyItMatters: "Quantified latency improvements demonstrate true senior-minded data engineering.",
        tasks: [
          "Verify tenant isolation across metrics, cohorts, and API keys",
          "Record EXPLAIN ANALYZE raw vs rollup benchmarks in README",
          "Deploy app, DB, and scheduled rollup job",
        ],
      },
    ],
  },

  {
    slug: "proj-realtime-chat-app",
    title: "Real-Time Chat Application",
    level: "Advanced",
    category: "Real-Time & Distributed Systems",
    estimatedHours: 50,
    problemStatement:
      "Building chat with naive polling wastes bandwidth and feels laggy, while unarchitected WebSockets drop messages on reconnect, fail to scale across multiple server nodes, allow non-members to eavesdrop on private rooms, and duplicate messages during retries.",
    objective:
      "Build a resilient real-time chat platform with WebSockets (Socket.IO), Redis pub/sub horizontal scaling, persistent PostgreSQL message history with cursor pagination, idempotent message delivery, typing/presence indicators, read receipts, and strict room-membership authorization.",
    features: [
      "Direct Messages (1:1) and group channels with role-based membership (member, admin)",
      "Instant bi-directional messaging via Socket.IO with optimistic UI sending and ack confirmations",
      "Idempotent message delivery (`client_msg_id`) eliminating duplicates on flaky-network reconnect retries",
      "Cursor-based infinite scroll history loading older messages without offset drift",
      "Live online/offline presence indicators and debounced typing indicators backed by Redis TTLs",
      "Per-user read receipts / unread message badges tracked via `last_read_message_at` cursors",
      "Strict authorization verifying room membership on BOTH socket joins and REST history endpoints",
      "Automatic exponential backoff reconnect syncing missed messages since the last known timestamp",
    ],
    techStack: [
      {
        technology: "Next.js / React + TypeScript",
        reason: "Fast stateful client managing optimistic message bubbles, scroll anchoring, and socket lifecycle cleanly.",
      },
      {
        technology: "Node.js + Socket.IO + TypeScript",
        reason: "Provides rooms, acknowledgements, heartbeat detection, and automatic reconnection out of the box.",
      },
      {
        technology: "Redis (+ @socket.io/redis-adapter)",
        reason: "Enables horizontal scaling across multiple WS server instances and stores ephemeral presence/typing TTL keys.",
      },
      {
        technology: "PostgreSQL",
        reason: "Durable ordered message storage, composite indexes for cursor pagination, and idempotency uniqueness.",
      },
      {
        technology: "Zod",
        reason: "Validates every incoming WebSocket event payload just as strictly as REST bodies.",
      },
    ],
    prerequisites: [
      "WebSocket handshake, rooms, and event-driven architecture",
      "Redis pub/sub and TTL key patterns",
      "Cursor pagination vs offset pagination",
      "Handling optimistic UI, retries, and reconnect sync",
    ],
    installSteps: [
      "mkdir realtime-chat && cd realtime-chat",
      "npm init -y",
      "npm install express socket.io @socket.io/redis-adapter ioredis pg zod jsonwebtoken cors dotenv",
      "npm install -D typescript tsx @types/express @types/node @types/pg @types/jsonwebtoken @types/cors",
      "docker compose up -d postgres redis",
      "npm run dev",
    ],
    folderStructure: `realtime-chat/
├── docker-compose.yml
├── sql/
│   └── 001_init.sql
├── server/
│   ├── index.ts
│   ├── socket/
│   │   ├── authMiddleware.ts
│   │   ├── handlers.ts
│   │   └── presence.ts
│   ├── routes/
│   │   ├── conversations.ts
│   │   └── messages.ts
│   └── db/
│       └── pool.ts
└── web/
    └── src/
        ├── lib/socket.ts
        ├── hooks/useChatRoom.ts
        └── components/
            ├── ConversationList.tsx
            ├── MessageTimeline.tsx
            └── Composer.tsx`,
    architectureNodes: [
      { label: "Chat Clients", sublabel: "Optimistic UI + Socket.IO", tone: "blue" },
      { label: "WS Server Cluster", sublabel: "Auth + Event Validation", tone: "purple" },
      { label: "Redis Adapter", sublabel: "Pub/Sub + Presence TTL", tone: "cyan" },
      { label: "PostgreSQL", sublabel: "Messages + Read Cursors", tone: "emerald" },
    ],
    databaseSchema: `CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  display_name VARCHAR(100) NOT NULL,
  avatar_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE conversations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type VARCHAR(12) NOT NULL CHECK (type IN ('direct', 'group')),
  title VARCHAR(120),
  created_by UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  last_message_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE conversation_members (
  conversation_id UUID NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role VARCHAR(16) NOT NULL DEFAULT 'member' CHECK (role IN ('member', 'admin')),
  last_read_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  joined_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (conversation_id, user_id)
);

CREATE TABLE messages (
  id BIGSERIAL PRIMARY KEY,
  conversation_id UUID NOT NULL REFERENCES conversations(id) ON DELETE CASCADE,
  sender_id UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  client_msg_id UUID NOT NULL,
  body TEXT NOT NULL CHECK (char_length(trim(body)) BETWEEN 1 AND 4000),
  edited_at TIMESTAMPTZ,
  deleted_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (sender_id, client_msg_id)
);

CREATE INDEX idx_members_user ON conversation_members (user_id, conversation_id);
CREATE INDEX idx_messages_conv_cursor ON messages (conversation_id, id DESC);
CREATE INDEX idx_conversations_last_msg ON conversations (last_message_at DESC NULLS LAST);`,
    apiDesign: [
      {
        method: "GET",
        path: "/api/conversations",
        description: "List conversations the user belongs to, ordered by last_message_at, with computed unread counts.",
        auth: "Bearer JWT",
        requestBody: "None",
        response: '{ "conversations": [{ "id": "uuid", "type": "group", "title": "Engineering", "unreadCount": 3, "lastMessageAt": "..." }] }',
      },
      {
        method: "POST",
        path: "/api/conversations",
        description: "Create a group channel or return an existing 1:1 DM between the two users.",
        auth: "Bearer JWT",
        requestBody: '{ "type": "group", "title": "Release Room", "memberIds": ["uuid1", "uuid2"] }',
        response: '{ "id": "uuid", "type": "group", "title": "Release Room" }',
      },
      {
        method: "GET",
        path: "/api/conversations/:id/messages",
        description: "Cursor-paginated message history (`beforeId` for older scroll, `afterId` for reconnect catch-up).",
        auth: "Bearer JWT (member of conversation only)",
        requestBody: "None (?beforeId=1042&limit=50)",
        response: '{ "messages": [{ "id": "1041", "senderId": "uuid", "body": "Ready to ship?", "createdAt": "..." }], "nextCursor": "992" }',
      },
      {
        method: "WS",
        path: "event: message:send",
        description: "Send a chat message with clientMsgId for idempotent persistence, broadcast to room, and return ack.",
        auth: "Authenticated Socket + verified room member",
        requestBody: '{ "conversationId": "uuid", "clientMsgId": "uuid", "body": "Deploy looks green!" }',
        response: 'ack: { "ok": true, "message": { "id": "1043", "createdAt": "..." } }',
      },
      {
        method: "WS",
        path: "event: message:read & typing:update",
        description: "Update read cursor (`last_read_at`) and broadcast ephemeral typing indicator via Redis pub/sub.",
        auth: "Authenticated Socket + verified room member",
        requestBody: '{ "conversationId": "uuid", "isTyping": true }',
        response: 'Room broadcast: { "userId": "uuid", "isTyping": true }',
      },
    ],
    frontendGuide:
      "Generate a fresh `clientMsgId = crypto.randomUUID()` when the user hits Enter, append the message immediately with status `'sending'`, and swap to `'sent'` upon Socket.IO ack (or show a retry button on timeout). Preserve scroll position when prepending older cursor-paginated pages. On reconnect, fetch `GET /api/conversations/:id/messages?afterId=<lastSeenId>` to fill any offline gap.",
    backendGuide:
      "Attach `@socket.io/redis-adapter` using dedicated pub/sub Redis clients so two server instances seamlessly broadcast to users connected to either node. Persist every message in PostgreSQL BEFORE emitting to the room using `INSERT ... ON CONFLICT (sender_id, client_msg_id) DO NOTHING RETURNING *` (if conflict, return the existing row in the ack). Keep typing/presence purely ephemeral in Redis with short TTLs (`SETEX presence:<userId> 60 1`) — never hammer PostgreSQL on keystrokes.",
    authGuide:
      "Authenticate the WebSocket handshake inside `io.use()` using the JWT/session token before allowing any event listeners to bind. On `conversation:join`, `message:send`, and `GET /messages`, verify membership in `conversation_members` on the server — NEVER trust a client-supplied `conversationId` or `senderId`.",
    validationGuide:
      "Validate every WebSocket event payload with Zod (wrap handlers in `try/catch` so malformed payloads never crash the Node process). Cap message bodies at 4,000 chars, escape/render messages as plain text (zero `dangerouslySetInnerHTML`), and rate-limit per-user `message:send` (e.g., max 20 messages / 10 seconds).",
    testingGuide:
      "Run two WS server instances behind the Redis adapter in Docker Compose: verify a user on Server A chats in real time with a user on Server B. Test duplicate `clientMsgId` retries create exactly 1 row, non-members are rejected on both REST and `conversation:join`, reconnect fetches missed messages, and cursor pagination never skips or duplicates rows.",
    deploymentGuide:
      "Containerize the Node/Socket.IO server (needs persistent WebSocket connections — deploy on Fly.io, Railway, or Render rather than stateless serverless functions) alongside managed PostgreSQL and Redis. Enable sticky sessions if terminating HTTP long-polling fallback behind a load balancer.",
    githubGuide:
      "Include a `docker-compose.yml` launching Postgres, Redis, and two scaled chat nodes plus a README sequence diagram illustrating message ack + Redis fan-out + reconnect catch-up.",
    evaluationChecklist: [
      "Duplicate retries with the same clientMsgId produce exactly one persisted message",
      "Non-members cannot join private Socket.IO rooms or read REST history",
      "Two Socket.IO server instances broadcast cleanly via @socket.io/redis-adapter",
      "Cursor pagination scrolls smoothly without skipping or duplicating messages",
      "Typing and presence indicators run through Redis TTLs, not PostgreSQL writes",
      "Disconnected clients seamlessly recover missed messages upon reconnect",
    ],
    milestones: [
      {
        title: "Schema, REST & Socket Auth",
        whyItMatters: "Enforcing membership checks from day one prevents private-room eavesdropping bugs.",
        tasks: [
          "Launch PostgreSQL + Redis via docker-compose and apply chat schema",
          "Build conversation creation and cursor-paginated message REST endpoints",
          "Implement JWT Socket.IO handshake middleware and verified room joins",
        ],
      },
      {
        title: "Idempotent Messaging & Redis Scaling",
        whyItMatters: "Reliable acks and Redis pub/sub turn a toy WS demo into a real distributed chat backend.",
        tasks: [
          "Implement message:send with Zod validation, DB upsert idempotency, and ack",
          "Attach @socket.io/redis-adapter and test cross-instance broadcasting",
          "Add per-socket rate limiting and safe error ack responses",
        ],
      },
      {
        title: "Presence, Read Receipts & Reconnect Sync",
        whyItMatters: "Subtle UX mechanics determine whether a chat app actually feels responsive and trustworthy.",
        tasks: [
          "Add Redis TTL presence heartbeats and debounced typing indicators",
          "Implement last_read_at cursors and live unread count badges",
          "Build client optimistic send, retry button, and afterId reconnect catch-up",
        ],
      },
      {
        title: "Multi-Node Tests & Deployment",
        whyItMatters: "Verifying failure modes proves the architecture handles real-world mobile networks.",
        tasks: [
          "Test two-node fan-out, duplicate retries, and unauthorized room join rejection",
          "Deploy persistent WS server with Postgres + Redis over WSS/HTTPS",
        ],
      },
    ],
  },

  {
    slug: "proj-multi-role-business-system",
    title: "Multi-Role Business Management System",
    level: "Advanced",
    category: "Enterprise & Multi-Tenant Architecture",
    estimatedHours: 60,
    problemStatement:
      "Multi-branch enterprises fail dangerously when a single flat `role` column replaces true hierarchical access control: operators accidentally view sibling districts, district managers mutate records belonging to another tenant organization, or approval workflows lack tamper-evident auditability.",
    objective:
      "Architect a strict multi-tenant, hierarchical Business Management System modeling Organization → District → Operator scopes with layered RBAC, PostgreSQL Row-Level Security (RLS) defense-in-depth, tenant-scoped data isolation, approval workflows, KPI rollups, and immutable audit logs.",
    features: [
      "Strict 3-tier hierarchical RBAC: Organization Admin (`org_admin`) → District Manager (`district_manager`) → Field Operator (`operator`), plus read-only Auditor (`auditor`)",
      "Guaranteed tenant data isolation enforced in BOTH the application policy layer AND PostgreSQL Row-Level Security (RLS)",
      "Scoped record visibility: org_admin sees all districts in their org; district_manager sees only assigned districts; operator sees only their own assigned records/tasks",
      "Cross-district and cross-tenant transfer controls restricted exclusively to `org_admin` within the same `org_id`",
      "Multi-step work-order / expense approval workflow (`draft → submitted → district_approved → org_approved | rejected`) with separation-of-duties checks",
      "Tamper-evident append-only audit log capturing actor, effective scope, IP, action, and before/after JSON diffs",
      "Rollup executive dashboard aggregating SLA compliance, volume, and spend by district without leaking raw cross-org rows",
      "Super-admin tenant provisioning flow creating isolated orgs, default districts, and bootstrap `org_admin` invites",
    ],
    techStack: [
      {
        technology: "Next.js (App Router) + TypeScript",
        reason: "Clean modular architecture with strongly typed policy engines, Server Components, and REST APIs.",
      },
      {
        technology: "PostgreSQL (with Row-Level Security)",
        reason: "RLS policies provide database-enforced tenant and district isolation as a hard backstop even if an app query misses a WHERE clause.",
      },
      {
        technology: "Prisma ORM / node-postgres (pg)",
        reason: "Explicit transaction wrappers set PostgreSQL session context (`SET LOCAL app.current_org_id = ...`) per request safely with connection pooling.",
      },
      {
        technology: "Zod + React Hook Form",
        reason: "Validates hierarchical assignments, money amounts (integer cents), and workflow transitions strictly.",
      },
      {
        technology: "Vitest + Supertest",
        reason: "Executes an exhaustive authorization matrix suite testing every role × scope × cross-tenant attack vector.",
      },
    ],
    prerequisites: [
      "Deep understanding of RBAC vs scope-based (ABAC) authorization",
      "PostgreSQL transactions, composite foreign keys, and Row-Level Security",
      "Multi-tenant SaaS data isolation patterns",
      "Audit logging and state-machine workflow design",
    ],
    installSteps: [
      "npx create-next-app@latest enterprise-bms --typescript --tailwind --app",
      "cd enterprise-bms",
      "npm install pg zod bcryptjs react-hook-form @hookform/resolvers recharts lucide-react",
      "npm install -D @types/pg vitest supertest tsx",
      "npm run dev",
    ],
    folderStructure: `enterprise-bms/
├── sql/
│   ├── 001_schema.sql
│   ├── 002_rls_policies.sql
│   └── 003_seed_tenants.ts
├── src/
│   ├── lib/
│   │   ├── db.ts
│   │   ├── tenantContext.ts
│   │   ├── rbac.ts
│   │   ├── workflow.ts
│   │   └── audit.ts
│   ├── app/
│   │   ├── (portal)/
│   │   │   ├── dashboard/page.tsx
│   │   │   ├── districts/page.tsx
│   │   │   ├── operators/page.tsx
│   │   │   ├── work-orders/page.tsx
│   │   │   └── audit-logs/page.tsx
│   │   └── api/
│   │       ├── districts/route.ts
│   │       ├── memberships/route.ts
│   │       ├── work-orders/route.ts
│   │       ├── work-orders/[id]/transition/route.ts
│   │       └── audit-logs/route.ts
└── tests/
    └── isolation-matrix.test.ts`,
    architectureNodes: [
      { label: "Scoped Portal UI", sublabel: "Org / District / Operator", tone: "blue" },
      { label: "Policy Engine", sublabel: "RBAC + Scope Guardrails", tone: "purple" },
      { label: "Tenant TX Wrapper", sublabel: "SET LOCAL app.* Context", tone: "cyan" },
      { label: "PostgreSQL + RLS", sublabel: "Composite FKs + Audit Log", tone: "emerald" },
    ],
    databaseSchema: `CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. Root tenant entity
CREATE TABLE organizations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(160) NOT NULL,
  slug VARCHAR(120) NOT NULL UNIQUE,
  status VARCHAR(20) NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'suspended')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Districts belong to exactly one organization (composite unique supports cross-tenant-proof FKs)
CREATE TABLE districts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id UUID NOT NULL REFERENCES organizations(id) ON DELETE RESTRICT,
  code VARCHAR(24) NOT NULL,
  name VARCHAR(120) NOT NULL,
  region VARCHAR(80) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (org_id, code),
  UNIQUE (org_id, id)
);

-- 3. Global user identity (never stores tenant permissions directly)
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  full_name VARCHAR(120) NOT NULL,
  is_platform_admin BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Scoped membership binding user -> role -> org -> optional district
CREATE TABLE role_assignments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  org_id UUID NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
  district_id UUID,
  role VARCHAR(24) NOT NULL
    CHECK (role IN ('org_admin', 'district_manager', 'operator', 'auditor')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  FOREIGN KEY (org_id, district_id) REFERENCES districts(org_id, id) ON DELETE RESTRICT,
  CHECK (
    (role IN ('org_admin', 'auditor') AND district_id IS NULL) OR
    (role IN ('district_manager', 'operator') AND district_id IS NOT NULL)
  )
);

-- 5. Business entity isolated by composite (org_id, district_id) FK
CREATE TABLE work_orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  org_id UUID NOT NULL REFERENCES organizations(id) ON DELETE RESTRICT,
  district_id UUID NOT NULL,
  created_by_user_id UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  assigned_operator_id UUID REFERENCES users(id) ON DELETE SET NULL,
  title VARCHAR(180) NOT NULL,
  category VARCHAR(40) NOT NULL CHECK (category IN ('maintenance', 'inventory', 'expense', 'compliance')),
  amount_cents BIGINT NOT NULL DEFAULT 0 CHECK (amount_cents >= 0),
  status VARCHAR(24) NOT NULL DEFAULT 'draft'
    CHECK (status IN ('draft', 'submitted', 'district_approved', 'org_approved', 'rejected')),
  due_date DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  FOREIGN KEY (org_id, district_id) REFERENCES districts(org_id, id) ON DELETE RESTRICT
);

-- 6. Immutable tenant-scoped audit trail
CREATE TABLE audit_logs (
  id BIGSERIAL PRIMARY KEY,
  org_id UUID NOT NULL REFERENCES organizations(id) ON DELETE RESTRICT,
  district_id UUID,
  actor_user_id UUID NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
  actor_role VARCHAR(24) NOT NULL,
  action VARCHAR(64) NOT NULL,
  entity_type VARCHAR(40) NOT NULL,
  entity_id UUID NOT NULL,
  before_state JSONB,
  after_state JSONB,
  ip_address INET,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Indexes for fast tenant + district scoped queries
CREATE INDEX idx_role_assign_user ON role_assignments (user_id, org_id);
CREATE INDEX idx_work_orders_scope ON work_orders (org_id, district_id, status, created_at DESC);
CREATE INDEX idx_work_orders_operator ON work_orders (org_id, assigned_operator_id, status);
CREATE INDEX idx_audit_org_created ON audit_logs (org_id, created_at DESC);

-- Enable PostgreSQL Row-Level Security (defense-in-depth tenant isolation)
ALTER TABLE districts ENABLE ROW LEVEL SECURITY;
ALTER TABLE work_orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

-- Enforce tenant isolation using transaction-local app settings (SET LOCAL)
CREATE POLICY districts_tenant_isolation ON districts
  USING (org_id = current_setting('app.current_org_id', true)::uuid);

CREATE POLICY work_orders_hierarchical_isolation ON work_orders
  USING (
    org_id = current_setting('app.current_org_id', true)::uuid
    AND (
      current_setting('app.current_role', true) IN ('org_admin', 'auditor')
      OR (
        current_setting('app.current_role', true) = 'district_manager'
        AND district_id = current_setting('app.current_district_id', true)::uuid
      )
      OR (
        current_setting('app.current_role', true) = 'operator'
        AND district_id = current_setting('app.current_district_id', true)::uuid
        AND (
          assigned_operator_id = current_setting('app.current_user_id', true)::uuid
          OR created_by_user_id = current_setting('app.current_user_id', true)::uuid
        )
      )
    )
  );

CREATE POLICY audit_logs_tenant_isolation ON audit_logs
  USING (org_id = current_setting('app.current_org_id', true)::uuid);`,
    apiDesign: [
      {
        method: "GET",
        path: "/api/districts",
        description: "List districts within the active org; district_manager and operator see only their assigned district.",
        auth: "org_admin, auditor (all in org); district_manager/operator (own district)",
        requestBody: "None",
        response: '{ "districts": [{ "id": "uuid", "code": "NORTH-01", "name": "North Metro", "openOrders": 18 }] }',
      },
      {
        method: "POST",
        path: "/api/memberships",
        description: "Assign a user to an org/district role. Strictly enforces that district_manager cannot grant org_admin or assign outside their own district.",
        auth: "org_admin (any role in org); district_manager (operator role in own district only)",
        requestBody: '{ "userId": "uuid", "role": "operator", "districtId": "uuid" }',
        response: '{ "id": "uuid", "orgId": "uuid", "districtId": "uuid", "role": "operator" }',
      },
      {
        method: "GET",
        path: "/api/work-orders",
        description: "List paginated work orders automatically filtered by both app policy and PostgreSQL RLS context.",
        auth: "Authenticated tenant member (auditor read-only)",
        requestBody: "None (?status=submitted&districtId=uuid&page=1)",
        response: '{ "items": [{ "id": "uuid", "title": "Inspect Depot HVAC", "status": "submitted", "amountCents": 125000 }], "total": 27 }',
      },
      {
        method: "POST",
        path: "/api/work-orders",
        description: "Create a work order inside an authorized district. Org/district IDs validated against active membership scope.",
        auth: "org_admin, district_manager, operator (auditor blocked with 403)",
        requestBody: '{ "districtId": "uuid", "title": "Replace Forklift Battery", "category": "maintenance", "amountCents": 89000 }',
        response: '{ "id": "uuid", "status": "draft", "orgId": "uuid", "districtId": "uuid" }',
      },
      {
        method: "POST",
        path: "/api/work-orders/:id/transition",
        description: "Advance workflow state with separation-of-duties (creator cannot approve their own submission) and atomic audit write.",
        auth: "district_manager (submitted → district_approved/rejected); org_admin (district_approved → org_approved/rejected)",
        requestBody: '{ "toStatus": "district_approved", "note": "Verified vendor quote" }',
        response: '{ "id": "uuid", "status": "district_approved", "auditLogId": "9021" }',
      },
      {
        method: "GET",
        path: "/api/audit-logs",
        description: "Inspect immutable append-only audit history for the tenant organization (district-filtered for managers).",
        auth: "org_admin, auditor (org-wide); district_manager (own district)",
        requestBody: "None (?entityType=work_order&page=1)",
        response: '{ "items": [{ "actorRole": "district_manager", "action": "work_order.district_approved", "beforeState": { "status": "submitted" }, "afterState": { "status": "district_approved" } }] }',
      },
    ],
    frontendGuide:
      "Render an explicit active-context badge in the header (`Org: Apex Logistics · District: North-01 · Role: District Manager`). Hide unauthorized actions cleanly for UX, while never relying on hidden buttons for security. If a user belongs to multiple organizations or districts, require explicit workspace switching that refreshes session scope before loading data.",
    backendGuide:
      "Wrap EVERY database request inside `withTenantContext(session, async (client) => { ... })` which opens a transaction, executes `SELECT set_config('app.current_org_id', $1, true)` (transaction-local so pooled connections never leak tenant context across requests!), along with `app.current_role`, `app.current_district_id`, and `app.current_user_id`. Connect your runtime app using a non-superuser PostgreSQL role so RLS policies are always enforced (superusers bypass RLS!). Use composite FKs `(org_id, district_id)` so it is physically impossible to insert a work order linking Org A with a district from Org B.",
    authGuide:
      "Enforce strict hierarchical RBAC & tenant isolation at THREE layers:\n1. **Application Policy (`src/lib/rbac.ts`)**: Denies unauthorized routes/actions early (e.g., `auditor` is strictly read-only; `district_manager` cannot assign `org_admin`; creator cannot self-approve own work order).\n2. **Relational Schema Integrity**: Composite FK `(org_id, district_id)` guarantees cross-tenant references cannot exist even during bugs or migrations.\n3. **PostgreSQL RLS Policies**: Hard database backstop ensures Org A can NEVER read Org B rows, District A manager can NEVER read District B rows, and Operator X can NEVER read Operator Y's unshared tasks — even if a developer omits a `WHERE` clause.",
    validationGuide:
      "Ignore any `org_id` sent directly in a mutation body when the user is scoped to a single org; always derive `org_id` from the verified `role_assignments` record. Enforce integer cents (`amount_cents >= 0`), threshold escalation rules (e.g., expenses >= `$1,000` require `org_approved` after `district_approved`), and block modifications to `audit_logs` via `REVOKE UPDATE, DELETE ON audit_logs FROM app_user;`.",
    testingGuide:
      "Build an automated isolation matrix test (`tests/isolation-matrix.test.ts`) seeding 2 Organizations × 2 Districts × 4 Roles. Assert explicitly: Org A admin CANNOT read/update Org B work orders (returns empty/404), District 1 manager CANNOT see or approve District 2 records, Operator 1 CANNOT read Operator 2's private records, Operator CANNOT escalate themselves to `district_manager`, Auditor receives `403` on every POST/PATCH/DELETE, creator CANNOT approve their own submitted work order, and raw un-filtered `SELECT * FROM work_orders` under a scoped RLS transaction returns strictly authorized rows only.",
    deploymentGuide:
      "Deploy Next.js + PostgreSQL (with separate migration-owner role and restricted non-superuser `app_user` role so RLS cannot be bypassed!). Run `sql/001_schema.sql` and `sql/002_rls_policies.sql` during deployment, and revoke `UPDATE`/`DELETE` privileges on `audit_logs` from `app_user`.",
    githubGuide:
      "Include an ASCII/Mermaid hierarchy diagram (Platform → Org → District → Operator), RLS architecture explanation, and a table showing the full Role × Permission matrix in README.md. Highlight the `isolation-matrix.test.ts` output as proof of strict tenant isolation.",
    evaluationChecklist: [
      "App connects via non-superuser DB role so PostgreSQL RLS is actively enforced",
      "Transaction-local `set_config(..., true)` prevents pooled connection context leakage",
      "Composite FK (org_id, district_id) blocks cross-tenant foreign key links at DB level",
      "District Manager cannot view, edit, or assign users in sibling districts",
      "Operator cannot escalate privileges or self-approve submitted work orders",
      "audit_logs table is strictly append-only (UPDATE/DELETE revoked for app role)",
      "Isolation matrix test suite passes for every cross-org and cross-district attack case",
    ],
    milestones: [
      {
        title: "Tenant Schema, Composite FKs & RLS",
        whyItMatters: "Baking multi-tenant isolation into PostgreSQL guarantees safety even when application queries have bugs.",
        tasks: [
          "Create organizations, districts, users, role_assignments, work_orders, and audit_logs with composite FKs",
          "Author and enable PostgreSQL RLS policies for org, district, and operator scopes",
          "Create non-superuser app_user role and revoke UPDATE/DELETE on audit_logs",
        ],
      },
      {
        title: "Scoped Transaction Layer & Policy Engine",
        whyItMatters: "Explicit transaction-local context keeps connection pooling safe and permissions auditable.",
        tasks: [
          "Implement withTenantContext() using SET LOCAL / set_config(..., true)",
          "Build centralized rbac.ts covering org_admin, district_manager, operator, and auditor",
          "Implement hierarchical membership assignment preventing privilege escalation",
        ],
      },
      {
        title: "Approval Workflow, Audit Trail & Dashboard",
        whyItMatters: "Separation of duties and scoped KPI rollups model real enterprise governance software.",
        tasks: [
          "Implement draft → submitted → district_approved → org_approved/rejected state machine",
          "Enforce creator ≠ approver rule and append before/after JSON diffs to audit_logs",
          "Build scoped KPI rollup dashboard and read-only auditor view",
        ],
      },
      {
        title: "Isolation Matrix Verification & Ship",
        whyItMatters: "Exhaustive negative tests are the only real proof of multi-tenant security.",
        tasks: [
          "Write isolation-matrix.test.ts covering 2 orgs × 2 districts × 4 roles",
          "Verify pooled requests never leak context between sequential tenants",
          "Deploy with separate DB owner vs app_user roles and seeded demo accounts",
        ],
      },
    ],
  },
];
