import type { ExpandedInterviewQ } from "./types";

export const EXPANDED_INTERVIEWS: ExpandedInterviewQ[] = [
  // =========================================================================
  // Programming Fundamentals (3)
  // =========================================================================
  {
    slug: "iq60-pf-stack-vs-heap",
    category: "Programming Fundamentals",
    difficulty: "Beginner",
    question: "What is the difference between Stack memory and Heap memory?",
    simpleExplanation:
      "The stack is a tidy stack of trays for short-lived function calls and local variables; the heap is a large shared warehouse for objects whose size or lifetime can outlast a single function call.",
    detailedAnswer:
      "Stack memory operates in LIFO (Last-In, First-Out) order. Every time a function is called, a stack frame is pushed containing its parameters, return address, and fixed-size local variables (or references to heap objects). When the function returns, the frame is popped automatically, making allocation and cleanup extremely fast. Heap memory stores dynamically allocated data (objects, arrays, closures, strings in many runtimes) whose size may not be known at compile time or that need to be shared across functions. Heap allocations are managed either manually (e.g., C/C++) or automatically via a garbage collector (e.g., JavaScript, Java, Python, Go).",
    practicalExample:
      "In JavaScript or Java, declaring `let count = 5` inside a function stores the primitive or reference on the stack (subject to engine optimizations), while `const user = { name: 'Aarav' }` allocates the object on the heap and keeps a reference to it on the stack. Infinite recursion exhausts stack space (`StackOverflowError` / `RangeError: Maximum call stack size exceeded`), while retaining unused references to large arrays exhausts heap memory.",
    codeExample: `function createUser(name: string) {
  const active = true;          // short-lived local value (stack frame)
  const user = { name, active }; // object stored in heap; reference held locally
  return user;                  // reference returned; object survives on heap
}

const u = createUser("Maya");`,
    codeLanguage: "typescript",
    followUps: [
      {
        question: "What causes a stack overflow versus an out-of-memory (heap) error?",
        answer:
          "A stack overflow happens when the call stack grows beyond its fixed limit, usually from unbounded recursion or very deep function call chains. A heap out-of-memory error occurs when dynamically allocated objects keep consuming heap space without being freed or garbage-collected (for example, an unbounded cache or retained event listeners).",
      },
      {
        question: "Why is stack allocation generally faster than heap allocation?",
        answer:
          "Allocating on the stack only moves a single stack pointer in `O(1)` time and keeps data tightly packed for CPU cache locality. Heap allocation requires finding a suitably sized free block, handling fragmentation or thread synchronization, and later reclaiming memory manually or via garbage collection.",
      },
    ],
  },
  {
    slug: "iq60-pf-pass-by-value-ref",
    category: "Programming Fundamentals",
    difficulty: "Intermediate",
    question: "Explain pass-by-value vs pass-by-reference (and what 'call by sharing' means in JS, Python, and Java).",
    simpleExplanation:
      "Pass-by-value gives a function a photocopy of your variable; pass-by-reference hands over the actual variable itself. JavaScript, Python, and Java actually pass object *references* by value (often called call-by-sharing).",
    detailedAnswer:
      "In strict pass-by-value, a function receives an independent copy of the argument, so reassigning the parameter inside the function never affects the caller. In true pass-by-reference (e.g., C++ `int& x`), the parameter is an alias to the caller's variable, so even reassignment changes the caller's variable. Languages like JavaScript, Python, and Java are **pass-by-value** for everything — for objects, the value being copied is the *reference* (pointer) to the heap object. That means mutating properties of the object inside the function is visible to the caller, while reassigning the parameter variable to a brand-new object is NOT visible to the caller.",
    practicalExample:
      "A common bug is writing a helper function `resetList(items) { items = []; }` expecting the caller's array to clear. Reassigning `items` only updates the local copy of the reference; to affect the caller without returning a new array, you would mutate it (`items.length = 0`) — or better yet, return a fresh array cleanly.",
    codeExample: `function mutateAndReassign(obj: { count: number }) {
  obj.count += 1;       // visible to caller (same heap object)
  obj = { count: 999 }; // only changes local parameter copy
}

const state = { count: 1 };
mutateAndReassign(state);
console.log(state.count); // 2 (NOT 999)`,
    codeLanguage: "typescript",
    followUps: [
      {
        question: "How does copying an object shallowly differ from a deep clone?",
        answer:
          "A shallow copy (like `{ ...obj }` or `Object.assign`) duplicates only top-level properties, so nested objects still share references with the original. A deep clone (like `structuredClone(obj)` in modern JS or `copy.deepcopy` in Python) recursively copies nested structures so mutations never leak back.",
      },
      {
        question: "Why do modern React and Redux patterns favor returning new objects instead of mutating parameters?",
        answer:
          "Immutable updates make change detection cheap (a single reference equality check `prev !== next`), eliminate accidental side effects across shared state, and make state transitions predictable and easy to debug.",
      },
    ],
  },
  {
    slug: "iq60-pf-recursion-vs-iteration",
    category: "Programming Fundamentals",
    difficulty: "Beginner",
    question: "How do you decide between recursion and iteration when solving a problem?",
    simpleExplanation:
      "Iteration repeats work with a loop like climbing stairs one step at a time. Recursion breaks a problem into smaller identical copies of itself — natural for branching structures like trees and folders.",
    detailedAnswer:
      "Every recursive function needs two parts: a **base case** that stops recursion and a **recursive step** that moves strictly closer to the base case. Recursion shines when data is naturally hierarchical or self-similar (DOM trees, JSON traversal, file systems, divide-and-conquer sorting, backtracking). However, each recursive call adds a frame to the call stack, consuming `O(d)` stack memory where `d` is recursion depth. Most production runtimes (JavaScript engines in practice, Python, Java) do **not** guarantee tail-call optimization, so for linear tasks over huge inputs (e.g., 1,000,000 list items), iteration is safer and faster.",
    practicalExample:
      "Use a `for` loop to sum an array or validate form fields. Use recursion (or an explicit stack) to flatten arbitrarily nested comment threads or compute folder sizes across nested subdirectories.",
    codeExample: `interface CommentNode {
  text: string;
  replies: CommentNode[];
}

function countComments(node: CommentNode): number {
  let total = 1; // count current node
  for (const reply of node.replies) {
    total += countComments(reply); // moves closer to leaf base case
  }
  return total;
}`,
    codeLanguage: "typescript",
    followUps: [
      {
        question: "How can you convert a deeply recursive algorithm into an iterative one?",
        answer:
          "Replace the implicit call stack with an explicit stack (array) or queue data structure. Push the initial node, loop while the stack is non-empty, pop an item to process it, and push its children onto the heap-allocated stack — avoiding call-stack overflow.",
      },
      {
        question: "What is tail-call optimization, and can you rely on it in JavaScript or Python?",
        answer:
          "Tail-call optimization (TCO) allows a compiler or runtime to reuse the current stack frame when the recursive call is the very last operation returned. Python intentionally omits TCO to preserve clear tracebacks, and most major JS engines (like V8) do not enable ES6 proper tail calls, so do not rely on TCO in production JS or Python.",
      },
    ],
  },

  // =========================================================================
  // HTML (3)
  // =========================================================================
  {
    slug: "iq60-html-forms-validation",
    category: "HTML",
    difficulty: "Beginner",
    question: "How does native HTML5 form validation work, and why is it never enough on its own?",
    simpleExplanation:
      "HTML5 gives free built-in checks (like `required`, `type='email'`, and `minlength`) for instant user feedback — but anyone can bypass browser checks, so the server must always validate again.",
    detailedAnswer:
      "Attributes such as `required`, `type='email'`, `min`, `max`, `minlength`, `maxlength`, and `pattern` activate the browser's Constraint Validation API automatically on submit without JavaScript. They also trigger helpful mobile keyboards (e.g., `type='email'` or `inputmode='numeric'`) and built-in accessible error prompts. However, client-side validation is strictly a **UX convenience**, never a security boundary: users can disable JavaScript, edit DOM attributes in DevTools, or send raw HTTP requests with `curl` or Postman directly to your backend.",
    practicalExample:
      "Pair native HTML constraints and clear `autocomplete` tokens with accessible inline error messages on the frontend, and re-validate every field strictly on the server with a schema library like Zod, Pydantic, or Jakarta Validation.",
    codeExample: `<form action="/api/register" method="post">
  <label for="email">Work Email</label>
  <input id="email" name="email" type="email" required autocomplete="email" />

  <label for="password">Password</label>
  <input id="password" name="password" type="password" required minlength="10" autocomplete="new-password" />

  <button type="submit">Create Account</button>
</form>`,
    codeLanguage: "html",
    followUps: [
      {
        question: "What is the difference between `autocomplete`, `name`, and `id` on an input element?",
        answer:
          "`id` uniquely identifies the element in the DOM and connects `<label for='...'>`. `name` is the key sent in form submission payloads. `autocomplete` tells browsers and password managers what kind of user data fits the field, improving accessibility and conversion.",
      },
      {
        question: "When should you use `novalidate` on a `<form>`?",
        answer:
          "Add `novalidate` when you want full control over custom, design-system error banners and screen-reader announcements via JavaScript (while still enforcing validation in both JS and your backend). Be sure to associate custom error text with inputs using `aria-describedby` and `aria-invalid='true'`.",
      },
    ],
  },
  {
    slug: "iq60-html-script-defer-async",
    category: "HTML",
    difficulty: "Intermediate",
    question: "What is the difference between `<script>`, `<script async>`, and `<script defer>`?",
    simpleExplanation:
      "A plain `<script>` pauses HTML parsing until it downloads and runs. `async` downloads in parallel and runs the instant it finishes (order not guaranteed). `defer` downloads in parallel and runs in order right after HTML finishes parsing.",
    detailedAnswer:
      "When an HTML parser encounters a classic `<script src='...'>`, it stops building the DOM, downloads the script, executes it, and only then resumes parsing — hurting First Contentful Paint. With `async`, fetching happens in parallel with parsing, but execution interrupts HTML parsing as soon as the file arrives, so multiple `async` scripts can execute in any order. With `defer`, fetching also happens in parallel, HTML parsing completes uninterrupted, and deferred scripts execute strictly in document order just before the `DOMContentLoaded` event. Note that `<script type='module'>` behaves like `defer` by default.",
    practicalExample:
      "Use `defer` (or `type='module'`) for your main app bundle and scripts that depend on the DOM or on each other. Use `async` only for independent third-party snippets like analytics trackers where execution order does not matter.",
    codeExample: `<!-- Main application code: non-blocking download, ordered execution after parse -->
<script src="/assets/vendor.js" defer></script>
<script src="/assets/app.js" defer></script>

<!-- Independent analytics script: runs whenever ready -->
<script src="https://example.com/analytics.js" async></script>

<!-- ES Modules are deferred automatically -->
<script type="module" src="/src/main.js"></script>`,
    codeLanguage: "html",
    followUps: [
      {
        question: "Do `async` or `defer` affect inline scripts without a `src` attribute?",
        answer:
          "Classic inline scripts ignore `defer` and `async` because there is no external file to fetch. However, inline `<script type='module'>` blocks are deferred by default and execute after HTML parsing.",
      },
      {
        question: "What is the difference between `DOMContentLoaded` and the `load` event?",
        answer:
          "`DOMContentLoaded` fires as soon as the HTML document is parsed and deferred scripts have executed, without waiting for images or stylesheets. `load` fires later, once all subresources (images, CSS, iframes, fonts) have finished loading.",
      },
    ],
  },
  {
    slug: "iq60-html-aria-and-landmarks",
    category: "HTML",
    difficulty: "Intermediate",
    question: "What is the first rule of ARIA, and when should you use ARIA attributes versus native HTML?",
    simpleExplanation:
      "Always prefer native HTML elements like `<button>`, `<nav>`, and `<dialog>` first. Use ARIA only as a bridge when no built-in HTML element can express the role, state, or dynamic announcement.",
    detailedAnswer:
      "ARIA (Accessible Rich Internet Applications) adds semantic roles, states, and properties (`role`, `aria-expanded`, `aria-controls`, `aria-live`) to the accessibility tree for assistive technologies like screen readers. Critically, **ARIA does not add keyboard behavior or visual styling** — putting `role='button'` on a `<div>` does not make it focusable or respond to Enter/Space unless you write that JavaScript yourself. Native HTML elements provide built-in roles, focus handling, and browser interoperability for free. The first rule of ARIA is: if you can use a native HTML element with the semantics you need, do so instead of repurposing a `<div>`.",
    practicalExample:
      "Use `<button aria-expanded='false' aria-controls='menu-list'>` for an accordion or dropdown trigger: the button handles keyboard focus and clicks natively, while `aria-expanded` tells screen readers whether the controlled panel is open or closed.",
    codeExample: `<button
  type="button"
  aria-expanded="false"
  aria-controls="faq-panel-1"
>
  How do refunds work?
</button>
<div id="faq-panel-1" role="region" hidden>
  Refunds are processed within 5 business days.
</div>

<!-- Live region for toast / status notifications -->
<div role="status" aria-live="polite">Saved successfully.</div>`,
    codeLanguage: "html",
    followUps: [
      {
        question: "What is the difference between `aria-label` and `aria-labelledby`?",
        answer:
          "`aria-label` embeds an invisible string directly on the element (great for icon-only buttons like a close `×` icon). `aria-labelledby` points to the `id` of visible text already on the page, keeping labels in sync and easier to translate.",
      },
      {
        question: "How do `aria-live='polite'` and `aria-live='assertive'` differ?",
        answer:
          "`polite` waits until the screen reader finishes speaking its current phrase before announcing updates (ideal for 'Saved' toasts or search result counts). `assertive` interrupts immediately and should be reserved for urgent alerts or session-timeout warnings.",
      },
    ],
  },

  // =========================================================================
  // CSS (2)
  // =========================================================================
  {
    slug: "iq60-css-flexbox-vs-grid",
    category: "CSS",
    difficulty: "Beginner",
    question: "When should you use CSS Flexbox versus CSS Grid?",
    simpleExplanation:
      "Flexbox lines items up in **one direction** (a row or a column). CSS Grid organizes items in **two dimensions** (rows and columns together). Real layouts routinely combine both.",
    detailedAnswer:
      "Flexbox is **content-first** and one-dimensional: items grow, shrink, wrap, and align along a single main axis (`row` or `column`) and cross axis. It excels for navbars, toolbars, button groups, badges, and vertically centering content. CSS Grid is **layout-first** and two-dimensional: you define explicit or responsive track templates (`grid-template-columns`, `grid-template-rows`) and place items precisely across both axes. Grid excels for overall page shells, card galleries, dashboards, and magazine layouts.",
    practicalExample:
      "Use CSS Grid to build a responsive card gallery with `repeat(auto-fit, minmax(260px, 1fr))` so columns adapt without extra media queries, and use Flexbox inside each card to align the title, description, and bottom action button cleanly.",
    codeExample: `.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1.5rem;
}

.card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 0.75rem;
}`,
    codeLanguage: "css",
    followUps: [
      {
        question: "What is the difference between `auto-fit` and `auto-fill` in CSS Grid?",
        answer:
          "Both pack as many tracks as fit into the container. When fewer items exist than available columns, `auto-fit` collapses empty tracks so existing items expand to fill the row, while `auto-fill` preserves empty tracks and leaves whitespace.",
      },
      {
        question: "Why does `min-width: 0` sometimes fix overflowing flex or grid children?",
        answer:
          "Flex and grid items default to `min-width: auto` (or `min-height: auto`), preventing them from shrinking smaller than their longest unbreakable content (like a URL or code block). Setting `min-width: 0` allows truncation (`text-overflow: ellipsis`) and inner scrolling to work properly.",
      },
    ],
  },
  {
    slug: "iq60-css-box-model-specificity",
    category: "CSS",
    difficulty: "Intermediate",
    question: "Explain `box-sizing: border-box` and how CSS specificity resolves conflicting rules.",
    simpleExplanation:
      "`border-box` keeps padding and borders *inside* an element's declared width instead of swelling it bigger. Specificity is CSS's tie-breaker score: inline styles beat IDs, IDs beat classes, and classes beat element tags.",
    detailedAnswer:
      "Under the default `content-box`, setting `width: 300px; padding: 20px; border: 2px solid;` produces a rendered box of `344px`. Setting `box-sizing: border-box` makes `width: 300px` include content, padding, and border, which makes responsive grids far more predictable. When multiple rules target the same element, the cascade resolves conflicts by origin/layer (`@layer`), `!important`, **specificity** `(ID, Class/Attribute/Pseudo-class, Element/Pseudo-element)`, and finally source order. Notice that `0-1-0` (one class) beats `0-0-10` (ten element selectors) because specificity tuples compare column by column, not as base-10 integers.",
    practicalExample:
      "Include a global reset `*, *::before, *::after { box-sizing: border-box; }`, keep specificity flat with reusable class names (or utility classes / CSS Modules), and avoid `!important` except for deliberate utility overrides.",
    codeExample: `*, *::before, *::after {
  box-sizing: border-box;
}

/* Specificity: (0, 0, 1) */
button { background: gray; }

/* Specificity: (0, 1, 0) - wins over element selector */
.btn-primary { background: #2563eb; }

/* Specificity: (1, 0, 0) - hard to override later */
#hero-cta { background: #7c3aed; }`,
    codeLanguage: "css",
    followUps: [
      {
        question: "How do CSS `:is()` and `:where()` affect selector specificity?",
        answer:
          "`:is()` takes the specificity of its highest-specificity argument. `:where()` always contributes `0` specificity, which makes it ideal for base styles and resets that downstream rules can override effortlessly.",
      },
      {
        question: "What is margin collapsing, and when does it happen?",
        answer:
          "Adjacent vertical block margins (e.g., two stacked `<p>` elements) collapse into a single margin equal to the larger of the two rather than adding together. Margins do NOT collapse inside Flexbox or Grid containers, or when separated by padding/border.",
      },
    ],
  },

  // =========================================================================
  // JavaScript (5)
  // =========================================================================
  {
    slug: "iq60-js-var-let-const-tdz",
    category: "JavaScript",
    difficulty: "Beginner",
    question: "Compare `var`, `let`, and `const`, and explain the Temporal Dead Zone (TDZ).",
    simpleExplanation:
      "`var` is function-scoped and leaks outside `if`/`for` blocks. `let` and `const` are block-scoped; `const` prevents reassigning the binding (not mutating object contents). Reading `let`/`const` before their declaration line throws a `ReferenceError` — that gap is the TDZ.",
    detailedAnswer:
      "`var` declarations are function-scoped (or global-scoped), can be redeclared, and are hoisted and initialized to `undefined` before execution begins. Both `let` and `const` are block-scoped (`{ ... }`), cannot be redeclared in the same scope, and are hoisted without initialization. The period from the start of the block until the declaration is evaluated is the **Temporal Dead Zone (TDZ)**; accessing the variable during the TDZ throws a `ReferenceError` instead of silently returning `undefined`. `const` freezes the variable *binding* — you cannot reassign `user = {}`, but you can still mutate `user.name = 'Sam'` unless the object is frozen (`Object.freeze`).",
    practicalExample:
      "Default to `const` for clarity, switch to `let` only when you genuinely reassign (like loop counters or accumulators), and avoid `var` in modern JavaScript/TypeScript codebases.",
    codeExample: `console.log(a); // undefined (var hoisted & initialized)
var a = 1;

// console.log(b); // ReferenceError: Cannot access 'b' before initialization (TDZ)
let b = 2;

const user = { name: "Ada" };
user.name = "Grace"; // allowed: mutating object contents
// user = { name: "Linus" }; // TypeError: Assignment to constant variable`,
    codeLanguage: "javascript",
    followUps: [
      {
        question: "Why does `for (let i = 0; i < 3; i++) setTimeout(() => console.log(i), 0)` print `0, 1, 2` while `var` prints `3, 3, 3`?",
        answer:
          "`let` creates a fresh block-scoped binding for each iteration of the loop, so each callback closes over its own `i`. `var` shares a single function-scoped `i` across all iterations, which has already reached `3` by the time the timers execute.",
      },
      {
        question: "Does `Object.freeze()` make nested objects immutable?",
        answer:
          "No. `Object.freeze()` is shallow — it prevents adding, removing, or reassigning top-level properties, while nested objects remain mutable unless frozen recursively.",
      },
    ],
  },
  {
    slug: "iq60-js-promises-combinators",
    category: "JavaScript",
    difficulty: "Intermediate",
    question: "What are the differences between `Promise.all`, `Promise.allSettled`, `Promise.race`, and `Promise.any`?",
    simpleExplanation:
      "`all` fails fast if anything fails. `allSettled` waits for every result and reports each status. `race` takes whichever settles first (win or fail). `any` takes the first *success* and fails only if all reject.",
    detailedAnswer:
      "All four accept an iterable of promises and run operations concurrently (they do NOT start sequentially). `Promise.all` resolves with an array of values when all succeed, or rejects immediately on the very first rejection. `Promise.allSettled` never short-circuits; it waits for every promise and returns `{ status: 'fulfilled', value }` or `{ status: 'rejected', reason }` objects. `Promise.race` settles with the exact outcome (fulfillment or rejection) of the first promise to finish. `Promise.any` resolves with the first *fulfilled* promise, ignoring rejections unless every promise rejects (in which case it throws an `AggregateError`).",
    practicalExample:
      "Use `Promise.all` when a page needs both user profile and permissions to render. Use `Promise.allSettled` for dashboards where one failing widget shouldn't crash the others. Use `Promise.race` to enforce a request timeout.",
    codeExample: `const results = await Promise.allSettled([
  fetch("/api/notifications"),
  fetch("/api/stats"),
]);

for (const res of results) {
  if (res.status === "fulfilled") {
    console.log("OK:", res.value.status);
  } else {
    console.warn("Widget failed:", res.reason);
  }
}`,
    codeLanguage: "javascript",
    followUps: [
      {
        question: "If one promise in `Promise.all` rejects, are the other in-flight `fetch` calls cancelled automatically?",
        answer:
          "No. `Promise.all` only stops awaiting the remaining results and rejects immediately; the underlying network requests keep running unless you cancel them explicitly using an `AbortController` signal.",
      },
      {
        question: "Why can `await` inside a `for...of` loop accidentally hurt performance?",
        answer:
          "Awaiting inside a loop forces independent async calls to run sequentially (one waits for the previous to finish). For independent I/O, launch them together and await `Promise.all` — or use a concurrency limiter if there are hundreds of items.",
      },
    ],
  },
  {
    slug: "iq60-js-this-binding",
    category: "JavaScript",
    difficulty: "Intermediate",
    question: "How does `this` work in JavaScript for regular functions versus arrow functions?",
    simpleExplanation:
      "For regular functions, `this` depends on **how the function is called** (the object before the dot). Arrow functions don't have their own `this` — they inherit it from the surrounding scope where they were written.",
    detailedAnswer:
      "Regular functions bind `this` dynamically at call time following four rules (in priority order): (1) `new` binding sets `this` to the new instance; (2) explicit binding via `.call()`, `.apply()`, or `.bind()`; (3) implicit binding when called as `obj.method()`; (4) default binding (`undefined` in strict mode / ES modules, or global object in sloppy mode). Arrow functions skip all of those rules and lexically capture `this` from their enclosing scope. That makes arrow functions ideal for callbacks inside methods, but unsuitable as object methods that need to reference the owning object.",
    practicalExample:
      "Passing `user.greet` directly as a callback (`setTimeout(user.greet, 100)`) loses its `user` context because it is invoked standalone. Fix it with an arrow wrapper `() => user.greet()` or `user.greet.bind(user)`.",
    codeExample: `const timer = {
  label: "Build",
  start() {
    // Arrow function inherits 'this' === timer
    setTimeout(() => console.log(this.label + " finished"), 50);
  },
  broken: () => {
    // Inherits outer module/window 'this', NOT timer!
    console.log(this?.label);
  },
};

timer.start();  // "Build finished"
timer.broken(); // undefined`,
    codeLanguage: "javascript",
    followUps: [
      {
        question: "What is the difference between `.call()`, `.apply()`, and `.bind()`?",
        answer:
          "`.call(ctx, a, b)` and `.apply(ctx, [a, b])` invoke the function immediately with `this` set to `ctx`, differing only in whether arguments are passed separately or as an array. `.bind(ctx, ...args)` returns a new permanently bound function to invoke later.",
      },
      {
        question: "Can `.bind()` change the `this` value inside an arrow function?",
        answer:
          "No. Arrow functions have no own `this` binding, so `.call()`, `.apply()`, and `.bind()` silently ignore the `thisArg` parameter on arrow functions.",
      },
    ],
  },
  {
    slug: "iq60-js-debounce-vs-throttle",
    category: "JavaScript",
    difficulty: "Intermediate",
    question: "Explain debouncing versus throttling and give a practical use case for each.",
    simpleExplanation:
      "Debounce waits until you **stop** triggering an event for a pause before running once (like an elevator door waiting until people stop walking in). Throttle runs **at most once per fixed interval** while events keep firing (like a metronome).",
    detailedAnswer:
      "Both techniques rate-limit high-frequency event handlers to prevent wasted CPU work or API floods. **Debouncing** resets a timer on every invocation; the target function runs only after `delay` ms of silence. **Throttling** guarantees the target function executes at most once every `interval` ms while events continue streaming. Choosing correctly matters: debouncing a scroll-based progress bar makes it feel frozen until scrolling stops, whereas throttling an autocomplete search fires unnecessary intermediate requests while the user is still typing.",
    practicalExample:
      "Debounce search autocomplete inputs and auto-save drafts (e.g., 300ms after typing pauses). Throttle scroll position trackers, infinite-scroll checks, mouse-move drag updates, or window resize telemetry.",
    codeExample: `function debounce(fn, delayMs) {
  let timerId;
  return (...args) => {
    clearTimeout(timerId);
    timerId = setTimeout(() => fn(...args), delayMs);
  };
}

const searchAPI = debounce((query) => {
  fetch(\`/api/search?q=\${encodeURIComponent(query)}\`);
}, 300);`,
    codeLanguage: "javascript",
    followUps: [
      {
        question: "What is the risk of using debounce without canceling in-flight requests in a search box?",
        answer:
          "An older slow request (e.g., for `'re'`) might resolve *after* a newer fast request (e.g., for `'react'`), overwriting the screen with stale results. Always pair debounced fetches with `AbortController` or a request sequence check.",
      },
      {
        question: "What do 'leading edge' and 'trailing edge' mean in debounce/throttle utilities?",
        answer:
          "Leading-edge execution fires immediately on the very first event (useful for preventing double-clicks on a submit button), whereas trailing-edge fires after the cooldown period ends with the latest arguments.",
      },
    ],
  },
  {
    slug: "iq60-js-prototype-chain",
    category: "JavaScript",
    difficulty: "Advanced",
    question: "How does JavaScript's prototype chain work, and how do ES6 classes relate to it?",
    simpleExplanation:
      "Every JavaScript object has a hidden link to a fallback prototype object. When you access a property it doesn't have directly, JS walks up that chain until it finds it or hits `null`. ES6 `class` is cleaner syntax over this exact same mechanism.",
    detailedAnswer:
      "In JavaScript, inheritance is **prototypal**, not classical copy-based. Every object has an internal `[[Prototype]]` link (inspected with `Object.getPrototypeOf(obj)`). Property lookups check the object's own properties first; if missing, JavaScript walks `obj → obj.__proto__ → ... → Object.prototype → null`. Methods defined on an ES6 `class` live once on `ClassName.prototype` and are shared across all instances instead of duplicated per object, saving memory. `class Child extends Parent` simply wires `Child.prototype`'s prototype link to `Parent.prototype`.",
    practicalExample:
      "When you call `[1, 2, 3].map(...)`, the array instance itself does not own a `map` method — JavaScript delegates the lookup to `Array.prototype.map`. Avoid mutating built-in prototypes like `Array.prototype` in shared apps because it causes naming collisions and hard-to-debug surprises.",
    codeExample: `class Animal {
  speak() { return "sound"; }
}
class Dog extends Animal {
  speak() { return "woof"; }
}

const d = new Dog();
console.log(Object.getPrototypeOf(d) === Dog.prototype);            // true
console.log(Object.getPrototypeOf(Dog.prototype) === Animal.prototype); // true`,
    codeLanguage: "javascript",
    followUps: [
      {
        question: "Why should you use `Object.create(null)` when building untrusted key-value dictionaries?",
        answer:
          "A plain `{}` inherits properties like `toString`, `constructor`, and `__proto__` from `Object.prototype`, which can cause subtle bugs or prototype-pollution issues when using arbitrary user strings as keys. `Object.create(null)` (or better, `new Map()`) has no prototype chain at all.",
      },
      {
        question: "What happens internally when you run `new Dog()`?",
        answer:
          "JavaScript creates a brand-new empty object, links its `[[Prototype]]` to `Dog.prototype`, invokes the `Dog` constructor with `this` bound to that object, and returns the object (unless the constructor explicitly returns a different object).",
      },
    ],
  },

  // =========================================================================
  // React (4)
  // =========================================================================
  {
    slug: "iq60-react-keys-reconciliation",
    category: "React",
    difficulty: "Beginner",
    question: "Why does React require a `key` prop on list items, and why are array index keys dangerous?",
    simpleExplanation:
      "A `key` is a name tag that tells React which exact item is which between renders. If you use array index (`0, 1, 2`) and reorder or delete an item, React mixes up the name tags and attaches local state to the wrong row.",
    detailedAnswer:
      "During reconciliation, React compares the previous and next element trees to make the minimal DOM updates needed. For sibling lists, `key` uniquely identifies each element across renders. When keys are stable IDs from your data (e.g., `task.id`), inserting, deleting, or sorting items preserves each row's component instance, DOM focus, animations, and internal state accurately. Using the array index causes keys to shift whenever items are inserted/removed at the front or sorted, leading to subtle state bugs (like a checkbox staying checked on the wrong item) and unnecessary DOM mutations.",
    practicalExample:
      "Use a stable unique ID from your database (`key={item.id}`). Never use `Math.random()` as a key because it forces React to unmount and remount every item on every single render, destroying focus and hurting performance.",
    codeExample: `{tasks.map((task) => (
  <TaskRow key={task.id} task={task} />
))}

// Avoid index keys on dynamic/sortable lists:
// tasks.map((task, index) => <TaskRow key={index} task={task} />)`,
    codeLanguage: "tsx",
    followUps: [
      {
        question: "When is it actually safe to use the array index as a `key`?",
        answer:
          "Only when the list is completely static: items have no stable IDs, are never reordered, filtered, inserted, or deleted, and hold no local stateful inputs.",
      },
      {
        question: "How can changing a `key` intentionally help reset a component's state?",
        answer:
          "Passing `<EditUserForm key={selectedUser.id} user={selectedUser} />` tells React to unmount the old form and mount a fresh instance with clean initial state whenever the user changes, avoiding brittle `useEffect` reset logic.",
      },
    ],
  },
  {
    slug: "iq60-react-usememo-usecallback",
    category: "React",
    difficulty: "Intermediate",
    question: "What is the difference between `useMemo` and `useCallback`, and when should you NOT use them?",
    simpleExplanation:
      "`useMemo` caches a **computed value** (like a filtered list). `useCallback` caches a **function reference** so children don't see a 'brand-new' callback on every render. Wrapping everything blindly adds complexity without speeding up your app.",
    detailedAnswer:
      "`useMemo(() => compute(a, b), [a, b])` skips re-running `compute` unless `a` or `b` changes. `useCallback(fn, [deps])` returns the same function reference across renders until `deps` change (it is shorthand for `useMemo(() => fn, deps)`). Both exist to avoid genuinely expensive recalculations or to keep props referentially stable when passed to `React.memo`-wrapped children or inside dependency arrays of `useEffect`. Adding them around trivial math or plain HTML button handlers wastes memory and dependency comparison overhead. Note also that the React Compiler can automate much of this memoization in modern React setups.",
    practicalExample:
      "Use `useMemo` when filtering/sorting thousands of table rows on an unrelated state update (like toggling a modal). Use `useCallback` when passing a handler to a heavy memoized chart or grid component, or when referencing a helper inside an effect.",
    codeExample: `const filteredRows = useMemo(
  () => rows.filter((r) => r.name.toLowerCase().includes(query.toLowerCase())),
  [rows, query]
);

const handleSelect = useCallback((id: string) => {
  setSelectedId(id);
}, []);`,
    codeLanguage: "tsx",
    followUps: [
      {
        question: "Does `useCallback` alone prevent a child component from re-rendering?",
        answer:
          "No. A child component still re-renders whenever its parent renders unless the child itself is wrapped in `React.memo` (or compiled with React Compiler) and all of its other props remain shallowly equal.",
      },
      {
        question: "How should you decide whether to optimize a slow React render?",
        answer:
          "Measure first using React DevTools Profiler! Often, moving fast-changing state closer to the component that uses it (state colocation) or passing `children` as props fixes re-render bottlenecks far more cleanly than sprinkling memo hooks everywhere.",
      },
    ],
  },
  {
    slug: "iq60-react-server-vs-client",
    category: "React",
    difficulty: "Intermediate",
    question: "How do React Server Components (RSC) differ from Client Components in frameworks like Next.js?",
    simpleExplanation:
      "Server Components run only on the server, can read databases directly, and send zero component JS to the browser. Client Components (`'use client'`) hydrate in the browser to handle clicks, state, and browser APIs.",
    detailedAnswer:
      "In modern React (such as Next.js App Router), components are Server Components by default. They execute exclusively on the server, can safely use secrets and run database queries directly, and ship only rendered output (not their component code or heavy markdown/date libraries) to the client bundle. Adding `'use client'` marks a boundary for interactive subtrees that need `useState`, `useEffect`, event handlers (`onClick`), or `window`/`localStorage`. Note that Client Components are still pre-rendered to HTML on the server during SSR for fast initial load, then hydrated in the browser.",
    practicalExample:
      "Fetch lesson content and query PostgreSQL inside a Server Component page, then pass only the needed JSON props down into a small `'use client'` `LikeButton` or `FilterBar` leaf component so most of the page sends minimal JavaScript.",
    codeExample: `// Server Component (default in Next.js App Router)
import { db } from "@/lib/db";
import { BookmarkButton } from "./BookmarkButton"; // 'use client'

export default async function LessonPage({ params }: { params: { slug: string } }) {
  const lesson = await db.lesson.findUnique({ where: { slug: params.slug } });
  return (
    <article>
      <h1>{lesson?.title}</h1>
      <BookmarkButton lessonId={lesson!.id} />
    </article>
  );
}`,
    codeLanguage: "tsx",
    followUps: [
      {
        question: "Can a Client Component import a Server Component directly?",
        answer:
          "No — importing a file directly inside a `'use client'` module pulls it into the client bundle. Instead, compose them by passing the Server Component as `children` (or another prop) from a parent Server Component.",
      },
      {
        question: "Why must you be careful about what props you pass from a Server Component to a Client Component?",
        answer:
          "Props crossing the server-to-client boundary must be serializable and are embedded in the client payload sent over the network. Never pass whole database user records containing password hashes, tokens, or internal fields.",
      },
    ],
  },
  {
    slug: "iq60-react-state-stale-closure",
    category: "React",
    difficulty: "Advanced",
    question: "Why doesn't React state update immediately on the next line, and how do functional updaters prevent stale closures?",
    simpleExplanation:
      "State in a single render is a snapshot — calling `setCount(count + 1)` schedules the *next* render instead of mutating `count` right away. Passing a function `setCount(c => c + 1)` tells React to use the very latest queued value.",
    detailedAnswer:
      "Each React render executes with its own immutable snapshot of props and state. Calling `setCount(count + 1)` twice inside one handler reads the same `count` snapshot both times and queues `0 + 1` twice, resulting in `1`. React also batches multiple state updates within event handlers, promises, and timeouts (automatic batching since React 18) for a single re-render. Passing a **functional updater** `setCount(prev => prev + 1)` instructs React to pass the latest pending state through each queued step, eliminating stale-closure bugs in rapid clicks, timers, and async callbacks.",
    practicalExample:
      "When incrementing a counter inside a `setInterval` or applying two back-to-back updates in an async upload handler, always use `prev => ...` so you never overwrite concurrent state changes.",
    codeExample: `function handleDoubleIncrement() {
  // Buggy: reads stale snapshot twice -> adds 1
  // setCount(count + 1);
  // setCount(count + 1);

  // Correct: chains against latest queued state -> adds 2
  setCount((prev) => prev + 1);
  setCount((prev) => prev + 1);
}`,
    codeLanguage: "tsx",
    followUps: [
      {
        question: "When should you use `useRef` instead of `useState`?",
        answer:
          "Use `useRef` for mutable values that need to persist across renders *without* triggering a UI re-render when changed — such as DOM element handles, timer IDs, `AbortController` instances, or previous values.",
      },
      {
        question: "What causes stale state inside a `useEffect` interval, and how do you fix it cleanly?",
        answer:
          "An effect with `[]` dependencies captures the initial render's state inside its closure forever. Either use a functional state updater (`setCount(c => c + 1)`), include the reactive value in the dependency array with proper cleanup, or store mutable callback refs carefully.",
      },
    ],
  },

  // =========================================================================
  // Node.js (3)
  // =========================================================================
  {
    slug: "iq60-node-streams-backpressure",
    category: "Node.js",
    difficulty: "Advanced",
    question: "Why should you use Streams in Node.js for large files, and what is backpressure?",
    simpleExplanation:
      "Reading a 2 GB file with `fs.readFile` tries to shove the whole file into RAM at once. Streams move data chunk by chunk like water through a pipe, and **backpressure** slows the sender down whenever the receiver falls behind.",
    detailedAnswer:
      "Streams (Readable, Writable, Duplex, Transform) process large payloads incrementally using small bounded buffers, keeping memory usage flat regardless of file size. **Backpressure** occurs when a fast producer (e.g., reading from disk) emits chunks faster than a slow consumer (e.g., writing to a slow client socket) can flush them. If ignored, buffered chunks pile up in RAM and crash the process. Using `stream.pipeline()` connects streams cleanly, respects backpressure automatically (pausing reads until `'drain'`), propagates errors, and destroys handles to prevent resource leaks.",
    practicalExample:
      "Use `pipeline()` when serving large CSV exports, compressing logs with `zlib.createGzip()`, or streaming uploaded media directly to object storage instead of buffering entire files in memory.",
    codeExample: `import fs from "node:fs";
import zlib from "node:zlib";
import { pipeline } from "node:stream/promises";

await pipeline(
  fs.createReadStream("large-report.csv"),
  zlib.createGzip(),
  fs.createWriteStream("large-report.csv.gz")
);`,
    codeLanguage: "javascript",
    followUps: [
      {
        question: "Why is `stream.pipeline()` preferred over chaining `.pipe()`?",
        answer:
          "`.pipe()` does not automatically forward errors or destroy upstream/downstream streams when one stage fails, which easily leads to leaked file descriptors and hung requests. `pipeline()` handles cleanup and error propagation in one place.",
      },
      {
        question: "What does `writable.write(chunk)` returning `false` mean?",
        answer:
          "It means the internal buffer has reached its `highWaterMark` — NOT that an error occurred. The caller should pause producing more chunks until the writable stream emits the `'drain'` event.",
      },
    ],
  },
  {
    slug: "iq60-node-event-loop-libuv",
    category: "Node.js",
    difficulty: "Intermediate",
    question: "How does Node.js stay fast for concurrent I/O on one main JS thread, and what blocks it?",
    simpleExplanation:
      "Node hands off waiting work (network, disk, timers) to the OS and `libuv` so the single JavaScript thread stays free to serve other requests. Heavy CPU math (like image resizing or giant JSON loops) blocks *everyone* until it finishes.",
    detailedAnswer:
      "Node.js runs your JavaScript on a single event loop thread backed by **libuv**. Network sockets use OS-level non-blocking I/O (epoll/kqueue/IOCP), while operations lacking uniform async OS APIs (file system I/O, DNS lookups, crypto hashing) run on libuv's thread pool (default 4 threads). While those wait, Node serves thousands of other incoming HTTP requests. However, synchronous CPU-bound JavaScript — giant nested loops, catastrophic regex backtracking (ReDoS), `fs.readFileSync`, or huge synchronous `JSON.parse` — freezes the event loop, spiking latency for every connected user.",
    practicalExample:
      "Never run synchronous password hashing (`pbkdf2Sync`) or image transcoding on the request thread. Use async APIs, offload heavy CPU jobs to **Worker Threads** (`node:worker_threads`), or push long-running work to a background job queue.",
    codeExample: `import crypto from "node:crypto";
import { promisify } from "node:util";

const scryptAsync = promisify(crypto.scrypt);

// Offloaded to libuv thread pool — does not block the event loop
export async function hashPassword(password, salt) {
  const derived = await scryptAsync(password, salt, 64);
  return derived.toString("hex");
}`,
    codeLanguage: "javascript",
    followUps: [
      {
        question: "When should you choose Worker Threads versus running multiple Node.js processes (cluster/containers)?",
        answer:
          "Use Worker Threads for CPU-intensive computation inside one app (image/PDF processing, heavy parsing) because threads share memory efficiently via `ArrayBuffer`/`SharedArrayBuffer`. For scaling HTTP throughput across CPU cores, run multiple stateless Node containers or instances behind a load balancer.",
      },
      {
        question: "What is `process.nextTick()` compared to `setImmediate()`?",
        answer:
          "`process.nextTick()` runs immediately after the current operation before the event loop continues (even before Promises), so recursive calls can starve I/O. `setImmediate()` schedules work in the check phase after I/O polling completes.",
      },
    ],
  },
  {
    slug: "iq60-node-error-handling-async",
    category: "Node.js",
    difficulty: "Intermediate",
    question: "How should you handle errors properly in async Express/Node.js APIs without crashing or leaking internals?",
    simpleExplanation:
      "Catch rejected promises in every route handler, map known errors (validation, auth, not found) to clean 4xx status codes, log full stack traces privately on the server, and return safe generic messages for unexpected 500s.",
    detailedAnswer:
      "Express 4 did not automatically catch rejected promises in `async` route handlers (leading to hung requests or `unhandledRejection` crashes), requiring `try/catch` calling `next(err)` or a wrapper helper; Express 5 forwards rejected promises to error middleware automatically. A clean architecture separates **operational errors** (invalid input → `400`, missing resource → `404`, unauthorized → `401`) from **programmer bugs** (null dereference, broken config → `500`). Centralized 4-argument error middleware `(err, req, res, next)` logs structured error context with a request ID and returns a safe JSON response without leaking SQL queries or stack traces to clients.",
    practicalExample:
      "Define a lightweight `AppError(statusCode, message)` class for expected errors. During production crashes (`uncaughtException` or unrecoverable `unhandledRejection`), log the error, stop accepting new connections gracefully, and let your container orchestrator restart a clean process.",
    codeExample: `// Express 5 (or wrapped Express 4) centralized error middleware
app.use((err, req, res, next) => {
  const status = err.isOperational ? err.statusCode : 500;
  logger.error({ err, requestId: req.id, path: req.originalUrl });

  res.status(status).json({
    error: err.isOperational ? err.message : "Internal server error",
    requestId: req.id,
  });
});`,
    codeLanguage: "javascript",
    followUps: [
      {
        question: "Why shouldn't you blindly keep running a Node.js process after an `uncaughtException`?",
        answer:
          "After an unexpected exception, in-memory state, open database transactions, or locks may be corrupted. The safest practice is to log synchronously, trigger graceful shutdown, and allow PM2/Docker/Kubernetes to spawn a fresh healthy process.",
      },
      {
        question: "Why is returning a `requestId` in 500 JSON responses useful for debugging?",
        answer:
          "Users can report the short correlation ID without seeing sensitive server details, and engineers can immediately look up the exact matching stack trace and timing logs in observability tools.",
      },
    ],
  },

  // =========================================================================
  // Java (3)
  // =========================================================================
  {
    slug: "iq60-java-jvm-jre-jdk",
    category: "Java",
    difficulty: "Beginner",
    question: "Explain the difference between JVM, JRE, and JDK, and how Java stays platform-independent.",
    simpleExplanation:
      "The **JVM** runs compiled Java bytecode on your OS. The **JRE** is the JVM plus core runtime libraries needed to run apps. The **JDK** includes the runtime plus developer tools like `javac` to compile and debug code.",
    detailedAnswer:
      "Java achieves 'write once, run anywhere' by compiling `.java` source files via `javac` into platform-neutral **bytecode** (`.class` files). The **JVM** (Java Virtual Machine) is platform-specific: it verifies bytecode, manages heap memory with garbage collection, and executes bytecode via interpretation plus **JIT (Just-In-Time)** compilation that optimizes hot code paths into fast native machine code. The **JRE** packages the JVM with standard runtime libraries (`java.base`, etc.). Modern Java (Java 11+) primarily distributes the **JDK** and encourages shipping slim custom runtimes via `jlink` inside containers.",
    practicalExample:
      "You compile your Spring Boot app using a full JDK inside a Docker build stage, then copy the runnable JAR into a lightweight runtime image containing only the minimal JRE/JDK modules needed to execute it.",
    codeExample: `// 1. Compile source to platform-independent bytecode
//    javac Hello.java   -> produces Hello.class
// 2. Run bytecode on any OS with a compatible JVM
//    java Hello
public class Hello {
    public static void main(String[] args) {
        System.out.println("Runs on any JVM!");
    }
}`,
    codeLanguage: "java",
    followUps: [
      {
        question: "How does Java's JIT compiler make long-running server apps fast?",
        answer:
          "Instead of translating every line to machine code ahead of time, the JVM profiles running code and compiles frequently executed ('hot') methods directly into optimized native machine code, often applying aggressive inlining and escape analysis.",
      },
      {
        question: "Is the JVM itself platform-independent?",
        answer:
          "No — the *bytecode* is platform-independent, whereas each operating system and CPU architecture (Linux x64, macOS ARM64, Windows x64) needs its own JVM implementation.",
      },
    ],
  },
  {
    slug: "iq60-java-collections-list-set-map",
    category: "Java",
    difficulty: "Intermediate",
    question: "When would you choose `ArrayList`, `LinkedList`, `HashSet`, `HashMap`, or `ConcurrentHashMap` in Java?",
    simpleExplanation:
      "Use `ArrayList` for ordered lists (fast index lookup), `HashSet` for unique membership checks, `HashMap` for single-thread key-value lookups, and `ConcurrentHashMap` when multiple threads read/write at the same time.",
    detailedAnswer:
      "`ArrayList` backs elements with a contiguous resizable array, giving `O(1)` random access and great CPU cache locality (making it faster than `LinkedList` even for many inserts/scans). `LinkedList` uses doubly linked node objects (`O(n)` lookup, extra memory overhead per node) and is rarely needed outside `ArrayDeque`-style queue/deque operations (where `ArrayDeque` still wins). `HashSet` stores unique elements in `O(1)` average time. `HashMap` maps keys to values in `O(1)` average time but is **not thread-safe**. `ConcurrentHashMap` supports safe concurrent reads and fine-grained bucket-level writes without locking the entire map.",
    practicalExample:
      "Track seen request IDs in a `HashSet`, cache user lookups per thread in a `HashMap`, and share a thread-safe in-memory rate counter across Spring Boot request threads using `ConcurrentHashMap`.",
    codeExample: `import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.LongAdder;

ConcurrentHashMap<String, LongAdder> hits = new ConcurrentHashMap<>();
hits.computeIfAbsent("/api/tasks", k -> new LongAdder()).increment();`,
    codeLanguage: "java",
    followUps: [
      {
        question: "What happens if two keys collide into the same `HashMap` bucket in modern Java (Java 8+)?",
        answer:
          "Normally colliding entries sit in a linked list within the bucket. Once a single bucket crosses a threshold (8 nodes, assuming table capacity >= 64), Java converts it into a balanced red-black tree, improving worst-case lookup from `O(n)` to `O(log n)`.",
      },
      {
        question: "Why is `ArrayDeque` generally preferred over `LinkedList` for implementing a stack or queue in Java?",
        answer:
          "`ArrayDeque` stores elements in a contiguous circular array with zero per-node wrapper allocations, lower memory use, and much better cache locality than `LinkedList`.",
      },
    ],
  },
  {
    slug: "iq60-java-checked-vs-unchecked",
    category: "Java",
    difficulty: "Intermediate",
    question: "What is the difference between checked and unchecked exceptions in Java, and why use `try-with-resources`?",
    simpleExplanation:
      "Checked exceptions (like `IOException`) force the caller to handle or declare them at compile time. Unchecked exceptions (`RuntimeException`, like `NullPointerException`) represent bugs or unrecoverable states. `try-with-resources` closes files and DB connections automatically even when errors happen.",
    detailedAnswer:
      "Checked exceptions inherit from `Exception` (excluding `RuntimeException`) and signal recoverable external conditions — like missing files or dropped network sockets — so the compiler requires a `try/catch` or `throws` clause. Unchecked exceptions inherit from `RuntimeException` and signal programming mistakes or domain rule violations (e.g., `IllegalArgumentException`, `NullPointerException`). Always release resources implementing `AutoCloseable` (streams, JDBC `Connection`, `PreparedStatement`, `ResultSet`) using `try-with-resources`, which guarantees `.close()` runs reliably and preserves suppressed exceptions cleanly.",
    practicalExample:
      "Throw a domain-specific unchecked exception (like `OrderNotFoundException`) in Spring services handled by `@RestControllerAdvice`, and wrap every JDBC query or file reader inside `try-with-resources` so connections never leak.",
    codeExample: `try (var conn = dataSource.getConnection();
     var stmt = conn.prepareStatement("SELECT id FROM users WHERE email = ?")) {
    stmt.setString(1, email);
    try (var rs = stmt.executeQuery()) {
        return rs.next();
    }
} // conn, stmt, and rs are closed automatically in reverse order`,
    codeLanguage: "java",
    followUps: [
      {
        question: "Why should you avoid swallowing exceptions with an empty `catch (Exception e) {}` block?",
        answer:
          "Silently discarding errors hides root causes, leaves the program in an inconsistent state, and turns simple bugs into hours of guesswork. Always either handle meaningfully, rethrow with context, or log appropriately.",
      },
      {
        question: "What happens if both the `try` block and the automatic `close()` call throw an exception?",
        answer:
          "Unlike a naive `try/finally` block (where the `finally` error overwrites the original error), `try-with-resources` preserves the primary exception and attaches the close error as a suppressed exception accessible via `e.getSuppressed()`.",
      },
    ],
  },

  // =========================================================================
  // Python (3)
  // =========================================================================
  {
    slug: "iq60-py-mutable-default-args",
    category: "Python",
    difficulty: "Beginner",
    question: "Why are mutable default arguments (like `def add(item, items=[])`) a classic Python bug?",
    simpleExplanation:
      "Python builds default argument values **once** when the function is defined, not every time it is called. So every call shares the exact same list, accidentally mixing old items into new calls.",
    detailedAnswer:
      "Default parameter expressions in Python are evaluated a single time at function-definition time (`def`). If the default is mutable (`[]`, `{}`, `set()`), every caller that omits that argument mutates the exact same object stored on the function's `__defaults__` attribute. The idiomatic fix is to default to `None` (immutable sentinel) and initialize a fresh list or dict inside the function body.",
    practicalExample:
      "Whenever writing helper functions that collect tags, errors, or headers, use `tags: list[str] | None = None` and immediately assign `tags = [] if tags is None else tags` inside the function.",
    codeExample: `# Buggy: all calls share ONE list object
# def add_tag(tag: str, tags: list[str] = []) -> list[str]: ...

# Safe idiomatic pattern
def add_tag(tag: str, tags: list[str] | None = None) -> list[str]:
    result = [] if tags is None else list(tags)
    result.append(tag)
    return result`,
    codeLanguage: "python",
    followUps: [
      {
        question: "How do Python `dataclasses` solve this problem for mutable field defaults?",
        answer:
          "`dataclasses` forbids plain mutable defaults like `tags: list[str] = []` and raises a `ValueError`. Instead, use `tags: list[str] = field(default_factory=list)` so each instance gets its own fresh list.",
      },
      {
        question: "Why is `is None` preferred over `== None` in Python?",
        answer:
          "`None` is a singleton object, so `is` checks identity directly and cannot be tricked by custom classes that override `__eq__`.",
      },
    ],
  },
  {
    slug: "iq60-py-generators-iterators",
    category: "Python",
    difficulty: "Intermediate",
    question: "What is a Python generator (`yield`), and how does it differ from returning a list?",
    simpleExplanation:
      "A list cooks the whole buffet before letting anyone eat, using lots of memory. A generator prepares **one plate at a time** on demand using `yield`, keeping memory usage tiny even for multi-gigabyte files.",
    detailedAnswer:
      "Calling a function containing `yield` does not run its body immediately — it returns a lazy generator object implementing the iterator protocol (`__iter__`, `__next__`). Each time `next()` is called (such as during a `for` loop), execution resumes right after the last `yield`, preserving local variables until the next `yield` or `StopIteration`. Generators run in `O(1)` extra memory compared to `O(n)` for building an entire list, though they are single-pass (exhausted after one loop unless recreated).",
    practicalExample:
      "Use a generator to stream and parse huge server log files line by line or paginate millions of database rows without blowing up container RAM.",
    codeExample: `def read_error_lines(path: str):
    with open(path, encoding="utf-8") as handle:
        for line in handle:
            if "ERROR" in line:
                yield line.strip()

for err in read_error_lines("app.log"):
    print(err)`,
    codeLanguage: "python",
    followUps: [
      {
        question: "Can you iterate over the same generator twice or access `gen[0]`?",
        answer:
          "No. Generators are single-pass lazy streams and do not support indexing or `len()`. Once exhausted, looping over them yields zero items; convert to a list only if you genuinely need random access or multiple passes and the data fits comfortably in memory.",
      },
      {
        question: "What is the syntax difference between a list comprehension and a generator expression?",
        answer:
          "Square brackets `[x * x for x in range(1000)]` allocate the full list in memory immediately; parentheses `(x * x for x in range(1000))` create a lazy generator evaluated item by item.",
      },
    ],
  },
  {
    slug: "iq60-py-decorators-closures",
    category: "Python",
    difficulty: "Intermediate",
    question: "How do Python decorators work under the hood, and why should you use `@functools.wraps`?",
    simpleExplanation:
      "A decorator is a wrapper function that takes your function and returns an upgraded version (adding logging, timing, or auth checks) without rewriting the function body. `@functools.wraps` keeps the original name and docstring intact.",
    detailedAnswer:
      "Because functions are first-class objects in Python, `@my_decorator` above `def foo()` is simply syntactic sugar for `foo = my_decorator(foo)`. The decorator receives `foo`, defines an inner wrapper closure that runs extra logic before/after calling `foo(*args, **kwargs)`, and returns the wrapper. Without `@functools.wraps(func)`, `foo.__name__` becomes `'wrapper'` and docstrings/type metadata get lost, which breaks debugging, logging, and frameworks like FastAPI or pytest that inspect signatures.",
    practicalExample:
      "Decorators power cross-cutting concerns across Python: `@app.get(...)` routing in FastAPI, `@login_required` in Django, `@functools.lru_cache` memoization, and timing/retry wrappers around API calls.",
    codeExample: `import functools
import time

def log_duration(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        try:
            return func(*args, **kwargs)
        finally:
            ms = (time.perf_counter() - start) * 1000
            print(f"{func.__name__} took {ms:.2f}ms")
    return wrapper`,
    codeLanguage: "python",
    followUps: [
      {
        question: "How do you preserve return values when writing a decorator?",
        answer:
          "Capture and return the result of `func(*args, **kwargs)` inside the wrapper function. Forgetting `return` causes every decorated function to silently return `None`.",
      },
      {
        question: "What changes if you need a decorator that accepts arguments, like `@retry(times=3)`?",
        answer:
          "You add one extra outer factory function: `retry(times)` returns the actual decorator function, which in turn takes `func` and returns `wrapper`.",
      },
    ],
  },

  // =========================================================================
  // SQL (4)
  // =========================================================================
  {
    slug: "iq60-sql-where-vs-having",
    category: "SQL",
    difficulty: "Beginner",
    question: "What is the difference between `WHERE` and `HAVING`, and in what logical order does SQL run clauses?",
    simpleExplanation:
      "`WHERE` filters individual rows **before** grouping. `HAVING` filters whole groups **after** `GROUP BY` calculates aggregates like `COUNT()` or `SUM()`.",
    detailedAnswer:
      "SQL executes logically in a different order than you write it: `FROM / JOIN` → `WHERE` → `GROUP BY` → `HAVING` → `SELECT` → `DISTINCT` → `ORDER BY` → `LIMIT / OFFSET`. Because `WHERE` runs before grouping, it cannot reference aggregate functions like `SUM(amount)`. Conversely, filtering non-aggregate conditions (like `status = 'paid'`) inside `WHERE` shrinks the dataset early so `GROUP BY` does less work and can leverage indexes.",
    practicalExample:
      "To find customers who spent over $500 on paid orders, filter `status = 'paid'` in `WHERE`, group by `user_id`, and filter `SUM(amount) > 500` in `HAVING`.",
    codeExample: `SELECT user_id, SUM(amount) AS total_spent
FROM orders
WHERE status = 'paid'
GROUP BY user_id
HAVING SUM(amount) > 500
ORDER BY total_spent DESC;`,
    codeLanguage: "sql",
    followUps: [
      {
        question: "Why does `SELECT amount AS a FROM orders WHERE a > 100` fail in PostgreSQL?",
        answer:
          "Because `WHERE` executes logically *before* `SELECT`, so the column alias `a` does not exist yet during `WHERE` evaluation. You must repeat the expression or wrap it in a subquery/CTE.",
      },
      {
        question: "Can you use `HAVING` without `GROUP BY`?",
        answer:
          "Yes — SQL treats the entire filtered table as a single group, so `SELECT COUNT(*) FROM orders HAVING COUNT(*) > 0` is valid (though rarely needed in day-to-day queries).",
      },
    ],
  },
  {
    slug: "iq60-sql-window-functions",
    category: "SQL",
    difficulty: "Intermediate",
    question: "How do SQL window functions differ from `GROUP BY`, and compare `ROW_NUMBER`, `RANK`, and `DENSE_RANK`?",
    simpleExplanation:
      "`GROUP BY` collapses many rows into one summary row. Window functions calculate rankings or running totals **without collapsing rows** — every original row keeps its details plus the calculated metric.",
    detailedAnswer:
      "Window functions (`func(...) OVER (PARTITION BY ... ORDER BY ...)`) operate across a slice of rows related to the current row while preserving row identity. Common examples include ranking (`ROW_NUMBER`, `RANK`, `DENSE_RANK`), running aggregates (`SUM(...) OVER`), and row comparisons (`LAG`, `LEAD`). On ties `[100, 100, 90]`: `ROW_NUMBER()` outputs `1, 2, 3` (always unique); `RANK()` outputs `1, 1, 3` (leaves gaps); `DENSE_RANK()` outputs `1, 1, 2` (no gaps).",
    practicalExample:
      "Use `ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY created_at DESC)` inside a CTE to grab each customer's single most recent order cleanly.",
    codeExample: `WITH ranked_orders AS (
  SELECT
    id, user_id, amount,
    ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY created_at DESC) AS rn
  FROM orders
)
SELECT id, user_id, amount
FROM ranked_orders
WHERE rn = 1;`,
    codeLanguage: "sql",
    followUps: [
      {
        question: "Can you filter a window function directly inside the `WHERE` clause?",
        answer:
          "No, because `WHERE` executes before window functions are evaluated. Wrap the query in a CTE or subquery first, then filter on the computed alias in the outer `WHERE`.",
      },
      {
        question: "How do `LAG()` and `LEAD()` help in analytics queries?",
        answer:
          "`LAG()` accesses a value from a previous row and `LEAD()` from a following row within the partition, letting you calculate month-over-month revenue growth or session gaps without an expensive self-join.",
      },
    ],
  },
  {
    slug: "iq60-sql-cte-vs-subquery",
    category: "SQL",
    difficulty: "Intermediate",
    question: "What is a Common Table Expression (CTE), and when do you prefer it over a nested subquery?",
    simpleExplanation:
      "A CTE (`WITH name AS (...)`) gives a temporary name to a step in your SQL query so it reads top-to-bottom like a recipe instead of Russian nesting dolls of subqueries.",
    detailedAnswer:
      "CTEs improve readability, maintainability, and reuse when you need to reference the same intermediate result set multiple times in a query. They also unlock **recursive CTEs** (`WITH RECURSIVE`), which traverse hierarchies like org charts, nested categories, or comment trees directly in SQL. In modern PostgreSQL (12+), non-recursive CTEs referenced once are inlined automatically by the query planner just like subqueries — and you can explicitly write `MATERIALIZED` or `NOT MATERIALIZED` when tuning.",
    practicalExample:
      "Break a complex funnel report into named steps (`active_users`, `completed_onboarding`, `paid_users`) so teammates can verify each stage in seconds.",
    codeExample: `WITH active_users AS (
  SELECT id FROM users WHERE last_login_at >= NOW() - INTERVAL '30 days'
),
paid_totals AS (
  SELECT user_id, SUM(amount) AS total
  FROM orders
  WHERE status = 'paid'
  GROUP BY user_id
)
SELECT a.id, COALESCE(p.total, 0) AS revenue
FROM active_users a
LEFT JOIN paid_totals p ON p.user_id = a.id;`,
    codeLanguage: "sql",
    followUps: [
      {
        question: "Does a CTE create a permanent table or persist after the query finishes?",
        answer:
          "No. A CTE exists only for the single SQL statement that defines it. If you need a reusable saved query use a `VIEW`, or a `MATERIALIZED VIEW` / temporary table when you want cached results.",
      },
      {
        question: "What problem does `WITH RECURSIVE` solve that plain joins cannot?",
        answer:
          "Plain self-joins require a fixed number of levels (e.g., 3 levels deep). A recursive CTE handles arbitrarily deep hierarchies like nested menus, file trees, or manager-employee chains.",
      },
    ],
  },
  {
    slug: "iq60-sql-injection-parameterized",
    category: "SQL",
    difficulty: "Beginner",
    question: "What is SQL injection, and how do parameterized queries prevent it completely?",
    simpleExplanation:
      "SQL injection happens when you glue raw user text into a SQL string, letting an attacker sneak in extra SQL commands. Parameterized queries keep the SQL *code* and the user *data* in separate envelopes so input can never execute as SQL.",
    detailedAnswer:
      "String concatenation mixes trusted query syntax with untrusted user input. An attacker submitting `' OR '1'='1` (or stacked commands) alters the query's abstract syntax tree, bypassing login checks or dumping tables. **Parameterized queries** (prepared statements) send the query template with placeholders (`$1`, `?`) first and bind user values separately. The database engine treats bound parameters strictly as literal data — never as executable SQL syntax. Note that table names, column names, and `ASC`/`DESC` cannot be parameterized and must be strictly **allow-listed** in code.",
    practicalExample:
      "Always pass parameters (`pool.query('SELECT ... WHERE email = $1', [email])`) or use an ORM query builder like Prisma/SQLAlchemy safely — and still beware raw SQL helpers like `$queryRawUnsafe`.",
    codeExample: `// UNSAFE: string interpolation allows SQL injection
// const q = \`SELECT id, email FROM users WHERE email = '\${email}'\`;

// SAFE: parameterized query keeps SQL structure separate from data
const result = await pool.query(
  "SELECT id, email FROM users WHERE email = $1",
  [email]
);`,
    codeLanguage: "javascript",
    followUps: [
      {
        question: "Why can't you parameterize an `ORDER BY` column name, and how do you handle dynamic sorting safely?",
        answer:
          "Parameters represent literal values, not SQL identifiers. Map allowed sort strings from the client through a strict allow-list dictionary in code (e.g., `const allowed = { newest: 'created_at DESC', price: 'price_cents ASC' }`) and reject unknown values.",
      },
      {
        question: "Does using an ORM like Prisma guarantee zero SQL injection everywhere?",
        answer:
          "Standard typed ORM methods parameterize queries automatically, which protects the common path. However, calling raw unsafe string-interpolation APIs (such as `$queryRawUnsafe` with template strings) reintroduces SQL injection.",
      },
    ],
  },

  // =========================================================================
  // Databases (3)
  // =========================================================================
  {
    slug: "iq60-db-acid-transactions",
    category: "Databases",
    difficulty: "Intermediate",
    question: "What do the ACID properties mean in relational databases?",
    simpleExplanation:
      "ACID ensures multi-step database changes behave reliably: **Atomicity** (all or nothing), **Consistency** (rules always hold), **Isolation** (concurrent transactions don't corrupt each other), and **Durability** (committed data survives crashes).",
    detailedAnswer:
      "**Atomicity** wraps multiple writes in a transaction so if step 2 fails, step 1 rolls back cleanly. **Consistency** guarantees constraints (`PRIMARY KEY`, `FOREIGN KEY`, `CHECK`, `UNIQUE`) remain valid before and after commit. **Isolation** controls what concurrent transactions see (e.g., Read Committed vs Repeatable Read vs Serializable) to prevent dirty reads, lost updates, or race conditions. **Durability** ensures once `COMMIT` succeeds, changes are persisted via write-ahead logs (WAL) even if power fails immediately afterward.",
    practicalExample:
      "Transferring $100 between bank accounts must decrement Account A AND increment Account B inside one transaction with row checks (`WHERE balance >= 100`) so money is never lost, duplicated, or overdrawn during concurrent requests.",
    codeExample: `BEGIN;

UPDATE accounts
SET balance_cents = balance_cents - 10000
WHERE id = $1 AND balance_cents >= 10000;

UPDATE accounts
SET balance_cents = balance_cents + 10000
WHERE id = $2;

COMMIT;`,
    codeLanguage: "sql",
    followUps: [
      {
        question: "What is a race condition in checkout inventory even if you check stock before updating?",
        answer:
          "Two users can both read `stock = 1` at the same time before either writes `stock = 0` (time-of-check to time-of-use). Prevent overselling with an atomic conditional update (`UPDATE products SET stock = stock - 1 WHERE id = $1 AND stock >= 1`) and verify `rowCount === 1`, or lock the row using `SELECT ... FOR UPDATE`.",
      },
      {
        question: "Why do most databases default to Read Committed rather than Serializable isolation?",
        answer:
          "Serializable offers the strongest correctness guarantees against subtle anomalies, but adds lock contention or serialization retry errors under heavy concurrency. Read Committed balances strong practical protection with high throughput — and developers add explicit locks or atomic updates on critical rows.",
      },
    ],
  },
  {
    slug: "iq60-db-normalization-vs-denorm",
    category: "Databases",
    difficulty: "Intermediate",
    question: "Explain database normalization (1NF–3NF) and when intentional denormalization makes sense.",
    simpleExplanation:
      "Normalization splits data into focused tables so each fact lives in **one place** (preventing mismatched updates). Denormalization deliberately duplicates a summary or snapshot to make heavy reads faster when joins become a bottleneck.",
    detailedAnswer:
      "**1NF**: atomic column values and no repeating comma-separated groups. **2NF**: in 1NF and every non-key column depends on the *entire* primary key (matters for composite keys). **3NF**: in 2NF and no non-key column depends transitively on another non-key column (e.g., store `customer_id`, not `customer_city` on `orders`). Normalization prevents insert, update, and delete anomalies. **Denormalization** intentionally duplicates specific data — either for historical accuracy (storing `unit_price_cents` on `order_items` so later price edits don't rewrite past invoices) or read performance (caching `comment_count` or using materialized views).",
    practicalExample:
      "Start normalized (3NF) by default for transactional systems. Denormalize selectively — like snapshotting the shipping address on an order or caching `likes_count` updated transactionally — only when justified by business history or measured query latency.",
    codeExample: `-- Historical snapshot (good denormalization):
-- product.price_cents can change tomorrow without altering past orders
CREATE TABLE order_items (
  id UUID PRIMARY KEY,
  order_id UUID NOT NULL REFERENCES orders(id),
  product_id UUID NOT NULL REFERENCES products(id),
  quantity INT NOT NULL CHECK (quantity > 0),
  unit_price_cents INT NOT NULL
);`,
    codeLanguage: "sql",
    followUps: [
      {
        question: "What is an 'update anomaly' in an unnormalized table?",
        answer:
          "If a customer's email is duplicated across 500 rows in an `orders` table and they update their email, failing to update even one row leaves contradictory data in the database.",
      },
      {
        question: "What should you check before denormalizing a table for speed?",
        answer:
          "Inspect `EXPLAIN ANALYZE` first: missing composite indexes, N+1 ORM queries, or fetching unused columns usually cause slow reads far more often than a healthy normalized join does.",
      },
    ],
  },
  {
    slug: "iq60-db-sql-vs-nosql",
    category: "Databases",
    difficulty: "Beginner",
    question: "How do you choose between a SQL (relational) database and a NoSQL database?",
    simpleExplanation:
      "Choose SQL (like PostgreSQL) when your data has clear relationships, joins, and needs strict transactions. Choose NoSQL when your data is mostly self-contained documents, ultra-high-volume key-value lookups, or rapidly evolving unstructured records.",
    detailedAnswer:
      "Relational databases (PostgreSQL, MySQL) enforce schemas, foreign keys, rich joins, ad-hoc analytics, and strong ACID transactions — and modern PostgreSQL even handles semi-structured JSON well via `JSONB`. NoSQL databases trade off cross-table joins or multi-document constraints for specific access patterns and horizontal partitioning: **Key-Value** (Redis, DynamoDB) for caching/sessions; **Document** (MongoDB) for nested catalogs/CMS blobs; **Wide-Column** (Cassandra) for massive append-heavy time-series/events. Start with the access patterns, consistency needs, and team expertise rather than hype.",
    practicalExample:
      "Use PostgreSQL as the primary source of truth for users, orders, tasks, and permissions — and pair it with Redis for ephemeral caches, rate limiting, and session lookups when read traffic grows.",
    codeExample: `-- PostgreSQL handles relational integrity AND flexible JSON metadata
CREATE TABLE products (
  id UUID PRIMARY KEY,
  category_id UUID NOT NULL REFERENCES categories(id),
  name TEXT NOT NULL,
  price_cents INT NOT NULL,
  attributes JSONB NOT NULL DEFAULT '{}'::jsonb
);`,
    codeLanguage: "sql",
    followUps: [
      {
        question: "Can a modern SQL database store flexible JSON documents without sacrificing ACID guarantees?",
        answer:
          "Yes. PostgreSQL's `JSONB` column stores indexed binary JSON alongside strictly typed relational columns, letting you keep foreign keys for core fields while accommodating varying product specs.",
      },
      {
        question: "What common misconception do beginners have about 'schemaless' document databases?",
        answer:
          "They aren't truly schema-free — the schema just moves from the database engine into your application code, so teams still need strict runtime validation (e.g., Zod, Pydantic) and careful handling of old document versions.",
      },
    ],
  },

  // =========================================================================
  // REST APIs (3)
  // =========================================================================
  {
    slug: "iq60-api-jwt-vs-sessions",
    category: "REST APIs",
    difficulty: "Intermediate",
    question: "Compare stateful session cookies versus JWTs — and is a JWT encrypted?",
    simpleExplanation:
      "**No — a standard JWT (JWS) is signed, NOT encrypted.** Anyone who grabs a JWT can Base64URL-decode and read its payload (it only proves the token wasn't tampered with). Session cookies keep only an opaque random ID in the browser and store user state safely on the server.",
    detailedAnswer:
      "A standard JSON Web Token (JWS — JSON Web Signature) consists of `header.payload.signature`, Base64URL-encoded. The signature guarantees integrity (tamper detection), **not confidentiality** — never put passwords, secrets, or sensitive PII inside a standard JWT payload (confidentiality requires **JWE**, JSON Web Encryption, which is not the default). Stateful **server sessions** issue a cryptographically random opaque session ID stored in an `HttpOnly`, `Secure`, `SameSite` cookie and look up session state in PostgreSQL or Redis. Sessions allow **instant revocation** (logout, stolen-device kick), whereas stateless JWTs cannot be revoked instantly without short TTLs plus refresh-token rotation or a server-side denylist.",
    practicalExample:
      "For most browser-based web apps, prefer opaque `HttpOnly` + `Secure` + `SameSite=Lax` session cookies (instant logout, zero token leakage to XSS scripts reading `localStorage`). Use short-lived signed JWT access tokens (e.g., 5–15 min) for federated OAuth/OIDC or decoupled service-to-service APIs.",
    codeExample: `// Decoding a standard JWS payload requires NO secret key!
const [, payloadB64] = token.split(".");
const decoded = JSON.parse(
  Buffer.from(payloadB64, "base64url").toString("utf8")
);
// Anyone holding the token can read 'sub', 'role', 'exp' — never store secrets here!

// Recommended browser cookie flags for session IDs or auth tokens:
res.cookie("sid", randomOpaqueId, {
  httpOnly: true,   // JS cannot read it (reduces XSS theft)
  secure: true,     // HTTPS only
  sameSite: "lax",  // CSRF mitigation
});`,
    codeLanguage: "javascript",
    followUps: [
      {
        question: "Why is storing JWTs in `localStorage` risky compared to `HttpOnly` cookies?",
        answer:
          "Any Cross-Site Scripting (XSS) vulnerability (or compromised third-party script) can read `localStorage` immediately and exfiltrate the token. An `HttpOnly` cookie cannot be read by JavaScript, reducing token-theft risk (while pairing with `SameSite` and CSRF tokens protects against cross-site form/request forgery).",
      },
      {
        question: "How do you safely handle logout when using JWT access tokens?",
        answer:
          "Keep access tokens very short-lived (e.g., 5–15 minutes), store revocable refresh tokens server-side (hashed in the DB with rotation), delete the refresh token on logout, and optionally maintain a short-TTL revocation list in Redis for high-security actions.",
      },
    ],
  },
  {
    slug: "iq60-api-authn-vs-authz",
    category: "REST APIs",
    difficulty: "Beginner",
    question: "What is the difference between Authentication (AuthN) and Authorization (AuthZ), and which HTTP status codes match each?",
    simpleExplanation:
      "**Authentication (AuthN)** proves *who you are* (like showing your ID at reception). **Authorization (AuthZ)** checks *what you're allowed to do* (like whether your badge unlocks the server room).",
    detailedAnswer:
      "AuthN verifies identity via credentials, passkeys, OAuth/OIDC, or session cookies. Failing AuthN returns **`401 Unauthorized`** (historically misnamed — it really means *unauthenticated*). AuthZ runs *after* identity is established and verifies permissions using models like RBAC (Role-Based Access Control: `USER`, `ADMIN`) or attribute/ownership checks (ABAC: `invoice.ownerId === req.user.id`). Failing AuthZ returns **`403 Forbidden`**. Forgetting ownership checks causes **IDOR** (Insecure Direct Object Reference), letting User A read or delete User B's record simply by changing `:id` in the URL.",
    practicalExample:
      "Every protected endpoint must verify identity first (401), then verify both role and resource ownership directly inside the database query or policy guard (403).",
    codeExample: `app.delete("/api/invoices/:id", async (req, res) => {
  // 1. Authentication (AuthN): who are you?
  if (!req.user) {
    return res.status(401).json({ error: "Authentication required" });
  }

  const invoice = await db.invoice.findUnique({ where: { id: req.params.id } });
  if (!invoice) return res.status(404).json({ error: "Invoice not found" });

  // 2. Authorization (AuthZ): are you allowed to delete THIS invoice?
  const isAllowed = invoice.ownerId === req.user.id || req.user.role === "ADMIN";
  if (!isAllowed) {
    return res.status(403).json({ error: "Forbidden" });
  }

  await db.invoice.delete({ where: { id: invoice.id } });
  return res.status(204).end();
});`,
    codeLanguage: "javascript",
    followUps: [
      {
        question: "Why should you never trust a `role` or `userId` sent inside the HTTP request body for authorization?",
        answer:
          "Clients control request bodies completely and can easily edit `role: 'ADMIN'` or someone else's `userId`. Always derive the acting user and role from the verified server-side session or cryptographically verified token.",
      },
      {
        question: "When might an API intentionally return `404` instead of `403` on unauthorized access?",
        answer:
          "When leaking whether a private resource ID exists would be a security issue (e.g., private documents or secret tenant records), returning `404 Not Found` avoids confirming the record exists.",
      },
    ],
  },
  {
    slug: "iq60-api-idempotency-pagination",
    category: "REST APIs",
    difficulty: "Intermediate",
    question: "What does idempotency mean in REST APIs, and how does cursor pagination beat offset pagination?",
    simpleExplanation:
      "An **idempotent** request produces the same final state whether it runs once or five times (crucial when networks retry). **Cursor pagination** uses a bookmark (`created_at, id`) instead of `OFFSET 10000`, staying fast and avoiding skipped/duplicate rows.",
    detailedAnswer:
      "`GET`, `HEAD`, `PUT`, and `DELETE` are defined as idempotent by HTTP semantics; `POST` is NOT idempotent by default (retrying a payment `POST` could charge twice). For critical `POST` endpoints, accept a client-generated `Idempotency-Key` header, store the key + response atomically, and replay the original result on retries. For large feeds, `LIMIT 20 OFFSET 50000` forces the database to scan and discard 50,000 rows and drifts when new items are inserted. **Cursor (keyset) pagination** seeks directly via an indexed bookmark (`WHERE (created_at, id) < ($1, $2)`), running in consistent fast time.",
    practicalExample:
      "Payment gateways like Stripe use `Idempotency-Key` headers on checkout calls so mobile clients retrying after flaky Wi-Fi never double-charge customers. Social/activity feeds use cursor pagination for reliable infinite scroll.",
    codeExample: `-- Offset pagination drifts and slows down at deep pages:
-- SELECT * FROM posts ORDER BY created_at DESC LIMIT 20 OFFSET 50000;

-- Cursor (keyset) pagination uses composite index (created_at DESC, id DESC):
SELECT id, title, created_at
FROM posts
WHERE (created_at, id) < ($1, $2)
ORDER BY created_at DESC, id DESC
LIMIT 20;`,
    codeLanguage: "sql",
    followUps: [
      {
        question: "What is the difference between a 'safe' HTTP method and an 'idempotent' HTTP method?",
        answer:
          "Safe methods (`GET`, `HEAD`) are read-only and do not modify server state. Idempotent methods (`PUT`, `DELETE`, plus safe methods) *may* modify state, but repeating the identical request leaves the server in the same state as sending it once.",
      },
      {
        question: "When is offset pagination still acceptable despite cursor pagination's advantages?",
        answer:
          "Offset works fine for small admin tables (under a few thousand rows) where users genuinely need to jump directly to 'Page 7 of 12'.",
      },
    ],
  },

  // =========================================================================
  // Git (2)
  // =========================================================================
  {
    slug: "iq60-git-reset-vs-revert",
    category: "Git",
    difficulty: "Intermediate",
    question: "What is the difference between `git reset` (`--soft`, `--mixed`, `--hard`) and `git revert`?",
    simpleExplanation:
      "`git reset` rewinds branch history (safe only on unpushed local commits). `git revert` creates a **new forward commit** that cleanly undoes an earlier commit — making it safe for shared branches like `main`.",
    detailedAnswer:
      "`git reset` moves the current branch pointer backward: `--soft` keeps changes staged; `--mixed` (default) keeps changes unstaged in your working directory; `--hard` **discards** uncommitted tracked changes and resets both index and working tree (risking data loss). Because `reset` rewrites commit history, using it on pushed shared branches forces teammates into broken histories. `git revert <sha>` computes the inverse patch and records a brand-new commit, preserving history cleanly so everyone can simply `git pull`.",
    practicalExample:
      "Use `git reset --soft HEAD~1` when you accidentally committed locally and want to tweak the commit message or add a forgotten file. Use `git revert abc1234` when a broken PR already merged into `main`.",
    codeExample: `# Undo last local commit, keep edits staged
git reset --soft HEAD~1

# Safely undo a commit already pushed to shared 'main'
git revert abc1234
git push origin main`,
    codeLanguage: "bash",
    followUps: [
      {
        question: "If you accidentally ran `git reset --hard`, can you still recover lost commits?",
        answer:
          "Yes — `git reflog` records recent positions of `HEAD` (usually kept ~30–90 days locally). Find the previous commit SHA in `git reflog` and reset/branch back to it. Note: uncommitted changes that were never committed cannot be recovered from reflog.",
      },
      {
        question: "When should you use `git restore` instead of `git checkout`?",
        answer:
          "In modern Git, `git restore` focuses strictly on discarding working-tree/staged file edits, while `git switch` switches branches — separating two unrelated jobs that older `git checkout` overloaded.",
      },
    ],
  },
  {
    slug: "iq60-git-merge-conflicts-pr",
    category: "Git",
    difficulty: "Beginner",
    question: "How do you resolve a Git merge conflict safely, and what makes a pull request easy to review?",
    simpleExplanation:
      "Read both sides of the conflict markers (`<<<<<<<`, `=======`, `>>>>>>>`), decide the exact intended code (not blindly picking 'ours' or 'theirs'), remove the markers, **re-run tests**, and then complete the merge.",
    detailedAnswer:
      "Conflicts happen when Git cannot automatically reconcile two edits to the same lines (or delete/modify on the same file). Inspect the intent of both changes (`git log` or PR context), edit the file to combine the right behavior cleanly, delete all conflict markers, run linting/typecheck/tests to catch logic regressions that compiled cleanly, stage with `git add`, and commit (or `git rebase --continue`). For reviewable PRs, keep diffs small and focused on one task, explain *why* the change exists and how it was tested, attach UI screenshots when relevant, and check your own diff before requesting review.",
    practicalExample:
      "If two teammates added different imports or env vars to `.env.example`, keeping *both* lines is right — clicking 'Accept Current' blindly would silently break the teammate's feature.",
    codeExample: `# Sync latest main and resolve conflicts locally
git fetch origin
git merge origin/main
# Edit conflicted files, remove markers, then run tests!
npm test
git add .
git commit -m "chore: resolve merge conflict with main"`,
    codeLanguage: "bash",
    followUps: [
      {
        question: "How do you cancel a messy merge or rebase halfway through and start over?",
        answer:
          "Run `git merge --abort` (or `git rebase --abort`) to restore your branch cleanly to its exact state before the operation started.",
      },
      {
        question: "Why is it important to re-run tests even after resolving a conflict cleanly?",
        answer:
          "Two edits can merge without syntax errors yet still break runtime behavior — for example, one branch renamed a helper function while the other added a new call to the old name.",
      },
    ],
  },

  // =========================================================================
  // Testing (3)
  // =========================================================================
  {
    slug: "iq60-test-mocking-vs-integration",
    category: "Testing",
    difficulty: "Intermediate",
    question: "When should you mock dependencies versus using real ones in tests?",
    simpleExplanation:
      "Mock things you don't control or that cost money/time (third-party payment APIs, email senders, system clock). Keep real code for your own logic and test against a real test database when verifying queries and permissions.",
    detailedAnswer:
      "Over-mocking couples tests tightly to internal implementation details: if you mock every helper and SQL query, refactoring breaks tests even when behavior is correct — and real SQL typos or constraint bugs slip straight to production. A pragmatic guideline is to **mock at architectural boundaries you don't own** (Stripe, SMTP, LLMs, flaky external HTTP APIs, non-deterministic `Date.now()`). For your own database layer, running integration tests against a real ephemeral PostgreSQL instance (e.g., Docker / Testcontainers) catches constraint violations, migrations, transactions, and query bugs honestly.",
    practicalExample:
      "In a checkout integration test, mock Stripe's HTTP call (or use an HTTP interceptor like MSW), but insert real rows into a test PostgreSQL database so you actually prove stock decrements atomically.",
    codeExample: `import { vi, expect, test } from "vitest";

test("formats expiry using fixed clock", () => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026-01-15T10:00:00Z"));
  expect(isExpired("2026-01-14T10:00:00Z")).toBe(true);
  vi.useRealTimers();
});`,
    codeLanguage: "typescript",
    followUps: [
      {
        question: "What is the difference between a stub, a mock, and a fake?",
        answer:
          "A **stub** returns canned preset answers. A **mock** also asserts *how* it was called (arguments, call count). A **fake** is a lightweight working implementation (such as an in-memory repository) that mimics real behavior without external infrastructure.",
      },
      {
        question: "Why should you always call `vi.useRealTimers()` or restore mocks after a test?",
        answer:
          "Leaked global mocks or frozen clocks pollute subsequent tests in the same worker, causing mysterious order-dependent failures.",
      },
    ],
  },
  {
    slug: "iq60-test-boundary-edge-cases",
    category: "Testing",
    difficulty: "Beginner",
    question: "How do equivalence partitioning and boundary value analysis help you write fewer, stronger tests?",
    simpleExplanation:
      "Instead of testing 100 random inputs that behave identically, pick one representative from each group (valid, too low, too high) and focus heavily on the exact **edges** where off-by-one bugs hide (`0`, `1`, `max`, `max+1`).",
    detailedAnswer:
      "**Equivalence partitioning** divides the input space into classes expected to behave the same way (e.g., for an age field allowing `18..65`: below 18, inside 18–65, above 65, non-numeric). **Boundary value analysis** targets exact edges (`17`, `18`, `65`, `66`), empty inputs (`\"\"`, `[]`), whitespace, `null`/`undefined`, Unicode/emoji, and negative numbers. Most real-world bugs (`<` vs `<=`, empty-state crashes, floating-point rounding) cluster tightly around boundaries.",
    practicalExample:
      "When testing a pagination helper allowing `pageSize` from `1` to `100`, testing `0`, `1`, `20`, `100`, and `101` gives far more confidence than testing `10`, `15`, `25`, `40`, and `60`.",
    codeExample: `import { describe, test, expect } from "vitest";

describe("validatePageSize", () => {
  test.each([
    [0, false],    // just below lower bound
    [1, true],     // exact lower bound
    [25, true],    // typical valid partition
    [100, true],   // exact upper bound
    [101, false],  // just above upper bound
  ])("size %i -> valid: %s", (size, expected) => {
    expect(isValidPageSize(size)).toBe(expected);
  });
});`,
    codeLanguage: "typescript",
    followUps: [
      {
        question: "Why is it helpful to structure tests using Arrange-Act-Assert (AAA)?",
        answer:
          "Separating setup (Arrange), executing the single behavior under test (Act), and checking the observable outcome (Assert) makes failures immediately readable to anyone scanning the test suite.",
      },
      {
        question: "What is a regression test, and when do you write one?",
        answer:
          "A regression test reproduces a reported bug (failing first before the fix), proving both that your patch solves the exact bug and that future changes won't accidentally reintroduce it.",
      },
    ],
  },
  {
    slug: "iq60-test-flaky-e2e-tests",
    category: "Testing",
    difficulty: "Advanced",
    question: "Why do End-to-End (E2E) tests become flaky, and how do you stabilize them?",
    simpleExplanation:
      "Flaky E2E tests pass sometimes and fail other times because of blind `sleep()` timers, shared dirty test data, brittle CSS selectors, or animations. Fix them with **auto-waiting web assertions**, **accessible role locators**, and **isolated test data**.",
    detailedAnswer:
      "The biggest causes of flaky Playwright/Cypress suites are: (1) hard-coded waits (`waitForTimeout(2000)`) that race against slow CI machines; (2) fragile XPath or CSS class selectors tied to styling; (3) shared mutable database rows colliding across parallel workers; and (4) uncontrolled external APIs or clocks. Stabilize suites by using semantic user-facing locators (`getByRole`, `getByLabel`), web-first retrying assertions (`expect(locator).toBeVisible()`), isolated per-test data (unique users/IDs or seeded transactions), network mocking only for unstable third parties, and saving traces/screenshots on retry in CI.",
    practicalExample:
      "Replace `page.waitForTimeout(1000)` + `expect(await el.isVisible()).toBe(true)` with `await expect(page.getByRole('alert')).toContainText('Order placed')`, which retries automatically until ready or timeout.",
    codeExample: `import { test, expect } from "@playwright/test";

test("user can create a unique task", async ({ page }) => {
  const title = \`Ship docs \${Date.now()}\`;
  await page.goto("/boards/demo");
  await page.getByLabel("Task title").fill(title);
  await page.getByRole("button", { name: "Add task" }).click();
  await expect(page.getByText(title)).toBeVisible();
});`,
    codeLanguage: "typescript",
    followUps: [
      {
        question: "Why shouldn't you blindly retry failing tests 5 times in CI and ignore flakes?",
        answer:
          "Retries reduce noise temporarily, but masking flaky tests erodes team trust in CI and can hide genuine race conditions users hit in production. Track flake rates and quarantine/fix root causes promptly.",
      },
      {
        question: "Why is `getByRole('button', { name: 'Save' })` better than `.btn-blue-sm` in Playwright?",
        answer:
          "Role-based locators stay resilient when Tailwind/CSS classes change *and* automatically verify that the UI actually exposes proper accessible semantics to screen readers.",
      },
    ],
  },

  // =========================================================================
  // DSA (5)
  // =========================================================================
  {
    slug: "iq60-dsa-hash-table-collisions",
    category: "DSA",
    difficulty: "Intermediate",
    question: "How does a hash table achieve `O(1)` average lookup, and how are hash collisions resolved?",
    simpleExplanation:
      "A hash function turns a key (like `'alice'`) into an array slot number so you jump straight to it. When two different keys land on the same slot (a collision), the table either stores a small list/tree in that slot (**chaining**) or searches for the next empty slot (**open addressing**).",
    detailedAnswer:
      "Hash tables map keys through a fast, uniform hash function modulo bucket capacity (`hash(key) % size`). Because the key space is vastly larger than array capacity, collisions are guaranteed (pigeonhole principle). **Separate chaining** keeps a bucket structure (linked list, dynamic array, or balanced tree like Java `HashMap`) at each slot. **Open addressing** (linear probing, quadratic probing, Robin Hood hashing) stores all entries directly in the array and probes onward on collision. When the **load factor** (`items / capacity`) crosses a threshold (commonly `0.75`), the table resizes (usually doubles) and rehashes entries to preserve amortized `O(1)` operations.",
    practicalExample:
      "Hash maps (`Map`, `dict`, `HashMap`) turn naive `O(n²)` duplicate-finding, frequency-counting, and Two-Sum lookups into `O(n)` single-pass solutions.",
    codeExample: `function firstUniqueChar(str) {
  const counts = new Map();
  for (const ch of str) counts.set(ch, (counts.get(ch) ?? 0) + 1);
  for (let i = 0; i < str.length; i++) {
    if (counts.get(str[i]) === 1) return i;
  }
  return -1;
}`,
    codeLanguage: "javascript",
    followUps: [
      {
        question: "Why can worst-case lookup in a hash table degrade to `O(n)`?",
        answer:
          "If a poor hash function (or a hash-flooding DoS attack with crafted keys) sends every key to the same bucket, lookups scan linearly. Modern runtimes mitigate this with randomized hash seeds (Python SipHash) or treeifying overloaded buckets (Java `HashMap`).",
      },
      {
        question: "Why must hash map keys be immutable (or never mutate fields used in hashing)?",
        answer:
          "Mutating a key after insertion changes its hash value, so future lookups inspect a completely different bucket and fail to find the entry — effectively leaking it inside the table.",
      },
    ],
  },
  {
    slug: "iq60-dsa-binary-search-invariant",
    category: "DSA",
    difficulty: "Intermediate",
    question: "How do you write bug-free Binary Search, and what is 'Binary Search on the Answer'?",
    simpleExplanation:
      "Binary search cuts a sorted range in half on every step (`O(log n)`). You can also use it whenever a yes/no condition flips from `false` to `true` across a range of numbers (like finding the smallest truck capacity that ships everything in time).",
    detailedAnswer:
      "Off-by-one bugs vanish when you pick one strict invariant and stick to it — e.g., closed interval `[left, right]` with `while (left <= right)` and `mid = left + Math.floor((right - left) / 2)` (which also prevents 32-bit integer overflow in Java/C++). **Binary Search on the Answer** applies whenever a predicate `canFinish(x)` is **monotonic** (`false, false, ..., true, true`). Instead of searching an input array, you binary search the numeric answer range `[low, high]` to find the first feasible minimum (or last feasible maximum).",
    practicalExample:
      "Classic problems: first bad version (`git bisect`), lower/upper bound in sorted arrays, minimum eating speed (Koko Eating Bananas), or splitting tasks across workers to minimize max workload.",
    codeExample: `function firstTrue(low, high, isPossible) {
  let ans = -1;
  while (low <= high) {
    const mid = low + Math.floor((high - low) / 2);
    if (isPossible(mid)) {
      ans = mid;       // candidate works; try smaller
      high = mid - 1;
    } else {
      low = mid + 1;
    }
  }
  return ans;
}`,
    codeLanguage: "javascript",
    followUps: [
      {
        question: "Why is `left + (right - left) / 2` safer than `(left + right) / 2`?",
        answer:
          "In fixed-width integer languages like Java and C++, `left + right` can overflow a signed 32-bit integer when both indices are very large. Subtracting first avoids overflow completely.",
      },
      {
        question: "Does Binary Search require the input to be stored strictly in a sorted array?",
        answer:
          "Not always — it requires `O(1)` random access AND a monotonic decision property (e.g., rotated sorted arrays where one half stays sorted, or monotonic feasibility functions on a numeric answer space).",
      },
    ],
  },
  {
    slug: "iq60-dsa-bfs-vs-dfs",
    category: "DSA",
    difficulty: "Intermediate",
    question: "Compare BFS (Breadth-First Search) and DFS (Depth-First Search) for trees and graphs.",
    simpleExplanation:
      "BFS explores ripple by ripple using a **queue** — guaranteeing the **shortest path** when every edge has equal cost. DFS dives as deep as possible down one path using a **stack/recursion** — great for exploring full branches, cycles, and connected components.",
    detailedAnswer:
      "Both visit every vertex and edge in `O(V + E)` time on adjacency lists. **BFS** uses a FIFO queue (`O(V)` worst-case width space) and visits nodes in order of distance from the start, so it finds the shortest path in unweighted graphs and excels at level-order traversal. **DFS** uses recursion or an explicit LIFO stack (`O(depth)` space) and is ideal for backtracking, topological sorting, detecting cycles, and checking connectivity. In graphs with cycles, **always track a `visited` set** (marking nodes visited *when enqueued* in BFS to avoid duplicate queue insertions).",
    practicalExample:
      "Use BFS to find the fewest hops between two users in a social graph or minimum steps in a grid maze. Use DFS to validate dependency cycles, traverse a DOM/file tree, or enumerate permutations.",
    codeExample: `function shortestPathEdges(graph, start, target) {
  const queue = [[start, 0]];
  const visited = new Set([start]); // mark visited on enqueue!

  while (queue.length > 0) {
    const [node, dist] = queue.shift();
    if (node === target) return dist;
    for (const next of graph[node] ?? []) {
      if (!visited.has(next)) {
        visited.add(next);
        queue.push([next, dist + 1]);
      }
    }
  }
  return -1;
}`,
    codeLanguage: "javascript",
    followUps: [
      {
        question: "Does BFS still guarantee the shortest path if edges have different positive weights?",
        answer:
          "No. BFS minimizes the number of *edges*, not total weight. For non-negative weighted graphs, use **Dijkstra's algorithm** with a min-heap (priority queue).",
      },
      {
        question: "Why should you note the cost of `queue.shift()` in JavaScript interviews?",
        answer:
          "`Array.prototype.shift()` is `O(n)` because it shifts all remaining elements left. In interviews, mention that you'd track a read index pointer (`head++`) or use a proper circular queue/deque for guaranteed `O(1)` dequeue.",
      },
    ],
  },
  {
    slug: "iq60-dsa-stack-queue-monotonic",
    category: "DSA",
    difficulty: "Intermediate",
    question: "How do stacks and queues differ, and what is the monotonic stack pattern?",
    simpleExplanation:
      "A stack is **LIFO** (stack of plates — last in, first out). A queue is **FIFO** (checkout line — first in, first out). A **monotonic stack** keeps elements sorted inside the stack to answer 'next greater/smaller element' in `O(n)` instead of `O(n²)`.",
    detailedAnswer:
      "Stacks power undo/redo history, call stacks, DFS, and balanced-parentheses parsing. Queues power task scheduling, rate limiters, and BFS. A **monotonic stack** maintains values strictly increasing or decreasing from bottom to top: when a new element breaks the order, pop elements whose answer has just been discovered. Even though there is a `while` loop inside a `for` loop, each element is pushed **once** and popped **at most once**, giving amortized `O(n)` total runtime.",
    practicalExample:
      "Daily Temperatures ('how many days until a warmer day?'), Next Greater Element, and Largest Rectangle in a Histogram all drop from `O(n²)` nested loops to clean `O(n)` monotonic stack scans.",
    codeExample: `function nextWarmerDay(temps) {
  const result = new Array(temps.length).fill(0);
  const stack = []; // holds indices with decreasing temperatures

  for (let i = 0; i < temps.length; i++) {
    while (stack.length && temps[i] > temps[stack[stack.length - 1]]) {
      const prevIdx = stack.pop();
      result[prevIdx] = i - prevIdx;
    }
    stack.push(i);
  }
  return result;
}`,
    codeLanguage: "javascript",
    followUps: [
      {
        question: "Why does the nested `while` loop inside `nextWarmerDay` still run in `O(n)` total time?",
        answer:
          "Count total work across the entire algorithm, not per single iteration: every index `i` is pushed onto the stack exactly once and popped at most once, so the `while` body executes at most `n` times overall.",
      },
      {
        question: "Why store *indices* instead of raw values inside the monotonic stack?",
        answer:
          "Storing indices lets you look up the original value (`temps[idx]`) AND compute distances or widths (`i - prevIdx`) directly.",
      },
    ],
  },
  {
    slug: "iq60-dsa-dynamic-programming",
    category: "DSA",
    difficulty: "Advanced",
    question: "How do you recognize a Dynamic Programming (DP) problem, and compare memoization vs tabulation?",
    simpleExplanation:
      "DP is recursion with a memory notebook. If a problem asks for the best/count/possible way and repeats the exact same subproblems over and over, save each answer once instead of recomputing it.",
    detailedAnswer:
      "A problem fits Dynamic Programming when it has two traits: (1) **optimal substructure** (best overall answer builds from best subproblem answers) and (2) **overlapping subproblems** (naive recursion solves identical states repeatedly). **Memoization (top-down)** starts from the recursive formula and caches results in a map/array — intuitive and computes only reachable states. **Tabulation (bottom-up)** fills a DP table iteratively from base cases upward — avoids recursion stack limits and often allows rolling-array space optimization (e.g., `O(n)` → `O(1)`).",
    practicalExample:
      "House Robber, Coin Change, Climbing Stairs, Longest Common Subsequence, and Edit Distance all become straightforward once you define the state (`dp[i]` = meaning), transition, and base case explicitly.",
    codeExample: `// Coin Change: minimum coins to reach 'amount' (bottom-up tabulation)
function coinChange(coins, amount) {
  const dp = new Array(amount + 1).fill(Infinity);
  dp[0] = 0;

  for (let a = 1; a <= amount; a++) {
    for (const c of coins) {
      if (a - c >= 0) {
        dp[a] = Math.min(dp[a], dp[a - c] + 1);
      }
    }
  }
  return dp[amount] === Infinity ? -1 : dp[amount];
}`,
    codeLanguage: "javascript",
    followUps: [
      {
        question: "How is Dynamic Programming different from a Greedy algorithm?",
        answer:
          "A greedy algorithm commits to the locally best choice immediately and never revisits it (which only works when mathematically proven optimal, like interval scheduling). DP considers multiple competing transitions and guarantees the global optimum when greedy fails (e.g., Coin Change with coins `[1, 3, 4]` and amount `6`).",
      },
      {
        question: "What is the first thing you should define out loud before coding a DP solution in an interview?",
        answer:
          "State clearly in one sentence what `dp[i]` (or `dp[i][j]`) *represents*, then write the base cases and recurrence transition before touching code.",
      },
    ],
  },

  // =========================================================================
  // System Design (4)
  // =========================================================================
  {
    slug: "iq60-sd-load-balancing-scaling",
    category: "System Design",
    difficulty: "Intermediate",
    question: "Explain horizontal vs vertical scaling, load balancers, and why stateless app servers matter.",
    simpleExplanation:
      "Vertical scaling buys one bigger computer. Horizontal scaling adds **more identical computers** behind a load balancer (traffic cop). Keeping app servers **stateless** means any server can handle any user's next request seamlessly.",
    detailedAnswer:
      "**Vertical scaling (scaling up)** upgrades CPU/RAM on a single machine — simple at first, but hits hardware cost ceilings and leaves a single point of failure. **Horizontal scaling (scaling out)** runs multiple replicas behind a **load balancer** (Layer 4 TCP or Layer 7 HTTP reverse proxy like Nginx, Envoy, or cloud ALB) using algorithms like round-robin, least connections, or consistent hashing, paired with health checks so crashed nodes get pulled out automatically. Horizontal scaling works smoothly only when application nodes are **stateless** — storing sessions, caches, and uploaded files externally (Redis, PostgreSQL, S3) instead of local RAM or disk.",
    practicalExample:
      "Start with one well-sized container and a managed DB. As traffic or uptime requirements grow, move uploads to object storage, keep sessions in Redis/DB, and add 2+ app replicas behind a load balancer with rolling zero-downtime deploys.",
    codeExample: `upstream api_pool {
  least_conn;
  server api-1:3000 max_fails=3 fail_timeout=10s;
  server api-2:3000 max_fails=3 fail_timeout=10s;
}

server {
  listen 443 ssl;
  location / {
    proxy_pass http://api_pool;
  }
}`,
    codeLanguage: "nginx",
    followUps: [
      {
        question: "Why are 'sticky sessions' on a load balancer usually a code smell?",
        answer:
          "Pinning a user to one server creates uneven load distribution and logs them out or loses state whenever that container restarts or scales down. Externalizing session state into Redis or PostgreSQL avoids stickiness entirely.",
      },
      {
        question: "What is the difference between a readiness probe and a liveness probe?",
        answer:
          "A **liveness** probe checks if the process is alive (restarting it if deadlocked). A **readiness** probe checks if the instance is ready to serve traffic (e.g., DB connected, warmup done) and temporarily removes it from the load balancer without killing it.",
      },
    ],
  },
  {
    slug: "iq60-sd-rate-limiting",
    category: "System Design",
    difficulty: "Advanced",
    question: "How would you design an API rate limiter across multiple server instances?",
    simpleExplanation:
      "Track how many requests a user/IP has made in a fast shared store like Redis so all servers enforce the same budget, and return `429 Too Many Requests` with a `Retry-After` header when exceeded.",
    detailedAnswer:
      "An in-memory map fails once you run multiple containers because each replica counts separately. A distributed rate limiter places counters in **Redis** using **atomic operations** (Lua scripts or `INCR` + `EXPIRE` pipelines) to avoid race conditions. Common algorithms: **Fixed Window** (simple, allows 2× burst across window boundary); **Token Bucket** (allows controlled bursts while enforcing steady refill rate — widely used in production); **Sliding Window Counter** (smooths boundary bursts accurately with minimal memory). Always decide your **failure mode**: fail-open (allow traffic if Redis blinks on non-critical browsing) vs fail-closed (block sensitive auth/OTP endpoints).",
    practicalExample:
      "Rate limit `/api/auth/login` tightly by IP + email (to slow credential stuffing), limit AI/LLM endpoints per user by token/request budget, and expose clear headers (`Retry-After`) so well-behaved clients back off politely.",
    codeExample: `-- Atomic Redis sliding/fixed window counter (Lua script)
local current = redis.call("INCR", KEYS[1])
if current == 1 then
  redis.call("EXPIRE", KEYS[1], tonumber(ARGV[1]))
end
return current`,
    codeLanguage: "lua",
    followUps: [
      {
        question: "Why is rate limiting solely by IP address tricky for real users?",
        answer:
          "Universities, offices, and mobile carriers often share one public IP (NAT), so aggressive IP-only limits can accidentally block hundreds of legitimate users at once. Combine IP limits on unauthenticated endpoints with user/API-key limits after login.",
      },
      {
        question: "What problem does the 'fixed window boundary burst' cause?",
        answer:
          "With a 100-req/min limit, a client could send 100 requests at `00:59` and 100 more at `01:01` — effectively sending 200 requests in 2 seconds. Token Bucket or Sliding Window algorithms smooth that spike.",
      },
    ],
  },
  {
    slug: "iq60-sd-message-queues-async",
    category: "System Design",
    difficulty: "Intermediate",
    question: "When should you use a message queue instead of a synchronous HTTP call between services?",
    simpleExplanation:
      "Use a direct HTTP call when the user must wait for an answer right now. Use a message queue when work is slow, spiky, or can finish in the background (emails, video encoding, invoice PDFs) without blocking the user.",
    detailedAnswer:
      "Synchronous REST chains couple latency and availability: if the email service slows down, checkout hangs and times out. A **message queue** (RabbitMQ, Amazon SQS, BullMQ/Redis, Kafka) decouples producer and consumer: the API writes a durable job message and responds quickly (`202 Accepted` or `201`), while background workers process jobs at a sustainable pace. Production queues require **at-least-once delivery handling** (making workers **idempotent**), exponential backoff retries, and a **Dead-Letter Queue (DLQ)** so poison messages that fail repeatedly don't block healthy jobs.",
    practicalExample:
      "After an order commits in PostgreSQL, enqueue `send_receipt_email` and `generate_invoice_pdf` jobs. Even if the email provider has a 10-minute outage, orders keep succeeding and emails send automatically when it recovers.",
    codeExample: `// Producer: respond quickly after persisting order
await db.order.create({ data: order });
await emailQueue.add(
  "order-confirmation",
  { orderId: order.id },
  { attempts: 5, backoff: { type: "exponential", delay: 2000 } }
);
return res.status(201).json({ orderId: order.id });`,
    codeLanguage: "javascript",
    followUps: [
      {
        question: "What is the 'dual-write problem' when saving to a database and pushing to a queue?",
        answer:
          "If the DB commit succeeds and the process crashes before pushing to the queue (or vice versa), the two systems go out of sync. Solve it with the **Transactional Outbox pattern**: write an `outbox_events` row inside the exact same DB transaction, then relay it to the queue reliably.",
      },
      {
        question: "Why must background queue consumers be idempotent?",
        answer:
          "Queues commonly guarantee *at-least-once* delivery — a worker might process a job and crash before acknowledging it, causing the job to be redelivered. Idempotency (deduping by `jobId` or event ID) prevents sending duplicate emails or double-charging.",
      },
    ],
  },
  {
    slug: "iq60-sd-url-shortener-design",
    category: "System Design",
    difficulty: "Advanced",
    question: "Walk through the high-level design of a URL shortener (like bit.ly).",
    simpleExplanation:
      "Generate a short unique code mapped to the long URL in a database, cache popular redirects in Redis so reads stay lightning-fast, and return an HTTP redirect (`302` or `301`) when someone visits the short link.",
    detailedAnswer:
      "Start by clarifying scale and requirements (typically **read-heavy**, e.g., 100:1 reads to writes, short TTL/custom aliases, basic analytics). **Core schema**: `links(code PK, long_url, user_id, created_at, expires_at)`. **Key generation**: either encode an auto-increment/distributed Snowflake ID in **Base62** (`[a-zA-Z0-9]` — 7 chars yields `62^7 ≈ 3.5 trillion` codes with zero collisions) or pre-generate random unique codes with collision retry. **Read path**: check Redis cache first → DB on miss → populate cache with TTL → return `302 Found` (tracks every click at your server) vs `301 Moved Permanently` (cached aggressively by browsers, fewer server hits but loses analytics). **Security**: validate URL schemes (`http`/`https` only — reject `javascript:`), rate-limit creation, and check abusive/phishing targets.",
    practicalExample:
      "Track click analytics asynchronously via a queue/event stream so redirect latency stays under a few milliseconds even if analytics storage spikes.",
    codeExample: `const ALPHABET = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

function encodeBase62(num) {
  if (num === 0n) return ALPHABET[0];
  let out = "";
  while (num > 0n) {
    out = ALPHABET[Number(num % 62n)] + out;
    num /= 62n;
  }
  return out;
}`,
    codeLanguage: "javascript",
    followUps: [
      {
        question: "Why might you choose HTTP `302` over `301` for a commercial URL shortener?",
        answer:
          "Browsers permanently cache `301` redirects and skip hitting your server on repeat visits — which reduces load, but prevents you from counting accurate click analytics or updating/disabling the destination later. `302` (or `307`) keeps traffic routed through your service.",
      },
      {
        question: "What security risk exists if you accept arbitrary `long_url` strings without validation?",
        answer:
          "Open redirects to phishing sites, XSS via `javascript:` or `data:` schemes, and SSRF if a backend link-preview fetcher requests internal metadata IPs like `169.254.169.254`. Strictly allow only `http:`/`https:` schemes and block private IP ranges if fetching previews.",
      },
    ],
  },

  // =========================================================================
  // Software Engineering (4)
  // =========================================================================
  {
    slug: "iq60-se-ci-cd-pipeline",
    category: "Software Engineering",
    difficulty: "Beginner",
    question: "What is CI/CD, and what automated checks belong in a pull-request pipeline?",
    simpleExplanation:
      "**CI** (Continuous Integration) automatically lints, typechecks, builds, and tests every PR so broken code never merges quietly. **CD** (Continuous Delivery/Deployment) automatically packages and ships passing builds to staging or production.",
    detailedAnswer:
      "CI catches regressions while changes are still tiny and fresh in the author's mind. A balanced PR pipeline runs fast checks first (fail fast): formatting/lint (`eslint`), static typechecking (`tsc --noEmit`), dependency/secret scanning, unit + integration tests, and production build verification — followed by targeted E2E tests on critical paths. CD builds immutable artifacts (e.g., Docker images), runs backward-compatible database migrations safely, deploys progressively (rolling/canary), and runs smoke checks with a clear rollback plan.",
    practicalExample:
      "Protecting `main` on GitHub so merges require passing CI checks plus at least one peer review eliminates 'works on my machine' surprises across a team.",
    codeExample: `name: CI
on: [pull_request]
jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: npm }
      - run: npm ci
      - run: npm run lint && npm run typecheck && npm test && npm run build`,
    codeLanguage: "yaml",
    followUps: [
      {
        question: "Why should database migrations be backward-compatible during rolling deployments?",
        answer:
          "During rollout, old and new app versions run simultaneously. Dropping or renaming a column immediately crashes old containers still serving requests; instead use the **expand-and-contract** pattern (add new column → backfill → switch code → drop old column in a later deploy).",
      },
      {
        question: "What is the difference between `npm install` and `npm ci` in CI?",
        answer:
          "`npm ci` deletes `node_modules` and installs strictly from `package-lock.json`, failing if the lockfile is out of sync. It is faster and guarantees reproducible builds.",
      },
    ],
  },
  {
    slug: "iq60-se-code-review-practices",
    category: "Software Engineering",
    difficulty: "Beginner",
    question: "How do you give and receive effective, constructive code reviews?",
    simpleExplanation:
      "Comment on the **code**, not the person. Focus on correctness, security, edge cases, and clarity — automate formatting debates with linters, and clearly separate must-fix blockers from optional nits.",
    detailedAnswer:
      "Great code reviews improve software quality *and* share context across the team. Reviewers should prioritize: (1) does it solve the right problem cleanly? (2) edge cases, concurrency, error handling, and security (AuthN/AuthZ, input validation); (3) test coverage and maintainability. Use clear prefixes (`blocker:`, `suggestion:`, `nit:`, `question:`) and explain *why* something matters instead of giving cryptic commands. As an author, respond without defensiveness, provide context for deliberate trade-offs, and keep PRs small so reviewers can give deep feedback instead of rubber-stamping a 1,500-line diff.",
    practicalExample:
      "Instead of writing 'wrong', write: 'Blocker: this query doesn't filter by `orgId`, so a user from another org could read this record by ID. Let's scope the `WHERE` clause and add an auth test.'",
    codeExample: `// Clear, actionable review comment prefixes:
// [blocker] Missing ownership check allows cross-user deletion (IDOR).
// [suggestion] Extract price calculation into a pure helper for easy unit testing.
// [nit] Optional: rename 'd' to 'daysUntilDue' for clarity.
// [question] Should empty CSV uploads return 400 or import 0 rows?`,
    codeLanguage: "text",
    followUps: [
      {
        question: "Why should style/formatting rules (tabs vs spaces, semicolons) stay out of human code reviews?",
        answer:
          "Automating formatting with Prettier, ESLint, Ruff, or Spotless eliminates bikeshedding and frees reviewers' attention for logic, architecture, and security bugs that tools miss.",
      },
      {
        question: "What should you do when you disagree with a reviewer's suggestion?",
        answer:
          "Explain your reasoning calmly with facts (performance data, constraints, or links to conventions). If it's a stylistic tie, bias toward shipping and team consistency; if it involves correctness or security, jump on a quick 5-minute call to align.",
      },
    ],
  },
  {
    slug: "iq60-se-observability-logs-metrics",
    category: "Software Engineering",
    difficulty: "Intermediate",
    question: "Explain the three pillars of observability: logs, metrics, and distributed traces.",
    simpleExplanation:
      "**Metrics** tell you *something is wrong* (error rate jumped to 5%). **Traces** show *where* it slowed down across services. **Logs** explain *why* a specific request failed.",
    detailedAnswer:
      "**Logs** are timestamped structured event records (ideally JSON with `level`, `requestId`, `userId`, `durationMs` — never raw passwords or tokens). **Metrics** are cheap numeric time-series aggregates (latency percentiles like p50/p95/p99, request rate, error rate — the **RED** method). **Traces** track a single request end-to-end across HTTP hops, queues, and SQL queries using a shared trace ID (e.g., via OpenTelemetry), exposing bottlenecks and waterfall latency. Together, they turn production outages from blind guessing into targeted investigation.",
    practicalExample:
      "An alert fires when checkout `p95` latency crosses 1.5s (**metric**). You open a slow trace showing the tax API taking 1.2s (**trace**), then filter structured **logs** by that `traceId` to spot repeated 429 retry warnings.",
    codeExample: `// Structured JSON log (searchable, safe — zero secrets/passwords)
logger.warn({
  event: "payment_retry",
  requestId: req.id,
  orderId: order.id,
  attempt: 2,
  durationMs: 412,
});`,
    codeLanguage: "javascript",
    followUps: [
      {
        question: "Why is `p95` or `p99` latency more informative than *average* latency?",
        answer:
          "Averages hide terrible experiences for a subset of users: if 95 requests take 50ms and 5 take 4,000ms, the average looks okay (~248ms) while 1 in 20 users suffers a painfully slow screen.",
      },
      {
        question: "What kind of data must you explicitly scrub from application logs?",
        answer:
          "Passwords, API keys, session cookies, JWT tokens, credit card numbers, government IDs, and unnecessary personal data (PII). Leaking secrets into centralized logs widens breach impact enormously.",
      },
    ],
  },
  {
    slug: "iq60-se-dependency-inversion-dry",
    category: "Software Engineering",
    difficulty: "Intermediate",
    question: "Explain high cohesion vs low coupling, and when 'a little duplication' beats the wrong abstraction.",
    simpleExplanation:
      "**High cohesion** means related code lives together in a focused module. **Low coupling** means modules depend on clean interfaces instead of each other's internals. Don't force two things into one shared helper just because they *look* similar today.",
    detailedAnswer:
      "Cohesion measures how strongly the pieces inside a module belong together; coupling measures how much changing one module forces edits elsewhere. **Dependency Inversion** (the 'D' in SOLID) reduces coupling by depending on small interfaces rather than concrete providers (e.g., an `EmailSender` interface implemented by SMTP in production and a fake array in tests). Meanwhile, dogmatic DRY ('Don't Repeat Yourself') can create **wrong abstractions** — giant helpers stuffed with boolean flags (`isAdmin`, `skipTax`, `fromLegacy`) that are harder to change than two clean, independent 15-line functions.",
    practicalExample:
      "Wait until a pattern actually repeats three times with the *same reason to change* (Rule of Three) before extracting a shared abstraction — while still deduplicating true single sources of truth like validation rules or tax math.",
    codeExample: `interface EmailSender {
  send(to: string, subject: string, body: string): Promise<void>;
}

// High-level service depends on abstraction, NOT a specific vendor SDK
export async function notifySignup(mailer: EmailSender, email: string) {
  await mailer.send(email, "Welcome!", "Your account is ready.");
}`,
    codeLanguage: "typescript",
    followUps: [
      {
        question: "What is the warning sign that a shared utility has become the 'wrong abstraction'?",
        answer:
          "Every new caller adds another optional boolean flag or `if (mode === ...)` branch, and modifying one flow repeatedly breaks another unrelated feature.",
      },
      {
        question: "How does Dependency Inversion make unit testing much simpler?",
        answer:
          "Because services accept dependencies via parameters/interfaces, tests can pass a tiny in-memory fake directly without monkey-patching global imports or hitting real external APIs.",
      },
    ],
  },

  // =========================================================================
  // HR Interview (6) — Truthful STAR structure, NO fake achievements!
  // =========================================================================
  {
    slug: "iq60-hr-tell-me-about-yourself",
    category: "HR Interview",
    difficulty: "Beginner",
    question: "Tell me about yourself.",
    simpleExplanation:
      "Use a crisp 60–90 second **Present → Past → Future** story: what you are building/studying right now, one honest project or experience that proves your skills, and why this exact role is your next step.",
    detailedAnswer:
      "Interviewers aren't asking for your life story or memorized buzzwords — they want to verify communication clarity and role alignment. Structure your answer in three short beats: **(1) Present:** your current focus, degree/experience, and core stack you can confidently defend. **(2) Past:** 1–2 real projects you personally built (what problem it solved, your exact technical contribution, and what you learned — never exaggerate team work as solo work or invent metrics). **(3) Future:** specifically what draws you to this role and team (product, engineering practices, or domain).",
    practicalExample:
      "Template (replace with your true details): 'I'm currently focused on full-stack web development with TypeScript, React, Node.js, and PostgreSQL. Recently, I built a [real project name] where I designed the relational schema, implemented authenticated CRUD APIs, and added automated tests so I could catch validation regressions early. I'm excited about this role because your team ships user-facing web features with strong code-review practices, and I'd love to contribute reliably while growing alongside experienced engineers.'",
    codeExample: ``,
    codeLanguage: "text",
    followUps: [
      {
        question: "How should you adjust this answer if you are switching careers or a fresher without industry experience?",
        answer:
          "Be honest and direct: highlight transferable habits (structured problem-solving, communication, reliability) alongside concrete deployed projects, coursework, or open-source contributions that show you actively write, debug, and ship code.",
      },
      {
        question: "What common mistakes ruin 'Tell me about yourself'?",
        answer:
          "Reading your resume line-by-line for 5 minutes, listing 20 technologies you barely touched, reciting generic adjectives ('passionate ninja'), or quoting metrics you cannot explain if asked how they were measured.",
      },
    ],
  },
  {
    slug: "iq60-hr-why-should-we-hire-you",
    category: "HR Interview",
    difficulty: "Beginner",
    question: "Why should we hire you?",
    simpleExplanation:
      "Connect **2–3 specific things the job needs** to **honest proof of how you work** — reliable fundamentals, willingness to learn fast, clear communication, and ownership — without putting down other candidates.",
    detailedAnswer:
      "Hiring managers look for low-risk teammates who match the role's real day-to-day needs. Pick 2–3 core requirements directly from the job description (for example: building clean REST APIs, writing maintainable frontend components, collaborating via PR reviews, debugging methodically). Back each point with a brief, factual example from your actual projects, internships, or labs — never claim mastery of skills you are still learning. Frame what you don't know yet honestly alongside how you ramp up quickly.",
    practicalExample:
      "Template (fill in truthfully): 'From the job description, you need someone comfortable across React, Node.js, and SQL who can communicate clearly and take ownership of features. In my [real project/role], I built end-to-end flows from database schema to UI validation and documented setup steps so teammates could run it cleanly. I'm transparent about what I don't know yet, read official docs carefully, write tests for my fixes, and respond well to code-review feedback — so I'll aim to ramp up steadily and be a dependable contributor.'",
    codeExample: ``,
    codeLanguage: "text",
    followUps: [
      {
        question: "What if the job uses one tool or framework you haven't worked with professionally yet?",
        answer:
          "Acknowledge it openly without bluffing, link it to a closely related fundamental you *do* know (e.g., PostgreSQL experience transferring to MySQL, or Express patterns transferring to Fastify), and explain how you've ramped up on unfamiliar tools before.",
      },
      {
        question: "How do you avoid sounding arrogant while still advocating for your strengths?",
        answer:
          "Let concrete actions speak instead of grand labels. Saying 'I write reproduction tests before fixing bugs' is far more persuasive and humble than saying 'I'm an exceptional debugger.'",
      },
    ],
  },
  {
    slug: "iq60-hr-difficult-problem-solved",
    category: "HR Interview",
    difficulty: "Intermediate",
    question: "Tell me about a difficult technical problem you solved.",
    simpleExplanation:
      "Use a truthful **STAR** story (Situation, Task, Action, Result) that reveals your **debugging process** — how you reproduced the issue, tested hypotheses, narrowed down the root cause, verified the fix, and prevented it from returning.",
    detailedAnswer:
      "Interviewers care less about how flashy the project was and far more about how calmly and systematically you think when stuck. Walk clearly through: **Situation** (the real app/task context), **Task** (the exact bug, bottleneck, or blocker you faced — own mistakes honestly if you caused it), **Action** (concrete steps *you* took: inspecting logs, isolating a minimal repro, checking docs, asking targeted questions when blocked), and **Result** (what actually changed — verified behavior, passing test, cleaner code — without inventing fake percentage speedups unless you actually measured them).",
    practicalExample:
      "Honest STAR template: **S:** While building my [real app], [specific feature] behaved unexpectedly under [specific condition]. **T:** I needed to identify the root cause without breaking existing flows. **A:** I reproduced it locally, checked network/server logs and isolated the exact function where state diverged, read the library docs, implemented the targeted fix, and added a test covering that edge case. **R:** The issue stopped reproducing during manual and automated testing, and I now check [specific habit/lesson] earlier when writing similar code.",
    codeExample: ``,
    codeLanguage: "text",
    followUps: [
      {
        question: "What if you solved the problem only after asking a mentor or teammate for help?",
        answer:
          "That's a *positive* signal! Explain what you tried first, the exact question you brought to them so you respected their time, how you applied their insight, and how you documented it so you wouldn't get stuck on the same thing twice.",
      },
      {
        question: "What if an interviewer asks 'What would you do differently next time?'",
        answer:
          "Give one genuine engineering improvement — e.g., checking assumptions with a smaller prototype earlier, adding logging/type validation up front, or writing a regression test sooner.",
      },
    ],
  },
  {
    slug: "iq60-hr-handling-deadlines",
    category: "HR Interview",
    difficulty: "Intermediate",
    question: "How do you handle tight deadlines and competing priorities?",
    simpleExplanation:
      "Clarify what truly matters most (scope vs quality), break work into small milestones, communicate risks **early** instead of silently missing a deadline, and protect essentials like correctness and core tests.",
    detailedAnswer:
      "A strong answer shows calm prioritization rather than glorifying burnout or late-night heroics. Describe a real STAR example where you had overlapping tasks (assignments, sprint tickets, exams, or project deliverables). Explain how you: (1) listed work by impact and urgency with stakeholders; (2) separated must-have MVP requirements from nice-to-have polish; (3) tracked incremental progress so blockers surfaced early; and (4) never cut critical corners like security, data integrity, or testing — instead negotiating scope or timeline transparently when needed.",
    practicalExample:
      "Honest STAR template: **S:** I had to finish [real deliverable A] and [real deliverable B] in the same week. **T:** Both couldn't receive full extra polish at once, so I needed a realistic delivery plan. **A:** I broke both into small checklist items, confirmed which features were must-haves vs deferrable, flagged schedule trade-offs early, and focused on shipping a clean, tested core first. **R:** The core requirements landed on time without last-minute panic, and the optional polish items were tracked cleanly for follow-up.",
    codeExample: ``,
    codeLanguage: "text",
    followUps: [
      {
        question: "What should you do when you realize mid-week that a deadline genuinely cannot be met?",
        answer:
          "Raise the flag as early as possible with clear facts: what is done, what caused the slip, and concrete options (trim scope to ship core value on time, ask for help on a blocker, or shift the date). Never wait until deadline day to announce a delay.",
      },
      {
        question: "Which shortcuts are acceptable under deadline pressure, and which are not?",
        answer:
          "Deferring optional UI polish, minor optimizations, or extra convenience features is fine when agreed upon. Skipping input validation, authorization checks, backup/migration safety, or core verification creates costly bugs and should not be skipped.",
      },
    ],
  },
  {
    slug: "iq60-hr-working-with-a-team",
    category: "HR Interview",
    difficulty: "Beginner",
    question: "Describe a time you worked with a team or handled a disagreement over an approach.",
    simpleExplanation:
      "Show respect, active listening, and data-driven collaboration. Frame disagreements around solving the **user's problem**, share credit fairly, and commit once the team decides.",
    detailedAnswer:
      "Interviewers ask this to check whether you are pleasant and effective to build software with. Pick a real group project, study team, open-source PR, or workplace collaboration. Use **STAR**: describe the shared goal (**S**), your specific part and where opinions differed (**T**), how you listened to the other person's trade-offs, proposed a fair way to evaluate both options (like a quick prototype or clear criteria), and stayed respectful (**A**), and the honest team outcome (**R**). Never badmouth teammates or claim you carried everyone alone.",
    practicalExample:
      "Honest STAR template: **S:** On a [group project/sprint], we needed to choose between [Option A] and [Option B]. **T:** My teammate favored one approach and I favored another, and stalling would slow integration. **A:** I asked what risks they were trying to avoid, summarized both options' trade-offs (setup time, maintainability, team familiarity) in a short note, and we agreed to try the simpler approach with a clear fallback if it hit limits. **R:** We unblocked integration together, delivered our parts smoothly, and I learned to clarify constraints before debating implementation details.",
    codeExample: ``,
    codeLanguage: "text",
    followUps: [
      {
        question: "What does 'disagree and commit' mean on an engineering team?",
        answer:
          "Voice your concerns clearly with evidence during the discussion. Once the team or tech lead makes the decision, support it wholeheartedly and execute well — instead of dragging out passive resistance or hoping it fails.",
      },
      {
        question: "How do you avoid confusion when multiple teammates edit the same feature area?",
        answer:
          "Agree on API/data contracts early, divide tasks into small branches/PRs, leave short status updates asynchronously, and review each other's changes promptly.",
      },
    ],
  },
  {
    slug: "iq60-hr-professional-goals",
    category: "HR Interview",
    difficulty: "Beginner",
    question: "What are your professional goals for the next 1 to 3 years?",
    simpleExplanation:
      "Share grounded, realistic growth steps: master core engineering craft and ship reliably in year 1, deepen system understanding and ownership in year 2–3 — aligned with growing *inside* the role you're applying for.",
    detailedAnswer:
      "Hiring managers want to hear that you are thoughtful about learning and likely to stay engaged, not reciting clichés like 'I want to be CEO in 2 years' or saying 'I have no idea.' Anchor your answer in **three realistic stages**: (1) **First 6–12 months:** understand the product, codebase, and users; deliver well-tested features independently; absorb code-review feedback. (2) **Years 2–3:** take end-to-end ownership of small features (design note → implementation → monitoring), strengthen backend/frontend/database fundamentals and debugging depth, and start helping newer teammates onboard through clear docs and reviews.",
    practicalExample:
      "Honest template: 'In the first year, my goal is to become a reliable, low-maintenance contributor who understands the codebase deeply and ships well-tested features end to end. Over the next two to three years, I'd like to grow into owning larger features from technical design through production monitoring, deepen my skills in [relevant area, e.g. databases, reliability, or accessibility], and pay forward mentorship by writing helpful docs and thoughtful code reviews.'",
    codeExample: ``,
    codeLanguage: "text",
    followUps: [
      {
        question: "What if you genuinely aren't sure yet whether you want management or senior IC (individual contributor) long-term?",
        answer:
          "That is completely honest and healthy early in a career. Say you want to build strong technical and communication foundations first as an individual contributor, then explore technical leadership or mentoring as you see where you add the most value.",
      },
      {
        question: "How do you connect your goals naturally to the company you're interviewing with?",
        answer:
          "Mention one truthful detail about how they work — such as their product domain, code quality practices, engineering blog, or mentorship structure — and explain how it matches the next step you described.",
      },
    ],
  },
];
