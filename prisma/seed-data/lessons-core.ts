export interface SeedLessonData {
  stageSlug: string;
  courseSlug: string;
  courseTitle: string;
  courseSubtitle: string;
  courseDescription: string;
  courseLevel: string;
  languageTag?: string;
  pathGroup?: string;
  courseIcon: string;
  moduleSlug: string;
  moduleTitle: string;
  moduleDescription: string;
  slug: string;
  title: string;
  summary: string;
  estimatedMinutes: number;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  prerequisites: string[];
  skillTags: string[];
  references: Array<{ label: string; url: string; source: string }>;
  content: {
    introduction: string;
    objectives: string[];
    whatIsConcept: string;
    whyImportant: string;
    whereUsed: string;
    beginnerExplanation: string;
    intermediateExplanation: string;
    advancedExplanation: string;
    terminology: Array<{ term: string; definition: string }>;
    diagramSvgType: "flow" | "layers" | "cycle" | "tree";
    diagramTitle: string;
    diagramCaption: string;
    diagramNodes: Array<{ label: string; sublabel: string; tone: string }>;
    realWorldExamples: Array<{ title: string; scenario: string; explanation: string }>;
    syntaxBlock: string;
    syntaxLanguage: string;
    codeExamples: Array<{
      title: string;
      language: string;
      code: string;
      lineByLine: Array<{ line: string; explanation: string }>;
    }>;
    practicalDemo: string;
    commonMistakes: Array<{ mistake: string; why: string; fix: string }>;
    debuggingGuidance: string[];
    bestPractices: string[];
    interviewQuestions: Array<{ question: string; answer: string; difficulty: string }>;
    lessonSummary: string;
    practicePrompts: string[];
    completionChecklist: string[];
  };
  quiz?: {
    slug: string;
    title: string;
    category: string;
    questions: Array<{
      prompt: string;
      options: string[];
      correctIdx: number;
      explanation: string;
      topicTag: string;
    }>;
  };
  assignment?: {
    title: string;
    prompt: string;
    deliverables: string[];
    rubric: string[];
    estimatedMinutes: number;
  };
}

export const CORE_LESSONS: SeedLessonData[] = [
  // STAGE 01 — COMPUTER FUNDAMENTALS
  {
    stageSlug: "stage-01-computer-fundamentals",
    courseSlug: "computer-and-os-basics",
    courseTitle: "Computer & Operating System Basics",
    courseSubtitle: "Zero-to-one understanding of hardware, OS, files, processes, and the internet.",
    courseDescription: "Designed for students who have never written a single line of code. Learn how computers run software and how websites load over the internet.",
    courseLevel: "Beginner",
    courseIcon: "Monitor",
    moduleSlug: "how-computers-work",
    moduleTitle: "How Computers & The Internet Work",
    moduleDescription: "From CPU, RAM, and files to DNS, HTTP/HTTPS, and client-server web apps.",
    slug: "how-computers-os-and-files-work",
    title: "How Computers, Operating Systems & Files Work",
    summary: "Understand CPU, RAM, storage, operating systems (Windows & Linux), files, extensions, and running processes from scratch.",
    estimatedMinutes: 30,
    difficulty: "Beginner",
    prerequisites: [],
    skillTags: ["Computer Fundamentals", "OS", "Files", "Windows", "Linux"],
    references: [
      { label: "Linux Journey (Basics)", url: "https://linuxjourney.com/", source: "Linux Journey" },
      { label: "Microsoft Learn — Windows Docs", url: "https://learn.microsoft.com/en-us/windows/", source: "Microsoft Learn" },
    ],
    content: {
      introduction:
        "Before writing code, every great software developer understands the machine that runs their code. You do not need an electrical engineering degree — just a crisp mental model of what hardware, operating systems, files, and processes actually do.",
      objectives: [
        "Explain the roles of CPU, RAM, and SSD/HDD storage using everyday analogies",
        "Understand what an Operating System (Windows, macOS, Linux) manages",
        "Organize project folders cleanly and recognize common file extensions (`.html`, `.js`, `.py`, `.json`)",
        "Distinguish an installed application (on disk) from a running process (in RAM)",
      ],
      whatIsConcept:
        "A computer is a programmable machine that accepts **input** (keyboard, mouse, network), **processes** it using instructions (software), **stores** information temporarily or permanently, and produces **output** (screen, audio, files).",
      whyImportant:
        "When your app feels slow, crashes with 'Out of Memory', fails to find a file path, or behaves differently on Windows vs Linux servers, these fundamentals immediately tell you why.",
      whereUsed:
        "Every software environment — your laptop while coding, Android/iOS phones, cloud servers running Linux, and Docker containers.",
      beginnerExplanation:
        "Imagine a kitchen chef:\n- **CPU (Processor)** is the chef executing steps one by one (billions of tiny steps per second).\n- **RAM (Memory)** is the kitchen countertop: fast, spacious workspace holding ingredients *currently in use*. Turn off power, and the countertop clears.\n- **SSD / Storage** is the pantry/cupboard: slower than the countertop, but keeps your files, photos, and code saved permanently even after shutdown.\n- **Operating System (Windows/Linux/macOS)** is the kitchen manager that decides which chef uses the counter, organizes folders, and lets apps run safely without stepping on each other.",
      intermediateExplanation:
        "Developers interact constantly with the **file system tree**. On Windows, paths start with drive letters like `C:\\Users\\Dev\\project`. On Linux/macOS (and almost all cloud servers), everything hangs off a single root `/` (e.g., `/home/dev/project`). When you double-click VS Code or run `node app.js`, the OS spawns a **process** with its own isolated memory space and Process ID (PID).",
      advancedExplanation:
        "Modern OS kernels enforce virtual memory protection, preemptive CPU scheduling across cores, and POSIX permissions (`rwx` for user/group/others on Linux). Understanding CPU-bound vs memory-bound vs I/O-bound workloads explains why reading a file from disk takes orders of magnitude longer than reading RAM or CPU L1 cache.",
      terminology: [
        { term: "Hardware", definition: "Physical parts you can touch: CPU, RAM sticks, SSD, motherboard, screen." },
        { term: "Software", definition: "Instructions and data telling hardware what to do: browsers, code editors, games." },
        { term: "File Extension", definition: "The suffix after the dot (`.js`, `.py`, `.html`, `.pdf`) hinting what format/language the file contains." },
        { term: "Process", definition: "A live running instance of a program occupying RAM and CPU time." },
      ],
      diagramSvgType: "flow",
      diagramTitle: "How a Program Runs on Your Computer",
      diagramCaption: "Permanent code moves from Storage into fast RAM, where the CPU executes instructions managed by the OS.",
      diagramNodes: [
        { label: "SSD Storage", sublabel: "Saved files & apps", tone: "slate" },
        { label: "RAM Memory", sublabel: "Active workspace", tone: "cyan" },
        { label: "CPU Cores", sublabel: "Executes instructions", tone: "blue" },
        { label: "Output / Screen", sublabel: "UI, audio, network", tone: "purple" },
      ],
      realWorldExamples: [
        {
          title: "Opening 40 Browser Tabs",
          scenario: "Your laptop fan spins up and switching tabs becomes laggy.",
          explanation: "Each tab runs as a separate process consuming RAM. When RAM fills up, the OS swaps data onto slower SSD storage, causing lag.",
        },
        {
          title: "Case Sensitivity on Linux Servers",
          scenario: "`Header.js` works on your Windows laptop but breaks with 'File not found' on a Linux server.",
          explanation: "Windows filenames are generally case-insensitive (`header.js` == `Header.js`), while Linux treats them as two completely different files!",
        },
      ],
      syntaxBlock: `# Linux / macOS / Git Bash common folder navigation\npwd                 # Show current folder path\nls -la              # List all files including hidden (.env, .git)\nmkdir my-first-app  # Create a folder\ncd my-first-app     # Enter folder`,
      syntaxLanguage: "bash",
      codeExamples: [
        {
          title: "Inspecting File Paths in Node.js",
          language: "javascript",
          code: `const path = require("path");\nconst fullPath = path.join("projects", "devpath", "index.html");\nconsole.log("Safe cross-OS path:", fullPath);\nconsole.log("Extension:", path.extname(fullPath));`,
          lineByLine: [
            { line: `const path = require("path");`, explanation: "Loads Node's built-in tool for handling Windows and Linux file paths cleanly." },
            { line: `const fullPath = path.join(...);`, explanation: "Joins folder names using `\\` on Windows and `/` on Linux automatically." },
            { line: `console.log("Safe cross-OS path:", fullPath);`, explanation: "Prints the resulting combined path to the terminal." },
            { line: `console.log("Extension:", path.extname(fullPath));`, explanation: "Extracts `.html` so software knows the file format." },
          ],
        },
      ],
      practicalDemo:
        "Open your laptop's Task Manager (Windows: Ctrl+Shift+Esc) or Activity Monitor (macOS). Notice how every open app lists its CPU % and Memory (RAM). That live table shows active processes!",
      commonMistakes: [
        { mistake: "Naming files with spaces or uppercase mix like `My Final App.JS`", why: "Breaks terminal commands and causes case-mismatch errors on Linux servers.", fix: "Use lowercase kebab-case like `my-final-app.js`." },
        { mistake: "Confusing RAM with SSD storage", why: "Leads to buying the wrong hardware or misunderstanding why unsaved work vanishes on power loss.", fix: "Remember: RAM = temporary active desk; SSD = permanent saved cabinet." },
      ],
      debuggingGuidance: [
        "When a terminal says `No such file or directory`, run `pwd` and `ls` to verify which folder you are actually inside.",
        "Always save your file (Ctrl+S) before re-running code — unsaved edits only exist in editor RAM.",
      ],
      bestPractices: [
        "Keep all code inside one tidy root folder (e.g., `C:\\Projects\\` or `~/projects/`) rather than scattering files on the Desktop.",
        "Enable file extensions in Windows File Explorer so `index.html.txt` never tricks you.",
      ],
      interviewQuestions: [
        { question: "What is the difference between RAM and SSD storage?", answer: "RAM is volatile, very fast working memory holding currently running programs and active data. SSD is non-volatile permanent storage holding files and installed apps across reboots.", difficulty: "Beginner" },
        { question: "What is a process?", answer: "A process is a running instance of a program with its own allocated memory space, state, and PID managed by the operating system.", difficulty: "Beginner" },
      ],
      lessonSummary:
        "Computers run software by loading saved files from permanent storage (SSD) into fast working memory (RAM) so the CPU can execute instructions, orchestrated by the OS (Windows, macOS, or Linux). Developers organize clean lowercase folder paths and watch out for Linux case sensitivity.",
      practicePrompts: [
        "Create a folder named `devpath-practice` with subfolders `html`, `js`, and `notes` using terminal commands.",
        "Explain in your own words what happens to RAM when you restart your computer.",
      ],
      completionChecklist: [
        "I can explain CPU, RAM, and SSD without notes",
        "I know the difference between an app on disk and a running process",
        "I can navigate folders in the terminal using `pwd`, `ls`, `mkdir`, and `cd`",
      ],
    },
    quiz: {
      slug: "quiz-computer-os-basics",
      title: "Computer & OS Fundamentals Check",
      category: "Computer Fundamentals",
      questions: [
        { prompt: "Which component clears out completely when you turn off your computer?", options: ["SSD Storage", "RAM (Memory)", "Hard Disk Drive", "USB Flash Drive"], correctIdx: 1, explanation: "RAM is volatile memory used only while programs are running.", topicTag: "Computer Fundamentals" },
        { prompt: "Which OS rule commonly surprises Windows beginners when deploying to Linux servers?", options: ["Linux ignores folders", "Linux filenames are case-sensitive", "Linux has no file extensions", "Linux cannot run Node.js"], correctIdx: 1, explanation: "`App.js` and `app.js` are distinct files on Linux.", topicTag: "OS" },
        { prompt: "What is a running instance of a program called?", options: ["Extension", "Folder", "Process", "Hardware"], correctIdx: 2, explanation: "Once launched into RAM, a program runs as a process managed by the OS.", topicTag: "OS" },
      ],
    },
    assignment: {
      title: "Organize Your Developer Workspace",
      prompt: "Create a clean project workspace folder on your machine containing subfolders for notes, experiments, and mini-projects. Write a short `README.txt` summarizing CPU, RAM, and SSD in your own words.",
      deliverables: ["Organized `devpath-workspace/` folder", "Short 5-line plain-English summary of OS & processes"],
      rubric: ["Uses lowercase folder names without spaces", "Correctly distinguishes volatile RAM vs persistent storage"],
      estimatedMinutes: 15,
    },
  },
  {
    stageSlug: "stage-01-computer-fundamentals",
    courseSlug: "computer-and-os-basics",
    courseTitle: "Computer & Operating System Basics",
    courseSubtitle: "Zero-to-one understanding of hardware, OS, files, processes, and the internet.",
    courseDescription: "Designed for students who have never written a single line of code.",
    courseLevel: "Beginner",
    courseIcon: "Monitor",
    moduleSlug: "how-computers-work",
    moduleTitle: "How Computers & The Internet Work",
    moduleDescription: "From CPU, RAM, and files to DNS, HTTP/HTTPS, and client-server web apps.",
    slug: "how-the-internet-dns-http-work",
    title: "How the Internet, DNS, Client-Server & HTTP Work",
    summary: "Trace the exact journey of what happens the millisecond you type a URL and press Enter — IP, DNS, Client, Server, HTTP/HTTPS, and Web Apps.",
    estimatedMinutes: 35,
    difficulty: "Beginner",
    prerequisites: ["how-computers-os-and-files-work"],
    skillTags: ["Internet", "DNS", "HTTP", "HTTPS", "Client-Server"],
    references: [
      { label: "MDN — How the Web Works", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works", source: "MDN" },
      { label: "MDN — HTTP Overview", url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview", source: "MDN" },
    ],
    content: {
      introduction:
        "Every time you open Instagram, check your bank balance, or load DEVPATH, two computers communicate across the globe using well-defined rules called **protocols**. Understanding this request-response cycle is the single highest-value mental model in web development.",
      objectives: [
        "Explain the Client-Server model clearly",
        "Describe what IP addresses, DNS, domains, and web hosting do",
        "Contrast HTTP vs HTTPS and understand websites vs web applications",
        "Explain what a software developer builds on the frontend vs backend",
      ],
      whatIsConcept:
        "The **Internet** is a global network of connected computers. The **Web** runs on top of it using **HTTP/HTTPS** so a **client** (your browser) can request pages or data from a **server** (a powerful remote computer running 24/7).",
      whyImportant:
        "Debugging broken API calls, CORS errors, SSL certificate failures, slow loading times, and deployment issues all become straightforward once you see how requests travel.",
      whereUsed:
        "Every website, mobile app, REST API, payment gateway, SaaS tool, and AI app.",
      beginnerExplanation:
        "Think of ordering food at a restaurant:\n- **Browser (Client)** = You sitting at the table reading the menu.\n- **DNS** = Contact list turning a friendly name (`devpath.app`) into the kitchen's numeric street address (**IP address**, like `104.21.45.12`).\n- **HTTP/HTTPS** = The polite waiter carrying your order (request) securely and bringing back your dish (HTML/CSS/JS/JSON response).\n- **Server** = The kitchen storing ingredients (database) and preparing customized meals.\n- **Static Website** = A printed brochure. **Web Application** = Interactive software (logins, dashboards, carts) that remembers your data.",
      intermediateExplanation:
        "When you enter `https://devpath.example/dashboard`, the browser checks cached DNS records, resolves the IP via recursive DNS resolvers, establishes a TCP connection plus a **TLS handshake** (for HTTPS encryption), sends an HTTP request (`GET /dashboard HTTP/1.1` with headers/cookies), receives status `200 OK` plus HTML/CSS/JS bundles, and renders the DOM.",
      advancedExplanation:
        "Modern web apps leverage HTTP/2 & HTTP/3 multiplexing, CDN edge caching close to users worldwide, DNS load balancing across regions, HSTS headers to block downgrade attacks, and reverse proxies (Nginx/Cloudflare) terminating TLS before forwarding traffic to internal app containers.",
      terminology: [
        { term: "IP Address", definition: "Unique numeric identifier (like `142.250.195.14`) locating a device on a network." },
        { term: "DNS", definition: "Domain Name System translating readable domains into IP addresses." },
        { term: "Hosting", definition: "Renting an always-on server computer to store and serve your application publicly." },
        { term: "HTTPS", definition: "HTTP encrypted with TLS so passwords and cookies cannot be sniffed in transit." },
      ],
      diagramSvgType: "flow",
      diagramTitle: "Client-Server Request Lifecycle",
      diagramCaption: "DNS locates the server, HTTPS secures the channel, and the server responds with web content or JSON data.",
      diagramNodes: [
        { label: "Browser (Client)", sublabel: "Types URL & renders UI", tone: "blue" },
        { label: "DNS Lookup", sublabel: "Domain → IP address", tone: "cyan" },
        { label: "HTTPS Request", sublabel: "Encrypted GET / POST", tone: "purple" },
        { label: "Web Server + DB", sublabel: "Returns HTML / JSON", tone: "emerald" },
      ],
      realWorldExamples: [
        {
          title: "Logging Into Your Learning Dashboard",
          scenario: "You submit email and password and see *your* progress.",
          explanation: "The browser sends an encrypted `POST /api/auth/login` over HTTPS. The server checks the database, creates a session cookie, and returns JSON.",
        },
        {
          title: "Domain vs Hosting",
          scenario: "Why buying a `.com` domain alone does not put a website online.",
          explanation: "A domain is just the sign/address pointing somewhere. Hosting is the actual land/building (server) storing your code.",
        },
      ],
      syntaxBlock: `GET /api/lessons HTTP/1.1\nHost: devpath.example\nAccept: application/json\n\n-- Response --\nHTTP/1.1 200 OK\nContent-Type: application/json`,
      syntaxLanguage: "http",
      codeExamples: [
        {
          title: "Inspecting an HTTP Request in JavaScript",
          language: "javascript",
          code: `async function loadStatus() {\n  const response = await fetch("/api/health");\n  console.log("Status Code:", response.status);\n  const data = await response.json();\n  console.log("Server says:", data);\n}`,
          lineByLine: [
            { line: `const response = await fetch("/api/health");`, explanation: "Sends an HTTP GET request from client browser to your server." },
            { line: `console.log("Status Code:", response.status);`, explanation: "200 means success, 404 means not found, 500 means server error." },
            { line: `const data = await response.json();`, explanation: "Parses the JSON body returned by the server into a usable JS object." },
            { line: `console.log("Server says:", data);`, explanation: "Displays the server response in Browser DevTools console." },
          ],
        },
      ],
      practicalDemo:
        "Press F12 in your browser → open the **Network** tab → reload this page. Click the first row to inspect the real HTTP Status (`200`), Request Headers, and Response Headers happening live!",
      commonMistakes: [
        { mistake: "Thinking the Frontend can safely store database passwords", why: "Anything sent to the browser can be viewed by anyone using DevTools.", fix: "Keep secrets and database queries strictly on the backend server." },
        { mistake: "Confusing HTTP `401` and `403`", why: "`401` means 'not logged in'; `403` means 'logged in, but not permitted'.", fix: "Return `401` for missing sessions and `403` for insufficient role permissions." },
      ],
      debuggingGuidance: [
        "Open DevTools → Network tab whenever data fails to load; red rows tell you the exact URL and status code.",
        "If a domain fails to load with `NXDOMAIN`, double-check spelling or DNS settings.",
      ],
      bestPractices: [
        "Always serve login forms and authenticated APIs over HTTPS in production.",
        "Understand what a developer does: Frontend builds the UI, Backend builds APIs & DB logic, Full-Stack connects both cleanly.",
      ],
      interviewQuestions: [
        { question: "What happens when you type a URL in the browser and press Enter?", answer: "The browser checks cache, resolves the domain to an IP via DNS, opens a TCP/TLS connection, sends an HTTP GET request, receives the response (HTML/CSS/JS), parses it into the DOM/CSSOM, and renders the page.", difficulty: "Beginner" },
        { question: "What is the difference between a website and a web application?", answer: "A website primarily displays informational content (brochure/blog), whereas a web application provides interactive, stateful workflows like accounts, dashboards, CRUD forms, and personalized data.", difficulty: "Beginner" },
      ],
      lessonSummary:
        "The web operates on the client-server cycle: DNS converts human-readable domains into IP addresses, HTTPS encrypts requests and responses, and web applications dynamically deliver UI and data powered by software developers.",
      practicePrompts: [
        "Inspect the Network tab on any webpage and list 3 file types downloaded (HTML, CSS, JS, images, or JSON).",
        "Explain the difference between a domain name, an IP address, and hosting to a non-technical friend.",
      ],
      completionChecklist: [
        "I can trace DNS → IP → HTTPS → Server → Response",
        "I know the difference between Client and Server",
        "I opened the browser Network tab and inspected a live HTTP 200 request",
      ],
    },
    quiz: {
      slug: "quiz-internet-http",
      title: "Internet, DNS & HTTP Check",
      category: "Internet",
      questions: [
        { prompt: "What is the main job of DNS?", options: ["Encrypt passwords", "Convert domain names to IP addresses", "Style web pages", "Run JavaScript loops"], correctIdx: 1, explanation: "DNS acts like the internet's phonebook resolving domains to IP addresses.", topicTag: "Internet" },
        { prompt: "Why should real login forms always use HTTPS instead of HTTP?", options: ["HTTPS looks prettier", "HTTPS encrypts traffic with TLS so credentials can't be sniffed", "HTTP cannot send forms", "HTTPS needs no server"], correctIdx: 1, explanation: "TLS encryption protects sensitive headers, cookies, and credentials in transit.", topicTag: "Internet" },
        { prompt: "Which HTTP status code means 'Not logged in / authentication required'?", options: ["200", "201", "401", "500"], correctIdx: 2, explanation: "401 Unauthorized indicates missing or invalid authentication.", topicTag: "HTTP" },
      ],
    },
  },

  // STAGE 02 — PROGRAMMING FUNDAMENTALS
  {
    stageSlug: "stage-02-programming-fundamentals",
    courseSlug: "programming-fundamentals-core",
    courseTitle: "Programming Fundamentals & Logic",
    courseSubtitle: "Master variables, types, conditions, loops, functions, arrays, strings, and debugging.",
    courseDescription: "Language-independent thinking skills that apply equally to JavaScript, Python, Java, and C++.",
    courseLevel: "Beginner",
    courseIcon: "Code2",
    moduleSlug: "core-building-blocks",
    moduleTitle: "Core Building Blocks of Code",
    moduleDescription: "Variables, data types, operators, control flow, functions, and problem-solving.",
    slug: "variables-data-types-and-memory",
    title: "Variables, Data Types, Conditions, Loops & Functions",
    summary: "Learn how software stores data, makes decisions, repeats work efficiently, and packages reusable logic into clean functions.",
    estimatedMinutes: 45,
    difficulty: "Beginner",
    prerequisites: ["how-computers-os-and-files-work"],
    skillTags: ["Programming Fundamentals", "Variables", "Loops", "Functions", "Algorithms"],
    references: [
      { label: "MDN — JavaScript First Steps", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting", source: "MDN" },
    ],
    content: {
      introduction:
        "Every software application on Earth — from a simple calculator to YouTube or banking software — is built from five surprisingly small ideas: **storing data** (variables & types), **making decisions** (`if/else`), **repeating actions** (loops), **reusing logic** (functions), and **grouping items** (arrays & objects).",
      objectives: [
        "Choose between `const` and `let`, and recognize strings, numbers, booleans, arrays, and objects",
        "Write clear conditional branches (`if / else if / else`) using comparison operators",
        "Use loops (`for`, `for...of`) and avoid infinite loops",
        "Design reusable functions with parameters, arguments, and return values",
        "Understand compilers vs interpreters conceptually",
      ],
      whatIsConcept:
        "A **program** is a precise list of instructions written in a programming language. A **compiler** (used by C++/Java) translates code ahead of time into executable/bytecode; an **interpreter** (or JIT engine like Node/V8 and Python) runs code line-by-line or compiles just-in-time.",
      whyImportant:
        "Once you truly understand these fundamentals, learning a *second* programming language takes days instead of months because only the syntax changes.",
      whereUsed:
        "Literally 100% of software development — web frontends, backend APIs, automation scripts, mobile apps, games, and AI pipelines.",
      beginnerExplanation:
        "- **Variable** = A labeled storage box holding a value (`let score = 0;`). Use `const` when the box shouldn't be reassigned.\n- **Data Types** = *What kind* of thing is inside: Text (`\"Priya\"`), Number (`42`), Boolean (`true`/`false`), List/Array (`[1, 2, 3]`), Object (`{ name: \"Priya\", role: \"Dev\" }`).\n- **Condition (`if/else`)** = A fork in the road: *if* rain is true, take umbrella; *else*, leave it.\n- **Loop** = Repeating a task automatically instead of copy-pasting 1,000 lines.\n- **Function** = A mini-machine: put **arguments** into **parameters**, let it work, and get back a **return value**.",
      intermediateExplanation:
        "Notice the difference between **printing** (`console.log`) and **returning** (`return`). Printing only displays text to humans; `return` hands the computed value back to your program so another function or test can use it. Also watch strict equality (`===`) vs loose equality (`==`) in JavaScript — `\"5\" == 5` is dangerously `true`, while `\"5\" === 5` is safely `false`.",
      advancedExplanation:
        "Static languages (TypeScript, Java, C++) catch type mismatches *before* code runs, dramatically reducing production crashes in large codebases. Dynamic languages (JavaScript, Python) favor speed of prototyping. Always design pure, predictable functions that avoid mutating external shared state unexpectedly.",
      terminology: [
        { term: "Compiler", definition: "Translates source code into machine code or bytecode before execution (e.g., `gcc`, `javac`)." },
        { term: "Interpreter", definition: "Executes instructions dynamically at runtime (e.g., Python interpreter, JS engine)." },
        { term: "Parameter vs Argument", definition: "Parameter is the placeholder name in a function definition; Argument is the actual value passed when calling it." },
        { term: "Return Value", definition: "The output handed back to whoever called the function." },
      ],
      diagramSvgType: "flow",
      diagramTitle: "Anatomy of a Function",
      diagramCaption: "Clean software breaks big problems into small testable input → transform → output machines.",
      diagramNodes: [
        { label: "Arguments (Input)", sublabel: "e.g. price=100, tax=18", tone: "cyan" },
        { label: "Function Logic", sublabel: "Conditionals & math", tone: "blue" },
        { label: "Return Value", sublabel: "e.g. 118", tone: "emerald" },
      ],
      realWorldExamples: [
        {
          title: "Shopping Cart Total",
          scenario: "An online store needs to total item prices and apply free shipping over ₹500.",
          explanation: "An **array** holds cart items, a **loop** sums them, an **if statement** checks `total >= 500`, and a **function** returns the final amount.",
        },
        {
          title: "Form Validation",
          scenario: "Rejecting an empty password before calling the login API.",
          explanation: "Checks `password.length < 8` (string length + comparison operator → boolean).",
        },
      ],
      syntaxBlock: `const passingScore = 70;              // Constant\nlet attempts = 1;                     // Reassignable variable\nfunction didPass(score) {             // Function + parameter\n  return score >= passingScore;       // Boolean return value\n}`,
      syntaxLanguage: "javascript",
      codeExamples: [
        {
          title: "Calculating Average & Pass Status",
          language: "javascript",
          code: `function evaluateStudent(scores) {\n  if (scores.length === 0) return "No scores yet";\n  let sum = 0;\n  for (const s of scores) {\n    sum += s;\n  }\n  const avg = sum / scores.length;\n  return avg >= 60 ? \`PASS (\${avg.toFixed(1)})\` : \`REVIEW (\${avg.toFixed(1)})\`;\n}\nconsole.log(evaluateStudent([72, 85, 90]));`,
          lineByLine: [
            { line: `if (scores.length === 0) return "No scores yet";`, explanation: "Guard clause prevents dividing by zero on empty arrays." },
            { line: `let sum = 0;`, explanation: "Accumulator variable updated on every loop pass." },
            { line: `for (const s of scores) { sum += s; }`, explanation: "Loops through each number cleanly without manual index bugs." },
            { line: `const avg = sum / scores.length;`, explanation: "Computes arithmetic mean once loop completes." },
            { line: `return avg >= 60 ? ... : ...;`, explanation: "Ternary operator returns a clean PASS or REVIEW message." },
          ],
        },
      ],
      practicalDemo: "Jump to the **Coding Lab** right after this lesson and solve *Format a Developer Welcome Message* and *Sum Only Even Numbers* to verify your understanding with live test cases!",
      commonMistakes: [
        { mistake: "Using `=` (assignment) instead of `===` (comparison) inside `if`", why: "`if (x = 5)` accidentally overwrites `x` instead of checking it.", fix: "Always use `===` for equality checks in JavaScript." },
        { mistake: "Forgetting `return` inside a function", why: "Functions without `return` silently return `undefined`.", fix: "Explicitly return computed values and test them." },
      ],
      debuggingGuidance: [
        "Trace your loop manually with a tiny array like `[2, 4]` on paper — note variable values after each step.",
        "Add `console.log({ variableName })` to print both the name and current value.",
      ],
      bestPractices: [
        "Default to `const`; only switch to `let` when a variable genuinely needs reassignment.",
        "Name variables and functions descriptively (`calculateTotal`, not `calc` or `x1`).",
      ],
      interviewQuestions: [
        { question: "What is the difference between `let`, `const`, and `var` in JavaScript?", answer: "`const` and `let` are block-scoped; `const` cannot be reassigned (though objects/arrays inside can be mutated unless copied). `var` is function-scoped and hoisted, which causes subtle bugs — avoid it in modern code.", difficulty: "Beginner" },
        { question: "What is the difference between a parameter and an argument?", answer: "A parameter is the named variable in the function definition; an argument is the real value passed when invoking the function.", difficulty: "Beginner" },
      ],
      lessonSummary: "Programs store values in typed variables, branch with conditionals, iterate with loops, handle collections via arrays/objects, and isolate reusable logic inside functions with clear return values.",
      practicePrompts: [
        "Write a function `isAdult(age)` returning `true` when `age >= 18`.",
        "Explain why guard clauses (`if (arr.length === 0) return ...`) prevent crashes.",
      ],
      completionChecklist: [
        "I know when to use `const` vs `let`",
        "I can write a function that returns a value instead of only logging it",
        "I passed a beginner exercise in the Coding Lab",
      ],
    },
    quiz: {
      slug: "quiz-programming-basics",
      title: "Programming Fundamentals Check",
      category: "Programming Fundamentals",
      questions: [
        { prompt: "What does a function return if it has no `return` statement?", options: ["0", "null", "undefined", "false"], correctIdx: 2, explanation: "JavaScript functions implicitly return `undefined` unless told otherwise.", topicTag: "Functions" },
        { prompt: "Which comparison avoids unexpected type coercion in JavaScript?", options: ["=", "==", "===", "=>"], correctIdx: 2, explanation: "`===` checks both value and data type.", topicTag: "Variables" },
        { prompt: "Which guard clause prevents dividing by zero when averaging an array?", options: ["if (arr.length === 0) return 0;", "if (arr === 0) break;", "const x = 0;", "for (;;) {}"], correctIdx: 0, explanation: "Checking `length === 0` exits safely before dividing.", topicTag: "Programming Fundamentals" },
      ],
    },
  },

  // STAGE 03 — PROGRAMMING LANGUAGES (4 separate courses: JS, Python, Java, C++)
  {
    stageSlug: "stage-03-programming-languages",
    courseSlug: "javascript-complete-course",
    courseTitle: "JavaScript Language Track",
    courseSubtitle: "Best for Frontend, Full-Stack Web, Node.js APIs, and rapid product building.",
    courseDescription: "Beginner-to-advanced JavaScript covering syntax, array methods, OOP, functional patterns, and interview essentials.",
    courseLevel: "All Levels",
    languageTag: "JavaScript",
    pathGroup: "JavaScript",
    courseIcon: "Braces",
    moduleSlug: "js-core-to-pro",
    moduleTitle: "Core JavaScript & Career Fit",
    moduleDescription: "Arrays, objects, higher-order methods, and writing idiomatic JS.",
    slug: "javascript-mastery-fundamentals",
    title: "JavaScript: Arrays, Objects, Higher-Order Methods & Career Fit",
    summary: "Master the #1 language of the web — `map`, `filter`, `reduce`, destructuring, immutability, and when to pick JavaScript vs Python/Java/C++.",
    estimatedMinutes: 45,
    difficulty: "Intermediate",
    prerequisites: ["variables-data-types-and-memory"],
    skillTags: ["JavaScript", "Arrays", "Objects", "ES6+"],
    references: [
      { label: "MDN JavaScript Guide", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide", source: "MDN" },
    ],
    content: {
      introduction:
        "**Do not try to master all four languages at once!** Choose one primary language aligned to your goal: **JavaScript** rules browsers and full-stack web apps, **Python** shines in FastAPI/Django, automation, and AI, **Java** dominates enterprise Spring Boot backends and GCCs, and **C++** excels in systems, game engines, and competitive programming.",
      objectives: [
        "Pick your primary language confidently based on your career track",
        "Transform arrays cleanly using `map`, `filter`, and `reduce`",
        "Work safely with objects, destructuring, and spread syntax (`...`)",
      ],
      whatIsConcept:
        "Modern JavaScript treats functions as **first-class values** — meaning you can pass functions into `.map()`, `.filter()`, and `.reduce()` to transform lists declaratively without mutating original data.",
      whyImportant:
        "React UI rendering relies directly on `.map()`, backend APIs filter/aggregate JSON records with `.filter()`/`.reduce()`, and immutability prevents sneaky UI state bugs.",
      whereUsed: "Every browser on Earth, Node.js servers, React/Next.js apps, and React Native mobile apps.",
      beginnerExplanation:
        "- `.map()` transforms **every item** (e.g., prices in USD → INR, same array length).\n- `.filter()` **keeps only matching items** (e.g., active students).\n- `.reduce()` **combines all items** into one result (e.g., total cart price or grouped object).",
      intermediateExplanation:
        "Destructuring (`const { name, role } = user`) and spread (`{ ...user, role: 'Admin' }`) allow clean immutable updates. Remember that spread performs a **shallow copy** — nested objects still share references.",
      advancedExplanation:
        "Avoid chaining unnecessary passes over massive arrays when performance matters, and understand `Object.freeze`, `structuredClone()` for deep copies, and how `Map`/`Set` outperform plain objects for dynamic dictionary keys.",
      terminology: [
        { term: "Immutability", definition: "Creating a fresh copy with changes instead of mutating the original array/object in place." },
        { term: "Higher-Order Function", definition: "A function that accepts another function as an argument or returns a function." },
        { term: "Shallow Copy", definition: "Copies top-level properties; nested objects still reference the same memory address." },
      ],
      diagramSvgType: "flow",
      diagramTitle: "Declarative Array Pipeline",
      diagramCaption: "Each step returns a brand-new transformed value without corrupting the source data.",
      diagramNodes: [
        { label: "Raw Records", sublabel: "[{name, active, xp}]", tone: "slate" },
        { label: ".filter()", sublabel: "Keep active users", tone: "cyan" },
        { label: ".map()", sublabel: "Extract names/xp", tone: "blue" },
        { label: ".reduce()", sublabel: "Compute total XP", tone: "emerald" },
      ],
      realWorldExamples: [
        { title: "Filtering Course Catalogs", scenario: "Show only published Intermediate courses matching a search query.", explanation: "`courses.filter(c => c.published && c.level === 'Intermediate').map(...)` drives nearly every UI catalog." },
      ],
      syntaxBlock: `const nums = [1, 2, 3, 4];\nconst doubled = nums.map(n => n * 2);           // [2, 4, 6, 8]\nconst evens = nums.filter(n => n % 2 === 0);    // [2, 4]\nconst total = nums.reduce((a, n) => a + n, 0);  // 10`,
      syntaxLanguage: "javascript",
      codeExamples: [
        {
          title: "Real-World Cart Calculation Pipeline",
          language: "javascript",
          code: `const cart = [\n  { item: "Book", price: 400, inStock: true },\n  { item: "Keyboard", price: 1800, inStock: false },\n  { item: "Mouse", price: 600, inStock: true },\n];\nconst payable = cart\n  .filter((c) => c.inStock)\n  .reduce((sum, c) => sum + c.price, 0);\nconsole.log("Payable total:", payable); // 1000`,
          lineByLine: [
            { line: `const cart = [...];`, explanation: "Array of item objects typical of a REST API payload." },
            { line: `.filter((c) => c.inStock)`, explanation: "Excludes out-of-stock Keyboard cleanly without mutating `cart`." },
            { line: `.reduce((sum, c) => sum + c.price, 0);`, explanation: "Accumulates `price` starting from `0`." },
            { line: `console.log("Payable total:", payable);`, explanation: "Outputs `1000` (Book + Mouse)." },
          ],
        },
      ],
      practicalDemo: "Practice `groupByRole` and `sumEvenNumbers` inside the Coding Lab to cement `.reduce()` patterns.",
      commonMistakes: [
        { mistake: "Forgetting the initial value `0` in `.reduce()`", why: "On an empty array, `.reduce()` without an initial value throws a `TypeError`.", fix: "Always pass the initial value (`0`, `[]`, or `{}`)." },
        { mistake: "Mutating React arrays with `.push()` or `.sort()` directly", why: "Same array reference means React may skip re-rendering.", fix: "Use `[...arr, item]` or `[...arr].sort(...)`." },
      ],
      debuggingGuidance: ["Log intermediate outputs between `.filter()` and `.map()` when a chain returns unexpected results."],
      bestPractices: ["Prefer `===`, optional chaining (`user?.profile?.name`), and nullish coalescing (`count ?? 0`)."],
      interviewQuestions: [
        { question: "What is the difference between `.map()` and `.forEach()`?", answer: "`.map()` returns a brand-new array of transformed elements (great for chaining & React JSX), while `.forEach()` returns `undefined` and is used purely for side effects.", difficulty: "Beginner" },
      ],
      lessonSummary: "Choose one language aligned to your track first. In JavaScript, master immutable data updates with destructuring, spread, `.map()`, `.filter()`, and `.reduce()`.",
      practicePrompts: ["Convert a `for` loop summing prices into a `.reduce()` call.", "Write a sentence explaining why you chose JavaScript, Python, Java, or C++ as your primary language."],
      completionChecklist: ["I know which language fits my career track", "I can use `map`, `filter`, and `reduce` comfortably"],
    },
  },
  {
    stageSlug: "stage-03-programming-languages",
    courseSlug: "python-complete-course",
    courseTitle: "Python Language Track",
    courseSubtitle: "Best for AI Apps, FastAPI/Django Backends, Automation, and Data Engineering.",
    courseDescription: "Clean readable Python covering types, lists/dicts, comprehensions, OOP, virtual environments, and interview readiness.",
    courseLevel: "All Levels",
    languageTag: "Python",
    pathGroup: "Python",
    courseIcon: "Terminal",
    moduleSlug: "python-core",
    moduleTitle: "Python Core & Idiomatic Patterns",
    moduleDescription: "Write clean PEP-8 Python using lists, dicts, comprehensions, type hints, and classes.",
    slug: "python-complete-course",
    title: "Python: Syntax, Data Structures, OOP & Type Hints",
    summary: "Learn Pythonic idioms — lists, dictionaries, comprehensions, OOP classes, virtual environments (`venv`), and type annotations.",
    estimatedMinutes: 45,
    difficulty: "Beginner",
    prerequisites: ["variables-data-types-and-memory"],
    skillTags: ["Python", "OOP", "Backend", "AI"],
    references: [{ label: "Official Python Tutorial", url: "https://docs.python.org/3/tutorial/", source: "Python.org" }],
    content: {
      introduction: "Python reads almost like plain English, making it one of the fastest languages for learning algorithms, building FastAPI/Django backends, automating workflows, and integrating AI/LLM SDKs.",
      objectives: ["Master Python indentation, lists, dicts, sets, and tuples", "Write list/dict comprehensions cleanly", "Use classes, dataclasses, and virtual environments (`venv`)"],
      whatIsConcept: "Python uses significant **indentation** (4 spaces) instead of curly braces `{}` to define code blocks, and ships with a huge standard library plus ecosystems like FastAPI, Django, and PyTorch.",
      whyImportant: "Python is the default language of modern AI engineering and a top backend choice for clean, rapid REST API development.",
      whereUsed: "AI/ML applications, FastAPI microservices, Django web apps, DevOps scripting, and technical interviews.",
      beginnerExplanation: "Think of a Python `dict` like a labeled phonebook (`student['name']`), a `list` like a mutable ordered playlist, a `tuple` like a locked coordinate pair `(lat, lng)`, and a `set` like a bag guaranteeing zero duplicates.",
      intermediateExplanation: "Always isolate project packages inside a virtual environment (`python -m venv .venv`) and add **type hints** (`def greet(name: str) -> str:`). FastAPI uses those exact type hints to validate incoming API requests automatically!",
      advancedExplanation: "Understand generators (`yield`) for streaming gigabyte files without blowing RAM, decorators (`@lru_cache`), context managers (`with open(...)`), and CPython's GIL trade-off between `asyncio` (I/O) and `multiprocessing` (CPU).",
      terminology: [
        { term: "PEP 8", definition: "Official Python style guide recommending snake_case naming and 4-space indentation." },
        { term: "venv", definition: "Isolated per-project folder keeping package versions from colliding across apps." },
        { term: "Comprehension", definition: "Concise one-line syntax for constructing lists or dicts cleanly." },
      ],
      diagramSvgType: "layers",
      diagramTitle: "Python Engineering Stack",
      diagramCaption: "From readable core syntax to isolated virtualenvs and FastAPI/Django production services.",
      diagramNodes: [
        { label: "Core Python 3", sublabel: "Lists, Dicts, OOP, Hints", tone: "emerald" },
        { label: "venv + pip / uv", sublabel: "Isolated dependencies", tone: "cyan" },
        { label: "FastAPI / Django", sublabel: "Web & AI APIs", tone: "purple" },
      ],
      realWorldExamples: [
        { title: "FastAPI Request Validation", scenario: "Rejecting malformed JSON payloads automatically.", explanation: "Combining Python type hints with Pydantic generates instant HTTP 422 errors and Swagger docs." },
      ],
      syntaxBlock: `from dataclasses import dataclass\n\n@dataclass\nclass Learner:\n    name: str\n    track: str = "Python"\n\nscores = [75, 88, 92]\npassed = [s for s in scores if s >= 80]  # [88, 92]`,
      syntaxLanguage: "python",
      codeExamples: [
        {
          title: "Safe Dictionary Frequency Counting",
          language: "python",
          code: `def word_frequency(text: str) -> dict[str, int]:\n    counts: dict[str, int] = {}\n    for word in text.lower().split():\n        counts[word] = counts.get(word, 0) + 1\n    return counts`,
          lineByLine: [
            { line: `def word_frequency(text: str) -> dict[str, int]:`, explanation: "Declares typed input and return contract for clarity and tooling." },
            { line: `text.lower().split()`, explanation: "Lowercases text and splits on whitespace into a list of words." },
            { line: `counts.get(word, 0) + 1`, explanation: "Safely defaults unseen keys to 0 instead of throwing `KeyError`." },
          ],
        },
      ],
      practicalDemo: "Open the Coding Lab and solve *Python Practice: Word Frequency Counter*.",
      commonMistakes: [
        { mistake: "Using a mutable default argument (`def add(item, items=[]):`)", why: "Python evaluates default values ONCE — all calls silently share the same list!", fix: "Use `items: list | None = None` and initialize inside the function." },
      ],
      debuggingGuidance: ["Read Python tracebacks from the **bottom line up** — the final line names the exact exception type and reason."],
      bestPractices: ["Use `with open(...)` context managers, `snake_case`, type hints, and `pytest` for automated tests."],
      interviewQuestions: [
        { question: "What is the difference between a list and a tuple in Python?", answer: "Lists are mutable (can append/remove items) and suited for collections that change. Tuples are immutable, slightly faster, and hashable when containing immutable items.", difficulty: "Beginner" },
      ],
      lessonSummary: "Python pairs clean readability with powerful backend/AI ecosystems. Learn lists, dicts, comprehensions, virtual environments, OOP, and type hints early.",
      practicePrompts: ["Create a `venv` locally and explain why global `pip install` causes conflicts."],
      completionChecklist: ["I know list vs tuple vs dict vs set", "I avoid mutable default arguments"],
    },
  },
  {
    stageSlug: "stage-03-programming-languages",
    courseSlug: "java-complete-course",
    courseTitle: "Java Language Track",
    courseSubtitle: "Best for Enterprise Backends, Spring Boot, Fintech, Banking & GCC Roles.",
    courseDescription: "Core Java, OOP pillars, Collections, Generics, Exceptions, Multithreading basics, and interview mastery.",
    courseLevel: "All Levels",
    languageTag: "Java",
    pathGroup: "Java",
    courseIcon: "Coffee",
    moduleSlug: "java-core-oop",
    moduleTitle: "Core Java & OOP Mastery",
    moduleDescription: "Strongly typed enterprise programming from classes to Collections and Streams.",
    slug: "java-complete-course",
    title: "Java: OOP Pillars, Collections, Generics & Exceptions",
    summary: "Master Java's strong typing, JVM execution, the 4 OOP pillars, `List`/`Map`/`Set`, generics, and clean exception handling.",
    estimatedMinutes: 50,
    difficulty: "Intermediate",
    prerequisites: ["variables-data-types-and-memory"],
    skillTags: ["Java", "OOP", "Collections", "Enterprise"],
    references: [{ label: "Dev.java Official Guides", url: "https://dev.java/", source: "Oracle" }],
    content: {
      introduction: "Java powers banking cores, e-commerce order engines, Android ecosystems, and enterprise platforms worldwide. Its strict compile-time safety, mature JVM runtime, and Spring Boot framework make it a cornerstone hiring skill.",
      objectives: ["Explain the JVM/JDK/JRE distinction", "Apply Encapsulation, Inheritance, Polymorphism, and Abstraction", "Choose the right Collection (`ArrayList`, `HashMap`, `HashSet`)"],
      whatIsConcept: "Java compiles source `.java` files into platform-independent **bytecode** (`.class`) that runs on any OS hosting the **JVM** (Java Virtual Machine) — 'Write Once, Run Anywhere'.",
      whyImportant: "Strong typing, interfaces, and OOP design translate directly to building reliable Spring Boot services and passing enterprise interviews.",
      whereUsed: "Fintech, telecom, enterprise ERP/SaaS, large-scale backend microservices, and Indian IT/GCC engineering teams.",
      beginnerExplanation: "Think of a **Class** as a house blueprint and an **Object** (`new User(...)`) as an actual built house. Encapsulation locks private rooms behind clean public doors (methods/getters).",
      intermediateExplanation: "Always code to interfaces (`List<String> items = new ArrayList<>();`) so implementations stay swappable. Use `try-with-resources` for database/file streams so connections close reliably even when exceptions occur.",
      advancedExplanation: "Understand `equals()` + `hashCode()` contracts in `HashMap`, `Optional<T>` to avoid `NullPointerException`, Java 21 `record` classes for immutable DTOs, and thread-safe structures like `ConcurrentHashMap`.",
      terminology: [
        { term: "JVM", definition: "Java Virtual Machine that executes bytecode and manages Garbage Collection." },
        { term: "Interface", definition: "A contract declaring method signatures without tying callers to one concrete class." },
        { term: "Generics", definition: "Type parameters like `List<String>` giving compile-time type safety without casting." },
      ],
      diagramSvgType: "flow",
      diagramTitle: "Java Compile & Run Pipeline",
      diagramCaption: "Bytecode portability lets you compile once and deploy to Linux containers cleanly.",
      diagramNodes: [
        { label: "Source (.java)", sublabel: "Strong types + OOP", tone: "blue" },
        { label: "javac Compiler", sublabel: "Catches type bugs early", tone: "cyan" },
        { label: "Bytecode (.class)", sublabel: "Portable across OS", tone: "purple" },
        { label: "JVM Runtime", sublabel: "JIT + Garbage Collection", tone: "emerald" },
      ],
      realWorldExamples: [
        { title: "Spring Boot DTO Records", scenario: "Modeling immutable REST API request/response payloads cleanly.", explanation: "Java `record CreateOrderDto(Long userId, int qty) {}` removes boilerplate getters, `equals`, and `hashCode`." },
      ],
      syntaxBlock: `public record Student(String name, String track) {}\nList<Student> list = List.of(new Student("Aarav", "Java"));\nlist.stream().map(Student::name).forEach(System.out::println);`,
      syntaxLanguage: "java",
      codeExamples: [
        {
          title: "Polymorphism With Interfaces",
          language: "java",
          code: `interface Notifier {\n  void send(String message);\n}\nclass EmailNotifier implements Notifier {\n  public void send(String message) {\n    System.out.println("Email: " + message);\n  }\n}`,
          lineByLine: [
            { line: `interface Notifier { ... }`, explanation: "Defines a reusable contract decoupled from delivery vendor." },
            { line: `class EmailNotifier implements Notifier`, explanation: "Provides a concrete implementation — easy to swap for SMS or Push later." },
          ],
        },
      ],
      practicalDemo: "Compare how Java forces explicit types (`String`, `int`, `List<String>`) against JavaScript's dynamic types.",
      commonMistakes: [
        { mistake: "Comparing Strings with `==` instead of `.equals()`", why: "`==` checks memory reference identity, not character content!", fix: "Use `strA.equals(strB)` (or `Objects.equals(a, b)` for null safety)." },
      ],
      debuggingGuidance: ["Inspect the top `Caused by:` block in Java stack traces — that reveals the true root exception."],
      bestPractices: ["Program to interfaces, favor immutable `record` DTOs, and never swallow exceptions in empty `catch {}` blocks."],
      interviewQuestions: [
        { question: "What is the difference between `==` and `.equals()` in Java?", answer: "`==` compares object memory references (or primitive values). `.equals()` compares logical content when overridden (like in `String`).", difficulty: "Beginner" },
      ],
      lessonSummary: "Java emphasizes type safety, OOP clarity, JVM portability, and rock-solid enterprise libraries — an ideal primary language for Spring Boot backend roles.",
      practicePrompts: ["Write a short Java `record` for a Course and store 3 items in a `List<Course>`."],
      completionChecklist: ["I can explain the 4 OOP pillars", "I know why Strings must be compared with `.equals()`"],
    },
  },
  {
    stageSlug: "stage-03-programming-languages",
    courseSlug: "cpp-complete-course",
    courseTitle: "C++ Language Track",
    courseSubtitle: "Best for Performance Engineering, Systems, Game Engines & Competitive DSA.",
    courseDescription: "Understand memory, pointers, references, STL containers (`vector`, `unordered_map`), and fast algorithmic problem solving.",
    courseLevel: "All Levels",
    languageTag: "C++",
    pathGroup: "C++",
    courseIcon: "Cpu",
    moduleSlug: "cpp-core-stl",
    moduleTitle: "C++ Memory & STL Essentials",
    moduleDescription: "Fast compiled code, references, pointers, and the Standard Template Library.",
    slug: "cpp-complete-course",
    title: "C++: Memory, Pointers, References & STL Containers",
    summary: "Understand how C++ achieves raw performance — stack vs heap, references vs pointers, and fast STL containers (`vector`, `unordered_map`).",
    estimatedMinutes: 45,
    difficulty: "Intermediate",
    prerequisites: ["variables-data-types-and-memory"],
    skillTags: ["C++", "DSA", "Memory", "STL"],
    references: [{ label: "cppreference.com", url: "https://en.cppreference.com/w/", source: "cppreference" }],
    content: {
      introduction: "C++ runs databases, browsers (Chrome V8), game engines (Unreal), and embedded systems where every millisecond and megabyte counts. It is also hugely popular in India for university DSA and competitive coding.",
      objectives: ["Contrast Stack vs Heap memory", "Distinguish References (`&`) from Pointers (`*`)", "Use STL `vector`, `unordered_map`, and `sort` confidently"],
      whatIsConcept: "C++ compiles directly to native machine code without a garbage-collected runtime, giving developers deterministic control over memory layout and speed.",
      whyImportant: "Even if your career uses React or Python, learning C++ memory concepts sharpens your intuition for why data locality and references matter.",
      whereUsed: "Game engines, operating systems, browsers, high-frequency trading, robotics, and competitive DSA.",
      beginnerExplanation: "Think of the **Stack** as a fast automatic tray holding local variables that vanish when a function ends. The **Heap** is a large warehouse where objects live longer until explicitly freed (or managed via smart pointers).",
      intermediateExplanation: "Always pass large containers by **const reference** (`const vector<int>& nums`) so C++ does not waste time copying 100,000 integers into a function!",
      advancedExplanation: "Prefer **RAII** (Resource Acquisition Is Initialization) and smart pointers (`std::unique_ptr`, `std::shared_ptr`) over raw `new`/`delete` to guarantee leak-free production C++.",
      terminology: [
        { term: "Pointer", definition: "Variable storing the memory address of another object (`int* ptr`)." },
        { term: "Reference", definition: "Safe alias directly referring to an existing variable (`int& ref = x`)." },
        { term: "STL", definition: "Standard Template Library providing battle-tested containers and algorithms." },
      ],
      diagramSvgType: "layers",
      diagramTitle: "Stack vs Heap Memory Model",
      diagramCaption: "Automatic local stack frames run fast; smart pointers manage heap ownership safely.",
      diagramNodes: [
        { label: "Stack Frame", sublabel: "Fast, auto-cleaned locals", tone: "cyan" },
        { label: "Heap Storage", sublabel: "Dynamic size, RAII owned", tone: "purple" },
        { label: "Native Binary", sublabel: "Direct CPU execution", tone: "emerald" },
      ],
      realWorldExamples: [
        { title: "Fast Vector Pass-by-Reference", scenario: "Summing 1 million integers in a helper function.", explanation: "Passing by `const vector<int>&` runs in `O(1)` overhead instead of copying megabytes of RAM." },
      ],
      syntaxBlock: `#include <vector>\n#include <unordered_map>\nint sum(const std::vector<int>& nums) {\n  int total = 0;\n  for (int n : nums) total += n;\n  return total;\n}`,
      syntaxLanguage: "cpp",
      codeExamples: [
        {
          title: "STL Hash Map Lookup (Two Sum Idea)",
          language: "cpp",
          code: `std::unordered_map<int, int> seen;\nfor (int i = 0; i < nums.size(); i++) {\n  int need = target - nums[i];\n  if (seen.count(need)) return {seen[need], i};\n  seen[nums[i]] = i;\n}`,
          lineByLine: [
            { line: `std::unordered_map<int, int> seen;`, explanation: "Hash table mapping value → index with `O(1)` average lookup." },
            { line: `int need = target - nums[i];`, explanation: "Computes exact complement needed to hit target." },
          ],
        },
      ],
      practicalDemo: "Trace how removing `&` from `const vector<int>& nums` silently copies the whole array on every call.",
      commonMistakes: [
        { mistake: "Accessing out-of-bounds index `nums[nums.size()]`", why: "Undefined behavior — can crash or silently read garbage memory.", fix: "Use `i < nums.size()` and `.at(i)` when debugging." },
      ],
      debuggingGuidance: ["Compile with warnings enabled (`g++ -Wall -Wextra -std=c++20`) — the compiler catches subtle bugs immediately."],
      bestPractices: ["Prefer `std::vector` over raw C arrays, pass large objects by `const&`, and use smart pointers in modern C++."],
      interviewQuestions: [
        { question: "What is the difference between a pointer and a reference in C++?", answer: "A reference is a non-null alias bound once to an existing object. A pointer holds a memory address, can be `nullptr`, and can be reassigned to point elsewhere.", difficulty: "Intermediate" },
      ],
      lessonSummary: "C++ combines compiled speed with deterministic memory control and the powerful STL — ideal for systems programming and competitive DSA.",
      practicePrompts: ["Compare `std::map` (`O(log n)`) vs `std::unordered_map` (`O(1)` average)."],
      completionChecklist: ["I understand Stack vs Heap", "I know why `const T&` avoids expensive copies"],
    },
  },

  // STAGE 04 — HTML
  {
    stageSlug: "stage-04-html",
    courseSlug: "html5-complete",
    courseTitle: "HTML5 & Accessible Markup",
    courseSubtitle: "Structure modern, semantic, SEO-friendly, accessible web pages.",
    courseDescription: "Document structure, tags, links, images, lists, tables, forms, multimedia, semantics, ARIA/accessibility, and SEO.",
    courseLevel: "Beginner",
    courseIcon: "FileCode2",
    moduleSlug: "html-foundations",
    moduleTitle: "HTML Structure, Forms & Semantics",
    moduleDescription: "Build rock-solid accessible foundations before adding a single line of CSS.",
    slug: "html5-semantics-forms-accessibility",
    title: "HTML5 Document Structure, Semantic Tags, Forms & Accessibility",
    summary: "Master headings, links, images, tables, forms, input types, semantic landmarks, screen-reader accessibility, and SEO basics.",
    estimatedMinutes: 35,
    difficulty: "Beginner",
    prerequisites: ["how-the-internet-dns-http-work"],
    skillTags: ["HTML", "Semantics", "Forms", "Accessibility", "SEO"],
    references: [{ label: "MDN HTML Guide", url: "https://developer.mozilla.org/en-US/docs/Web/HTML", source: "MDN" }],
    content: {
      introduction: "HTML (HyperText Markup Language) is the skeleton and meaning of every webpage. Good HTML automatically improves SEO rankings, keyboard navigation, screen-reader usability, and mobile form input.",
      objectives: ["Write a valid HTML5 document with `<head>` metadata", "Choose semantic landmarks (`<header>`, `<nav>`, `<main>`, `<article>`, `<footer>`)", "Build accessible validated forms with `<label>` and proper input types"],
      whatIsConcept: "HTML uses nested **elements** (`<tag attribute=\"value\">content</tag>`) to describe what content *means*, not just how it looks.",
      whyImportant: "Visual styling changes every redesign, but clean semantic HTML keeps your site usable by assistive tech, crawlers, and future engineers.",
      whereUsed: "Every website, email template, React JSX component, and Next.js page.",
      beginnerExplanation: "Think of HTML like a newspaper layout blueprint: `<h1>` is the main headline (use one per page), `<h2>` are section headings, `<p>` are paragraphs, `<a>` are clickable links, `<button>` performs an action, and `<img alt=\"...\">` shows an image with a fallback description.",
      intermediateExplanation: "Pair every form input with `<label for=\"id\">` and pick native types (`email`, `number`, `date`, `password`) so phones show the right keyboard automatically and browsers perform built-in validation.",
      advancedExplanation: "Follow **WCAG** accessibility fundamentals: logical heading order, visible focus outlines, color contrast `>= 4.5:1`, descriptive link text (avoid bare 'Click here'), and use ARIA attributes *only* when native semantic HTML cannot express the widget (e.g., modal dialogs, live regions).",
      terminology: [
        { term: "Semantic HTML", definition: "Tags that describe content meaning (`<nav>`, `<article>`) instead of generic `<div>` soup." },
        { term: "Accessibility (a11y)", definition: "Making web apps usable for people using keyboards, screen readers, zoom, or assistive tools." },
        { term: "SEO", definition: "Search Engine Optimization — helping search engines understand title, headings, and content cleanly." },
      ],
      diagramSvgType: "tree",
      diagramTitle: "Semantic HTML5 Page Skeleton",
      diagramCaption: "Landmarks let screen readers and search bots jump straight to main content.",
      diagramNodes: [
        { label: "<header> & <nav>", sublabel: "Brand + links", tone: "cyan" },
        { label: "<main>", sublabel: "Unique page content", tone: "blue" },
        { label: "<article> / <section>", sublabel: "Grouped topics", tone: "purple" },
        { label: "<footer>", sublabel: "Links & legal", tone: "slate" },
      ],
      realWorldExamples: [
        { title: "Keyboard-Only Form Login", scenario: "A user navigates with Tab and submits with Enter.", explanation: "Using `<form>` + `<label>` + `<button type=\"submit\">` gives Enter-submit and screen-reader announcements for free." },
      ],
      syntaxBlock: `<form action="/login" method="POST">\n  <label for="email">Email</label>\n  <input id="email" type="email" name="email" required />\n  <button type="submit">Sign In</button>\n</form>`,
      syntaxLanguage: "html",
      codeExamples: [
        {
          title: "Complete Accessible HTML5 Starter",
          language: "html",
          code: `<!DOCTYPE html>\n<html lang="en">\n  <head>\n    <meta charset="UTF-8" />\n    <meta name="viewport" content="width=device-width, initial-scale=1.0" />\n    <title>DEVPATH — Developer Portfolio</title>\n  </head>\n  <body>\n    <main>\n      <h1>Hi, I am Aarav</h1>\n      <img src="/avatar.png" alt="Portrait of Aarav smiling" />\n    </main>\n  </body>\n</html>`,
          lineByLine: [
            { line: `<!DOCTYPE html>`, explanation: "Switches browser into modern standards rendering mode." },
            { line: `<meta name="viewport" ... />`, explanation: "Ensures proper scaling on mobile phones." },
            { line: `alt="Portrait of Aarav smiling"`, explanation: "Read aloud by screen readers and shown if the image fails to load." },
          ],
        },
      ],
      practicalDemo: "Complete *HTML Lab: Semantic Profile Card* in the Coding Lab with live visual rendering!",
      commonMistakes: [
        { mistake: "Using `<div onClick=...>` instead of `<button>`", why: "Breaks keyboard Tab focus, Enter activation, and screen readers.", fix: "Use `<button>` for actions and `<a href>` for navigation." },
        { mistake: "Skipping heading levels (`<h1>` → `<h4>`)", why: "Confuses assistive navigation outlines.", fix: "Step cleanly: `h1` → `h2` → `h3`." },
      ],
      debuggingGuidance: ["Run DevTools → Lighthouse → Accessibility check to spot missing labels or contrast errors automatically."],
      bestPractices: ["One `<h1>` per page, descriptive `alt` text (or `alt=\"\"` for decorative icons), explicit button `type` inside forms."],
      interviewQuestions: [
        { question: "When should you use `<a>` vs `<button>`?", answer: "Use `<a href>` when navigating to another URL or page section. Use `<button>` when triggering an in-page action such as submitting a form, opening a modal, or deleting an item.", difficulty: "Beginner" },
      ],
      lessonSummary: "Semantic HTML5 gives structure, accessibility, SEO clarity, and built-in browser behaviors before CSS or JavaScript even run.",
      practicePrompts: ["Build a semantic contact form with Name, Email, Topic select, Message textarea, and Submit button."],
      completionChecklist: ["I can structure a valid HTML5 document", "I link labels to inputs with `for`/`id`", "I choose `<button>` vs `<a>` properly"],
    },
  },

  // STAGE 05 — CSS
  {
    stageSlug: "stage-05-css",
    courseSlug: "modern-css-layouts",
    courseTitle: "Modern CSS & Responsive Design",
    courseSubtitle: "Box model, Flexbox, CSS Grid, media queries, animations, and UI polish.",
    courseDescription: "Everything needed to style clean, crisp, responsive interfaces without fighting layout bugs.",
    courseLevel: "Beginner",
    courseIcon: "Palette",
    moduleSlug: "css-layout-mastery",
    moduleTitle: "Box Model, Flexbox, Grid & Responsive CSS",
    moduleDescription: "Build layouts that adapt effortlessly across phones, tablets, and desktops.",
    slug: "css-box-model-flexbox-grid",
    title: "CSS Box Model, Positioning, Flexbox, Grid & Responsive Design",
    summary: "Understand CSS specificity, `box-sizing: border-box`, Flexbox (1D), CSS Grid (2D), media queries, CSS variables, and smooth transitions.",
    estimatedMinutes: 45,
    difficulty: "Beginner",
    prerequisites: ["html5-semantics-forms-accessibility"],
    skillTags: ["CSS", "Flexbox", "Grid", "Responsive", "UI"],
    references: [{ label: "MDN CSS Layout Guide", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout", source: "MDN" }],
    content: {
      introduction: "CSS turns raw HTML skeletons into crisp, readable, modern products. Mastering three ideas — **the Box Model**, **Flexbox**, and **CSS Grid** — eliminates 90% of beginner CSS frustration.",
      objectives: ["Explain margin, border, padding, and content", "Choose Flexbox (1D row/col) vs CSS Grid (2D rows + cols)", "Build mobile-first responsive rules with media queries and CSS variables"],
      whatIsConcept: "Every HTML element renders as a rectangular box styled by CSS rules matched through selectors and **specificity**.",
      whyImportant: "Users judge credibility within seconds of seeing alignment, spacing, typography, and mobile responsiveness.",
      whereUsed: "Every web application, dashboard, marketing site, and design system (including Tailwind CSS, which compiles to CSS!).",
      beginnerExplanation: "- **Padding** = cushion *inside* the border.\n- **Border** = the frame.\n- **Margin** = breathing space *outside* pushing neighbors away.\n- **Flexbox** = lines items nicely in ONE direction (a navbar or button row).\n- **CSS Grid** = arranges items in TWO directions (rows AND columns, like a card gallery).",
      intermediateExplanation: "Always start stylesheets with `*, *::before, *::after { box-sizing: border-box; }` so padding and border stay *inside* the declared width. Use CSS custom properties (`--bg-card: #0f172a;`) for maintainable themes and `repeat(auto-fit, minmax(260px, 1fr))` for fluid grids without endless media queries.",
      advancedExplanation: "Understand CSS stacking contexts (`z-index` traps inside `transform`/`opacity` parents), `clamp()` fluid typography, `prefers-reduced-motion` accessibilityrespect for animations, and GPU-composited properties (`transform`, `opacity`) over layout-thrashing animations (`top`, `width`).",
      terminology: [
        { term: "Specificity", definition: "Tie-breaker scoring deciding which CSS rule wins (ID > Class > Element)." },
        { term: "Mobile-First", definition: "Designing base CSS for narrow phones first, expanding cleanly at `@media (min-width: ...)`." },
        { term: "CSS Variable", definition: "Reusable design token defined like `--accent: #3b82f6` and read via `var(--accent)`." },
      ],
      diagramSvgType: "layers",
      diagramTitle: "CSS Box Model (Inside → Out)",
      diagramCaption: "With `box-sizing: border-box`, width includes content + padding + border predictably.",
      diagramNodes: [
        { label: "Content", sublabel: "Text / image core", tone: "blue" },
        { label: "Padding", sublabel: "Inner cushion", tone: "cyan" },
        { label: "Border", sublabel: "Edge outline", tone: "purple" },
        { label: "Margin", sublabel: "Outer spacing", tone: "slate" },
      ],
      realWorldExamples: [
        { title: "Navbar Alignment", scenario: "Logo on the left, links on the right, vertically centered.", explanation: "`display: flex; justify-content: space-between; align-items: center;` solves it in 3 lines." },
      ],
      syntaxBlock: `.grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));\n  gap: 1.5rem;\n}`,
      syntaxLanguage: "css",
      codeExamples: [
        {
          title: "Centered Responsive Card Grid",
          language: "css",
          code: `:root {\n  --brand: #3b82f6;\n}\n.card {\n  box-sizing: border-box;\n  padding: 24px;\n  border-radius: 16px;\n  transition: transform 180ms ease;\n}\n.card:hover {\n  transform: translateY(-3px);\n}`,
          lineByLine: [
            { line: `:root { --brand: #3b82f6; }`, explanation: "Declares a reusable theme variable accessible everywhere." },
            { line: `box-sizing: border-box;`, explanation: "Prevents padding from pushing cards wider than expected." },
            { line: `transform: translateY(-3px);`, explanation: "Smooth GPU-friendly hover lift without shifting neighboring elements." },
          ],
        },
      ],
      practicalDemo: "Resize your browser window right now and watch DEVPATH's own Flexbox nav and CSS Grid cards adapt cleanly.",
      commonMistakes: [
        { mistake: "Overusing `!important` to fix styling conflicts", why: "Creates an unmaintainable war of overrides.", fix: "Keep selector specificity flat using clean class names." },
        { mistake: "Setting fixed `width: 1200px` on containers", why: "Causes ugly horizontal scrollbars on phones.", fix: "Use `max-width: 1200px; width: 100%;`." },
      ],
      debuggingGuidance: ["In DevTools → Elements → Computed, inspect the live colored Box Model diagram to spot unexpected margins/padding."],
      bestPractices: ["Use Flexbox for 1D alignment, Grid for 2D page layouts, `gap` instead of fiddly margin hacks, and `rem` for font sizing."],
      interviewQuestions: [
        { question: "When should you choose Flexbox over CSS Grid?", answer: "Flexbox excels at 1-dimensional layouts (single row or column, such as navbars or button groups). CSS Grid excels at 2-dimensional layouts controlling both rows and columns simultaneously (such as dashboards and card galleries).", difficulty: "Beginner" },
      ],
      lessonSummary: "Master the Box Model, `border-box`, Flexbox, CSS Grid, CSS variables, and mobile-first media queries to build crisp responsive UIs fast.",
      practicePrompts: ["Build a 3-column card grid that collapses automatically to 1 column on mobile."],
      completionChecklist: ["I understand margin vs padding", "I know when to pick Flexbox vs Grid"],
    },
  },

  // STAGE 06 — ADVANCED JAVASCRIPT
  {
    stageSlug: "stage-06-advanced-javascript",
    courseSlug: "advanced-javascript-async",
    courseTitle: "Advanced JavaScript & DOM",
    courseSubtitle: "Scope, closures, hoisting, DOM events, Promises, async/await, Fetch, JSON & modules.",
    courseDescription: "Bridge the gap from syntax basics to building interactive, API-driven browser applications.",
    courseLevel: "Intermediate",
    courseIcon: "Zap",
    moduleSlug: "async-and-dom",
    moduleTitle: "Closures, Async JS & DOM Interaction",
    moduleDescription: "The mechanics tested in nearly every frontend and full-stack interview.",
    slug: "async-javascript-promises-and-dom",
    title: "Closures, Scope, Event Delegation, Promises & Async/Await",
    summary: "Understand lexical scope, closures, hoisting, the DOM, event delegation, the Event Loop, Promises, `async/await`, Fetch API, and error handling.",
    estimatedMinutes: 50,
    difficulty: "Intermediate",
    prerequisites: ["javascript-mastery-fundamentals"],
    skillTags: ["JavaScript", "Async", "Promises", "DOM", "Closures"],
    references: [{ label: "MDN Async JavaScript", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Async_JS", source: "MDN" }],
    content: {
      introduction: "Real web applications spend most of their life *waiting*: waiting for a user click, waiting for a database API response, waiting for timers. Mastering async JavaScript and closures unlocks both React mastery and interview confidence.",
      objectives: ["Trace scope, hoisting, and closures mentally", "Explain how Promises and `async/await` keep UIs responsive", "Call JSON APIs safely with `fetch`, `response.ok`, and `try/catch`", "Handle clicks efficiently with DOM event delegation"],
      whatIsConcept: "JavaScript executes on a **single main thread** while delegating slow tasks (network, timers) asynchronously via **Promises** coordinated by the **Event Loop**.",
      whyImportant: "Forgetting `await`, swallowing fetch errors, or misunderstanding HTTP 404 inside `fetch()` are among the top bugs in junior web apps.",
      whereUsed: "Every React data fetch, Node.js database call, event handler, and browser storage feature.",
      beginnerExplanation: "A **Promise** is like a restaurant buzzer: instead of blocking the entire counter while your pizza bakes, you get a buzzer immediately that eventually **resolves** (pizza ready!) or **rejects** (out of dough). `async/await` lets you write that waiting code cleanly from top to bottom.",
      intermediateExplanation: "Crucial `fetch()` gotcha: **`fetch()` does NOT throw on HTTP 404 or 500!** It only rejects on network failures. Always check `if (!res.ok) throw new Error(...)`. Use `Promise.all([...])` to run independent API calls concurrently instead of waiting one-by-one.",
      advancedExplanation: "Understand **microtasks** (Promises) vs **macrotasks** (`setTimeout`), aborting stale requests with `AbortController` to avoid race conditions, `localStorage` (persists across restarts) vs `sessionStorage` (per-tab) — and never store sensitive auth tokens in `localStorage` due to XSS risk.",
      terminology: [
        { term: "Closure", definition: "Inner function preserving access to variables in its outer scope even after the outer function returns." },
        { term: "Event Delegation", definition: "Attaching one listener on a parent container to handle clicks on many child elements via bubbling." },
        { term: "JSON", definition: "Text format (`{\"name\":\"Aarav\"}`) used to exchange structured data across APIs." },
      ],
      diagramSvgType: "cycle",
      diagramTitle: "Promise Lifecycle & Async Flow",
      diagramCaption: "Always handle both the fulfilled success state and rejected error state cleanly.",
      diagramNodes: [
        { label: "Pending", sublabel: "Request in flight", tone: "cyan" },
        { label: "Fulfilled", sublabel: "res.ok → JSON data", tone: "emerald" },
        { label: "Rejected", sublabel: "catch(err) UI alert", tone: "purple" },
      ],
      realWorldExamples: [
        { title: "Parallel Dashboard Loading", scenario: "Loading profile + progress + notifications at once.", explanation: "`await Promise.all([fetchProfile(), fetchProgress()])` cuts total wait time in half!" },
      ],
      syntaxBlock: `async function fetchJson(url) {\n  const res = await fetch(url);\n  if (!res.ok) throw new Error(\`HTTP \${res.status}\`);\n  return res.json();\n}`,
      syntaxLanguage: "javascript",
      codeExamples: [
        {
          title: "Safe Async Fetch With Try/Catch/Finally",
          language: "javascript",
          code: `async function loadLessons() {\n  let loading = true;\n  try {\n    const res = await fetch("/api/lessons");\n    if (!res.ok) throw new Error("Failed to load lessons");\n    return await res.json();\n  } catch (err) {\n    console.error("Load error:", err.message);\n    return [];\n  } finally {\n    loading = false;\n  }\n}`,
          lineByLine: [
            { line: `if (!res.ok) throw ...`, explanation: "Catches 404/500 responses because `fetch` alone ignores them." },
            { line: `return await res.json();`, explanation: "Parses JSON body inside the `try` block so invalid JSON is also caught." },
            { line: `finally { loading = false; }`, explanation: "Guarantees loading spinner never gets stuck forever." },
          ],
        },
      ],
      practicalDemo: "Try the Debugging challenge *Debug: Price Discount Calculator* in the Coding Lab.",
      commonMistakes: [
        { mistake: "Forgetting `if (!res.ok)` on `fetch()`", why: "Code tries parsing an error HTML page as JSON.", fix: "Always check `res.ok` before calling `res.json()`." },
        { mistake: "Saving secrets/JWTs inside `localStorage`", why: "Any XSS script can read `localStorage`.", fix: "Store session tokens in `HttpOnly`, `SameSite` cookies." },
      ],
      debuggingGuidance: ["When an API call returns `[object Promise]`, you forgot the `await` keyword!"],
      bestPractices: ["Use `Promise.all` for independent requests, `AbortController` for search boxes, and ES modules (`import`/`export`)."],
      interviewQuestions: [
        { question: "Why does `Promise.resolve().then(...)` execute before `setTimeout(..., 0)`?", answer: "Promise callbacks live in the high-priority microtask queue, which the Event Loop completely drains before picking the next macrotask like `setTimeout`.", difficulty: "Intermediate" },
      ],
      lessonSummary: "Async JavaScript keeps browsers fast and responsive. Master closures, event delegation, `Promise.all`, `res.ok` checks, and `HttpOnly` cookie awareness.",
      practicePrompts: ["Explain what `await` pauses and why the browser UI stays clickable while waiting."],
      completionChecklist: ["I remember `fetch` needs `if (!res.ok)`", "I can explain closures and microtasks"],
    },
    quiz: {
      slug: "quiz-async-js",
      title: "Advanced JavaScript Check",
      category: "JavaScript",
      questions: [
        { prompt: "What happens when `fetch('/missing')` receives an HTTP 404?", options: ["It automatically throws", "It resolves with `res.ok === false`", "It crashes the browser", "It retries 5 times"], correctIdx: 1, explanation: "`fetch()` only rejects on network failures, so always check `res.ok`.", topicTag: "JavaScript" },
        { prompt: "Which runs FIRST when both are queued together?", options: ["setTimeout(..., 0)", "Promise.resolve().then(...)", "They run randomly", "setInterval(..., 0)"], correctIdx: 1, explanation: "Microtasks (Promises) flush before macrotasks (timers).", topicTag: "JavaScript" },
      ],
    },
  },

  // STAGE 07 — FRONTEND DEVELOPMENT
  {
    stageSlug: "stage-07-frontend-development",
    courseSlug: "react-typescript-nextjs",
    courseTitle: "React, TypeScript & Next.js",
    courseSubtitle: "Components, JSX, Hooks, Routing, Forms, Performance & Server Components.",
    courseDescription: "The modern production frontend stack powering SaaS apps and high-growth startups.",
    courseLevel: "Intermediate",
    courseIcon: "Atom",
    moduleSlug: "react-core-hooks",
    moduleTitle: "Components, Hooks & Next.js App Router",
    moduleDescription: "Build typed, maintainable, fast interactive interfaces.",
    slug: "react-components-props-and-state",
    title: "React Components, JSX, Props, State, Hooks & Next.js RSC",
    summary: "Understand component composition, `useState`, `useEffect`, `useContext`, custom hooks, TypeScript props, validation, and Next.js Server vs Client Components.",
    estimatedMinutes: 55,
    difficulty: "Intermediate",
    prerequisites: ["async-javascript-promises-and-dom", "css-box-model-flexbox-grid"],
    skillTags: ["React", "TypeScript", "Next.js", "Hooks", "Frontend"],
    references: [
      { label: "React Official Docs", url: "https://react.dev/", source: "React" },
      { label: "Next.js App Router Docs", url: "https://nextjs.org/docs", source: "Next.js" },
    ],
    content: {
      introduction: "React revolutionized frontend engineering with one golden formula: **`UI = f(state)`**. Instead of manually finding DOM elements and mutating text, you describe how the UI *should* look for any given state — and React updates the browser efficiently.",
      objectives: ["Build reusable typed React components with Props and State", "Use `useState`, `useEffect`, `useContext`, and custom hooks correctly", "Distinguish Next.js Server Components vs Client Components"],
      whatIsConcept: "A React **Component** is a JavaScript/TypeScript function returning JSX markup. **Props** pass data downward (read-only); **State** stores interactive values that trigger re-renders when updated.",
      whyImportant: "React + TypeScript + Next.js is the single most requested frontend stack across startups, SaaS teams, and full-stack roles in 2026.",
      whereUsed: "Dashboards, learning platforms (including DEVPATH itself!), e-commerce storefronts, and interactive AI chat apps.",
      beginnerExplanation: "Imagine Lego bricks (**Components**): build a `Button` or `CourseCard` once, snap them together, pass different labels through **Props**, and let **State** remember things like whether a menu is open or which quiz option was clicked.",
      intermediateExplanation: "Extract repeated fetch/state logic into **custom hooks** (`useLessonProgress()`). Give lists stable unique `key={item.id}` props (never array index for reorderable lists). Validate forms cleanly with **Zod** before submitting.",
      advancedExplanation: "In Next.js App Router, components default to **Server Components** — they query PostgreSQL directly, keep API secrets server-only, and ship zero component JS to the browser! Add `'use client'` only on leaf interactive components needing state, hooks, or click handlers. Defend against XSS by never passing untrusted HTML into `dangerouslySetInnerHTML`.",
      terminology: [
        { term: "JSX", definition: "HTML-like syntax inside JavaScript/TypeScript compiled into React element trees." },
        { term: "Re-render", definition: "React calling your component function again after state/props change to compute the new UI." },
        { term: "Server Component", definition: "Next.js component executing exclusively on the server for fast load and data security." },
      ],
      diagramSvgType: "tree",
      diagramTitle: "Next.js Server + Client Boundary",
      diagramCaption: "Fetch securely on the server, push `'use client'` only down to interactive widgets.",
      diagramNodes: [
        { label: "Server Page", sublabel: "DB query + SEO metadata", tone: "purple" },
        { label: "Static Shell", sublabel: "Zero extra client JS", tone: "slate" },
        { label: "'use client' Island", sublabel: "useState / forms / charts", tone: "cyan" },
      ],
      realWorldExamples: [
        { title: "DEVPATH Lesson Player", scenario: "Displays rich lesson content alongside live note saving and quiz state.", explanation: "Server loads lesson records from Prisma; client islands handle level tabs, notes, and quiz scoring." },
      ],
      syntaxBlock: `interface CardProps {\n  title: string;\n  completed?: boolean;\n}\nexport function LessonCard({ title, completed = false }: CardProps) {\n  return <div>{completed ? "✓" : "○"} {title}</div>;\n}`,
      syntaxLanguage: "tsx",
      codeExamples: [
        {
          title: "Custom State Update + Functional Updater",
          language: "tsx",
          code: `"use client";\nimport { useState } from "react";\n\nexport function Counter() {\n  const [count, setCount] = useState(0);\n  return (\n    <button onClick={() => setCount((prev) => prev + 1)}>\n      Clicked {count} times\n    </button>\n  );\n}`,
          lineByLine: [
            { line: `"use client";`, explanation: "Marks interactive component so React hooks and click handlers work." },
            { line: `useState(0)`, explanation: "Creates state value initialized to `0` and its setter." },
            { line: `setCount((prev) => prev + 1)`, explanation: "Functional updater avoids stale closure bugs during rapid clicks." },
          ],
        },
      ],
      practicalDemo: "Notice how changing the Beginner/Intermediate/Advanced level tab inside DEVPATH re-renders only the content block cleanly using React state!",
      commonMistakes: [
        { mistake: "Calling `setState` directly inside the render body", why: "Triggers an infinite re-render crash.", fix: "Update state inside event handlers or controlled effects." },
        { mistake: "Putting `'use client'` at the root layout unnecessarily", why: "Inflates JS bundle size and blocks direct server DB access.", fix: "Keep pages Server Components and isolate small Client Components." },
      ],
      debuggingGuidance: ["Install React Developer Tools extension to inspect props, state, and unexpected re-renders."],
      bestPractices: ["Strictly type props in TypeScript, derive computed values directly instead of duplicating state, always clean up `useEffect` listeners."],
      interviewQuestions: [
        { question: "Why shouldn't you use array index as React `key` in dynamic lists?", answer: "When items are inserted, deleted, or reordered, array indices shift — causing React to mix up component state, input values, and animations.", difficulty: "Intermediate" },
      ],
      lessonSummary: "React simplifies UI with composable components, Props, State, and Hooks. TypeScript catches bugs early, while Next.js Server Components keep apps fast and secure.",
      practicePrompts: ["Build a typed `Badge` component and explain why `prev => prev + 1` beats `count + 1`."],
      completionChecklist: ["I can distinguish Props vs State", "I know when to add `'use client'` in Next.js"],
    },
    quiz: {
      slug: "quiz-react-nextjs",
      title: "React & Next.js Mastery Check",
      category: "React",
      questions: [
        { prompt: "Where should secret database queries run in Next.js App Router?", options: ["Inside `'use client'` buttons", "In Server Components / API routes", "In `localStorage`", "Inside CSS files"], correctIdx: 1, explanation: "Server Components never expose secrets or DB credentials to browser bundles.", topicTag: "React" },
        { prompt: "Which hook synchronizes a component with an external system like a timer or WebSocket?", options: ["useState", "useEffect", "useId", "useContext"], correctIdx: 1, explanation: "`useEffect` runs side effects and lets you return cleanup functions.", topicTag: "React" },
      ],
    },
  },

  // STAGE 08 — BACKEND DEVELOPMENT (3 paths: Node.js, Java Spring Boot, Python FastAPI/Django)
  {
    stageSlug: "stage-08-backend-development",
    courseSlug: "nodejs-express-backend",
    courseTitle: "Node.js & Express Backend Path",
    courseSubtitle: "Build REST APIs, middleware, authentication, validation, and secure Node backends.",
    courseDescription: "Full backend architecture using JavaScript/TypeScript on the server with Express/Next.js APIs.",
    courseLevel: "Intermediate",
    pathGroup: "Node.js",
    courseIcon: "Server",
    moduleSlug: "node-rest-apis",
    moduleTitle: "REST APIs, Middleware & Auth",
    moduleDescription: "Design clean, secure HTTP APIs with proper validation and session/JWT auth.",
    slug: "nodejs-express-rest-apis",
    title: "Node.js & Express: REST APIs, Validation, JWT & Session Security",
    summary: "Learn how backend servers route requests, validate payloads with Zod, hash passwords with `scrypt`/`bcrypt`, enforce authorization, and structure clean layered services.",
    estimatedMinutes: 50,
    difficulty: "Intermediate",
    prerequisites: ["async-javascript-promises-and-dom"],
    skillTags: ["Node.js", "Express", "REST", "API", "Auth", "Backend"],
    references: [{ label: "Node.js Official Docs", url: "https://nodejs.org/docs/latest/api/", source: "Node.js" }],
    content: {
      introduction: "If the frontend is the showroom, the backend is the vault, engine room, and rulebook combined. It verifies who users are, validates every incoming payload, talks safely to PostgreSQL, and prevents attackers from tampering with business logic.",
      objectives: ["Design predictable REST endpoints with proper HTTP methods & status codes", "Implement middleware chains, validation (Zod), and centralized error handling", "Compare HttpOnly session cookies vs JWTs and store salted password hashes"],
      whatIsConcept: "A **REST API** exposes resources as clean URLs (`/api/courses`, `/api/tasks/:id`) manipulated via HTTP verbs (`GET`, `POST`, `PATCH`, `DELETE`) returning structured JSON.",
      whyImportant: "Frontend validation is just UX convenience — **real security happens exclusively on the backend**.",
      whereUsed: "Every SaaS platform, mobile backend, fintech API, and full-stack web application.",
      beginnerExplanation: "Never store plain-text passwords! Hash them one-way with random salt (`scrypt` or `bcrypt`). Think of turning eggs into scrambled eggs: you can verify a password produces the same scrambled result, yet nobody can unscramble it back.",
      intermediateExplanation: "Structure backend routes cleanly: **Route/Controller** (HTTP parsing + status code) → **Validation Schema** (Zod) → **Service** (business logic + permissions) → **Repository/ORM** (Prisma/SQL queries).",
      advancedExplanation: "Compare **stateful DB sessions** (instant revocation, ideal for web apps using `HttpOnly` cookies) vs **stateless JWTs** (compact signed claims for distributed microservices; keep TTL short and use refresh-token rotation). Apply rate limiting, CORS whitelists, parameterized queries, and helmet headers.",
      terminology: [
        { term: "Middleware", definition: "Function running between request arrival and final route handler (logging, auth, validation)." },
        { term: "Password Hashing", definition: "One-way cryptographic transform with per-user random salt (`scrypt`/`bcrypt`/`argon2`)." },
        { term: "RBAC", definition: "Role-Based Access Control restricting actions based on role (`STUDENT` vs `ADMIN`)." },
      ],
      diagramSvgType: "flow",
      diagramTitle: "Backend Request Pipeline",
      diagramCaption: "Validate and authorize before any business logic or database query executes.",
      diagramNodes: [
        { label: "HTTP Request", sublabel: "JSON + Cookie", tone: "slate" },
        { label: "Auth Middleware", sublabel: "Verify session/role", tone: "purple" },
        { label: "Zod Validator", sublabel: "Reject bad input (400)", tone: "cyan" },
        { label: "Service + DB", sublabel: "Parameterized SQL", tone: "emerald" },
      ],
      realWorldExamples: [
        { title: "DEVPATH's Own Auth Layer", scenario: "Users register, log in, stay signed in across refreshes, and access Admin CMS only with `ADMIN` role.", explanation: "DEVPATH literally uses `scryptSync` + `timingSafeEqual` + DB-backed `Session` tokens inside `HttpOnly` cookies!" },
      ],
      syntaxBlock: `app.post("/api/tasks", requireAuth, async (req, res) => {\n  const data = taskSchema.parse(req.body);\n  const task = await taskService.create(req.user.id, data);\n  res.status(201).json(task);\n});`,
      syntaxLanguage: "javascript",
      codeExamples: [
        {
          title: "Safe Zod Validation + Error Response",
          language: "typescript",
          code: `import { z } from "zod";\nconst signupSchema = z.object({\n  email: z.string().email(),\n  password: z.string().min(8),\n});\nconst parsed = signupSchema.safeParse(body);\nif (!parsed.success) {\n  return Response.json({ error: "Invalid input" }, { status: 400 });\n}`,
          lineByLine: [
            { line: `z.object({...})`, explanation: "Declares exact allowed types and minimum constraints." },
            { line: `safeParse(body)`, explanation: "Never throws uncaught exceptions — returns clean `{ success, error }`." },
            { line: `{ status: 400 }`, explanation: "Returns standard HTTP Bad Request status." },
          ],
        },
      ],
      practicalDemo: "Inspect `src/lib/auth.ts` in DEVPATH's own codebase to see a real production-grade Node `scrypt` + session implementation!",
      commonMistakes: [
        { mistake: "Trusting `userId` sent in the request body instead of reading it from the verified session", why: "Any attacker can swap the ID and edit someone else's data (IDOR vulnerability).", fix: "Always derive `userId` from the authenticated server session." },
        { mistake: "Returning `passwordHash` in user JSON responses", why: "Exposes sensitive hashes to the client.", fix: "Always use explicit Prisma `select` projections." },
      ],
      debuggingGuidance: ["Test endpoints independently with Postman / Thunder Client / `curl` before blaming frontend code."],
      bestPractices: ["Validate all inputs server-side, hash passwords with random salt, use explicit status codes (201, 400, 401, 403, 404, 409)."],
      interviewQuestions: [
        { question: "What is the difference between Authentication and Authorization?", answer: "Authentication verifies *who* you are (login → 401 on failure). Authorization verifies *what* you are allowed to access (role/ownership → 403 on failure).", difficulty: "Beginner" },
      ],
      lessonSummary: "Great backends validate everything, keep routes thin, protect sessions and passwords cryptographically, enforce authorization on every mutation, and return clear HTTP status codes.",
      practicePrompts: ["Design 4 REST endpoints (`GET`, `POST`, `PATCH`, `DELETE`) for a Notes API."],
      completionChecklist: ["I can explain AuthN vs AuthZ", "I understand why server-side validation is mandatory"],
    },
  },
  {
    stageSlug: "stage-08-backend-development",
    courseSlug: "java-spring-boot-backend",
    courseTitle: "Java & Spring Boot Backend Path",
    courseSubtitle: "Enterprise APIs with Spring Boot, JPA/Hibernate, Security, and PostgreSQL.",
    courseDescription: "The go-to backend track for banking, fintech, enterprise software, and Global Capability Centers.",
    courseLevel: "Intermediate",
    pathGroup: "Java",
    courseIcon: "Coffee",
    moduleSlug: "spring-boot-core",
    moduleTitle: "Spring Boot Layered Architecture",
    moduleDescription: "Controllers, Services, Repositories, JPA entities, validation, and testing.",
    slug: "java-spring-boot-rest-apis",
    title: "Spring Boot: Controllers, Services, JPA/Hibernate & Auth",
    summary: "Learn how Spring Boot eliminates XML boilerplate using Dependency Injection, `@RestController`, Spring Data JPA, Hibernate ORM, and layered architecture.",
    estimatedMinutes: 45,
    difficulty: "Intermediate",
    prerequisites: ["java-complete-course"],
    skillTags: ["Java", "Spring Boot", "JPA", "REST", "Backend"],
    references: [{ label: "Spring Boot Docs", url: "https://spring.io/projects/spring-boot", source: "Spring" }],
    content: {
      introduction: "Spring Boot turns enterprise Java development into productive, convention-driven engineering with embedded servers, auto-configuration, Dependency Injection, and battle-tested security & JPA modules.",
      objectives: ["Design clean Controller → Service → Repository layers", "Map relational tables using `@Entity` and `JpaRepository`", "Handle validation with `@Valid` and global `@RestControllerAdvice` errors"],
      whatIsConcept: "Spring's **IoC Container** manages object lifecycles and injects dependencies automatically through constructors (`private final TaskRepository repo;`), making code modular and unit-testable.",
      whyImportant: "Spring Boot dominates enterprise Java hiring across India and globally.",
      whereUsed: "Payment rails, ERP systems, banking APIs, insurance platforms, and high-throughput microservices.",
      beginnerExplanation: "Controller answers the phone (HTTP). Service checks the rules (business logic). Repository talks to the filing cabinet (PostgreSQL via JPA).",
      intermediateExplanation: "Always prefer **DTO records** over returning raw `@Entity` classes directly so you never leak password fields or trigger accidental lazy-loading serialization loops.",
      advancedExplanation: "Watch out for Hibernate's **N+1 query problem** on lazy collections — use `JOIN FETCH` or `@EntityGraph` and profile generated SQL during integration tests.",
      terminology: [
        { term: "Dependency Injection", definition: "Providing required collaborator objects from outside (constructor) instead of calling `new` internally." },
        { term: "JPA / Hibernate", definition: "Standard Java ORM mapping entity classes to SQL tables and transactions." },
      ],
      diagramSvgType: "layers",
      diagramTitle: "Spring Boot Layered Architecture",
      diagramCaption: "Clean separation isolates HTTP, business rules, and persistence.",
      diagramNodes: [
        { label: "@RestController", sublabel: "DTO + @Valid + HTTP", tone: "blue" },
        { label: "@Service", sublabel: "@Transactional rules", tone: "purple" },
        { label: "JpaRepository", sublabel: "Hibernate + PostgreSQL", tone: "emerald" },
      ],
      realWorldExamples: [
        { title: "Bank Transfer Transaction", scenario: "Debiting Account A and crediting Account B atomically.", explanation: "`@Transactional` rolls back BOTH updates if either fails midway." },
      ],
      syntaxBlock: `@RestController\n@RequestMapping("/api/courses")\npublic class CourseController {\n  private final CourseService service;\n  public CourseController(CourseService service) { this.service = service; }\n  @GetMapping public List<CourseDto> list() { return service.findPublished(); }\n}`,
      syntaxLanguage: "java",
      codeExamples: [
        {
          title: "Spring Data Repository Query",
          language: "java",
          code: `public interface UserRepository extends JpaRepository<User, Long> {\n  Optional<User> findByEmail(String email);\n}`,
          lineByLine: [
            { line: `extends JpaRepository<User, Long>`, explanation: "Inherits CRUD, sorting, and pagination methods automatically." },
            { line: `findByEmail(String email)`, explanation: "Spring derives the parameterized SQL `WHERE email = ?` query automatically." },
          ],
        },
      ],
      practicalDemo: "Map out Controller, Service, Repository, and DTO classes for a Student Enrollment API.",
      commonMistakes: [
        { mistake: "Using `@Autowired` field injection instead of constructor injection", why: "Hides dependencies and complicates unit testing.", fix: "Use `private final` fields with constructor injection." },
      ],
      debuggingGuidance: ["Enable `spring.jpa.show-sql=true` in local dev only to inspect real SQL generated by Hibernate."],
      bestPractices: ["Return DTOs, use `@RestControllerAdvice` for consistent error JSON, and annotate write flows with `@Transactional`."],
      interviewQuestions: [
        { question: "What is the N+1 query problem in JPA/Hibernate?", answer: "Fetching 1 parent query returning N rows, then accidentally firing N extra SQL queries to load each row's related child collection lazily.", difficulty: "Intermediate" },
      ],
      lessonSummary: "Spring Boot shines through clean layered DI architecture, safe JPA repositories, `@Transactional` consistency, and strong ecosystem standards.",
      practicePrompts: ["Draw the flow of a `POST /api/orders` call through Controller → Service → Repository."],
      completionChecklist: ["I understand Controller vs Service vs Repository", "I know why DTOs protect API contracts"],
    },
  },
  {
    stageSlug: "stage-08-backend-development",
    courseSlug: "python-fastapi-django-backend",
    courseTitle: "Python Backend (FastAPI & Django)",
    courseSubtitle: "Build high-speed async APIs with FastAPI and full-featured apps with Django.",
    courseDescription: "Virtual environments, Pydantic validation, ORM integration, authentication, testing, and deployment.",
    courseLevel: "Intermediate",
    pathGroup: "Python",
    courseIcon: "Terminal",
    moduleSlug: "python-web-apis",
    moduleTitle: "FastAPI & Django API Design",
    moduleDescription: "Choose the right Python web framework and ship production endpoints.",
    slug: "python-fastapi-django-apis",
    title: "Python Backend: FastAPI, Pydantic, Django & Auth",
    summary: "Compare FastAPI (modern async APIs & AI backends) vs Django (batteries-included platforms) and build validated endpoints connected to PostgreSQL.",
    estimatedMinutes: 40,
    difficulty: "Intermediate",
    prerequisites: ["python-complete-course"],
    skillTags: ["Python", "FastAPI", "Django", "REST", "Backend"],
    references: [
      { label: "FastAPI Docs", url: "https://fastapi.tiangolo.com/", source: "FastAPI" },
      { label: "Django Docs", url: "https://docs.djangoproject.com/", source: "Django" },
    ],
    content: {
      introduction: "Python gives backend engineers two beloved choices: **FastAPI** (lightweight, async-native, auto OpenAPI docs, ideal for AI & microservices) and **Django** (admin panel, ORM, migrations, auth built right in).",
      objectives: ["Choose FastAPI vs Django appropriately", "Validate JSON schemas automatically with Pydantic", "Structure tests cleanly with `pytest`"],
      whatIsConcept: "FastAPI leverages standard Python type hints and **Pydantic** to parse, validate, serialize, and document HTTP APIs automatically at `/docs`.",
      whyImportant: "Modern AI backends and data-heavy APIs overwhelmingly pair React/Next.js frontends with Python FastAPI services.",
      whereUsed: "AI orchestration services, SaaS dashboards, analytics APIs, and internal automation platforms.",
      beginnerExplanation: "Choose **Django** when you want a full ready-made kitchen (auth, admin, ORM included). Choose **FastAPI** when you want a sleek, fast API engine for React or AI models.",
      intermediateExplanation: "Use `Depends()` for reusable auth/DB session injection, store secrets via `pydantic-settings`, and never block `async def` endpoints with heavy synchronous CPU loops.",
      advancedExplanation: "Deploy with Gunicorn/Uvicorn workers behind a reverse proxy, run schema migrations with Alembic (FastAPI) or Django migrations, and instrument OpenTelemetry tracing.",
      terminology: [
        { term: "Pydantic", definition: "Python data-validation library turning type hints into strict runtime parsers." },
        { term: "OpenAPI / Swagger", definition: "Interactive API documentation automatically served by FastAPI at `/docs`." },
      ],
      diagramSvgType: "flow",
      diagramTitle: "FastAPI Validation Flow",
      diagramCaption: "Invalid JSON never reaches your handler logic.",
      diagramNodes: [
        { label: "HTTP JSON", sublabel: "Client payload", tone: "slate" },
        { label: "Pydantic Model", sublabel: "Auto-validates types", tone: "cyan" },
        { label: "Async Handler", sublabel: "SQLAlchemy / LLM call", tone: "emerald" },
      ],
      realWorldExamples: [
        { title: "AI RAG Microservice", scenario: "React frontend calls a Python FastAPI endpoint to search embeddings and stream LLM replies.", explanation: "Combines Python's AI libraries with FastAPI's async speed and Pydantic output schemas." },
      ],
      syntaxBlock: `from fastapi import FastAPI\nfrom pydantic import BaseModel\n\napp = FastAPI()\nclass NoteIn(BaseModel):\n    title: str\n\n@app.post("/notes")\nasync def create_note(note: NoteIn):\n    return {"saved": note.title}`,
      syntaxLanguage: "python",
      codeExamples: [
        {
          title: "Protected Route With Depends()",
          language: "python",
          code: `@app.get("/me")\nasync def read_profile(user = Depends(get_current_user)):\n    return {"email": user.email, "role": user.role}`,
          lineByLine: [
            { line: `Depends(get_current_user)`, explanation: "Runs auth guard automatically before entering the route handler." },
            { line: `return {"email": user.email, ...}`, explanation: "Returns safe projected fields only — never password hashes." },
          ],
        },
      ],
      practicalDemo: "Compare FastAPI's `NoteIn(BaseModel)` with Zod validation in the Node.js lesson — notice the identical safety principle!",
      commonMistakes: [
        { mistake: "Running blocking `time.sleep()` or sync DB calls inside `async def`", why: "Freezes the event loop for every other user.", fix: "Use async drivers (`httpx`, `asyncpg`) or plain `def` endpoints for sync I/O." },
      ],
      debuggingGuidance: ["Inspect FastAPI's automatic `/docs` interactive Swagger UI to verify exact request schemas and 422 validation errors."],
      bestPractices: ["Pin dependencies cleanly, manage settings via `.env` + `pydantic-settings`, and write `pytest` API tests."],
      interviewQuestions: [
        { question: "When would you pick Django over FastAPI?", answer: "Pick Django for full-featured content/admin-heavy monoliths that benefit from its built-in ORM, migrations, auth, and admin interface. Pick FastAPI for fast, typed REST/async APIs and AI microservices.", difficulty: "Beginner" },
      ],
      lessonSummary: "FastAPI and Django cover every Python backend need cleanly — pair Pydantic validation, isolated environments, and async-safe I/O with PostgreSQL.",
      practicePrompts: ["Define a Pydantic model for registering a user with email and minimum 8-char password."],
      completionChecklist: ["I know when to choose FastAPI vs Django", "I understand why async routes shouldn't block"],
    },
  },

  // STAGE 09 — DATABASE MANAGEMENT
  {
    stageSlug: "stage-09-database-management",
    courseSlug: "sql-postgresql-mongodb",
    courseTitle: "SQL, PostgreSQL & Database Design",
    courseSubtitle: "Relational modeling, CRUD, JOINs, indexes, ACID transactions, normalization & MongoDB.",
    courseDescription: "Master data integrity and fast queries — the backbone of every real-world software product.",
    courseLevel: "Intermediate",
    courseIcon: "Database",
    moduleSlug: "sql-and-postgres",
    moduleTitle: "Relational Modeling & Query Mastery",
    moduleDescription: "Design normalized tables, write JOINs/GROUP BY, add indexes, and prevent race conditions.",
    slug: "sql-fundamentals-and-postgresql",
    title: "SQL, PostgreSQL, JOINs, Indexes, Normalization & MongoDB",
    summary: "Master tables, primary/foreign keys, CRUD, `JOIN`, `GROUP BY`, subqueries, B-tree indexes, ACID transactions, normalization, and SQL vs NoSQL (MongoDB) trade-offs.",
    estimatedMinutes: 55,
    difficulty: "Intermediate",
    prerequisites: ["nodejs-express-rest-apis"],
    skillTags: ["SQL", "PostgreSQL", "Database", "JOIN", "Indexes", "MongoDB"],
    references: [{ label: "PostgreSQL Official Docs", url: "https://www.postgresql.org/docs/", source: "PostgreSQL" }],
    content: {
      introduction: "Applications come and go — **data survives**. A sloppy database schema creates duplicate bugs, slow pages, and lost transactions that haunt a company for years. PostgreSQL is the industry gold standard for production reliability.",
      objectives: ["Design normalized tables with Primary & Foreign Keys", "Write `SELECT`, `INSERT`, `UPDATE`, `DELETE`, `JOIN`, `GROUP BY`, and subqueries", "Explain indexes, ACID transactions, and when SQL beats MongoDB (or vice versa)"],
      whatIsConcept: "Relational databases (PostgreSQL, MySQL) store structured rows in related **tables** joined via keys, enforcing integrity strictly. Document databases (MongoDB) store flexible JSON-like documents without mandatory joins.",
      whyImportant: "Every backend, full-stack, Java, Python, and SWE interview tests SQL JOINs, indexing, and data modeling.",
      whereUsed: "User accounts, e-commerce orders, banking ledgers, learning platforms, analytics dashboards.",
      beginnerExplanation: "Think of a **Table** like a clean Excel sheet with strict column types. A **Primary Key (`id`)** gives every row a unique passport number. A **Foreign Key (`orders.user_id`)** points to the customer who placed that order so data never duplicates endlessly.",
      intermediateExplanation: "**Normalization (1NF–3NF)** splits repeated info into separate tables so updating a user's email happens in *one* place. Always use **parameterized queries** (or ORMs like Prisma) so untrusted input can never cause **SQL Injection**.",
      advancedExplanation: "**ACID transactions** (Atomicity, Consistency, Isolation, Durability) ensure multi-step writes succeed completely or roll back completely. Use `EXPLAIN ANALYZE` in PostgreSQL to spot expensive `Seq Scan` bottlenecks and add targeted single or composite **B-tree indexes**.",
      terminology: [
        { term: "Primary Key", definition: "Unique non-null identifier for each row in a table." },
        { term: "Foreign Key", definition: "Column enforcing a valid reference to a row in another table." },
        { term: "ACID Transaction", definition: "All-or-nothing execution guarantee protecting data consistency." },
      ],
      diagramSvgType: "flow",
      diagramTitle: "Relational Schema Example",
      diagramCaption: "Foreign keys link Users → Orders cleanly without duplicating user profiles.",
      diagramNodes: [
        { label: "users", sublabel: "PK: id, email (UNIQUE)", tone: "blue" },
        { label: "orders", sublabel: "PK: id, FK: user_id", tone: "purple" },
        { label: "Index", sublabel: "orders(user_id, created_at)", tone: "emerald" },
      ],
      realWorldExamples: [
        { title: "DEVPATH Progress Tables", scenario: "Tracking completed lessons per student safely.", explanation: "A composite unique constraint `@@unique([userId, lessonId])` prevents duplicate completion rows even on double-clicks." },
      ],
      syntaxBlock: `SELECT u.name, COUNT(o.id) AS orders_count\nFROM users u\nLEFT JOIN orders o ON o.user_id = u.id\nGROUP BY u.id, u.name\nORDER BY orders_count DESC;`,
      syntaxLanguage: "sql",
      codeExamples: [
        {
          title: "Safe Parameterized Query vs SQL Injection",
          language: "sql",
          code: `-- UNSAFE (never concatenate user input!):\n-- "SELECT * FROM users WHERE email = '" + input + "'"\n\n-- SAFE (parameterized placeholder):\nSELECT id, name, role\nFROM users\nWHERE email = $1;`,
          lineByLine: [
            { line: `WHERE email = $1`, explanation: "Database treats `$1` strictly as data text, never as executable SQL commands." },
          ],
        },
      ],
      practicalDemo: "Jump to the Coding Lab and write the *SQL Practice: Active Users Order Totals* query.",
      commonMistakes: [
        { mistake: "Forgetting `WHERE` on an `UPDATE` or `DELETE` query", why: "Modifies or wipes every row in the entire table!", fix: "Preview affected rows with `SELECT` first and wrap risky operations in a transaction." },
        { mistake: "Selecting unindexed foreign keys on huge tables", why: "Causes full table scans making APIs painfully slow.", fix: "Index foreign keys and frequent filter/sort columns." },
      ],
      debuggingGuidance: ["Run `EXPLAIN ANALYZE` in PostgreSQL to inspect exact row counts, join strategies, and execution milliseconds."],
      bestPractices: ["Store money in integer cents/paise, store timestamps in UTC, index foreign keys, and back up production databases automatically."],
      interviewQuestions: [
        { question: "When would you choose PostgreSQL over MongoDB?", answer: "Choose PostgreSQL when data has clear relationships, requires joins, strict schemas, or multi-row ACID transactions (nearly all standard SaaS/fintech apps). MongoDB fits unstructured, rapidly shifting document catalogs without complex joins.", difficulty: "Intermediate" },
      ],
      lessonSummary: "Model normalized relational tables with Primary/Foreign Keys, query accurately with JOINs and GROUP BY, prevent SQL injection via parameterization, and scale reads with targeted indexes.",
      practicePrompts: ["Explain why `GROUP BY u.id, u.name` is safer than `GROUP BY u.name`."],
      completionChecklist: ["I can write `INNER JOIN` vs `LEFT JOIN`", "I know what ACID and indexes do"],
    },
    quiz: {
      slug: "quiz-sql-postgres",
      title: "SQL & PostgreSQL Mastery Check",
      category: "Databases",
      questions: [
        { prompt: "Which JOIN keeps ALL rows from the left table even when no matching right row exists?", options: ["INNER JOIN", "LEFT JOIN", "CROSS JOIN", "SELF JOIN"], correctIdx: 1, explanation: "Unmatched right columns return as NULL.", topicTag: "SQL" },
        { prompt: "What prevents SQL Injection vulnerabilities?", options: ["String concatenation", "Parameterized queries / ORM placeholders", "Minifying frontend CSS", "Using HTTP GET"], correctIdx: 1, explanation: "Placeholders strictly separate code from user-supplied data.", topicTag: "Databases" },
      ],
    },
  },
];
