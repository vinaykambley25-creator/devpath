import type { ExpandedLesson } from "./types";

const STAGE_01_META = {
  stageSlug: "stage-01-computer-fundamentals",
  courseSlug: "computer-and-os-basics",
  courseTitle: "Computer & Operating System Basics",
  courseSubtitle: "Zero-to-one understanding of hardware, OS, files, processes, and the internet.",
  courseDescription:
    "Designed for students who have never written a single line of code. Learn how computers run software and how websites load over the internet.",
  courseLevel: "Beginner",
  courseIcon: "Monitor",
  moduleSlug: "how-computers-work",
  moduleTitle: "How Computers & The Internet Work",
  moduleDescription: "From CPU, RAM, and files to DNS, HTTP/HTTPS, and client-server web apps.",
} as const;

const STAGE_02_META = {
  stageSlug: "stage-02-programming-fundamentals",
  courseSlug: "programming-fundamentals-core",
  courseTitle: "Programming Fundamentals & Logic",
  courseSubtitle: "Master variables, types, conditions, loops, functions, arrays, strings, and debugging.",
  courseDescription:
    "Language-independent thinking skills that apply equally to JavaScript, Python, Java, and C++.",
  courseLevel: "Beginner",
  courseIcon: "Code2",
  moduleSlug: "core-building-blocks",
  moduleTitle: "Core Building Blocks of Code",
  moduleDescription: "Variables, data types, operators, control flow, functions, and problem-solving.",
} as const;

const STAGE_04_META = {
  stageSlug: "stage-04-html",
  courseSlug: "html5-complete",
  courseTitle: "HTML5 & Accessible Markup",
  courseSubtitle: "Structure modern, semantic, SEO-friendly, accessible web pages.",
  courseDescription:
    "Document structure, tags, links, images, lists, tables, forms, multimedia, semantics, ARIA/accessibility, and SEO.",
  courseLevel: "Beginner",
  courseIcon: "FileCode2",
  moduleSlug: "html-foundations",
  moduleTitle: "HTML Structure, Forms & Semantics",
  moduleDescription: "Build rock-solid accessible foundations before adding a single line of CSS.",
} as const;

const STAGE_05_META = {
  stageSlug: "stage-05-css",
  courseSlug: "modern-css-layouts",
  courseTitle: "Modern CSS & Responsive Design",
  courseSubtitle: "Box model, Flexbox, CSS Grid, media queries, animations, and UI polish.",
  courseDescription:
    "Everything needed to style clean, crisp, responsive interfaces without fighting layout bugs.",
  courseLevel: "Beginner",
  courseIcon: "Palette",
  moduleSlug: "css-layout-mastery",
  moduleTitle: "Box Model, Flexbox, Grid & Responsive CSS",
  moduleDescription: "Build layouts that adapt effortlessly across phones, tablets, and desktops.",
} as const;

export const LESSONS_BATCH_1: ExpandedLesson[] = [
  // =========================================================================
  // STAGE 01 — LESSON 1
  // =========================================================================
  {
    ...STAGE_01_META,
    slug: "windows-vs-linux-cli-fundamentals",
    title: "Windows vs Linux Command Line Fundamentals",
    summary:
      "Navigate PowerShell and Bash confidently by understanding shells, paths, environment variables, pipes, exit codes, and cross-OS differences.",
    estimatedMinutes: 35,
    difficulty: "Beginner",
    prerequisites: ["how-computers-os-and-files-work"],
    skillTags: ["CLI", "PowerShell", "Bash", "Windows", "Linux", "WSL"],
    references: [
      {
        label: "Microsoft Learn — PowerShell Overview",
        url: "https://learn.microsoft.com/en-us/powershell/scripting/overview",
        source: "Microsoft Learn",
      },
      {
        label: "Microsoft Learn — What is WSL?",
        url: "https://learn.microsoft.com/en-us/windows/wsl/about",
        source: "Microsoft Learn",
      },
      {
        label: "roadmap.sh — Linux Roadmap",
        url: "https://roadmap.sh/linux",
        source: "roadmap.sh",
      },
    ],
    officialReferences: [
      {
        label: "Microsoft Learn — PowerShell Overview",
        url: "https://learn.microsoft.com/en-us/powershell/scripting/overview",
        source: "Microsoft Learn",
        verification: "link only",
      },
      {
        label: "Microsoft Learn — What is WSL?",
        url: "https://learn.microsoft.com/en-us/windows/wsl/about",
        source: "Microsoft Learn",
        verification: "link only",
      },
      {
        label: "roadmap.sh — Linux Roadmap",
        url: "https://roadmap.sh/linux",
        source: "roadmap.sh",
        verification: "link only",
      },
    ],
    content: {
      introduction:
        "A graphical interface (GUI) is friendly for everyday tasks, but professional developers spend a huge part of their day in the command line interface (CLI). Whether you build on Windows PowerShell, macOS zsh, or a Linux server running Bash, mastering the core terminal mental model lets you automate work, run servers, inspect logs, and fix broken deployments in seconds.",
      objectives: [
        "Distinguish between a terminal emulator, a shell (PowerShell vs Bash), and the underlying OS kernel",
        "Navigate directories, create/copy/delete files, and read file contents in both Windows PowerShell and Linux Bash",
        "Connect commands using standard streams (`stdin`, `stdout`, `stderr`), pipes (`|`), and redirection (`>`, `>>`)",
        "Recognize cross-OS pitfalls such as path separators, line endings (`CRLF` vs `LF`), case sensitivity, and permissions",
      ],
      whatIsConcept:
        "A **shell** is a text-based program that reads commands you type, asks the operating system to execute them, and prints the results. Windows ships with **PowerShell** (and legacy `cmd.exe`), while Linux and macOS rely on POSIX shells like **Bash** and **zsh**. Both control the same fundamental ideas: a working directory, files, running processes, and environment variables.",
      whyImportant:
        "Nearly every modern developer workflow — Git, npm, Docker, database migrations, SSHing into cloud servers, and CI/CD pipelines — runs through a CLI. Knowing both Windows and Linux idioms prevents the classic 'works on my Windows laptop, breaks in our Linux container' failure.",
      whereUsed:
        "Local development laptops, WSL2 (Windows Subsystem for Linux), GitHub Actions runners, Docker containers, Kubernetes pods, and cloud Linux VMs.",
      beginnerExplanation:
        "Think of the GUI like ordering food by pointing at pictures on a touchscreen kiosk — easy to start, limited to fixed buttons. The command line is like talking directly to a sharp kitchen manager in short, exact sentences: 'list every ingredient in this drawer,' 'create a folder called salads,' or 'find every recipe containing garlic.' Once you learn 10–15 verbs, typing is far faster than clicking through nested folders.",
      intermediateExplanation:
        "Every command receives three invisible channels: **stdin** (input stream), **stdout** (normal output), and **stderr** (error output), plus a numeric **exit code** (`0` means success, non-zero means failure). Bash treats streams as plain **text**, so you pipe strings into `grep`, `awk`, or `wc`. PowerShell treats pipeline items as **structured .NET objects**, letting you filter cleanly with `Where-Object { $_.Length -gt 1KB }` without fragile text parsing. Both rely on the `PATH` environment variable to locate executable binaries when you type names like `node`, `git`, or `python`.",
      advancedExplanation:
        "Production automation demands cross-platform determinism. Windows writes **CRLF (`\\r\\n`)** line endings by default, which breaks Linux shell scripts with cryptic `bad interpreter: /bin/bash^M` errors unless `.gitattributes` enforces `LF`. Linux enforces **POSIX permission bits** (`rwx` for owner/group/other) and execute flags (`chmod +x`), whereas Windows uses NTFS Access Control Lists (ACLs). In CI/CD scripts, always run Bash with `set -euo pipefail` so silent command failures, unset variables, or broken pipe stages abort immediately rather than deploying partial artifacts.",
      terminology: [
        {
          term: "Shell vs Terminal",
          definition: "The terminal is the window that draws text (Windows Terminal, iTerm2); the shell is the interpreter inside it (PowerShell, Bash, zsh).",
        },
        {
          term: "PATH Variable",
          definition: "An environment variable listing folders the shell searches when you run a command name without its full file path.",
        },
        {
          term: "Pipe (|)",
          definition: "Operator that feeds the output (`stdout` or objects) of one command directly as the input of the next command.",
        },
        {
          term: "Exit Code",
          definition: "Integer returned when a command finishes: `0` signals success; any non-zero value (like `1` or `127`) signals an error.",
        },
        {
          term: "WSL2",
          definition: "Windows Subsystem for Linux 2 — runs a real Linux kernel inside Windows so you get native Bash tooling without dual-booting.",
        },
      ],
      diagramSvgType: "flow",
      diagramTitle: "How a Shell Executes Your Command",
      diagramCaption: "Your typed text flows through the shell, resolves via PATH, runs as an OS process, and returns output plus an exit code.",
      diagramNodes: [
        { label: "Terminal Window", sublabel: "Captures keystrokes", tone: "slate" },
        { label: "Shell Interpreter", sublabel: "Bash / PowerShell", tone: "blue" },
        { label: "OS Process", sublabel: "Executes binary in PATH", tone: "cyan" },
        { label: "Streams & Exit Code", sublabel: "stdout, stderr, 0 / !=0", tone: "emerald" },
      ],
      realWorldExamples: [
        {
          title: "Finding What Is Blocking Port 3000",
          scenario: "Your dev server crashes with `EADDRINUSE: address already in use :::3000`.",
          explanation: "On Linux/macOS you run `lsof -i :3000` to find the stuck PID and `kill <PID>`. On Windows PowerShell you run `Get-NetTCPConnection -LocalPort 3000` and `Stop-Process -Id <PID>`. Same concept, OS-specific verb.",
        },
        {
          title: "Broken Shell Script After Cloning on Windows",
          scenario: "A teammate pushes `deploy.sh` from Windows and Linux CI fails with `/bin/bash^M: bad interpreter`.",
          explanation: "Git on Windows converted `LF` line endings to `CRLF`. Fixing `.gitattributes` (`*.sh text eol=lf`) ensures Linux receives clean `LF` endings on every checkout.",
        },
      ],
      syntaxBlock: `# Linux / macOS / WSL (Bash)           # Windows (PowerShell)
pwd                                    # Get-Location        (alias: pwd)
ls -la                                 # Get-ChildItem -Force (alias: ls)
mkdir -p src/utils                     # New-Item -ItemType Directory src/utils -Force
cat package.json | grep "next"         # Get-Content package.json | Select-String "next"
export API_URL="https://api.test"      # $env:API_URL = "https://api.test"
echo $?                                # $LASTEXITCODE (native apps) / $? (bool)`,
      syntaxLanguage: "bash",
      codeExamples: [
        {
          title: "Safe Log Search & Summary Pipeline (Bash)",
          language: "bash",
          code: `set -euo pipefail
mkdir -p reports
grep -i "ERROR" app.log > reports/errors.txt || true
wc -l reports/errors.txt`,
          lineByLine: [
            { line: `set -euo pipefail`, explanation: "Fail fast on command errors (`-e`), unset variables (`-u`), and failed stages inside pipes (`pipefail`)." },
            { line: `mkdir -p reports`, explanation: "Creates the `reports` directory safely; `-p` avoids failing if it already exists." },
            { line: `grep -i "ERROR" app.log > reports/errors.txt || true`, explanation: "Searches case-insensitively for `ERROR`, redirects matches into a file, and prevents exit code 1 (no matches) from aborting the script." },
            { line: `wc -l reports/errors.txt`, explanation: "Counts and prints the total number of captured error lines." },
          ],
        },
      ],
      practicalDemo:
        "Open PowerShell (on Windows) or Bash (on WSL/macOS/Linux). Create a temp folder `cli-lab`, create a file `notes.txt` with three lines (one containing `TODO`), then filter only the `TODO` line using `Select-String` (PowerShell) or `grep` (Bash) and save the result to `todos.txt`.",
      commonMistakes: [
        {
          mistake: "Hardcoding backslashes (`C:\\\\app\\\\data.json`) or Bash syntax inside cross-platform npm scripts",
          why: "Commands like `export NODE_ENV=prod` fail on Windows `cmd.exe`/PowerShell, and backslash paths break on Linux CI runners.",
          fix: "Use forward slashes in code, `path.join()` in Node.js, and tools like `cross-env` or Node scripts for package tasks.",
        },
        {
          mistake: "Using `rm -rf` or `Remove-Item -Recurse -Force` with unquoted variables or wrong working directory",
          why: "If `$DIR` is empty or contains spaces, the shell can expand the path unexpectedly and permanently delete critical files — there is no Recycle Bin.",
          fix: "Always quote variables (`rm -rf \"$DIR\"`), confirm `pwd` first, and verify variables are non-empty (`: \"${DIR:?must be set}\"`).",
        },
      ],
      debuggingGuidance: [
        "When you see `command not found` (Bash) or `is not recognized as the name of a cmdlet` (PowerShell), inspect your `PATH` (`echo $PATH` or `$env:PATH -split ';'`) and restart your terminal after installing new tools.",
        "When a chained command behaves unexpectedly, run each stage before the `|` pipe one at a time to inspect what data is actually flowing downstream.",
      ],
      bestPractices: [
        "Add a `.gitattributes` file with `* text=auto eol=lf` in shared repositories so Windows and Linux developers never fight `CRLF`/`LF` diffs.",
        "Prefer PowerShell or WSL2 over legacy `cmd.exe` on Windows, and keep shell scripts concise, quoted, and checked with ShellCheck when targeting Linux.",
      ],
      interviewQuestions: [
        {
          question: "What is the key architectural difference between Bash pipes and PowerShell pipes?",
          answer: "Bash pipes pass unstructured plain-text byte streams between commands, so downstream tools parse text with `grep`, `cut`, or `awk`. PowerShell pipes pass structured .NET objects, allowing downstream cmdlets to filter and select properties directly by name without fragile string parsing.",
          difficulty: "Intermediate",
        },
        {
          question: "Why might a script written on Windows fail on a Linux server even when the code syntax is valid?",
          answer: "Common causes include `CRLF` line endings breaking the shebang (`#!/usr/bin/env bash`), missing execute permission (`chmod +x`), case-sensitive filenames (`Config.json` vs `config.json`), and Windows-style `\\` path separators or drive letters (`C:\\`).",
          difficulty: "Beginner",
        },
      ],
      lessonSummary:
        "Windows PowerShell and Linux Bash differ in syntax, object vs text pipelines, path separators, line endings, and permissions — yet both control the same OS concepts: directories, streams, environment variables, processes, and exit codes. Mastering both turns cross-platform errors from mysteries into quick fixes.",
      practicePrompts: [
        "Write down the equivalent PowerShell and Bash commands for: showing current path, listing hidden files, creating nested folders, searching text in a file, and setting a temporary environment variable.",
        "Print your system `PATH` variable and count how many directories your shell searches when resolving commands.",
      ],
      completionChecklist: [
        "I can explain the difference between a terminal emulator and a shell",
        "I can pipe commands and check exit codes in Bash or PowerShell",
        "I can diagnose `CRLF` vs `LF`, case-sensitivity, and `PATH` issues",
      ],
    },
    quiz: {
      slug: "quiz-windows-vs-linux-cli",
      title: "Windows vs Linux CLI Fundamentals Check",
      category: "Computer Fundamentals",
      questions: [
        {
          prompt: "What does an exit code of `0` indicate when a CLI command completes?",
          options: [
            "The command returned zero lines of output",
            "The command succeeded without error",
            "The command timed out waiting for input",
            "The command was cancelled by the user",
          ],
          correctIdx: 1,
          explanation: "Across POSIX (Linux/macOS) and Windows conventions, exit code `0` means success and any non-zero code signals an error.",
          topicTag: "CLI",
        },
        {
          prompt: "Which difference causes a Bash script saved on Windows to fail with `bad interpreter: /bin/bash^M` on Linux?",
          options: [
            "Case-sensitive folders",
            "Missing admin privileges",
            "CRLF (`\\r\\n`) line endings instead of LF (`\\n`)",
            "PowerShell object serialization",
          ],
          correctIdx: 2,
          explanation: "The trailing carriage return (`\\r`, shown as `^M`) becomes part of the shebang path on Linux and prevents Bash from executing.",
          topicTag: "Cross-OS",
        },
        {
          prompt: "What is the role of the `PATH` environment variable?",
          options: [
            "Stores the URL of the default web browser",
            "Lists directories the shell searches to locate executable commands",
            "Saves your terminal color theme settings",
            "Tracks the last 100 directories visited with `cd`",
          ],
          correctIdx: 1,
          explanation: "When you type `git` or `node`, the shell scans folders listed in `PATH` in order to find the executable binary.",
          topicTag: "Environment Variables",
        },
      ],
    },
    assignment: {
      title: "Cross-OS CLI Cheat Sheet & Log Filter",
      prompt:
        "Create a `cli-cheatsheet.md` comparing 8 everyday file/process tasks side-by-side in PowerShell and Bash, then run a real command pipeline against a sample 20-line log file to count how many lines contain `ERROR` and save them to `errors.txt`.",
      deliverables: [
        "`cli-cheatsheet.md` with 8 side-by-side PowerShell/Bash commands",
        "Sample `app.log` and generated `errors.txt` produced via a CLI pipe/redirection",
      ],
      rubric: [
        "All 8 command pairs are accurate and runnable",
        "Uses redirection (`>`) and piping (`|`) correctly without manual copy-paste",
      ],
      estimatedMinutes: 20,
    },
  },

  // =========================================================================
  // STAGE 01 — LESSON 2
  // =========================================================================
  {
    ...STAGE_01_META,
    slug: "browser-rendering-and-web-apps",
    title: "Browser Rendering and Web Applications",
    summary:
      "Trace the Critical Rendering Path from raw HTML/CSS/JS bytes to pixels on screen, and compare MPA, SPA, SSR, and SSG web architectures.",
    estimatedMinutes: 35,
    difficulty: "Beginner",
    prerequisites: ["how-the-internet-dns-http-work"],
    skillTags: ["Browsers", "DOM", "CSSOM", "Rendering", "Web Apps", "Performance"],
    references: [
      {
        label: "MDN — How Browsers Work",
        url: "https://developer.mozilla.org/en-US/docs/Web/Performance/How_browsers_work",
        source: "MDN",
      },
      {
        label: "MDN — Introduction to the DOM",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction",
        source: "MDN",
      },
      {
        label: "roadmap.sh — Frontend Roadmap",
        url: "https://roadmap.sh/frontend",
        source: "roadmap.sh",
      },
    ],
    officialReferences: [
      {
        label: "MDN — How Browsers Work",
        url: "https://developer.mozilla.org/en-US/docs/Web/Performance/How_browsers_work",
        source: "MDN",
        verification: "link only",
      },
      {
        label: "MDN — Introduction to the DOM",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction",
        source: "MDN",
        verification: "link only",
      },
      {
        label: "roadmap.sh — Frontend Roadmap",
        url: "https://roadmap.sh/frontend",
        source: "roadmap.sh",
        verification: "link only",
      },
    ],
    content: {
      introduction:
        "When you press Enter on a URL, the server responds with plain text bytes of HTML, CSS, and JavaScript. Yet milliseconds later you see sharp typography, responsive grids, smooth animations, and interactive buttons. Understanding how the browser converts bytes into pixels — and how JavaScript participates — is the single biggest unlock for frontend performance and debugging.",
      objectives: [
        "Trace the Critical Rendering Path: HTML -> DOM, CSS -> CSSOM, Render Tree, Layout, Paint, and Composite",
        "Explain how render-blocking CSS and parser-blocking `<script>` tags affect initial page load",
        "Distinguish between **Layout (Reflow)**, **Paint**, and **Composite** updates when CSS/JS changes",
        "Compare Multi-Page Apps (MPA), Single-Page Apps (SPA), Server-Side Rendering (SSR), and Static Site Generation (SSG)",
      ],
      whatIsConcept:
        "A modern browser (Chrome/Blink, Safari/WebKit, Firefox/Gecko) contains a **rendering engine** that parses HTML into the **DOM**, parses CSS into the **CSSOM**, merges them into a **Render Tree**, calculates element geometry (**Layout**), draws pixels (**Paint**), and stitches layers on the GPU (**Composite**). A web application builds interactive experiences on top of this pipeline plus browser APIs (Fetch, Storage, History).",
      whyImportant:
        "If you animate `width` or `top`, the browser may redo expensive Layout and Paint work on every frame, causing visible jank. If you block the parser with huge synchronous scripts, users stare at a blank white screen. Knowing the pipeline tells you *why* certain patterns are fast and others crawl.",
      whereUsed:
        "Every web frontend: vanilla HTML/JS sites, React/Next.js apps, Vue/Nuxt dashboards, browser extensions, and mobile WebViews.",
      beginnerExplanation:
        "Think of building a magazine page from a recipe:\n1. **DOM** is the printed outline of every heading, paragraph, and image.\n2. **CSSOM** is the designer's rulebook saying which headings are blue and how big margins are.\n3. **Render Tree** combines both, skipping hidden items (`display: none`).\n4. **Layout** measures exact boxes on the page with a ruler.\n5. **Paint** colors the ink, borders, and shadows.\n6. **Composite** stacks transparent acetate sheets together so sliding one sheet (like a popup) doesn't force redrawing the whole page.",
      intermediateExplanation:
        "By default, `<link rel=\"stylesheet\">` is **render-blocking** (the browser waits to paint until CSS finishes downloading so users don't see an ugly flash of unstyled content), while plain `<script>` tags are **parser-blocking** (HTML parsing pauses to download and execute JS because JS might call `document.write` or modify the DOM). Adding `defer` downloads JS in parallel and executes it in order *after* HTML parsing completes, keeping first paint snappy. Modern frameworks build web apps as **SPAs** (browser fetches JSON and updates DOM via JS), **SSR** (server renders HTML per request then hydrates JS), or **SSG** (HTML prebuilt at deploy time).",
      advancedExplanation:
        "High-frame-rate UIs target 60fps (16.6ms budget per frame, or 8.3ms at 120Hz) while competing on the browser's single **main thread** alongside JS execution, style recalculation, and layout. Reading geometry properties like `offsetHeight` immediately after mutating styles forces **layout thrashing** (synchronous reflow). GPU-accelerated properties like `transform` and `opacity` can skip Layout and Paint entirely, executing on the **compositor thread**. Measure real bottlenecks with Core Web Vitals: **LCP** (largest paint), **INP** (input responsiveness), and **CLS** (visual stability).",
      terminology: [
        {
          term: "DOM (Document Object Model)",
          definition: "Tree of live JavaScript-accessible nodes representing the HTML structure of the loaded page.",
        },
        {
          term: "CSSOM",
          definition: "CSS Object Model — tree mapping CSS rules and specificity to elements so computed styles can be resolved.",
        },
        {
          term: "Reflow (Layout)",
          definition: "Calculating exact pixel positions and dimensions of visible elements whenever size, font, or structure changes.",
        },
        {
          term: "Hydration",
          definition: "Attaching client-side JavaScript event listeners and state onto HTML that was already rendered by the server (SSR/SSG).",
        },
      ],
      diagramSvgType: "layers",
      diagramTitle: "Browser Critical Rendering Path",
      diagramCaption: "HTML and CSS converge into the Render Tree before geometry is calculated, painted, and composited on the GPU.",
      diagramNodes: [
        { label: "DOM + CSSOM", sublabel: "Parsed HTML & CSS trees", tone: "blue" },
        { label: "Render Tree", sublabel: "Only visible styled nodes", tone: "cyan" },
        { label: "Layout & Paint", sublabel: "Box geometry & pixels", tone: "purple" },
        { label: "Composite (GPU)", sublabel: "Final stacked frame", tone: "emerald" },
      ],
      realWorldExamples: [
        {
          title: "Smooth Drawer Animation vs Janky Width Animation",
          scenario: "Sliding a sidebar using `left: 0` drops to 20fps on mid-range phones.",
          explanation: "Changing `left` triggers Layout and Paint every frame. Replacing it with `transform: translateX(0)` stays on the GPU compositor thread for smooth 60fps.",
        },
        {
          title: "Why News Sites Choose SSR/SSG Over Pure SPA",
          scenario: "A pure client-rendered blog shows a blank `<div id=\"root\"></div>` until 400KB of JS finishes running.",
          explanation: "SSR/SSG sends complete HTML on the first response so users and search engine crawlers see readable content immediately, improving LCP and SEO.",
        },
      ],
      syntaxBlock: `<!-- Load styles early so the browser knows layout rules quickly -->
<link rel="stylesheet" href="/styles.css" />

<!-- Defer JS so HTML parsing is NOT blocked; runs in order before DOMContentLoaded -->
<script src="/app.js" defer></script>

<!-- Async JS for independent scripts like analytics (execution order not guaranteed) -->
<script src="/analytics.js" async></script>`,
      syntaxLanguage: "html",
      codeExamples: [
        {
          title: "Avoiding Layout Thrashing in JavaScript",
          language: "javascript",
          code: `// Batch reads BEFORE writes so the browser runs layout only once
const cards = document.querySelectorAll(".card");
const heights = [...cards].map((card) => card.getBoundingClientRect().height);

cards.forEach((card, index) => {
  card.style.setProperty("--measured-h", heights[index] + "px");
  card.style.transform = "translateY(0)";
});`,
          lineByLine: [
            { line: `const cards = document.querySelectorAll(".card");`, explanation: "Queries all `.card` DOM nodes once instead of repeatedly inside a loop." },
            { line: `const heights = [...cards].map((card) => card.getBoundingClientRect().height);`, explanation: "Performs all geometry reads together before making any style mutation." },
            { line: `cards.forEach((card, index) => {`, explanation: "Loops through cards to apply updates in a dedicated write phase." },
            { line: `card.style.transform = "translateY(0)";`, explanation: "Uses compositor-friendly `transform` instead of changing `top` or `margin-top`." },
          ],
        },
      ],
      practicalDemo:
        "Open Chrome/Edge DevTools -> **Performance** tab, click Record, reload any site, and look at the waterfall: notice HTML parsing (`Parse HTML`), CSS/JS downloads, `Recalculate Style`, `Layout`, and `Paint` frames.",
      commonMistakes: [
        {
          mistake: "Putting a large synchronous `<script>` tag inside `<head>` without `defer` or `async`",
          why: "The HTML parser freezes completely while downloading and executing the script, leaving users staring at a white screen.",
          fix: "Add `defer` to app scripts in `<head>` (or use `<script type=\"module\">`, which is deferred automatically).",
        },
        {
          mistake: "Interleaving DOM style writes and layout reads inside a loop",
          why: "Each read after a write forces the browser to recalculate layout synchronously (layout thrashing), stalling the main thread.",
          fix: "Read all measurements first into variables, then batch all DOM/style writes together.",
        },
      ],
      debuggingGuidance: [
        "If an animation stutters, turn on DevTools Rendering -> **Paint flashing** to spot green boxes repainting unnecessarily on every frame.",
        "If page elements jump while loading (high CLS), inspect images and embeds without explicit `width`/`height` or `aspect-ratio` attributes.",
      ],
      bestPractices: [
        "Reserve explicit `width`/`height` (or CSS `aspect-ratio`) on images and ads so the browser reserves layout space before assets download.",
        "Animate only `transform` and `opacity` whenever possible, and pick SSR/SSG for content-heavy public pages that benefit from fast First Contentful Paint.",
      ],
      interviewQuestions: [
        {
          question: "What is the difference between `<script>`, `<script defer>`, and `<script async>`?",
          answer: "A plain `<script>` blocks HTML parsing while it downloads and executes. `async` downloads in parallel and executes immediately upon arrival (pausing parsing, unordered). `defer` downloads in parallel and executes in document order only after HTML parsing finishes.",
          difficulty: "Intermediate",
        },
        {
          question: "Why is `display: none` absent from the Render Tree while `visibility: hidden` stays inside it?",
          answer: "`display: none` removes the element from layout entirely, so it takes zero space and is excluded from the Render Tree. `visibility: hidden` still occupies its layout box on the page, so it remains in the Render Tree and simply skips painting pixels.",
          difficulty: "Intermediate",
        },
      ],
      lessonSummary:
        "Browsers transform network bytes into pixels through DOM, CSSOM, Render Tree, Layout, Paint, and Composite. Respecting the main thread with deferred scripts, batched DOM reads/writes, reserved media dimensions, and GPU-composited animations makes web apps feel instantaneous.",
      practicePrompts: [
        "Inspect a favorite website in DevTools -> Network and identify whether the initial HTML response contains the page text (SSR/SSG) or just an empty root `<div>` (pure SPA).",
        "Refactor a small hover card animation from changing `margin-top` to using `transform: translateY(-4px)` and compare Paint flashing in DevTools.",
      ],
      completionChecklist: [
        "I can list the 6 stages from HTML/CSS bytes to composited pixels",
        "I know when to use `defer` vs `async` on script tags",
        "I can explain MPA, SPA, SSR, and SSG trade-offs in plain language",
      ],
    },
    quiz: {
      slug: "quiz-browser-rendering",
      title: "Browser Rendering & Web Apps Check",
      category: "Web Fundamentals",
      questions: [
        {
          prompt: "Which stage combines the DOM and CSSOM while excluding `display: none` nodes?",
          options: ["Paint", "Render Tree", "Composite", "Hydration"],
          correctIdx: 1,
          explanation: "The Render Tree contains only visible elements with their resolved styles; `display: none` elements are omitted.",
          topicTag: "Rendering",
        },
        {
          prompt: "Which CSS property change is cheapest to animate because it can skip Layout and Paint?",
          options: ["`width`", "`top`", "`transform`", "`padding`"],
          correctIdx: 2,
          explanation: "`transform` (and `opacity`) can be handled directly on the GPU compositor thread without triggering Layout or Paint.",
          topicTag: "Performance",
        },
        {
          prompt: "What happens when a `<script src=\"app.js\" defer></script>` tag is placed in `<head>`?",
          options: [
            "It blocks HTML parsing until download completes",
            "It runs before the DOM is parsed in random order",
            "It downloads in parallel and executes in order after HTML parsing completes",
            "It is only downloaded when the user clicks the page",
          ],
          correctIdx: 2,
          explanation: "`defer` prevents parser blocking while preserving script execution order after document parsing.",
          topicTag: "HTML Loading",
        },
      ],
    },
    assignment: {
      title: "Critical Rendering Path Audit",
      prompt:
        "Pick one real public website, inspect its initial HTML response and DevTools Network/Performance panel, and write a 1-page audit noting its rendering model (MPA/SPA/SSR/SSG), any render-blocking scripts, and 2 concrete optimization recommendations.",
      deliverables: [
        "Short markdown audit report with observed Network timings",
        "Two actionable improvements mapped to DOM/CSSOM/Layout/Paint/Composite stages",
      ],
      rubric: [
        "Correctly identifies whether initial HTML contains main content",
        "Explains optimization impact using accurate browser pipeline terminology",
      ],
      estimatedMinutes: 25,
    },
  },

  // =========================================================================
  // STAGE 02 — LESSON 3
  // =========================================================================
  {
    ...STAGE_02_META,
    slug: "strings-arrays-and-objects",
    title: "Strings, Arrays and Objects",
    summary:
      "Master the three workhorse data structures in every language: immutable text strings, ordered lists/arrays, and key-value objects/maps.",
    estimatedMinutes: 45,
    difficulty: "Beginner",
    prerequisites: ["variables-data-types-and-memory"],
    skillTags: ["Strings", "Arrays", "Objects", "Data Structures", "Immutability", "JavaScript"],
    references: [
      {
        label: "MDN — String Reference",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String",
        source: "MDN",
      },
      {
        label: "MDN — Array Reference",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array",
        source: "MDN",
      },
      {
        label: "MDN — Working with Objects",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects",
        source: "MDN",
      },
    ],
    officialReferences: [
      {
        label: "MDN — String Reference",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String",
        source: "MDN",
        verification: "link only",
      },
      {
        label: "MDN — Array Reference",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array",
        source: "MDN",
        verification: "link only",
      },
      {
        label: "MDN — Working with Objects",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects",
        source: "MDN",
        verification: "link only",
      },
    ],
    content: {
      introduction:
        "Almost every real-world software feature — shopping carts, chat messages, user profiles, JSON API responses, and CSV reports — is modeled with just three building blocks: **strings** (text), **arrays** (ordered collections), and **objects** (named key-value records). Once you understand how they store, copy, and transform data, writing clean algorithms in any language becomes intuitive.",
      objectives: [
        "Manipulate strings safely while remembering that strings are immutable in JavaScript, Python, and Java",
        "Choose between mutating array operations (`push`, `splice`, `sort`) and non-mutating ones (`map`, `filter`, `slice`, `toSorted`)",
        "Model structured entities with objects, access keys via dot vs bracket notation, and use destructuring cleanly",
        "Avoid reference-copy bugs by understanding shallow vs deep copies",
      ],
      whatIsConcept:
        "- A **string** is an ordered, immutable sequence of characters (`\"hello\"`).\n- An **array** (called a `list` in Python) is an ordered, zero-indexed collection of items (`[\"a\", \"b\", \"c\"]`).\n- An **object** (called a `dict` in Python or `Map`/`HashMap` in Java) stores values under named keys (`{ name: \"Asha\", role: \"Dev\" }`).",
      whyImportant:
        "90% of bugs beginners hit in frontend/backend apps come from accidentally mutating a shared array/object, treating `\"10\" + 5` as math (`\"105\"`), or assuming copying an object (`const b = a`) duplicates nested data.",
      whereUsed:
        "JSON payloads in REST APIs, React/Vue component state, database query rows, form validation, search/filtering pipelines, and configuration files.",
      beginnerExplanation:
        "Think of organizing a backpack for school:\n- A **string** is a printed sentence on a postcard — you can read any letter or photocopy a changed version, but you cannot erase one letter inside the printed card itself.\n- An **array** is a numbered locker row (Locker 0, Locker 1, Locker 2...) where order matters.\n- An **object** is a labeled contact card: instead of memorizing 'slot 0 is phone number', you look up `contact.phone` directly by name.",
      intermediateExplanation:
        "In JavaScript, Python, and Java, **primitives** like strings are copied by value, while **arrays and objects are passed by reference** (variables point to the same location in heap memory). That means `const copy = user; copy.name = \"Sam\";` also changes `user.name`! Use spread syntax (`{ ...user }`, `[...items]`) for **shallow copies**, and chain immutable array methods like `items.filter(...).map(...)` to keep state updates predictable.",
      advancedExplanation:
        "Algorithmically, object/hash-map key lookups run in **O(1)** average time, whereas scanning an array with `includes`/`find` takes **O(n)** — converting a list of IDs into a `Set` or `Map` turns nested O(n²) loops into O(n). For strings, avoid building giant strings inside tight loops in languages with immutable strings when O(n) buffer builders exist. For deeply nested structures, prefer `structuredClone(obj)` over `JSON.parse(JSON.stringify(obj))` because `JSON` silently drops `undefined`, functions, `Date` types, `Map`, and `Set`, and fails on circular references.",
      terminology: [
        {
          term: "Immutability",
          definition: "A property where a value cannot be altered in place; transformations return a brand-new value instead.",
        },
        {
          term: "Zero-Based Indexing",
          definition: "Addressing the first item in a string or array at index `0`, so the last item sits at `length - 1`.",
        },
        {
          term: "Shallow Copy",
          definition: "Copying only the top level of an object or array (`{ ...obj }`); nested objects inside still share references.",
        },
        {
          term: "Destructuring",
          definition: "Concise syntax (`const { name, role } = user` or `const [first] = list`) to unpack values into variables.",
        },
      ],
      diagramSvgType: "tree",
      diagramTitle: "Combining Strings, Arrays, and Objects (JSON Shape)",
      diagramCaption: "Real API data nests arrays and objects containing primitive strings, numbers, and booleans.",
      diagramNodes: [
        { label: "Object {}", sublabel: "Named fields (user)", tone: "blue" },
        { label: "String \"...\"", sublabel: "Immutable text (name)", tone: "slate" },
        { label: "Array []", sublabel: "Ordered list (orders)", tone: "cyan" },
        { label: "Nested Object {}", sublabel: "Item record (id, total)", tone: "emerald" },
      ],
      realWorldExamples: [
        {
          title: "React State Update Not Re-Rendering",
          scenario: "You call `tasks.push(newTask)` and pass the same `tasks` variable back into `setTasks(tasks)`, and the UI refuses to update.",
          explanation: "Because arrays are compared by reference, React sees the same memory address and skips re-rendering. Calling `setTasks([...tasks, newTask])` creates a new reference.",
        },
        {
          title: "Fast Duplicate Detection on 50,000 Emails",
          scenario: "Checking `seen.includes(email)` inside a loop over 50,000 user records takes seconds.",
          explanation: "Switching `seen` from an array (`O(n)` scan) to a `Set` (`O(1)` lookup) finishes the same deduplication in milliseconds.",
        },
      ],
      syntaxBlock: `// String (immutable): returns a new string
const clean = "  Ada Lovelace  ".trim().toLowerCase();

// Array (ordered): non-mutating transform
const doubled = [1, 2, 3].filter((n) => n > 1).map((n) => n * 2); // [4, 6]

// Object (key-value): destructuring & safe shallow copy
const user = { id: 1, name: "Ada", role: "engineer" };
const updated = { ...user, role: "lead" };
const key = "name";
console.log(updated[key]); // Bracket notation for dynamic keys`,
      syntaxLanguage: "javascript",
      codeExamples: [
        {
          title: "Grouping & Summarizing Orders Safely",
          language: "javascript",
          code: `const orders = [
  { customer: " Asha ", total: 120, paid: true },
  { customer: "Ravi", total: 80, paid: false },
  { customer: "asha", total: 30, paid: true },
];

const revenueByCustomer = orders
  .filter((order) => order.paid)
  .reduce((acc, order) => {
    const key = order.customer.trim().toLowerCase();
    acc[key] = (acc[key] ?? 0) + order.total;
    return acc;
  }, {});

console.log(revenueByCustomer); // { asha: 150 }`,
          lineByLine: [
            { line: `.filter((order) => order.paid)`, explanation: "Keeps only paid orders without mutating the original `orders` array." },
            { line: `.reduce((acc, order) => {`, explanation: "Aggregates filtered items into a single summary object starting from `{}`." },
            { line: `const key = order.customer.trim().toLowerCase();`, explanation: "Normalizes whitespace and letter case so `\" Asha \"` and `\"asha\"` merge accurately." },
            { line: `acc[key] = (acc[key] ?? 0) + order.total;`, explanation: "Uses nullish coalescing (`??`) to default missing keys to `0` before adding the order total." },
          ],
        },
      ],
      practicalDemo:
        "Open your browser console (or run Node.js). Define `const original = { name: \"Dev\", skills: [\"HTML\"] };`, make a shallow copy `{ ...original }`, push `\"CSS\"` onto `copy.skills`, and observe that `original.skills` also changed! Then repeat using `structuredClone(original)`.",
      commonMistakes: [
        {
          mistake: "Calling `.sort()` directly on a prop/state array (e.g., `const sorted = items.sort()`)",
          why: "`Array.prototype.sort()` mutates the array *in place* and returns the same reference; also, without a comparator, `[10, 2].sort()` sorts lexicographically as `[10, 2]` instead of `[2, 10]`.",
          fix: "Copy first or use `toSorted((a, b) => a - b)` so the original array stays untouched and numbers sort numerically.",
        },
        {
          mistake: "Assuming `user.key` reads a variable named `key`",
          why: "Dot notation always looks up the literal property name `\"key\"`, returning `undefined` when the key is dynamic.",
          fix: "Use bracket notation `user[key]` whenever the property name comes from a variable or contains spaces/hyphens.",
        },
      ],
      debuggingGuidance: [
        "When an expected property prints `undefined`, run `console.log(Object.keys(obj))` to check for typos, trailing spaces, or mismatched casing in the actual object keys.",
        "To verify whether two variables secretly share the same array/object in memory, test `a === b` in the debugger/console — `true` means mutating one alters the other.",
      ],
      bestPractices: [
        "Normalize user-entered strings (`.trim()`, `.toLowerCase()`) at the boundary before storing or comparing keys/emails.",
        "Prefer immutable methods (`map`, `filter`, `slice`, spread, `structuredClone`) for application state, and use `Set`/`Map` for frequent lookups or dynamic keys.",
      ],
      interviewQuestions: [
        {
          question: "What is the difference between a shallow copy and a deep copy of an object?",
          answer: "A shallow copy (e.g., `{ ...obj }` or `Object.assign`) duplicates only top-level properties; nested objects/arrays still share memory references with the original. A deep copy (e.g., `structuredClone(obj)`) recursively clones nested structures so edits never leak back.",
          difficulty: "Intermediate",
        },
        {
          question: "Why does `[1, 10, 2].sort()` return `[1, 10, 2]` in JavaScript?",
          answer: "By default, `sort()` converts elements to strings and orders them by UTF-16 code units, so `\"10\"` precedes `\"2\"`. Passing a comparator `(a, b) => a - b` sorts them numerically.",
          difficulty: "Beginner",
        },
      ],
      lessonSummary:
        "Strings hold immutable text, arrays store ordered zero-indexed lists, and objects map named keys to values. Knowing reference semantics, shallow vs deep copies, and O(1) lookup structures (`Object`/`Map`/`Set`) eliminates whole categories of subtle state and performance bugs.",
      practicePrompts: [
        "Write a function that accepts a sentence string and returns an object counting how many times each lowercase word appears (ignoring extra spaces).",
        "Given an array of product objects `{ name, price, inStock }`, return a new array of names of in-stock products sorted by price ascending without mutating the input.",
      ],
      completionChecklist: [
        "I know why modifying a string requires reassigning a new string",
        "I can distinguish mutating array methods from non-mutating ones",
        "I can explain shallow vs deep copy with a concrete nested-object example",
      ],
    },
    quiz: {
      slug: "quiz-strings-arrays-objects",
      title: "Strings, Arrays & Objects Check",
      category: "Programming Fundamentals",
      questions: [
        {
          prompt: "Given `const a = { user: { name: 'Mia' } }; const b = { ...a }; b.user.name = 'Leo';`, what is `a.user.name`?",
          options: ["`'Mia'`", "`'Leo'`", "`undefined`", "Throws a TypeError"],
          correctIdx: 1,
          explanation: "Object spread creates a shallow copy; `a.user` and `b.user` still reference the same nested object.",
          topicTag: "References",
        },
        {
          prompt: "Which expression safely reads the property whose name is stored in the variable `field`?",
          options: ["`record.field`", "`record[field]`", "`record->field`", "`record.(field)`"],
          correctIdx: 1,
          explanation: "Bracket notation evaluates the variable `field` dynamically, whereas dot notation looks up a literal key named `field`.",
          topicTag: "Objects",
        },
        {
          prompt: "Which array method creates a NEW array containing only elements that pass a test, without modifying the original?",
          options: ["`splice()`", "`push()`", "`filter()`", "`sort()`"],
          correctIdx: 2,
          explanation: "`filter()` is non-mutating and returns a brand-new array with matching items.",
          topicTag: "Arrays",
        },
      ],
    },
    assignment: {
      title: "Student Score Analyzer",
      prompt:
        "Write a script that takes an array of messy student submissions `{ name, score, submitted }` (mixed casing, leading/trailing spaces, some unsubmitted) and produces: (1) a deduplicated map of average scores, (2) a sorted leaderboard without mutating the source array, and (3) a summary string.",
      deliverables: [
        "Working JavaScript/Python/Java script using string normalization, array transforms, and objects/maps",
        "Console output verifying the original input array remains unchanged",
      ],
      rubric: [
        "Handles whitespace and case differences cleanly",
        "Uses non-mutating sorting/filtering and accurate numeric aggregation",
      ],
      estimatedMinutes: 30,
    },
  },

  // =========================================================================
  // STAGE 02 — LESSON 4
  // =========================================================================
  {
    ...STAGE_02_META,
    slug: "error-handling-and-debugging-mindset",
    title: "Error Handling and Debugging Mindset",
    summary:
      "Replace guesswork with a repeatable debugging loop: read stack traces, reproduce bugs minimally, handle runtime errors cleanly, and use breakpoints.",
    estimatedMinutes: 40,
    difficulty: "Beginner",
    prerequisites: ["variables-data-types-and-memory"],
    skillTags: ["Debugging", "Error Handling", "Stack Trace", "DevTools", "Reliability"],
    references: [
      {
        label: "MDN — Control Flow and Error Handling",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
        source: "MDN",
      },
      {
        label: "MDN — Error Reference",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error",
        source: "MDN",
      },
      {
        label: "Microsoft Learn — Debug JavaScript in DevTools",
        url: "https://learn.microsoft.com/en-us/microsoft-edge/devtools-guide-chromium/javascript/",
        source: "Microsoft Learn",
      },
    ],
    officialReferences: [
      {
        label: "MDN — Control Flow and Error Handling",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Control_flow_and_error_handling",
        source: "MDN",
        verification: "link only",
      },
      {
        label: "MDN — Error Reference",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Error",
        source: "MDN",
        verification: "link only",
      },
      {
        label: "Microsoft Learn — Debug JavaScript in DevTools",
        url: "https://learn.microsoft.com/en-us/microsoft-edge/devtools-guide-chromium/javascript/",
        source: "Microsoft Learn",
        verification: "link only",
      },
    ],
    content: {
      introduction:
        "Beginners often feel discouraged when red error text fills the terminal — as if senior engineers never make mistakes. In reality, experienced engineers produce bugs every single day; what separates them is **staying calm, reading the exact signal, forming one testable hypothesis, and fixing the root cause** instead of randomly tweaking lines until the red text moves.",
      objectives: [
        "Differentiate syntax errors, runtime exceptions, and silent logic bugs",
        "Read a stack trace top-to-bottom to locate the exact file, line number, and call chain",
        "Use `try` / `catch` / `finally` thoughtfully without swallowing real failures",
        "Apply the scientific debugging loop (Reproduce -> Isolate -> Hypothesize -> Verify -> Prevent)",
      ],
      whatIsConcept:
        "**Error handling** is designing your code to respond safely and clearly when something unexpected happens (bad input, network timeout, missing file). **Debugging** is the systematic investigation process used to find and eliminate the root cause of incorrect behavior.",
      whyImportant:
        "Software spends far more of its lifetime being debugged and maintained than written from scratch. A structured debugging mindset cuts a 3-hour frustration spiral down to a 10-minute root-cause fix — and strong error handling prevents minor failures from crashing the entire app.",
      whereUsed:
        "Every layer of software: validating user inputs, handling failed HTTP fetches, guarding database transactions, logging production incidents, and writing regression tests.",
      beginnerExplanation:
        "Debugging is detective work, not guessing:\n- A **syntax error** is like a typo in grammar — the computer can't even read the sentence.\n- A **runtime error** is like driving down a road and hitting a missing bridge — the sentence made sense, but something failed while running.\n- A **logic bug** is following flawless GPS directions... to the wrong city.\nA **stack trace** is simply the breadcrumb trail showing which function called which right up to the crash.",
      intermediateExplanation:
        "Wrap *unpredictable external boundaries* (parsing untrusted JSON, network `fetch`, disk I/O) in `try { ... } catch (err) { ... } finally { ... }`. Always inspect `err.message` and preserve context with `{ cause: err }` when rethrowing. In the browser or VS Code, stop relying purely on `console.log` — drop a **breakpoint** to pause execution, inspect live local variables, and step line-by-line (`Step Over`, `Step Into`).",
      advancedExplanation:
        "Production systems separate **operational errors** (expected external issues like HTTP 429, expired token, validation failure — handle gracefully and return user-safe messages) from **programmer bugs** (null dereference, invariant violation — fail loud, emit structured logs with correlation IDs to observability tools like Sentry/OpenTelemetry, and never silently swallow). Never expose raw stack traces or database errors to end users, as they leak internal paths and schema details (information disclosure).",
      terminology: [
        {
          term: "Stack Trace",
          definition: "Ordered list of active function calls at the moment an error was thrown, pinpointing the exact file and line.",
        },
        {
          term: "Breakpoint",
          definition: "Debugger marker that pauses program execution at a specific line so you can inspect memory and step through code.",
        },
        {
          term: "Silent Swallowing",
          definition: "Anti-pattern of catching an error inside an empty `catch {}` block, hiding the failure and making future bugs impossible to trace.",
        },
        {
          term: "Minimal Reproducible Example",
          definition: "The smallest snippet of code and input that reliably triggers the bug, stripping away unrelated complexity.",
        },
      ],
      diagramSvgType: "cycle",
      diagramTitle: "The Scientific Debugging Loop",
      diagramCaption: "Test one hypothesis at a time instead of changing five lines at once.",
      diagramNodes: [
        { label: "1. Reproduce", sublabel: "Trigger reliably", tone: "slate" },
        { label: "2. Isolate", sublabel: "Read trace & bisect", tone: "blue" },
        { label: "3. Hypothesize", sublabel: "Form 1 testable guess", tone: "purple" },
        { label: "4. Verify & Guard", sublabel: "Fix root cause + test", tone: "emerald" },
      ],
      realWorldExamples: [
        {
          title: "The Empty Catch Block That Hid a Billing Bug",
          scenario: "An API route wraps `saveInvoice()` in `try { ... } catch {}` and returns `200 OK` even when the database disconnects.",
          explanation: "Users see 'Payment complete!' while zero invoices exist in the database. Logging the error and returning `503`/`500` makes the failure visible immediately.",
        },
        {
          title: "Reading Only the Bottom of a Stack Trace",
          scenario: "A Node.js script crashes inside `node_modules/some-lib/index.js:412` and a developer starts reading library internals.",
          explanation: "The *first line inside your own source folder* in the stack trace almost always reveals the invalid argument you passed into the library.",
        },
      ],
      syntaxBlock: `try {
  const data = JSON.parse(rawInput);
  return data.user.name;
} catch (error) {
  console.error("Failed to parse user payload:", error.message);
  throw new Error("Invalid user JSON", { cause: error });
} finally {
  // Runs whether try succeeded OR catch ran (great for cleanup/closing spinners)
  isLoading = false;
}`,
      syntaxLanguage: "javascript",
      codeExamples: [
        {
          title: "Distinguishing Expected Failures with Explicit Guards",
          language: "javascript",
          code: `async function fetchProfile(userId) {
  if (!userId) {
    throw new TypeError("userId is required");
  }
  const response = await fetch(\`/api/users/\${encodeURIComponent(userId)}\`);
  if (!response.ok) {
    throw new Error(\`Profile fetch failed: HTTP \${response.status}\`);
  }
  return await response.json();
}`,
          lineByLine: [
            { line: `if (!userId) { throw new TypeError(...); }`, explanation: "Fails fast with a clear, specific error type instead of sending `/api/users/undefined`." },
            { line: `const response = await fetch(...);`, explanation: "Performs the network request while encoding the parameter safely." },
            { line: `if (!response.ok) {`, explanation: "Checks HTTP status — `fetch()` only rejects on network failure, NOT on `404` or `500` responses!" },
            { line: `return await response.json();`, explanation: "Parses the verified JSON response body only when status is 2xx." },
          ],
        },
      ],
      practicalDemo:
        "Take a short function with a loop bug, open VS Code or browser DevTools Sources tab, click the line number gutter to set a breakpoint, trigger the function, and step through with `F10` while hovering variables to watch the exact moment state goes wrong.",
      commonMistakes: [
        {
          mistake: "Writing `catch (e) {}` or `catch (e) { return null; }` everywhere",
          why: "Hides the root cause and turns a clear error at line 12 into a mysterious `Cannot read property of null` crash 100 lines later.",
          fix: "Only catch errors you can meaningfully handle (retry, fallback, user message); otherwise log context or let them propagate.",
        },
        {
          mistake: "Changing 4 things at once before re-running",
          why: "Even if the bug disappears, you won't know which change fixed it — and you may have introduced 2 new bugs.",
          fix: "Revert guesses that didn't match evidence and test exactly one hypothesis per run.",
        },
      ],
      debuggingGuidance: [
        "When stuck for 15 minutes, explain the code line-by-line out loud (**rubber-duck debugging**) — stating assumptions reveals contradictions surprisingly fast.",
        "Always check **data type and value** right before the failing line (`console.log({ value, type: typeof value })`); e.g., `\"5\" + 1` produces `\"51\"` silently.",
      ],
      bestPractices: [
        "Include actionable context in thrown errors (what operation failed and which ID/status triggered it) without leaking secrets or passwords.",
        "After fixing any non-trivial bug, write a small automated test reproducing the exact bad input so the bug can never silently return.",
      ],
      interviewQuestions: [
        {
          question: "Why doesn't `try { await fetch(url); } catch (e) {}` catch an HTTP `404` or `500` response?",
          answer: "`fetch()` only rejects its promise on network-level errors (offline, DNS failure, aborted request). HTTP error statuses like `404` or `500` resolve normally with `response.ok === false`, so you must check `response.ok` explicitly.",
          difficulty: "Intermediate",
        },
        {
          question: "What is the purpose of the `finally` block in `try / catch / finally`?",
          answer: "The `finally` block always executes after `try` (and `catch`, if entered), regardless of whether an error was thrown or a `return` occurred — making it ideal for cleanup such as hiding loading spinners, releasing locks, or closing database connections.",
          difficulty: "Beginner",
        },
      ],
      lessonSummary:
        "Good error handling guards unpredictable boundaries without swallowing bugs, while a calm debugging mindset uses stack traces, breakpoints, and single-hypothesis testing to fix root causes fast. Every error message is a clue trying to help you.",
      practicePrompts: [
        "Debug a snippet that returns `NaN` when calculating a cart total by adding a breakpoint or targeted `typeof` log before the math operation.",
        "Write a `safeParseConfig(jsonText)` helper that throws a contextual error (using `{ cause }`) when JSON is invalid or a required `port` number is missing.",
      ],
      completionChecklist: [
        "I can distinguish syntax errors, runtime exceptions, and silent logic bugs",
        "I can locate my own source line inside a multi-line stack trace",
        "I know when to use `try/catch/finally` and why empty `catch` blocks are dangerous",
      ],
    },
    quiz: {
      slug: "quiz-error-handling-debugging",
      title: "Error Handling & Debugging Check",
      category: "Programming Fundamentals",
      questions: [
        {
          prompt: "Why is an empty `catch (error) {}` block considered a serious anti-pattern?",
          options: [
            "It slows down JavaScript loops by 50%",
            "It violates HTML5 standards",
            "It silently swallows failures, hiding root causes and causing confusing bugs downstream",
            "It prevents `finally` from running",
          ],
          correctIdx: 2,
          explanation: "Swallowing errors removes every clue that something broke while leaving the app in a potentially corrupted state.",
          topicTag: "Error Handling",
        },
        {
          prompt: "When using `fetch()`, when does the returned Promise reject automatically?",
          options: [
            "On HTTP `404 Not Found`",
            "On HTTP `500 Internal Server Error`",
            "Only on network-level errors or request aborts",
            "Whenever the response body is empty",
          ],
          correctIdx: 2,
          explanation: "`fetch()` treats `404` and `500` as valid HTTP responses with `response.ok === false`; always check `response.ok`.",
          topicTag: "Debugging",
        },
        {
          prompt: "Which step comes FIRST in a disciplined debugging process?",
          options: [
            "Rewriting the whole file cleanly",
            "Reliably reproducing the bug and reading the exact error/stack trace",
            "Adding `try/catch` around every function",
            "Asking teammates to guess the issue",
          ],
          correctIdx: 1,
          explanation: "You cannot verify a fix unless you can reproduce the failure consistently and understand the exact signal.",
          topicTag: "Debugging Mindset",
        },
      ],
    },
    assignment: {
      title: "Bug Hunt & Safe Boundary Wrapper",
      prompt:
        "Take a flaky JSON + HTTP data loader function with 3 planted issues (missing `response.ok` check, empty `catch`, unchecked missing field). Fix all 3, add contextual error messages with `{ cause }`, and document the exact debugging steps you took.",
      deliverables: [
        "Refactored function with proper guards and explicit error messages",
        "Short log of Reproduction -> Root Cause -> Fix -> Verification",
      ],
      rubric: [
        "No errors are silently swallowed",
        "Handles invalid JSON, non-2xx HTTP statuses, and missing fields cleanly",
      ],
      estimatedMinutes: 25,
    },
  },

  // =========================================================================
  // STAGE 04 — LESSON 5
  // =========================================================================
  {
    ...STAGE_04_META,
    slug: "html-forms-input-types-and-tables",
    title: "HTML Forms, Input Types and Tables",
    summary:
      "Build accessible, natively validated HTML5 forms with the right input types, labels, and attributes, plus semantic data tables with proper headers.",
    estimatedMinutes: 40,
    difficulty: "Beginner",
    prerequisites: ["html5-semantics-forms-accessibility"],
    skillTags: ["HTML5", "Forms", "Inputs", "Tables", "Validation", "Accessibility"],
    references: [
      {
        label: "MDN — <form> Element",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form",
        source: "MDN",
      },
      {
        label: "MDN — <input> Element",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input",
        source: "MDN",
      },
      {
        label: "MDN — <table> Element",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/table",
        source: "MDN",
      },
    ],
    officialReferences: [
      {
        label: "MDN — <form> Element",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/form",
        source: "MDN",
        verification: "link only",
      },
      {
        label: "MDN — <input> Element",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input",
        source: "MDN",
        verification: "link only",
      },
      {
        label: "MDN — <table> Element",
        url: "https://developer.mozilla.org/en-US/docs/Web/HTML/Element/table",
        source: "MDN",
        verification: "link only",
      },
    ],
    content: {
      introduction:
        "Forms are how users talk back to your application — sign-ups, checkout flows, filters, search bars, and surveys. Tables are how you present structured multi-column data clearly — invoices, schedules, leaderboards, and pricing comparisons. Using native HTML5 elements properly gives you keyboard support, mobile keyboards, built-in validation, and screen-reader announcements for free.",
      objectives: [
        "Connect every form control to a visible `<label for=\"...\">` and group related choices with `<fieldset>` and `<legend>`",
        "Select specialized HTML5 input types (`email`, `password`, `number`, `tel`, `date`, `url`, `radio`, `checkbox`) and `autocomplete` hints",
        "Use native constraint validation attributes (`required`, `minlength`, `maxlength`, `min`, `max`, `pattern`) accurately",
        "Structure semantic data tables with `<caption>`, `<thead>`, `<tbody>`, `<tfoot>`, and `<th scope=\"col|row\">`",
      ],
      whatIsConcept:
        "An HTML `<form>` collects named user inputs (`name=\"email\"`) and submits them as a payload via `GET` or `POST` (or intercepts them in JS). An HTML `<table>` represents **two-dimensional tabular data** where rows and columns share meaningful header relationships.",
      whyImportant:
        "Poorly built forms frustrate mobile users (wrong keyboard!), fail screen-reader users (unlabeled inputs), and lose conversions. Misusing `<table>` for page layout breaks responsive CSS and confuses assistive technologies.",
      whereUsed:
        "Login/registration screens, SaaS settings panels, e-commerce checkouts, bank statement exports, admin dashboards, and analytics reports.",
      beginnerExplanation:
        "Imagine a paper clinic intake form:\n- Each `<label>` is the printed question next to the box ('Email address:') — clicking the label jumps the cursor straight into its box.\n- Choosing `type=\"email\"` or `type=\"tel\"` tells a smartphone to pop up the `@` or number keypad automatically.\n- A `<fieldset>` is a bordered section box like 'Preferred contact method', and `<legend>` is its title.\n- A `<table>` is a neat spreadsheet grid with a title (`<caption>`) and bold column headings (`<th>`).",
      intermediateExplanation:
        "Every input needs a `name` attribute to be included when the form submits (or read via `new FormData(form)`). Radio buttons sharing the **same `name`** form a mutually exclusive group; checkboxes submit multiple selected values. Use `GET` for idempotent search/filter forms (values appear in the URL query string and can be bookmarked) and `POST` for state-changing or sensitive data (passwords, orders). For accessible tables, mark headers with `<th scope=\"col\">` for columns and `<th scope=\"row\">` for row labels.",
      advancedExplanation:
        "Client-side HTML5 validation (`required`, `pattern`, `type=\"email\"`) improves UX immediately, **never security** — attackers can bypass HTML attributes easily using `curl` or DevTools, so your backend must always re-validate and sanitize every payload. Add proper `autocomplete` tokens (e.g., `autocomplete=\"current-password\"`, `autocomplete=\"one-time-code\"`) to satisfy password managers and WCAG 1.3.5. On wide data tables for mobile viewports, wrap `<table>` in a horizontally scrollable container (`overflow-x: auto`) with a focusable region or switch to stacked cards while preserving ARIA semantics.",
      terminology: [
        {
          term: "for / id Association",
          definition: "Matching `<label for=\"user-email\">` to `<input id=\"user-email\">` enlarges the click target and announces the field to screen readers.",
        },
        {
          term: "FormData",
          definition: "Built-in browser API (`new FormData(form)`) that collects every named, enabled form control's value cleanly on submit.",
        },
        {
          term: "scope Attribute",
          definition: "Attribute on `<th>` (`col`, `row`, `colgroup`, `rowgroup`) declaring which cells that header describes.",
        },
        {
          term: "Constraint Validation",
          definition: "Browser's native validation checks triggered by `required`, `type`, `min`, `max`, `minlength`, and `pattern` before submitting.",
        },
      ],
      diagramSvgType: "flow",
      diagramTitle: "HTML Form Submission & Validation Flow",
      diagramCaption: "Accessible markup validates on the client for instant feedback, then always re-validates on the server.",
      diagramNodes: [
        { label: "Semantic Form", sublabel: "label + input + name", tone: "slate" },
        { label: "Browser Validation", sublabel: "required / type / pattern", tone: "cyan" },
        { label: "Submit Payload", sublabel: "GET query / POST body", tone: "blue" },
        { label: "Server Validation", sublabel: "Authoritative security check", tone: "emerald" },
      ],
      realWorldExamples: [
        {
          title: "Placeholder-Only Inputs Ruin Usability",
          scenario: "A sign-up form uses `placeholder=\"Full name\"` with no `<label>` tag.",
          explanation: "As soon as the user starts typing, the placeholder disappears — leaving them guessing which box is which — and screen readers may skip announcing it.",
        },
        {
          title: "Pricing Table Used Properly vs Layout Table",
          scenario: "Comparing Free, Pro, and Team plans in a semantic `<table>` with `<caption>` and `<th scope=\"col\">`.",
          explanation: "A screen-reader user navigating down the Pro column hears both the plan name and the feature row label automatically.",
        },
      ],
      syntaxBlock: `<!-- Semantic table structure -->
<table>
  <caption>Monthly Cloud Plan Comparison</caption>
  <thead>
    <tr>
      <th scope="col">Feature</th>
      <th scope="col">Starter</th>
      <th scope="col">Pro</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Storage</th>
      <td>10 GB</td>
      <td>250 GB</td>
    </tr>
  </tbody>
</table>`,
      syntaxLanguage: "html",
      codeExamples: [
        {
          title: "Accessible Registration Form with Native Validation",
          language: "html",
          code: `<form action="/api/register" method="post">
  <div>
    <label for="email">Work email</label>
    <input id="email" name="email" type="email" autocomplete="email" required />
  </div>
  <div>
    <label for="age">Team size (1–500)</label>
    <input id="age" name="teamSize" type="number" min="1" max="500" required />
  </div>
  <fieldset>
    <legend>Billing cycle</legend>
    <label><input type="radio" name="cycle" value="monthly" checked /> Monthly</label>
    <label><input type="radio" name="cycle" value="yearly" /> Yearly</label>
  </fieldset>
  <button type="submit">Create Account</button>
</form>`,
          lineByLine: [
            { line: `<form action="/api/register" method="post">`, explanation: "Submits sensitive account creation data in a POST request body instead of exposing it in the URL." },
            { line: `<label for="email">Work email</label>`, explanation: "Explicitly binds the visible label to the email input below for clickability and screen readers." },
            { line: `<input id="email" name="email" type="email" autocomplete="email" required />`, explanation: "Triggers email keypad on mobile, validates format, hints browser autofill, and blocks empty submission." },
            { line: `<fieldset><legend>Billing cycle</legend>`, explanation: "Groups related radio buttons sharing `name=\"cycle\"` under one accessible group heading." },
          ],
        },
      ],
      practicalDemo:
        "Save the registration form above in an `.html` file, open it in your browser, try submitting empty or typing `not-an-email`, and notice the native validation tooltips. Click the words 'Work email' — focus jumps straight into the box!",
      commonMistakes: [
        {
          mistake: "Using `placeholder` instead of `<label>`",
          why: "Placeholders vanish on typing, often fail WCAG contrast ratios, and are not reliable accessible labels.",
          fix: "Always provide a visible `<label for=\"...\">` and reserve `placeholder` only for optional format hints like `e.g. name@domain.com`.",
        },
        {
          mistake: "Relying solely on HTML `required`/`min`/`max` for security",
          why: "Anyone can delete HTML attributes in DevTools or send a raw HTTP request directly to your API endpoint.",
          fix: "Treat HTML validation as UX polish and re-validate every field strictly on the server.",
        },
      ],
      debuggingGuidance: [
        "If an input is missing from `new FormData(form)`, check that it has a `name` attribute and is not marked `disabled` (only `readonly` controls are submitted).",
        "If clicking a button inside a form unexpectedly reloads the page, check its `type` — buttons inside `<form>` default to `type=\"submit\"` instead of `type=\"button\"`.",
      ],
      bestPractices: [
        "Always set `type=\"button\"` on secondary/cancel buttons inside a `<form>` so only the primary action submits.",
        "Use `<table>` strictly for tabular data (never page layout) and wrap wide tables in a horizontally scrollable container on mobile screens.",
      ],
      interviewQuestions: [
        {
          question: "What is the difference between `disabled` and `readonly` on an HTML input?",
          answer: "A `disabled` control cannot be focused or edited, appears dimmed, and is **excluded** from form submission. A `readonly` control cannot be edited, yet remains focusable, selectable, and **is submitted** with the form payload.",
          difficulty: "Intermediate",
        },
        {
          question: "When should a form use `method=\"get\"` versus `method=\"post\"`?",
          answer: "Use `GET` for safe, idempotent queries like search or filters where bookmarkable URL parameters are helpful. Use `POST` for creating/modifying data or sending sensitive inputs like passwords that must not appear in URLs or server access logs.",
          difficulty: "Beginner",
        },
      ],
      lessonSummary:
        "Pairing explicit `<label>` elements, `<fieldset>/<legend>`, semantic input types, and `name`/`autocomplete` attributes turns plain HTML forms into accessible, mobile-friendly interfaces. Pair that with `<caption>`, `<thead>`/`<tbody>`, and `<th scope>` for clean, readable data tables.",
      practicePrompts: [
        "Build a semantic event-RSVP form with full name, email, guest count (`min=\"1\" max=\"5\"`), dietary preference checkboxes, and attendance radio buttons.",
        "Create a 4-column semester schedule `<table>` using `<caption>`, `<thead>`, `<tbody>`, and `<th scope=\"col\">` / `<th scope=\"row\">`.",
      ],
      completionChecklist: [
        "Every input in my forms has a paired `<label>` and meaningful `name`",
        "I know the difference between `disabled` and `readonly` and between `GET` and `POST`",
        "I can author a semantic data table with `<caption>` and scoped `<th>` headers",
      ],
    },
    quiz: {
      slug: "quiz-html-forms-tables",
      title: "HTML Forms & Tables Check",
      category: "HTML",
      questions: [
        {
          prompt: "Which attribute connects a `<label>` explicitly to a specific `<input>`?",
          options: [
            "`label`'s `name` matches `input`'s `name`",
            "`label`'s `for` matches `input`'s `id`",
            "`label`'s `class` matches `input`'s `type`",
            "`label`'s `role` matches `input`'s `placeholder`",
          ],
          correctIdx: 1,
          explanation: "Matching `for` to `id` links the label programmatically for screen readers and clicking.",
          topicTag: "Forms",
        },
        {
          prompt: "What is the default `type` of a `<button>` placed inside a `<form>` element?",
          options: ["`button`", "`reset`", "`submit`", "`action`"],
          correctIdx: 2,
          explanation: "Buttons inside a form default to `type=\"submit\"`; secondary buttons must explicitly set `type=\"button\"`.",
          topicTag: "Forms",
        },
        {
          prompt: "Which element provides an accessible title describing the overall content of a `<table>`?",
          options: ["`<title>`", "`<caption>`", "`<legend>`", "`<summary>`"],
          correctIdx: 1,
          explanation: "`<caption>` names the table directly for sighted and assistive-technology users (`<legend>` is for `<fieldset>`).",
          topicTag: "Tables",
        },
      ],
    },
    assignment: {
      title: "Accessible Checkout Form & Order Summary Table",
      prompt:
        "Build a standalone HTML5 page containing a semantic order-summary `<table>` (with subtotal/tax footer in `<tfoot>`) followed by a validated shipping & payment form using `<fieldset>`, `<legend>`, explicit `<label>` elements, and proper `autocomplete` tokens.",
      deliverables: [
        "`checkout.html` with zero missing labels or unnamed inputs",
        "Proper `<caption>`, `<thead>`, `<tbody>`, `<tfoot>`, and `<th scope>` usage",
      ],
      rubric: [
        "Every input submits cleanly with a descriptive `name` attribute",
        "Native HTML5 validation works without writing custom JavaScript",
      ],
      estimatedMinutes: 30,
    },
  },

  // =========================================================================
  // STAGE 04 — LESSON 6
  // =========================================================================
  {
    ...STAGE_04_META,
    slug: "html-accessibility-wcag-and-seo",
    title: "Accessibility, WCAG and SEO Fundamentals",
    summary:
      "Make web apps usable for everyone and discoverable by search engines using semantic landmarks, keyboard focus, WCAG POUR principles, ARIA rules, and meta tags.",
    estimatedMinutes: 40,
    difficulty: "Beginner",
    prerequisites: ["html5-semantics-forms-accessibility"],
    skillTags: ["Accessibility", "a11y", "WCAG", "ARIA", "SEO", "HTML5"],
    references: [
      {
        label: "W3C WAI — WCAG Overview",
        url: "https://www.w3.org/WAI/standards-guidelines/wcag/",
        source: "W3C WAI",
      },
      {
        label: "MDN — Web Accessibility",
        url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility",
        source: "MDN",
      },
      {
        label: "MDN — SEO Glossary",
        url: "https://developer.mozilla.org/en-US/docs/Glossary/SEO",
        source: "MDN",
      },
    ],
    officialReferences: [
      {
        label: "W3C WAI — WCAG Overview",
        url: "https://www.w3.org/WAI/standards-guidelines/wcag/",
        source: "W3C WAI",
        verification: "link only",
      },
      {
        label: "MDN — Web Accessibility",
        url: "https://developer.mozilla.org/en-US/docs/Web/Accessibility",
        source: "MDN",
        verification: "link only",
      },
      {
        label: "MDN — SEO Glossary",
        url: "https://developer.mozilla.org/en-US/docs/Glossary/SEO",
        source: "MDN",
        verification: "link only",
      },
    ],
    content: {
      introduction:
        "Web accessibility (**a11y**) ensures people using screen readers, keyboards, voice control, high zoom, or color-blindness filters can navigate your app smoothly. Search Engine Optimization (**SEO**) helps search engines understand and rank your pages. Remarkably, both rely on the exact same foundation: **clear, honest, semantic HTML**.",
      objectives: [
        "Explain the four **WCAG POUR** principles (Perceivable, Operable, Understandable, Robust) and AA contrast thresholds",
        "Apply the First Rule of ARIA: prefer native HTML semantics before reaching for `role` or `aria-*` attributes",
        "Support keyboard users with logical heading hierarchy, visible `:focus-visible` outlines, and skip-to-content links",
        "Write clean SEO metadata (`<title>`, meta description, canonical link, Open Graph tags, descriptive `alt` text)",
      ],
      whatIsConcept:
        "**WCAG** (Web Content Accessibility Guidelines) is the global standard for accessible interfaces, commonly targeting conformance **Level AA**. Alongside the DOM, browsers build an **Accessibility Tree** consumed by screen readers. **SEO** uses semantic markup, structured metadata, fast load times, and descriptive content so crawlers index pages accurately.",
      whyImportant:
        "Over a billion people live with disabilities — and keyboard/contrast accessibility also helps users in bright sunlight, on slow connections, or with temporary injuries. Legally, public and enterprise apps worldwide must meet WCAG AA. Meanwhile, strong SEO drives sustainable organic traffic without paying for ads.",
      whereUsed:
        "Every public website, SaaS product, e-commerce store, government portal, healthcare app, and component design system.",
      beginnerExplanation:
        "Picture a public library:\n- Accessibility is ramps, Braille signs, bright readable lighting, and clear aisles — everyone enters independently.\n- SEO is the catalog cards and accurate book titles so readers can actually *find* the right book on the shelf.\n- Writing clickable `<div onClick>` instead of `<button>` is like painting a door on a brick wall: it looks like a door, but keyboard and screen-reader users can't open it.",
      intermediateExplanation:
        "Check these high-impact WCAG AA rules on every page: normal text contrast at least **4.5:1** (3:1 for large text >= 18pt / 24px or bold >= 14pt / 18.67px), meaningful `alt` text on informative images (`alt=\"\"` on purely decorative icons so screen readers skip them), one logical `<h1>` followed by sequential `<h2>`->`<h3>` headings, and full keyboard operability (`Tab`, `Enter`, `Space`, `Escape`). Use `aria-label` only when there is no visible text label (like an icon-only close button), and `aria-live=\"polite\"` for dynamic toast/status alerts.",
      advancedExplanation:
        "Remember the golden rule: **bad ARIA is worse than no ARIA**. Putting `role=\"button\"` on a `<div>` does *not* automatically wire up `Tab` focusability or `Enter`/`Space` activation — you must manually implement `tabindex=\"0\"` and keyboard handlers, whereas native `<button>` gives you all of it for free. In complex SPAs, manage **focus traps** inside modal dialogs (and restore focus to the trigger button on close), announce route changes cleanly, and use automated checks (axe-core, Lighthouse) alongside manual keyboard/screen-reader testing (NVDA, VoiceOver), since automation catches only ~30–40% of real accessibility barriers.",
      terminology: [
        {
          term: "POUR Principles",
          definition: "WCAG's 4 pillars: Perceivable, Operable, Understandable, and Robust.",
        },
        {
          term: "Accessibility Tree",
          definition: "Parallel tree derived from the DOM exposing roles, accessible names, and states to assistive technologies.",
        },
        {
          term: "WCAG Level AA",
          definition: "Standard production compliance tier requiring 4.5:1 normal text contrast, keyboard access, labels, and captions.",
        },
        {
          term: "Canonical URL",
          definition: "`<link rel=\"canonical\">` tag telling search engines the authoritative URL when duplicate/query URLs exist.",
        },
      ],
      diagramSvgType: "tree",
      diagramTitle: "Semantic HTML Powers Both Screen Readers & Search Crawlers",
      diagramCaption: "Clean HTML produces a reliable Accessibility Tree and structured search index from a single source of truth.",
      diagramNodes: [
        { label: "Semantic HTML", sublabel: "main, nav, h1, button", tone: "blue" },
        { label: "Accessibility Tree", sublabel: "Role + Name + State", tone: "purple" },
        { label: "Keyboard & AT", sublabel: "Screen readers, Tab nav", tone: "emerald" },
        { label: "Search Index (SEO)", sublabel: "Rankings & rich snippets", tone: "cyan" },
      ],
      realWorldExamples: [
        {
          title: "Removing Focus Outlines Breaks Keyboard Navigation",
          scenario: "A designer adds `*:focus { outline: none; }` because 'the blue box looks ugly.'",
          explanation: "Keyboard-only users immediately lose track of where they are on the page. Replace with styled `:focus-visible` outlines that appear only for keyboard focus.",
        },
        {
          title: "Icon-Only Close Button Announced as 'Button'",
          scenario: "A modal renders `<button><svg>...</svg></button>` with no text or label.",
          explanation: "Screen-reader users only hear 'button' with zero clue what it does. Adding `aria-label=\"Close dialog\"` and `aria-hidden=\"true\"` on the SVG fixes it instantly.",
        },
      ],
      syntaxBlock: `<!-- Strong SEO & social sharing metadata inside <head> -->
<title>CSS Flexbox Deep Dive | DevPath</title>
<meta name="description" content="Master one-dimensional CSS Flexbox layouts with visual diagrams and practical examples." />
<link rel="canonical" href="https://example.com/courses/css-flexbox-deep-dive" />
<meta property="og:title" content="CSS Flexbox Deep Dive" />
<meta property="og:description" content="Build resilient navbars, cards, and aligned UI rows with Flexbox." />`,
      syntaxLanguage: "html",
      codeExamples: [
        {
          title: "Accessible Header, Skip Link & Icon-Only Action",
          language: "html",
          code: `<a class="skip-link" href="#main-content">Skip to main content</a>
<header>
  <nav aria-label="Primary">
    <a href="/">Home</a>
    <a href="/courses">Courses</a>
  </nav>
  <button type="button" aria-label="Open search">
    <svg aria-hidden="true" viewBox="0 0 24 24" width="20" height="20"></svg>
  </button>
</header>
<main id="main-content">
  <h1>Modern CSS Layouts</h1>
  <img src="grid.png" alt="Diagram showing a 3-column CSS Grid with 16px gaps" />
</main>`,
          lineByLine: [
            { line: `<a class="skip-link" href="#main-content">Skip to main content</a>`, explanation: "Lets keyboard users bypass repetitive navigation menus in one press of Enter." },
            { line: `<nav aria-label="Primary">`, explanation: "Labels the navigation landmark so screen readers distinguish it from footer or breadcrumb navs." },
            { line: `<button type="button" aria-label="Open search">`, explanation: "Uses native `<button>` for keyboard support and supplies a spoken name for an icon-only control." },
            { line: `<img src="grid.png" alt="Diagram showing a 3-column CSS Grid with 16px gaps" />`, explanation: "Describes the meaning of an informative image for blind users and image search SEO." },
          ],
        },
      ],
      practicalDemo:
        "Unplug your mouse (or don't touch the trackpad) for 2 minutes on your favorite site. Try opening the menu, closing a popup, and submitting search using only `Tab`, `Shift+Tab`, `Enter`, `Space`, and `Escape`. Notice every place you get stuck!",
      commonMistakes: [
        {
          mistake: "Using `<div onClick={...}>` or `<a href=\"#\">` for in-page actions",
          why: "Lacks keyboard activation (`Enter`/`Space`), focusability, and correct button semantics for assistive tools.",
          fix: "Use `<button type=\"button\">` for actions and `<a href=\"/real-url\">` strictly for navigation.",
        },
        {
          mistake: "Communicating status with color alone (e.g., turning an input border red with no message)",
          why: "Users with color vision deficiency or screen readers cannot perceive the error state.",
          fix: "Pair color changes with clear text error messages, icons, and `aria-invalid=\"true\"` + `aria-describedby`.",
        },
      ],
      debuggingGuidance: [
        "Run Chrome DevTools -> **Lighthouse (Accessibility & SEO)** and inspect the **Accessibility** panel in Elements to read the exact computed role and accessible name of any node.",
        "Test your page with `outline` visible via keyboard `Tab` AND at 200% browser zoom to verify text never clips or disappears.",
      ],
      bestPractices: [
        "Follow the First Rule of ARIA: use native HTML elements (`<button>`, `<nav>`, `<main>`, `<details>`) before adding `role`/`aria-*`.",
        "Give every page a unique `<title>` (50–60 chars), concise meta description (120–160 chars), valid `lang=\"en\"` on `<html>`, and sequential heading levels.",
      ],
      interviewQuestions: [
        {
          question: "When should an image have an empty `alt=\"\"` attribute instead of descriptive text?",
          answer: "Purely decorative images (background flourishes, redundant icons beside visible text) should use `alt=\"\"` so screen readers ignore them cleanly. Omitting `alt` entirely causes screen readers to read out the raw filename instead.",
          difficulty: "Beginner",
        },
        {
          question: "Why does `outline: none` harm accessibility, and what is the modern CSS replacement?",
          answer: "Removing `outline` hides which element currently holds keyboard focus, making the site unusable without a mouse. Instead, style `:focus-visible` with a high-contrast outline (`outline: 2px solid #2563eb; outline-offset: 2px;`) so keyboard users see clear focus while mouse clicks stay clean.",
          difficulty: "Intermediate",
        },
      ],
      lessonSummary:
        "Accessibility (WCAG POUR) and SEO grow from the exact same root: meaningful HTML landmarks, logical headings, descriptive text alternatives, keyboard operability, sufficient contrast, and accurate metadata. Automated tools help catch quick wins, while manual keyboard testing catches real barriers.",
      practicePrompts: [
        "Audit one of your existing HTML pages using DevTools Lighthouse Accessibility & SEO and fix every flagged issue until both scores reach 95+.",
        "Rewrite a clickable `<div class=\"btn\">Save</div>` into an accessible native button with proper `:focus-visible` styling.",
      ],
      completionChecklist: [
        "I can name the 4 WCAG POUR principles and AA text contrast ratio (4.5:1)",
        "I know why native HTML elements beat ARIA-patched `<div>` elements",
        "I include unique `<title>`, meta description, `lang`, and meaningful `alt` text on pages",
      ],
    },
    quiz: {
      slug: "quiz-html-accessibility-seo",
      title: "Accessibility, WCAG & SEO Check",
      category: "HTML",
      questions: [
        {
          prompt: "What is the minimum WCAG Level AA contrast ratio for normal-sized body text?",
          options: ["`2.0:1`", "`3.0:1`", "`4.5:1`", "`7.0:1`"],
          correctIdx: 2,
          explanation: "WCAG AA requires at least `4.5:1` for normal text (`3:1` for large text, and `7:1` is Level AAA).",
          topicTag: "WCAG",
        },
        {
          prompt: "How should you mark up a purely decorative image next to a text heading?",
          options: [
            "Omit the `alt` attribute completely",
            "Use `alt=\"\"` so screen readers skip it",
            "Set `alt=\"image decoration photo\"`",
            "Wrap it in an `<h1>` tag",
          ],
          correctIdx: 1,
          explanation: "An empty `alt=\"\"` explicitly marks the image as decorative; omitting `alt` makes screen readers announce the filename.",
          topicTag: "Accessibility",
        },
        {
          prompt: "Which HTML element gives you keyboard focus, Enter/Space activation, and button semantics natively?",
          options: ["`<div role=\"link\">`", "`<span onClick=\"...\">`", "`<button type=\"button\">`", "`<a name=\"btn\">`"],
          correctIdx: 2,
          explanation: "Native `<button>` provides focusability, keyboard activation, disabled state, and Accessibility Tree role out of the box.",
          topicTag: "ARIA",
        },
      ],
    },
    assignment: {
      title: "WCAG & SEO Remediation Pass",
      prompt:
        "Audit a deliberately broken snippet (or your own portfolio page) for missing `lang`, skipped heading levels, `<div onclick>`, low-contrast text, missing `alt`, and missing meta description. Fix every issue and verify with Lighthouse.",
      deliverables: [
        "Remediated HTML/CSS page passing keyboard-only Tab walkthrough",
        "Short before/after checklist referencing the WCAG AA/SEO criteria fixed",
      ],
      rubric: [
        "Zero `<div onclick>` or unlabeled interactive buttons",
        "Meets >= 4.5:1 contrast, visible `:focus-visible`, and complete SEO `<head>` metadata",
      ],
      estimatedMinutes: 30,
    },
  },

  // =========================================================================
  // STAGE 05 — LESSON 7
  // =========================================================================
  {
    ...STAGE_05_META,
    slug: "css-flexbox-deep-dive",
    title: "CSS Flexbox Deep Dive",
    summary:
      "Master one-dimensional CSS Flexbox: main vs cross axis, `justify-content`, `align-items`, wrapping, `flex-grow`/`shrink`/`basis`, and real-world UI patterns.",
    estimatedMinutes: 45,
    difficulty: "Beginner",
    prerequisites: ["css-box-model-flexbox-grid"],
    skillTags: ["CSS", "Flexbox", "Layout", "Alignment", "Responsive Design"],
    references: [
      {
        label: "MDN — Basic Concepts of Flexbox",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flexible_box_layout/Basic_concepts_of_flexbox",
        source: "MDN",
      },
      {
        label: "MDN — flex Shorthand Property",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/flex",
        source: "MDN",
      },
    ],
    officialReferences: [
      {
        label: "MDN — Basic Concepts of Flexbox",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flexible_box_layout/Basic_concepts_of_flexbox",
        source: "MDN",
        verification: "link only",
      },
      {
        label: "MDN — flex Shorthand Property",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/flex",
        source: "MDN",
        verification: "link only",
      },
    ],
    content: {
      introduction:
        "Before Flexbox, vertically centering a single badge inside a header or pushing a footer button to the bottom of a card required fragile float hacks and guesswork. CSS Flexible Box Layout (**Flexbox**) turns one-dimensional alignment — rows *or* columns — into a few predictable, readable declarations.",
      objectives: [
        "Explain how `flex-direction` swaps the **main axis** and **cross axis**",
        "Align and distribute space cleanly using `justify-content`, `align-items`, `align-self`, and `gap`",
        "Calculate child sizing with the `flex: <grow> <shrink> <basis>` shorthand",
        "Fix the classic Flexbox overflow bug using `min-width: 0` on shrinking flex items",
      ],
      whatIsConcept:
        "Flexbox is a **one-dimensional** CSS layout system (`display: flex`). A flex **container** controls the direction, wrapping, spacing, and alignment of its direct **flex items** along a primary **main axis** and perpendicular **cross axis**.",
      whyImportant:
        "Nearly every component inside a web app — navbars, button groups, avatar + label rows, chat bubbles, tag lists, and card footers — is built with Flexbox.",
      whereUsed:
        "Navigation bars, toolbars, modal headers/footers, badge pills, form input + button groups, and vertically centered cards.",
      beginnerExplanation:
        "Imagine sliding books along a wooden shelf:\n- The shelf (`display: flex`) decides whether books sit side-by-side (`row`) or stacked vertically (`column`).\n- `justify-content` slides items *along* that shelf (left, center, right, or spaced evenly).\n- `align-items` nudges items *across* the shelf height (top, middle, bottom, or stretched).\n- `gap` places uniform wooden spacers between every pair of books without messing with outer edges.",
      intermediateExplanation:
        "Crucial mental flip: when `flex-direction: column`, the **main axis becomes vertical**, so `justify-content` moves items vertically and `align-items` aligns them horizontally! On children, `flex: 1` expands to `flex: 1 1 0%` (grow freely, shrink if needed, ignore intrinsic width as starting basis). Combine `flex-wrap: wrap` with `gap` for responsive tag clouds or chip bars without media queries.",
      advancedExplanation:
        "Flex items default to `min-width: auto` (in row mode) and `min-height: auto` (in column mode), meaning a child containing a long unbreakable URL or `<pre>` block refuses to shrink below its content width — blowing right past its container! Applying `min-width: 0` (or `min-height: 0` inside scrollable column panes) unlocks shrinking so `text-overflow: ellipsis` or `overflow-y: auto` works properly. Remember also that Flexbox's `order` property changes *visual* order only, not DOM/Tab order — avoid reordering interactive controls away from logical reading order.",
      terminology: [
        {
          term: "Main Axis",
          definition: "Primary axis along which flex items flow (`row`: horizontal, `column`: vertical); controlled by `justify-content`.",
        },
        {
          term: "Cross Axis",
          definition: "Axis perpendicular to the main axis; controlled by `align-items` (or `align-self` on a single child).",
        },
        {
          term: "flex-basis",
          definition: "Initial ideal size of a flex item along the main axis before free space is distributed via grow/shrink.",
        },
        {
          term: "gap",
          definition: "Uniform gutter spacing *between* flex items (and wrapped lines) without adding stray outer margins.",
        },
      ],
      diagramSvgType: "flow",
      diagramTitle: "Flexbox Container & Dual-Axis Model",
      diagramCaption: "Switching `flex-direction` rotates both axes together — `justify-content` always follows the main axis.",
      diagramNodes: [
        { label: "display: flex", sublabel: "Flex Container", tone: "slate" },
        { label: "Main Axis", sublabel: "justify-content spacing", tone: "blue" },
        { label: "Cross Axis", sublabel: "align-items alignment", tone: "purple" },
        { label: "flex: g s b", sublabel: "Child grow / shrink / basis", tone: "emerald" },
      ],
      realWorldExamples: [
        {
          title: "Navbar with Logo Left, Links Right",
          scenario: "A responsive header needs the brand logo pinned left, navigation links grouped right, and every element vertically centered.",
          explanation: "Setting `display: flex; align-items: center; gap: 1rem;` on the header and `margin-right: auto;` on the logo (or `justify-content: space-between`) solves it in 4 lines.",
        },
        {
          title: "Card Grid with Uneven Descriptions",
          scenario: "Three cards in a row have different text lengths, so their 'Buy Now' buttons sit at jagged heights.",
          explanation: "Giving each card `display: flex; flex-direction: column;` and putting `margin-top: auto;` on the button pushes every button cleanly to the bottom edge.",
        },
      ],
      syntaxBlock: `.container {
  display: flex;
  flex-direction: row;           /* or column */
  flex-wrap: wrap;               /* allow items to wrap onto new lines */
  justify-content: space-between;/* distribute along MAIN axis */
  align-items: center;           /* align along CROSS axis */
  gap: 1rem;                     /* uniform spacing between items */
}

.item {
  flex: 1 1 240px;               /* grow | shrink | ideal starting basis */
  min-width: 0;                  /* allow text truncation / overflow shrink */
}`,
      syntaxLanguage: "css",
      codeExamples: [
        {
          title: "Responsive Navbar + Truncating Title Row",
          language: "css",
          code: `.navbar {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.75rem 1.25rem;
}

.navbar__title {
  flex: 1 1 auto;
  min-width: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.navbar__actions {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-shrink: 0;
}`,
          lineByLine: [
            { line: `display: flex; align-items: center; gap: 1rem;`, explanation: "Aligns brand, title, and buttons on one vertically centered horizontal row with clean gaps." },
            { line: `flex: 1 1 auto; min-width: 0;`, explanation: "Lets the title consume free space while allowing it to shrink below its intrinsic text length." },
            { line: `overflow: hidden; text-overflow: ellipsis;`, explanation: "Truncates very long titles smoothly with `...` instead of overflowing the header." },
            { line: `flex-shrink: 0;`, explanation: "Prevents action buttons on the right from squishing or wrapping awkwardly on narrow screens." },
          ],
        },
      ],
      practicalDemo:
        "Open Chrome/Edge DevTools, click the little `flex` badge next to any `display: flex` element in the Styles panel, and toggle `justify-content` and `align-items` visually to see the main/cross axis guides drawn right on the page.",
      commonMistakes: [
        {
          mistake: "Forgetting that `justify-content` flips vertically when `flex-direction: column`",
          why: "Beginners memorize 'justify = horizontal, align = vertical,' which breaks immediately in column containers.",
          fix: "Memorize 'justify = MAIN axis, align = CROSS axis' — then check `flex-direction` first.",
        },
        {
          mistake: "Missing `min-width: 0` on a flex child holding long text or scrollable content",
          why: "Default `min-width: auto` blocks shrinking, causing unexpected horizontal page overflow.",
          fix: "Add `min-width: 0` (row) or `min-height: 0` (column) on the flex child that should truncate or scroll.",
        },
      ],
      debuggingGuidance: [
        "Click the `flex` overlay pill in DevTools Elements panel to visualize free space, item borders, and gap hatching immediately.",
        "If items refuse to stay on one line or wrap strangely, inspect `flex-shrink`, `flex-basis`, and `min-width` on the *children*, not just the parent.",
      ],
      bestPractices: [
        "Use `gap` instead of `.item + .item { margin-left: ... }` hacks so wrapped rows stay evenly spaced.",
        "Use Flexbox for 1D component alignment (rows OR columns) and switch to CSS Grid when coordinating rows AND columns together.",
      ],
      interviewQuestions: [
        {
          question: "What does `flex: 1` expand to under the hood?",
          answer: "`flex: 1` expands to `flex-grow: 1; flex-shrink: 1; flex-basis: 0%;`. Setting `flex-basis` to `0%` distributes all available container space evenly across siblings regardless of their content length (unlike `flex-basis: auto`).",
          difficulty: "Intermediate",
        },
        {
          question: "Why does `text-overflow: ellipsis` sometimes fail inside a Flexbox child?",
          answer: "Flex items default to `min-width: auto`, preventing them from shrinking narrower than their unwrapped text. Setting `min-width: 0` on that flex item lets it shrink so `overflow: hidden` and `text-overflow: ellipsis` trigger.",
          difficulty: "Intermediate",
        },
      ],
      lessonSummary:
        "Flexbox excels at one-dimensional layout using two rotating axes: `justify-content` along the main axis, `align-items` along the cross axis, `gap` for spacing, and `flex: grow shrink basis` for sizing. Remember `min-width: 0` whenever flex items need to truncate or scroll.",
      practicePrompts: [
        "Build a card layout using `display: flex; flex-direction: column;` where the action button always sits pinned at the bottom even when paragraph lengths differ.",
        "Create a wrapping pill/tag list using `flex-wrap: wrap` and `gap: 0.5rem` that gracefully reflows from desktop down to 320px width.",
      ],
      completionChecklist: [
        "I can predict what `justify-content` and `align-items` do in both `row` and `column` mode",
        "I know what `flex: 1` expands to and when to use `flex-shrink: 0`",
        "I can fix Flexbox overflow bugs using `min-width: 0` / `min-height: 0`",
      ],
    },
    quiz: {
      slug: "quiz-css-flexbox",
      title: "CSS Flexbox Deep Dive Check",
      category: "CSS",
      questions: [
        {
          prompt: "In a container with `display: flex; flex-direction: column;`, which property centers items horizontally?",
          options: ["`justify-content: center`", "`align-items: center`", "`flex-wrap: center`", "`vertical-align: middle`"],
          correctIdx: 1,
          explanation: "In column mode the main axis is vertical and the cross axis is horizontal, so `align-items` handles horizontal centering.",
          topicTag: "Flexbox",
        },
        {
          prompt: "Which property stops a button inside a narrow flex row from squishing narrower than its text?",
          options: ["`flex-grow: 0`", "`flex-shrink: 0`", "`justify-self: start`", "`min-height: 0`"],
          correctIdx: 1,
          explanation: "`flex-shrink: 0` prevents the browser from reducing that item's main-axis size when space is tight.",
          topicTag: "Flexbox",
        },
        {
          prompt: "Which fix allows long single-line text with `text-overflow: ellipsis` to truncate inside a flex item?",
          options: ["`min-width: 0` on the flex item", "`display: block` on the parent", "`margin: auto`", "`order: -1`"],
          correctIdx: 0,
          explanation: "Flex items default to `min-width: auto`; setting `min-width: 0` enables shrinking below intrinsic content width.",
          topicTag: "Debugging",
        },
      ],
    },
    assignment: {
      title: "Flexbox UI Component Trio",
      prompt:
        "Build a single HTML/CSS page featuring three pure-Flexbox components: (1) a sticky top navbar with logo left, links center, actions right, (2) a 3-card row with equal heights and bottom-aligned buttons, and (3) a wrapping skill-tag bar.",
      deliverables: [
        "`flexbox-lab.html` and `styles.css` with zero floats or fixed pixel widths on wrappers",
        "Proper `gap`, `flex-shrink: 0` on icons/buttons, and `min-width: 0` truncation demo",
      ],
      rubric: [
        "No horizontal overflow at 375px mobile width",
        "Cards stay bottom-aligned regardless of description length",
      ],
      estimatedMinutes: 30,
    },
  },

  // =========================================================================
  // STAGE 05 — LESSON 8
  // =========================================================================
  {
    ...STAGE_05_META,
    slug: "css-grid-deep-dive",
    title: "CSS Grid Deep Dive",
    summary:
      "Design true two-dimensional layouts effortlessly with CSS Grid: `fr` units, `repeat(auto-fit, minmax(...))`, named template areas, spanning, and `subgrid`.",
    estimatedMinutes: 45,
    difficulty: "Intermediate",
    prerequisites: ["css-flexbox-deep-dive"],
    skillTags: ["CSS", "CSS Grid", "2D Layout", "Responsive Design", "Subgrid"],
    references: [
      {
        label: "MDN — Basic Concepts of Grid Layout",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Basic_concepts_of_grid_layout",
        source: "MDN",
      },
      {
        label: "MDN — grid-template-columns",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/grid-template-columns",
        source: "MDN",
      },
    ],
    officialReferences: [
      {
        label: "MDN — Basic Concepts of Grid Layout",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_grid_layout/Basic_concepts_of_grid_layout",
        source: "MDN",
        verification: "link only",
      },
      {
        label: "MDN — grid-template-columns",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/grid-template-columns",
        source: "MDN",
        verification: "link only",
      },
    ],
    content: {
      introduction:
        "Flexbox shines when aligning items along a single row *or* column, yet complex dashboards, editorial magazines, and auto-responsive card galleries need **simultaneous control over both rows and columns**. CSS Grid lets you draw the entire blueprint directly on the parent container — often replacing dozens of nested wrapper `<div>`s and media queries with a single line.",
      objectives: [
        "Define column and row tracks using `fr`, `minmax()`, `auto`, and `repeat()`",
        "Build intrinsically responsive card grids with `repeat(auto-fit, minmax(260px, 1fr))`",
        "Map page shells visually with `grid-template-areas` and span items using `grid-column: span 2`",
        "Choose cleanly between CSS Grid (2D layout-first) and Flexbox (1D content-first)",
      ],
      whatIsConcept:
        "CSS Grid (`display: grid`) is a **two-dimensional** layout system that places children inside explicit or implicit **tracks** (columns and rows) separated by **gaps** and bounded by numbered **grid lines**.",
      whyImportant:
        "CSS Grid eliminates brittle percentage math (`width: calc(33.333% - 1rem)`), aligns card rows cleanly across an entire page, and lets you build responsive dashboards that reorganize gracefully across phone, tablet, and widescreen monitors.",
      whereUsed:
        "App shells (header/sidebar/main/footer), dashboard KPI grids, product catalogs, calendar views, bento-box landing pages, and photo galleries.",
      beginnerExplanation:
        "Think of CSS Grid like graph paper:\n- You first draw vertical columns and horizontal rows on the parent sheet (`grid-template-columns`, `grid-template-rows`).\n- The `fr` unit means **'one equal slice of leftover pie'** — `1fr 2fr` splits extra space into thirds (1/3 and 2/3).\n- Then you either let items auto-flow neatly into open squares, or tell a hero banner to stretch across 2 squares (`grid-column: span 2`).",
      intermediateExplanation:
        "The single most useful Grid formula on the web is `grid-template-columns: repeat(auto-fit, minmax(260px, 1fr))`. It packs as many 260px+ columns as fit horizontally and stretches them evenly to fill remaining width — wrapping smoothly down to 1 column on mobile with **zero media queries**. Pair `grid-template-areas` for named page shells (`\"header header\" \"sidebar main\"`) so rearranging the entire page on mobile takes just 3 lines.",
      advancedExplanation:
        "Understand the subtle difference between **`auto-fit`** and **`auto-fill`**: when a row has fewer items than available tracks (e.g., 2 cards in a wide monitor), `auto-fit` *collapses* empty tracks to 0px so real cards stretch across the full row, whereas `auto-fill` *preserves* empty tracks so existing cards stay at their compact width. Watch out for `1fr` actually meaning `minmax(auto, 1fr)` — use **`minmax(0, 1fr)`** when a column holds wide code blocks or tables to prevent track blowout. Modern browsers also support **`subgrid`** (`grid-template-rows: subgrid`) so nested card internals line up across sibling cards seamlessly.",
      terminology: [
        {
          term: "fr Unit",
          definition: "Fractional unit representing a share of *remaining* free space inside the grid container after fixed/gap sizes are subtracted.",
        },
        {
          term: "Grid Track",
          definition: "The space between two adjacent grid lines — i.e., a single row or column.",
        },
        {
          term: "auto-fit vs auto-fill",
          definition: "`auto-fit` collapses empty tracks so items expand; `auto-fill` keeps empty tracks reserved.",
        },
        {
          term: "Subgrid",
          definition: "Feature allowing a nested grid child to inherit its parent grid's exact row or column tracks for cross-card alignment.",
        },
      ],
      diagramSvgType: "layers",
      diagramTitle: "CSS Grid Page Shell (`grid-template-areas`)",
      diagramCaption: "Define the 2D blueprint once on the container, then assign children by area name.",
      diagramNodes: [
        { label: "header header", sublabel: "Full-width top row", tone: "slate" },
        { label: "sidebar | main", sublabel: "240px + minmax(0, 1fr)", tone: "blue" },
        { label: "repeat(auto-fit)", sublabel: "Responsive inner cards", tone: "cyan" },
        { label: "footer footer", sublabel: "Full-width bottom row", tone: "emerald" },
      ],
      realWorldExamples: [
        {
          title: "Zero-Media-Query E-Commerce Product Grid",
          scenario: "Showing 1 column on phones, 2 on tablets, 3 on laptops, and 4 on ultrawide screens.",
          explanation: "One declaration — `grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1.5rem;` — handles every screen width automatically.",
        },
        {
          title: "Dashboard Wide Chart + Side Stats",
          scenario: "A main analytics chart should span 2 columns while compact KPI tiles occupy 1 column each.",
          explanation: "Setting `grid-column: span 2;` on the chart card keeps both rows aligned strictly on the same vertical tracks.",
        },
      ],
      syntaxBlock: `.dashboard {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
  gap: 1.25rem;
}

.shell {
  display: grid;
  min-height: 100vh;
  grid-template-columns: 240px minmax(0, 1fr);
  grid-template-rows: auto 1fr auto;
  grid-template-areas:
    "header header"
    "sidebar main"
    "footer footer";
}`,
      syntaxLanguage: "css",
      codeExamples: [
        {
          title: "Named Areas Layout Collapsing Cleanly on Mobile",
          language: "css",
          code: `.layout {
  display: grid;
  grid-template-columns: 1fr;
  grid-template-areas:
    "header"
    "main"
    "sidebar"
    "footer";
  gap: 1rem;
}

@media (min-width: 768px) {
  .layout {
    grid-template-columns: 240px minmax(0, 1fr);
    grid-template-areas:
      "header  header"
      "sidebar main"
      "footer  footer";
  }
}

.site-header { grid-area: header; }
.site-nav    { grid-area: sidebar; }
.site-main   { grid-area: main; }
.site-footer { grid-area: footer; }`,
          lineByLine: [
            { line: `grid-template-columns: 1fr;`, explanation: "Starts mobile-first as a single stacked column so small screens read naturally." },
            { line: `grid-template-columns: 240px minmax(0, 1fr);`, explanation: "Locks sidebar to `240px` while `minmax(0, 1fr)` prevents wide tables/code inside `main` from overflowing." },
            { line: `grid-template-areas: "header header" ...`, explanation: "Draws the 2D layout visually with ASCII strings; every row must keep the same number of cells." },
            { line: `.site-main { grid-area: main; }`, explanation: "Places each landmark directly into its named region without changing HTML markup." },
          ],
        },
      ],
      practicalDemo:
        "Open Chrome/Edge DevTools, click the `grid` badge next to a `display: grid` element, and turn on **Show line numbers** and **Show area names** to inspect exact track coordinates live.",
      commonMistakes: [
        {
          mistake: "Using `minmax(320px, 1fr)` without clamping for tiny phones",
          why: "On a 300px viewport or inside a padded container on 360px phones, `320px` forces horizontal scrolling.",
          fix: "Write `minmax(min(100%, 320px), 1fr)` so the minimum track never exceeds its parent's width.",
        },
        {
          mistake: "Writing `1fr` when a column contains long `<pre>` code blocks or wide tables",
          why: "`1fr` defaults to `minmax(auto, 1fr)`, allowing wide unbreakable content to expand the track past the screen edge.",
          fix: "Use `minmax(0, 1fr)` so the grid track stays constrained and inner `overflow-x: auto` works properly.",
        },
      ],
      debuggingGuidance: [
        "If `grid-template-areas` completely fails to apply, check that every quoted row string contains the exact same number of columns and forms a rectangle (no L-shapes).",
        "Turn on DevTools Grid Overlay to spot accidentally created *implicit* tracks when an item spans beyond your explicit column count.",
      ],
      bestPractices: [
        "Combine Grid and Flexbox together: use **Grid** for the macro 2D page/card layout and **Flexbox** inside each card or navbar for 1D alignment.",
        "Use `minmax(0, 1fr)` for content columns and `min(100%, Xpx)` inside `repeat(auto-fit, minmax(...))` to guarantee zero mobile overflow.",
      ],
      interviewQuestions: [
        {
          question: "When should you choose CSS Grid over Flexbox?",
          answer: "Use **Flexbox** for 1D layouts flowing along a single axis (navbars, button rows, centering). Use **CSS Grid** for 2D layouts that coordinate rows *and* columns simultaneously (page shells, dashboards, aligned card matrices).",
          difficulty: "Beginner",
        },
        {
          question: "What is the difference between `auto-fit` and `auto-fill` inside `repeat()`?",
          answer: "Both fit as many tracks as possible per row. When there are fewer items than track slots, `auto-fit` collapses empty tracks to `0` so existing items stretch to fill the row, while `auto-fill` keeps empty tracks open and preserves item widths.",
          difficulty: "Intermediate",
        },
      ],
      lessonSummary:
        "CSS Grid brings true two-dimensional control to CSS with `fr` tracks, `minmax(0, 1fr)`, `repeat(auto-fit, minmax(...))`, named `grid-template-areas`, and `subgrid`. Paired with Flexbox for inner component alignment, it covers virtually every modern layout cleanly.",
      practicePrompts: [
        "Create a responsive gallery of 7 cards using `repeat(auto-fit, minmax(min(100%, 240px), 1fr))` and verify zero horizontal scroll down to 320px.",
        "Build a bento-style dashboard grid where one hero card spans 2 columns and 2 rows on desktop, collapsing to 1 column on mobile.",
      ],
      completionChecklist: [
        "I can explain `fr` units and why `minmax(0, 1fr)` prevents overflow",
        "I can build an auto-responsive grid with `repeat(auto-fit, minmax(...))`",
        "I know the difference between `auto-fit` and `auto-fill` and when to pick Grid vs Flexbox",
      ],
    },
    quiz: {
      slug: "quiz-css-grid",
      title: "CSS Grid Deep Dive Check",
      category: "CSS",
      questions: [
        {
          prompt: "Which declaration safely creates responsive 250px+ columns without overflowing narrow mobile screens?",
          options: [
            "`grid-template-columns: repeat(4, 250px)`",
            "`grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr))`",
            "`grid-template-columns: 250px 250px`",
            "`grid-auto-flow: dense`",
          ],
          correctIdx: 1,
          explanation: "Wrapping `250px` inside `min(100%, 250px)` guarantees the track never forces overflow on viewports narrower than 250px.",
          topicTag: "CSS Grid",
        },
        {
          prompt: "When a wide row only has 2 items, how does `auto-fit` differ from `auto-fill`?",
          options: [
            "`auto-fit` collapses empty tracks so the 2 items expand; `auto-fill` preserves empty tracks",
            "`auto-fit` stacks items vertically",
            "`auto-fill` deletes overflowing items",
            "They are identical aliases",
          ],
          correctIdx: 0,
          explanation: "`auto-fit` shrinks empty tracks to 0px so available space redistributes to actual items.",
          topicTag: "CSS Grid",
        },
        {
          prompt: "Why do developers write `minmax(0, 1fr)` instead of plain `1fr` for main content columns?",
          options: [
            "Plain `1fr` is deprecated in CSS",
            "To allow the track to shrink below wide unbreakable content like code blocks",
            "To center text vertically",
            "To enable smooth scrolling",
          ],
          correctIdx: 1,
          explanation: "Plain `1fr` behaves like `minmax(auto, 1fr)`, letting large content blow out the track width.",
          topicTag: "Debugging",
        },
      ],
    },
    assignment: {
      title: "Bento Dashboard Shell with CSS Grid",
      prompt:
        "Design a responsive analytics dashboard using `grid-template-areas` for the outer shell (header, sidebar, main, footer) and a nested auto-fit Grid for 6 metric/chart cards where 1 featured card spans 2 columns on desktop.",
      deliverables: [
        "`dashboard-grid.html` and `styles.css` combining outer Grid shell with Flexbox card headers",
        "Zero horizontal scroll across 320px, 768px, and 1440px viewports",
      ],
      rubric: [
        "Uses `minmax(0, 1fr)` and `min(100%, ...)` defensively",
        "Demonstrates clean `grid-template-areas` refactoring across breakpoints",
      ],
      estimatedMinutes: 35,
    },
  },

  // =========================================================================
  // STAGE 05 — LESSON 9
  // =========================================================================
  {
    ...STAGE_05_META,
    slug: "css-responsive-media-queries",
    title: "Responsive Media Queries",
    summary:
      "Adapt typography, layouts, and interactions across phones, tablets, desktops, dark mode, and accessibility preferences using mobile-first media queries and fluid `clamp()`.",
    estimatedMinutes: 35,
    difficulty: "Beginner",
    prerequisites: ["css-grid-deep-dive"],
    skillTags: ["CSS", "Responsive Design", "Media Queries", "Mobile-First", "Fluid Typography"],
    references: [
      {
        label: "MDN — Using Media Queries",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_media_queries/Using_media_queries",
        source: "MDN",
      },
      {
        label: "MDN — @media At-Rule",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/@media",
        source: "MDN",
      },
    ],
    officialReferences: [
      {
        label: "MDN — Using Media Queries",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_media_queries/Using_media_queries",
        source: "MDN",
        verification: "link only",
      },
      {
        label: "MDN — @media At-Rule",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/@media",
        source: "MDN",
        verification: "link only",
      },
    ],
    content: {
      introduction:
        "Modern users open your web app on 360px budget phones, foldable tablets, 13-inch laptops, and 34-inch ultrawide monitors — in bright daylight, dark rooms, with mice or touchscreens, and sometimes with reduced-motion settings turned on. Responsive CSS uses **mobile-first defaults**, **fluid sizing (`clamp()`)**, and **media queries** so your UI feels intentionally crafted everywhere.",
      objectives: [
        "Include the essential viewport `<meta>` tag so mobile browsers do not shrink your layout",
        "Write **mobile-first** breakpoints using `min-width` (and modern range syntax like `width >= 768px`)",
        "Combine fluid CSS (`clamp()`, `%`, `max-width`, `aspect-ratio`) to reduce unnecessary breakpoints",
        "Respond to user preference queries: `prefers-color-scheme`, `prefers-reduced-motion`, and `hover: hover`",
      ],
      whatIsConcept:
        "A **media query** (`@media (...) { ... }`) applies CSS rules conditionally based on device/viewport characteristics (screen width, orientation, print mode, pointer capability) or operating-system user preferences (dark mode, reduced motion).",
      whyImportant:
        "More than half of global web traffic arrives on mobile devices. Designing mobile-first keeps CSS simpler (you progressively *enhance* layout complexity upward instead of desperately overriding desktop rules downward) and improves usability and Core Web Vitals.",
      whereUsed:
        "Every production web application: responsive navbars, fluid marketing hero typography, print-ready invoices, automatic dark mode, and motion-safe animations.",
      beginnerExplanation:
        "Think of designing responsive CSS like tailoring adjustable clothes:\n- **Mobile-first** starts with a neat single-column layout that works everywhere.\n- **Breakpoints** (`@media (min-width: 768px)`) act like saying: *'If the screen is at least tablet-wide, place the sidebar beside the article.'*\n- **User preference queries** are polite habits: *'If the reader prefers dark mode or less spinning motion, respect that automatically.'*",
      intermediateExplanation:
        "Always start HTML pages with `<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\" />` — without it, mobile browsers fake a ~980px desktop viewport and zoom everything out to tiny unreadable text. Prefer **content-driven breakpoints** (add a breakpoint where the layout actually starts to feel cramped or stretched), not memorizing specific iPhone widths. Combine `@media (hover: hover)` around hover-only effects so touch devices never get 'sticky hover' states after a tap.",
      advancedExplanation:
        "Modern CSS drastically shrinks media-query sprawl: use **`clamp(min, preferred, max)`** for smooth fluid typography (`font-size: clamp(1.75rem, 4vw + 0.5rem, 3.25rem)`) instead of stepping `h1` across 4 breakpoints, and use **CSS Container Queries (`@container`)** when a reusable component (like a card placed in either a narrow sidebar or a wide main area) should adapt to its *parent box* width rather than the whole browser viewport. Also watch `100vh` on mobile browsers — dynamic toolbars clip the bottom of the screen, so prefer **`100dvh`** (dynamic viewport height) for full-height shells.",
      terminology: [
        {
          term: "Mobile-First CSS",
          definition: "Writing base styles for small screens first and adding `min-width` media queries to progressively expand layouts for wider screens.",
        },
        {
          term: "Breakpoint",
          definition: "Viewport width threshold where layout rules intentionally adapt (e.g., `768px`, `1024px`).",
        },
        {
          term: "Fluid Typography (clamp)",
          definition: "Using `clamp(min, fluid, max)` so font sizes scale smoothly with viewport width while staying clamped between safe bounds.",
        },
        {
          term: "Container Query",
          definition: "Modern CSS query (`@container`) adapting styles based on a parent container's size rather than the global viewport.",
        },
      ],
      diagramSvgType: "flow",
      diagramTitle: "Mobile-First Progressive Enhancement",
      diagramCaption: "Start with clean single-column defaults, then layer wider layouts and preference adaptations upward.",
      diagramNodes: [
        { label: "Base (Mobile)", sublabel: "Single column + clamp()", tone: "slate" },
        { label: "min-width: 768px", sublabel: "2-column tablet layout", tone: "blue" },
        { label: "min-width: 1024px", sublabel: "Sidebar + wide grid", tone: "cyan" },
        { label: "User Prefs", sublabel: "dark mode / reduced motion", tone: "emerald" },
      ],
      realWorldExamples: [
        {
          title: "Tiny Zoomed-Out Site on Mobile Phones",
          scenario: "A developer builds a clean site with `@media (min-width: 768px)` yet on a real phone it looks like a shrunken desktop page.",
          explanation: "The `<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">` tag was missing from `<head>`, so the phone reported a virtual 980px width.",
        },
        {
          title: "Sticky Hover Buttons on Touchscreens",
          scenario: "Tapping a card on iOS/Android leaves it stuck in its bright `:hover` state until you tap elsewhere.",
          explanation: "Wrapping hover-only highlights inside `@media (hover: hover) and (pointer: fine)` limits them to mouse/trackpad pointers.",
        },
      ],
      syntaxBlock: `/* Always add in HTML <head>:
<meta name="viewport" content="width=device-width, initial-scale=1" /> */

/* Mobile-first base */
.hero-title {
  font-size: clamp(1.75rem, 4vw + 0.5rem, 3.25rem);
  line-height: 1.15;
}

/* Range syntax (modern) or min-width (universal) */
@media (min-width: 768px) {
  .article-grid { grid-template-columns: 2fr 1fr; }
}

/* Respect user dark mode & motion preferences */
@media (prefers-color-scheme: dark) { :root { color-scheme: dark; } }
@media (prefers-reduced-motion: reduce) { * { animation-duration: 0.01ms !important; } }`,
      syntaxLanguage: "css",
      codeExamples: [
        {
          title: "Adaptive Layout with Touch-Safe Hover & Safe Motion",
          language: "css",
          code: `.card-list {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

.card {
  padding: clamp(1rem, 2.5vw, 1.75rem);
  border: 1px solid #e2e8f0;
  border-radius: 0.75rem;
}

@media (hover: hover) and (pointer: fine) {
  .card:hover {
    border-color: #2563eb;
    transform: translateY(-2px);
  }
}

@media (min-width: 64rem) {
  .card-list { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}`,
          lineByLine: [
            { line: `grid-template-columns: 1fr;`, explanation: "Base mobile-first rule stacks cards cleanly without needing a `max-width` override." },
            { line: `padding: clamp(1rem, 2.5vw, 1.75rem);`, explanation: "Scales card padding smoothly between comfortable mobile and desktop bounds." },
            { line: `@media (hover: hover) and (pointer: fine)`, explanation: "Applies hover lift only on mouse/trackpad devices, preventing sticky hover bugs on phones." },
            { line: `@media (min-width: 64rem)`, explanation: "Uses `rem` breakpoint (~1024px at default 16px root) so layouts respond gracefully when users zoom browser font size." },
          ],
        },
      ],
      practicalDemo:
        "Open DevTools Device Toolbar (`Ctrl+Shift+M`), drag the width handle slowly from `320px` up to `1440px`, and open Rendering -> **Emulate CSS media feature `prefers-color-scheme`** and **`prefers-reduced-motion`** to test your queries live.",
      commonMistakes: [
        {
          mistake: "Omitting `<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">`",
          why: "Mobile browsers render the page at ~980px virtual width and shrink text down to unreadable miniature proportions.",
          fix: "Include the viewport meta tag in every HTML document `<head>` (never add `maximum-scale=1` or `user-scalable=no`, which breaks pinch-zoom accessibility!).",
        },
        {
          mistake: "Writing tangled desktop-first `max-width` overrides instead of mobile-first `min-width`",
          why: "Forces double CSS declarations (setting a multi-column grid, then un-setting it back to 1 column) and increases specificity bugs.",
          fix: "Write simple single-column base styles and layer enhancements upward with `min-width` queries.",
        },
      ],
      debuggingGuidance: [
        "To catch subtle horizontal overflow on mobile, temporarily add `* { outline: 1px solid rgba(255,0,0,0.3); }` in DevTools to spot the exact element pushing past 100% viewport width.",
        "Remember: if two `@media` blocks target the same property with equal specificity, the one written **later in the stylesheet wins** — keep breakpoints sorted ascending (`480px`, `768px`, `1024px`, `1280px`).",
      ],
      bestPractices: [
        "Respect `user-scalable` pinch zoom — never disable zooming via viewport meta attributes.",
        "Use `clamp()` for fluid spacing/type, `max-width: 100%` on images, and `100dvh` instead of `100vh` for full-screen mobile sections.",
      ],
      interviewQuestions: [
        {
          question: "Why should developers avoid `user-scalable=no` or `maximum-scale=1` in the viewport meta tag?",
          answer: "It blocks pinch-to-zoom on mobile devices, violating WCAG 1.4.4 (Resize Text) and locking out low-vision users who need to magnify content.",
          difficulty: "Beginner",
        },
        {
          question: "What problem do CSS Container Queries (`@container`) solve that `@media` queries cannot?",
          answer: "Media queries react only to the global browser viewport width. Container queries let a reusable component (like a product card or widget) adapt its layout based on the size of its *parent container*, so it looks great in both a narrow sidebar and a wide main column.",
          difficulty: "Intermediate",
        },
      ],
      lessonSummary:
        "Start mobile-first with the viewport meta tag, fluid `clamp()` sizing, and single-column defaults. Layer ascending `min-width` breakpoints where content demands them, guard hover states with `@media (hover: hover)`, and respect dark-mode and reduced-motion user preferences.",
      practicePrompts: [
        "Convert a heading that uses 3 stepped media queries into a single smooth `clamp()` formula and test it from 320px to 1440px.",
        "Add `prefers-color-scheme: dark` CSS custom property overrides to a sample page and toggle it in DevTools Rendering.",
      ],
      completionChecklist: [
        "Every HTML page includes `<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">`",
        "I order mobile-first `min-width` media queries cleanly from smallest to largest",
        "I support `prefers-color-scheme` and `prefers-reduced-motion` preferences",
      ],
    },
    quiz: {
      slug: "quiz-css-media-queries",
      title: "Responsive Media Queries Check",
      category: "CSS",
      questions: [
        {
          prompt: "Which HTML tag ensures mobile browsers match CSS pixels to the actual device width instead of zooming out?",
          options: [
            "`<meta name=\"responsive\" content=\"true\">`",
            "`<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">`",
            "`<meta charset=\"UTF-8\">`",
            "`<link rel=\"media\" href=\"mobile.css\">`",
          ],
          correctIdx: 1,
          explanation: "Without the viewport meta tag, mobile browsers simulate a desktop (~980px) viewport and zoom the layout out.",
          topicTag: "Responsive Design",
        },
        {
          prompt: "Which CSS media feature prevents sticky `:hover` effects on touchscreen phones?",
          options: [
            "`@media (orientation: portrait)`",
            "`@media (hover: hover) and (pointer: fine)`",
            "`@media (min-width: 320px)`",
            "`@media screen`",
          ],
          correctIdx: 1,
          explanation: "`hover: hover` and `pointer: fine` match devices with accurate pointing hardware like a mouse or trackpad.",
          topicTag: "Media Queries",
        },
        {
          prompt: "Which CSS function produces smooth fluid font sizing bounded between a minimum and maximum?",
          options: ["`calc()`", "`clamp()`", "`var()`", "`repeat()`"],
          correctIdx: 1,
          explanation: "`clamp(min, preferred, max)` scales dynamically with viewport width while enforcing readable minimum and maximum sizes.",
          topicTag: "Fluid CSS",
        },
      ],
    },
    assignment: {
      title: "Responsive Article Layout with Preferences",
      prompt:
        "Build a mobile-first article + related-posts page using fluid `clamp()` typography, `min-width` breakpoints at `48rem` and `64rem`, `@media (hover: hover)` card states, dark mode via `prefers-color-scheme`, and a `prefers-reduced-motion` safeguard.",
      deliverables: [
        "`responsive-article.html` and `styles.css` tested from 320px to 1440px",
        "Zero `user-scalable=no`, zero horizontal overflow, verified light & dark modes",
      ],
      rubric: [
        "Mobile-first ordering with ascending `min-width` queries",
        "Readable line lengths (`max-width: 65ch`) and smooth `clamp()` typography",
      ],
      estimatedMinutes: 30,
    },
  },

  // =========================================================================
  // STAGE 05 — LESSON 10
  // =========================================================================
  {
    ...STAGE_05_META,
    slug: "css-transitions-and-animations",
    title: "CSS Transitions and Animations",
    summary:
      "Bring interfaces to life smoothly and accessibly with CSS transitions, `@keyframes` animations, cubic-bezier easing, GPU-composited properties, and `prefers-reduced-motion`.",
    estimatedMinutes: 35,
    difficulty: "Intermediate",
    prerequisites: ["css-responsive-media-queries"],
    skillTags: ["CSS", "Transitions", "Animations", "Keyframes", "Performance", "Accessibility"],
    references: [
      {
        label: "MDN — Using CSS Transitions",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_transitions/Using_CSS_transitions",
        source: "MDN",
      },
      {
        label: "MDN — Using CSS Animations",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_animations/Using_CSS_animations",
        source: "MDN",
      },
      {
        label: "W3C WCAG 2.2 — Animation from Interactions",
        url: "https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html",
        source: "W3C WCAG",
      },
    ],
    officialReferences: [
      {
        label: "MDN — Using CSS Transitions",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_transitions/Using_CSS_transitions",
        source: "MDN",
        verification: "link only",
      },
      {
        label: "MDN — Using CSS Animations",
        url: "https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_animations/Using_CSS_animations",
        source: "MDN",
        verification: "link only",
      },
      {
        label: "W3C WCAG 2.2 — Animation from Interactions",
        url: "https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html",
        source: "W3C WCAG",
        verification: "link only",
      },
    ],
    content: {
      introduction:
        "Thoughtful motion gives software physical clarity: a subtle button lift confirms clickability, a smooth accordion shows where new content came from, and a pulsing skeleton signals active loading. Poor motion does the opposite — slowing users down, causing frame drops, or triggering dizziness. Mastering CSS transitions and `@keyframes` lets you craft crisp 60fps feedback responsibly.",
      objectives: [
        "Decide clearly when to use a **CSS transition** (state A -> B) versus a **`@keyframes` animation** (multi-step or looping)",
        "Control pacing and feel with `duration`, `timing-function` (`ease-out`, `cubic-bezier`), `delay`, and `animation-fill-mode`",
        "Keep animations buttery smooth at 60fps by animating GPU-composited **`transform`** and **`opacity`** instead of layout properties",
        "Respect motion-sensitive users via `@media (prefers-reduced-motion: reduce)`",
      ],
      whatIsConcept:
        "A **CSS transition** smoothly interpolates property values whenever an element changes state (e.g., `:hover`, `:focus`, or adding a class). A **CSS animation** pairs `@keyframes` milestones (`0%` -> `50%` -> `100%`) with the `animation` property to run complex, chained, or infinite motion automatically.",
      whyImportant:
        "Micro-interactions communicate hierarchy and responsiveness instantly without JS animation overhead. Knowing *which* properties hit the compositor keeps low-end laptops and phones running cool, while respecting `prefers-reduced-motion` prevents vestibular discomfort.",
      whereUsed:
        "Hover/focus states, toast notifications, loading spinners, skeleton shimmers, drawer/modal reveals, progress bars, and subtle onboarding cues.",
      beginnerExplanation:
        "- A **transition** is a light dimmer switch: flip between OFF (A) and ON (B), and it glides smoothly between the two.\n- A **`@keyframes` animation** is a choreographed dance script: at 0% stand still, at 50% jump up, at 100% land softly — and optionally repeat forever (like a loading spinner).\n- **Easing (`ease-out`)** decides whether motion starts snappy and coasts to a gentle stop (feels natural!) instead of moving like a stiff robot (`linear`).",
      intermediateExplanation:
        "Always declare `transition` on the **base selector** (not only inside `:hover`) so the element animates cleanly *both* when hovering in and when moving away. Specify exact properties (`transition: transform 200ms ease-out, opacity 200ms ease-out;`) instead of `transition: all`, which accidentally animates layout changes like window resizes. For UI entrances use fast durations (`150–300ms`) and `ease-out`; use `linear` primarily for continuous rotations (spinners).",
      advancedExplanation:
        "For reliable 60fps frames, animate only **`transform`** (`translate`, `scale`, `rotate`), **`opacity`**, and limited `filter`/`clip-path` effects so updates bypass Layout and Paint and run directly on the compositor thread. Avoid putting `will-change: transform` globally — reserve it temporarily for genuinely heavy animated elements because every promoted layer consumes GPU VRAM. Always wrap decorative or parallax motion inside `@media (prefers-reduced-motion: no-preference)` (progressive enhancement) so sensitive users immediately get instant state changes or subtle opacity fades.",
      terminology: [
        {
          term: "Easing (Timing Function)",
          definition: "Curve controlling acceleration during a transition or animation (`ease-out`, `ease-in-out`, `cubic-bezier(...)`).",
        },
        {
          term: "@keyframes",
          definition: "At-rule defining named snapshots (`from`/`to` or `0%`–`100%`) along a CSS animation timeline.",
        },
        {
          term: "animation-fill-mode: forwards",
          definition: "Keeps the element visually stuck at its final `100%` keyframe styles after the animation finishes.",
        },
        {
          term: "prefers-reduced-motion",
          definition: "OS-level accessibility preference signaling that non-essential zooming, sliding, or spinning motion should be minimized.",
        },
      ],
      diagramSvgType: "flow",
      diagramTitle: "Choosing Transition vs Keyframes & Compositor Path",
      diagramCaption: "Pick the simplest CSS mechanism and stick to compositor-friendly properties for silky 60fps motion.",
      diagramNodes: [
        { label: "State Change (A->B)", sublabel: "CSS transition (150–300ms)", tone: "blue" },
        { label: "Multi-step / Loop", sublabel: "@keyframes animation", tone: "purple" },
        { label: "transform / opacity", sublabel: "GPU compositor (60fps)", tone: "emerald" },
        { label: "Reduced Motion", sublabel: "Disable non-essential slide", tone: "slate" },
      ],
      realWorldExamples: [
        {
          title: "Drawer Sliding Smoothly vs Freezing the Page",
          scenario: "Opening a mobile menu animated via `width: 0 -> 280px` stutters badly on Android phones.",
          explanation: "Animating `width` triggers Layout and Paint every frame for the whole menu subtree. Rendering at fixed width and animating `transform: translateX(-100%) -> translateX(0)` stays silky smooth.",
        },
        {
          title: "Honoring Motion Sensitivity Settings",
          scenario: "A user with vestibular sensitivity enables 'Reduce Motion' in Windows/macOS settings.",
          explanation: "Wrapping slides/bounces inside `@media (prefers-reduced-motion: no-preference)` lets them read crisp instant updates or gentle opacity fades with zero dizziness.",
        },
      ],
      syntaxBlock: `/* Transition (state A -> B) */
.btn {
  transition: transform 180ms ease-out, background-color 180ms ease-out;
}
.btn:hover { transform: translateY(-2px); }

/* Keyframe animation (looping spinner) */
@keyframes spin {
  to { transform: rotate(360deg); }
}
.spinner {
  animation: spin 750ms linear infinite;
}`,
      syntaxLanguage: "css",
      codeExamples: [
        {
          title: "Accessible Entrance Animation & Hover Lift",
          language: "css",
          code: `.toast {
  opacity: 1;
  transform: translateY(0);
}

@keyframes toast-enter {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: no-preference) {
  .toast {
    animation: toast-enter 220ms cubic-bezier(0.22, 1, 0.36, 1) forwards;
  }
  .toast button {
    transition: transform 150ms ease-out;
  }
  .toast button:hover {
    transform: scale(1.04);
  }
}`,
          lineByLine: [
            { line: `.toast { opacity: 1; transform: translateY(0); }`, explanation: "Sets the clean resting state so reduced-motion users see the toast immediately without waiting." },
            { line: `@keyframes toast-enter { from { ... } to { ... } }`, explanation: "Animates strictly `opacity` and `transform` for smooth compositor-thread execution." },
            { line: `@media (prefers-reduced-motion: no-preference)`, explanation: "Applies sliding/scaling motion only when the user has not requested reduced motion." },
            { line: `cubic-bezier(0.22, 1, 0.36, 1) forwards`, explanation: "Uses a snappy decelerating curve and retains final `to` styles after completion." },
          ],
        },
      ],
      practicalDemo:
        "Open Chrome/Edge DevTools -> **Animations** drawer (via Command Menu `Ctrl+Shift+P` -> 'Show Animations'). Hover a transitioning button or reload a keyframe spinner to inspect, scrub, and slow down motion to 10% speed.",
      commonMistakes: [
        {
          mistake: "Using `transition: all 0.3s ease` everywhere",
          why: "Unexpectedly animates colors, borders, widths, or layout shifts during theme toggles or window resizing, causing jank.",
          fix: "Explicitly list only the exact properties you intend to animate (e.g., `transform`, `opacity`, `background-color`).",
        },
        {
          mistake: "Putting `transition` inside `:hover` instead of the base rule",
          why: "The element eases smoothly *on* hover, then snaps back harshly the instant your pointer leaves.",
          fix: "Declare `transition` on the base element selector so both entering and leaving transitions animate smoothly.",
        },
      ],
      debuggingGuidance: [
        "If an animation never triggers, check spelling between `animation-name` and `@keyframes`, verify `animation-duration` is non-zero, and inspect whether `prefers-reduced-motion` is emulated in DevTools.",
        "To spot expensive repaints during motion, open DevTools Rendering -> **Paint flashing** and verify animated elements don't flash green every frame.",
      ],
      bestPractices: [
        "Keep micro-interaction transitions fast and responsive (`150–250ms` for hovers/buttons, `200–350ms` for panels/modals).",
        "Animate `transform` and `opacity` by default and wrap non-essential sliding/bouncing inside `@media (prefers-reduced-motion: no-preference)`.",
      ],
      interviewQuestions: [
        {
          question: "What is the practical difference between a CSS `transition` and a CSS `@keyframes` animation?",
          answer: "A `transition` interpolates between two states triggered by a user/DOM change (like `:hover` or toggling a class) and runs once per state change. A `@keyframes` animation supports multiple intermediate steps, runs automatically on load, and can loop or reverse without needing a state toggle.",
          difficulty: "Beginner",
        },
        {
          question: "Why is `transition: all` discouraged in production stylesheets?",
          answer: "`transition: all` inadvertently animates layout properties (`width`, `height`, `padding`, `left`) or theme-switch colors whenever anything changes, causing unnecessary reflows/repaints and sluggish UI behavior. Listing explicit properties like `transform, opacity` is faster and predictable.",
          difficulty: "Intermediate",
        },
      ],
      lessonSummary:
        "Use transitions for snappy two-state feedback and `@keyframes` for multi-step or looping motion. Stick to `transform` and `opacity` for 60fps compositor performance, keep durations tight, avoid `transition: all`, and always honor `prefers-reduced-motion`.",
      practicePrompts: [
        "Build a smooth pulsing skeleton loader card using `@keyframes` and `opacity` (plus a static fallback for `prefers-reduced-motion: reduce`).",
        "Create a crisp button with a subtle press (`:active { transform: scale(0.97); }`) and hover lift (`translateY(-2px)`) using explicit transition properties.",
      ],
      completionChecklist: [
        "I know when to choose a CSS transition vs `@keyframes` animation",
        "I animate `transform` and `opacity` instead of `top`/`left`/`width`/`height`",
        "I wrap decorative motion cleanly with `prefers-reduced-motion`",
      ],
    },
    quiz: {
      slug: "quiz-css-transitions-animations",
      title: "CSS Transitions & Animations Check",
      category: "CSS",
      questions: [
        {
          prompt: "Where should you declare the `transition` property so a button eases smoothly both hovering in AND moving out?",
          options: [
            "Only inside `.btn:hover`",
            "On the base `.btn` selector",
            "Inside `@keyframes hover`",
            "On `body:active`",
          ],
          correctIdx: 1,
          explanation: "Declaring `transition` on the base selector ensures smooth interpolation in both directions.",
          topicTag: "Transitions",
        },
        {
          prompt: "Which pair of CSS properties can usually animate smoothly on the GPU compositor without triggering Layout?",
          options: [
            "`width` and `margin`",
            "`top` and `left`",
            "`transform` and `opacity`",
            "`padding` and `border-width`",
          ],
          correctIdx: 2,
          explanation: "`transform` and `opacity` bypass Layout and Paint on modern browsers, yielding smoother 60fps motion.",
          topicTag: "Performance",
        },
        {
          prompt: "Which media query safely disables non-essential motion for users with vestibular sensitivities?",
          options: [
            "`@media (animation: off)`",
            "`@media (prefers-reduced-motion: reduce)`",
            "`@media (pointer: coarse)`",
            "`@media (contrast: low)`",
          ],
          correctIdx: 1,
          explanation: "`prefers-reduced-motion` reads the operating system's accessibility setting so apps respect user comfort.",
          topicTag: "Accessibility",
        },
      ],
    },
    assignment: {
      title: "Motion-Safe Micro-Interaction Kit",
      prompt:
        "Create a small demo page containing: (1) a tactile button with hover lift + active press, (2) a toast notification entering with `@keyframes`, and (3) a loading spinner — all animated strictly via `transform`/`opacity` and wrapped in `prefers-reduced-motion` handling.",
      deliverables: [
        "`motion-kit.html` and `styles.css` with zero `transition: all` usage",
        "Verified behavior with `prefers-reduced-motion: reduce` enabled in DevTools",
      ],
      rubric: [
        "All animated properties stay compositor-friendly (`transform`, `opacity`)",
        "Base rules carry `transition` so both enter and exit animate smoothly",
      ],
      estimatedMinutes: 25,
    },
  },
];
