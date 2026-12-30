import type { ExpandedLab } from "./types";

export const EXPANDED_LABS: ExpandedLab[] = [
  // =========================================================================
  // A) 12 JavaScript Labs (Topic Practice / Debugging / Interview — NO DSA)
  // =========================================================================
  {
    id: "lab-js-print-numbers-loop",
    slug: "lab-js-print-numbers-loop",
    title: "Print Numbers Using Loops",
    language: "javascript",
    difficulty: "Beginner",
    category: "Topic Practice",
    description:
      "Write a function `formatNumberRange(n)` that uses a `for` loop to build and return a comma-separated string of integers from `1` to `n` (for example, `5` -> `\"1,2,3,4,5\"`). Return an empty string `\"\"` when `n <= 0`.",
    starterCode: `function formatNumberRange(n) {\n  if (n <= 0) return "";\n  const parts = [];\n  // Use a for loop from 1 through n inclusive\n  return parts.join(",");\n}`,
    solutionCode: `function formatNumberRange(n) {\n  if (n <= 0) return "";\n  const parts = [];\n  for (let i = 1; i <= n; i++) {\n    parts.push(i);\n  }\n  return parts.join(",");\n}`,
    hints: [
      "Start the loop counter at `let i = 1` and stop while `i <= n`.",
      "Push each integer into `parts` and call `parts.join(\",\")` to avoid a trailing comma.",
    ],
    testCases: [
      { name: "Counts 1 to 5", input: `formatNumberRange(5)`, expectedOutput: "1,2,3,4,5" },
      { name: "Single number", input: `formatNumberRange(1)`, expectedOutput: "1" },
      { name: "Non-positive returns empty", input: `formatNumberRange(0)`, expectedOutput: "" },
    ],
    explanation:
      "Collecting loop output in an array and calling `.join(\",\")` runs in `O(n)` time and prevents common off-by-one trailing-comma bugs.",
  },
  {
    id: "lab-js-sum-range",
    slug: "lab-js-sum-range",
    title: "Sum of Numbers in a Range",
    language: "javascript",
    difficulty: "Beginner",
    category: "Topic Practice",
    description:
      "Write a function `sumRange(start, end)` that returns the inclusive sum of all integers between `start` and `end`. Handle reversed inputs where `start > end` (for example, `sumRange(5, 1)` should also return `15`).",
    starterCode: `function sumRange(start, end) {\n  // Normalize bounds so lo <= hi\n  let total = 0;\n  return total;\n}`,
    solutionCode: `function sumRange(start, end) {\n  const lo = Math.min(start, end);\n  const hi = Math.max(start, end);\n  let total = 0;\n  for (let n = lo; n <= hi; n++) {\n    total += n;\n  }\n  return total;\n}`,
    hints: [
      "Use `Math.min(start, end)` and `Math.max(start, end)` to normalize reversed bounds.",
      "Loop inclusively from `lo` to `hi` and accumulate into `total`.",
    ],
    testCases: [
      { name: "Positive ascending range", input: `sumRange(1, 5)`, expectedOutput: "15" },
      { name: "Reversed bounds", input: `sumRange(10, 8)`, expectedOutput: "27" },
      { name: "Includes negatives", input: `sumRange(-2, 3)`, expectedOutput: "3" },
    ],
    explanation:
      "Normalizing bounds with `Math.min` and `Math.max` guarantees consistent behavior regardless of argument order. For very large ranges you can also use Gauss's formula `((hi - lo + 1) * (lo + hi)) / 2` in `O(1)` time.",
  },
  {
    id: "lab-js-reverse-string",
    slug: "lab-js-reverse-string",
    title: "Reverse a String",
    language: "javascript",
    difficulty: "Beginner",
    category: "Topic Practice",
    description:
      "Write a function `reverseString(str)` that returns a new string with the characters of `str` in reverse order without mutating the original input. Handle empty strings and multi-byte characters safely.",
    starterCode: `function reverseString(str) {\n  // Convert str to code-point characters, reverse, and join\n  return "";\n}`,
    solutionCode: `function reverseString(str) {\n  const chars = Array.from(String(str));\n  let result = "";\n  for (let i = chars.length - 1; i >= 0; i--) {\n    result += chars[i];\n  }\n  return result;\n}`,
    hints: [
      "`Array.from(str)` splits by Unicode code points instead of UTF-16 code units.",
      "Iterate from `chars.length - 1` down to `0` to build the reversed string.",
    ],
    testCases: [
      { name: "Standard word", input: `reverseString("devpath")`, expectedOutput: "htapved" },
      { name: "Empty string", input: `reverseString("")`, expectedOutput: "" },
      { name: "Preserves spaces and case", input: `reverseString("Hi JS")`, expectedOutput: "SJ iH" },
    ],
    explanation:
      "Strings in JavaScript are immutable, so reversing always constructs a new string. Using `Array.from(str)` also avoids splitting surrogate pairs like emojis.",
  },
  {
    id: "lab-js-check-palindrome",
    slug: "lab-js-check-palindrome",
    title: "Check for a Palindrome",
    language: "javascript",
    difficulty: "Beginner",
    category: "Topic Practice",
    description:
      "Write a function `isPalindromeText(str)` that returns `true` if `str` reads the same forward and backward after converting to lowercase and removing all non-alphanumeric characters.",
    starterCode: `function isPalindromeText(str) {\n  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, "");\n  // Compare cleaned string from both ends\n  return false;\n}`,
    solutionCode: `function isPalindromeText(str) {\n  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, "");\n  let left = 0;\n  let right = cleaned.length - 1;\n  while (left < right) {\n    if (cleaned[left] !== cleaned[right]) return false;\n    left++;\n    right--;\n  }\n  return true;\n}`,
    hints: [
      "Normalize first with `.toLowerCase().replace(/[^a-z0-9]/g, \"\")`.",
      "Return `false` immediately on the first mismatch from the outer ends inward.",
    ],
    testCases: [
      { name: "Phrase with punctuation", input: `isPalindromeText("A man, a plan, a canal: Panama")`, expectedOutput: "true" },
      { name: "Non-palindrome word", input: `isPalindromeText("javascript")`, expectedOutput: "false" },
      { name: "Numeric palindrome", input: `isPalindromeText("12321")`, expectedOutput: "true" },
    ],
    explanation:
      "Normalizing punctuation and case simplifies comparisons, and comparing inward from both ends exits early on mismatches with `O(1)` extra space beyond the cleaned string.",
  },
  {
    id: "lab-js-largest-number",
    slug: "lab-js-largest-number",
    title: "Find the Largest Number in an Array",
    language: "javascript",
    difficulty: "Beginner",
    category: "Topic Practice",
    description:
      "Write a function `findLargest(nums)` that returns the largest number in `nums`. It must work with negative numbers and return `null` when given an empty array.",
    starterCode: `function findLargest(nums) {\n  if (nums.length === 0) return null;\n  let max = nums[0];\n  // Compare each remaining element\n  return max;\n}`,
    solutionCode: `function findLargest(nums) {\n  if (nums.length === 0) return null;\n  let max = nums[0];\n  for (let i = 1; i < nums.length; i++) {\n    if (nums[i] > max) {\n      max = nums[i];\n    }\n  }\n  return max;\n}`,
    hints: [
      "Initialize `max` to `nums[0]`, never to `0`, so arrays of all negative numbers work.",
      "Guard against empty input by returning `null` before reading `nums[0]`.",
    ],
    testCases: [
      { name: "Mixed positive numbers", input: `findLargest([4, 19, 2, 42, 7])`, expectedOutput: "42" },
      { name: "All negative numbers", input: `findLargest([-12, -3, -25, -9])`, expectedOutput: "-3" },
      { name: "Empty array returns null", input: `findLargest([])`, expectedOutput: "null" },
    ],
    explanation:
      "A single linear scan avoids `Math.max(...nums)` call-stack overflow on huge arrays and cleanly handles negative values and empty inputs.",
  },
  {
    id: "lab-js-remove-duplicates",
    slug: "lab-js-remove-duplicates",
    title: "Remove Duplicates from an Array",
    language: "javascript",
    difficulty: "Beginner",
    category: "Topic Practice",
    description:
      "Write a function `removeDuplicates(items)` that returns a new array containing only unique values while preserving the order in which each value first appeared.",
    starterCode: `function removeDuplicates(items) {\n  const seen = new Set();\n  const unique = [];\n  // Add items not yet seen\n  return unique;\n}`,
    solutionCode: `function removeDuplicates(items) {\n  const seen = new Set();\n  const unique = [];\n  for (const item of items) {\n    if (!seen.has(item)) {\n      seen.add(item);\n      unique.push(item);\n    }\n  }\n  return unique;\n}`,
    hints: [
      "`Set` lookups run in `O(1)` average time instead of scanning with `.includes()`.",
      "JavaScript `Set` also preserves insertion order, so `[...new Set(items)]` works too.",
    ],
    testCases: [
      { name: "Deduplicates numbers", input: `JSON.stringify(removeDuplicates([1, 2, 2, 3, 1, 4]))`, expectedOutput: "[1,2,3,4]" },
      { name: "Deduplicates strings", input: `JSON.stringify(removeDuplicates(["js", "sql", "js", "py"]))`, expectedOutput: '["js","sql","py"]' },
      { name: "Empty array", input: `JSON.stringify(removeDuplicates([]))`, expectedOutput: "[]" },
    ],
    explanation:
      "Using a `Set` reduces deduplication from `O(n^2)` (with `includes` or `indexOf`) to `O(n)` while keeping the original array untouched.",
  },
  {
    id: "lab-js-char-frequency",
    slug: "lab-js-char-frequency",
    title: "Count Character Frequency",
    language: "javascript",
    difficulty: "Intermediate",
    category: "Interview",
    description:
      "Write a function `charFrequency(str)` that counts lowercased non-whitespace characters in `str` and returns a plain object with keys sorted alphabetically (so serialization is deterministic).",
    starterCode: `function charFrequency(str) {\n  const counts = {};\n  // Count lowercased non-space chars and return sorted-key object\n  return counts;\n}`,
    solutionCode: `function charFrequency(str) {\n  const raw = {};\n  for (const ch of str.toLowerCase()) {\n    if (/\\s/.test(ch)) continue;\n    raw[ch] = (raw[ch] || 0) + 1;\n  }\n  const sorted = {};\n  for (const key of Object.keys(raw).sort()) {\n    sorted[key] = raw[key];\n  }\n  return sorted;\n}`,
    hints: [
      "Skip whitespace characters using `/\\s/.test(ch)`.",
      "Build the final object by iterating `Object.keys(raw).sort()` for deterministic key order.",
    ],
    testCases: [
      { name: "Counts word characters", input: `JSON.stringify(charFrequency("Banana"))`, expectedOutput: '{"a":3,"b":1,"n":2}' },
      { name: "Ignores spaces and case", input: `JSON.stringify(charFrequency("Hi hi"))`, expectedOutput: '{"h":2,"i":2}' },
      { name: "Empty string", input: `JSON.stringify(charFrequency("   "))`, expectedOutput: "{}" },
    ],
    explanation:
      "Frequency maps are a staple interview pattern that let you answer duplicate, mode, and comparison questions in a single `O(n)` pass.",
  },
  {
    id: "lab-js-missing-elements",
    slug: "lab-js-missing-elements",
    title: "Find Missing Array Elements",
    language: "javascript",
    difficulty: "Intermediate",
    category: "Interview",
    description:
      "Given an array `nums` containing integers (possibly unsorted or with duplicates) and an upper bound `n`, write `findMissingNumbers(nums, n)` that returns a sorted array of every integer from `1` through `n` that is missing from `nums`.",
    starterCode: `function findMissingNumbers(nums, n) {\n  const present = new Set(nums);\n  const missing = [];\n  // Check every integer from 1 to n\n  return missing;\n}`,
    solutionCode: `function findMissingNumbers(nums, n) {\n  const present = new Set(nums);\n  const missing = [];\n  for (let i = 1; i <= n; i++) {\n    if (!present.has(i)) {\n      missing.push(i);\n    }\n  }\n  return missing;\n}`,
    hints: [
      "Convert `nums` into a `Set` once before iterating from `1` to `n`.",
      "Push `i` whenever `!present.has(i)` — iterating upward keeps the result naturally sorted.",
    ],
    testCases: [
      { name: "Multiple missing values", input: `JSON.stringify(findMissingNumbers([4, 2, 2, 7], 7))`, expectedOutput: "[1,3,5,6]" },
      { name: "None missing", input: `JSON.stringify(findMissingNumbers([3, 1, 2], 3))`, expectedOutput: "[]" },
      { name: "Empty input array", input: `JSON.stringify(findMissingNumbers([], 4))`, expectedOutput: "[1,2,3,4]" },
    ],
    explanation:
      "Trading `O(n)` memory for a `Set` makes membership checks `O(1)` and handles duplicates and out-of-range values gracefully without corrupting the result.",
  },
  {
    id: "lab-js-debug-cart-total",
    slug: "lab-js-debug-cart-total",
    title: "Debug Incorrect JavaScript Code",
    language: "javascript",
    difficulty: "Beginner",
    category: "Debugging",
    description:
      "The buggy `calculateCartTotal(items, taxRate)` function forgets to multiply by `item.qty`, concatenates `.toFixed(2)` as a string, and treats `taxRate` as a whole percent wrong. Fix it so it returns the numeric total rounded to 2 decimal places (`taxRate` is a decimal like `0.1` for 10%).",
    starterCode: `function calculateCartTotal(items, taxRate = 0) {\n  let subtotal = 0;\n  for (const item of items) {\n    // BUG 1: ignores item.qty\n    subtotal += item.price;\n  }\n  // BUG 2: adds taxRate directly instead of subtotal * taxRate\n  const total = subtotal + taxRate;\n  // BUG 3: returns a string instead of a number\n  return total.toFixed(2);\n}`,
    solutionCode: `function calculateCartTotal(items, taxRate = 0) {\n  let subtotal = 0;\n  for (const item of items) {\n    subtotal += Number(item.price) * Number(item.qty);\n  }\n  const total = subtotal * (1 + Number(taxRate));\n  return Number(total.toFixed(2));\n}`,
    hints: [
      "Multiply each item's `price` by its `qty` when accumulating `subtotal`.",
      "Compute tax proportionally with `subtotal * (1 + taxRate)` and wrap `.toFixed(2)` in `Number(...)`.",
    ],
    testCases: [
      { name: "Multiple items with 10% tax", input: `calculateCartTotal([{ price: 25, qty: 2 }, { price: 10, qty: 1 }], 0.1)`, expectedOutput: "66" },
      { name: "Rounds floating point cleanly", input: `calculateCartTotal([{ price: 19.99, qty: 3 }], 0.08)`, expectedOutput: "64.77" },
      { name: "Empty cart returns 0", input: `calculateCartTotal([], 0.15)`, expectedOutput: "0" },
    ],
    explanation:
      "E-commerce bugs frequently come from forgetting quantity multipliers, adding raw tax rates instead of percentages, and forgetting that `Number.prototype.toFixed()` returns a string.",
  },
  {
    id: "lab-js-closure-counter",
    slug: "lab-js-closure-counter",
    title: "Understand Closures Through Practical Examples",
    language: "javascript",
    difficulty: "Intermediate",
    category: "Interview",
    description:
      "Write a factory function `createCounter(initial = 0, step = 1)` that keeps private state in a closure and returns an object `{ inc, dec, value }`. Calling `inc()` adds `step` and returns the new value, `dec()` subtracts `step` and returns the new value, and `value()` reads the current count.",
    starterCode: `function createCounter(initial = 0, step = 1) {\n  let count = initial;\n  return {\n    // Implement inc, dec, and value closing over count\n  };\n}`,
    solutionCode: `function createCounter(initial = 0, step = 1) {\n  let count = initial;\n  return {\n    inc() {\n      count += step;\n      return count;\n    },\n    dec() {\n      count -= step;\n      return count;\n    },\n    value() {\n      return count;\n    },\n  };\n}`,
    hints: [
      "Declare `let count = initial;` inside `createCounter` so callers cannot mutate it directly.",
      "Each call to `createCounter` creates its own independent lexical scope.",
    ],
    testCases: [
      { name: "Increments and decrements with step", input: `(() => { const c = createCounter(10, 5); c.inc(); c.inc(); return c.dec(); })()`, expectedOutput: "15" },
      { name: "Independent instances", input: `(() => { const a = createCounter(0, 1); const b = createCounter(100, 10); a.inc(); b.dec(); return a.value() + ":" + b.value(); })()`, expectedOutput: "1:90" },
      { name: "Defaults to 0 and step 1", input: `(() => { const c = createCounter(); return c.inc(); })()`, expectedOutput: "1" },
    ],
    explanation:
      "Closures let inner functions retain access to outer local variables even after the outer function returns — the foundation of private state, hooks, and memoization in JavaScript.",
  },
  {
    id: "lab-js-async-await-safe",
    slug: "lab-js-async-await-safe",
    title: "Handle Promises and Async/Await",
    language: "javascript",
    difficulty: "Intermediate",
    category: "Interview",
    description:
      "Implement two helpers for safe async error handling: (1) `fetchUserLabel(id, directory)` as an `async` function that resolves with `{ ok: true, label }` if `id` exists or `{ ok: false, error: \"NOT_FOUND\" }` inside `try/catch` instead of throwing, and (2) a synchronous `formatAsyncOutcome(result)` helper returning `\"USER:<label>\"` when `result.ok` is true or `\"ERR:<error>\"` otherwise.",
    starterCode: `async function fetchUserLabel(id, directory) {\n  try {\n    // Return { ok: true, label } or throw when missing\n  } catch (err) {\n    return { ok: false, error: "NOT_FOUND" };\n  }\n}\n\nfunction formatAsyncOutcome(result) {\n  // Format { ok, label, error } into a deterministic status string\n  return "";\n}`,
    solutionCode: `async function fetchUserLabel(id, directory) {\n  try {\n    const found = await Promise.resolve(directory ? directory[id] : undefined);\n    if (!found) {\n      throw new Error("NOT_FOUND");\n    }\n    return { ok: true, label: String(found) };\n  } catch (err) {\n    return { ok: false, error: err && err.message ? err.message : "UNKNOWN" };\n  }\n}\n\nfunction formatAsyncOutcome(result) {\n  if (result && result.ok) {\n    return "USER:" + result.label;\n  }\n  return "ERR:" + (result && result.error ? result.error : "UNKNOWN");\n}`,
    hints: [
      "Wrap `await` calls inside `try / catch` to convert rejected promises into structured `{ ok, error }` results.",
      "Note: Our browser runner executes tests synchronously, so test checks verify `fetchUserLabel` returns a Promise and validate `formatAsyncOutcome` directly.",
    ],
    testCases: [
      { name: "fetchUserLabel returns a Promise", input: `typeof fetchUserLabel(1, { 1: "Ada" })?.then === "function"`, expectedOutput: "true" },
      { name: "Formats success outcome", input: `formatAsyncOutcome({ ok: true, label: "Ada" })`, expectedOutput: "USER:Ada" },
      { name: "Formats error outcome", input: `formatAsyncOutcome({ ok: false, error: "NOT_FOUND" })`, expectedOutput: "ERR:NOT_FOUND" },
    ],
    explanation:
      "Returning discriminated result objects (`{ ok: true, ... }` vs `{ ok: false, error }`) from `async/await` boundaries prevents unhandled promise rejections and keeps callers predictable.",
  },
  {
    id: "lab-js-flatten-once-interview",
    slug: "lab-js-flatten-once-interview",
    title: "Solve Common JavaScript Interview Problems",
    language: "javascript",
    difficulty: "Intermediate",
    category: "Interview",
    description:
      "Implement `flattenOnce(arr)` without using `Array.prototype.flat()`. It should return a new array flattened by exactly one nesting level, keeping deeper nested arrays intact.",
    starterCode: `function flattenOnce(arr) {\n  const out = [];\n  // If element is an array, spread/push its direct items\n  return out;\n}`,
    solutionCode: `function flattenOnce(arr) {\n  const out = [];\n  for (const item of arr) {\n    if (Array.isArray(item)) {\n      for (const inner of item) {\n        out.push(inner);\n      }\n    } else {\n      out.push(item);\n    }\n  }\n  return out;\n}`,
    hints: [
      "Use `Array.isArray(item)` to distinguish sub-arrays from scalar values.",
      "Push only one level of `item`'s children so deeper arrays remain nested.",
    ],
    testCases: [
      { name: "Flattens one level", input: `JSON.stringify(flattenOnce([1, [2, 3], 4, [5]]))`, expectedOutput: "[1,2,3,4,5]" },
      { name: "Preserves deeper nesting", input: `JSON.stringify(flattenOnce([1, [2, [3, 4]], 5]))`, expectedOutput: "[1,2,[3,4],5]" },
      { name: "Handles empty sub-arrays", input: `JSON.stringify(flattenOnce([[], [1], []]))`, expectedOutput: "[1]" },
    ],
    explanation:
      "Interviewers often ask you to re-implement array helpers like `flat(1)` to verify you understand `Array.isArray`, immutability, and avoiding stack/argument limits of `push(...item)` on very large sub-arrays.",
  },

  // =========================================================================
  // B) 8 DSA Labs (language: "javascript", category: "DSA")
  // =========================================================================
  {
    id: "lab-dsa-two-pointers",
    slug: "lab-dsa-two-pointers",
    title: "Two Pointers: Sorted Pair Sum",
    language: "javascript",
    difficulty: "Intermediate",
    category: "DSA",
    description:
      "Given a sorted ascending array of integers `nums` and an integer `target`, write `hasSortedPairSum(nums, target)` that returns `true` if two distinct elements add up to `target`, using the `O(n)` two-pointer pattern.",
    starterCode: `function hasSortedPairSum(nums, target) {\n  let left = 0;\n  let right = nums.length - 1;\n  // Move pointers inward based on current sum vs target\n  return false;\n}`,
    solutionCode: `function hasSortedPairSum(nums, target) {\n  let left = 0;\n  let right = nums.length - 1;\n  while (left < right) {\n    const sum = nums[left] + nums[right];\n    if (sum === target) return true;\n    if (sum < target) left++;\n    else right--;\n  }\n  return false;\n}`,
    hints: [
      "If `nums[left] + nums[right] < target`, only advancing `left` can increase the sum.",
      "Stop when `left >= right` so you never pair an element with itself.",
    ],
    testCases: [
      { name: "Valid pair exists", input: `hasSortedPairSum([1, 2, 4, 6, 10], 8)`, expectedOutput: "true" },
      { name: "No matching pair", input: `hasSortedPairSum([1, 3, 5, 7], 20)`, expectedOutput: "false" },
      { name: "Handles negatives", input: `hasSortedPairSum([-5, -2, 0, 3, 9], 1)`, expectedOutput: "true" },
    ],
    explanation:
      "Because `nums` is sorted, each comparison eliminates an entire row or column of candidate pairs — achieving `O(n)` time and `O(1)` space.",
  },
  {
    id: "lab-dsa-sliding-window",
    slug: "lab-dsa-sliding-window",
    title: "Sliding Window: Longest Unique Substring",
    language: "javascript",
    difficulty: "Intermediate",
    category: "DSA",
    description:
      "Write `longestUniqueSubstring(s)` that returns the length of the longest contiguous substring of `s` without repeating characters, using the sliding window technique.",
    starterCode: `function longestUniqueSubstring(s) {\n  const lastSeen = new Map();\n  let left = 0;\n  let best = 0;\n  // Expand right pointer and shrink left on duplicate\n  return best;\n}`,
    solutionCode: `function longestUniqueSubstring(s) {\n  const lastSeen = new Map();\n  let left = 0;\n  let best = 0;\n  for (let right = 0; right < s.length; right++) {\n    const ch = s[right];\n    if (lastSeen.has(ch) && lastSeen.get(ch) >= left) {\n      left = lastSeen.get(ch) + 1;\n    }\n    lastSeen.set(ch, right);\n    const winLen = right - left + 1;\n    if (winLen > best) best = winLen;\n  }\n  return best;\n}`,
    hints: [
      "Store each character's most recent index in a `Map`.",
      "Only move `left` forward (`lastSeen.get(ch) >= left`) so the window never slides backward.",
    ],
    testCases: [
      { name: "Classic abcabcbb", input: `longestUniqueSubstring("abcabcbb")`, expectedOutput: "3" },
      { name: "All identical chars", input: `longestUniqueSubstring("bbbb")`, expectedOutput: "1" },
      { name: "Middle longest window", input: `longestUniqueSubstring("pwwkew")`, expectedOutput: "3" },
    ],
    explanation:
      "Both `left` and `right` only move forward, so each character is processed at most once, yielding `O(n)` time and `O(min(n, alphabet))` space.",
  },
  {
    id: "lab-dsa-binary-search",
    slug: "lab-dsa-binary-search",
    title: "Binary Search: Target Index",
    language: "javascript",
    difficulty: "Beginner",
    category: "DSA",
    description:
      "Given a sorted ascending array `nums` of distinct integers and a `target`, write `binarySearch(nums, target)` that returns the index of `target`, or `-1` if it is not present.",
    starterCode: `function binarySearch(nums, target) {\n  let low = 0;\n  let high = nums.length - 1;\n  // Halve the search range each iteration\n  return -1;\n}`,
    solutionCode: `function binarySearch(nums, target) {\n  let low = 0;\n  let high = nums.length - 1;\n  while (low <= high) {\n    const mid = low + Math.floor((high - low) / 2);\n    if (nums[mid] === target) return mid;\n    if (nums[mid] < target) low = mid + 1;\n    else high = mid - 1;\n  }\n  return -1;\n}`,
    hints: [
      "Use `while (low <= high)` so a single-element window is still checked.",
      "Compute `mid = low + Math.floor((high - low) / 2)` to avoid integer overflow habits from other languages.",
    ],
    testCases: [
      { name: "Finds middle element", input: `binarySearch([1, 4, 7, 11, 15, 22], 11)`, expectedOutput: "3" },
      { name: "Finds first element", input: `binarySearch([2, 5, 8, 12], 2)`, expectedOutput: "0" },
      { name: "Missing target returns -1", input: `binarySearch([2, 5, 8, 12], 9)`, expectedOutput: "-1" },
    ],
    explanation:
      "Binary search discards half of the remaining elements on every step, running in `O(log n)` time and `O(1)` space.",
  },
  {
    id: "lab-dsa-stack-brackets",
    slug: "lab-dsa-stack-brackets",
    title: "Stack-Based Problem: Balanced Brackets",
    language: "javascript",
    difficulty: "Intermediate",
    category: "DSA",
    description:
      "Write `isBalancedBrackets(s)` using a stack to determine whether a string containing `(`, `)`, `[`, `]`, `{`, and `}` has properly matched and nested brackets. Ignore non-bracket characters.",
    starterCode: `function isBalancedBrackets(s) {\n  const stack = [];\n  const pairs = { ")": "(", "]": "[", "}": "{" };\n  // Push opening brackets, pop and compare closing brackets\n  return stack.length === 0;\n}`,
    solutionCode: `function isBalancedBrackets(s) {\n  const stack = [];\n  const pairs = { ")": "(", "]": "[", "}": "{" };\n  for (const ch of s) {\n    if (ch === "(" || ch === "[" || ch === "{") {\n      stack.push(ch);\n    } else if (pairs[ch]) {\n      if (stack.pop() !== pairs[ch]) return false;\n    }\n  }\n  return stack.length === 0;\n}`,
    hints: [
      "Push every opening bracket onto the stack.",
      "For a closing bracket, pop the top of the stack and check it matches `pairs[ch]`. Finally ensure `stack.length === 0`.",
    ],
    testCases: [
      { name: "Nested valid brackets", input: `isBalancedBrackets("{[()]}")`, expectedOutput: "true" },
      { name: "Mismatched crossing order", input: `isBalancedBrackets("([)]")`, expectedOutput: "false" },
      { name: "Unclosed opening bracket", input: `isBalancedBrackets("((a+b)")`, expectedOutput: "false" },
    ],
    explanation:
      "Stacks model Last-In-First-Out (LIFO) nesting naturally: the most recently opened bracket must be closed first.",
  },
  {
    id: "lab-dsa-hashmap-anagram",
    slug: "lab-dsa-hashmap-anagram",
    title: "Hash Map Frequency Problem: Valid Anagram",
    language: "javascript",
    difficulty: "Beginner",
    category: "DSA",
    description:
      "Write `isAnagram(a, b)` that returns `true` if `a` and `b` are anagrams (same letters with identical counts), ignoring spaces and case differences. Solve it in `O(n)` time using a `Map`.",
    starterCode: `function isAnagram(a, b) {\n  const cleanA = a.toLowerCase().replace(/\\s+/g, "");\n  const cleanB = b.toLowerCase().replace(/\\s+/g, "");\n  if (cleanA.length !== cleanB.length) return false;\n  // Count characters with a Map and decrement for cleanB\n  return true;\n}`,
    solutionCode: `function isAnagram(a, b) {\n  const cleanA = a.toLowerCase().replace(/\\s+/g, "");\n  const cleanB = b.toLowerCase().replace(/\\s+/g, "");\n  if (cleanA.length !== cleanB.length) return false;\n  const counts = new Map();\n  for (const ch of cleanA) {\n    counts.set(ch, (counts.get(ch) || 0) + 1);\n  }\n  for (const ch of cleanB) {\n    const next = (counts.get(ch) || 0) - 1;\n    if (next < 0) return false;\n    counts.set(ch, next);\n  }\n  return true;\n}`,
    hints: [
      "Exit early if cleaned lengths differ.",
      "Increment counts for `cleanA`, decrement for `cleanB`, and return `false` as soon as a count drops below `0`.",
    ],
    testCases: [
      { name: "Classic anagram pair", input: `isAnagram("Listen", "Silent")`, expectedOutput: "true" },
      { name: "Phrase anagram ignoring spaces", input: `isAnagram("Dormitory", "Dirty room")`, expectedOutput: "true" },
      { name: "Different letter counts", input: `isAnagram("rat", "car")`, expectedOutput: "false" },
    ],
    explanation:
      "Using a hash map avoids sorting (`O(n log n)`), bringing runtime down to linear `O(n)` time.",
  },
  {
    id: "lab-dsa-recursion-factorial",
    slug: "lab-dsa-recursion-factorial",
    title: "Recursion Problem: Flatten Nested Numbers",
    language: "javascript",
    difficulty: "Intermediate",
    category: "DSA",
    description:
      "Write a recursive function `flattenNumbers(arr)` that flattens an arbitrarily nested array of numbers into a single one-dimensional array while preserving element order.",
    starterCode: `function flattenNumbers(arr) {\n  const result = [];\n  // Recursively traverse sub-arrays\n  return result;\n}`,
    solutionCode: `function flattenNumbers(arr) {\n  const result = [];\n  function dfs(items) {\n    for (const item of items) {\n      if (Array.isArray(item)) {\n        dfs(item);\n      } else {\n        result.push(item);\n      }\n    }\n  }\n  dfs(arr);\n  return result;\n}`,
    hints: [
      "Base case: if an item is not an array, push it directly into `result`.",
      "Recursive step: if `Array.isArray(item)` is true, recurse into `item`.",
    ],
    testCases: [
      { name: "Deeply nested array", input: `JSON.stringify(flattenNumbers([1, [2, [3, [4]], 5]]))`, expectedOutput: "[1,2,3,4,5]" },
      { name: "Mixed empty arrays", input: `JSON.stringify(flattenNumbers([[], [1, []], 2]))`, expectedOutput: "[1,2]" },
      { name: "Already flat array", input: `JSON.stringify(flattenNumbers([7, 8, 9]))`, expectedOutput: "[7,8,9]" },
    ],
    explanation:
      "Recursion mirrors tree-shaped nested data naturally. Every element is visited once in `O(n)` time with call-stack depth proportional to maximum nesting depth.",
  },
  {
    id: "lab-dsa-bfs-shortest-path",
    slug: "lab-dsa-bfs-shortest-path",
    title: "Breadth-First Search: Shortest Path Steps",
    language: "javascript",
    difficulty: "Advanced",
    category: "DSA",
    description:
      "Given an unweighted graph as an adjacency-list object `graph`, a `start` node, and a `goal` node, write `shortestPathSteps(graph, start, goal)` returning the minimum number of edges between `start` and `goal` using BFS. Return `-1` if `goal` is unreachable.",
    starterCode: `function shortestPathSteps(graph, start, goal) {\n  if (start === goal) return 0;\n  const queue = [[start, 0]];\n  const visited = new Set([start]);\n  // Process nodes level-by-level\n  return -1;\n}`,
    solutionCode: `function shortestPathSteps(graph, start, goal) {\n  if (start === goal) return 0;\n  const queue = [[start, 0]];\n  const visited = new Set([start]);\n  let head = 0;\n  while (head < queue.length) {\n    const [node, dist] = queue[head++];\n    const neighbors = graph[node] || [];\n    for (const next of neighbors) {\n      if (next === goal) return dist + 1;\n      if (!visited.has(next)) {\n        visited.add(next);\n        queue.push([next, dist + 1]);\n      }\n    }\n  }\n  return -1;\n}`,
    hints: [
      "Mark each neighbor as visited when enqueueing (not when dequeueing) to prevent duplicate work.",
      "Track a `head` index instead of calling `queue.shift()` so dequeue stays `O(1)`.",
    ],
    testCases: [
      { name: "Direct shortest route", input: `shortestPathSteps({ A: ["B", "C"], B: ["D"], C: ["E"], D: ["E"], E: [] }, "A", "E")`, expectedOutput: "2" },
      { name: "Same start and goal", input: `shortestPathSteps({ A: ["B"], B: [] }, "A", "A")`, expectedOutput: "0" },
      { name: "Unreachable goal", input: `shortestPathSteps({ A: ["B"], B: [], C: ["D"], D: [] }, "A", "D")`, expectedOutput: "-1" },
    ],
    explanation:
      "Breadth-First Search explores nodes strictly in increasing distance order, so the very first time it reaches `goal` is guaranteed to be the shortest path in an unweighted graph (`O(V + E)`).",
  },
  {
    id: "lab-dsa-dp-climbing-stairs",
    slug: "lab-dsa-dp-climbing-stairs",
    title: "Dynamic Programming Problem: Climbing Stairs",
    language: "javascript",
    difficulty: "Intermediate",
    category: "DSA",
    description:
      "You are climbing a staircase with `n` steps and may take either `1` or `2` steps at a time. Write `climbStairs(n)` returning the total number of distinct ways to reach the top using bottom-up dynamic programming.",
    starterCode: `function climbStairs(n) {\n  if (n <= 2) return n > 0 ? n : 0;\n  // Track previous two DP states\n  return 0;\n}`,
    solutionCode: `function climbStairs(n) {\n  if (n <= 0) return 0;\n  if (n <= 2) return n;\n  let prev2 = 1;\n  let prev1 = 2;\n  for (let i = 3; i <= n; i++) {\n    const current = prev1 + prev2;\n    prev2 = prev1;\n    prev1 = current;\n  }\n  return prev1;\n}`,
    hints: [
      "The recurrence is `ways(n) = ways(n - 1) + ways(n - 2)`.",
      "You only need the last two values (`prev2`, `prev1`) to achieve `O(1)` space.",
    ],
    testCases: [
      { name: "3 stairs", input: `climbStairs(3)`, expectedOutput: "3" },
      { name: "5 stairs", input: `climbStairs(5)`, expectedOutput: "8" },
      { name: "10 stairs", input: `climbStairs(10)`, expectedOutput: "89" },
    ],
    explanation:
      "Bottom-up dynamic programming eliminates the exponential `O(2^n)` recomputation of naive recursion, computing the exact answer in `O(n)` time and `O(1)` space.",
  },

  // =========================================================================
  // C) 5 PostgreSQL SQL Labs (language: "sql", category: "Topic Practice")
  // =========================================================================
  {
    id: "lab-sql-joins",
    slug: "lab-sql-joins",
    title: "PostgreSQL JOIN Queries",
    language: "sql",
    difficulty: "Beginner",
    category: "Topic Practice",
    description:
      "Write a PostgreSQL query that lists every customer's `name` together with their `order_id` and `amount` using a `LEFT JOIN` so customers with zero orders still appear, ordered by `c.name` ascending.",
    sqlSetup: `CREATE TABLE customers (\n  id SERIAL PRIMARY KEY,\n  name TEXT NOT NULL,\n  city TEXT NOT NULL\n);\n\nCREATE TABLE orders (\n  id SERIAL PRIMARY KEY,\n  customer_id INT REFERENCES customers(id),\n  amount NUMERIC(10, 2) NOT NULL,\n  status TEXT NOT NULL\n);\n\nINSERT INTO customers (name, city) VALUES\n  ('Aarav', 'Pune'),\n  ('Meera', 'Bengaluru'),\n  ('Kabir', 'Delhi');\n\nINSERT INTO orders (customer_id, amount, status) VALUES\n  (1, 120.50, 'paid'),\n  (1, 75.00, 'pending'),\n  (2, 240.00, 'paid');`,
    starterCode: `SELECT c.name, o.id AS order_id, o.amount\nFROM customers c\n-- Add LEFT JOIN orders ON ...\n`,
    solutionCode: `SELECT c.name, o.id AS order_id, o.amount\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id\nORDER BY c.name ASC;`,
    hints: [
      "Use `LEFT JOIN orders o ON o.customer_id = c.id` to keep unmatched customers.",
      "Sort deterministically with `ORDER BY c.name ASC`.",
    ],
    testCases: [
      { name: "Uses JOIN", input: "icontains:LEFT JOIN", expectedOutput: "true", type: "static" },
      { name: "Joins on customer_id", input: "icontains:customer_id", expectedOutput: "true", type: "static" },
      { name: "Orders results", input: "icontains:ORDER BY", expectedOutput: "true", type: "static" },
    ],
    explanation:
      "`LEFT JOIN` retains every row from the left table (`customers`) and fills right-table columns with `NULL` when no matching order exists — ideal for finding inactive customers.",
  },
  {
    id: "lab-sql-group-by",
    slug: "lab-sql-group-by",
    title: "GROUP BY and Aggregate Functions",
    language: "sql",
    difficulty: "Beginner",
    category: "Topic Practice",
    description:
      "Write a PostgreSQL query that reports each `department`, its employee count (`COUNT(*)` as `headcount`), and its average salary (`AVG(salary)` as `avg_salary`), grouped by `department` and ordered by `avg_salary` descending.",
    sqlSetup: `CREATE TABLE employees (\n  id SERIAL PRIMARY KEY,\n  name TEXT NOT NULL,\n  department TEXT NOT NULL,\n  salary NUMERIC(10, 2) NOT NULL\n);\n\nINSERT INTO employees (name, department, salary) VALUES\n  ('Diya', 'Engineering', 120000),\n  ('Rohan', 'Engineering', 105000),\n  ('Neha', 'Design', 92000),\n  ('Vikram', 'Design', 88000),\n  ('Sara', 'Support', 64000);`,
    starterCode: `SELECT department\n-- Add COUNT(*) and AVG(salary)\nFROM employees\n`,
    solutionCode: `SELECT\n  department,\n  COUNT(*) AS headcount,\n  ROUND(AVG(salary), 2) AS avg_salary\nFROM employees\nGROUP BY department\nORDER BY avg_salary DESC;`,
    hints: [
      "Include every non-aggregated selected column (`department`) in `GROUP BY`.",
      "Wrap `AVG(salary)` in `ROUND(..., 2)` for clean currency formatting.",
    ],
    testCases: [
      { name: "Uses GROUP BY", input: "icontains:GROUP BY", expectedOutput: "true", type: "static" },
      { name: "Uses COUNT aggregate", input: "icontains:COUNT(", expectedOutput: "true", type: "static" },
      { name: "Uses AVG aggregate", input: "icontains:AVG(", expectedOutput: "true", type: "static" },
    ],
    explanation:
      "`GROUP BY` collapses rows sharing the same department so aggregate functions (`COUNT`, `AVG`, `SUM`, `MAX`, `MIN`) compute one summary row per group.",
  },
  {
    id: "lab-sql-having",
    slug: "lab-sql-having",
    title: "HAVING and Conditional Aggregation",
    language: "sql",
    difficulty: "Intermediate",
    category: "Topic Practice",
    description:
      "Write a PostgreSQL query finding every `customer_id` that has total `paid` order revenue strictly greater than `500`, using `HAVING` and conditional aggregation (`FILTER (WHERE ...)` or `CASE WHEN`).",
    sqlSetup: `CREATE TABLE sales_orders (\n  id SERIAL PRIMARY KEY,\n  customer_id INT NOT NULL,\n  amount NUMERIC(10, 2) NOT NULL,\n  status TEXT NOT NULL\n);\n\nINSERT INTO sales_orders (customer_id, amount, status) VALUES\n  (101, 350, 'paid'),\n  (101, 220, 'paid'),\n  (101, 100, 'refunded'),\n  (102, 400, 'paid'),\n  (103, 800, 'pending'),\n  (103, 600, 'paid');`,
    starterCode: `SELECT customer_id\n-- Calculate paid_total and filter groups > 500\nFROM sales_orders\nGROUP BY customer_id\n`,
    solutionCode: `SELECT\n  customer_id,\n  SUM(amount) FILTER (WHERE status = 'paid') AS paid_total,\n  COUNT(*) FILTER (WHERE status = 'refunded') AS refunded_count\nFROM sales_orders\nGROUP BY customer_id\nHAVING COALESCE(SUM(amount) FILTER (WHERE status = 'paid'), 0) > 500\nORDER BY paid_total DESC;`,
    hints: [
      "`WHERE` filters individual rows before grouping; `HAVING` filters grouped aggregates after grouping.",
      "PostgreSQL supports the concise `FILTER (WHERE status = 'paid')` syntax on aggregate functions.",
    ],
    testCases: [
      { name: "Uses GROUP BY", input: "icontains:GROUP BY", expectedOutput: "true", type: "static" },
      { name: "Uses HAVING clause", input: "icontains:HAVING", expectedOutput: "true", type: "static" },
      { name: "Uses conditional SUM", input: "icontains:SUM(", expectedOutput: "true", type: "static" },
    ],
    explanation:
      "Combining `FILTER (WHERE ...)` with `HAVING` lets you compute multiple status-specific metrics in a single table scan while keeping group-level thresholds crisp.",
  },
  {
    id: "lab-sql-subqueries",
    slug: "lab-sql-subqueries",
    title: "SQL Subqueries",
    language: "sql",
    difficulty: "Intermediate",
    category: "Topic Practice",
    description:
      "Write a PostgreSQL query using a subquery to select `name` and `price` of all products whose `price` is strictly above the overall average product price, ordered from highest to lowest price.",
    sqlSetup: `CREATE TABLE products (\n  id SERIAL PRIMARY KEY,\n  name TEXT NOT NULL,\n  category TEXT NOT NULL,\n  price NUMERIC(10, 2) NOT NULL\n);\n\nINSERT INTO products (name, category, price) VALUES\n  ('Mechanical Keyboard', 'Peripherals', 120.00),\n  ('USB-C Hub', 'Accessories', 45.00),\n  ('27-inch Monitor', 'Displays', 320.00),\n  ('Wireless Mouse', 'Peripherals', 60.00),\n  ('Standing Desk', 'Furniture', 480.00);`,
    starterCode: `SELECT name, price\nFROM products\n-- Compare price to a subquery returning AVG(price)\n`,
    solutionCode: `SELECT name, price\nFROM products\nWHERE price > (\n  SELECT AVG(price)\n  FROM products\n)\nORDER BY price DESC;`,
    hints: [
      "Aggregate functions like `AVG(price)` cannot appear directly inside `WHERE`.",
      "Wrap `SELECT AVG(price) FROM products` in parentheses to compare each row against the scalar average.",
    ],
    testCases: [
      { name: "Uses WHERE comparison", input: "icontains:WHERE", expectedOutput: "true", type: "static" },
      { name: "Contains nested SELECT", input: "icontains:SELECT AVG(", expectedOutput: "true", type: "static" },
      { name: "Orders by price descending", input: "icontains:ORDER BY", expectedOutput: "true", type: "static" },
    ],
    explanation:
      "A scalar subquery computes a single value (here, the table-wide mean) once and makes it available to outer row filtering in `WHERE`.",
  },
  {
    id: "lab-sql-window-functions",
    slug: "lab-sql-window-functions",
    title: "Window Functions (ROW_NUMBER / RANK)",
    language: "sql",
    difficulty: "Advanced",
    category: "Topic Practice",
    description:
      "Write a PostgreSQL query using a CTE and `ROW_NUMBER()` (or `RANK()`) with `PARTITION BY department ORDER BY salary DESC` to return the top-earning employee(s) in each department without collapsing rows prematurely.",
    sqlSetup: `CREATE TABLE staff_salaries (\n  id SERIAL PRIMARY KEY,\n  name TEXT NOT NULL,\n  department TEXT NOT NULL,\n  salary NUMERIC(10, 2) NOT NULL\n);\n\nINSERT INTO staff_salaries (name, department, salary) VALUES\n  ('Anya', 'Platform', 145000),\n  ('Dev', 'Platform', 132000),\n  ('Elena', 'Data', 150000),\n  ('Farhan', 'Data', 150000),\n  ('Gita', 'Security', 138000);`,
    starterCode: `WITH ranked AS (\n  SELECT name, department, salary\n  -- Compute each employee's salary rank within their department\n  FROM staff_salaries\n)\nSELECT name, department, salary\nFROM ranked;\n`,
    solutionCode: `WITH ranked AS (\n  SELECT\n    name,\n    department,\n    salary,\n    RANK() OVER (PARTITION BY department ORDER BY salary DESC) AS dept_rank\n  FROM staff_salaries\n)\nSELECT name, department, salary, dept_rank\nFROM ranked\nWHERE dept_rank = 1\nORDER BY department ASC, name ASC;`,
    hints: [
      "Window functions require the `OVER (PARTITION BY ... ORDER BY ...)` clause.",
      "Filter `WHERE dept_rank = 1` outside the CTE because window functions cannot go directly inside `WHERE`.",
    ],
    testCases: [
      { name: "Uses OVER window clause", input: "icontains:OVER (", expectedOutput: "true", type: "static" },
      { name: "Partitions by department", input: "icontains:PARTITION BY", expectedOutput: "true", type: "static" },
      { name: "Uses RANK or ROW_NUMBER", input: "icontains:RANK()", expectedOutput: "true", type: "static" },
    ],
    explanation:
      "`RANK()` preserves ties (so both top earners in Data tie at rank 1), whereas `ROW_NUMBER()` arbitrarily breaks ties into 1 and 2.",
  },

  // =========================================================================
  // D) 5 Python Labs (language: "python", category: "Topic Practice")
  // =========================================================================
  {
    id: "lab-py-lists",
    slug: "lab-py-lists",
    title: "Python Lists and Operations",
    language: "python",
    difficulty: "Beginner",
    category: "Topic Practice",
    description:
      "Write `summarize_scores(scores: list[int]) -> dict[str, float]` that sorts a copy of `scores` without mutating the input, trims out negative scores, and returns a dictionary with `count`, `min`, `max`, and `average`.",
    starterCode: `def summarize_scores(scores: list[int]) -> dict[str, float]:\n    # Filter non-negative scores and sort safely\n    return {}\n`,
    solutionCode: `def summarize_scores(scores: list[int]) -> dict[str, float]:\n    valid = sorted(s for s in scores if s >= 0)\n    if not valid:\n        return {"count": 0, "min": 0, "max": 0, "average": 0.0}\n    return {\n        "count": len(valid),\n        "min": valid[0],\n        "max": valid[-1],\n        "average": round(sum(valid) / len(valid), 2),\n    }\n`,
    hints: [
      "Use `sorted(...)` instead of `.sort()` so the caller's list is never mutated.",
      "Guard against an empty `valid` list before indexing `valid[0]` or dividing by `len(valid)`.",
    ],
    testCases: [
      { name: "Defines summarize_scores", input: "contains:def ", expectedOutput: "true", type: "static" },
      { name: "Uses sorted()", input: "contains:sorted(", expectedOutput: "true", type: "static" },
      { name: "Returns summary dictionary", input: "contains:return {", expectedOutput: "true", type: "static" },
    ],
    explanation:
      "Python's built-in `sorted()`, `len()`, `sum()`, and negative indexing (`valid[-1]`) let you summarize lists cleanly without manual index bookkeeping.",
  },
  {
    id: "lab-py-dict-counter",
    slug: "lab-py-dict-counter",
    title: "Dictionary-Based Frequency Counter",
    language: "python",
    difficulty: "Beginner",
    category: "Topic Practice",
    description:
      "Write `count_tags(tags: list[str]) -> dict[str, int]` that normalizes each tag with `.strip().lower()` and counts how many times each non-empty tag appears using a dictionary.",
    starterCode: `def count_tags(tags: list[str]) -> dict[str, int]:\n    counts: dict[str, int] = {}\n    # Normalize tags and count occurrences\n    return counts\n`,
    solutionCode: `def count_tags(tags: list[str]) -> dict[str, int]:\n    counts: dict[str, int] = {}\n    for raw in tags:\n        tag = raw.strip().lower()\n        if not tag:\n            continue\n        counts[tag] = counts.get(tag, 0) + 1\n    return counts\n`,
    hints: [
      "Normalize each tag with `raw.strip().lower()` and skip empty strings.",
      "Use `counts.get(tag, 0) + 1` to avoid `KeyError` on first appearance.",
    ],
    testCases: [
      { name: "Defines function", input: "contains:def ", expectedOutput: "true", type: "static" },
      { name: "Uses dict.get()", input: "contains:.get(", expectedOutput: "true", type: "static" },
      { name: "Normalizes casing", input: "contains:.lower()", expectedOutput: "true", type: "static" },
    ],
    explanation:
      "Dictionary `.get(key, default)` is the idiomatic manual counter pattern in Python, and directly prepares you for `collections.Counter` and `defaultdict(int)`.",
  },
  {
    id: "lab-py-comprehensions",
    slug: "lab-py-comprehensions",
    title: "List and Dictionary Comprehensions",
    language: "python",
    difficulty: "Intermediate",
    category: "Topic Practice",
    description:
      "Write `build_price_lookup(items: list[tuple[str, float]], tax_rate: float)` that returns `(names_over_50, taxed_map)` using a list comprehension for item names priced over `50` and a dict comprehension mapping each lowercase name to its tax-inclusive price rounded to 2 decimals.",
    starterCode: `def build_price_lookup(items: list[tuple[str, float]], tax_rate: float = 0.1):\n    # Use a list comprehension and a dict comprehension\n    return [], {}\n`,
    solutionCode: `def build_price_lookup(items: list[tuple[str, float]], tax_rate: float = 0.1):\n    names_over_50 = [name for name, price in items if price > 50]\n    taxed_map = {\n        name.lower(): round(price * (1 + tax_rate), 2)\n        for name, price in items\n    }\n    return names_over_50, taxed_map\n`,
    hints: [
      "List comprehension syntax: `[expr for name, price in items if condition]`.",
      "Dict comprehension syntax: `{key_expr: val_expr for name, price in items}`.",
    ],
    testCases: [
      { name: "Defines function", input: "contains:def ", expectedOutput: "true", type: "static" },
      { name: "Uses comprehension filter", input: "contains:if price > 50", expectedOutput: "true", type: "static" },
      { name: "Rounds taxed prices", input: "contains:round(", expectedOutput: "true", type: "static" },
    ],
    explanation:
      "Comprehensions express simple map/filter transformations concisely and execute faster than explicit `.append()` loops in CPython.",
  },
  {
    id: "lab-py-oop-class",
    slug: "lab-py-oop-class",
    title: "Object-Oriented Python Class",
    language: "python",
    difficulty: "Intermediate",
    category: "Topic Practice",
    description:
      "Define a `BankAccount` class with `__init__(self, owner: str, balance: float = 0.0)`, `deposit(self, amount: float)` (validating positive amounts), `withdraw(self, amount: float)` (raising `ValueError` on insufficient funds), and a readable `__repr__` method.",
    starterCode: `class BankAccount:\n    def __init__(self, owner: str, balance: float = 0.0) -> None:\n        self.owner = owner\n        self.balance = balance\n`,
    solutionCode: `class BankAccount:\n    def __init__(self, owner: str, balance: float = 0.0) -> None:\n        self.owner = owner\n        self.balance = float(balance)\n\n    def deposit(self, amount: float) -> float:\n        if amount <= 0:\n            raise ValueError("Deposit amount must be positive")\n        self.balance += amount\n        return self.balance\n\n    def withdraw(self, amount: float) -> float:\n        if amount <= 0 or amount > self.balance:\n            raise ValueError("Invalid withdrawal amount")\n        self.balance -= amount\n        return self.balance\n\n    def __repr__(self) -> str:\n        return f"BankAccount(owner={self.owner!r}, balance={self.balance:.2f})"\n`,
    hints: [
      "Always validate invariants inside `deposit` and `withdraw` by raising `ValueError`.",
      "Implement `__repr__` so debugging logs print the owner and balance clearly.",
    ],
    testCases: [
      { name: "Defines class BankAccount", input: "contains:class BankAccount", expectedOutput: "true", type: "static" },
      { name: "Implements __init__", input: "contains:def __init__", expectedOutput: "true", type: "static" },
      { name: "Validates with ValueError", input: "contains:ValueError", expectedOutput: "true", type: "static" },
    ],
    explanation:
      "Encapsulating state and validation rules inside class methods prevents callers from silently creating negative balances.",
  },
  {
    id: "lab-py-string-validation",
    slug: "lab-py-string-validation",
    title: "String Parsing and Validation",
    language: "python",
    difficulty: "Intermediate",
    category: "Topic Practice",
    description:
      "Write `validate_slug(raw: str) -> tuple[bool, str]` that trims whitespace, lowercases the string, checks that it contains only lowercase ASCII letters, digits, and single internal hyphens (`^[a-z0-9]+(?:-[a-z0-9]+)*$`), and returns `(is_valid, normalized_slug)`.",
    starterCode: `def validate_slug(raw: str) -> tuple[bool, str]:\n    # Import re, normalize raw input, and validate against the slug regex\n    return False, raw\n`,
    solutionCode: `import re\n\nSLUG_PATTERN = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")\n\ndef validate_slug(raw: str) -> tuple[bool, str]:\n    slug = raw.strip().lower()\n    return bool(SLUG_PATTERN.fullmatch(slug)), slug\n`,
    hints: [
      "Precompile your regex with `re.compile(...)` when validating repeatedly.",
      "Use `.fullmatch(slug)` rather than `.match()` so trailing newlines or characters cannot sneak past `$`.",
    ],
    testCases: [
      { name: "Imports re module", input: "contains:import re", expectedOutput: "true", type: "static" },
      { name: "Defines validate_slug", input: "contains:def validate_slug", expectedOutput: "true", type: "static" },
      { name: "Normalizes with strip and lower", input: "contains:.strip().lower()", expectedOutput: "true", type: "static" },
    ],
    explanation:
      "Combining input normalization (`.strip().lower()`) with strict regex validation (`fullmatch`) keeps URL slugs predictable and safe for routing and SEO.",
  },
];
