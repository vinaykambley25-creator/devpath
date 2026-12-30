import type { ExpandedLesson } from "./types";

const STAGE_06_META = {
  stageSlug: "stage-06-advanced-javascript",
  courseSlug: "advanced-javascript-async",
  courseTitle: "Advanced JavaScript & DOM",
  courseSubtitle:
    "Scope, closures, hoisting, DOM events, Promises, async/await, Fetch, JSON & modules.",
  courseDescription:
    "Bridge the gap from syntax basics to building interactive, API-driven browser applications.",
  courseLevel: "Intermediate",
  courseIcon: "Zap",
  moduleSlug: "async-and-dom",
  moduleTitle: "Closures, Async JS & DOM Interaction",
  moduleDescription:
    "The mechanics tested in nearly every frontend and full-stack interview.",
};

const STAGE_07_META = {
  stageSlug: "stage-07-frontend-development",
  courseSlug: "react-typescript-nextjs",
  courseTitle: "React, TypeScript & Next.js",
  courseSubtitle:
    "Components, JSX, Hooks, Routing, Forms, Performance & Server Components.",
  courseDescription:
    "The modern production frontend stack powering SaaS apps and high-growth startups.",
  courseLevel: "Intermediate",
  courseIcon: "Atom",
  moduleSlug: "react-core-hooks",
  moduleTitle: "Components, Hooks & Next.js App Router",
  moduleDescription: "Build typed, maintainable, fast interactive interfaces.",
};

export const LESSONS_BATCH_2: ExpandedLesson[] = [
  // =========================================================================
  // STAGE 06 — ADVANCED JAVASCRIPT & DOM
  // =========================================================================
  {
    ...STAGE_06_META,
    slug: "js-scope-hoisting-and-closures",
    title: "Scope, Hoisting and Closures",
    summary:
      "Master lexical scope, the scope chain, var/let/const hoisting, the Temporal Dead Zone, and how closures preserve state across function calls.",
    estimatedMinutes: 45,
    difficulty: "Intermediate",
    prerequisites: ["javascript-mastery-fundamentals"],
    skillTags: ["JavaScript", "Scope", "Hoisting", "Closures", "Interviews"],
    references: [
      {
        label: "MDN — Closures",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures",
        source: "MDN",
      },
      {
        label: "MDN — Hoisting Glossary",
        url: "https://developer.mozilla.org/en-US/docs/Glossary/Hoisting",
        source: "MDN",
      },
    ],
    officialReferences: [
      {
        label: "MDN — Closures",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures",
        source: "MDN",
        verification: "link only",
      },
      {
        label: "MDN — Hoisting Glossary",
        url: "https://developer.mozilla.org/en-US/docs/Glossary/Hoisting",
        source: "MDN",
        verification: "link only",
      },
    ],
    content: {
      introduction:
        "Every time JavaScript executes a function, it decides which variables that function can see and how long those variables stay alive. Understanding **scope**, **hoisting**, and **closures** eliminates an entire class of 'why is this `undefined`?' and stale-variable bugs — and underpins React hooks, event handlers, and module privacy.",
      objectives: [
        "Distinguish global, function, and block scope across `var`, `let`, and `const`",
        "Predict hoisting behavior and explain the Temporal Dead Zone (TDZ)",
        "Write closures that encapsulate private state without leaking globals",
        "Diagnose classic closure traps inside loops and async callbacks",
      ],
      whatIsConcept:
        "**Scope** defines where a variable is accessible. **Hoisting** describes how declarations are registered during the creation phase before code executes line by line. A **closure** is a function bundled together with references to its surrounding **lexical environment**, allowing it to remember outer variables even after the outer function has returned.",
      whyImportant:
        "Closures are not academic trivia: React's `useState` handlers, debounced search inputs, factory functions, and middleware factories all rely on them. Meanwhile, misunderstanding hoisting or `var` loop scope is one of the most frequent causes of subtle bugs and interview stumbles.",
      whereUsed:
        "Frontend event listeners, React component closures, debounce/throttle utilities, private counters, memoization caches, and Express/Node middleware factories.",
      beginnerExplanation:
        "Think of **scope** like rooms with one-way glass: a person inside a nested room (an inner function) can look outward into the hallway and grab a notebook (an outer variable), but someone in the hallway cannot peer inside the small room. **Hoisting** is like the engine scanning a script to list all variable names on a whiteboard before running line 1. A **closure** is like that inner person leaving the room while carrying a backpack containing live links to the outer room's variables.",
      intermediateExplanation:
        "JavaScript uses **lexical (static) scope**: a function's outer scope is determined by where it is *written*, not where it is *called*. `let` and `const` are block-scoped (`{ ... }`) and placed in the **Temporal Dead Zone (TDZ)** from the start of their block until their declaration line runs, throwing a `ReferenceError` if read early. `var` is function-scoped and initialized to `undefined` during creation. Function declarations (`function greet() {}`) are hoisted with their full body, whereas function expressions (`const greet = () => {}`) obey their variable's hoisting rules.",
      advancedExplanation:
        "Under the hood, each execution context maintains a **LexicalEnvironment** with an Environment Record and an `[[OuterEnv]]` reference. Closures capture **live bindings**, not snapshots — so mutations to an outer variable are visible inside the closure, and multiple sibling closures share the same outer record. Because surviving closures keep referenced outer records reachable from GC roots, capturing large DOM nodes or buffers inside long-lived listeners can cause unintended memory retention unless cleaned up.",
      terminology: [
        {
          term: "Lexical Scope",
          definition:
            "Visibility rule determined by physical nesting of functions and blocks in source code.",
        },
        {
          term: "Temporal Dead Zone (TDZ)",
          definition:
            "The phase between entering a block and executing a `let`/`const` declaration, during which accessing it throws `ReferenceError`.",
        },
        {
          term: "Closure",
          definition:
            "A function plus its remembered reference to the surrounding lexical environment created when it was defined.",
        },
        {
          term: "Execution Context",
          definition:
            "The internal record JavaScript creates to evaluate global code or a function invocation.",
        },
      ],
      diagramSvgType: "layers",
      diagramTitle: "Lexical Scope Chain & Closure Access",
      diagramCaption:
        "Identifier lookup walks outward from the innermost block to the enclosing function and global scope, never inward.",
      diagramNodes: [
        { label: "Global Scope", sublabel: "Top-level bindings", tone: "slate" },
        { label: "Outer Function", sublabel: "Captured state (count)", tone: "blue" },
        { label: "Inner Closure", sublabel: "Reads/updates count", tone: "cyan" },
        { label: "Live Reference", sublabel: "Persists after return", tone: "emerald" },
      ],
      realWorldExamples: [
        {
          title: "Debounced Search Input",
          scenario:
            "Typing 'javascript' fires 10 `input` events, yet you only want to call the search API 300ms after the user stops typing.",
          explanation:
            "A `debounce(fn, delay)` helper stores `let timerId;` inside an outer scope. Every returned event handler closes over that same `timerId`, canceling the previous timer with `clearTimeout(timerId)` before scheduling a new one.",
        },
        {
          title: "Private Rate-Limiter Counter",
          scenario:
            "A widget limits retries to 3 attempts without allowing external scripts to run `window.attempts = 0`.",
          explanation:
            "Returning `{ attempt, remaining }` methods from a factory keeps `let count = 0` trapped inside the closure — callers can interact only through the exposed functions.",
        },
      ],
      syntaxBlock: `// Closure factory preserving private state\nfunction createCounter(start = 0) {\n  let value = start;\n  return {\n    increment: () => ++value,\n    get: () => value,\n  };\n}`,
      syntaxLanguage: "javascript",
      codeExamples: [
        {
          title: "Comparing var vs let in Loops + Closure Counter",
          language: "javascript",
          code: `function createTimers() {\n  for (var i = 0; i < 3; i++) {\n    setTimeout(() => console.log("var:", i), 0);\n  }\n  for (let j = 0; j < 3; j++) {\n    setTimeout(() => console.log("let:", j), 0);\n  }\n}\n\nfunction makeMultiplier(factor) {\n  return (number) => number * factor;\n}\n\nconst double = makeMultiplier(2);\nconsole.log(double(7)); // 14\ncreateTimers();`,
          lineByLine: [
            {
              line: "for (var i = 0; i < 3; i++)",
              explanation:
                "Creates ONE function-scoped `i` shared by all three timeout callbacks, so each logs `var: 3` after the loop ends.",
            },
            {
              line: "for (let j = 0; j < 3; j++)",
              explanation:
                "Creates a fresh block-scoped `j` binding per iteration, so callbacks log `let: 0`, `let: 1`, `let: 2`.",
            },
            {
              line: "return (number) => number * factor;",
              explanation:
                "Returns a closure that remembers `factor` even after `makeMultiplier` finishes executing.",
            },
            {
              line: "const double = makeMultiplier(2);",
              explanation:
                "Creates a specialized function with `factor` locked to `2` in its captured lexical environment.",
            },
          ],
        },
      ],
      practicalDemo:
        "Paste `createTimers()` into your browser DevTools Console. Add a breakpoint inside the `setTimeout` callback and open the **Scope** panel — you will literally see `Closure (createTimers)` holding the live variable binding.",
      commonMistakes: [
        {
          mistake: "Using `var` in loops that schedule async callbacks",
          why: "All callbacks close over the single shared `var` binding and read its final post-loop value.",
          fix: "Use `let` so each iteration gets its own independent block-scoped binding.",
        },
        {
          mistake: "Expecting a closure to freeze a primitive's value at creation time",
          why: "Closures hold live references to variables, not copies — later updates mutate what the closure sees.",
          fix: "Capture the current value into a new `const` binding inside the block/function if you intentionally need a snapshot.",
        },
      ],
      debuggingGuidance: [
        "Set a breakpoint inside an inner callback and inspect the **Closure** section of DevTools Scope panel to confirm which outer variables are captured and their live values.",
        "When seeing `ReferenceError: Cannot access 'x' before initialization`, check for a `let`/`const` declaration shadowing an outer variable of the same name inside that block (TDZ).",
      ],
      bestPractices: [
        "Default to `const`, use `let` only when reassignment is required, and avoid `var` in modern JavaScript.",
        "Keep closures small and avoid capturing giant arrays or detached DOM references inside long-lived listeners.",
      ],
      interviewQuestions: [
        {
          question: "What is the Temporal Dead Zone (TDZ)?",
          answer:
            "`let` and `const` declarations are hoisted to the top of their block but remain uninitialized until execution reaches the declaration line. Accessing them during that window throws a `ReferenceError` instead of silently returning `undefined` like `var`.",
          difficulty: "Intermediate",
        },
        {
          question: "Explain a real-world use case for closures.",
          answer:
            "Closures enable private state encapsulation (module/factory patterns), function factories (like curried validators or multipliers), and stateful utilities such as `debounce`, `throttle`, and memoization caches that persist state across calls without polluting global scope.",
          difficulty: "Intermediate",
        },
      ],
      lessonSummary:
        "Lexical scope determines variable visibility from where code is written, hoisting registers declarations before execution (with `let`/`const` guarded by the TDZ), and closures keep outer bindings alive for inner functions to use safely.",
      practicePrompts: [
        "Write a `once(fn)` utility using a closure that invokes `fn` only on the first call and returns the cached result afterward.",
        "Predict the exact output of a nested function that shadows an outer `let` variable and logs it before the inner `let` line.",
      ],
      completionChecklist: [
        "I can explain the difference between `var`, `let`, and `const` scoping and hoisting",
        "I can trace why `for (var i...)` with `setTimeout` logs the final value",
        "I can build a small factory function that hides state inside a closure",
      ],
    },
    quiz: {
      slug: "quiz-js-scope-hoisting-closures",
      title: "Scope, Hoisting & Closures Quiz",
      category: "JavaScript",
      questions: [
        {
          prompt: "What happens if you read a `let` variable before its declaration line in the same block?",
          options: [
            "It returns `undefined`",
            "It returns `null`",
            "It throws a `ReferenceError` (TDZ)",
            "It automatically converts to `var`",
          ],
          correctIdx: 2,
          explanation:
            "`let` and `const` sit in the Temporal Dead Zone until their declaration executes, throwing a `ReferenceError` on early access.",
          topicTag: "Hoisting",
        },
        {
          prompt: "What does a closure actually capture from its outer scope?",
          options: [
            "A frozen JSON copy of primitive values",
            "Live references to the outer lexical environment bindings",
            "Only global `window` variables",
            "Only function parameters, never `let` variables",
          ],
          correctIdx: 1,
          explanation:
            "Closures maintain live references to the outer variable bindings, so mutations remain visible across invocations.",
          topicTag: "Closures",
        },
        {
          prompt: "Why does `for (let i = 0; i < 3; i++) { setTimeout(() => console.log(i), 0); }` print `0, 1, 2`?",
          options: [
            "`setTimeout` copies the loop body synchronously",
            "`let` creates a fresh binding for each loop iteration",
            "`console.log` ignores the outer loop",
            "Arrow functions disable closures",
          ],
          correctIdx: 1,
          explanation:
            "Each iteration of a `for (let ...)` loop allocates a distinct lexical binding for `i`, giving every callback its own value.",
          topicTag: "Scope",
        },
      ],
    },
    assignment: {
      title: "Build a Stateful Debounce & Retry Helper",
      prompt:
        "Write a pure JavaScript module containing two closure-based utilities: (1) `createRateLimiter(maxCalls)` returning `{ run(fn), getRemaining(), reset() }` with private call count, and (2) `debounce(fn, delayMs)` that delays execution until calls pause. Test both with `console.assert` and a short driver script.",
      deliverables: [
        "`closures-lab.js` implementing `createRateLimiter` and `debounce`",
        "Test cases proving private state cannot be mutated externally",
      ],
      rubric: [
        "No global mutable variables used for counters or timer IDs",
        "Rate limiter cleanly blocks calls beyond `maxCalls` and supports `reset()`",
        "Debounce cancels earlier pending timers properly",
      ],
      estimatedMinutes: 30,
    },
  },

  {
    ...STAGE_06_META,
    slug: "js-dom-manipulation-and-events",
    title: "DOM Manipulation and Event Delegation",
    summary:
      "Query, create, and update DOM nodes safely, understand event capturing and bubbling, and handle dynamic lists cleanly with event delegation.",
    estimatedMinutes: 45,
    difficulty: "Intermediate",
    prerequisites: ["js-scope-hoisting-and-closures", "html-semantic-structure"],
    skillTags: ["JavaScript", "DOM", "Events", "Event Delegation", "Security"],
    references: [
      {
        label: "MDN — Introduction to the DOM",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction",
        source: "MDN",
      },
      {
        label: "MDN — EventTarget.addEventListener()",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener",
        source: "MDN",
      },
    ],
    officialReferences: [
      {
        label: "MDN — Introduction to the DOM",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model/Introduction",
        source: "MDN",
        verification: "link only",
      },
      {
        label: "MDN — EventTarget.addEventListener()",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener",
        source: "MDN",
        verification: "link only",
      },
    ],
    content: {
      introduction:
        "The **Document Object Model (DOM)** is the live tree of objects browsers build from your HTML so JavaScript can read, rearrange, and animate the page. Knowing how DOM updates, event propagation, and **event delegation** work makes vanilla JS apps snappy and explains exactly what frameworks like React automate under the hood.",
      objectives: [
        "Select and create elements safely using `querySelector`, `createElement`, and `textContent`",
        "Trace the three event phases: capturing, target, and bubbling",
        "Implement event delegation using `event.target.closest()` for dynamic lists",
        "Prevent XSS and layout thrashing when inserting user-provided content",
      ],
      whatIsConcept:
        "The DOM turns HTML tags into JavaScript node objects arranged in a parent-child tree. When a user clicks a nested button, the event travels down from `window` to the target (**capturing**), fires on the target (**target**), and travels back up through ancestors (**bubbling**). **Event delegation** puts one listener on a shared parent to handle many child elements as events bubble up.",
      whyImportant:
        "Attaching 500 individual click listeners to table rows wastes memory and silently breaks whenever you add new rows dynamically. Event delegation solves both problems with one listener, while using `textContent` instead of `innerHTML` prevents Cross-Site Scripting (XSS).",
      whereUsed:
        "Interactive tables, Kanban boards, dropdown menus, modal overlays, rich todo apps, and framework synthetic event systems (including React).",
      beginnerExplanation:
        "Picture a family tree of HTML boxes: a `<ul>` list contains `<li>` items, each with a Delete `<button>`. Clicking the button rings a bell on the button, and that sound also rises up (**bubbles**) to the `<li>` and then the `<ul>`. Instead of hiring a guard for every button, you station one guard at the `<ul>` who checks which button rang the bell.",
      intermediateExplanation:
        "Use `event.currentTarget` for the element the listener is attached to, and `event.target` for the deepest clicked node (which might be an `<svg>` icon *inside* your button!). Calling `event.target.closest('button[data-action]')` reliably finds the button even when icons or spans sit inside it. Always batch multi-item DOM insertions with a `DocumentFragment` to minimize reflows.",
      advancedExplanation:
        "`addEventListener(type, fn, { capture, once, passive, signal })` supports `AbortController` signals for clean multi-listener teardown without retaining handler references. Reading layout properties (`offsetHeight`, `getBoundingClientRect()`) interleaved with style writes triggers **forced synchronous layout (layout thrashing)**. Also note some events (`focus`, `blur`, `scroll`) do not bubble — use `focusin`/`focusout` or capture phase when delegating them.",
      terminology: [
        {
          term: "Event Bubbling",
          definition:
            "Propagation phase where an event moves upward from the target element through each ancestor to `document` and `window`.",
        },
        {
          term: "Event Delegation",
          definition:
            "Attaching one listener to an ancestor element and inspecting `event.target.closest(...)` to handle child interactions.",
        },
        {
          term: "Cross-Site Scripting (XSS)",
          definition:
            "Vulnerability where untrusted strings are parsed as executable HTML/JS (for example via unsafe `innerHTML`).",
        },
        {
          term: "DocumentFragment",
          definition:
            "Lightweight off-DOM container that lets you build multiple nodes and insert them in a single DOM mutation.",
        },
      ],
      diagramSvgType: "flow",
      diagramTitle: "DOM Event Propagation Lifecycle",
      diagramCaption:
        "Events travel down during capture, hit the target, and bubble back up where delegated listeners handle them.",
      diagramNodes: [
        { label: "Capture Phase", sublabel: "window → parent", tone: "slate" },
        { label: "Target Phase", sublabel: "Clicked icon / button", tone: "blue" },
        { label: "Bubble Phase", sublabel: "Child → parent <ul>", tone: "cyan" },
        { label: "Delegated Handler", sublabel: "closest('[data-id]')", tone: "emerald" },
      ],
      realWorldExamples: [
        {
          title: "Infinite-Scroll Feed Actions",
          scenario:
            "A social feed loads 20 posts initially and appends 20 more each time the user scrolls down; every post has Like and Bookmark buttons.",
          explanation:
            "One delegated click listener on `<section id='feed'>` handles Like/Bookmark clicks for both initial and newly appended posts with zero re-binding.",
        },
        {
          title: "Safe Comment Rendering",
          scenario:
            "A user submits `<img src=x onerror=alert('xss')>` as their display name.",
          explanation:
            "Assigning `nameEl.textContent = userInput` renders the literal characters harmlessly instead of executing attacker JavaScript.",
        },
      ],
      syntaxBlock: `// Delegated click handler that handles nested icons safely\nlist.addEventListener("click", (event) => {\n  const btn = event.target.closest("button[data-action]");\n  if (!btn || !list.contains(btn)) return;\n  handleAction(btn.dataset.action, btn.dataset.id);\n});`,
      syntaxLanguage: "javascript",
      codeExamples: [
        {
          title: "Safe List Rendering + Event Delegation",
          language: "javascript",
          code: `const taskList = document.querySelector("#tasks");\n\nfunction renderTasks(tasks) {\n  const fragment = document.createDocumentFragment();\n  for (const task of tasks) {\n    const li = document.createElement("li");\n    const span = document.createElement("span");\n    span.textContent = task.title;\n    const btn = document.createElement("button");\n    btn.textContent = "Delete";\n    btn.dataset.action = "delete";\n    btn.dataset.id = String(task.id);\n    li.append(span, btn);\n    fragment.append(li);\n  }\n  taskList.replaceChildren(fragment);\n}\n\ntaskList.addEventListener("click", (event) => {\n  const delBtn = event.target.closest('button[data-action="delete"]');\n  if (!delBtn || !taskList.contains(delBtn)) return;\n  delBtn.closest("li")?.remove();\n});`,
          lineByLine: [
            {
              line: "const fragment = document.createDocumentFragment();",
              explanation:
                "Builds all `<li>` nodes off-screen so the browser updates layout only once.",
            },
            {
              line: "span.textContent = task.title;",
              explanation:
                "Inserts plain text safely, preventing untrusted HTML/script injection (XSS).",
            },
            {
              line: "taskList.replaceChildren(fragment);",
              explanation:
                "Atomically swaps the list contents without using unsafe `innerHTML = ''`.",
            },
            {
              line: 'event.target.closest(\'button[data-action="delete"]\')',
              explanation:
                "Walks upward from the exact clicked node so clicks on inner icons still match the delete button.",
            },
          ],
        },
      ],
      practicalDemo:
        "Inspect any button containing an `<svg>` icon in DevTools, attach a click listener on its parent `<ul>`, and compare `console.log(event.target, event.currentTarget)` when clicking the icon vs the button edge.",
      commonMistakes: [
        {
          mistake: "Inserting user input with `element.innerHTML = userInput`",
          why: "Allows attackers to inject `<script>` or inline event handlers (XSS).",
          fix: "Use `textContent` and `document.createElement()` for untrusted text.",
        },
        {
          mistake: "Checking `event.target.tagName === 'BUTTON'` in a delegated handler",
          why: "If the user clicks an icon or `<span>` inside the button, `event.target` is the child — not the button.",
          fix: "Use `event.target.closest('button[data-action]')` and verify `container.contains(match)`.",
        },
      ],
      debuggingGuidance: [
        "If a delegated event never fires, check whether that event type bubbles (e.g., `focus` does not; use `focusin` or `{ capture: true }`) or if a child called `event.stopPropagation()`.",
        "Use DevTools **Event Listeners** tab on an element to see every handler attached and locate duplicate listeners.",
      ],
      bestPractices: [
        "Use semantic `<button>` elements (never `<div onclick>`) so keyboard Enter/Space and screen readers work automatically.",
        "Pass an `AbortController`'s `signal` when attaching multiple temporary listeners so teardown is a single `controller.abort()`.",
      ],
      interviewQuestions: [
        {
          question: "What is the difference between `event.target` and `event.currentTarget`?",
          answer:
            "`event.target` is the deepest element where the event originated (e.g., an icon inside a button), whereas `event.currentTarget` is the element to which the currently executing event listener is attached.",
          difficulty: "Beginner",
        },
        {
          question: "Why should you be cautious with `event.stopPropagation()`?",
          answer:
            "Stopping propagation can silently break delegated listeners on ancestors, analytics trackers, keyboard shortcuts, and 'click outside to close' dropdown detectors. Prefer explicit targeting checks instead.",
          difficulty: "Intermediate",
        },
      ],
      lessonSummary:
        "DOM manipulation should favor safe text APIs (`textContent`) and batched updates (`DocumentFragment`). Event delegation leverages bubbling and `closest()` so one parent listener cleanly serves both current and dynamically inserted elements.",
      practicePrompts: [
        "Build a delegated tab bar where clicking any tab button updates `aria-selected` and toggles the matching content panel.",
        "Explain why `addEventListener` is safer and more flexible than assigning `element.onclick = fn`.",
      ],
      completionChecklist: [
        "I can explain capturing, target, and bubbling phases",
        "I use `closest()` and `container.contains()` in delegated handlers",
        "I never pass untrusted data to `innerHTML`",
      ],
    },
    quiz: {
      slug: "quiz-js-dom-events",
      title: "DOM & Event Delegation Quiz",
      category: "JavaScript",
      questions: [
        {
          prompt: "Which DOM property safely inserts user-provided text without executing HTML tags?",
          options: ["innerHTML", "outerHTML", "textContent", "insertAdjacentHTML"],
          correctIdx: 2,
          explanation:
            "`textContent` treats input strictly as plain text, preventing XSS attacks caused by HTML parsing.",
          topicTag: "DOM Security",
        },
        {
          prompt: "In a delegated click listener on a `<ul>`, a user clicks an `<span>` inside a `<button>`. What is the best way to match the button?",
          options: [
            "Check `event.target.tagName === 'BUTTON'`",
            "Call `event.target.closest('button')` and verify `ul.contains(btn)`",
            "Attach a second listener to `window`",
            "Use `event.currentTarget.parentNode`",
          ],
          correctIdx: 1,
          explanation:
            "`closest()` traverses upward from the clicked `<span>` to find its enclosing `<button>`, and `contains()` ensures it belongs to that `<ul>`.",
          topicTag: "Event Delegation",
        },
        {
          prompt: "Which property always refers to the element that owns the running event listener?",
          options: ["event.target", "event.srcElement", "event.currentTarget", "event.relatedTarget"],
          correctIdx: 2,
          explanation:
            "`event.currentTarget` is the element to which the listener was attached via `addEventListener`.",
          topicTag: "DOM Events",
        },
      ],
    },
    assignment: {
      title: "Interactive Kanban Column With Event Delegation",
      prompt:
        "Create a minimal HTML/CSS/JS Kanban column allowing users to add new task cards (using `textContent` only), mark them done, move them up/down, or delete them. Attach exactly ONE `click` event listener to the column container.",
      deliverables: [
        "`index.html` and `kanban.js`",
        "Zero calls to `innerHTML` with user text",
      ],
      rubric: [
        "All card buttons work for newly added cards without attaching extra listeners",
        "Nested SVG/span inside buttons still triggers the intended action via `closest()`",
        "Submitting `<script>alert(1)</script>` renders literally as text",
      ],
      estimatedMinutes: 35,
    },
  },

  {
    ...STAGE_06_META,
    slug: "js-es-modules",
    title: "JavaScript Modules",
    summary:
      "Organize real-world JavaScript apps with ES Modules (`import`/`export`), named vs default exports, dynamic `import()`, strict mode, and circular dependency awareness.",
    estimatedMinutes: 35,
    difficulty: "Intermediate",
    prerequisites: ["js-scope-hoisting-and-closures"],
    skillTags: ["JavaScript", "ES Modules", "Architecture", "Bundling"],
    references: [
      {
        label: "MDN — JavaScript Modules",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules",
        source: "MDN",
      },
      {
        label: "MDN — import statement",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import",
        source: "MDN",
      },
    ],
    officialReferences: [
      {
        label: "MDN — JavaScript Modules",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules",
        source: "MDN",
        verification: "link only",
      },
      {
        label: "MDN — import statement",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import",
        source: "MDN",
        verification: "link only",
      },
    ],
    content: {
      introduction:
        "Early web pages loaded dozens of `<script>` tags into one giant global scope where two files defining `formatDate()` silently overwrote each other. **ES Modules (ESM)** give every file its own private scope and explicit `import`/`export` contracts — the standard across both modern browsers and Node.js.",
      objectives: [
        "Choose clearly between named exports and default exports",
        "Use ES Modules properly in HTML (`type='module'`) and Node.js (`'type': 'module'`)",
        "Lazy-load heavy features using dynamic `import()`",
        "Avoid circular dependency traps and understand tree-shaking",
      ],
      whatIsConcept:
        "An **ES Module** is a JavaScript file with isolated top-level scope, automatic **strict mode**, and static `export`/`import` declarations describing what it shares and what it depends on. Unlike legacy CommonJS (`require()`), ESM imports are resolved statically before execution.",
      whyImportant:
        "Clean module boundaries keep large codebases readable, testable, and fast. Because ESM imports are static, bundlers like Vite, Webpack, and Next.js can perform **tree-shaking** — deleting unused exported functions from production bundles.",
      whereUsed:
        "Every modern React/Next.js codebase, Vite apps, Node.js microservices, and npm packages shipping dual ESM/CJS builds.",
      beginnerExplanation:
        "Think of each file as a toolbox with a locked lid. Nothing inside leaks onto the global workbench. Using `export` puts specific tools on the labeled shelf outside; using `import` brings only the tools you ask for into another file.",
      intermediateExplanation:
        "A module can have **many named exports** (`export function add() {}`) and at most **one default export** (`export default class Store {}`). Named exports encourage consistent names and easier IDE auto-imports/refactoring. In HTML, `<script type='module' src='./main.js'>` is automatically **deferred** until HTML parsing finishes and requires exact relative paths with extensions (e.g., `./math.js`) when running natively without a bundler.",
      advancedExplanation:
        "ESM exports are **live read-only bindings**, not copied values: if module A increments an exported `let count`, module B immediately observes the updated value, though B cannot reassign `count`. Dynamic `import('./chart.js')` returns a Promise so you can code-split heavy routes on demand. Watch for **circular imports** (A imports B, B imports A): live bindings resolve the cycle structurally, but reading an imported `const` during top-level initialization can trigger a TDZ `ReferenceError`.",
      terminology: [
        {
          term: "Named Export",
          definition:
            "An export referenced by its exact identifier inside curly braces (`import { formatPrice } from './money.js'`).",
        },
        {
          term: "Default Export",
          definition:
            "The single primary export of a module, imported without braces using any chosen local name.",
        },
        {
          term: "Tree-Shaking",
          definition:
            "Dead-code elimination where bundlers strip unused ESM exports from the final production bundle.",
        },
        {
          term: "Dynamic import()",
          definition:
            "Function-like expression returning a Promise that loads a module lazily at runtime for code splitting.",
        },
      ],
      diagramSvgType: "tree",
      diagramTitle: "Static Module Dependency Graph",
      diagramCaption:
        "Explicit imports form a graph bundlers analyze to bundle, split, and tree-shake unused code.",
      diagramNodes: [
        { label: "main.js", sublabel: "App entry point", tone: "purple" },
        { label: "ui/render.js", sublabel: "Named imports", tone: "blue" },
        { label: "utils/format.js", sublabel: "Shared pure helpers", tone: "cyan" },
        { label: "lazy/chart.js", sublabel: "Loaded via import()", tone: "emerald" },
      ],
      realWorldExamples: [
        {
          title: "Lazy-Loading a PDF Exporter",
          scenario:
            "Only 5% of dashboard users click 'Export PDF', yet the PDF library weighs 400KB.",
          explanation:
            "Calling `const { exportPdf } = await import('./pdf.js')` inside the click handler keeps the initial page load light for the other 95% of users.",
        },
        {
          title: "Avoiding Barrel-File Bloat",
          scenario:
            "A team puts `export * from './every-icon'` inside a huge `index.js` barrel file.",
          explanation:
            "Direct imports (`import { Search } from './icons/search.js'`) keep builds faster and make unused-code elimination reliable.",
        },
      ],
      syntaxBlock: `// Named exports + default export + aliasing\nexport const TAX_RATE = 0.18;\nexport function addTax(amount) { return amount * (1 + TAX_RATE); }\n\n// Importing in another module\nimport { addTax as applyGst, TAX_RATE } from "./pricing.js";`,
      syntaxLanguage: "javascript",
      codeExamples: [
        {
          title: "Modular Utility With Dynamic Lazy Loading",
          language: "javascript",
          code: `// pricing.js\nexport function formatInr(amount) {\n  return new Intl.NumberFormat("en-IN", {\n    style: "currency",\n    currency: "INR",\n  }).format(amount);\n}\n\n// main.js\nimport { formatInr } from "./pricing.js";\n\nconst total = document.querySelector("#total");\ntotal.textContent = formatInr(1499);\n\ndocument.querySelector("#open-chart")?.addEventListener("click", async () => {\n  const { renderChart } = await import("./chart.js");\n  renderChart("#chart-slot");\n});`,
          lineByLine: [
            {
              line: "export function formatInr(amount)",
              explanation:
                "Exposes `formatInr` as a named export while keeping internal helpers private to `pricing.js`.",
            },
            {
              line: 'import { formatInr } from "./pricing.js";',
              explanation:
                "Includes the `.js` extension required by native browser and Node.js ES modules.",
            },
            {
              line: 'const { renderChart } = await import("./chart.js");',
              explanation:
                "Downloads and parses `chart.js` only when the user clicks the button (lazy loading).",
            },
          ],
        },
      ],
      practicalDemo:
        "Serve two small files (`index.html` and `main.js`) with a local server (e.g., VS Code Live Server or `npx serve`) because browsers block native `type='module'` imports over `file://` due to CORS rules.",
      commonMistakes: [
        {
          mistake: "Opening an HTML file with `type='module'` directly via `file://`",
          why: "Browsers enforce CORS on module scripts, so `file://` origins fail to load imports.",
          fix: "Always run a local dev server (`http://localhost`) such as Vite, Live Server, or `python -m http.server`.",
        },
        {
          mistake: "Omitting the `.js` extension in native ESM relative imports",
          why: "Bundlers sometimes guess extensions, but native browsers and Node.js require explicit extensions.",
          fix: "Include explicit `.js` extensions when writing framework-free native ES modules.",
        },
      ],
      debuggingGuidance: [
        "When seeing `Cannot use import statement outside a module` in Node.js, set `\"type\": \"module\"` in `package.json` or rename the file to `.mjs`.",
        "If an import resolves to `undefined`, check for a mismatch between default import (`import foo`) and named export (`export function foo`).",
      ],
      bestPractices: [
        "Prefer named exports for utilities, hooks, and components so renames stay consistent across the codebase.",
        "Keep modules cohesive around one responsibility and resolve circular dependencies by extracting shared types/logic into a third module.",
      ],
      interviewQuestions: [
        {
          question: "How do ES Modules differ from CommonJS (`require`)?",
          answer:
            "ES Modules are statically analyzed (enabling tree-shaking), always run in strict mode, execute asynchronously in browsers, and export live read-only bindings. CommonJS loads synchronously at runtime and exports value copies.",
          difficulty: "Intermediate",
        },
        {
          question: "Why does dynamic `import()` improve web performance?",
          answer:
            "It enables code splitting by deferring the download, parse, and execution of non-critical features (like modals, charts, or admin panels) until the user actually needs them.",
          difficulty: "Intermediate",
        },
      ],
      lessonSummary:
        "ES Modules replace fragile global scripts with strict, isolated files connected by static `import`/`export` bindings. Named exports improve maintainability, tree-shaking shrinks bundles, and dynamic `import()` powers lazy loading.",
      practicePrompts: [
        "Split a single-file calculator script into `math.js`, `formatter.js`, and `main.js` using named exports.",
        "Add a button that lazily imports a `helpModal.js` module only when clicked.",
      ],
      completionChecklist: [
        "I know when to use named vs default exports",
        "I can configure ESM in both HTML and Node.js",
        "I understand how static imports enable tree-shaking and dynamic `import()` enables code splitting",
      ],
    },
    quiz: {
      slug: "quiz-js-es-modules",
      title: "JavaScript ES Modules Quiz",
      category: "JavaScript",
      questions: [
        {
          prompt: "How many `default` exports can a single ES Module file have?",
          options: ["Zero only", "At most one", "Up to three", "Unlimited"],
          correctIdx: 1,
          explanation:
            "A module can expose any number of named exports, but at most one default export.",
          topicTag: "ES Modules",
        },
        {
          prompt: "What does dynamic `import('./heavy.js')` return?",
          options: [
            "The module exports synchronously",
            "A Promise resolving to the module namespace object",
            "A raw JavaScript string",
            "A DOM script element",
          ],
          correctIdx: 1,
          explanation:
            "Dynamic `import()` loads the module asynchronously and returns a Promise resolving to its exported bindings.",
          topicTag: "Code Splitting",
        },
        {
          prompt: "Why do ES Modules enable tree-shaking in bundlers?",
          options: [
            "They use `eval()` at runtime",
            "Their `import`/`export` structure is statically analyzable before running code",
            "They compress JSON automatically",
            "They disable strict mode",
          ],
          correctIdx: 1,
          explanation:
            "Because ESM imports and exports are static, bundlers can determine which exports are unused and safely drop them.",
          topicTag: "Bundling",
        },
      ],
    },
    assignment: {
      title: "Refactor a Monolith Script Into ES Modules",
      prompt:
        "Take a multi-feature JavaScript utility script (validation, formatting, storage helpers, and UI entry) and split it into 4 focused ES modules with explicit named exports. Load one optional export panel lazily via dynamic `import()`.",
      deliverables: [
        "Folder with `index.html`, `main.js`, `validators.js`, `format.js`, and lazy `exportPanel.js`",
        "`README.md` noting which server command runs it locally",
      ],
      rubric: [
        "No global variables attached to `window`",
        "Zero circular dependencies between modules",
        "Network tab shows `exportPanel.js` downloads only after button click",
      ],
      estimatedMinutes: 25,
    },
  },

  {
    ...STAGE_06_META,
    slug: "js-web-storage-api",
    title: "Local Storage and Session Storage",
    summary:
      "Persist non-sensitive browser preferences with `localStorage` and `sessionStorage`, handle JSON serialization and quota errors safely, and understand why auth tokens belong in `HttpOnly` cookies.",
    estimatedMinutes: 35,
    difficulty: "Intermediate",
    prerequisites: ["js-dom-manipulation-and-events"],
    skillTags: ["JavaScript", "Web Storage", "localStorage", "Security", "Cookies"],
    references: [
      {
        label: "MDN — Web Storage API",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API",
        source: "MDN",
      },
      {
        label: "MDN — Window.localStorage",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage",
        source: "MDN",
      },
      {
        label: "MDN — Window.sessionStorage",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/Window/sessionStorage",
        source: "MDN",
      },
    ],
    officialReferences: [
      {
        label: "MDN — Web Storage API",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API",
        source: "MDN",
        verification: "link only",
      },
      {
        label: "MDN — Window.localStorage",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage",
        source: "MDN",
        verification: "link only",
      },
      {
        label: "MDN — Window.sessionStorage",
        url: "https://developer.mozilla.org/en-US/docs/Web/API/Window/sessionStorage",
        source: "MDN",
        verification: "link only",
      },
    ],
    content: {
      introduction:
        "Refreshing a web page resets JavaScript memory completely. The **Web Storage API** (`localStorage` and `sessionStorage`) lets you remember harmless UI state like dark mode, sidebar collapse state, or draft notes right inside the browser — as long as you respect its synchronous limits and strict security boundaries.",
      objectives: [
        "Compare `localStorage`, `sessionStorage`, and `HttpOnly` cookies clearly",
        "Safely serialize and parse structured objects with `JSON.stringify` / `JSON.parse` inside `try/catch`",
        "Handle storage quota limits and cross-tab sync via the `storage` event",
        "Keep sensitive authentication tokens and secrets out of Web Storage",
      ],
      whatIsConcept:
        "Web Storage offers two same-origin string key-value stores (~5MB typical quota per origin). **`localStorage`** persists across browser restarts and is shared across tabs of the same origin. **`sessionStorage`** lives only for a single tab session and clears when that tab closes.",
      whyImportant:
        "Improper Web Storage use creates two major production bugs: uncaught exceptions when stored JSON is corrupted or storage is blocked/full, and critical security vulnerabilities when developers mistakenly save JWTs or session tokens where any XSS payload can steal them.",
      whereUsed:
        "Theme toggles, editor draft auto-save, table filter preferences, dismissed announcement banners, and multi-step wizard progress (never auth secrets!).",
      beginnerExplanation:
        "`localStorage` is like a sticky notebook on your desk that stays even if you shut down your computer and reopen the same website tomorrow. `sessionStorage` is like a scratchpad taped to one browser tab — reload the tab and the notes remain, close the tab and the scratchpad goes in the trash. Both store **text only**, so objects must be converted with `JSON.stringify()` first.",
      intermediateExplanation:
        "Always wrap reads and writes in `try/catch`. `JSON.parse()` throws on malformed strings, and `setItem()` throws `QuotaExceededError` if storage is full or disabled in restricted privacy contexts. Because `localStorage` changes fire a `storage` event on *other* open tabs of the same origin, you can easily sync theme or cart preferences across tabs.",
      advancedExplanation:
        "**Security rule: never store sensitive authentication tokens (JWTs, refresh tokens, session IDs, API keys, or PII) in `localStorage` or `sessionStorage`.** Any JavaScript executing on your origin — including a compromised npm dependency or XSS payload — can read them instantly with `localStorage.getItem('token')`. Use server-set cookies with `HttpOnly`, `Secure`, and `SameSite=Lax` (or `Strict`) instead. Also remember Web Storage is **synchronous** and blocks the main thread, so large structured data or offline caches belong in **IndexedDB**.",
      terminology: [
        {
          term: "Same-Origin Policy",
          definition:
            "Browser rule isolating Web Storage by exact scheme, host, and port (`https://example.com:443`).",
        },
        {
          term: "localStorage",
          definition:
            "Persistent origin-scoped string key-value store shared across tabs until explicitly cleared.",
        },
        {
          term: "sessionStorage",
          definition:
            "Per-tab origin-scoped string key-value store wiped automatically when that tab closes.",
        },
        {
          term: "HttpOnly Cookie",
          definition:
            "Cookie flag that prevents client-side JavaScript (`document.cookie`) from reading sensitive session credentials.",
        },
      ],
      diagramSvgType: "layers",
      diagramTitle: "Choosing the Right Browser Storage",
      diagramCaption:
        "Match data lifetime and sensitivity to the right browser storage mechanism.",
      diagramNodes: [
        { label: "sessionStorage", sublabel: "Tab draft / wizard", tone: "slate" },
        { label: "localStorage", sublabel: "Theme & UI prefs", tone: "cyan" },
        { label: "IndexedDB", sublabel: "Large offline data", tone: "blue" },
        { label: "HttpOnly Cookie", sublabel: "Auth session tokens", tone: "emerald" },
      ],
      realWorldExamples: [
        {
          title: "Theme Preference Sync Across Tabs",
          scenario:
            "A user switches from Light to Dark mode in Tab A while Tab B of the same docs site is open.",
          explanation:
            "Tab A writes `localStorage.setItem('theme', 'dark')`. Tab B receives the `window` `storage` event (`e.key === 'theme'`) and updates its CSS class immediately.",
        },
        {
          title: "Protecting Session Auth From XSS",
          scenario:
            "A security audit flags a login flow that ran `localStorage.setItem('jwt', data.token)`.",
          explanation:
            "Migrating the token into a server-issued `HttpOnly; Secure; SameSite=Lax` cookie removes it completely from JavaScript's reach.",
        },
      ],
      syntaxBlock: `// Safe JSON helper for non-sensitive UI state\nexport function savePref(key, value) {\n  try {\n    localStorage.setItem(key, JSON.stringify(value));\n  } catch (err) {\n    console.warn("Storage write skipped:", err);\n  }\n}`,
      syntaxLanguage: "javascript",
      codeExamples: [
        {
          title: "Defensive Storage Wrapper + Cross-Tab Listener",
          language: "javascript",
          code: `const PREF_KEY = "devpath:prefs";\n\nexport function loadPrefs(fallback = { theme: "dark", compact: false }) {\n  try {\n    const raw = localStorage.getItem(PREF_KEY);\n    if (!raw) return fallback;\n    const parsed = JSON.parse(raw);\n    return { ...fallback, ...parsed };\n  } catch {\n    return fallback;\n  }\n}\n\nexport function savePrefs(prefs) {\n  try {\n    localStorage.setItem(PREF_KEY, JSON.stringify(prefs));\n  } catch (err) {\n    console.warn("Could not save preferences:", err.message);\n  }\n}\n\nwindow.addEventListener("storage", (event) => {\n  if (event.key === PREF_KEY && event.newValue) {\n    console.log("Updated in another tab:", loadPrefs());\n  }\n});`,
          lineByLine: [
            {
              line: 'const raw = localStorage.getItem(PREF_KEY);',
              explanation:
                "Namespaces the key (`devpath:prefs`) to avoid colliding with other scripts during local development.",
            },
            {
              line: "const parsed = JSON.parse(raw);",
              explanation:
                "Safely parses stored text inside `try/catch` so corrupted data gracefully returns `fallback`.",
            },
            {
              line: 'window.addEventListener("storage", (event) => {',
              explanation:
                "Fires only in *other* open tabs of the same origin when `localStorage` changes.",
            },
          ],
        },
      ],
      practicalDemo:
        "Open Chrome DevTools -> **Application** -> **Local Storage** and **Session Storage**. Toggle a preference, watch the key appear, duplicate the tab, and observe that `localStorage` carries over while `sessionStorage` starts isolated.",
      commonMistakes: [
        {
          mistake: "Storing JWTs, access tokens, or passwords in `localStorage`",
          why: "Any XSS script or compromised third-party library on the page can read all of `localStorage` and steal user accounts.",
          fix: "Use server-set `HttpOnly`, `Secure`, `SameSite` cookies for session authentication.",
        },
        {
          mistake: "Passing an object directly: `localStorage.setItem('user', obj)`",
          why: "Web Storage coerces values to strings, storing useless `\"[object Object]\"`.",
          fix: "Serialize with `JSON.stringify(obj)` and deserialize with `JSON.parse()` inside `try/catch`.",
        },
      ],
      debuggingGuidance: [
        "If saving a boolean gives unexpected truthiness on read, remember `'false'` is a truthy string! Always parse with `JSON.parse()` or compare `=== 'true'`.",
        "If the `storage` event does not fire in the current tab, that is by spec — it notifies *other* tabs of the same origin.",
      ],
      bestPractices: [
        "Store only non-sensitive UI preferences and small drafts in Web Storage; namespace keys with your app name and schema version.",
        "Wrap every `getItem`/`setItem`/`JSON.parse` call in `try/catch` and use IndexedDB for large datasets.",
      ],
      interviewQuestions: [
        {
          question: "Why shouldn't you store sensitive auth tokens in `localStorage`?",
          answer:
            "`localStorage` is readable by any JavaScript running on the same origin. If an XSS bug or malicious script runs, it can exfiltrate every token instantly. `HttpOnly`, `Secure`, `SameSite` cookies cannot be read by JavaScript.",
          difficulty: "Intermediate",
        },
        {
          question: "What is the key difference between `localStorage` and `sessionStorage`?",
          answer:
            "`localStorage` persists across browser restarts and is shared across all tabs of the same origin. `sessionStorage` is scoped to a single browser tab and is cleared automatically when that tab closes.",
          difficulty: "Beginner",
        },
      ],
      lessonSummary:
        "Use `localStorage` for persistent, non-sensitive preferences and `sessionStorage` for single-tab temporary state. Always serialize safely with JSON inside `try/catch`, respect quota limits, and keep auth tokens strictly in `HttpOnly` cookies.",
      practicePrompts: [
        "Write a `createStorage(namespace)` helper offering typed `get`, `set`, and `remove` methods with `try/catch` protection.",
        "List three pieces of data safe for `localStorage` and three that must NEVER be placed there.",
      ],
      completionChecklist: [
        "I can differentiate `localStorage`, `sessionStorage`, IndexedDB, and `HttpOnly` cookies",
        "I wrap JSON parsing and writes in `try/catch`",
        "I never store authentication tokens or secrets in `localStorage`",
      ],
    },
    quiz: {
      slug: "quiz-js-web-storage",
      title: "Web Storage API Quiz",
      category: "JavaScript",
      questions: [
        {
          prompt: "Where should a web app store sensitive session authentication tokens?",
          options: [
            "localStorage",
            "sessionStorage",
            "`HttpOnly`, `Secure`, `SameSite` cookies",
            "A global `window.authToken` variable",
          ],
          correctIdx: 2,
          explanation:
            "`HttpOnly` cookies are inaccessible to JavaScript, protecting session credentials from XSS exfiltration.",
          topicTag: "Security",
        },
        {
          prompt: "What happens if you run `localStorage.setItem('count', 0)` and later read `localStorage.getItem('count')`?",
          options: [
            "It returns the number `0`",
            "It returns the string `\"0\"`",
            "It returns `false`",
            "It throws a `TypeError`",
          ],
          correctIdx: 1,
          explanation:
            "Web Storage converts all keys and values to strings, so numbers and booleans come back as strings unless parsed.",
          topicTag: "Web Storage",
        },
        {
          prompt: "When does `sessionStorage` get cleared automatically?",
          options: [
            "Every time the page reloads",
            "When that specific browser tab or window closes",
            "After 5 seconds of inactivity",
            "Never — it persists forever",
          ],
          correctIdx: 1,
          explanation:
            "`sessionStorage` survives reloads within the same tab, but is cleared once the tab closes.",
          topicTag: "Web Storage",
        },
      ],
    },
    assignment: {
      title: "Draft Auto-Save & Cross-Tab Theme Manager",
      prompt:
        "Build a tiny note-taking widget that persists the user's light/dark theme in `localStorage` (syncing live across two open tabs via the `storage` event) and stores the active unsent draft in `sessionStorage`. Add a brief security note explaining what you intentionally kept out of Web Storage.",
      deliverables: [
        "`storage-manager.js` with `try/catch` safe helpers",
        "Short `SECURITY.md` note comparing Web Storage vs `HttpOnly` cookies",
      ],
      rubric: [
        "Gracefully falls back if corrupted JSON is placed in DevTools manually",
        "Theme toggles update a second open tab immediately",
        "No auth tokens, emails, or secrets stored in Web Storage",
      ],
      estimatedMinutes: 25,
    },
  },

  {
    ...STAGE_06_META,
    slug: "js-oop-and-functional-programming",
    title: "Object-Oriented and Functional Programming",
    summary:
      "Compare prototypes, ES6 classes, encapsulation (`#private`), and composition with functional programming essentials: pure functions, immutability, `map`, `filter`, and `reduce`.",
    estimatedMinutes: 50,
    difficulty: "Intermediate",
    prerequisites: ["js-scope-hoisting-and-closures"],
    skillTags: ["JavaScript", "OOP", "Functional Programming", "Prototypes", "Immutability"],
    references: [
      {
        label: "MDN — JavaScript Classes",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes",
        source: "MDN",
      },
      {
        label: "MDN — Inheritance and the Prototype Chain",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain",
        source: "MDN",
      },
      {
        label: "MDN — Array.prototype.map()",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map",
        source: "MDN",
      },
    ],
    officialReferences: [
      {
        label: "MDN — JavaScript Classes",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Classes",
        source: "MDN",
        verification: "link only",
      },
      {
        label: "MDN — Inheritance and the Prototype Chain",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Inheritance_and_the_prototype_chain",
        source: "MDN",
        verification: "link only",
      },
      {
        label: "MDN — Array.prototype.map()",
        url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map",
        source: "MDN",
        verification: "link only",
      },
    ],
    content: {
      introduction:
        "JavaScript is uniquely multi-paradigm: you can model stateful entities with **Object-Oriented Programming (OOP)** classes and prototypes, *and* transform data cleanly using **Functional Programming (FP)** pipelines. Great JavaScript engineers blend both instead of forcing one dogma everywhere.",
      objectives: [
        "Explain how ES6 `class` syntax sits on top of JavaScript's prototype chain",
        "Protect internal class invariants using private fields (`#balance`)",
        "Write pure, immutable data transforms with `map`, `filter`, and `reduce`",
        "Know when to favor composition and FP over deep inheritance hierarchies",
      ],
      whatIsConcept:
        "**OOP** groups related state and behavior into objects/classes (encapsulation, inheritance, polymorphism). **FP** treats computation as composing **pure functions** over **immutable data** so outputs depend strictly on inputs with no hidden side effects.",
      whyImportant:
        "Modern React and Redux/state libraries rely heavily on immutability and pure functions, while Node.js services, custom `Error` classes, and browser APIs (`Map`, `URL`, `Date`, `EventTarget`) are structured as OOP classes.",
      whereUsed:
        "OOP in service clients, domain errors, and SDK classes; FP in React UI rendering, analytics pipelines, array transformations, and state reducers.",
      beginnerExplanation:
        "Think of **OOP** like a blueprint for a `BankAccount` object that bundles its own balance and safe methods (`deposit`, `withdraw`). Think of **FP** like an assembly line of pure stations: raw ingredients go into `filter` (remove spoiled items), then `map` (slice them), then `reduce` (box total price) — never mutating the original crate.",
      intermediateExplanation:
        "ES6 `class` methods live on the constructor's `prototype`, so 10,000 instances share one copy of each method in memory. True runtime privacy uses `#privateField`. Meanwhile, watch out for mutating array methods like `.sort()`, `.reverse()`, and `.splice()` inside FP pipelines — prefer non-mutating `.toSorted()`, `.toReversed()`, or spreading (`[...items]`) so React and callers detect changes reliably.",
      advancedExplanation:
        "Remember how `this` is bound dynamically at the call site: passing `account.withdraw` directly as a callback loses `this` unless wrapped in an arrow function or `.bind(account)`. Deep inheritance trees (`Animal -> Mammal -> Dog -> ServiceDog`) create brittle coupling; favor **composition over inheritance** by combining small focused functions or collaborator objects. For deep immutability, note that spread `{ ...obj }` is only a *shallow* copy.",
      terminology: [
        {
          term: "Prototype Chain",
          definition:
            "Linked delegation mechanism JavaScript searches when accessing a property or method not directly on an object.",
        },
        {
          term: "Private Field (#)",
          definition:
            "Class field prefixed with `#` enforced as inaccessible outside the class body at runtime.",
        },
        {
          term: "Pure Function",
          definition:
            "Function that returns the same output for the same inputs and produces zero external side effects.",
        },
        {
          term: "Immutability",
          definition:
            "Treating existing objects/arrays as read-only and producing new updated copies instead of mutating in place.",
        },
      ],
      diagramSvgType: "flow",
      diagramTitle: "Functional Data Transformation Pipeline",
      diagramCaption:
        "Each pure stage returns a new value without mutating the source array.",
      diagramNodes: [
        { label: "Raw Orders", sublabel: "Unmodified input", tone: "slate" },
        { label: ".filter()", sublabel: "Keep paid orders", tone: "blue" },
        { label: ".map()", sublabel: "Extract totals", tone: "cyan" },
        { label: ".reduce()", sublabel: "Compute revenue", tone: "emerald" },
      ],
      realWorldExamples: [
        {
          title: "React Cart Checkout Total",
          scenario:
            "A shopping cart must calculate subtotal for in-stock items without changing the user's cart array.",
          explanation:
            "`items.filter(i => i.inStock).reduce((sum, i) => sum + i.price * i.qty, 0)` computes the exact value purely and deterministically.",
        },
        {
          title: "Encapsulated Wallet Class",
          scenario:
            "Preventing accidental bugs like `wallet.balance = -5000` anywhere in a large app.",
          explanation:
            "Declaring `#balance = 0` inside `class Wallet` forces all changes through `deposit()` and `withdraw()` validation checks.",
        },
      ],
      syntaxBlock: `// OOP with private field + FP pure pipeline\nclass Wallet {\n  #balance = 0;\n  deposit(amount) { if (amount > 0) this.#balance += amount; }\n  get balance() { return this.#balance; }\n}\nconst revenue = orders.filter(o => o.paid).reduce((s, o) => s + o.total, 0);`,
      syntaxLanguage: "javascript",
      codeExamples: [
        {
          title: "Combining Encapsulated Class State With Pure Transforms",
          language: "javascript",
          code: `class Ledger {\n  #entries = [];\n\n  add(entry) {\n    if (entry.amount <= 0) throw new Error("Amount must be positive");\n    this.#entries = [...this.#entries, Object.freeze({ ...entry })];\n  }\n\n  totalByCategory(category) {\n    return this.#entries\n      .filter((e) => e.category === category)\n      .map((e) => e.amount)\n      .reduce((sum, amt) => sum + amt, 0);\n  }\n\n  get entries() {\n    return [...this.#entries];\n  }\n}\n\nconst ledger = new Ledger();\nledger.add({ category: "books", amount: 500 });\nledger.add({ category: "books", amount: 300 });\nconsole.log(ledger.totalByCategory("books")); // 800`,
          lineByLine: [
            {
              line: "#entries = [];",
              explanation:
                "Declares a genuinely private array inaccessible outside `Ledger`.",
            },
            {
              line: "this.#entries = [...this.#entries, Object.freeze({ ...entry })];",
              explanation:
                "Appends immutably and freezes the entry copy so external callers cannot mutate recorded amounts.",
            },
            {
              line: ".filter(...).map(...).reduce(...)",
              explanation:
                "Expresses the aggregation as a readable, pure transformation pipeline.",
            },
            {
              line: "return [...this.#entries];",
              explanation:
                "Returns a shallow copy so callers cannot `.push()` into private internal state.",
            },
          ],
        },
      ],
      practicalDemo:
        "Try replacing `ledger.#entries` access from outside the class in Node.js or DevTools — JavaScript throws a `SyntaxError` immediately. Then inspect `Object.getOwnPropertyNames(Ledger.prototype)` to confirm methods are shared on the prototype.",
      commonMistakes: [
        {
          mistake: "Calling `items.sort()` directly on state arrays",
          why: "`.sort()` mutates the original array in place, causing subtle UI staleness in React and breaking pure function guarantees.",
          fix: "Use `[...items].sort(cmp)` or `items.toSorted(cmp)` to keep the source array untouched.",
        },
        {
          mistake: "Passing `wallet.deposit` detached as a callback (e.g., `btn.addEventListener('click', wallet.deposit)`)",
          why: "The method loses its `this` binding, so `this` becomes the button element or `undefined`.",
          fix: "Wrap it in an arrow function `() => wallet.deposit(10)` or use `wallet.deposit.bind(wallet)`.",
        },
      ],
      debuggingGuidance: [
        "When seeing `TypeError: Cannot read private member #x from an object whose class did not declare it`, check if a class method lost its `this` binding.",
        "When derived numbers change unexpectedly after calling a helper, inspect whether the helper mutated an input array or nested object.",
      ],
      bestPractices: [
        "Favor composition and pure functions for business calculations and UI data shaping; use classes when encapsulating cohesive state, lifecycle, or custom errors.",
        "Keep array pipelines concise and readable — if a single `reduce` becomes hard to decipher, name a small helper function.",
      ],
      interviewQuestions: [
        {
          question: "What does 'composition over inheritance' mean in JavaScript?",
          answer:
            "Instead of building deep rigid `extends` chains where subclasses inherit unwanted behavior, you assemble objects/functions from small independent capabilities (e.g., injecting a logger or validator) for easier reuse and testing.",
          difficulty: "Intermediate",
        },
        {
          question: "Why is immutability especially important in React?",
          answer:
            "React compares object and array references with `Object.is`. Mutating an array in place keeps the exact same reference, so React may skip re-rendering; creating a new copy guarantees change detection.",
          difficulty: "Intermediate",
        },
      ],
      lessonSummary:
        "OOP organizes cohesive stateful entities via classes, prototypes, and `#private` fields, while FP builds predictable pipelines from pure functions and immutable transforms. Combine them pragmatically for clean, bug-resistant JavaScript.",
      practicePrompts: [
        "Convert a mutating `for` loop that groups users by role into a pure `reduce()` function.",
        "Design a `ShoppingCart` class with `#items` private state and a pure `getSummary(discountFn)` method.",
      ],
      completionChecklist: [
        "I understand how ES6 classes map to JavaScript prototypes",
        "I know which array methods mutate in place vs return new arrays",
        "I can explain pure functions, immutability, and lost `this` binding",
      ],
    },
    quiz: {
      slug: "quiz-js-oop-fp",
      title: "OOP & Functional Programming Quiz",
      category: "JavaScript",
      questions: [
        {
          prompt: "Which property makes a function 'pure'?",
          options: [
            "It always uses `class` syntax",
            "It returns identical output for identical inputs with no side effects",
            "It modifies global variables cleanly",
            "It uses `async/await`",
          ],
          correctIdx: 1,
          explanation:
            "Pure functions are deterministic and do not mutate external state or perform hidden I/O.",
          topicTag: "Functional Programming",
        },
        {
          prompt: "Which array method MUTATES the original array in place?",
          options: ["map()", "filter()", "toSorted()", "sort()"],
          correctIdx: 3,
          explanation:
            "`sort()` sorts in place and mutates the source array; use `toSorted()` or `[...arr].sort()` for immutability.",
          topicTag: "Immutability",
        },
        {
          prompt: "How do you declare a runtime-enforced private field in a modern JavaScript class?",
          options: ["private count = 0;", "_count = 0;", "#count = 0;", "const count = 0;"],
          correctIdx: 2,
          explanation:
            "The `#` prefix creates a genuine private field enforced by the JavaScript engine.",
          topicTag: "OOP",
        },
      ],
    },
    assignment: {
      title: "Expense Analytics Engine (OOP + FP)",
      prompt:
        "Implement an `ExpenseTracker` class using `#expenses` private storage and immutable updates. Expose pure reporting methods using `filter`, `map`, and `reduce` to compute category totals, top spending category, and monthly average without mutating stored data.",
      deliverables: [
        "`expense-tracker.js` with `ExpenseTracker` class and sample dataset",
        "Assertion checks proving returned arrays cannot mutate `#expenses`",
      ],
      rubric: [
        "Zero mutations of caller-supplied objects or internal `#expenses` array",
        "Uses `#private` field and validates invalid amounts",
        "Clean readable `filter`/`map`/`reduce` pipelines",
      ],
      estimatedMinutes: 35,
    },
  },

  // =========================================================================
  // STAGE 07 — FRONTEND DEVELOPMENT (REACT, TYPESCRIPT & NEXT.JS)
  // =========================================================================
  {
    ...STAGE_07_META,
    slug: "react-usestate-and-useeffect",
    title: "React useState and useEffect",
    summary:
      "Master functional state updates, lazy initializers, effect dependencies, cleanup functions, AbortController race-condition defense, and why React Strict Mode double-invokes effects in development.",
    estimatedMinutes: 50,
    difficulty: "Intermediate",
    prerequisites: ["react-components-props-and-state", "async-javascript-promises-and-dom"],
    skillTags: ["React", "useState", "useEffect", "Strict Mode", "Hooks"],
    references: [
      {
        label: "React Docs — useState",
        url: "https://react.dev/reference/react/useState",
        source: "React",
      },
      {
        label: "React Docs — useEffect",
        url: "https://react.dev/reference/react/useEffect",
        source: "React",
      },
      {
        label: "React Docs — StrictMode",
        url: "https://react.dev/reference/react/StrictMode",
        source: "React",
      },
    ],
    officialReferences: [
      {
        label: "React Docs — useState",
        url: "https://react.dev/reference/react/useState",
        source: "React",
        verification: "link only",
      },
      {
        label: "React Docs — useEffect",
        url: "https://react.dev/reference/react/useEffect",
        source: "React",
        verification: "link only",
      },
      {
        label: "React Docs — StrictMode",
        url: "https://react.dev/reference/react/StrictMode",
        source: "React",
        verification: "link only",
      },
    ],
    content: {
      introduction:
        "`useState` and `useEffect` are the two most used hooks in React — and also the two most misunderstood. Treating `useEffect` as 'run after mount' causes infinite loops, stale closures, and duplicate network requests, whereas understanding **synchronization** makes your components rock-solid.",
      objectives: [
        "Update state safely using immutable copies and functional updaters (`prev => ...`)",
        "Use `useEffect` strictly to synchronize with external systems (timers, subscriptions, fetch)",
        "Prevent race conditions and memory leaks with cleanup functions and `AbortController`",
        "Explain why React Strict Mode intentionally double-invokes effects in development",
      ],
      whatIsConcept:
        "**`useState`** stores component memory across renders and schedules a re-render whenever updated. **`useEffect`** runs after React commits the DOM so you can synchronize the component with external systems outside React (browser APIs, timers, WebSockets, or network calls) and return a **cleanup function**.",
      whyImportant:
        "Most real-world React bugs — flickering UIs, doubled event listeners, out-of-order search results, or infinite fetch loops — trace straight back to duplicated state or misused `useEffect` dependency arrays.",
      whereUsed:
        "Interactive filters, live search inputs, modal keyboard listeners (`Escape`), document title updates, timers, and WebSocket subscriptions.",
      beginnerExplanation:
        "Think of **`useState`** as a whiteboard inside your component — whenever you erase and write a new value with the setter, React redraws the screen to match. Think of **`useEffect`** as plugging a cable into something *outside* React (like a timer or chat server): its **cleanup function** unplugs that cable before plugging in the next one or when the component leaves the page.",
      intermediateExplanation:
        "State updates are **batched and asynchronous** within an event handler, so calling `setCount(count + 1)` twice adds only `1` — use `setCount(prev => prev + 1)` when the next state depends on the previous one. Avoid storing derived values in `useState` (compute `const fullName = first + ' ' + last` directly during render instead of syncing it with `useEffect`). Include every reactive value read inside `useEffect` in its dependency array.",
      advancedExplanation:
        "**React Strict Mode double-invokes effects in development** (`mount -> cleanup -> remount`). React does this intentionally — *not* in production — to surface missing cleanup bugs (like duplicate WebSocket connections, un-aborted fetches, or un-cleared intervals) early. When fetching inside `useEffect`, create an `AbortController` and call `controller.abort()` in cleanup (ignoring `AbortError`) so slower stale responses never overwrite newer search results.",
      terminology: [
        {
          term: "Functional Updater",
          definition:
            "Passing a callback `prev => next` to a state setter so React computes updates from the latest queued state.",
        },
        {
          term: "Dependency Array",
          definition:
            "The second argument to `useEffect` listing reactive values that trigger effect re-synchronization when changed.",
        },
        {
          term: "Cleanup Function",
          definition:
            "Function returned from `useEffect` that tears down timers, listeners, or abortable fetches before re-running or unmounting.",
        },
        {
          term: "React Strict Mode",
          definition:
            "Development-only wrapper that deliberately double-invokes renders and effects (`setup -> cleanup -> setup`) to catch impure code and missing cleanups.",
        },
      ],
      diagramSvgType: "cycle",
      diagramTitle: "React Render & Effect Synchronization Cycle",
      diagramCaption:
        "In development, Strict Mode runs an extra setup → cleanup → setup pass to verify cleanup logic.",
      diagramNodes: [
        { label: "Render", sublabel: "Compute JSX from state", tone: "blue" },
        { label: "Commit DOM", sublabel: "Apply visual changes", tone: "slate" },
        { label: "Effect Setup", sublabel: "Sync external system", tone: "cyan" },
        { label: "Cleanup", sublabel: "Abort / unsubscribe", tone: "purple" },
      ],
      realWorldExamples: [
        {
          title: "Race-Free Search Autocomplete",
          scenario:
            "The user types 're' (slow 800ms response) then quickly types 'react' (fast 150ms response).",
          explanation:
            "Without cleanup, 're' resolves *last* and overwrites 'react'. Returning `() => controller.abort()` cancels the stale 're' request cleanly.",
        },
        {
          title: "Derived Filtered List Without Extra Effect",
          scenario:
            "A beginner adds a second `filteredItems` state updated inside `useEffect` whenever `search` changes.",
          explanation:
            "Computing `const filtered = items.filter(...)` directly during render eliminates an unnecessary second render pass and keeps UI instantly consistent.",
        },
      ],
      syntaxBlock: `useEffect(() => {\n  const controller = new AbortController();\n  fetch(\`/api/search?q=\${query}\`, { signal: controller.signal })\n    .then((r) => { if (!r.ok) throw new Error(); return r.json(); })\n    .then(setResults)\n    .catch((e) => { if (e.name !== "AbortError") setError(e.message); });\n  return () => controller.abort();\n}, [query]);`,
      syntaxLanguage: "tsx",
      codeExamples: [
        {
          title: "Abortable Search With Functional State Update",
          language: "tsx",
          code: `"use client";\nimport { useEffect, useState } from "react";\n\nexport function UserSearch() {\n  const [query, setQuery] = useState("");\n  const [results, setResults] = useState<string[]>([]);\n  const [clicks, setClicks] = useState(0);\n\n  useEffect(() => {\n    if (!query.trim()) {\n      setResults([]);\n      return;\n    }\n    const controller = new AbortController();\n    fetch(\`/api/users?q=\${encodeURIComponent(query)}\`, { signal: controller.signal })\n      .then((res) => {\n        if (!res.ok) throw new Error(\`HTTP \${res.status}\`);\n        return res.json();\n      })\n      .then((data: string[]) => setResults(data))\n      .catch((err) => {\n        if (err.name !== "AbortError") console.error(err);\n      });\n    return () => controller.abort();\n  }, [query]);\n\n  return (\n    <div>\n      <input value={query} onChange={(e) => setQuery(e.target.value)} />\n      <button onClick={() => setClicks((prev) => prev + 1)}>Saved checks: {clicks}</button>\n      <ul>{results.map((name) => <li key={name}>{name}</li>)}</ul>\n    </div>\n  );\n}`,
          lineByLine: [
            {
              line: "const controller = new AbortController();",
              explanation:
                "Creates a fresh cancellation handle for this specific `query` value.",
            },
            {
              line: "if (!res.ok) throw new Error(...);",
              explanation:
                "Guards against HTTP 404/500 responses that `fetch()` does not reject automatically.",
            },
            {
              line: "return () => controller.abort();",
              explanation:
                "Cancels stale in-flight requests whenever `query` changes, on unmount, and during Strict Mode's dev cleanup check.",
            },
            {
              line: "setClicks((prev) => prev + 1)",
              explanation:
                "Uses the functional updater so rapid clicks never lose increments from stale closures.",
            },
          ],
        },
      ],
      practicalDemo:
        "Wrap a test component in `<StrictMode>`, add `console.log('setup')` and `return () => console.log('cleanup')` inside `useEffect`, and check your console in dev mode: you will see `setup -> cleanup -> setup` confirming cleanup works.",
      commonMistakes: [
        {
          mistake: "Omitting dependencies or disabling `react-hooks/exhaustive-deps` blindly",
          why: "Causes the effect to capture stale state/props and read outdated values.",
          fix: "Include all reactive dependencies, or extract non-reactive logic / use functional updaters.",
        },
        {
          mistake: "Using `useEffect` to compute derived values from props or state",
          why: "Triggers an extra redundant render cycle and risks briefly showing stale UI.",
          fix: "Compute derived values directly during render (memoize with `useMemo` only if genuinely expensive).",
        },
      ],
      debuggingGuidance: [
        "If an effect fires twice in development, check if `<StrictMode>` is enabled — that is expected dev verification, NOT a production bug. Fix cleanup instead of removing Strict Mode.",
        "If your app freezes with 'Too many re-renders', search for a `useEffect` updating a state value listed in its own dependency array without a guard condition.",
      ],
      bestPractices: [
        "Return a cleanup function from every effect that starts a timer, attaches a window listener, opens a socket, or fetches data.",
        "Prefer event handlers for user-triggered actions (like submitting a form) instead of bouncing them through `useState` + `useEffect`.",
      ],
      interviewQuestions: [
        {
          question: "Why does React Strict Mode run `useEffect` twice in development?",
          answer:
            "In development only, Strict Mode intentionally mounts, runs cleanup, and remounts components to verify that effects are resilient and properly clean up subscriptions, timers, and aborted requests. Production builds invoke effects once.",
          difficulty: "Intermediate",
        },
        {
          question: "When should you pass a function `prev => ...` to `setState`?",
          answer:
            "Whenever the next state depends on the previous state value — especially inside rapid events, loops, or async callbacks — because it guarantees React computes from the latest queued state rather than a stale closure snapshot.",
          difficulty: "Beginner",
        },
      ],
      lessonSummary:
        "`useState` manages interactive UI memory with immutable, functional updates. `useEffect` synchronizes with external systems and requires proper dependencies and cleanup — which React Strict Mode tests automatically in development.",
      practicePrompts: [
        "Build a countdown timer using `useState` and `useEffect` that clears its `setInterval` cleanly on pause and unmount.",
        "Refactor a component that derives `totalPrice` inside `useEffect` so it computes purely during render.",
      ],
      completionChecklist: [
        "I know when to use `setState(prev => ...)` instead of `setState(value)`",
        "I can write an abortable fetch with `AbortController` inside `useEffect`",
        "I can explain why Strict Mode double-invokes effects in development",
      ],
    },
    quiz: {
      slug: "quiz-react-state-effect",
      title: "React useState & useEffect Quiz",
      category: "React",
      questions: [
        {
          prompt: "Why does React `<StrictMode>` run `useEffect` setup → cleanup → setup in development?",
          options: [
            "To make development faster",
            "To catch missing cleanup functions and impure effects early",
            "Because production always runs effects twice too",
            "To bypass the dependency array",
          ],
          correctIdx: 1,
          explanation:
            "Strict Mode double-invokes effects only in development to expose bugs like un-cleaned timers, listeners, or un-aborted fetches.",
          topicTag: "Strict Mode",
        },
        {
          prompt: "What happens if you call `setCount(count + 1)` three times inside a single click handler starting from `0`?",
          options: [
            "Count becomes `3`",
            "Count becomes `1`",
            "React throws an error",
            "Count becomes `2`",
          ],
          correctIdx: 1,
          explanation:
            "All three calls read the same snapshot `count === 0` during that render. Use `setCount(prev => prev + 1)` to reach `3`.",
          topicTag: "useState",
        },
        {
          prompt: "How do you stop an outdated `fetch` inside `useEffect` from overwriting newer search results?",
          options: [
            "Wrap it in `localStorage`",
            "Create an `AbortController` and call `controller.abort()` in the cleanup function",
            "Remove the dependency array entirely",
            "Disable Strict Mode",
          ],
          correctIdx: 1,
          explanation:
            "Aborting the previous request in cleanup prevents race conditions from slower stale responses.",
          topicTag: "useEffect",
        },
      ],
    },
    assignment: {
      title: "Live GitHub Repo Search With Cleanup",
      prompt:
        "Create a React Client Component with a debounced search input that queries a public API (or mock delayed promise), cancels stale requests using `AbortController` in `useEffect` cleanup, computes result count directly during render, and survives `<StrictMode>` without warnings or duplicate calls overwriting results.",
      deliverables: [
        "`RepoSearch.tsx` component",
        "Short note explaining how cleanup handles rapid typing and Strict Mode",
      ],
      rubric: [
        "Zero derived state duplicated in `useEffect`",
        "Stale responses cannot overwrite newer query results",
        "Graceful handling of `AbortError` vs real network errors",
      ],
      estimatedMinutes: 35,
    },
  },

  {
    ...STAGE_07_META,
    slug: "react-custom-hooks-and-context",
    title: "React Custom Hooks and Context API",
    summary:
      "Extract reusable stateful logic into typed custom hooks (`use*`) and share global UI state cleanly with React Context — avoiding prop drilling and unnecessary re-renders.",
    estimatedMinutes: 45,
    difficulty: "Intermediate",
    prerequisites: ["react-usestate-and-useeffect"],
    skillTags: ["React", "Custom Hooks", "Context API", "Architecture"],
    references: [
      {
        label: "React Docs — Reusing Logic with Custom Hooks",
        url: "https://react.dev/learn/reusing-logic-with-custom-hooks",
        source: "React",
      },
      {
        label: "React Docs — useContext",
        url: "https://react.dev/reference/react/useContext",
        source: "React",
      },
      {
        label: "React Docs — Passing Data Deeply with Context",
        url: "https://react.dev/learn/passing-data-deeply-with-context",
        source: "React",
      },
    ],
    officialReferences: [
      {
        label: "React Docs — Reusing Logic with Custom Hooks",
        url: "https://react.dev/learn/reusing-logic-with-custom-hooks",
        source: "React",
        verification: "link only",
      },
      {
        label: "React Docs — useContext",
        url: "https://react.dev/reference/react/useContext",
        source: "React",
        verification: "link only",
      },
      {
        label: "React Docs — Passing Data Deeply with Context",
        url: "https://react.dev/learn/passing-data-deeply-with-context",
        source: "React",
        verification: "link only",
      },
    ],
    content: {
      introduction:
        "As React apps grow, two pain points appear fast: copying the exact same `useState`/`useEffect` logic across components, and passing a `theme` or `currentUser` prop through six intermediate layers that do not even use it (**prop drilling**). **Custom Hooks** solve logic reuse; **Context API** solves deep data sharing.",
      objectives: [
        "Design reusable, typed custom hooks following the Rules of Hooks",
        "Create a typed Context Provider paired with a guard custom hook (e.g., `useTheme()`)",
        "Prevent unnecessary consumer re-renders by splitting contexts and memoizing values",
        "Decide clearly between local state, props/composition, Context, and external stores",
      ],
      whatIsConcept:
        "A **Custom Hook** is a JavaScript function whose name starts with `use` and that calls built-in React hooks to encapsulate reusable stateful behavior. **Context** provides a subtree-wide broadcast channel so deeply nested components can read shared values without passing props through every intermediate component.",
      whyImportant:
        "Well-crafted custom hooks turn messy 200-line components into crisp readable compositions, while a guarded Context pattern eliminates silent `undefined` runtime crashes in TypeScript apps.",
      whereUsed:
        "Theme switchers, locale/i18n providers, toast notification queues, authenticated user display profiles, media-query hooks (`useMediaQuery`), and debounced input hooks (`useDebounce`).",
      beginnerExplanation:
        "A **custom hook** is like a reusable recipe card for stateful behavior: two components calling `useCounter()` each get their *own separate* bowl and ingredients (state is never shared automatically). **Context** is like building Wi-Fi for a tree of components: the `Provider` router broadcasts the signal, and any nested component calling `useTheme()` tunes right in without running cables (props) through every room.",
      intermediateExplanation:
        "The best production pattern combines both: initialize `createContext<ThemeCtx | null>(null)` and expose a `useTheme()` hook that throws a clear error if called outside `<ThemeProvider>`. That way consumers never have to write `theme?.mode` optional chaining everywhere and TypeScript automatically narrows away `null`.",
      advancedExplanation:
        "**Performance pitfall:** whenever a Context Provider's `value` object reference changes, *every* component calling `useContext` on that context re-renders — even if it reads an unchanged field. Split fast-changing values (like cursor position or form text) from slow-changing ones (like `theme` or `locale`), wrap object values in `useMemo`, and stabilize callback references with `useCallback`. For high-frequency global state, reach for external stores (Zustand, Redux Toolkit, or React Query for server state) rather than stuffing everything into one root Context.",
      terminology: [
        {
          term: "Prop Drilling",
          definition:
            "Forwarding props through multiple intermediate components solely so a deeply nested descendant can read them.",
        },
        {
          term: "Custom Hook",
          definition:
            "A function prefixed with `use` that composes React hooks to reuse stateful logic (not shared state).",
        },
        {
          term: "Context Provider",
          definition:
            "Component supplying a Context value to every descendant rendered inside its subtree.",
        },
        {
          term: "Rules of Hooks",
          definition:
            "Call hooks only at the top level of React components or custom hooks — never inside loops, conditions, or nested callbacks.",
        },
      ],
      diagramSvgType: "tree",
      diagramTitle: "Context Provider Broadcast vs Prop Drilling",
      diagramCaption:
        "Consumers read shared values directly from their nearest matching Provider without passing through unrelated middle layers.",
      diagramNodes: [
        { label: "ThemeProvider", sublabel: "Memoized context value", tone: "purple" },
        { label: "PageLayout", sublabel: "No theme prop needed", tone: "slate" },
        { label: "Header / Toggle", sublabel: "Calls useTheme()", tone: "cyan" },
        { label: "CodeBlock", sublabel: "Calls useTheme()", tone: "emerald" },
      ],
      realWorldExamples: [
        {
          title: "Reusable `useDebounce` Hook",
          scenario:
            "Both a Docs Search bar and a Course Filter table want to delay API calls by 300ms while typing.",
          explanation:
            "A single `useDebounce(value, 300)` custom hook encapsulates the `setTimeout` + cleanup once and keeps both components clean.",
        },
        {
          title: "App-Wide Toast Notifications",
          scenario:
            "Deeply nested buttons across 15 pages need to trigger a toast banner at the top-right corner.",
          explanation:
            "Splitting `ToastStateContext` from `ToastActionsContext` lets trigger buttons call `useToast().show(...)` without re-rendering when other toasts appear.",
        },
      ],
      syntaxBlock: `const ThemeContext = createContext<ThemeCtx | null>(null);\nexport function useTheme() {\n  const ctx = useContext(ThemeContext);\n  if (!ctx) throw new Error("useTheme must be used inside <ThemeProvider>");\n  return ctx;\n}`,
      syntaxLanguage: "tsx",
      codeExamples: [
        {
          title: "Typed Theme Context With Guard Hook & Memoized Value",
          language: "tsx",
          code: `"use client";\nimport { createContext, useCallback, useContext, useMemo, useState } from "react";\n\ntype Theme = "light" | "dark";\ninterface ThemeContextValue {\n  theme: Theme;\n  toggleTheme: () => void;\n}\n\nconst ThemeContext = createContext<ThemeContextValue | null>(null);\n\nexport function ThemeProvider({ children }: { children: React.ReactNode }) {\n  const [theme, setTheme] = useState<Theme>("dark");\n  const toggleTheme = useCallback(() => {\n    setTheme((prev) => (prev === "dark" ? "light" : "dark"));\n  }, []);\n\n  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);\n  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;\n}\n\nexport function useTheme() {\n  const ctx = useContext(ThemeContext);\n  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");\n  return ctx;\n}`,
          lineByLine: [
            {
              line: "createContext<ThemeContextValue | null>(null);",
              explanation:
                "Uses `null` sentinel instead of fake no-op defaults so missing providers fail loudly.",
            },
            {
              line: "const toggleTheme = useCallback(() => {",
              explanation:
                "Keeps `toggleTheme`'s identity stable across renders using the functional updater.",
            },
            {
              line: "const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);",
              explanation:
                "Prevents creating a brand-new object reference on unrelated parent re-renders.",
            },
            {
              line: 'if (!ctx) throw new Error("useTheme must be used within ThemeProvider");',
              explanation:
                "Guarantees a crystal-clear developer error and narrows TypeScript type automatically.",
            },
          ],
        },
      ],
      practicalDemo:
        "Render two separate `<CounterPanel />` components that both call a custom `useCounter()` hook. Click increment on the first panel and confirm the second stays at `0` — proving custom hooks share *logic*, not *state*.",
      commonMistakes: [
        {
          mistake: "Assuming two components calling the same custom hook share state",
          why: "Each hook call registers independent state slots inside its calling component's fiber.",
          fix: "Lift shared state to a common parent or provide it via Context when components must stay in sync.",
        },
        {
          mistake: "Stuffing fast-changing data and API caches into one giant AppContext",
          why: "Every single update re-renders every consumer anywhere under the provider.",
          fix: "Split contexts by update frequency or use dedicated server-state/client-state tools (TanStack Query, Zustand).",
        },
      ],
      debuggingGuidance: [
        "When seeing 'Invalid hook call' or 'Rendered more hooks than during the previous render', verify the hook name starts with `use` and is never called conditionally.",
        "If `useTheme()` throws outside provider during unit tests, wrap the component under test in `<ThemeProvider>`.",
      ],
      bestPractices: [
        "Try simple component composition (passing `children` JSX) before reaching for Context just to avoid 1-2 levels of props.",
        "Always export a guard custom hook alongside every Context so consumers never import the raw Context directly.",
      ],
      interviewQuestions: [
        {
          question: "Do custom hooks share state between components?",
          answer:
            "No. Custom hooks share stateful *logic* only. Each component invoking the hook gets completely isolated state and effects unless you explicitly lift state up or back it with Context or an external store.",
          difficulty: "Beginner",
        },
        {
          question: "How do you prevent excessive re-renders with React Context?",
          answer:
            "Memoize the Provider's `value` object with `useMemo`, stabilize callbacks with `useCallback`, split state from dispatch actions into separate contexts, and keep high-frequency state out of global root contexts.",
          difficulty: "Intermediate",
        },
      ],
      lessonSummary:
        "Custom hooks package reusable stateful logic cleanly, while Context broadcasts shared subtree state without prop drilling. Pair every Context with a guard hook, memoize values, and split frequently updated state for snappy apps.",
      practicePrompts: [
        "Write a `useDebounce<T>(value: T, delayMs: number): T` custom hook in TypeScript.",
        "Split `ThemeContext` into `ThemeStateContext` and `ThemeToggleContext` and verify a toggle-only button avoids extra re-renders.",
      ],
      completionChecklist: [
        "I know custom hooks share logic, not state",
        "I can write a typed Context Provider paired with a guard `use*` hook",
        "I understand how memoization and splitting contexts reduce re-renders",
      ],
    },
    quiz: {
      slug: "quiz-react-hooks-context",
      title: "Custom Hooks & Context API Quiz",
      category: "React",
      questions: [
        {
          prompt: "If Component A and Component B both call `useCounter()`, what happens when A increments?",
          options: [
            "Both A and B increment together",
            "Only Component A increments; each call has isolated state",
            "React throws a conflict error",
            "Component B unmounts",
          ],
          correctIdx: 1,
          explanation:
            "Custom hooks reuse logic, not state instances. Each component owns its own state.",
          topicTag: "Custom Hooks",
        },
        {
          prompt: "Why do teams pair `createContext<T | null>(null)` with a custom `useMyContext()` hook?",
          options: [
            "To avoid writing JSX",
            "To fail loudly if used outside the Provider and narrow out `null` in TypeScript",
            "To make state persist in `localStorage`",
            "To bypass React Strict Mode",
          ],
          correctIdx: 1,
          explanation:
            "Checking `if (!ctx) throw new Error(...)` catches wiring bugs immediately and eliminates optional chaining in consumers.",
          topicTag: "Context API",
        },
        {
          prompt: "What happens when a Context Provider passes an un-memoized inline object `value={{ a, b }}` and re-renders?",
          options: [
            "Nothing — React deep-compares objects automatically",
            "All consumers of that Context re-render because the object reference changed",
            "Only the root layout re-renders",
            "Context caches the first render forever",
          ],
          correctIdx: 1,
          explanation:
            "React compares Context values by reference (`Object.is`). Inline objects create a new reference every render unless memoized.",
          topicTag: "Performance",
        },
      ],
    },
    assignment: {
      title: "Custom Hook + Toast Notification Provider",
      prompt:
        "Build (1) a typed `useDebounce<T>(value, delay)` hook and (2) a `ToastProvider` + `useToast()` hook using split state/dispatch contexts so components can push dismissible alerts without prop drilling.",
      deliverables: [
        "`useDebounce.ts`",
        "`ToastContext.tsx` with guard hook and demo page",
      ],
      rubric: [
        "Guard hook throws a descriptive error when rendered outside `<ToastProvider>`",
        "`useDebounce` clears its pending timeout cleanly in `useEffect` cleanup",
        "Dispatch context value is memoized cleanly",
      ],
      estimatedMinutes: 35,
    },
  },

  {
    ...STAGE_07_META,
    slug: "react-forms-and-zod-validation",
    title: "React Forms and Zod Validation",
    summary:
      "Build accessible controlled and uncontrolled React forms, validate payloads with type-safe Zod schemas, infer TypeScript types automatically, and surface clear field-level errors.",
    estimatedMinutes: 45,
    difficulty: "Intermediate",
    prerequisites: ["react-usestate-and-useeffect", "typescript-fundamentals"],
    skillTags: ["React", "Forms", "Zod", "Validation", "Accessibility"],
    references: [
      {
        label: "React Docs — <form> Component",
        url: "https://react.dev/reference/react-dom/components/form",
        source: "React",
      },
      {
        label: "Zod Official Documentation",
        url: "https://zod.dev/",
        source: "Zod",
      },
    ],
    officialReferences: [
      {
        label: "React Docs — <form> Component",
        url: "https://react.dev/reference/react-dom/components/form",
        source: "React",
        verification: "link only",
      },
      {
        label: "Zod Official Documentation",
        url: "https://zod.dev/",
        source: "Zod",
        verification: "link only",
      },
    ],
    content: {
      introduction:
        "TypeScript checks types at *compile time*, not when a real user types `'abc'` into an age input or hits your API directly with `curl`. Pairing React forms with **Zod** gives you one single schema that validates user input at *runtime* and infers your exact TypeScript type automatically.",
      objectives: [
        "Compare controlled inputs vs native `FormData` uncontrolled submissions",
        "Define reusable Zod schemas with `.safeParse()`, `.refine()`, and `z.infer`",
        "Display accessible field-level errors linked via `htmlFor`, `id`, and `aria-describedby`",
        "Remember that client-side validation is UX — server-side validation is security",
      ],
      whatIsConcept:
        "**Controlled inputs** store every keystroke in React state (`value` + `onChange`). **Uncontrolled forms** let the DOM hold input values and read them via `FormData` on submit. **Zod** is a TypeScript-first schema validation library that parses unknown data safely into typed objects or structured error maps.",
      whyImportant:
        "Hand-writing fragile `if (!email.includes('@'))` checks in both frontend and backend drifts out of sync fast. Sharing a Zod schema keeps UI feedback, API payloads, and TypeScript types 100% aligned.",
      whereUsed:
        "Signup/login forms, checkout flows, profile editors, onboarding wizards, search filter bars, and REST/Server Action payload guards.",
      beginnerExplanation:
        "Think of a **Zod schema** as a strict airport checkpoint checklist: 'must have a valid email, a password of at least 8 characters, and matching confirm password.' Calling `schema.safeParse(data)` never crashes your app — it hands back either `{ success: true, data }` (clean passenger!) or `{ success: false, error }` with exact messages for each field.",
      intermediateExplanation:
        "Prefer `.safeParse()` over `.parse()` in UI forms so invalid inputs return a structured result instead of throwing exceptions. Extract field messages cleanly with `result.error.flatten().fieldErrors`. Always wire `<label htmlFor='email'>`, `aria-invalid={Boolean(errors.email)}`, and `aria-describedby='email-error'` for accessibility.",
      advancedExplanation:
        "For complex multi-step forms with dozens of fields, libraries like React Hook Form avoid re-rendering the whole form on every keystroke by keeping inputs uncontrolled under the hood while integrating Zod via `@hookform/resolvers/zod`. Watch out for HTML form quirks: every `<input>` value arrives in `FormData` as a `string`, so numeric fields need `z.coerce.number().int().min(1)`. And **never rely on client validation alone** — always re-run the same Zod schema on the server.",
      terminology: [
        {
          term: "Controlled Component",
          definition:
            "Form input whose displayed value is driven strictly by React state and updated through `onChange`.",
        },
        {
          term: "z.infer<typeof Schema>",
          definition:
            "TypeScript utility extracting the exact static type produced by a Zod schema so types never duplicate.",
        },
        {
          term: "safeParse()",
          definition:
            "Zod method returning a discriminated union (`{ success: true, data }` or `{ success: false, error }`) without throwing.",
        },
        {
          term: "z.coerce",
          definition:
            "Zod helper that coerces raw string inputs (like `'42'` from `FormData`) into numbers/booleans/dates before validating.",
        },
      ],
      diagramSvgType: "flow",
      diagramTitle: "Shared Zod Validation Flow",
      diagramCaption:
        "One schema powers instant UI errors, inferred TypeScript types, and strict server verification.",
      diagramNodes: [
        { label: "Form Input", sublabel: "FormData / state", tone: "slate" },
        { label: "Zod Schema", sublabel: "safeParse(raw)", tone: "blue" },
        { label: "fieldErrors", sublabel: "Accessible inline UI", tone: "purple" },
        { label: "Server Re-check", sublabel: "Security boundary", tone: "emerald" },
      ],
      realWorldExamples: [
        {
          title: "Password Confirmation Rule",
          scenario:
            "A registration form must verify `password` meets length rules AND matches `confirmPassword`.",
          explanation:
            "Chaining `.refine(d => d.password === d.confirmPassword, { path: ['confirmPassword'], message: 'Passwords must match' })` attaches the error right to the confirmation field.",
        },
        {
          title: "Numeric Quantity Input From FormData",
          scenario:
            "An order form reads `formData.get('qty')`, which returns the string `'3'`, causing `z.number()` to fail.",
          explanation:
            "Using `z.coerce.number().int().positive()` converts `'3'` to `3` safely before enforcing integer bounds.",
        },
      ],
      syntaxBlock: `const SignupSchema = z.object({\n  email: z.string().trim().email("Enter a valid email"),\n  age: z.coerce.number().int().min(13, "Must be 13+"),\n});\ntype SignupInput = z.infer<typeof SignupSchema>;`,
      syntaxLanguage: "ts",
      codeExamples: [
        {
          title: "Accessible FormData Submit Handler With Zod safeParse",
          language: "tsx",
          code: `"use client";\nimport { useState } from "react";\nimport { z } from "zod";\n\nconst RegisterSchema = z.object({\n  name: z.string().trim().min(2, "Name needs at least 2 characters"),\n  email: z.string().trim().email("Enter a valid email address"),\n});\n\ntype FieldErrors = Partial<Record<keyof z.infer<typeof RegisterSchema>, string[]>>;\n\nexport function RegisterForm() {\n  const [errors, setErrors] = useState<FieldErrors>({});\n\n  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {\n    e.preventDefault();\n    const raw = Object.fromEntries(new FormData(e.currentTarget));\n    const parsed = RegisterSchema.safeParse(raw);\n    if (!parsed.success) {\n      setErrors(parsed.error.flatten().fieldErrors);\n      return;\n    }\n    setErrors({});\n    console.log("Valid payload:", parsed.data);\n  }\n\n  return (\n    <form onSubmit={handleSubmit} noValidate>\n      <label htmlFor="email">Email</label>\n      <input id="email" name="email" type="email" aria-invalid={!!errors.email} aria-describedby="email-err" />\n      {errors.email && <p id="email-err" role="alert">{errors.email[0]}</p>}\n      <button type="submit">Create account</button>\n    </form>\n  );\n}`,
          lineByLine: [
            {
              line: "const RegisterSchema = z.object({ ... });",
              explanation:
                "Defines runtime validation rules and trims whitespace automatically before checking length/email.",
            },
            {
              line: "const raw = Object.fromEntries(new FormData(e.currentTarget));",
              explanation:
                "Reads all named inputs without wiring separate `useState` handlers for every keystroke.",
            },
            {
              line: "setErrors(parsed.error.flatten().fieldErrors);",
              explanation:
                "Maps Zod issues cleanly into `{ name?: string[], email?: string[] }` for inline error display.",
            },
            {
              line: 'aria-invalid={!!errors.email} aria-describedby="email-err"',
              explanation:
                "Announces field errors properly to screen readers alongside `role='alert'`.",
            },
          ],
        },
      ],
      practicalDemo:
        "Submit the form above with `' '` (spaces only) in `name` and `'not-an-email'` in `email`. Watch how `.trim()` catches whitespace-only input and `flatten().fieldErrors` highlights each field precisely.",
      commonMistakes: [
        {
          mistake: "Skipping server-side validation because the React form already uses Zod",
          why: "Anyone can bypass browser JS via DevTools, `curl`, or Postman and send malformed data directly to your API.",
          fix: "Import and run the exact same Zod schema on the backend route handler or Server Action.",
        },
        {
          mistake: "Using `z.number()` on raw `FormData` fields without coercion",
          why: "`FormData` values are strings (or `File`), so `z.number()` rejects `'25'`.",
          fix: "Use `z.coerce.number()` (and watch out that empty string `''` coerces to `0`, so validate `.min(1)` or preprocess empty strings).",
        },
      ],
      debuggingGuidance: [
        "If `errors` renders nothing, check that every `<input>` has a `name` attribute matching the exact key inside `z.object({ ... })`.",
        "Log `parsed.error.flatten()` during debugging to inspect both `fieldErrors` and cross-field `formErrors`.",
      ],
      bestPractices: [
        "Place shared Zod schemas in a neutral module (`src/lib/schemas/`) so client forms and server handlers share one source of truth.",
        "Disable double submissions while submitting and connect every error message with `aria-describedby` + `role='alert'`.",
      ],
      interviewQuestions: [
        {
          question: "When should you use Zod `safeParse` vs `parse`?",
          answer:
            "`safeParse` returns a discriminated result object (`{ success, data | error }`) ideal for form UI and expected user input mistakes. `parse` throws a `ZodError` exception, which fits startup environment config checks or `try/catch` pipelines.",
          difficulty: "Beginner",
        },
        {
          question: "Why does `z.infer` reduce bugs in full-stack TypeScript apps?",
          answer:
            "It generates static TypeScript types straight from the runtime validation schema. Changing a field rule updates both runtime validation and compile-time types automatically, eliminating drift.",
          difficulty: "Intermediate",
        },
      ],
      lessonSummary:
        "Combine React's `FormData` or controlled inputs with Zod schemas to get single-source runtime validation and inferred TypeScript types. Always expose accessible field errors and re-validate every payload on the server.",
      practicePrompts: [
        "Extend `RegisterSchema` with `password` and `confirmPassword` plus a `.refine()` rule verifying they match.",
        "Add a `role` field restricted to `z.enum(['student', 'mentor'])` and render accessible inline validation feedback.",
      ],
      completionChecklist: [
        "I can validate form data with Zod `safeParse()` and `flatten().fieldErrors`",
        "I derive TypeScript types via `z.infer<typeof Schema>`",
        "I link error messages accessibly and always re-validate on the server",
      ],
    },
    quiz: {
      slug: "quiz-react-forms-zod",
      title: "React Forms & Zod Validation Quiz",
      category: "React",
      questions: [
        {
          prompt: "What does `z.infer<typeof UserSchema>` give you?",
          options: [
            "A runtime database migration",
            "The static TypeScript type matching `UserSchema`'s validated output",
            "An automatic HTML `<form>` component",
            "A CSRF token",
          ],
          correctIdx: 1,
          explanation:
            "`z.infer` derives the exact TypeScript type from your Zod schema so types stay synchronized with runtime validation.",
          topicTag: "Zod",
        },
        {
          prompt: "Why does a React form validated with Zod STILL need validation on the server?",
          options: [
            "Zod only works in Chrome",
            "Client validation can always be bypassed with direct HTTP requests like `curl`",
            "Server validation makes CSS load faster",
            "`FormData` deletes fields automatically",
          ],
          correctIdx: 1,
          explanation:
            "Client validation improves UX; server validation is the real security and data-integrity boundary.",
          topicTag: "Security",
        },
        {
          prompt: "Which method returns `{ success: false, error }` instead of throwing on invalid input?",
          options: ["schema.parse()", "schema.safeParse()", "schema.assert()", "schema.throw()"],
          correctIdx: 1,
          explanation:
            "`safeParse()` returns a typed discriminated union so UI forms handle errors cleanly without exceptions.",
          topicTag: "Zod",
        },
      ],
    },
    assignment: {
      title: "Profile Settings Form With Shared Zod Schema",
      prompt:
        "Create a shared `src/lib/schemas/profile.ts` Zod schema validating `username` (alphanumeric, 3-20 chars), `bio` (max 160 chars), `website` (optional valid URL or empty string), and `age` (`z.coerce.number().int().min(13)`). Build a React form displaying accessible inline errors per field.",
      deliverables: [
        "`profile.ts` schema exporting both `ProfileSchema` and `ProfileInput` type",
        "`ProfileForm.tsx` with `label`, `aria-invalid`, and `aria-describedby`",
      ],
      rubric: [
        "Empty optional `website` succeeds cleanly instead of failing URL validation",
        "Handles non-numeric `age` strings clearly",
        "No duplicated manual TypeScript interface",
      ],
      estimatedMinutes: 30,
    },
  },

  {
    ...STAGE_07_META,
    slug: "typescript-fundamentals",
    title: "TypeScript Fundamentals",
    summary:
      "Write safer JavaScript with static type annotations, interfaces vs type aliases, union types, narrowing, generics, and `unknown` instead of `any`.",
    estimatedMinutes: 50,
    difficulty: "Intermediate",
    prerequisites: ["js-oop-and-functional-programming"],
    skillTags: ["TypeScript", "Types", "Generics", "Narrowing", "Frontend"],
    references: [
      {
        label: "TypeScript Handbook — Intro",
        url: "https://www.typescriptlang.org/docs/handbook/intro.html",
        source: "TypeScript",
      },
      {
        label: "TypeScript Handbook — Narrowing",
        url: "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
        source: "TypeScript",
      },
    ],
    officialReferences: [
      {
        label: "TypeScript Handbook — Intro",
        url: "https://www.typescriptlang.org/docs/handbook/intro.html",
        source: "TypeScript",
        verification: "link only",
      },
      {
        label: "TypeScript Handbook — Narrowing",
        url: "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
        source: "TypeScript",
        verification: "link only",
      },
    ],
    content: {
      introduction:
        "**TypeScript** adds a structural static type system on top of JavaScript, catching misspelled property names, missing `null` checks, and mismatched API contracts *inside your editor* before a user ever hits a bug in production.",
      objectives: [
        "Annotate variables, functions, objects, and React props cleanly while leveraging type inference",
        "Model finite states precisely using discriminated union types",
        "Replace unsafe `any` with `unknown` + runtime type narrowing",
        "Write reusable generic functions and utility types (`Partial`, `Pick`, `Omit`)",
      ],
      whatIsConcept:
        "TypeScript is a **compile-time superset** of JavaScript. The compiler (`tsc`) checks types and then erases all type syntax to emit plain JavaScript — meaning types add **zero runtime overhead**.",
      whyImportant:
        "Nearly every production React, Next.js, and modern Node.js codebase uses TypeScript. Good types act as living documentation, supercharge IDE autocomplete, and turn dangerous refactors into confident compiler-checked edits.",
      whereUsed:
        "React component props, Next.js App Router pages/actions, API client DTOs, Prisma database models, Zod schemas, and shared monorepo packages.",
      beginnerExplanation:
        "Think of TypeScript as sticky labels on moving boxes: JavaScript lets you throw anything inside any box and only discover a broken plate when you unpack at runtime. TypeScript checks every label right before the truck leaves so mismatches are caught immediately in VS Code.",
      intermediateExplanation:
        "TypeScript uses **structural typing** ('duck typing'): if an object has the required properties with matching types, it satisfies the interface regardless of its class name. Use **discriminated unions** (like `{ status: 'loading' } | { status: 'error'; message: string } | { status: 'ok'; data: T }`) to make impossible UI states unrepresentable. Prefer `unknown` over `any` for external JSON so the compiler forces you to narrow or validate before accessing properties.",
      advancedExplanation:
        "Enable `\"strict\": true` (and consider `noUncheckedIndexedAccess: true`) in `tsconfig.json`. **Generics** (`function wrap<T>(value: T): { value: T }`) preserve exact caller types instead of erasing them to `any`. Remember **type erasure**: writing `data as User` does NOT validate `data` at runtime — it merely silences the compiler. Pair TypeScript with runtime validators (like Zod) at every API, form, and `JSON.parse` boundary.",
      terminology: [
        {
          term: "Type Narrowing",
          definition:
            "Refining a broad type (like `string | null` or `unknown`) into a specific type using checks like `typeof`, `in`, or `if (x)`.",
        },
        {
          term: "Discriminated Union",
          definition:
            "Union of object types sharing a literal tag property (e.g., `status: 'ok' | 'error'`) enabling exhaustive narrowing.",
        },
        {
          term: "Generics (<T>)",
          definition:
            "Type parameters letting functions, hooks, and interfaces work safely across many concrete types.",
        },
        {
          term: "Type Erasure",
          definition:
            "Fact that TypeScript removes all type annotations during compilation; no types exist automatically at runtime.",
        },
      ],
      diagramSvgType: "flow",
      diagramTitle: "TypeScript Compile-Time Safety Pipeline",
      diagramCaption:
        "Static types catch defects before bundling and compile away to clean zero-overhead JavaScript.",
      diagramNodes: [
        { label: ".ts / .tsx Source", sublabel: "Types + generics", tone: "blue" },
        { label: "tsc Strict Check", sublabel: "Narrowing & contracts", tone: "purple" },
        { label: "Type Erasure", sublabel: "Strip annotations", tone: "slate" },
        { label: "Plain JS Output", sublabel: "Runs in browser/Node", tone: "emerald" },
      ],
      realWorldExamples: [
        {
          title: "Eliminating Impossible Loading States",
          scenario:
            "Using separate booleans `{ isLoading, isError, data }` accidentally allows both `isLoading: true` and `isError: true` simultaneously.",
          explanation:
            "A discriminated union `{ state: 'idle' } | { state: 'loading' } | { state: 'success'; data: Lesson[] } | { state: 'error'; message: string }` enforces mutually exclusive states at compile time.",
        },
        {
          title: "Safe Error Handling in Catch Blocks",
          scenario:
            "Inside `catch (err)`, accessing `err.message` throws if someone ran `throw 'boom'`.",
          explanation:
            "TypeScript types `err` as `unknown` under `useUnknownInCatchVariables`. Narrowing `err instanceof Error ? err.message : String(err)` guarantees safe access.",
        },
      ],
      syntaxBlock: `type ApiState<T> =\n  | { status: "loading" }\n  | { status: "error"; message: string }\n  | { status: "success"; data: T };\n\nfunction getErrorMessage(err: unknown): string {\n  return err instanceof Error ? err.message : "Unknown error";\n}`,
      syntaxLanguage: "ts",
      codeExamples: [
        {
          title: "Generic Lookup + Discriminated Union Narrowing",
          language: "ts",
          code: `interface Course {\n  id: string;\n  title: string;\n  minutes: number;\n}\n\ntype LoadResult<T> =\n  | { ok: true; data: T }\n  | { ok: false; error: string };\n\nfunction firstItem<T>(items: readonly T[]): T | undefined {\n  return items[0];\n}\n\nfunction renderSummary(result: LoadResult<Course[]>): string {\n  if (!result.ok) {\n    return \`Error: \${result.error}\`;\n  }\n  const first = firstItem(result.data);\n  return first ? \`\${first.title} (\${first.minutes}m)\` : "No courses";\n}\n\nconsole.log(renderSummary({ ok: true, data: [{ id: "1", title: "TS Basics", minutes: 50 }] }));`,
          lineByLine: [
            {
              line: "type LoadResult<T> = { ok: true; data: T } | { ok: false; error: string };",
              explanation:
                "Creates a reusable generic discriminated union guaranteeing `data` exists only when `ok` is `true`.",
            },
            {
              line: "function firstItem<T>(items: readonly T[]): T | undefined",
              explanation:
                "Preserves the caller's element type while accurately modeling that empty arrays return `undefined`.",
            },
            {
              line: "if (!result.ok) return ...",
              explanation:
                "TypeScript narrows `result` inside the `if` to the error branch, and below it to `{ ok: true; data: Course[] }`.",
            },
          ],
        },
      ],
      practicalDemo:
        "Delete the `if (!result.ok)` guard in your editor (or TS Playground) and hover over `result.data` — TypeScript immediately explains why `data` does not exist on `{ ok: false; error: string }`.",
      commonMistakes: [
        {
          mistake: "Using `any` or blind `as MyType` assertions to silence compiler errors",
          why: "Disables type safety and hides runtime crashes when real API data deviates from expectations.",
          fix: "Use `unknown` with narrowing checks or validate untrusted data with Zod.",
        },
        {
          mistake: "Over-annotating obvious inferred variables (`const count: number = 0;`)",
          why: "Adds visual noise without improving safety.",
          fix: "Let inference handle obvious locals; focus explicit annotations on function parameters, exported APIs, and component props.",
        },
      ],
      debuggingGuidance: [
        "Read TypeScript errors from the **bottom line up** — the deepest mismatch usually points straight to the exact offending property.",
        "Run `npx tsc --noEmit` from the terminal to check the entire project's types without emitting build files.",
      ],
      bestPractices: [
        "Keep `\"strict\": true` enabled in every project and use `interface` or `type` consistently across your team.",
        "Leverage built-in utility types (`Partial<T>`, `Pick<T, K>`, `Omit<T, K>`, `Record<K, V>`) instead of copying interfaces manually.",
      ],
      interviewQuestions: [
        {
          question: "What is the difference between `any` and `unknown`?",
          answer:
            "`any` turns off type checking completely — you can call anything on it without errors. `unknown` is type-safe: it accepts any value, but forces you to narrow its type (e.g., `typeof`, `instanceof`, or Zod) before using it.",
          difficulty: "Beginner",
        },
        {
          question: "Does TypeScript validate API JSON responses at runtime?",
          answer:
            "No. TypeScript types are erased completely during compilation. To validate external JSON payloads at runtime, pair TypeScript with a schema validator like Zod.",
          difficulty: "Intermediate",
        },
      ],
      lessonSummary:
        "TypeScript catches structural bugs at compile time with zero runtime overhead. Embrace strict mode, discriminated unions, `unknown` narrowing, and generics — and pair with Zod wherever external untrusted data enters.",
      practicePrompts: [
        "Write a generic `groupBy<T, K extends string>(items: T[], getKey: (item: T) => K): Record<K, T[]>` function.",
        "Model a payment flow (`idle`, `processing`, `succeeded`, `failed`) as a discriminated union and handle all branches exhaustively.",
      ],
      completionChecklist: [
        "I know why `unknown` is safer than `any`",
        "I can write a discriminated union and narrow it cleanly",
        "I remember TypeScript types disappear at runtime",
      ],
    },
    quiz: {
      slug: "quiz-typescript-fundamentals",
      title: "TypeScript Fundamentals Quiz",
      category: "TypeScript",
      questions: [
        {
          prompt: "Which type accepts any value safely while forcing you to narrow it before use?",
          options: ["any", "unknown", "never", "object"],
          correctIdx: 1,
          explanation:
            "`unknown` requires explicit type narrowing (`typeof`, `instanceof`, or schema validation) before property access.",
          topicTag: "Type Safety",
        },
        {
          prompt: "What happens to TypeScript `interface` and `type` definitions when compiled to JavaScript?",
          options: [
            "They turn into runtime validation checks",
            "They are erased completely (zero runtime overhead)",
            "They become global `window` objects",
            "They are stored in `localStorage`",
          ],
          correctIdx: 1,
          explanation:
            "TypeScript performs compile-time checks only and strips all type annotations from emitted JavaScript.",
          topicTag: "Type Erasure",
        },
        {
          prompt: "What makes a discriminated union powerful for UI states?",
          options: [
            "It lets every field be `any`",
            "A shared literal tag (like `status`) lets TypeScript prevent impossible state combinations",
            "It runs faster on GPUs",
            "It eliminates CSS",
          ],
          correctIdx: 1,
          explanation:
            "Discriminated unions enforce mutually exclusive state shapes and enable clean exhaustive narrowing.",
          topicTag: "Unions",
        },
      ],
    },
    assignment: {
      title: "Type-Safe API Result Helper Library",
      prompt:
        "Create a strict TypeScript file (`api-types.ts`) defining a generic `Result<T, E>` discriminated union, a `safeFetchJson<T>(url, validator)` wrapper taking a runtime parser `(raw: unknown) => T`, and a `formatError(err: unknown): string` helper.",
      deliverables: [
        "`api-types.ts` passing `tsc --noEmit --strict`",
        "Small driver checking both success and invalid-response branches",
      ],
      rubric: [
        "Zero `any` annotations anywhere in the file",
        "Checks `res.ok` before parsing JSON",
        "Clean narrowing inside `catch (err: unknown)`",
      ],
      estimatedMinutes: 30,
    },
  },

  {
    ...STAGE_07_META,
    slug: "nextjs-app-router",
    title: "Next.js App Router",
    summary:
      "Architect modern React apps with file-system routing, nested layouts, dynamic segments, `loading.tsx`/`error.tsx` boundaries, and Server vs Client Component boundaries.",
    estimatedMinutes: 50,
    difficulty: "Intermediate",
    prerequisites: ["react-components-props-and-state", "typescript-fundamentals"],
    skillTags: ["Next.js", "App Router", "RSC", "Routing", "SSR"],
    references: [
      {
        label: "Next.js Docs — App Router",
        url: "https://nextjs.org/docs/app",
        source: "Next.js",
      },
      {
        label: "Next.js Docs — Layouts and Pages",
        url: "https://nextjs.org/docs/app/getting-started/layouts-and-pages",
        source: "Next.js",
      },
      {
        label: "Next.js Docs — Server and Client Components",
        url: "https://nextjs.org/docs/app/getting-started/server-and-client-components",
        source: "Next.js",
      },
    ],
    officialReferences: [
      {
        label: "Next.js Docs — App Router",
        url: "https://nextjs.org/docs/app",
        source: "Next.js",
        verification: "link only",
      },
      {
        label: "Next.js Docs — Layouts and Pages",
        url: "https://nextjs.org/docs/app/getting-started/layouts-and-pages",
        source: "Next.js",
        verification: "link only",
      },
      {
        label: "Next.js Docs — Server and Client Components",
        url: "https://nextjs.org/docs/app/getting-started/server-and-client-components",
        source: "Next.js",
        verification: "link only",
      },
    ],
    content: {
      introduction:
        "The **Next.js App Router** (`app/` directory) turns your folder structure into a full-stack web architecture: nested shared layouts, instant streaming fallbacks, automatic error boundaries, and **React Server Components (RSC)** that query databases securely with zero extra client JavaScript.",
      objectives: [
        "Map nested folders, dynamic routes (`[slug]`), and route groups (`(marketing)`) to URLs",
        "Use special App Router files: `page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, and `not-found.tsx`",
        "Draw clean Server Component vs `'use client'` boundaries to minimize JS bundles",
        "Avoid exposing server-only secrets across the client serialization boundary",
      ],
      whatIsConcept:
        "In the App Router, folders define URL segments and reserved filenames define UI behavior: **`page.tsx`** renders the route itself, **`layout.tsx`** wraps child routes and preserves state across navigations, **`loading.tsx`** shows a Suspense fallback while streaming, and **`error.tsx`** catches runtime failures. Every component defaults to a **Server Component** unless opted into **`'use client'`**.",
      whyImportant:
        "Shipping heavy data-fetching code and database SDKs to browsers slows apps and leaks secrets. Keeping data fetching and layout shells on the server while placing `'use client'` only on interactive leaf widgets gives you fast initial loads, strong SEO, and simpler security.",
      whereUsed:
        "SaaS dashboards, e-commerce catalogs, documentation platforms, learning apps (including DEVPATH), and SEO-critical marketing sites.",
      beginnerExplanation:
        "Think of `app/` like your website's folder map: `app/courses/page.tsx` becomes `/courses`, and `app/courses/[slug]/page.tsx` handles `/courses/react` or `/courses/sql`. A `layout.tsx` is the picture frame (navbar + sidebar) that stays steady while only the photo inside (`page.tsx`) swaps when you click links.",
      intermediateExplanation:
        "Use **route groups** like `(dashboard)` to organize layouts without adding `dashboard` to the URL path. Remember **`error.tsx` must be a Client Component** (`'use client'`) because it provides interactive recovery via `reset()`. Use Next.js `<Link href='/...'>` for fast client-side navigation and prefetching. In Next.js 15+, note that `params` and `searchParams` passed to pages are **Promises** (`const { slug } = await params`).",
      advancedExplanation:
        "The `'use client'` directive marks a **network/module boundary**: anything imported inside a Client Component becomes part of the browser bundle. However, you *can* pass Server Components as `children` *into* a Client Component wrapper (the 'donut pattern') so the server subtree never gets bundled for the client! Also serialize only safe minimal DTO props across the Server -> Client boundary — never pass full Prisma user records containing `passwordHash` or internal tokens.",
      terminology: [
        {
          term: "Server Component (RSC)",
          definition:
            "Default App Router component executed exclusively on the server; supports `async/await` DB queries and ships zero component JS to browsers.",
        },
        {
          term: "Client Boundary ('use client')",
          definition:
            "Directive opting a module and its imports into browser execution for state, effects, and event handlers.",
        },
        {
          term: "Route Group",
          definition:
            "Folder wrapped in parentheses like `(auth)` that shares layouts/organization without appearing in the URL.",
        },
        {
          term: "Dynamic Segment",
          definition:
            "Bracketed folder like `[slug]` matching variable URL segments passed via `params`.",
        },
      ],
      diagramSvgType: "tree",
      diagramTitle: "App Router Nesting & Component Boundary",
      diagramCaption:
        "Shared layouts and DB queries stay on the server; only interactive leaf islands opt into `'use client'`.",
      diagramNodes: [
        { label: "app/layout.tsx", sublabel: "Root shell (Server)", tone: "purple" },
        { label: "courses/[slug]/page.tsx", sublabel: "await params + DB query", tone: "blue" },
        { label: "loading.tsx / error.tsx", sublabel: "Streaming & recovery", tone: "slate" },
        { label: "BookmarkBtn.tsx", sublabel: "'use client' island", tone: "cyan" },
      ],
      realWorldExamples: [
        {
          title: "Preserving Sidebar Scroll Across Pages",
          scenario:
            "A user navigates between Lesson 1, Lesson 2, and Lesson 3 in a long course sidebar.",
          explanation:
            "Because the sidebar lives in `courses/layout.tsx`, Next.js swaps only `page.tsx` while preserving the sidebar's DOM and scroll position.",
        },
        {
          title: "Donut Pattern for Client Modal/Tabs",
          scenario:
            "An interactive `ClientTabs` component needs to display rich database-fetched markdown rendered on the server.",
          explanation:
            "Passing the Server Component JSX via `children` keeps heavy markdown parsing on the server while tabs stay interactive in the browser.",
        },
      ],
      syntaxBlock: `// app/courses/[slug]/page.tsx (Server Component)\nimport { notFound } from "next/navigation";\nexport default async function CoursePage({ params }: { params: Promise<{ slug: string }> }) {\n  const { slug } = await params;\n  const course = await getCourse(slug);\n  if (!course) notFound();\n  return <article><h1>{course.title}</h1></article>;\n}`,
      syntaxLanguage: "tsx",
      codeExamples: [
        {
          title: "Server Page Passing Safe Minimal Props to Client Leaf",
          language: "tsx",
          code: `// app/lessons/[slug]/page.tsx\nimport { notFound } from "next/navigation";\nimport { BookmarkToggle } from "@/components/BookmarkToggle";\n\ninterface PageProps {\n  params: Promise<{ slug: string }>;\n}\n\nexport default async function LessonPage({ params }: PageProps) {\n  const { slug } = await params;\n  const lesson = await getLessonBySlug(slug);\n  if (!lesson) notFound();\n\n  return (\n    <main>\n      <h1>{lesson.title}</h1>\n      <p>{lesson.summary}</p>\n      <BookmarkToggle lessonId={lesson.id} initialSaved={lesson.isBookmarked} />\n    </main>\n  );\n}\n\nasync function getLessonBySlug(slug: string) {\n  // Server-only database query (never sent to browser bundle)\n  return { id: "1", slug, title: "App Router", summary: "RSC basics", isBookmarked: false };\n}`,
          lineByLine: [
            {
              line: "params: Promise<{ slug: string }>",
              explanation:
                "Matches Next.js 15+ async route params convention so `slug` is awaited cleanly.",
            },
            {
              line: "if (!lesson) notFound();",
              explanation:
                "Triggers the nearest `not-found.tsx` boundary and sends an HTTP 404 status.",
            },
            {
              line: "<BookmarkToggle lessonId={lesson.id} initialSaved={lesson.isBookmarked} />",
              explanation:
                "Passes only serializable minimal props across the boundary to the small `'use client'` button.",
            },
          ],
        },
      ],
      practicalDemo:
        "Inspect the browser **View Page Source** on a Next.js App Router page: notice the full `<h1>` and lesson text are already present in the raw HTML from the Server Component before any JavaScript executes.",
      commonMistakes: [
        {
          mistake: "Adding `'use client'` to top-level `layout.tsx` or `page.tsx` unnecessarily",
          why: "Prevents direct server DB access and forces large subtrees into the client JS bundle.",
          fix: "Keep pages and layouts as Server Components and move `'use client'` down to small interactive leaves.",
        },
        {
          mistake: "Passing full database records (including `passwordHash` or tokens) to Client Components",
          why: "Every prop crossing the Server -> Client boundary is serialized directly into the HTML/RSC payload sent to browsers.",
          fix: "Select/pick only safe display fields needed by the UI.",
        },
      ],
      debuggingGuidance: [
        "When seeing `useState only works in Client Components`, add `'use client'` to the smallest interactive component file rather than its parent page.",
        "If `error.tsx` fails to compile, remember error boundaries require `'use client'` at line 1.",
      ],
      bestPractices: [
        "Mark sensitive server helper files with `import 'server-only'` so accidental imports from a Client Component fail immediately at build time.",
        "Co-locate `loading.tsx`, `error.tsx`, and `not-found.tsx` near async routes for resilient UX.",
      ],
      interviewQuestions: [
        {
          question: "How do Server Components differ from Client Components in Next.js App Router?",
          answer:
            "Server Components run strictly on the server, support direct `async/await` database queries, protect secrets, and ship zero component JS. Client Components (`'use client'`) hydrate in the browser to handle interactivity, hooks, and browser APIs.",
          difficulty: "Beginner",
        },
        {
          question: "Can a Client Component render a Server Component inside it?",
          answer:
            "It cannot *import* a Server Component directly, but it *can* accept already-rendered Server Component JSX via props such as `children` (the composition/donut pattern).",
          difficulty: "Intermediate",
        },
      ],
      lessonSummary:
        "Next.js App Router builds fast, SEO-friendly apps with nested layouts, dynamic routes, streaming fallbacks, and Server Components by default. Push `'use client'` to interactive leaves and pass only minimal safe props across the boundary.",
      practicePrompts: [
        "Sketch an App Router folder tree for a blog with `(marketing)` home page, `/posts/[slug]`, and shared `/dashboard` layout.",
        "Add `import 'server-only'` to a simulated DB helper and verify what happens if a `'use client'` file imports it.",
      ],
      completionChecklist: [
        "I know the roles of `page.tsx`, `layout.tsx`, `loading.tsx`, `error.tsx`, and `not-found.tsx`",
        "I keep `'use client'` pushed down to leaf interactive components",
        "I pass only safe, serializable props across the Server → Client boundary",
      ],
    },
    quiz: {
      slug: "quiz-nextjs-app-router",
      title: "Next.js App Router Quiz",
      category: "Next.js",
      questions: [
        {
          prompt: "In Next.js App Router, what is the default component type inside `app/`?",
          options: ["Client Component", "Server Component", "Web Worker", "Static HTML only"],
          correctIdx: 1,
          explanation:
            "Components in `app/` default to Server Components unless `'use client'` is declared at the top of the file.",
          topicTag: "RSC",
        },
        {
          prompt: "Which special file MUST start with `'use client'`?",
          options: ["layout.tsx", "page.tsx", "error.tsx", "not-found.tsx"],
          correctIdx: 2,
          explanation:
            "React error boundaries (`error.tsx`) require client-side lifecycle handling and interactive `reset()` recovery.",
          topicTag: "App Router",
        },
        {
          prompt: "What does placing folders inside parentheses like `app/(auth)/login/page.tsx` do?",
          options: [
            "Creates `/auth/login` URL",
            "Hides the route from browsers",
            "Groups routes for shared layouts without adding `(auth)` to the URL (`/login`)",
            "Disables TypeScript checking",
          ],
          correctIdx: 2,
          explanation:
            "Parenthesized folders are Route Groups — they organize layouts cleanly without affecting the public URL path.",
          topicTag: "Routing",
        },
      ],
    },
    assignment: {
      title: "Design a Multi-Layout Course Portal Tree",
      prompt:
        "Implement a minimal Next.js App Router feature folder for `/courses` and `/courses/[slug]` featuring a shared server `layout.tsx`, a `loading.tsx` skeleton, an `'use client'` `error.tsx` boundary, a `not-found.tsx` page, and one small `'use client'` `EnrollmentButton` leaf receiving minimal serialized props.",
      deliverables: [
        "App Router directory under `app/courses/`",
        "Brief architecture comment explaining the Server → Client prop boundary",
      ],
      rubric: [
        "No unnecessary `'use client'` on `page.tsx` or `layout.tsx`",
        "Awaits `params` safely and calls `notFound()` on unknown slug",
        "Error boundary includes `'use client'` and a working retry button",
      ],
      estimatedMinutes: 35,
    },
  },

  {
    ...STAGE_07_META,
    slug: "nextjs-server-actions-and-forms",
    title: "Next.js Server Actions and Forms",
    summary:
      "Handle mutations safely with `'use server'` Server Actions, mandatory auth/authorization checks, Zod validation, `useActionState`, pending states, and `revalidatePath`.",
    estimatedMinutes: 50,
    difficulty: "Intermediate",
    prerequisites: ["nextjs-app-router", "react-forms-and-zod-validation"],
    skillTags: ["Next.js", "Server Actions", "Security", "Zod", "Forms"],
    references: [
      {
        label: "Next.js Docs — Updating Data (Server Actions)",
        url: "https://nextjs.org/docs/app/getting-started/updating-data",
        source: "Next.js",
      },
      {
        label: "Next.js Docs — Forms Guide",
        url: "https://nextjs.org/docs/app/guides/forms",
        source: "Next.js",
      },
      {
        label: "Next.js Docs — Data Security",
        url: "https://nextjs.org/docs/app/guides/data-security",
        source: "Next.js",
      },
    ],
    officialReferences: [
      {
        label: "Next.js Docs — Updating Data (Server Actions)",
        url: "https://nextjs.org/docs/app/getting-started/updating-data",
        source: "Next.js",
        verification: "link only",
      },
      {
        label: "Next.js Docs — Forms Guide",
        url: "https://nextjs.org/docs/app/guides/forms",
        source: "Next.js",
        verification: "link only",
      },
      {
        label: "Next.js Docs — Data Security",
        url: "https://nextjs.org/docs/app/guides/data-security",
        source: "Next.js",
        verification: "link only",
      },
    ],
    content: {
      introduction:
        "Next.js **Server Actions** (`'use server'`) let `<form action={myAction}>` submit directly to an async server function, validate inputs, mutate PostgreSQL, and refresh cached UI in a single round trip — no boilerplate API route required. Because every Server Action is a **public HTTP POST endpoint under the hood**, treating security seriously is non-negotiable.",
      objectives: [
        "Define `'use server'` functions inside dedicated action modules and bind them to forms",
        "Enforce authentication, ownership/authorization, AND Zod validation inside every Server Action",
        "Render structured validation errors and loading states using React's `useActionState`",
        "Refresh stale cached views cleanly with `revalidatePath` or `revalidateTag`",
      ],
      whatIsConcept:
        "A **Server Action** is an asynchronous function marked with `'use server'` that executes strictly on the server when invoked by a `<form action={...}>` or Client Component handler. Next.js exposes it via a generated POST endpoint, verifies origin headers for CSRF protection, and integrates directly with cache revalidation.",
      whyImportant:
        "Many juniors mistakenly believe hiding a form behind a logged-in page protects its Server Action. In reality, anyone can invoke that action's POST endpoint directly — so **every single Server Action must authenticate the caller, authorize the resource, and validate every field with Zod**.",
      whereUsed:
        "Creating notes, updating user profiles, submitting contact forms, toggling bookmarks, posting comments, and admin CRUD dashboards.",
      beginnerExplanation:
        "Think of a Server Action like a secure form-drop slot built right into a bank wall: instead of driving to a separate API building, your React `<form action={saveNote}>` drops the `FormData` straight into the server room. Still, the clerk inside must check two things every single time: **who dropped this off (auth)** and **is the form filled out properly (Zod)**.",
      intermediateExplanation:
        "Use `useActionState(action, initialState)` in a small Client Component wrapper to display returned `{ error, fieldErrors, success }` messages and show a live `isPending` disabled spinner on the submit button — with graceful progressive enhancement. After mutating data, call `revalidatePath('/notes')` (or `revalidateTag`) so the updated list appears immediately. Note: `redirect()` works by throwing a special internal error, so never call `redirect()` inside a `try/catch` block!",
      advancedExplanation:
        "Never trust hidden inputs like `<input type='hidden' name='userId' value={user.id} />` — attackers can tamper with them easily. Always derive `user.id` from the verified server session cookie inside the action and include `where: { id: noteId, userId: session.userId }` in your ORM query to prevent **IDOR (Insecure Direct Object Reference)** attacks. Return clean, safe error messages instead of leaking raw database stack traces. Also validate CSRF expectations carefully if deploying behind custom proxies (`Host` / `X-Forwarded-Host`).",
      terminology: [
        {
          term: "'use server' Directive",
          definition:
            "Marks an async function or entire file as callable Server Actions executed strictly on the server.",
        },
        {
          term: "useActionState",
          definition:
            "React hook connecting a form action to returned state (errors/success) plus a live `isPending` boolean.",
        },
        {
          term: "revalidatePath()",
          definition:
            "Next.js API that purges cached route output so the latest database state displays on the same round trip.",
        },
        {
          term: "IDOR (Insecure Direct Object Reference)",
          definition:
            "Vulnerability where a user modifies an ID parameter to read or mutate another user's record because ownership was not checked.",
        },
      ],
      diagramSvgType: "flow",
      diagramTitle: "Secure Server Action Execution Checklist",
      diagramCaption:
        "Treat every Server Action as a public POST endpoint: auth, authorize, validate, mutate, revalidate.",
      diagramNodes: [
        { label: "Auth Check", sublabel: "Verify server session", tone: "purple" },
        { label: "Zod Validation", sublabel: "safeParse(formData)", tone: "blue" },
        { label: "Scoped DB Write", sublabel: "where: { id, userId }", tone: "cyan" },
        { label: "Revalidate", sublabel: "revalidatePath('/...')", tone: "emerald" },
      ],
      realWorldExamples: [
        {
          title: "Blocking Cross-User Delete Attacks",
          scenario:
            "A signed-in user intercepts a `deleteNote(noteId)` Server Action request and swaps in another user's note ID.",
          explanation:
            "Querying `prisma.note.deleteMany({ where: { id: noteId, userId: session.userId } })` ensures zero rows are affected unless the caller owns that note.",
        },
        {
          title: "Clean Form Validation Feedback Without Full Reload",
          scenario:
            "A user submits a note title that is only 1 character long.",
          explanation:
            "`useActionState` displays the returned Zod `fieldErrors.title` inline while preserving the pending spinner state cleanly.",
        },
      ],
      syntaxBlock: `'use server';\nexport async function createNote(_prev: ActionState, formData: FormData): Promise<ActionState> {\n  const session = await getSession();\n  if (!session) return { error: "Unauthorized" };\n  const parsed = NoteSchema.safeParse({ title: formData.get("title") });\n  if (!parsed.success) return { fieldErrors: parsed.error.flatten().fieldErrors };\n  await db.note.create({ data: { title: parsed.data.title, userId: session.userId } });\n  revalidatePath("/notes");\n  return { ok: true };\n}`,
      syntaxLanguage: "ts",
      codeExamples: [
        {
          title: "Secure Server Action + Client Form With useActionState",
          language: "tsx",
          code: `// app/notes/actions.ts\n"use server";\nimport { revalidatePath } from "next/cache";\nimport { z } from "zod";\n\nconst NoteSchema = z.object({\n  title: z.string().trim().min(3, "Title must be at least 3 characters").max(80),\n});\n\nexport type NoteFormState = {\n  ok?: boolean;\n  error?: string;\n  fieldErrors?: { title?: string[] };\n};\n\nexport async function createNoteAction(\n  _prevState: NoteFormState,\n  formData: FormData\n): Promise<NoteFormState> {\n  const session = await requireServerSession();\n  if (!session) return { error: "Please sign in to save notes." };\n\n  const parsed = NoteSchema.safeParse({ title: formData.get("title") });\n  if (!parsed.success) {\n    return { fieldErrors: parsed.error.flatten().fieldErrors };\n  }\n\n  await saveNoteForUser(session.userId, parsed.data.title);\n  revalidatePath("/notes");\n  return { ok: true };\n}\n\nasync function requireServerSession(): Promise<{ userId: string } | null> {\n  return { userId: "verified-session-user-id" };\n}\nasync function saveNoteForUser(_userId: string, _title: string) {}\n\n// components/NoteForm.tsx\n"use client";\nimport { useActionState } from "react";\nimport { createNoteAction, type NoteFormState } from "@/app/notes/actions";\n\nconst initialState: NoteFormState = {};\n\nexport function NoteForm() {\n  const [state, formAction, isPending] = useActionState(createNoteAction, initialState);\n  return (\n    <form action={formAction}>\n      <label htmlFor="title">Note title</label>\n      <input id="title" name="title" aria-invalid={!!state.fieldErrors?.title} />\n      {state.fieldErrors?.title && <p role="alert">{state.fieldErrors.title[0]}</p>}\n      {state.error && <p role="alert">{state.error}</p>}\n      <button type="submit" disabled={isPending}>{isPending ? "Saving..." : "Save Note"}</button>\n    </form>\n  );\n}`,
          lineByLine: [
            {
              line: '"use server";',
              explanation:
                "Declares the file's exports as server-only callable actions; never runs in browser JS.",
            },
            {
              line: "const session = await requireServerSession();",
              explanation:
                "Checks authentication and establishes the trusted `userId` on the server — never from `formData`.",
            },
            {
              line: "const parsed = NoteSchema.safeParse({ title: formData.get('title') });",
              explanation:
                "Validates raw `FormData` strictly with Zod before touching the database.",
            },
            {
              line: 'revalidatePath("/notes");',
              explanation:
                "Invalidates the `/notes` cache so the newly created note appears immediately.",
            },
            {
              line: "const [state, formAction, isPending] = useActionState(createNoteAction, initialState);",
              explanation:
                "Wires returned validation errors and disables double-submits during network flight.",
            },
          ],
        },
      ],
      practicalDemo:
        "Inspect the browser **Network** tab while submitting a Server Action form: you will see a `POST` request carrying an `Action` header and serialized payload — proving why every action must be hardened like a public REST endpoint.",
      commonMistakes: [
        {
          mistake: "Skipping authentication/ownership checks or trusting hidden `userId` inputs",
          why: "Server Actions are reachable public HTTP POST endpoints; hiding the UI does not protect the action.",
          fix: "Always verify the session cookie and resource ownership inside the Server Action itself.",
        },
        {
          mistake: "Calling `redirect()` inside a `try/catch` block",
          why: "Next.js implements `redirect()` by throwing an internal exception — `catch` swallows it and breaks navigation.",
          fix: "Call `redirect()` after the `try/catch` block completes (or rethrow redirect errors).",
        },
      ],
      debuggingGuidance: [
        "If UI stays stale after a mutation succeeds, verify you called `revalidatePath` (matching the exact route) or `revalidateTag`.",
        "If a Server Action throws 'Only plain objects can be passed to Client Components', make sure you return plain JSON-serializable state — never Prisma `Date` or `Error` instances directly.",
      ],
      bestPractices: [
        "Keep `'use server'` actions in dedicated `actions.ts` files and share Zod schemas with client forms.",
        "Follow the exact order on every mutation: authenticate -> authorize ownership -> Zod validate -> scoped DB write -> revalidate.",
      ],
      interviewQuestions: [
        {
          question: "Are Next.js Server Actions automatically protected if the form is only on an authenticated page?",
          answer:
            "No! Server Actions are compiled into publicly reachable HTTP POST endpoints. An attacker can invoke them directly without rendering the UI, so every action must independently verify authentication, authorization/ownership, and Zod input validation.",
          difficulty: "Intermediate",
        },
        {
          question: "Why should `userId` never be read from a hidden `<input>` in a Server Action?",
          answer:
            "Users can edit hidden DOM inputs or replay custom POST payloads with someone else's `userId`. Always derive the acting user strictly from a verified server-side session (`HttpOnly` cookie).",
          difficulty: "Intermediate",
        },
      ],
      lessonSummary:
        "Server Actions streamline full-stack mutations by connecting forms directly to server functions with `useActionState` and `revalidatePath`. Always harden every action like a public POST endpoint: authenticate, enforce ownership, and validate everything with Zod.",
      practicePrompts: [
        "Write an `updateNoteAction` Server Action that checks session ownership, validates `id` and `title` with Zod, and returns field errors cleanly.",
        "Explain why `redirect()` must sit outside `try/catch` in Next.js Server Actions.",
      ],
      completionChecklist: [
        "I authenticate and authorize ownership inside every Server Action",
        "I validate raw `FormData` strictly with Zod `safeParse()`",
        "I handle pending state and errors with `useActionState` and refresh UI via `revalidatePath`",
      ],
    },
    quiz: {
      slug: "quiz-nextjs-server-actions",
      title: "Next.js Server Actions Quiz",
      category: "Next.js",
      questions: [
        {
          prompt: "Where must authentication and Zod validation run for a Next.js Server Action?",
          options: [
            "Only in the Client Component form before submit",
            "Only inside `middleware.ts` without checking inside the action",
            "Directly inside every Server Action because actions are reachable HTTP POST endpoints",
            "Inside `localStorage`",
          ],
          correctIdx: 2,
          explanation:
            "Every Server Action can be invoked directly as an HTTP POST endpoint, so auth, ownership, and Zod validation must run inside the action itself.",
          topicTag: "Security",
        },
        {
          prompt: "Where should a Server Action obtain the acting `userId` when creating or deleting user data?",
          options: [
            "From a hidden `<input name='userId' />` field",
            "From URL query params (`?userId=...`)",
            "From the verified server-side session cookie",
            "From `localStorage` sent as JSON",
          ],
          correctIdx: 2,
          explanation:
            "Hidden inputs and query params are user-controlled and forgeable; trust only the verified server session.",
          topicTag: "Authorization",
        },
        {
          prompt: "What happens if you call Next.js `redirect('/done')` inside a generic `try { ... } catch (e) {}`?",
          options: [
            "It redirects twice",
            "The `catch` block swallows Next.js's internal redirect throw and prevents navigation",
            "It automatically revalidates the entire app",
            "It converts the page to a Client Component",
          ],
          correctIdx: 1,
          explanation:
            "`redirect()` works by throwing a special control-flow error, so place it after `try/catch`.",
          topicTag: "Server Actions",
        },
      ],
    },
    assignment: {
      title: "Hardened Create & Delete Note Server Actions",
      prompt:
        "Write `app/notes/actions.ts` with `createNoteAction` and `deleteNoteAction`, plus a Client Component `NoteForm` using `useActionState`. Enforce session authentication, ownership-scoped deletion (`where: { id, userId }`), Zod validation, accessible error display, and `revalidatePath('/notes')`.",
      deliverables: [
        "`app/notes/actions.ts` and `NoteForm.tsx`",
        "Threat checklist confirming auth, ownership, and Zod checks",
      ],
      rubric: [
        "Zero reliance on client-supplied `userId`",
        "Handles invalid titles with inline `role='alert'` messages",
        "Disables submit button while `isPending` is true",
      ],
      estimatedMinutes: 40,
    },
  },
];
