import type { ExpandedLesson } from "./types";

export const LESSONS_BATCH_3: ExpandedLesson[] = [
  // =========================================================================
  // STAGE 08 — BACKEND DEVELOPMENT (5 lessons)
  // =========================================================================
  {
    stageSlug: "stage-08-backend-development",
    courseSlug: "nodejs-express-backend",
    courseTitle: "Node.js & Express Backend Path",
    courseSubtitle: "Build REST APIs, middleware, authentication, validation, and secure Node backends.",
    courseDescription: "Full backend architecture using JavaScript/TypeScript on the server with Express/Next.js APIs.",
    courseLevel: "Intermediate",
    pathGroup: "Node.js",
    courseIcon: "Server",
    moduleSlug: "node-auth-and-security",
    moduleTitle: "Authentication, Uploads & Security",
    moduleDescription: "Implement password hashing, sessions, JWTs, RBAC, safe file uploads, and OWASP defenses.",
    slug: "auth-jwt-sessions-and-rbac",
    title: "Authentication, JWT vs Sessions, Hashing and RBAC",
    summary: "Master salted password hashing (scrypt/bcrypt/argon2), server-side sessions with HttpOnly cookies, signed JWTs (not encrypted by default), refresh rotation, and role-based access control.",
    estimatedMinutes: 55,
    difficulty: "Intermediate",
    prerequisites: ["nodejs-express-rest-apis"],
    skillTags: ["Authentication", "Authorization", "JWT", "Sessions", "RBAC", "Security"],
    references: [
      { label: "Node.js Crypto API (scrypt & timingSafeEqual)", url: "https://nodejs.org/api/crypto.html", source: "Node.js" },
      { label: "OWASP Password Storage Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html", source: "OWASP" },
      { label: "RFC 7519 — JSON Web Token (JWT)", url: "https://datatracker.ietf.org/doc/html/rfc7519", source: "IETF" },
    ],
    officialReferences: [
      { label: "Node.js Crypto API (scrypt & timingSafeEqual)", url: "https://nodejs.org/api/crypto.html", source: "Node.js", verification: "link only" },
      { label: "OWASP Password Storage Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html", source: "OWASP", verification: "link only" },
      { label: "RFC 7519 — JSON Web Token (JWT)", url: "https://datatracker.ietf.org/doc/html/rfc7519", source: "IETF", verification: "link only" },
    ],
    content: {
      introduction: "Almost every production backend must answer two critical questions on every request: who is calling (authentication), and are they allowed to perform this action on this resource (authorization)? Getting password storage, token design, or cookie flags wrong leads directly to account takeovers and data breaches.",
      objectives: [
        "Store and verify passwords securely using salted slow hashing (`scrypt`, `bcrypt`, or `argon2id`) and constant-time comparison",
        "Compare stateful server-side sessions with stateless signed JWTs, including revocation and XSS/CSRF trade-offs",
        "Explain why standard JWTs (JWS) are Base64URL-encoded and signed, not encrypted by default",
        "Enforce both RBAC role checks and resource ownership checks server-side on every protected endpoint",
      ],
      whatIsConcept: "**Authentication (AuthN)** proves a caller's identity (returning `401 Unauthorized` when missing or invalid). **Authorization (AuthZ)** checks whether that authenticated identity may access a resource or action (returning `403 Forbidden` when denied). Sessions store user state on the server referenced by an opaque random ID; standard JWTs carry signed JSON claims directly in the token.",
      whyImportant: "Broken authentication and broken access control (OWASP A01/A07) are consistently among the most severe real-world vulnerabilities. Clean auth architecture protects user trust and keeps your API auditable.",
      whereUsed: "Web applications, SaaS dashboards, mobile API backends, internal admin tools, and distributed microservice gateways.",
      beginnerExplanation: "Think of a **session** like a coat-check ticket: the coat (your user data) stays safely behind the desk (server database/Redis), and your browser carries a meaningless ticket number (`HttpOnly` cookie). Think of a **signed JWT** like a laminated festival wristband with your name and role written on it and a tamper-proof stamp: anyone can read the text printed on it, so never write secrets on it — the stamp only proves the issuer created it and nobody altered it.",
      intermediateExplanation: "For passwords, never use fast hashes like SHA-256 or MD5. Use memory-hard or intentionally slow KDFs (`argon2id`, `scrypt`, or `bcrypt`) with a unique random per-user salt (at least 16 bytes), and verify derived bytes using `crypto.timingSafeEqual` to avoid timing side channels. For traditional web apps on the same origin, opaque server-side sessions in `HttpOnly; Secure; SameSite=Lax` cookies allow instant logout and role revocation. When APIs span multiple services, pair short-lived signed JWT access tokens (5–15 min) with opaque or rotated refresh tokens stored server-side.",
      advancedExplanation: "A standard JWT (RFC 7519) is typically a **JWS** (JSON Web Signature) with three Base64URL-encoded segments (`header.payload.signature`). It guarantees **integrity and authenticity**, NOT confidentiality — use **JWE** (JSON Web Encryption) only when claims genuinely must be unreadable by the client. Defend against algorithm confusion by pinning `algorithms: ['RS256']` (or `EdDSA`) explicitly on verification and rejecting `alg: 'none'`. Combine **RBAC** (`role: 'ADMIN' | 'EDITOR' | 'USER'`) with **ownership/ABAC checks** (e.g., `resource.ownerId === user.id`) to eliminate IDOR vulnerabilities, and enforce CSRF tokens or `SameSite` + Origin checks on cookie-authenticated mutations.",
      terminology: [
        { term: "Salt", definition: "Unique cryptographically random bytes combined with each password before hashing so identical passwords produce completely different hashes and defeat rainbow tables." },
        { term: "JWS vs JWE", definition: "JWS signs a JWT so tampering is detectable while the payload stays readable (Base64URL-encoded); JWE encrypts the payload for confidentiality." },
        { term: "HttpOnly Cookie", definition: "Cookie flag preventing client-side JavaScript (`document.cookie`) from reading the token, reducing session theft risk via XSS." },
        { term: "RBAC", definition: "Role-Based Access Control granting permissions based on assigned roles (e.g., `USER`, `MODERATOR`, `ADMIN`) instead of scattering ad-hoc user checks." },
        { term: "IDOR", definition: "Insecure Direct Object Reference — failing to check whether an authenticated user owns or may access a requested ID such as `/api/invoices/42`." },
      ],
      diagramSvgType: "flow",
      diagramTitle: "AuthN → AuthZ Request Gate",
      diagramCaption: "Verify identity first (401), then verify role and resource ownership (403) before executing business logic.",
      diagramNodes: [
        { label: "Login & Hash", sublabel: "scrypt / argon2id + salt", tone: "blue" },
        { label: "Token / Cookie", sublabel: "Opaque session or short JWS", tone: "purple" },
        { label: "AuthN Check", sublabel: "Valid & unexpired? (401)", tone: "cyan" },
        { label: "RBAC + Owner", sublabel: "Allowed resource? (403)", tone: "emerald" },
      ],
      realWorldExamples: [
        {
          title: "SaaS Multi-Tenant Dashboard",
          scenario: "An employee leaves a company mid-day, and an admin immediately clicks 'Revoke Access'.",
          explanation: "With server-side sessions (or a short-lived JWT paired with a revoked refresh token), deleting the session record blocks further requests immediately instead of waiting hours for a long-lived JWT to expire.",
        },
        {
          title: "Microservice API Gateway",
          scenario: "An API gateway verifies a user's login once and forwards a short-lived RS256-signed JWT to billing and notification services.",
          explanation: "Downstream services verify the signature using the issuer's public key without querying the central session database on every request, while keeping TTL short (10 minutes) and never placing sensitive secrets in the payload.",
        },
      ],
      syntaxBlock: `// Node.js built-in scrypt hashing & constant-time verification
import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 64).toString("hex");
  return \`\${salt}:\${hash}\`;
}

export function verifyPassword(password: string, stored: string): boolean {
  const [salt, keyHex] = stored.split(":");
  if (!salt || !keyHex) return false;
  const keyBuf = Buffer.from(keyHex, "hex");
  const derivedBuf = scryptSync(password, salt, keyBuf.length);
  return keyBuf.length === derivedBuf.length && timingSafeEqual(keyBuf, derivedBuf);
}`,
      syntaxLanguage: "typescript",
      codeExamples: [
        {
          title: "Express RBAC + Ownership Middleware",
          language: "typescript",
          code: `import type { Request, Response, NextFunction } from "express";

type Role = "USER" | "ADMIN";
interface AuthReq extends Request { user?: { id: string; role: Role }; }

export function requireRole(...allowed: Role[]) {
  return (req: AuthReq, res: Response, next: NextFunction) => {
    if (!req.user) return res.status(401).json({ error: "Authentication required" });
    if (!allowed.includes(req.user.role)) return res.status(403).json({ error: "Forbidden" });
    next();
  };
}

// Route combining authentication + ownership check
app.delete("/api/notes/:id", requireAuth, async (req: AuthReq, res) => {
  const note = await noteRepo.findById(req.params.id);
  if (!note) return res.status(404).json({ error: "Not found" });
  if (note.ownerId !== req.user!.id && req.user!.role !== "ADMIN") {
    return res.status(403).json({ error: "Forbidden" });
  }
  await noteRepo.delete(note.id);
  res.status(204).end();
});`,
          lineByLine: [
            { line: `if (!req.user) return res.status(401)`, explanation: "Missing identity returns 401 Unauthorized (AuthN failure)." },
            { line: `if (!allowed.includes(req.user.role))`, explanation: "Authenticated user lacking the required role receives 403 Forbidden (AuthZ failure)." },
            { line: `note.ownerId !== req.user!.id`, explanation: "Prevents IDOR by verifying resource ownership unless the caller is an explicit ADMIN." },
            { line: `res.status(204).end()`, explanation: "Standard HTTP No Content response after deleting a resource cleanly." },
          ],
        },
      ],
      practicalDemo: "Decode any sample JWT payload at the command line with `Buffer.from(token.split('.')[1], 'base64url').toString('utf8')` to prove visually that standard JWTs are readable without any secret key.",
      commonMistakes: [
        {
          mistake: "Assuming JWT payloads are encrypted and putting passwords, SSNs, or API keys inside claims",
          why: "Standard JWTs (JWS) are only Base64URL-encoded and signed; anyone who sees the token can decode every claim trivially.",
          fix: "Store only minimal identifiers (`sub`, `role`, `exp`, `iat`) in JWS tokens, or use JWE if confidentiality is strictly required.",
        },
        {
          mistake: "Storing auth tokens in `localStorage` and hashing passwords with SHA-256",
          why: "`localStorage` is readable by any injected XSS script, and fast hashes like SHA-256 allow billions of GPU guesses per second.",
          fix: "Store session/refresh tokens in `HttpOnly; Secure; SameSite` cookies and hash passwords with `argon2id`, `scrypt`, or `bcrypt` + random salt.",
        },
      ],
      debuggingGuidance: [
        "When getting unexpected `401` responses in browsers, inspect the Network tab request headers to confirm the `Cookie` or `Authorization: Bearer` header was actually sent (check `SameSite`, `Secure`, and CORS `credentials`).",
        "Log structured AuthZ decisions (user ID, required role, resource ID, decision) — never log raw passwords, session IDs, or full JWT strings.",
      ],
      bestPractices: [
        "Use `argon2id`, `scrypt`, or `bcrypt` with per-user random salt, return generic login failure messages ('Invalid email or password'), and rate-limit login attempts.",
        "Always pin the expected signing algorithm on JWT verification (`RS256` / `EdDSA`), keep access token TTL short, rotate refresh tokens on use, and enforce authorization server-side for every route.",
      ],
      interviewQuestions: [
        {
          question: "Are JWTs encrypted by default, and how do you revoke a compromised JWT?",
          answer: "No — standard JWTs are JWS tokens: Base64URL-encoded and cryptographically signed so tampering fails, but the payload is readable by anyone. To limit damage and revoke them, keep access token TTL short (5–15 min), store refresh tokens server-side so they can be revoked/rotated, or maintain a short-lived denylist (`jti`) in Redis for immediate revocation.",
          difficulty: "Intermediate",
        },
        {
          question: "Why must we use `scrypt`, `bcrypt`, or `argon2` instead of SHA-256 for password storage?",
          answer: "SHA-256 is designed to be extremely fast, enabling attackers with GPUs to crack weak passwords at billions of guesses per second. Password hashing KDFs like `argon2id`, `scrypt`, and `bcrypt` are intentionally slow and memory-hard (configurable work factor) and pair with a unique random salt per user to defeat rainbow tables and brute-force attacks.",
          difficulty: "Beginner",
        },
      ],
      lessonSummary: "Secure backend auth combines salted slow password hashing (`argon2id`/`scrypt`/`bcrypt`) with constant-time checks, clear session vs short-lived signed JWT trade-offs (never treating JWS as encrypted), `HttpOnly` cookies, and server-side RBAC + ownership checks.",
      practicePrompts: [
        "Design a login, refresh, and logout flow comparing opaque database sessions vs short-lived JWT + rotated refresh token.",
        "Audit a sample API route list (`/users`, `/orders/:id`, `/admin/reports`) and label the exact `401` and `403` checks needed for each.",
      ],
      completionChecklist: [
        "I can implement salted password hashing with `scrypt`/`bcrypt`/`argon2` and constant-time comparison",
        "I can explain why standard JWTs are signed, not encrypted, and when to prefer server-side sessions",
        "I can enforce both RBAC roles and resource ownership checks to prevent IDOR",
      ],
    },
    quiz: {
      slug: "quiz-auth-jwt-sessions-rbac",
      title: "Authentication, JWT, Sessions & RBAC",
      category: "Backend",
      questions: [
        {
          prompt: "Which statement accurately describes a standard signed JWT (JWS)?",
          options: [
            "Its payload is encrypted with AES-256 by default so clients cannot read it",
            "Its header and payload are Base64URL-encoded and signed for integrity, not encrypted",
            "It can be instantly revoked by deleting a row on the client browser only",
            "It replaces HTTPS completely when sent over plain HTTP",
          ],
          correctIdx: 1,
          explanation: "Standard JWTs (RFC 7519 JWS) guarantee integrity and authenticity via signature, but the Base64URL payload is readable by anyone who holds the token.",
          topicTag: "JWT",
        },
        {
          prompt: "An authenticated `USER` calls `DELETE /api/invoices/99` which belongs to another customer. Which HTTP status code should the backend return?",
          options: [
            "200 OK",
            "401 Unauthorized",
            "403 Forbidden",
            "500 Internal Server Error",
          ],
          correctIdx: 2,
          explanation: "The user is already authenticated, so failing the ownership/role authorization check should return `403 Forbidden`.",
          topicTag: "RBAC",
        },
        {
          prompt: "Why should passwords be hashed with `argon2id`, `scrypt`, or `bcrypt` plus a unique random salt?",
          options: [
            "So the server can decrypt and email the user's password later",
            "Because they are faster than SHA-256 on mobile CPUs",
            "To make brute-force guessing slow/costly and ensure identical passwords produce different hashes",
            "Because databases cannot store plain-text strings",
          ],
          correctIdx: 2,
          explanation: "Adaptive KDFs increase attacker cost per guess, and per-user random salts prevent rainbow table and duplicate-hash leaks.",
          topicTag: "Password Hashing",
        },
      ],
    },
    assignment: {
      title: "Build a Session + RBAC Protected Notes API",
      prompt: "Create a small Node.js/Express API with `/auth/register`, `/auth/login`, `/auth/logout`, and `/api/notes` endpoints using `scrypt` salted hashes, `HttpOnly` session cookies, and RBAC + ownership checks.",
      deliverables: [
        "Password utility module using `crypto.scrypt` + `randomBytes(16)` + `timingSafeEqual`",
        "Cookie-backed session middleware setting `HttpOnly`, `SameSite=Lax`, and `Secure` in production",
        "Protected `/api/notes/:id` routes returning `401` when logged out and `403` when accessing another user's note",
      ],
      rubric: [
        "No plain-text passwords or hashes leaked in API responses",
        "Generic error messages on failed login",
        "All mutation routes enforce both AuthN and AuthZ server-side",
      ],
      estimatedMinutes: 60,
    },
  },
  {
    stageSlug: "stage-08-backend-development",
    courseSlug: "nodejs-express-backend",
    courseTitle: "Node.js & Express Backend Path",
    courseSubtitle: "Build REST APIs, middleware, authentication, validation, and secure Node backends.",
    courseDescription: "Full backend architecture using JavaScript/TypeScript on the server with Express/Next.js APIs.",
    courseLevel: "Intermediate",
    pathGroup: "Node.js",
    courseIcon: "Server",
    moduleSlug: "node-auth-and-security",
    moduleTitle: "Authentication, Uploads & Security",
    moduleDescription: "Implement password hashing, sessions, JWTs, RBAC, safe file uploads, and OWASP defenses.",
    slug: "file-uploads-and-backend-security",
    title: "File Uploads and Backend Security",
    summary: "Handle multipart uploads safely with allow-lists, magic-byte MIME verification, file-size limits, UUID filenames, object storage, CORS, rate limiting, and Helmet headers.",
    estimatedMinutes: 50,
    difficulty: "Intermediate",
    prerequisites: ["auth-jwt-sessions-and-rbac"],
    skillTags: ["File Uploads", "Security", "OWASP", "CORS", "Rate Limiting", "Node.js"],
    references: [
      { label: "OWASP File Upload Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html", source: "OWASP" },
      { label: "Express Production Best Practices: Security", url: "https://expressjs.com/en/advanced/best-practice-security.html", source: "Express" },
      { label: "OWASP Top Ten Web Application Security Risks", url: "https://owasp.org/www-project-top-ten/", source: "OWASP" },
    ],
    officialReferences: [
      { label: "OWASP File Upload Cheat Sheet", url: "https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html", source: "OWASP", verification: "link only" },
      { label: "Express Production Best Practices: Security", url: "https://expressjs.com/en/advanced/best-practice-security.html", source: "Express", verification: "link only" },
      { label: "OWASP Top Ten Web Application Security Risks", url: "https://owasp.org/www-project-top-ten/", source: "OWASP", verification: "link only" },
    ],
    content: {
      introduction: "Allowing users to upload files dramatically increases your server's attack surface. Without strict validation, attackers can upload executable scripts, fill your disk, overwrite critical files via path traversal (`../../app.js`), or trigger stored XSS with malicious SVGs.",
      objectives: [
        "Validate uploaded files using extension allow-lists, strict byte-size limits, and content/magic-byte MIME inspection",
        "Generate random UUID filenames and store uploads outside the executable web root (or in private object storage)",
        "Prevent path traversal, stored SVG XSS, and oversized payload denial-of-service attacks",
        "Layer Express security controls: Helmet headers, strict CORS allow-lists, rate limiting, and parameterized queries",
      ],
      whatIsConcept: "Safe backend file handling treats every uploaded file as **untrusted binary input**. Instead of trusting `file.originalname` or the client-supplied `Content-Type` header, the server inspects actual file signatures (magic bytes), caps size, renames the file with a UUID, and serves downloads with safe headers (`Content-Disposition: attachment`, `X-Content-Type-Options: nosniff`).",
      whyImportant: "A single unsafe upload endpoint can escalate from a harmless profile avatar feature into Remote Code Execution (RCE), server disk exhaustion, or account hijacking via XSS.",
      whereUsed: "Avatar uploads, PDF invoices, support attachments, e-commerce product images, and document ingestion pipelines.",
      beginnerExplanation: "Never judge a parcel by the sticker written by the sender. A file named `cat.png` with header `image/png` could actually be an HTML script or giant zip bomb. Check the actual first bytes of the file, reject anything unexpected, throw away the sender's filename, and put the parcel in a locked warehouse (like AWS S3 or Azure Blob Storage) instead of your living room (your app server's public folder).",
      intermediateExplanation: "Pair `multer` (or streaming parsers) with explicit `limits: { fileSize: 5 * 1024 * 1024, files: 1 }`. After reading the buffer or temp stream, inspect magic bytes (e.g., via `file-type` or header signature checks) to confirm real PNG/JPEG/PDF bytes. Rename files with `crypto.randomUUID()` plus the **validated** extension from your allow-list — never concatenate `req.file.originalname` into `path.join` without verifying resolved paths stay inside the target directory.",
      advancedExplanation: "For scalable apps, prefer **pre-signed upload URLs** directly to object storage (S3/R2/Azure Blob) so large files never exhaust Node.js memory or event-loop bandwidth, followed by an asynchronous malware scan and image re-encoding (which strips EXIF metadata and polyglot payloads). Avoid serving user-uploaded SVGs or HTML inline on the main application origin; serve downloads from a separate sandboxed domain with `Content-Disposition: attachment` and `X-Content-Type-Options: nosniff`. Combine with Helmet (`Content-Security-Policy`), explicit CORS origin allow-lists, and per-IP/user rate limiting.",
      terminology: [
        { term: "Magic Bytes", definition: "Fixed signature bytes at the start of a file format (e.g., PNG starts with `89 50 4E 47`) used to verify real content type." },
        { term: "Path Traversal", definition: "Attack using `../` sequences inside filenames (e.g., `../../.env`) to read or overwrite files outside the intended directory." },
        { term: "Allow-List", definition: "Explicitly permitting only known-safe extensions/types (e.g., `.png`, `.jpg`, `.pdf`) rather than trying to block every dangerous extension." },
        { term: "Rate Limiting", definition: "Capping requests per IP or user within a time window to mitigate brute-force logins, scraping, and DoS." },
        { term: "CORS", definition: "Browser mechanism controlling which cross-origin websites may read API responses via explicit `Access-Control-Allow-Origin` headers." },
      ],
      diagramSvgType: "flow",
      diagramTitle: "Secure File Upload Pipeline",
      diagramCaption: "Reject bad payloads early, inspect real bytes, rename safely, and store outside executable app directories.",
      diagramNodes: [
        { label: "Size & Count Cap", sublabel: "Reject >5MB early", tone: "slate" },
        { label: "Magic-Byte Check", sublabel: "Verify real MIME type", tone: "purple" },
        { label: "UUID Rename", sublabel: "Discard user filename", tone: "cyan" },
        { label: "Object Storage", sublabel: "S3 / non-web root + nosniff", tone: "emerald" },
      ],
      realWorldExamples: [
        {
          title: "Malicious SVG Profile Picture",
          scenario: "A user uploads an `.svg` file containing an inline `<script>` tag as their profile avatar.",
          explanation: "If served inline on the app's main domain as `image/svg+xml`, visiting the avatar URL executes JavaScript in the viewer's origin. Allow-listing raster formats (PNG/JPEG/WebP), re-encoding images, or serving downloads with `Content-Disposition: attachment` on a separate domain eliminates the attack.",
        },
        {
          title: "Path Traversal in Report Upload",
          scenario: "An attacker sends filename `../../config/prod.json` to an endpoint writing `path.join('./uploads', file.originalname)`.",
          explanation: "Generating a fresh `crypto.randomUUID() + safeExt` filename makes user-controlled path characters irrelevant and prevents overwriting server files.",
        },
      ],
      syntaxBlock: `// Validate real file signature (PNG / JPEG / PDF) and generate safe UUID filename
import { randomUUID } from "node:crypto";
import path from "node:path";

const ALLOWED_EXT: Record<string, string> = {
  "image/png": ".png",
  "image/jpeg": ".jpg",
  "application/pdf": ".pdf",
};

function detectMime(buf: Buffer): string | null {
  if (buf.subarray(0, 4).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47]))) return "image/png";
  if (buf.subarray(0, 3).equals(Buffer.from([0xff, 0xd8, 0xff]))) return "image/jpeg";
  if (buf.subarray(0, 4).toString("ascii") === "%PDF") return "application/pdf";
  return null;
}

export function safeUploadPath(uploadRoot: string, buf: Buffer): string {
  const mime = detectMime(buf);
  if (!mime || !ALLOWED_EXT[mime]) throw new Error("Unsupported file type");
  return path.join(uploadRoot, \`\${randomUUID()}\${ALLOWED_EXT[mime]}\`);
}`,
      syntaxLanguage: "typescript",
      codeExamples: [
        {
          title: "Hardened Express Baseline + Safe Download Headers",
          language: "typescript",
          code: `import express from "express";
import helmet from "helmet";
import cors from "cors";
import rateLimit from "express-rate-limit";

const app = express();
app.disable("x-powered-by");
app.use(helmet());
app.use(cors({ origin: ["https://app.example.com"], credentials: true }));
app.use(express.json({ limit: "100kb" }));
app.use("/api/auth", rateLimit({ windowMs: 15 * 60_000, max: 20 }));

app.get("/api/files/:key", requireAuth, async (req, res) => {
  // Check DB ownership first, then stream from private storage
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Content-Disposition", 'attachment; filename="document.pdf"');
  res.sendFile(resolvedPathInsideRoot);
});`,
          lineByLine: [
            { line: `app.use(helmet())`, explanation: "Sets secure HTTP response headers (CSP, HSTS, X-Content-Type-Options, etc.)." },
            { line: `cors({ origin: [...] })`, explanation: "Restricts credentialed browser access to an explicit origin allow-list instead of `*`." },
            { line: `rateLimit(...)`, explanation: "Slows credential stuffing and brute-force attacks against auth routes." },
            { line: `Content-Disposition: attachment`, explanation: "Forces browser download instead of rendering potentially risky uploaded markup inline." },
          ],
        },
      ],
      practicalDemo: "Rename a `.txt` file containing `'hello'` to `fake.png` and run it through `detectMime()` above — observe how magic-byte inspection rejects it even though the extension claims `.png`.",
      commonMistakes: [
        {
          mistake: "Trusting `req.file.mimetype` or the filename extension alone",
          why: "Both are trivially forged by any HTTP client (`curl` or Postman).",
          fix: "Inspect actual file magic bytes on the server and map only allow-listed detected MIME types to safe extensions.",
        },
        {
          mistake: "Saving uploads with `file.originalname` directly inside `public/uploads`",
          why: "Enables path traversal overwrites, filename collisions, and direct execution or inline XSS delivery.",
          fix: "Assign a `randomUUID()` filename, store files outside the public web root or in private object storage, and verify ownership before downloading.",
        },
      ],
      debuggingGuidance: [
        "When valid uploads fail with `413 Payload Too Large`, check both Express/Multer `fileSize` limits and upstream reverse proxy limits (such as Nginx `client_max_body_size`).",
        "When CORS blocks a frontend upload request, inspect the `OPTIONS` preflight response headers for exact origin match and `Access-Control-Allow-Headers`.",
      ],
      bestPractices: [
        "Enforce strict allow-lists, magic-byte MIME validation, file-size limits, UUID renaming, and private object storage with `X-Content-Type-Options: nosniff`.",
        "Always pair upload security with Helmet headers, explicit CORS origins, JSON body limits, rate limiting, and parameterized database queries.",
      ],
      interviewQuestions: [
        {
          question: "How do you safely handle user file uploads on a backend API?",
          answer: "Cap file count and byte size, use an explicit allow-list of permitted types, verify actual magic bytes rather than trusting the client `Content-Type` header or extension, rename files using random UUIDs to prevent path traversal and collisions, store them outside the executable web root (preferably private object storage like S3), re-encode images when possible, and serve downloads with `X-Content-Type-Options: nosniff` and `Content-Disposition: attachment`.",
          difficulty: "Intermediate",
        },
        {
          question: "Is CORS a security control that protects your API from `curl` or attacker scripts?",
          answer: "No. CORS is enforced only by web browsers to prevent unauthorized websites from reading cross-origin responses. Any attacker using `curl`, Postman, or a server script ignores CORS — real protection requires authentication, authorization, validation, and rate limiting.",
          difficulty: "Beginner",
        },
      ],
      lessonSummary: "Treat every uploaded file as hostile: limit size, verify magic bytes against an allow-list, generate UUID filenames, store outside the web root, and serve safely alongside Helmet, strict CORS, and rate limiting.",
      practicePrompts: [
        "Extend `detectMime` above to also verify WebP magic bytes (`RIFF....WEBP`) while rejecting SVG files.",
        "Write an Express error-handling snippet that converts a Multer `LIMIT_FILE_SIZE` error into a clean `413` JSON response.",
      ],
      completionChecklist: [
        "I validate real file signatures (magic bytes) and enforce strict size limits and allow-lists",
        "I replace user-supplied filenames with random UUIDs and store files outside public web roots",
        "I configure Helmet, explicit CORS allow-lists, and rate limiting on Express APIs",
      ],
    },
    quiz: {
      slug: "quiz-file-uploads-backend-security",
      title: "File Uploads & Backend Security",
      category: "Backend",
      questions: [
        {
          prompt: "Why is checking `req.file.originalname.endsWith('.png')` insufficient for upload security?",
          options: [
            "Because PNG files do not have extensions on Linux",
            "Because attackers can easily rename malicious files to `.png` and spoof the `Content-Type` header",
            "Because browsers automatically compress all PNG files to PDF",
            "Because Express strips file extensions automatically",
          ],
          correctIdx: 1,
          explanation: "Both filename extensions and client `Content-Type` headers are attacker-controlled; check actual magic bytes against an allow-list.",
          topicTag: "Upload Validation",
        },
        {
          prompt: "What is the best practice for naming uploaded files before saving them?",
          options: [
            "Use the exact `originalname` submitted by the browser",
            "Prefix the original name with the user's email address",
            "Generate a random UUID filename paired only with a server-validated allow-listed extension",
            "Save all files as `upload.tmp` inside `public/`",
          ],
          correctIdx: 2,
          explanation: "Random UUID filenames prevent path traversal (`../`), overwrites, and leaking user metadata.",
          topicTag: "Path Traversal",
        },
        {
          prompt: "Which header prevents a browser from MIME-sniffing a downloaded text file into executable HTML/JavaScript?",
          options: [
            "X-Powered-By: Express",
            "X-Content-Type-Options: nosniff",
            "Access-Control-Allow-Origin: *",
            "Cache-Control: public",
          ],
          correctIdx: 1,
          explanation: "`X-Content-Type-Options: nosniff` instructs browsers to strictly honor the declared `Content-Type`.",
          topicTag: "HTTP Headers",
        },
      ],
    },
    assignment: {
      title: "Design a Secure Upload & Download Endpoint",
      prompt: "Build an Express endpoint `POST /api/uploads` accepting PNG/JPEG/PDF files up to 2 MB with magic-byte checks, UUID filenames, private storage directory, and an authenticated `GET /api/uploads/:id` download handler.",
      deliverables: [
        "Upload handler enforcing byte-size cap, allow-list, and magic-byte verification",
        "UUID-based storage outside `public/` with metadata stored in memory or DB",
        "Authenticated download route returning `X-Content-Type-Options: nosniff` and `Content-Disposition: attachment`",
      ],
      rubric: [
        "Spoofed `fake.png` text file is rejected with `400` or `415`",
        "Oversized files return `413` cleanly without crashing the server",
        "Unauthenticated users receive `401` and non-owners receive `403`",
      ],
      estimatedMinutes: 55,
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
    moduleSlug: "spring-data-and-testing",
    moduleTitle: "Spring Data JPA & Automated Testing",
    moduleDescription: "Write efficient JPA queries, avoid N+1 traps, and test Spring Boot slices with JUnit 5 & Mockito.",
    slug: "spring-data-jpa-and-testing",
    title: "Spring Data JPA and Testing",
    summary: "Master derived queries, JPQL with `JOIN FETCH`, pagination, `@Transactional` boundaries, `@DataJpaTest`, `@WebMvcTest`, and Mockito unit tests in Spring Boot.",
    estimatedMinutes: 50,
    difficulty: "Intermediate",
    prerequisites: ["java-spring-boot-rest-apis"],
    skillTags: ["Java", "Spring Boot", "JPA", "Hibernate", "JUnit", "Testing"],
    references: [
      { label: "Spring Data JPA Reference Documentation", url: "https://docs.spring.io/spring-data/jpa/reference/", source: "Spring" },
      { label: "Spring Boot Testing Documentation", url: "https://docs.spring.io/spring-boot/reference/testing/index.html", source: "Spring" },
    ],
    officialReferences: [
      { label: "Spring Data JPA Reference Documentation", url: "https://docs.spring.io/spring-data/jpa/reference/", source: "Spring", verification: "link only" },
      { label: "Spring Boot Testing Documentation", url: "https://docs.spring.io/spring-boot/reference/testing/index.html", source: "Spring", verification: "link only" },
    ],
    content: {
      introduction: "Spring Data JPA saves massive boilerplate by generating SQL from repository method names, yet careless mappings easily trigger N+1 queries or silent lazy-loading bugs. Pairing JPA mastery with fast Spring Boot slice tests lets you refactor enterprise services confidently.",
      objectives: [
        "Write derived query methods, custom JPQL queries with `@Query`, and paginated queries using `Pageable`",
        "Eliminate N+1 query bottlenecks using `JOIN FETCH` or `@EntityGraph`",
        "Choose the right test slice: plain JUnit 5 + Mockito, `@DataJpaTest`, `@WebMvcTest`, or `@SpringBootTest`",
      ],
      whatIsConcept: "**Spring Data JPA** generates repository implementations backed by Hibernate ORM. **Test slices** boot only a narrow portion of the Spring context (just web MVC layer or just JPA layer) so tests stay fast and isolated compared to starting the entire application.",
      whyImportant: "In Java interviews and production systems, performance tuning JPA queries and writing maintainable JUnit/Mockito/slice tests separate junior coders from reliable backend engineers.",
      whereUsed: "Fintech ledgers, enterprise SaaS backends, order-management systems, and Spring Boot microservices.",
      beginnerExplanation: "Instead of starting the whole city (database + security + web server) just to test one traffic light, Spring Boot gives you focused test modes: **Mockito** tests pure logic in milliseconds, **`@WebMvcTest`** tests your Controller routes and JSON validation, **`@DataJpaTest`** tests your SQL/JPA repository queries, and **`@SpringBootTest`** tests everything wired together.",
      intermediateExplanation: "Always default `@ManyToOne` and `@OneToMany` associations to `FetchType.LAZY` when appropriate, and explicitly fetch needed relations inside the query via `LEFT JOIN FETCH` or `@EntityGraph`. Return immutable Java `record` DTOs from queries/services instead of exposing JPA entities directly in controllers. Always bind parameters (`:email`) in `@Query` — never concatenate user input into JPQL strings.",
      advancedExplanation: "Understand the Hibernate **Persistence Context** (first-level cache), dirty checking inside `@Transactional` methods, and optimistic locking with `@Version` to avoid lost updates under concurrency. Beware mixing `JOIN FETCH` on collection associations with `Pageable` pagination (Hibernate may paginate in memory with warning `HHH90003004`); split into two queries (fetch IDs paged, then fetch entities with `WHERE id IN :ids`). Use Testcontainers with real PostgreSQL in `@DataJpaTest` so SQL dialect differences never hide bugs.",
      terminology: [
        { term: "Derived Query Method", definition: "Repository interface method whose SQL is parsed from its name, e.g., `findByStatusAndOwnerId`." },
        { term: "N+1 Query Problem", definition: "Executing 1 query for N parent rows followed by N additional queries to lazily load each row's related entities." },
        { term: "@WebMvcTest", definition: "Spring Boot test slice booting only controllers, filters, and JSON serialization using `MockMvc` with mocked services." },
        { term: "@DataJpaTest", definition: "Test slice configuring only JPA repositories, Hibernate, and an embedded/test database with automatic rollback per test." },
      ],
      diagramSvgType: "layers",
      diagramTitle: "Spring Boot Test Slices",
      diagramCaption: "Match the narrowest test slice to the layer you are verifying to keep feedback fast.",
      diagramNodes: [
        { label: "Unit + Mockito", sublabel: "@Service logic (<50ms)", tone: "emerald" },
        { label: "@WebMvcTest", sublabel: "Controller + MockMvc", tone: "cyan" },
        { label: "@DataJpaTest", sublabel: "Repository + real SQL", tone: "blue" },
        { label: "@SpringBootTest", sublabel: "Full app integration", tone: "purple" },
      ],
      realWorldExamples: [
        {
          title: "Order History Endpoint Slowdown",
          scenario: "Listing 50 orders took 800 ms and fired 51 SQL queries in production logs.",
          explanation: "Adding `@EntityGraph(attributePaths = {\"items\"})` or a `JOIN FETCH` JPQL query collapsed 51 round-trips into a single join query and dropped latency under 25 ms.",
        },
        {
          title: "CI Build Taking 15 Minutes",
          scenario: "Every service test used `@SpringBootTest`, restarting the entire Spring context repeatedly.",
          explanation: "Moving business-rule tests to plain JUnit 5 + Mockito and controller tests to `@WebMvcTest` cut test runtime to under 20 seconds.",
        },
      ],
      syntaxBlock: `public interface OrderRepository extends JpaRepository<Order, Long> {
  // Derived paginated query
  Page<Order> findByCustomerIdOrderByCreatedAtDesc(Long customerId, Pageable pageable);

  // JPQL avoiding N+1 with parameterized input
  @Query("SELECT DISTINCT o FROM Order o LEFT JOIN FETCH o.items WHERE o.id = :id")
  Optional<Order> findByIdWithItems(@Param("id") Long id);
}`,
      syntaxLanguage: "java",
      codeExamples: [
        {
          title: "@WebMvcTest Controller Validation Test",
          language: "java",
          code: `@WebMvcTest(OrderController.class)
class OrderControllerTest {
  @Autowired MockMvc mockMvc;
  @MockitoBean OrderService orderService;

  @Test
  void returns400WhenPayloadInvalid() throws Exception {
    mockMvc.perform(post("/api/orders")
        .contentType(MediaType.APPLICATION_JSON)
        .content("{\"quantity\": -1}"))
      .andExpect(status().isBadRequest());
    verifyNoInteractions(orderService);
  }
}`,
          lineByLine: [
            { line: `@WebMvcTest(OrderController.class)`, explanation: "Starts only the MVC slice for `OrderController`, skipping DB startup." },
            { line: `@MockitoBean OrderService`, explanation: "Provides a Mockito mock in the Spring context (Spring Boot 3.4+ replacement for deprecated `@MockBean`)." },
            { line: `andExpect(status().isBadRequest())`, explanation: "Confirms `@Valid` bean validation rejects negative quantity with HTTP 400." },
            { line: `verifyNoInteractions(orderService)`, explanation: "Proves invalid HTTP input never reaches service/database logic." },
          ],
        },
      ],
      practicalDemo: "Temporarily enable `spring.jpa.show-sql=true` (and `format_sql=true`) in `application-test.properties` and watch how `JOIN FETCH` collapses multiple `SELECT` statements into one.",
      commonMistakes: [
        {
          mistake: "Using `@SpringBootTest` for every unit test and using H2 in-memory defaults without testing PostgreSQL queries",
          why: "Slows builds dramatically and lets PostgreSQL-specific SQL or constraints pass locally yet fail in production.",
          fix: "Use Mockito for pure logic, `@WebMvcTest` for controllers, and `@DataJpaTest` with Testcontainers PostgreSQL for real SQL verification.",
        },
        {
          mistake: "Concatenating user strings into `@Query` JPQL or returning managed `@Entity` objects from controllers",
          why: "String concatenation introduces JPQL injection; exposing entities leaks internal fields and triggers lazy-loading exceptions during JSON serialization.",
          fix: "Always bind named parameters (`:param`) and map entities to explicit DTO records.",
        },
      ],
      debuggingGuidance: [
        "Use `spring.jpa.properties.hibernate.generate_statistics=true` in test logs to count exact SQL statements per request and spot N+1 regressions automatically.",
        "If `@WebMvcTest` fails with `No qualifying bean`, inspect which collaborators (security config, filters, mappers) are imported and mock or slice them cleanly.",
      ],
      bestPractices: [
        "Keep `@Transactional(readOnly = true)` on query services for clarity and skipping unnecessary dirty checks, and `@Transactional` on multi-step writes.",
        "Prefer constructor injection, immutable DTO records, parameterized JPQL, and targeted slice tests rather than full-context `@SpringBootTest` everywhere.",
      ],
      interviewQuestions: [
        {
          question: "How do `@WebMvcTest`, `@DataJpaTest`, and `@SpringBootTest` differ?",
          answer: "`@WebMvcTest` loads only the web layer (controllers, validation, JSON serialization) with mocked services using `MockMvc`. `@DataJpaTest` loads only JPA entities, repositories, and a database with rollback after each test. `@SpringBootTest` loads the full application context for end-to-end integration tests.",
          difficulty: "Intermediate",
        },
        {
          question: "How do you prevent the N+1 problem in Spring Data JPA?",
          answer: "Use `JOIN FETCH` in JPQL or `@EntityGraph(attributePaths = ...)` to fetch required associations in a single query, project directly into DTOs for read views, and keep associations `LAZY` by default so unused data is never fetched.",
          difficulty: "Intermediate",
        },
      ],
      lessonSummary: "Write efficient Spring Data JPA repositories with `Pageable`, parameterized JPQL, and `JOIN FETCH`/`@EntityGraph`, and verify them rapidly with Mockito, `@WebMvcTest`, and `@DataJpaTest`.",
      practicePrompts: [
        "Write a derived repository method that finds all `PAID` invoices for a customer created after a given `Instant`.",
        "Design a `@DataJpaTest` test verifying that saving two users with the same unique email throws `DataIntegrityViolationException`.",
      ],
      completionChecklist: [
        "I can write derived queries, `Pageable` queries, and parameterized `JOIN FETCH` JPQL queries",
        "I can identify and fix Hibernate N+1 queries using SQL logging",
        "I can pick between Mockito unit tests, `@WebMvcTest`, `@DataJpaTest`, and `@SpringBootTest`",
      ],
    },
    quiz: {
      slug: "quiz-spring-data-jpa-testing",
      title: "Spring Data JPA & Testing",
      category: "Java",
      questions: [
        {
          prompt: "Which annotation loads only Spring MVC controllers and JSON serialization for fast `MockMvc` testing?",
          options: [
            "@DataJpaTest",
            "@WebMvcTest",
            "@SpringBootTest",
            "@Transactional",
          ],
          correctIdx: 1,
          explanation: "`@WebMvcTest` isolates the web layer so controller routing, validation, and status codes can be tested quickly with mocked services.",
          topicTag: "Spring Testing",
        },
        {
          prompt: "What is a common safe fix for the N+1 query problem when loading an Order and its line items?",
          options: [
            "Change every relationship to `FetchType.EAGER` globally",
            "Use `JOIN FETCH` in JPQL or `@EntityGraph` for the specific query",
            "Disable database indexes",
            "Call `repository.findAll()` inside a `for` loop",
          ],
          correctIdx: 1,
          explanation: "`JOIN FETCH` or `@EntityGraph` loads required associations eagerly for that specific query without causing global eager-loading bloat.",
          topicTag: "JPA Performance",
        },
        {
          prompt: "How should dynamic filter values be passed into a Spring Data `@Query` JPQL statement?",
          options: [
            "String concatenation (`+ email`)",
            "Named/positional bound parameters (`:email` with `@Param`)",
            "Global static variables",
            "Base64 encoding in the method name",
          ],
          correctIdx: 1,
          explanation: "Bound parameters prevent JPQL injection and allow query plan reuse.",
          topicTag: "JPQL Security",
        },
      ],
    },
    assignment: {
      title: "Optimize & Test a Spring Data Book Catalog",
      prompt: "Implement `Author` and `Book` JPA entities, a `BookRepository` with a `JOIN FETCH` query avoiding N+1, a `@DataJpaTest` repository test, and a `@WebMvcTest` controller validation test.",
      deliverables: [
        "`Author`/`Book` entities with explicit lazy relationship and DTO record mapping",
        "`BookRepository` with paginated search and `JOIN FETCH` query",
        "Passing JUnit 5 `@DataJpaTest` and `@WebMvcTest` test classes",
      ],
      rubric: [
        "No entity objects exposed directly from REST controller",
        "SQL logs confirm single join query when loading authors with books",
        "Validation error test verifies HTTP 400 and zero service interaction",
      ],
      estimatedMinutes: 65,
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
    moduleSlug: "django-ecosystem",
    moduleTitle: "Django ORM & REST Framework",
    moduleDescription: "Model relational schemas with Django ORM, optimize QuerySets, and build clean APIs with DRF.",
    slug: "django-orm-deep-dive",
    title: "Django ORM",
    summary: "Master Django Models, migrations, lazy QuerySets, `Q` and `F` expressions, `select_related` vs `prefetch_related`, and database aggregations.",
    estimatedMinutes: 45,
    difficulty: "Intermediate",
    prerequisites: ["python-fastapi-django-apis"],
    skillTags: ["Python", "Django", "ORM", "PostgreSQL", "QuerySet"],
    references: [
      { label: "Django Models Documentation", url: "https://docs.djangoproject.com/en/stable/topics/db/models/", source: "Django" },
      { label: "Django QuerySet API Reference", url: "https://docs.djangoproject.com/en/stable/ref/models/querysets/", source: "Django" },
    ],
    officialReferences: [
      { label: "Django Models Documentation", url: "https://docs.djangoproject.com/en/stable/topics/db/models/", source: "Django", verification: "link only" },
      { label: "Django QuerySet API Reference", url: "https://docs.djangoproject.com/en/stable/ref/models/querysets/", source: "Django", verification: "link only" },
    ],
    content: {
      introduction: "Django's Object-Relational Mapper (ORM) lets you define relational tables, foreign keys, constraints, and migrations directly in Python. Knowing how QuerySets evaluate lazily — and when to reach for `select_related`, `prefetch_related`, `F()`, and `annotate()` — keeps Django apps fast as tables grow.",
      objectives: [
        "Define Django Models with `ForeignKey`, `ManyToManyField`, indexes, and clean schema migrations",
        "Compose lazy, chainable QuerySets using `filter()`, `exclude()`, `Q()` objects, and `F()` expressions",
        "Eliminate N+1 queries using `select_related()` (SQL JOIN) vs `prefetch_related()` (separate batch query)",
      ],
      whatIsConcept: "A **Django QuerySet** represents a database query object that stays **lazy** until evaluated (iterating, slicing to a list, calling `len()`, `bool()`, or serializing). This lets you chain multiple `.filter()` and `.order_by()` clauses that compile into a single parameterized SQL query.",
      whyImportant: "Careless attribute traversal inside templates or loops quietly fires hundreds of SQL queries; idiomatic Django ORM code solves both correctness and performance in a few readable lines.",
      whereUsed: "Content platforms, SaaS monoliths, internal admin tools, fintech APIs, and data-backed Django web apps.",
      beginnerExplanation: "Think of a QuerySet like writing items on a shopping list — Django doesn't drive to the database store until you actually need the items (like looping over them). `select_related` grabs linked single items in the same trip (`JOIN`, great for ForeignKey), while `prefetch_related` grabs lists of related items in one extra batch trip (`WHERE id IN (...)`, great for reverse ForeignKey and ManyToMany).",
      intermediateExplanation: "Use `F('stock') - 1` inside `.update()` so arithmetic happens atomically in PostgreSQL instead of racing in Python memory. Use `Q()` for `OR` / negated filters (`Q(status='open') | Q(priority='high')`). Add `db_index=True` or `Meta.indexes` on frequently filtered/sorted columns, and always run `python manage.py makemigrations` + `migrate` cleanly under version control.",
      advancedExplanation: "Inspect exact generated SQL with `str(qs.query)` or `django.db.connection.queries` (in DEBUG/tests). Use `annotate()` with `Count`, `Sum`, and conditional `filter=Q(...)` to push aggregations into SQL rather than Python loops. Combine `Prefetch(lookup, queryset=...)` to filter/select inside prefetched relations, and wrap multi-table updates in `transaction.atomic()` with `select_for_update()` when locking rows against concurrent race conditions.",
      terminology: [
        { term: "Lazy Evaluation", definition: "QuerySets do not hit the database when constructed or chained; SQL runs only when data is consumed." },
        { term: "select_related()", definition: "Follows single-valued relations (`ForeignKey`, `OneToOneField`) using a SQL `JOIN` in one query." },
        { term: "prefetch_related()", definition: "Fetches multi-valued relations (`ManyToManyField`, reverse FK) via a separate `IN` query and joins them in Python." },
        { term: "F() Expression", definition: "References a database column directly inside SQL so updates execute atomically without loading values into Python." },
      ],
      diagramSvgType: "flow",
      diagramTitle: "Lazy QuerySet Execution",
      diagramCaption: "Chain filters cheaply in Python; Django emits one parameterized SQL query only when evaluated.",
      diagramNodes: [
        { label: "Model.objects", sublabel: "Manager entry", tone: "slate" },
        { label: ".filter() / .Q()", sublabel: "Still lazy (no SQL)", tone: "cyan" },
        { label: "select/prefetch", sublabel: "Prevent N+1 queries", tone: "purple" },
        { label: "Evaluate", sublabel: "Single parameterized SQL", tone: "emerald" },
      ],
      realWorldExamples: [
        {
          title: "Atomic Inventory Decrement",
          scenario: "Two shoppers buy the last laptop at the exact same millisecond.",
          explanation: "Reading `product.stock`, subtracting 1 in Python, and calling `.save()` loses one decrement. Using `Product.objects.filter(id=pk, stock__gte=1).update(stock=F('stock') - 1)` performs an atomic conditional update inside PostgreSQL.",
        },
        {
          title: "Course Catalog Page Optimization",
          scenario: "Rendering 30 courses with each course's instructor and tags executed 61 queries.",
          explanation: "Changing to `Course.objects.select_related('instructor').prefetch_related('tags')` reduced 61 SQL queries down to 2 queries.",
        },
      ],
      syntaxBlock: `from django.db.models import Count, F, Q

# Single-query optimization with ForeignKey JOIN + reverse relation batch
orders = (
    Order.objects.select_related("customer")
    .prefetch_related("items__product")
    .filter(Q(status="PAID") | Q(status="SHIPPED"))
    .annotate(item_count=Count("items"))
    .order_by("-created_at")
)

# Atomic race-free decrement in SQL
updated = Product.objects.filter(id=product_id, stock__gte=1).update(stock=F("stock") - 1)`,
      syntaxLanguage: "python",
      codeExamples: [
        {
          title: "Defining a Relational Model With Constraints",
          language: "python",
          code: `from django.db import models

class Task(models.Model):
    title = models.CharField(max_length=140)
    owner = models.ForeignKey("auth.User", on_delete=models.CASCADE, related_name="tasks")
    done = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        indexes = [models.Index(fields=["owner", "done"])]`,
          lineByLine: [
            { line: `ForeignKey(..., related_name="tasks")`, explanation: "Creates an indexed FK column and clean reverse accessor `user.tasks.all()`." },
            { line: `on_delete=models.CASCADE`, explanation: "Automatically deletes dependent tasks if the owning user is removed." },
            { line: `models.Index(fields=["owner", "done"])`, explanation: "Composite index speeding up common 'my open tasks' queries." },
          ],
        },
      ],
      practicalDemo: "Open `python manage.py shell` and print `str(Task.objects.select_related('owner').filter(done=False).query)` to inspect the exact SQL Django builds.",
      commonMistakes: [
        {
          mistake: "Accessing `order.customer.email` or `course.tags.all()` inside a loop without `select_related` / `prefetch_related`",
          why: "Triggers an extra SQL query on every iteration (classic N+1 slowdown).",
          fix: "Preload single-valued relations with `select_related` and multi-valued relations with `prefetch_related`.",
        },
        {
          mistake: "Using `raw()` with Python f-strings or updating counters via read-modify-write in Python",
          why: "f-string SQL causes SQL Injection; read-modify-write causes lost-update race conditions.",
          fix: "Use QuerySet filters (or parameterized `params=[]` with `raw()`) and `F()` expressions inside atomic updates.",
        },
      ],
      debuggingGuidance: [
        "Assert query counts in Django tests using `with self.assertNumQueries(2):` to catch N+1 regressions automatically in CI.",
        "Use `django-debug-toolbar` in local dev to view every SQL query, duplicate query, and execution time per page load.",
      ],
      bestPractices: [
        "Push filtering, counting, and arithmetic down into SQL using `Q()`, `F()`, and `annotate()` rather than fetching entire tables into Python lists.",
        "Review generated migration files carefully (`sqlmigrate`) before applying destructive changes in production databases.",
      ],
      interviewQuestions: [
        {
          question: "What is the difference between `select_related` and `prefetch_related` in Django?",
          answer: "`select_related` uses a SQL `JOIN` to fetch single-valued relationships (`ForeignKey`, `OneToOneField`) in one query. `prefetch_related` performs a separate query for multi-valued relationships (`ManyToManyField`, reverse `ForeignKey`) and joins the objects in Python memory.",
          difficulty: "Intermediate",
        },
        {
          question: "Why should you use `F()` expressions when incrementing a counter column?",
          answer: "`F()` compiles the arithmetic directly into SQL (`SET views = views + 1`), making the update atomic in the database and avoiding race conditions where two concurrent Python workers overwrite each other's read value.",
          difficulty: "Intermediate",
        },
      ],
      lessonSummary: "Django ORM combines expressive Python models and lazy QuerySets with safe parameterized SQL. Pair `select_related`/`prefetch_related`, `Q()`/`F()`, and `assertNumQueries` to stay fast and bug-free.",
      practicePrompts: [
        "Rewrite a Python loop counting published posts per author into a single Django `annotate(Count(...))` query.",
        "Write a QuerySet using `Q()` to find tasks that are either overdue or marked high priority and not done.",
      ],
      completionChecklist: [
        "I understand lazy QuerySet evaluation and can inspect generated SQL",
        "I know when to apply `select_related()` vs `prefetch_related()`",
        "I use `Q()`, `F()`, and `annotate()` for safe, atomic SQL operations",
      ],
    },
    quiz: {
      slug: "quiz-django-orm",
      title: "Django ORM Deep Dive",
      category: "Python",
      questions: [
        {
          prompt: "Which method uses a SQL `JOIN` to fetch a single-valued `ForeignKey` in the same query?",
          options: [
            "prefetch_related()",
            "select_related()",
            "bulk_create()",
            "only()",
          ],
          correctIdx: 1,
          explanation: "`select_related()` performs a SQL `JOIN` for `ForeignKey` and `OneToOneField` relations.",
          topicTag: "Query Optimization",
        },
        {
          prompt: "When does Django actually execute the SQL for `qs = Task.objects.filter(done=False)`?",
          options: [
            "Immediately on the line where `.filter()` is called",
            "Only when the QuerySet is evaluated (iterated, sliced to list, counted, etc.)",
            "At Python import time",
            "Only when `makemigrations` runs",
          ],
          correctIdx: 1,
          explanation: "Django QuerySets are lazy until evaluated.",
          topicTag: "Lazy QuerySets",
        },
        {
          prompt: "Why is `F('stock') - 1` preferred over `p.stock -= 1; p.save()` under concurrent requests?",
          options: [
            "It bypasses database transactions",
            "It executes the subtraction atomically inside the database, preventing lost updates",
            "It caches the result in `localStorage`",
            "It avoids writing migrations",
          ],
          correctIdx: 1,
          explanation: "`F()` expressions push the arithmetic into SQL, preventing read-modify-write race conditions.",
          topicTag: "Concurrency",
        },
      ],
    },
    assignment: {
      title: "Optimize a Django Blog QuerySet",
      prompt: "Model `Author`, `Post`, and `Tag` in Django, seed sample rows, and write a function returning each published post with author name and tags plus an author summary with post counts in at most 3 SQL queries.",
      deliverables: [
        "`models.py` with `ForeignKey`, `ManyToManyField`, and composite index",
        "Optimized QuerySet functions using `select_related`, `prefetch_related`, and `annotate`",
        "Unit test asserting query count with `assertNumQueries`",
      ],
      rubric: [
        "Zero N+1 queries when reading author and tags",
        "Counts computed in SQL via `annotate`, not Python loops",
        "Clean migrations committed without destructive warnings",
      ],
      estimatedMinutes: 50,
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
    moduleSlug: "django-ecosystem",
    moduleTitle: "Django ORM & REST Framework",
    moduleDescription: "Model relational schemas with Django ORM, optimize QuerySets, and build clean APIs with DRF.",
    slug: "django-rest-framework-apis",
    title: "Django REST Framework",
    summary: "Build secure, validated REST APIs in Django using `ModelSerializer`, ViewSets, Routers, authentication classes, object-level permissions, and pagination.",
    estimatedMinutes: 50,
    difficulty: "Intermediate",
    prerequisites: ["django-orm-deep-dive"],
    skillTags: ["Python", "Django", "DRF", "REST API", "Permissions"],
    references: [
      { label: "Django REST Framework Official Guide", url: "https://www.django-rest-framework.org/", source: "DRF" },
      { label: "DRF Serializers & Permissions Docs", url: "https://www.django-rest-framework.org/api-guide/permissions/", source: "DRF" },
    ],
    officialReferences: [
      { label: "Django REST Framework Official Guide", url: "https://www.django-rest-framework.org/", source: "DRF", verification: "link only" },
      { label: "DRF Serializers & Permissions Docs", url: "https://www.django-rest-framework.org/api-guide/permissions/", source: "DRF", verification: "link only" },
    ],
    content: {
      introduction: "Django REST Framework (DRF) turns Django models into production-grade REST APIs with consistent serialization, input validation, authentication, permissions, throttling, and pagination — all without hand-writing repetitive JSON parsing boilerplate.",
      objectives: [
        "Validate input and shape output explicitly with `Serializer` and `ModelSerializer` (`read_only_fields`)",
        "Wire CRUD routes cleanly using `ModelViewSet`, routers, or explicit `APIView` / generic views",
        "Enforce authentication, object-level `BasePermission` checks, and pagination by default",
      ],
      whatIsConcept: "DRF sits on top of Django views: **Serializers** convert complex ORM objects to JSON (and validate incoming JSON back into Python data), **Views/ViewSets** orchestrate HTTP methods, and **Permissions** decide whether the authenticated user may access an endpoint or object.",
      whyImportant: "DRF is one of the most widely used Python web API toolkits in startups and enterprise teams alike, especially when a project already benefits from Django's ORM and admin.",
      whereUsed: "SaaS backends, e-commerce APIs, fintech portals, and headless CMS backends built on Django.",
      beginnerExplanation: "Think of a **Serializer** as a strict airport customs officer for JSON. On the way in, it checks every field exists and matches the right type (`400 Bad Request` if not). On the way out, it only packs the exact safe fields you explicitly allow — never accidentally packing `password` hashes.",
      intermediateExplanation: "Never use `fields = '__all__'` on sensitive models like `User`. List allowed fields explicitly and mark server-controlled fields (`id`, `owner`, `created_at`) in `read_only_fields`. Set `owner=self.request.user` inside `perform_create()` rather than accepting `owner` from the client payload. Configure `DEFAULT_PERMISSION_CLASSES` globally to `IsAuthenticated` so new endpoints are secure by default rather than accidentally public.",
      advancedExplanation: "Override `get_queryset()` inside ViewSets to both scope rows to the current user (defense in depth) and attach `select_related` / `prefetch_related` so DRF serialization never triggers N+1 queries. Remember that `has_object_permission()` only runs on detail views (and must be called manually in custom `APIView`s via `self.check_object_permissions(request, obj)`), NOT on list endpoints — scoping `get_queryset()` protects list endpoints. Add DRF `throttling` and OpenAPI schema generation via `drf-spectacular`.",
      terminology: [
        { term: "ModelSerializer", definition: "DRF serializer that maps fields and validation rules directly from a Django model while allowing explicit overrides." },
        { term: "ModelViewSet", definition: "Class combining list, retrieve, create, update, and destroy actions automatically wired by a DRF `Router`." },
        { term: "has_object_permission", definition: "DRF permission hook verifying whether a user may act on a specific model instance (e.g., `obj.owner == request.user`)." },
        { term: "Pagination", definition: "Splitting large API list responses into bounded pages (`page_size`, cursor, or limit/offset) to protect memory and latency." },
      ],
      diagramSvgType: "flow",
      diagramTitle: "DRF Request Lifecycle",
      diagramCaption: "Authentication, permissions, throttling, and serializer validation run before your DB writes.",
      diagramNodes: [
        { label: "HTTP Request", sublabel: "JSON + Auth header", tone: "slate" },
        { label: "Auth & Perms", sublabel: "401 / 403 gate", tone: "purple" },
        { label: "Serializer", sublabel: "Validate input (400)", tone: "cyan" },
        { label: "ViewSet + ORM", sublabel: "Scoped QuerySet + Page", tone: "emerald" },
      ],
      realWorldExamples: [
        {
          title: "Preventing Mass-Assignment on User Profile",
          scenario: "A user sends `PATCH /api/me` with `{\"is_staff\": true, \"bio\": \"hi\"}`.",
          explanation: "An explicit `ModelSerializer` listing only `[\"id\", \"username\", \"bio\"]` with `read_only_fields = [\"id\"]` completely ignores `is_staff`, blocking privilege escalation.",
        },
        {
          title: "Scoped Multi-User Task API",
          scenario: "One endpoint serves `/api/tasks/` to thousands of users without leaking anyone else's tasks.",
          explanation: "Combining `IsAuthenticated`, `get_queryset()` returning `Task.objects.filter(owner=self.request.user)`, and `perform_create()` forcing `owner=self.request.user` isolates data safely.",
        },
      ],
      syntaxBlock: `from rest_framework import serializers, viewsets, permissions

class IsOwner(permissions.BasePermission):
    def has_object_permission(self, request, view, obj):
        return obj.owner_id == request.user.id

class TaskSerializer(serializers.ModelSerializer):
    class Meta:
        model = Task
        fields = ["id", "title", "done", "created_at"]
        read_only_fields = ["id", "created_at"]`,
      syntaxLanguage: "python",
      codeExamples: [
        {
          title: "Safe ModelViewSet With Scoped QuerySet",
          language: "python",
          code: `class TaskViewSet(viewsets.ModelViewSet):
    serializer_class = TaskSerializer
    permission_classes = [permissions.IsAuthenticated, IsOwner]

    def get_queryset(self):
        return Task.objects.select_related("owner").filter(owner=self.request.user)

    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)`,
          lineByLine: [
            { line: `permission_classes = [IsAuthenticated, IsOwner]`, explanation: "Requires login (401) and enforces instance ownership (403) on detail routes." },
            { line: `def get_queryset(self):`, explanation: "Scopes list and lookup queries strictly to the caller's own tasks and avoids N+1." },
            { line: `serializer.save(owner=self.request.user)`, explanation: "Derives `owner` server-side instead of trusting a client-sent `owner` ID." },
          ],
        },
      ],
      practicalDemo: "Test your DRF API using `APIClient` inside Django tests (`self.client.force_authenticate(user=user)`) and verify User B receives `404` or `403` when requesting User A's task.",
      commonMistakes: [
        {
          mistake: "Using `fields = '__all__'` on serializers and leaving `AllowAny` as the global default permission",
          why: "Exposes sensitive columns (mass-assignment/data leak) and risks shipping unauthenticated endpoints accidentally.",
          fix: "List fields explicitly, declare `read_only_fields`, and set `DEFAULT_PERMISSION_CLASSES` to `IsAuthenticated` globally.",
        },
        {
          mistake: "Relying only on `has_object_permission` while returning `Task.objects.all()` from `get_queryset()`",
          why: "DRF does not run `has_object_permission` on `GET /api/tasks/` list requests, exposing every user's rows.",
          fix: "Filter `get_queryset()` by `request.user` (or tenant) in addition to object-level permission checks.",
        },
      ],
      debuggingGuidance: [
        "When DRF returns `400 Bad Request` on a `POST`, inspect `response.json()` — DRF reports field-level validation errors explicitly.",
        "When a browsable API view feels slow, enable query logging to check whether a nested serializer is firing N+1 queries inside `get_queryset()`.",
      ],
      bestPractices: [
        "Default to `IsAuthenticated`, configure global pagination (`PageNumberPagination` or `CursorPagination`), and scope every `get_queryset()`.",
        "Keep serializers strict with explicit `fields`, `read_only_fields`, and custom `validate_<field>` rules, and write `APITestCase` tests for unauthorized access.",
      ],
      interviewQuestions: [
        {
          question: "Why doesn't `has_object_permission` alone protect a DRF list endpoint?",
          answer: "DRF only calls `has_object_permission()` when retrieving a single object via `get_object()` (retrieve, update, destroy). On list endpoints, it does not iterate through every row — so you must filter `get_queryset()` to restrict which records are returned.",
          difficulty: "Intermediate",
        },
        {
          question: "Why is `fields = '__all__'` discouraged in DRF `ModelSerializer`?",
          answer: "Any new model field added later (such as `role`, `is_verified`, or internal notes) becomes silently exposed in GET responses and potentially writable in POST/PATCH payloads (mass assignment). Explicit field lists and `read_only_fields` preserve a safe API contract.",
          difficulty: "Beginner",
        },
      ],
      lessonSummary: "DRF accelerates clean Django APIs via explicit `ModelSerializer` contracts, `ModelViewSet` routing, global `IsAuthenticated` defaults, scoped `get_queryset()` calls, object-level permissions, and pagination.",
      practicePrompts: [
        "Add a custom `validate_title` method on `TaskSerializer` rejecting titles shorter than 3 non-whitespace characters.",
        "Write an `APITestCase` asserting that an unauthenticated request gets `401` and another user cannot read User A's task.",
      ],
      completionChecklist: [
        "I define explicit `fields` and `read_only_fields` on DRF serializers",
        "I set `owner` inside `perform_create()` and scope `get_queryset()` to the authenticated user",
        "I configure default authentication, permissions, and pagination in DRF settings",
      ],
    },
    quiz: {
      slug: "quiz-django-rest-framework",
      title: "Django REST Framework APIs",
      category: "Python",
      questions: [
        {
          prompt: "Where should you assign the authenticated user as `owner` when creating a new record in a DRF `ModelViewSet`?",
          options: [
            "Read `owner_id` directly from `request.data`",
            "Pass `owner=self.request.user` inside `perform_create(self, serializer)`",
            "Store it in a global Python variable",
            "Let the frontend send `is_owner: true`",
          ],
          correctIdx: 1,
          explanation: "Setting `owner=self.request.user` server-side in `perform_create` prevents callers from spoofing another user's ID.",
          topicTag: "Security",
        },
        {
          prompt: "Which method must be scoped to prevent leaking other users' records on a DRF `list` (`GET /api/tasks/`) endpoint?",
          options: [
            "has_object_permission()",
            "get_queryset()",
            "__str__()",
            "to_internal_value()",
          ],
          correctIdx: 1,
          explanation: "DRF does not invoke `has_object_permission()` for list endpoints; filtering `get_queryset()` restricts returned rows.",
          topicTag: "Permissions",
        },
        {
          prompt: "Why should you avoid `fields = '__all__'` on production `ModelSerializer` classes?",
          options: [
            "It slows down Python imports",
            "It breaks JSON formatting for booleans",
            "It can accidentally expose or allow mass-assignment of sensitive internal fields",
            "It disables pagination automatically",
          ],
          correctIdx: 2,
          explanation: "Explicit `fields` and `read_only_fields` prevent leaking or mutating unintended model columns.",
          topicTag: "Serializers",
        },
      ],
    },
    assignment: {
      title: "Build an Owner-Scoped DRF Notes API",
      prompt: "Create a DRF `NoteSerializer` and `NoteViewSet` with `IsAuthenticated`, `IsOwner`, pagination, explicit field allow-lists, and `APITestCase` tests covering create, list isolation, and forbidden cross-user updates.",
      deliverables: [
        "`serializers.py` with explicit `fields`, `read_only_fields`, and field validation",
        "`views.py` with scoped `get_queryset()` and `perform_create()`",
        "`tests.py` verifying 401 unauthenticated, 200 own list isolation, and 403/404 cross-user access",
      ],
      rubric: [
        "No `fields = '__all__'` used anywhere",
        "List endpoint never returns another user's notes",
        "Tests run cleanly with `python manage.py test`",
      ],
      estimatedMinutes: 55,
    },
  },

  // =========================================================================
  // STAGE 09 — DATABASE MANAGEMENT (5 lessons)
  // =========================================================================
  {
    stageSlug: "stage-09-database-management",
    courseSlug: "sql-postgresql-mongodb",
    courseTitle: "SQL, PostgreSQL & Database Design",
    courseSubtitle: "Relational modeling, CRUD, JOINs, indexes, ACID transactions, normalization & MongoDB.",
    courseDescription: "Master data integrity and fast queries — the backbone of every real-world software product.",
    courseLevel: "Intermediate",
    courseIcon: "Database",
    moduleSlug: "sql-queries-and-modeling",
    moduleTitle: "SQL Querying & Relational Design",
    moduleDescription: "Write expressive JOINs, aggregations, subqueries, and well-normalized schemas.",
    slug: "sql-joins-group-by-subqueries",
    title: "SQL JOINs, GROUP BY and Subqueries",
    summary: "Combine normalized tables with INNER/LEFT/RIGHT/FULL JOINs, summarize metrics with GROUP BY and HAVING, and decompose complex questions with subqueries and CTEs.",
    estimatedMinutes: 50,
    difficulty: "Intermediate",
    prerequisites: ["sql-fundamentals-and-postgresql"],
    skillTags: ["SQL", "PostgreSQL", "JOIN", "GROUP BY", "CTE", "Subqueries"],
    references: [
      { label: "PostgreSQL Table Expressions & JOINs", url: "https://www.postgresql.org/docs/current/queries-table-expressions.html", source: "PostgreSQL" },
      { label: "PostgreSQL WITH Queries (CTEs)", url: "https://www.postgresql.org/docs/current/queries-with.html", source: "PostgreSQL" },
    ],
    officialReferences: [
      { label: "PostgreSQL Table Expressions & JOINs", url: "https://www.postgresql.org/docs/current/queries-table-expressions.html", source: "PostgreSQL", verification: "link only" },
      { label: "PostgreSQL WITH Queries (CTEs)", url: "https://www.postgresql.org/docs/current/queries-with.html", source: "PostgreSQL", verification: "link only" },
    ],
    content: {
      introduction: "In a normalized relational database, information lives across multiple clean tables (`users`, `orders`, `order_items`). Real product questions — like 'top 5 customers who spent over ₹5,000 this month, including zero-order signups' — require mastering `JOIN`, `GROUP BY`, `HAVING`, subqueries, and CTEs.",
      objectives: [
        "Distinguish `INNER JOIN`, `LEFT JOIN`, `RIGHT JOIN`, and `FULL OUTER JOIN` and avoid accidental fan-out duplicates",
        "Summarize data with `GROUP BY` and filter aggregated buckets properly using `HAVING` instead of `WHERE`",
        "Refactor nested subqueries into readable Common Table Expressions (`WITH` CTEs) and use `EXISTS` cleanly",
      ],
      whatIsConcept: "A **JOIN** pairs rows across tables using a matching condition (`ON`). **`GROUP BY`** collapses rows sharing key values into summary groups for aggregate functions (`COUNT`, `SUM`, `AVG`). **Subqueries / CTEs** let you feed the result of one query step into another.",
      whyImportant: "JOINs and aggregations appear in virtually every backend feature, analytics query, and technical interview.",
      whereUsed: "Reporting dashboards, customer order histories, cohort analytics, billing reconciliations, and search filters.",
      beginnerExplanation: "Think of **`INNER JOIN`** as keeping only matching pairs between two guest lists. **`LEFT JOIN`** keeps *everyone* on the left list (say, all users), filling blank `NULL` values if they have no match on the right list (zero orders). **`WHERE`** filters individual rows *before* grouping; **`HAVING`** filters the grouped totals *after* grouping.",
      intermediateExplanation: "Watch out for a classic `LEFT JOIN` trap: putting a condition on the right table inside `WHERE` (e.g., `WHERE o.status = 'PAID'`) silently discards `NULL` rows and turns your `LEFT JOIN` into an `INNER JOIN`! Move that filter into the `ON` clause (`ON o.user_id = u.id AND o.status = 'PAID'`). Use `COUNT(o.id)` rather than `COUNT(*)` when counting matching child rows on a `LEFT JOIN` because `COUNT(*)` counts the unmatched `NULL` row as 1.",
      advancedExplanation: "Prefer `EXISTS (SELECT 1 FROM ...)` over `NOT IN (SELECT ...)` whenever NULLs may exist — a single `NULL` in a `NOT IN` subquery causes the entire predicate to evaluate to `UNKNOWN` and return zero rows! Use `WITH` CTEs for clarity (in PostgreSQL 12+, non-recursive CTEs referenced once are automatically inlined by the planner unless marked `MATERIALIZED`). Watch for 1-to-many join fan-out before summing amounts (aggregate child rows before joining back).",
      terminology: [
        { term: "LEFT JOIN", definition: "Returns every row from the left table plus matching rows from the right table, or `NULL`s when no match exists." },
        { term: "WHERE vs HAVING", definition: "`WHERE` filters raw rows before `GROUP BY`; `HAVING` filters grouped aggregate results after `GROUP BY`." },
        { term: "CTE (WITH Clause)", definition: "Named temporary query block improving readability of multi-step SQL queries." },
        { term: "EXISTS", definition: "Boolean subquery operator stopping at the first matching row, immune to `NOT IN` NULL pitfalls." },
      ],
      diagramSvgType: "flow",
      diagramTitle: "SQL Logical Execution Order",
      diagramCaption: "Understanding logical evaluation order explains why aliases and aggregates behave differently in WHERE vs HAVING.",
      diagramNodes: [
        { label: "FROM / JOIN", sublabel: "Combine tables", tone: "slate" },
        { label: "WHERE", sublabel: "Filter raw rows", tone: "cyan" },
        { label: "GROUP BY / HAVING", sublabel: "Aggregate & filter groups", tone: "purple" },
        { label: "SELECT / ORDER", sublabel: "Project, sort & LIMIT", tone: "emerald" },
      ],
      realWorldExamples: [
        {
          title: "Finding Inactive Customers",
          scenario: "Marketing wants every registered user who has never placed a paid order.",
          explanation: "Using `LEFT JOIN orders o ON o.user_id = u.id AND o.status = 'PAID'` followed by `WHERE o.id IS NULL` (or `WHERE NOT EXISTS (...)`) reliably captures zero-order users.",
        },
        {
          title: "Monthly Revenue Per Category",
          scenario: "Product managers want only categories generating more than ₹1,00,000 in completed orders.",
          explanation: "Filter `status = 'PAID'` in `WHERE` first, group by `category`, then apply `HAVING SUM(total_cents) > 10000000`.",
        },
      ],
      syntaxBlock: `WITH paid_totals AS (
  SELECT u.id, u.email, COUNT(o.id) AS order_count, COALESCE(SUM(o.total_cents), 0) AS spend_cents
  FROM users u
  LEFT JOIN orders o ON o.user_id = u.id AND o.status = 'PAID'
  GROUP BY u.id, u.email
)
SELECT id, email, order_count, spend_cents
FROM paid_totals
HAVING order_count >= 0
ORDER BY spend_cents DESC
LIMIT 10;`,
      syntaxLanguage: "sql",
      codeExamples: [
        {
          title: "Safe NOT EXISTS Pattern (Avoids NOT IN NULL Trap)",
          language: "sql",
          code: `SELECT u.id, u.email
FROM users u
WHERE NOT EXISTS (
  SELECT 1
  FROM orders o
  WHERE o.user_id = u.id
    AND o.status = 'PAID'
);`,
          lineByLine: [
            { line: `WHERE NOT EXISTS (...)`, explanation: "Returns users with zero matching paid orders even if `orders.user_id` contains `NULL`s." },
            { line: `SELECT 1`, explanation: "Existence check only cares whether at least one row matches, not its column values." },
            { line: `o.user_id = u.id`, explanation: "Correlates the subquery row to the outer user row cleanly." },
          ],
        },
      ],
      practicalDemo: "Run both `COUNT(*)` and `COUNT(o.id)` on a `LEFT JOIN` with a user who has zero orders in PostgreSQL and observe why `COUNT(*)` returns `1` while `COUNT(o.id)` returns `0`.",
      commonMistakes: [
        {
          mistake: "Filtering a `LEFT JOIN` right-hand table inside the `WHERE` clause",
          why: "Unmatched rows have `NULL` in right-hand columns, so `WHERE o.status = 'PAID'` drops them and silently converts the join into an `INNER JOIN`.",
          fix: "Place right-table match filters inside the `ON` clause (or use a filtered CTE before joining).",
        },
        {
          mistake: "Using `NOT IN (SELECT user_id FROM ...)` when the subquery can yield `NULL`",
          why: "In SQL three-valued logic, `x NOT IN (1, NULL)` evaluates to `UNKNOWN`, returning zero rows unexpectedly.",
          fix: "Use `NOT EXISTS (...)` or explicitly filter `WHERE user_id IS NOT NULL`.",
        },
      ],
      debuggingGuidance: [
        "When `SUM()` totals look doubled or tripled, check whether you joined two independent 1-to-many child tables together before aggregating (fan-out multiplication).",
        "When PostgreSQL complains `column must appear in the GROUP BY clause`, inspect every non-aggregated expression in `SELECT` and `HAVING`.",
      ],
      bestPractices: [
        "Use explicit `INNER JOIN` / `LEFT JOIN` syntax (never legacy comma joins in `FROM`) and qualify every column with a table alias.",
        "Prefer `COALESCE(SUM(...), 0)` for display totals, `COUNT(child.id)` on outer joins, and `NOT EXISTS` over `NOT IN`.",
      ],
      interviewQuestions: [
        {
          question: "What is the difference between `WHERE` and `HAVING` in SQL?",
          answer: "`WHERE` filters individual rows before `GROUP BY` runs, so it cannot reference aggregate functions like `SUM()` or `COUNT()`. `HAVING` filters groups *after* `GROUP BY` and aggregation have been computed.",
          difficulty: "Beginner",
        },
        {
          question: "Why can `NOT IN` with a subquery return zero rows unexpectedly?",
          answer: "If the subquery returns even a single `NULL` value, SQL's three-valued logic evaluates `val <> NULL` as `UNKNOWN`, causing `NOT IN` to filter out every row. `NOT EXISTS` avoids this problem safely.",
          difficulty: "Intermediate",
        },
      ],
      lessonSummary: "Master `INNER` vs `LEFT JOIN` placement, `GROUP BY` + `HAVING`, `COUNT(child.id)`, readable CTEs, and `NOT EXISTS` to answer complex relational questions accurately without fan-out or NULL bugs.",
      practicePrompts: [
        "Write a SQL query listing every department and its average salary, keeping only departments with more than 5 employees.",
        "Rewrite a `LEFT JOIN` query with a `WHERE o.created_at >= '2026-01-01'` bug so departments/users with zero recent orders still appear.",
      ],
      completionChecklist: [
        "I know when to filter inside `ON` vs `WHERE` vs `HAVING`",
        "I use `COUNT(child.id)` and `COALESCE` accurately on `LEFT JOIN` results",
        "I prefer `WITH` CTEs and `NOT EXISTS` for clear, NULL-safe subqueries",
      ],
    },
    quiz: {
      slug: "quiz-sql-joins-group-by-subqueries",
      title: "SQL JOINs, GROUP BY & Subqueries",
      category: "Databases",
      questions: [
        {
          prompt: "Which clause filters aggregated groups *after* `GROUP BY` has run?",
          options: [
            "WHERE",
            "HAVING",
            "ON",
            "DISTINCT",
          ],
          correctIdx: 1,
          explanation: "`WHERE` filters rows before grouping; `HAVING` filters aggregated group rows after `GROUP BY`.",
          topicTag: "GROUP BY",
        },
        {
          prompt: "A user with zero orders appears in a `users u LEFT JOIN orders o ON o.user_id = u.id` result. What do `COUNT(*)` and `COUNT(o.id)` return for that user?",
          options: [
            "Both return 0",
            "COUNT(*) returns 1, COUNT(o.id) returns 0",
            "COUNT(*) returns 0, COUNT(o.id) returns 1",
            "Both return NULL",
          ],
          correctIdx: 1,
          explanation: "`COUNT(*)` counts the joined row itself (1), while `COUNT(o.id)` ignores `NULL` values (0).",
          topicTag: "JOINs",
        },
        {
          prompt: "Why is `NOT EXISTS` generally safer than `NOT IN (SELECT ...)`?",
          options: [
            "NOT EXISTS automatically creates indexes",
            "NOT IN returns zero rows if the subquery contains any `NULL` value",
            "NOT IN is deprecated in PostgreSQL",
            "NOT EXISTS sorts output descending automatically",
          ],
          correctIdx: 1,
          explanation: "SQL three-valued logic causes `x NOT IN (1, NULL)` to evaluate to `UNKNOWN`, suppressing all rows.",
          topicTag: "Subqueries",
        },
      ],
    },
    assignment: {
      title: "Write an E-Commerce Reporting Query Pack",
      prompt: "Given `customers`, `orders`, and `order_items` tables, write 3 PostgreSQL queries: (1) all customers with paid order count including zeros, (2) categories exceeding ₹50,000 revenue, and (3) customers with no orders in the last 90 days using `NOT EXISTS`.",
      deliverables: [
        "3 clean SQL queries using explicit aliases, `LEFT JOIN`, `HAVING`, and `NOT EXISTS`",
        "Sample DDL + INSERT statements to reproduce output locally",
        "Short note explaining how you prevented join fan-out",
      ],
      rubric: [
        "Zero-order customers appear accurately with count 0",
        "Revenue filters avoid dropping unmatched rows unintentionally",
        "NULL-safe `NOT EXISTS` used cleanly",
      ],
      estimatedMinutes: 50,
    },
  },
  {
    stageSlug: "stage-09-database-management",
    courseSlug: "sql-postgresql-mongodb",
    courseTitle: "SQL, PostgreSQL & Database Design",
    courseSubtitle: "Relational modeling, CRUD, JOINs, indexes, ACID transactions, normalization & MongoDB.",
    courseDescription: "Master data integrity and fast queries — the backbone of every real-world software product.",
    courseLevel: "Intermediate",
    courseIcon: "Database",
    moduleSlug: "sql-queries-and-modeling",
    moduleTitle: "SQL Querying & Relational Design",
    moduleDescription: "Write expressive JOINs, aggregations, subqueries, and well-normalized schemas.",
    slug: "database-normalization-1nf-3nf",
    title: "Database Normalization (1NF to 3NF)",
    summary: "Eliminate duplicate data and update anomalies by designing clean 1NF, 2NF, and 3NF relational tables — and know when intentional denormalization makes sense.",
    estimatedMinutes: 45,
    difficulty: "Intermediate",
    prerequisites: ["sql-joins-group-by-subqueries"],
    skillTags: ["Database Design", "Normalization", "1NF", "2NF", "3NF", "PostgreSQL"],
    references: [
      { label: "PostgreSQL Constraints Documentation", url: "https://www.postgresql.org/docs/current/ddl-constraints.html", source: "PostgreSQL" },
      { label: "PostgreSQL Data Definition Basics", url: "https://www.postgresql.org/docs/current/ddl.html", source: "PostgreSQL" },
    ],
    officialReferences: [
      { label: "PostgreSQL Constraints Documentation", url: "https://www.postgresql.org/docs/current/ddl-constraints.html", source: "PostgreSQL", verification: "link only" },
      { label: "PostgreSQL Data Definition Basics", url: "https://www.postgresql.org/docs/current/ddl.html", source: "PostgreSQL", verification: "link only" },
    ],
    content: {
      introduction: "Storing an entire application inside one giant spreadsheet-like table feels fast on day one — until a customer changes their email and half their old orders still show the old address. Normalization gives you systematic rules to keep relational data consistent and anomaly-free.",
      objectives: [
        "Spot insertion, update, and deletion anomalies in unnormalized schemas",
        "Transform a flat table cleanly through First (1NF), Second (2NF), and Third Normal Form (3NF)",
        "Recognize when pragmatic denormalization (such as historical order snapshots) is the right design choice",
      ],
      whatIsConcept: "**Normalization** structures relational tables so each fact lives in one place, enforced by primary keys, foreign keys, `UNIQUE`, and `CHECK` constraints. **1NF** requires atomic values, **2NF** removes partial dependencies on composite keys, and **3NF** removes transitive dependencies between non-key columns.",
      whyImportant: "Good schemas eliminate entire classes of inconsistent-data bugs permanently at the database layer rather than relying on fragile app code.",
      whereUsed: "OLTP transactional systems: banking, e-commerce, CRMs, SaaS user/billing schemas, and university enrollment systems.",
      beginnerExplanation: "Remember the classic rule for **3NF**: *every non-key column must depend on the key, the whole key, and nothing but the key.*\n- **1NF:** Don't stuff comma-separated lists like `'JS,SQL,Git'` into one cell — give each item its own row.\n- **2NF:** In a composite key table like `(student_id, course_id)`, `course_title` depends only on `course_id`, not both — move it to a `courses` table.\n- **3NF:** If `employees` has `dept_id` and `dept_name`, `dept_name` depends on `dept_id` (not the employee) — move it to a `departments` table.",
      intermediateExplanation: "Normalization directly eliminates three classic **anomalies**:\n- **Update anomaly:** changing a department's name requires updating 500 employee rows.\n- **Insertion anomaly:** you cannot add a new empty department until at least one employee joins.\n- **Deletion anomaly:** deleting the last employee in a department accidentally erases the department itself.",
      advancedExplanation: "Real systems intentionally **denormalize** selectively after measuring query pain — for example, **historical snapshots** (`order_items.unit_price_cents` must NOT just join `products.price_cents`, because raising today's price must never rewrite last year's invoice!). Read-heavy analytics warehouses use star schemas (fact/dimension tables) or PostgreSQL materialized views refreshed on schedule while keeping the core OLTP source of truth in 3NF.",
      terminology: [
        { term: "1NF (First Normal Form)", definition: "Every column holds a single atomic value with no repeating groups or comma-separated lists." },
        { term: "2NF (Second Normal Form)", definition: "In 1NF, plus every non-key attribute depends on the *entire* primary key (eliminating partial dependencies on composite keys)." },
        { term: "3NF (Third Normal Form)", definition: "In 2NF, plus no non-key attribute depends on another non-key attribute (eliminating transitive dependencies)." },
        { term: "Denormalization", definition: "Intentionally duplicating selected data (e.g., cached counters or invoice price snapshots) for historical accuracy or read performance." },
      ],
      diagramSvgType: "flow",
      diagramTitle: "Normalizing From Flat Table to 3NF",
      diagramCaption: "Each normal form removes a specific category of redundancy and anomaly.",
      diagramNodes: [
        { label: "Unnormalized", sublabel: "Lists & repeated text", tone: "slate" },
        { label: "1NF", sublabel: "Atomic single values", tone: "cyan" },
        { label: "2NF", sublabel: "Full composite key dep.", tone: "purple" },
        { label: "3NF", sublabel: "No transitive deps.", tone: "emerald" },
      ],
      realWorldExamples: [
        {
          title: "University Enrollment Schema",
          scenario: "A flat sheet stores `(student_id, course_id, student_name, course_title, instructor_email, grade)`.",
          explanation: "Normalizing to 3NF produces `students`, `instructors`, `courses`, and `enrollments(student_id, course_id, grade)` so renaming a course or instructor updates exactly one row.",
        },
        {
          title: "Intentional Snapshot on Order Items",
          scenario: "A laptop sold for ₹70,000 in January increases to ₹75,000 in March.",
          explanation: "`order_items` intentionally copies `unit_price_cents` at checkout time — that snapshot is not a normalization mistake; it preserves immutable financial history.",
        },
      ],
      syntaxBlock: `-- 3NF Schema with historical snapshot price on order_items
CREATE TABLE products (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  price_cents INTEGER NOT NULL CHECK (price_cents >= 0)
);

CREATE TABLE orders (
  id BIGSERIAL PRIMARY KEY,
  customer_id BIGINT NOT NULL REFERENCES customers(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE order_items (
  order_id BIGINT NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id BIGINT NOT NULL REFERENCES products(id),
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  unit_price_cents INTEGER NOT NULL CHECK (unit_price_cents >= 0),
  PRIMARY KEY (order_id, product_id)
);`,
      syntaxLanguage: "sql",
      codeExamples: [
        {
          title: "Breaking a 1NF Violation Into a Join Table",
          language: "sql",
          code: `-- BAD: tags TEXT = 'react,sql,docker' (violates 1NF)
-- GOOD: normalized many-to-many join table
CREATE TABLE tags (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL UNIQUE
);

CREATE TABLE post_tags (
  post_id BIGINT NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  tag_id BIGINT NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
  PRIMARY KEY (post_id, tag_id)
);`,
          lineByLine: [
            { line: `name TEXT NOT NULL UNIQUE`, explanation: "Ensures each tag exists exactly once regardless of how many posts use it." },
            { line: `PRIMARY KEY (post_id, tag_id)`, explanation: "Prevents attaching the exact same tag twice to the same post." },
            { line: `REFERENCES posts(id) ON DELETE CASCADE`, explanation: "Keeps join rows clean when a post is deleted." },
          ],
        },
      ],
      practicalDemo: "Take a spreadsheet of your favorite movies (title, comma-separated genres, director name, director birth year) and sketch the exact 3NF tables and foreign keys on paper.",
      commonMistakes: [
        {
          mistake: "Storing comma-separated IDs or tags inside a single `TEXT` column",
          why: "Violates 1NF, breaks foreign-key integrity, and makes indexed queries and aggregations painful.",
          fix: "Create a dedicated child or many-to-many join table with proper foreign keys.",
        },
        {
          mistake: "Joining live `products.price_cents` to calculate past invoice totals instead of snapshotting price at purchase time",
          why: "Updating a product price retroactively corrupts historical receipts and accounting totals.",
          fix: "Snapshot immutable transaction-time facts (`unit_price_cents`, shipping address) onto the order/invoice tables.",
        },
      ],
      debuggingGuidance: [
        "When auditing a table for 3NF violations, look for repeated identical text strings across rows (like city/state pairs, department names, or instructor emails).",
        "Always enforce invariants with `NOT NULL`, `UNIQUE`, `CHECK`, and `FOREIGN KEY` constraints so bad data cannot slip in from any script or service.",
      ],
      bestPractices: [
        "Start OLTP relational schemas in 3NF by default, adding explicit `FOREIGN KEY`, `UNIQUE`, and `CHECK` constraints.",
        "Denormalize only for proven read bottlenecks (materialized views/caches) or immutable historical snapshots, and document why.",
      ],
      interviewQuestions: [
        {
          question: "Summarize 1NF, 2NF, and 3NF concisely.",
          answer: "1NF requires atomic column values with no repeating groups. 2NF builds on 1NF by ensuring every non-key column depends on the entire primary key (no partial dependencies on composite keys). 3NF builds on 2NF by removing transitive dependencies so non-key columns depend only on the primary key, not on other non-key columns.",
          difficulty: "Beginner",
        },
        {
          question: "When is it appropriate to intentionally denormalize a database?",
          answer: "Two common cases: (1) storing immutable historical snapshots such as `unit_price_cents` on `order_items` so future catalog changes do not alter past invoices, and (2) optimizing measured read-heavy workloads via materialized views, pre-aggregated summary tables, or analytics star schemas.",
          difficulty: "Intermediate",
        },
      ],
      lessonSummary: "Normalization (1NF → 2NF → 3NF) prevents update, insert, and delete anomalies by giving each fact one authoritative home backed by relational constraints; denormalize only intentionally for snapshots or measured read scaling.",
      practicePrompts: [
        "Normalize `invoices(invoice_id, item_id, item_name, customer_id, customer_email, qty)` into 3NF.",
        "Explain which columns belong as snapshots on `orders` vs live foreign keys to `users` and `products`.",
      ],
      completionChecklist: [
        "I can identify update, insertion, and deletion anomalies in a flat table",
        "I can normalize a schema cleanly through 1NF, 2NF, and 3NF",
        "I know when historical snapshots or read denormalization are justified",
      ],
    },
    quiz: {
      slug: "quiz-database-normalization",
      title: "Database Normalization (1NF–3NF)",
      category: "Databases",
      questions: [
        {
          prompt: "A `students` table stores `skills = 'Python,SQL,React'` inside one column. Which normal form does this violate?",
          options: [
            "1NF (atomic values)",
            "2NF (partial dependency)",
            "3NF (transitive dependency)",
            "None — comma lists are best practice",
          ],
          correctIdx: 0,
          explanation: "First Normal Form (1NF) requires each column to hold a single atomic value with no repeating lists.",
          topicTag: "1NF",
        },
        {
          prompt: "In an `employees(emp_id, name, dept_id, dept_name)` table, `dept_name` depends on `dept_id`, not directly on `emp_id`. Which normal form fixes this?",
          options: [
            "1NF",
            "2NF",
            "3NF",
            "No fix needed",
          ],
          correctIdx: 2,
          explanation: "Removing transitive dependencies between non-key columns (`dept_id → dept_name`) achieves 3NF.",
          topicTag: "3NF",
        },
        {
          prompt: "Why should `order_items` store `unit_price_cents` even though `products.price_cents` already exists?",
          options: [
            "To violate 1NF intentionally",
            "To preserve the exact price charged at purchase time even if the catalog price changes later",
            "Because PostgreSQL forbids foreign keys on integer columns",
            "To skip creating a primary key",
          ],
          correctIdx: 1,
          explanation: "Copying transaction-time price is an intentional historical snapshot preventing retroactive invoice corruption.",
          topicTag: "Denormalization",
        },
      ],
    },
    assignment: {
      title: "Normalize a Flat Clinic Booking Sheet to 3NF",
      prompt: "Convert a flat table `(appt_id, patient_name, patient_phone, doctor_name, specialty, clinic_city, medicines_csv, fee)` into clean PostgreSQL 3NF `CREATE TABLE` DDL with constraints.",
      deliverables: [
        "Diagram or table list showing 1NF → 2NF → 3NF decomposition",
        "Complete PostgreSQL DDL with PKs, FKs, `UNIQUE`, and `CHECK` constraints",
        "Short paragraph justifying any snapshot field (such as billed fee)",
      ],
      rubric: [
        "No comma-separated `medicines_csv` column remains",
        "Doctor/specialty and patient data live in dedicated tables with no duplication",
        "Foreign keys and constraints accurately enforce referential integrity",
      ],
      estimatedMinutes: 45,
    },
  },
  {
    stageSlug: "stage-09-database-management",
    courseSlug: "sql-postgresql-mongodb",
    courseTitle: "SQL, PostgreSQL & Database Design",
    courseSubtitle: "Relational modeling, CRUD, JOINs, indexes, ACID transactions, normalization & MongoDB.",
    courseDescription: "Master data integrity and fast queries — the backbone of every real-world software product.",
    courseLevel: "Intermediate",
    courseIcon: "Database",
    moduleSlug: "transactions-performance-nosql",
    moduleTitle: "Transactions, Performance & NoSQL",
    moduleDescription: "Guarantee ACID consistency, profile slow SQL with EXPLAIN ANALYZE, and compare PostgreSQL with MongoDB.",
    slug: "database-transactions-and-acid",
    title: "Transactions and ACID Guarantees",
    summary: "Understand Atomicity, Consistency, Isolation, and Durability, PostgreSQL MVCC isolation levels, row locking (`FOR UPDATE`), and preventing deadlocks.",
    estimatedMinutes: 50,
    difficulty: "Intermediate",
    prerequisites: ["database-normalization-1nf-3nf"],
    skillTags: ["Transactions", "ACID", "PostgreSQL", "Concurrency", "Isolation"],
    references: [
      { label: "PostgreSQL Transactions Tutorial", url: "https://www.postgresql.org/docs/current/tutorial-transactions.html", source: "PostgreSQL" },
      { label: "PostgreSQL Transaction Isolation & MVCC", url: "https://www.postgresql.org/docs/current/transaction-iso.html", source: "PostgreSQL" },
    ],
    officialReferences: [
      { label: "PostgreSQL Transactions Tutorial", url: "https://www.postgresql.org/docs/current/tutorial-transactions.html", source: "PostgreSQL", verification: "link only" },
      { label: "PostgreSQL Transaction Isolation & MVCC", url: "https://www.postgresql.org/docs/current/transaction-iso.html", source: "PostgreSQL", verification: "link only" },
    ],
    content: {
      introduction: "Whenever a single business action performs multiple writes — debiting one account and crediting another, or creating an order and decrementing stock — a crash or concurrent request halfway through can leave data permanently corrupted unless wrapped in an ACID transaction.",
      objectives: [
        "Explain all four ACID properties (Atomicity, Consistency, Isolation, Durability) with real failure examples",
        "Use `BEGIN`, `COMMIT`, `ROLLBACK`, and conditional updates or `SELECT ... FOR UPDATE` safely",
        "Choose appropriate PostgreSQL isolation levels (`READ COMMITTED`, `REPEATABLE READ`, `SERIALIZABLE`) and prevent deadlocks",
      ],
      whatIsConcept: "A **database transaction** groups one or more SQL statements into a single indivisible unit of work: either *every* statement commits durably to disk, or *none* take effect (`ROLLBACK`).",
      whyImportant: "Financial balances, inventory counts, seat bookings, and coupon redemptions all break silently under concurrency without transactions and proper isolation.",
      whereUsed: "Payment transfers, ticket booking, e-commerce checkout, ledger accounting, and idempotent webhook processing.",
      beginnerExplanation: "Think of **ACID** during a ₹1,000 bank transfer:\n- **Atomicity:** Debit and credit happen together — never debit without credit.\n- **Consistency:** Every rule (`balance >= 0`, foreign keys) remains valid before and after.\n- **Isolation:** Two transfers running at once don't corrupt each other's intermediate balances.\n- **Durability:** Once confirmed, a power outage right afterward cannot erase the transfer.",
      intermediateExplanation: "PostgreSQL's default isolation level is **`READ COMMITTED`**, where readers never block writers (via MVCC — Multi-Version Concurrency Control). However, a plain `SELECT balance`, check in app code, then `UPDATE balance` can still race between two transactions under `READ COMMITTED`! Fix it with either an **atomic conditional update** (`UPDATE accounts SET balance = balance - 100 WHERE id = 1 AND balance >= 100`) or **`SELECT ... FOR UPDATE`** row locking inside the transaction.",
      advancedExplanation: "Compare PostgreSQL isolation levels: `READ COMMITTED` (each statement sees a fresh snapshot; non-repeatable reads possible), `REPEATABLE READ` (whole transaction sees one snapshot; detects write-skew? PostgreSQL uses snapshot isolation where concurrent conflicting writes abort with `40001`, though true write skew needs `SERIALIZABLE`), and `SERIALIZABLE` (SSI — full serializability; app must retry `40001` serialization failures). Avoid deadlocks by locking rows in a **consistent deterministic order** (e.g., `ORDER BY account_id ASC`). Keep transactions short — never call external HTTP APIs (Stripe/email) while holding DB locks!",
      terminology: [
        { term: "Atomicity", definition: "All-or-nothing execution: if any statement in a transaction fails, all earlier changes roll back." },
        { term: "MVCC", definition: "Multi-Version Concurrency Control allowing readers to see consistent row snapshots without blocking concurrent writers." },
        { term: "Isolation Level", definition: "Controls what changes from concurrent transactions are visible and which concurrency anomalies are prevented." },
        { term: "Deadlock", definition: "Two transactions each wait indefinitely for a lock held by the other; PostgreSQL aborts one automatically." },
      ],
      diagramSvgType: "flow",
      diagramTitle: "Atomic Transfer Transaction",
      diagramCaption: "Lock rows consistently, validate invariant, write both entries, and commit or roll back completely.",
      diagramNodes: [
        { label: "BEGIN", sublabel: "Start transaction", tone: "slate" },
        { label: "Lock & Debit", sublabel: "WHERE balance >= amt", tone: "purple" },
        { label: "Credit Target", sublabel: "Record ledger entry", tone: "cyan" },
        { label: "COMMIT / ROLLBACK", sublabel: "All-or-nothing WAL", tone: "emerald" },
      ],
      realWorldExamples: [
        {
          title: "Preventing Double-Spend Withdrawals",
          scenario: "Two simultaneous ₹1,000 withdrawal requests hit an account holding ₹1,200.",
          explanation: "An atomic conditional update (`WHERE id = $1 AND balance >= 1000`) ensures only one update affects 1 row; the second sees 0 rows updated and returns 'Insufficient funds'.",
        },
        {
          title: "Consistent Lock Ordering Eliminates Deadlocks",
          scenario: "User A transfers to User B at the exact moment User B transfers to User A.",
          explanation: "Always locking the smaller account ID first (`ORDER BY id`) forces both transactions to acquire locks in the same sequence, preventing circular waits.",
        },
      ],
      syntaxBlock: `BEGIN;

-- Debit atomically only if sufficient balance exists
UPDATE accounts
SET balance_cents = balance_cents - 10000
WHERE id = 1 AND balance_cents >= 10000;

-- Credit destination account
UPDATE accounts
SET balance_cents = balance_cents + 10000
WHERE id = 2;

COMMIT; -- or ROLLBACK if the debit affected 0 rows`,
      syntaxLanguage: "sql",
      codeExamples: [
        {
          title: "Locking Rows in Deterministic Order With FOR UPDATE",
          language: "sql",
          code: `BEGIN;

SELECT id, balance_cents
FROM accounts
WHERE id IN (1, 2)
ORDER BY id ASC
FOR UPDATE;

-- Perform checks & updates safely inside the locked snapshot
INSERT INTO ledger_entries (from_id, to_id, amount_cents)
VALUES (1, 2, 10000);

COMMIT;`,
          lineByLine: [
            { line: `ORDER BY id ASC`, explanation: "Locks row 1 before row 2 consistently so opposing transfers cannot deadlock." },
            { line: `FOR UPDATE`, explanation: "Acquires exclusive row locks preventing concurrent transfers from modifying these rows until COMMIT." },
            { line: `INSERT INTO ledger_entries`, explanation: "Stores an immutable audit trail committed atomically alongside balance changes." },
          ],
        },
      ],
      practicalDemo: "Open two `psql` terminals simultaneously, start `BEGIN;` in both, try updating the same row, and watch PostgreSQL safely block the second session until the first runs `COMMIT` or `ROLLBACK`.",
      commonMistakes: [
        {
          mistake: "Checking `if (account.balance >= amount)` in Node/Python outside a locked transaction before updating",
          why: "Two concurrent requests both pass the check (time-of-check to time-of-use race) and overdraft the account.",
          fix: "Use a conditional `UPDATE ... WHERE balance >= $amount` or `SELECT ... FOR UPDATE` inside a transaction.",
        },
        {
          mistake: "Calling slow external APIs (Stripe, SMTP email) inside an open database transaction",
          why: "Holds row locks and DB connections open for seconds, exhausting connection pools and blocking unrelated traffic.",
          fix: "Keep transactions purely DB-local and fast; use an outbox table or background queue for external side effects.",
        },
      ],
      debuggingGuidance: [
        "Inspect active locks and blocking sessions in PostgreSQL using `pg_stat_activity` and `pg_locks` when requests hang.",
        "If using `REPEATABLE READ` or `SERIALIZABLE`, catch SQLSTATE `40001` (serialization failure) and retry the transaction cleanly with bounded backoff.",
      ],
      bestPractices: [
        "Always check `rowCount` on conditional updates, add `CHECK (balance_cents >= 0)` constraints as a backstop, and keep transactions brief.",
        "Acquire multiple row locks in a consistent sorted order (`ORDER BY id`) to avoid deadlocks.",
      ],
      interviewQuestions: [
        {
          question: "What does each letter in ACID stand for?",
          answer: "Atomicity (all statements succeed or all roll back), Consistency (database invariants and constraints remain valid), Isolation (concurrent transactions behave safely without corrupting each other), and Durability (committed data survives crashes via write-ahead logs).",
          difficulty: "Beginner",
        },
        {
          question: "How do you prevent a race condition when debiting a wallet under PostgreSQL's default `READ COMMITTED` isolation?",
          answer: "Do not read-check-write in app code without locking. Either run a single atomic conditional update (`UPDATE accounts SET balance = balance - $amt WHERE id = $id AND balance >= $amt`) and check `rowCount === 1`, or lock the rows first with `SELECT ... FOR UPDATE` inside a transaction, backed by a `CHECK (balance >= 0)` constraint.",
          difficulty: "Intermediate",
        },
      ],
      lessonSummary: "Transactions enforce ACID guarantees so multi-step operations never half-fail. Combine short transactions, conditional updates or ordered `FOR UPDATE` locks, `CHECK` constraints, and proper isolation levels to stay race-free.",
      practicePrompts: [
        "Sketch an atomic ticket-booking transaction that reserves 1 seat only if `seats_left >= 1` and inserts a booking record.",
        "Explain how an outbox table prevents losing an email notification when a DB transaction rolls back.",
      ],
      completionChecklist: [
        "I can explain Atomicity, Consistency, Isolation, and Durability clearly",
        "I can prevent overdraft/double-spend races with conditional updates or `FOR UPDATE`",
        "I keep external API calls outside DB transactions and lock rows in deterministic order",
      ],
    },
    quiz: {
      slug: "quiz-database-transactions-acid",
      title: "Transactions & ACID Guarantees",
      category: "Databases",
      questions: [
        {
          prompt: "Which ACID property ensures that if a server crashes halfway through a debit + credit transfer, neither change persists?",
          options: [
            "Atomicity",
            "Durability",
            "Normalization",
            "Indexing",
          ],
          correctIdx: 0,
          explanation: "Atomicity makes a transaction all-or-nothing so partial updates roll back.",
          topicTag: "ACID",
        },
        {
          prompt: "Why should you avoid calling an external payment HTTP API while holding an open database transaction lock?",
          options: [
            "SQL syntax forbids HTTP requests during transactions",
            "It holds row locks and connection pool slots open during slow network I/O, hurting throughput and causing timeouts",
            "External APIs disable foreign keys",
            "It automatically drops indexes",
          ],
          correctIdx: 1,
          explanation: "Keep transactions short and database-only so locks and pool connections are released quickly.",
          topicTag: "Best Practices",
        },
        {
          prompt: "How do you prevent deadlocks when two transactions update the same pair of accounts in opposite directions?",
          options: [
            "Disable transactions completely",
            "Lock rows in a consistent deterministic order (e.g., `ORDER BY id ASC FOR UPDATE`)",
            "Remove the primary key",
            "Add `LIMIT 100` to every query",
          ],
          correctIdx: 1,
          explanation: "Acquiring locks in the exact same order eliminates circular wait conditions.",
          topicTag: "Concurrency",
        },
      ],
    },
    assignment: {
      title: "Implement a Race-Safe Wallet Transfer in SQL",
      prompt: "Write PostgreSQL schema DDL for `accounts` (with `CHECK (balance_cents >= 0)`) and `ledger_entries`, plus a transactional transfer procedure using ordered `FOR UPDATE` locking and balance validation.",
      deliverables: [
        "Schema DDL with `CHECK` constraint and FK links",
        "Transactional SQL transfer script locking smaller account ID first",
        "Test scenario proving concurrent or insufficient-funds transfers leave balances consistent",
      ],
      rubric: [
        "Negative balances are rejected both by logic and DB `CHECK` constraint",
        "Debit, credit, and ledger insert happen atomically",
        "Lock order prevents opposing-transfer deadlocks",
      ],
      estimatedMinutes: 55,
    },
  },
  {
    stageSlug: "stage-09-database-management",
    courseSlug: "sql-postgresql-mongodb",
    courseTitle: "SQL, PostgreSQL & Database Design",
    courseSubtitle: "Relational modeling, CRUD, JOINs, indexes, ACID transactions, normalization & MongoDB.",
    courseDescription: "Master data integrity and fast queries — the backbone of every real-world software product.",
    courseLevel: "Intermediate",
    courseIcon: "Database",
    moduleSlug: "transactions-performance-nosql",
    moduleTitle: "Transactions, Performance & NoSQL",
    moduleDescription: "Guarantee ACID consistency, profile slow SQL with EXPLAIN ANALYZE, and compare PostgreSQL with MongoDB.",
    slug: "sql-query-optimization-explain",
    title: "Query Optimization and EXPLAIN ANALYZE",
    summary: "Read PostgreSQL execution plans (`Seq Scan`, `Index Scan`, `Index Only Scan`), design effective composite B-tree indexes, and fix slow queries with measured evidence.",
    estimatedMinutes: 50,
    difficulty: "Intermediate",
    prerequisites: ["sql-joins-group-by-subqueries"],
    skillTags: ["PostgreSQL", "EXPLAIN ANALYZE", "Indexes", "B-Tree", "Performance"],
    references: [
      { label: "PostgreSQL Using EXPLAIN", url: "https://www.postgresql.org/docs/current/using-explain.html", source: "PostgreSQL" },
      { label: "PostgreSQL Indexes Documentation", url: "https://www.postgresql.org/docs/current/indexes.html", source: "PostgreSQL" },
    ],
    officialReferences: [
      { label: "PostgreSQL Using EXPLAIN", url: "https://www.postgresql.org/docs/current/using-explain.html", source: "PostgreSQL", verification: "link only" },
      { label: "PostgreSQL Indexes Documentation", url: "https://www.postgresql.org/docs/current/indexes.html", source: "PostgreSQL", verification: "link only" },
    ],
    content: {
      introduction: "Guessing why a SQL query is slow wastes hours. PostgreSQL's `EXPLAIN ANALYZE` shows the exact plan the database executed — how many rows it scanned, whether it used an index or read the whole table sequentially, and where every millisecond went.",
      objectives: [
        "Run and interpret `EXPLAIN (ANALYZE, BUFFERS)` output safely (knowing it actually executes the query!)",
        "Distinguish `Seq Scan`, `Index Scan`, `Bitmap Index Scan`, and `Index Only Scan`",
        "Design composite B-tree indexes following the leftmost-prefix / equality-before-range rule and avoid non-sargable predicates",
      ],
      whatIsConcept: "**`EXPLAIN`** prints PostgreSQL's estimated query plan without running the query. **`EXPLAIN ANALYZE`** actually *executes* the query and prints real row counts and elapsed timings alongside estimates. An **index** (usually B-tree) is a sorted lookup structure that lets the database jump directly to matching rows instead of scanning every page on disk.",
      whyImportant: "One missing composite index on a 5-million-row table can turn a 2 ms query into a 4-second outage consuming 100% CPU.",
      whereUsed: "Diagnosing slow API endpoints, tuning pagination, scaling SaaS multi-tenant queries, and pre-launch load testing.",
      beginnerExplanation: "A **`Seq Scan`** (sequential scan) is like reading an entire 1,000-page textbook from page 1 to find every mention of 'Redis'. An **Index Scan** is flipping straight to the alphabetical index at the back of the book to jump directly to pages 142 and 518. Remember: indexes make *reads* much faster, but every extra index adds a little work to *writes* (`INSERT`/`UPDATE`/`DELETE`).",
      intermediateExplanation: "For a **composite B-tree index** `(user_id, created_at)`, queries filtering by `user_id` or `(user_id, created_at)` can use the index efficiently (leftmost prefix rule), while filtering only by `created_at` usually cannot. Put **equality** predicates (`=`) before **range** predicates (`>`, `<`, `BETWEEN`). Also remember **sargability**: wrapping an indexed column in a function like `WHERE LOWER(email) = 'a@b.com'` or `DATE(created_at) = '2026-01-01'` prevents a standard B-tree index from being used — use a range (`>=` and `<`) or a functional index instead.",
      advancedExplanation: "Use `EXPLAIN (ANALYZE, BUFFERS)` to compare `shared hit` (cache hits) vs `shared read` (disk reads). Huge gaps between estimated `rows=` and `actual rows=` tell you to run `ANALYZE table_name;` or adjust statistics targets. On large tables in production, always create indexes with `CREATE INDEX CONCURRENTLY` so writes are not blocked. Use **partial indexes** (`WHERE status = 'OPEN'`) to shrink index size dramatically, and **keyset (cursor) pagination** instead of huge `OFFSET 100000` scans.",
      terminology: [
        { term: "Seq Scan", definition: "Reads every row/page in a table sequentially; fast for tiny tables or queries returning a large fraction of rows." },
        { term: "Index Scan", definition: "Navigates a B-tree (or GIN/etc.) index to locate matching row pointers, then fetches heap rows." },
        { term: "Sargable", definition: "'Search ARGument ABLE' — a predicate written so the planner can use an index (e.g., `created_at >= ...` rather than `DATE(created_at) = ...`)." },
        { term: "Partial Index", definition: "Index covering only rows matching a `WHERE` filter (e.g., active/unprocessed rows), saving space and write overhead." },
      ],
      diagramSvgType: "flow",
      diagramTitle: "Query Tuning Loop",
      diagramCaption: "Measure first with EXPLAIN ANALYZE, fix the biggest cost node, and re-measure to verify improvement.",
      diagramNodes: [
        { label: "EXPLAIN ANALYZE", sublabel: "Measure plan + buffers", tone: "blue" },
        { label: "Spot Bottleneck", sublabel: "Seq Scan / huge rows / sort", tone: "purple" },
        { label: "Add Index / Rewrite", sublabel: "Composite / partial / sargable", tone: "cyan" },
        { label: "Re-Verify Plan", sublabel: "Confirm ms & buffer drop", tone: "emerald" },
      ],
      realWorldExamples: [
        {
          title: "Fixing a Slow Multi-Tenant Feed",
          scenario: "`SELECT * FROM events WHERE org_id = 42 AND created_at >= now() - interval '7 days' ORDER BY created_at DESC LIMIT 20` took 1.4 seconds.",
          explanation: "Adding `CREATE INDEX CONCURRENTLY idx_events_org_created ON events (org_id, created_at DESC);` eliminated both the `Seq Scan` and in-memory sort, dropping execution to under 1 ms.",
        },
        {
          title: "Avoiding Function-Wrapped Filter Misses",
          scenario: "An index on `created_at` was ignored by `WHERE EXTRACT(YEAR FROM created_at) = 2026`.",
          explanation: "Rewriting the filter as a half-open range `WHERE created_at >= '2026-01-01' AND created_at < '2027-01-01'` let PostgreSQL perform a fast `Index Scan` immediately.",
        },
      ],
      syntaxBlock: `-- Measure real execution time, row accuracy, and buffer hits
EXPLAIN (ANALYZE, BUFFERS)
SELECT id, total_cents, created_at
FROM orders
WHERE user_id = 42 AND status = 'PAID'
ORDER BY created_at DESC
LIMIT 20;

-- Composite index aligned with equality columns first, then ORDER BY / range
CREATE INDEX CONCURRENTLY idx_orders_user_status_created
ON orders (user_id, status, created_at DESC);`,
      syntaxLanguage: "sql",
      codeExamples: [
        {
          title: "Partial Index & Keyset (Cursor) Pagination",
          language: "sql",
          code: `-- Only index pending jobs (tiny, fast index)
CREATE INDEX CONCURRENTLY idx_jobs_pending
ON jobs (run_at)
WHERE status = 'PENDING';

-- Cursor pagination avoids scanning & discarding OFFSET 50000 rows
SELECT id, title, created_at
FROM orders
WHERE user_id = 42 AND created_at < '2026-12-01T00:00:00Z'
ORDER BY created_at DESC
LIMIT 20;`,
          lineByLine: [
            { line: `WHERE status = 'PENDING'`, explanation: "Excludes millions of completed rows from the index, keeping writes cheap." },
            { line: `created_at < '2026-12-01T00:00:00Z'`, explanation: "Jumps directly to the next page in the index instead of skipping rows with `OFFSET`." },
            { line: `LIMIT 20`, explanation: "Reads only 20 index entries for consistently fast deep pagination." },
          ],
        },
      ],
      practicalDemo: "Wrap a write query inside `BEGIN; EXPLAIN ANALYZE DELETE ...; ROLLBACK;` so you can inspect the real plan without permanently modifying data!",
      commonMistakes: [
        {
          mistake: "Running `EXPLAIN ANALYZE` on a production `DELETE` or `UPDATE` without `BEGIN ... ROLLBACK`",
          why: "`EXPLAIN ANALYZE` *actually executes* the SQL statement and commits changes unless rolled back.",
          fix: "Use plain `EXPLAIN` for dry inspection, or wrap writes in `BEGIN; EXPLAIN ANALYZE ...; ROLLBACK;` in non-prod.",
        },
        {
          mistake: "Adding indexes to every single column blindly",
          why: "Slows down every `INSERT`, `UPDATE`, and `DELETE`, inflates disk/RAM usage, and may still miss composite query shapes.",
          fix: "Add targeted composite or partial indexes driven directly by real `EXPLAIN ANALYZE` bottlenecks.",
        },
      ],
      debuggingGuidance: [
        "Compare `rows=` (estimate) with `actual rows=` — huge mismatches mean table statistics are stale; run `ANALYZE table_name;`.",
        "Always test queries on realistic row counts; PostgreSQL intentionally picks `Seq Scan` on small tables (e.g., 500 rows) because sequential I/O is faster than index hops there.",
      ],
      bestPractices: [
        "Select only needed columns (never `SELECT *` in hot paths), write sargable range predicates, and prefer keyset pagination over deep `OFFSET`.",
        "Use `CREATE INDEX CONCURRENTLY` in production PostgreSQL migrations to avoid locking table writes.",
      ],
      interviewQuestions: [
        {
          question: "Why might PostgreSQL ignore an index on `orders(created_at)`?",
          answer: "Common reasons: (1) the table is small or the filter matches a high percentage of rows so `Seq Scan` is cheaper, (2) the query wraps the column in a non-sargable function like `DATE(created_at)`, (3) a composite index does not have the filtered column as its leading prefix, or (4) stale statistics skewed planner estimates.",
          difficulty: "Intermediate",
        },
        {
          question: "What is the key difference between `EXPLAIN` and `EXPLAIN ANALYZE`?",
          answer: "`EXPLAIN` only displays the planner's estimated execution plan and cost without running the query. `EXPLAIN ANALYZE` actually executes the statement and adds real execution times, actual row counts, and buffer counts — so write queries must be rolled back if you do not want side effects.",
          difficulty: "Beginner",
        },
      ],
      lessonSummary: "Use `EXPLAIN (ANALYZE, BUFFERS)` to replace guesswork with evidence. Align composite B-tree indexes with equality-before-range filters, keep predicates sargable, prefer cursor pagination, and add indexes selectively with `CONCURRENTLY`.",
      practicePrompts: [
        "Suggest the best composite index column order for `WHERE tenant_id = ? AND status = ? AND amount > ? ORDER BY amount DESC`.",
        "Rewrite `WHERE LOWER(username) = 'alice'` using either a functional index or normalized storage so index scans work.",
      ],
      completionChecklist: [
        "I know `EXPLAIN ANALYZE` executes the query and can read `Seq Scan` vs `Index Scan`",
        "I order composite B-tree index columns with equality predicates before ranges",
        "I know why non-sargable functions and deep `OFFSET` queries hurt performance",
      ],
    },
    quiz: {
      slug: "quiz-sql-query-optimization-explain",
      title: "Query Optimization & EXPLAIN ANALYZE",
      category: "Databases",
      questions: [
        {
          prompt: "What happens when you run `EXPLAIN ANALYZE UPDATE users SET active = false;` without wrapping it in a rolled-back transaction?",
          options: [
            "Nothing changes — EXPLAIN ANALYZE is always read-only",
            "PostgreSQL executes the UPDATE for real and modifies the table",
            "PostgreSQL creates a backup table automatically",
            "PostgreSQL converts it to a SELECT query",
          ],
          correctIdx: 1,
          explanation: "`EXPLAIN ANALYZE` actually runs the statement to measure real timing and row counts.",
          topicTag: "EXPLAIN ANALYZE",
        },
        {
          prompt: "Which `WHERE` clause is sargable and can use a standard B-tree index on `created_at`?",
          options: [
            "WHERE DATE(created_at) = '2026-05-01'",
            "WHERE EXTRACT(MONTH FROM created_at) = 5",
            "WHERE created_at >= '2026-05-01' AND created_at < '2026-05-02'",
            "WHERE created_at::text LIKE '2026-05-01%'",
          ],
          correctIdx: 2,
          explanation: "Range comparisons on the raw column allow PostgreSQL to traverse the B-tree index directly.",
          topicTag: "Indexes",
        },
        {
          prompt: "Why does `CREATE INDEX CONCURRENTLY` matter on a busy production PostgreSQL table?",
          options: [
            "It compresses rows to zero bytes",
            "It builds the index without blocking concurrent `INSERT`/`UPDATE`/`DELETE` writes",
            "It automatically rewrites SQL queries",
            "It skips B-tree sorting",
          ],
          correctIdx: 1,
          explanation: "Standard `CREATE INDEX` acquires a write-blocking lock; `CONCURRENTLY` allows normal reads and writes while building.",
          topicTag: "Production Ops",
        },
      ],
    },
    assignment: {
      title: "Benchmark a Query Before & After Indexing",
      prompt: "Seed 100,000 synthetic `orders` rows in PostgreSQL, capture `EXPLAIN (ANALYZE, BUFFERS)` for a slow filter+sort query, add an optimal composite index, and re-capture the improved plan.",
      deliverables: [
        "Before and after `EXPLAIN (ANALYZE, BUFFERS)` outputs",
        "Exact `CREATE INDEX` statement with justification for column order",
        "Short comparison of execution time, scan type, and buffers read",
      ],
      rubric: [
        "Index matches equality-before-range/sort column ordering",
        "Improvement demonstrated with real measured numbers",
        "No unnecessary extra indexes added",
      ],
      estimatedMinutes: 55,
    },
  },
  {
    stageSlug: "stage-09-database-management",
    courseSlug: "sql-postgresql-mongodb",
    courseTitle: "SQL, PostgreSQL & Database Design",
    courseSubtitle: "Relational modeling, CRUD, JOINs, indexes, ACID transactions, normalization & MongoDB.",
    courseDescription: "Master data integrity and fast queries — the backbone of every real-world software product.",
    courseLevel: "Intermediate",
    courseIcon: "Database",
    moduleSlug: "transactions-performance-nosql",
    moduleTitle: "Transactions, Performance & NoSQL",
    moduleDescription: "Guarantee ACID consistency, profile slow SQL with EXPLAIN ANALYZE, and compare PostgreSQL with MongoDB.",
    slug: "mongodb-vs-postgresql",
    title: "MongoDB vs PostgreSQL",
    summary: "Compare document modeling (embedding vs referencing) in MongoDB with relational modeling and JSONB in PostgreSQL so you pick the right database for each workload.",
    estimatedMinutes: 45,
    difficulty: "Intermediate",
    prerequisites: ["database-normalization-1nf-3nf"],
    skillTags: ["MongoDB", "PostgreSQL", "NoSQL", "SQL", "JSONB", "Data Modeling"],
    references: [
      { label: "MongoDB Data Modeling Guide", url: "https://www.mongodb.com/docs/manual/data-modeling/", source: "MongoDB" },
      { label: "PostgreSQL JSON Types (JSONB)", url: "https://www.postgresql.org/docs/current/datatype-json.html", source: "PostgreSQL" },
    ],
    officialReferences: [
      { label: "MongoDB Data Modeling Guide", url: "https://www.mongodb.com/docs/manual/data-modeling/", source: "MongoDB", verification: "link only" },
      { label: "PostgreSQL JSON Types (JSONB)", url: "https://www.postgresql.org/docs/current/datatype-json.html", source: "PostgreSQL", verification: "link only" },
    ],
    content: {
      introduction: "'SQL vs NoSQL' is not a battle with one winner — it is a data-modeling trade-off. Understanding how MongoDB stores BSON documents (and supports multi-document ACID transactions on replica sets) alongside PostgreSQL's relational constraints and `JSONB` helps you choose pragmatically.",
      objectives: [
        "Compare relational tables (PostgreSQL) vs document collections (MongoDB) across schema, joins, transactions, and scaling",
        "Decide between **embedding** subdocuments vs **referencing** IDs in MongoDB based on access patterns",
        "Recognize when PostgreSQL's `JSONB` gives you hybrid flexibility without introducing a second database",
      ],
      whatIsConcept: "**PostgreSQL** is a relational database storing strictly typed rows joined across normalized tables with strong foreign-key integrity and native `JSONB` support. **MongoDB** is a document database storing flexible BSON (binary JSON) documents in collections, designed around storing data that is read together as a single document.",
      whyImportant: "Choosing the wrong database model forces awkward workarounds — like simulating many-to-many joins in application loops or running migrations for wildly varying user attributes.",
      whereUsed: "PostgreSQL: fintech, SaaS, ERP, e-commerce, analytics. MongoDB: flexible product catalogs, CMS content blocks, event/telemetry logs, and hierarchical user profiles.",
      beginnerExplanation: "Think of **PostgreSQL** like a set of cleanly connected spreadsheets with strict rules — perfect when users, orders, invoices, and payments all reference each other. Think of **MongoDB** like a filing cabinet of self-contained JSON folders — perfect when each item (like a product spec sheet or blog page layout) has its own shape and is almost always fetched all at once.",
      intermediateExplanation: "In MongoDB, **model for how your app queries data**: **embed** small, bounded subdocuments that are read together and rarely change independently (e.g., an address or order snapshot items). **Reference** by ID when relationships are unbounded (e.g., millions of comments on a post — remember MongoDB's **16 MB max document size**!) or shared/updated independently across many parents. Do not assume MongoDB lacks transactions: MongoDB supports multi-document ACID transactions on replica sets/sharded clusters, though single-document atomic writes are faster and preferred.",
      advancedExplanation: "PostgreSQL blurs the old SQL-vs-NoSQL divide using **`JSONB` columns with GIN indexes**, letting you keep core transactional entities normalized while storing semi-structured settings/metadata flexibly in one engine. MongoDB shines when horizontal write scaling via **sharding**, native flexible schema validation (`$jsonSchema`), and document-local access patterns dominate. Watch out for common anti-patterns: unbounded array growth in MongoDB documents and treating MongoDB as schema-less (skipping validation entirely).",
      terminology: [
        { term: "BSON", definition: "Binary-encoded JSON format used internally by MongoDB supporting richer types such as `ObjectId`, `Date`, and `Decimal128`." },
        { term: "Embedding", definition: "Nesting related data inside a parent MongoDB document so one read retrieves everything atomically." },
        { term: "Referencing", definition: "Storing an ID link to a document in another collection to avoid duplication or unbounded document growth." },
        { term: "JSONB", definition: "PostgreSQL binary JSON column type supporting indexing (GIN) and rich query operators inside a relational table." },
      ],
      diagramSvgType: "layers",
      diagramTitle: "Modeling Decision Guide",
      diagramCaption: "Match database structure to relationships, integrity requirements, and read/write patterns.",
      diagramNodes: [
        { label: "PostgreSQL", sublabel: "Strict FKs, JOINs, ACID", tone: "blue" },
        { label: "Postgres + JSONB", sublabel: "Relational core + flexible meta", tone: "cyan" },
        { label: "MongoDB Embed", sublabel: "Read-together bounded docs", tone: "emerald" },
        { label: "MongoDB Ref", sublabel: "Unbounded / shared entities", tone: "purple" },
      ],
      realWorldExamples: [
        {
          title: "E-Commerce Catalog With Varying Attributes",
          scenario: "Laptops have RAM/CPU fields, shirts have size/fabric, and books have ISBN/pages.",
          explanation: "Either MongoDB documents (or PostgreSQL `products` table with an indexed `attributes JSONB` column) store category-specific specs cleanly without hundreds of sparse NULL columns.",
        },
        {
          title: "Double-Entry Accounting Ledger",
          scenario: "Strict foreign keys, complex multi-table reporting JOINs, and financial invariant checks.",
          explanation: "PostgreSQL is the clear default choice thanks to relational constraints, `NUMERIC` precision, mature SQL analytics, and battle-tested ACID transactions.",
        },
      ],
      syntaxBlock: `// MongoDB document: embed bounded shipping address, reference customerId
{
  "_id": ObjectId("675f..."),
  "customerId": ObjectId("671a..."),
  "shippingAddress": { "city": "Bengaluru", "zip": "560001" },
  "items": [
    { "sku": "BOOK-101", "qty": 2, "unitPriceCents": 49900 }
  ],
  "status": "PAID"
}`,
      syntaxLanguage: "javascript",
      codeExamples: [
        {
          title: "PostgreSQL Hybrid Approach Using JSONB + GIN Index",
          language: "sql",
          code: `CREATE TABLE products (
  id BIGSERIAL PRIMARY KEY,
  sku TEXT NOT NULL UNIQUE,
  price_cents INTEGER NOT NULL CHECK (price_cents >= 0),
  attributes JSONB NOT NULL DEFAULT '{}'::jsonb
);

CREATE INDEX idx_products_attrs ON products USING GIN (attributes);

SELECT sku, price_cents
FROM products
WHERE attributes @> '{"brand": "Lenovo"}';`,
          lineByLine: [
            { line: `attributes JSONB`, explanation: "Stores flexible category-specific fields alongside strict relational columns." },
            { line: `USING GIN (attributes)`, explanation: "Enables fast indexed containment queries inside JSONB keys and values." },
            { line: `attributes @> '{"brand": "Lenovo"}'`, explanation: "PostgreSQL containment operator checking key-value match via the GIN index." },
          ],
        },
      ],
      practicalDemo: "Compare writing a single MongoDB `db.orders.insertOne(...)` with a normalized PostgreSQL `orders` + `order_items` + `JSONB` schema — notice which queries become easier or harder in each.",
      commonMistakes: [
        {
          mistake: "Assuming MongoDB cannot handle transactions or believing MongoDB needs zero schema design",
          why: "MongoDB supports multi-document ACID transactions on replica sets, and poor schemas (like unbounded arrays hitting the 16 MB limit) still hurt production badly.",
          fix: "Design MongoDB collections deliberately around access patterns, enforce `$jsonSchema` / app validation, and keep documents bounded.",
        },
        {
          mistake: "Spinning up MongoDB solely for one flexible metadata blob inside an otherwise relational PostgreSQL app",
          why: "Adds a second database to operate, back up, monitor, and keep consistent for little benefit.",
          fix: "Use a PostgreSQL `JSONB` column with a GIN index until workload scale genuinely warrants a separate document store.",
        },
      ],
      debuggingGuidance: [
        "In MongoDB, run `.explain('executionStats')` to catch `COLLSCAN` (collection scans) just like `Seq Scan` in PostgreSQL.",
        "Always check array field growth projections in MongoDB before embedding child records — move unbounded 1-to-many data to its own collection.",
      ],
      bestPractices: [
        "Default to PostgreSQL for relational, transactional apps with cross-entity queries; reach for MongoDB when document-centric access, flexible schemas, or horizontal sharding clearly dominate.",
        "Always add explicit indexes matching real query patterns in *both* PostgreSQL and MongoDB.",
      ],
      interviewQuestions: [
        {
          question: "When should you embed vs reference data in MongoDB?",
          answer: "Embed subdocuments when data is bounded in size, usually read together with the parent, and rarely queried/updated independently (such as an order snapshot or address). Reference by ID when the child list is unbounded (to stay well under the 16 MB document limit), heavily shared, or updated independently.",
          difficulty: "Intermediate",
        },
        {
          question: "What advantage does PostgreSQL offer for semi-structured data?",
          answer: "PostgreSQL provides the `JSONB` binary JSON data type with GIN indexing and query operators, letting teams keep relational integrity (`FOREIGN KEY`, `CHECK`, JOINs) for core data while storing flexible attributes without adding a second database.",
          difficulty: "Beginner",
        },
      ],
      lessonSummary: "Choose PostgreSQL for strong relational integrity, JOINs, and hybrid `JSONB` flexibility; choose MongoDB for self-contained document models, schema evolution, and horizontal sharding — and model deliberately for query patterns in both.",
      practicePrompts: [
        "Design a social-media post and comments model in MongoDB explaining why comments should be referenced rather than embedded in the post.",
        "List 3 questions you would ask a team before recommending MongoDB over PostgreSQL for a new project.",
      ],
      completionChecklist: [
        "I can compare PostgreSQL and MongoDB accurately without outdated myths",
        "I know when to embed vs reference in MongoDB (including the 16 MB limit)",
        "I know how PostgreSQL `JSONB` + GIN indexes handle semi-structured attributes",
      ],
    },
    quiz: {
      slug: "quiz-mongodb-vs-postgresql",
      title: "MongoDB vs PostgreSQL",
      category: "Databases",
      questions: [
        {
          prompt: "Why should you reference comments in a separate collection instead of embedding them inside a viral post document in MongoDB?",
          options: [
            "MongoDB forbids arrays in documents",
            "Unbounded comment arrays can grow past MongoDB's 16 MB document size limit and hurt update performance",
            "MongoDB cannot index nested fields",
            "References automatically encrypt text",
          ],
          correctIdx: 1,
          explanation: "Unbounded 1-to-many growth should be referenced across collections to stay well below the 16 MB BSON document limit.",
          topicTag: "MongoDB Modeling",
        },
        {
          prompt: "Which PostgreSQL feature lets you store and index flexible key-value attributes inside a relational table?",
          options: [
            "VARCHAR(20)",
            "JSONB with a GIN index",
            "SERIAL",
            "TRUNCATE",
          ],
          correctIdx: 1,
          explanation: "`JSONB` stores binary JSON efficiently and supports GIN indexes for fast containment queries.",
          topicTag: "PostgreSQL",
        },
        {
          prompt: "Which database is generally the safer default for a fintech ledger with strict foreign keys, complex reporting JOINs, and decimal precision?",
          options: [
            "PostgreSQL",
            "An in-memory browser cache",
            "Plain CSV files",
            "Local JSON files on disk",
          ],
          correctIdx: 0,
          explanation: "PostgreSQL enforces strict relational constraints, `NUMERIC` precision, multi-table JOINs, and mature ACID guarantees.",
          topicTag: "Database Selection",
        },
      ],
    },
    assignment: {
      title: "Compare Data Models Across PostgreSQL & MongoDB",
      prompt: "Model an Online Learning Platform (Users, Courses, Lessons, Enrollments, Progress) twice: once as normalized PostgreSQL DDL (using `JSONB` for quiz metadata) and once as MongoDB collection documents with embed/reference rationale.",
      deliverables: [
        "PostgreSQL DDL with FKs, indexes, and 1 `JSONB` field",
        "Sample MongoDB JSON documents noting embedded vs referenced fields",
        "Brief decision memo recommending one primary database with trade-offs",
      ],
      rubric: [
        "No unbounded arrays embedded in MongoDB",
        "Clear justification based on query patterns and integrity needs",
        "Accurate statements about ACID support in both databases",
      ],
      estimatedMinutes: 50,
    },
  },

  // =========================================================================
  // STAGE 10 — DEVELOPMENT TOOLS (4 lessons)
  // =========================================================================
  {
    stageSlug: "stage-10-development-tools",
    courseSlug: "git-github-cli-tools",
    courseTitle: "Development Tools & Team Workflows",
    courseSubtitle: "VS Code, CLI/Linux, Git, GitHub, PRs, npm, Postman, DevTools & Agile/Scrum.",
    courseDescription: "Work like a professional software engineer collaborating safely inside a real development team.",
    courseLevel: "All Levels",
    courseIcon: "GitBranch",
    moduleSlug: "cli-api-debugging-agile",
    moduleTitle: "CLI, API Testing, DevTools & Agile",
    moduleDescription: "Build daily fluency in Linux commands, Postman, Chrome DevTools, and Scrum workflows.",
    slug: "linux-commands-for-developers",
    title: "Linux Commands for Developers",
    summary: "Navigate filesystems, search logs with `grep`, inspect permissions (`chmod`), pipe streams safely, manage processes, and call HTTP endpoints with `curl`.",
    estimatedMinutes: 40,
    difficulty: "Beginner",
    prerequisites: ["how-computers-os-and-files-work"],
    skillTags: ["Linux", "CLI", "Bash", "Terminal", "Tools"],
    references: [
      { label: "GNU Coreutils Manual", url: "https://www.gnu.org/software/coreutils/manual/", source: "GNU" },
      { label: "GNU Bash Reference Manual", url: "https://www.gnu.org/software/bash/manual/bash.html", source: "GNU" },
    ],
    officialReferences: [
      { label: "GNU Coreutils Manual", url: "https://www.gnu.org/software/coreutils/manual/", source: "GNU", verification: "link only" },
      { label: "GNU Bash Reference Manual", url: "https://www.gnu.org/software/bash/manual/bash.html", source: "GNU", verification: "link only" },
    ],
    content: {
      introduction: "Even if you code on Windows or macOS, nearly every CI runner, Docker container, and cloud server runs Linux. Comfort with a dozen core terminal commands lets you search codebases, read logs, debug ports, and automate tasks rapidly.",
      objectives: [
        "Navigate and manage files cleanly with `pwd`, `ls -la`, `cd`, `mkdir -p`, `cp`, `mv`, `rm`, and `cat`/`less`",
        "Combine small utilities with pipes (`|`), redirection (`>`, `>>`, `2>&1`), `grep`, `find`, and `head`/`tail`",
        "Understand POSIX permissions (`chmod`) and inspect running processes/ports safely",
      ],
      whatIsConcept: "The **Linux shell** (typically Bash) follows the Unix philosophy: compose small single-purpose tools via text streams — **stdin** (0), **stdout** (1), and **stderr** (2) — using pipes (`|`).",
      whyImportant: "You cannot install a GUI inside most production containers or SSH sessions; CLI fluency makes debugging deployments calm and fast.",
      whereUsed: "Local development terminals (Git Bash/WSL/macOS/Linux), GitHub Actions CI scripts, Dockerfiles, and SSH server debugging.",
      beginnerExplanation: "Think of commands like Lego bricks:\n- `ls -la` lists every file including hidden dotfiles (like `.env`).\n- `grep -rn 'TODO' src/` searches inside files.\n- `tail -f app.log` watches new log lines appear live.\n- The pipe `|` feeds the output of one command directly into the input of the next.",
      intermediateExplanation: "Always **double-quote variable expansions** (`\"$filename\"`) in shell scripts so filenames containing spaces do not break commands. Prefer `chmod 644` for regular files, `755` for directories/executables, and `600` for SSH keys/secrets — never lazily run `chmod 777`. Exit codes matter: `0` means success, non-zero means failure; chain dependent steps with `&&` so later steps stop if an earlier command fails.",
      advancedExplanation: "Use `curl -sS -o /dev/null -w '%{http_code}\n' <url>` for quick scripted health probes, `grep -E` for extended regex, and `find . -name '*.log' -mtime +7` to inspect old files safely *before* deleting. In automation scripts, start Bash scripts with `set -euo pipefail` so unbound variables, failed commands, and hidden pipeline errors stop execution immediately instead of silently continuing.",
      terminology: [
        { term: "Pipe (`|`)", definition: "Connects stdout of the left command directly into stdin of the right command." },
        { term: "Exit Code", definition: "Numeric status returned when a command finishes (`0` = success, non-zero = error)." },
        { term: "POSIX Permissions", definition: "`r` (4), `w` (2), `x` (1) bits assigned separately to owner, group, and others (e.g., `600` = owner read/write only)." },
        { term: "stderr (`2>`)", definition: "Dedicated error output stream separated from standard output (`stdout`)." },
      ],
      diagramSvgType: "flow",
      diagramTitle: "Unix Stream Pipeline",
      diagramCaption: "Chain small focused tools together with pipes instead of manually opening huge files.",
      diagramNodes: [
        { label: "tail -n 500", sublabel: "Recent log lines", tone: "slate" },
        { label: "grep 'ERROR'", sublabel: "Filter matching text", tone: "cyan" },
        { label: "sort | uniq -c", sublabel: "Group & count", tone: "purple" },
        { label: "sort -nr | head", sublabel: "Top error causes", tone: "emerald" },
      ],
      realWorldExamples: [
        {
          title: "Triaging a Spike in 500 Errors",
          scenario: "An API log file grew to 500 MB overnight on a Linux server.",
          explanation: "Running `grep ' 500 ' access.log | awk '{print $7}' | sort | uniq -c | sort -nr | head -n 10` identifies the top failing endpoints in seconds without crashing a text editor.",
        },
        {
          title: "Fixing SSH Key Permission Rejection",
          scenario: "SSH refuses a private key with `'UNPROTECTED PRIVATE KEY FILE'`. ",
          explanation: "Running `chmod 600 ~/.ssh/id_ed25519` restricts access strictly to the owner so SSH accepts it securely.",
        },
      ],
      syntaxBlock: `# Navigate, search, inspect logs, and check permissions
pwd && ls -la
grep -rn "DATABASE_URL" src/
tail -n 100 app.log | grep -i "error"
chmod 600 ~/.ssh/id_ed25519
ps aux | grep node`,
      syntaxLanguage: "bash",
      codeExamples: [
        {
          title: "Safe Bash Script Header & Health Probe",
          language: "bash",
          code: `#!/usr/bin/env bash
set -euo pipefail

URL="\${1:?Usage: check.sh <url>}"
code=$(curl -sS -o /dev/null -w "%{http_code}" "$URL")
echo "HTTP status: $code"
test "$code" -eq 200`,
          lineByLine: [
            { line: `set -euo pipefail`, explanation: "Exits immediately on command errors, unset variables, or failed piped commands." },
            { line: `URL="\${1:?Usage...}"`, explanation: "Requires argument 1 cleanly with a helpful error message if omitted." },
            { line: `curl -sS -o /dev/null -w "%{http_code}"`, explanation: "Discards body quietly while printing errors and the HTTP status code." },
            { line: `test "$code" -eq 200`, explanation: "Returns exit code `0` only if the service responded with HTTP 200." },
          ],
        },
      ],
      practicalDemo: "Create a scratch text file in your terminal and run `grep -c 'error' sample.txt` and `ls -la` to inspect permissions (`-rw-r--r--`).",
      commonMistakes: [
        {
          mistake: "Running `chmod 777` to 'fix' permission denied errors",
          why: "Grants every user on the system full read, write, and execute rights, opening serious security holes.",
          fix: "Check owner with `ls -la` and apply minimal rights (`644` files, `755` dirs/scripts, `600` private keys/secrets).",
        },
        {
          mistake: "Running `rm -rf` with unquoted or empty variables (`rm -rf $BUILD_DIR/`)",
          why: "If `$BUILD_DIR` is empty, it expands to `rm -rf /`, risking catastrophic deletion.",
          fix: "Preview targets with `ls` or `echo` first, quote variables, and enable `set -u` in scripts.",
        },
      ],
      debuggingGuidance: [
        "Append `2>&1` when piping commands whose diagnostic messages print to stderr (such as compiler errors).",
        "Use `command -v node` or `which python3` to verify *which* binary path the shell is executing when versions mismatch.",
      ],
      bestPractices: [
        "Double-quote variable expansions, chain dependent commands with `&&`, and use `set -euo pipefail` in Bash automation scripts.",
        "Use `less` instead of `cat` for large files so your terminal history is not flooded.",
      ],
      interviewQuestions: [
        {
          question: "What does `chmod 600 secret.pem` mean?",
          answer: "`6` (`4+2`) gives the file owner read and write permissions, while `0` gives group and others no permissions at all. It is standard for SSH private keys and sensitive config files.",
          difficulty: "Beginner",
        },
        {
          question: "Why do production Bash scripts include `set -euo pipefail`?",
          answer: "`-e` exits on non-zero command errors, `-u` treats unset variables as errors (preventing empty path bugs), and `-o pipefail` ensures a failure anywhere inside a piped chain reports non-zero instead of being masked by the last command.",
          difficulty: "Intermediate",
        },
      ],
      lessonSummary: "A focused set of Linux commands — filesystem navigation, `grep`, pipes, exit codes, POSIX permissions, and `curl` — unlocks rapid debugging across local dev, CI runners, Docker, and cloud servers.",
      practicePrompts: [
        "Write a single piped command that counts how many `.ts` files exist inside `src/`.",
        "Explain the difference between `>` (overwrite) and `>>` (append) redirection.",
      ],
      completionChecklist: [
        "I can navigate, search files with `grep`/`find`, and watch logs with `tail -f`",
        "I can read and set safe POSIX permissions without using `chmod 777`",
        "I can combine commands using pipes (`|`), redirection, and `&&`",
      ],
    },
    quiz: {
      slug: "quiz-linux-commands-developers",
      title: "Linux Commands for Developers",
      category: "Tools",
      questions: [
        {
          prompt: "Which `chmod` mode grants read+write only to the file owner and zero access to group or others?",
          options: [
            "777",
            "755",
            "644",
            "600",
          ],
          correctIdx: 3,
          explanation: "`6` = read (4) + write (2) for owner; `0` = none for group; `0` = none for others.",
          topicTag: "Permissions",
        },
        {
          prompt: "What does `cmd1 | cmd2` do in Bash?",
          options: [
            "Runs `cmd2` only if `cmd1` fails",
            "Sends stdout of `cmd1` directly into stdin of `cmd2`",
            "Overwrites `cmd1` with `cmd2`",
            "Runs both in isolated virtual machines",
          ],
          correctIdx: 1,
          explanation: "The pipe operator connects stdout of the left command to stdin of the right command.",
          topicTag: "Streams & Pipes",
        },
        {
          prompt: "In Unix/Linux shells, what exit code indicates a command succeeded?",
          options: [
            "200",
            "1",
            "0",
            "-1",
          ],
          correctIdx: 2,
          explanation: "Exit code `0` means success; any non-zero code (1–255) indicates an error.",
          topicTag: "Exit Codes",
        },
      ],
    },
    assignment: {
      title: "Build a Log Triage One-Liner & Health Check Script",
      prompt: "Create a sample `access.log` with 30 lines of mixed HTTP 200/404/500 entries, extract top failing endpoints via pipes, and write a safe Bash health check script using `set -euo pipefail`.",
      deliverables: [
        "Piped command listing count of each status code sorted descending",
        "`health.sh` accepting a URL argument and exiting `0` only on HTTP 200",
        "Permissions set to `chmod 755 health.sh`",
      ],
      rubric: [
        "No unquoted variable expansions in script",
        "Proper `set -euo pipefail` guard at top of script",
        "Accurate exit code returned for both 200 and failing URLs",
      ],
      estimatedMinutes: 35,
    },
  },
  {
    stageSlug: "stage-10-development-tools",
    courseSlug: "git-github-cli-tools",
    courseTitle: "Development Tools & Team Workflows",
    courseSubtitle: "VS Code, CLI/Linux, Git, GitHub, PRs, npm, Postman, DevTools & Agile/Scrum.",
    courseDescription: "Work like a professional software engineer collaborating safely inside a real development team.",
    courseLevel: "All Levels",
    courseIcon: "GitBranch",
    moduleSlug: "cli-api-debugging-agile",
    moduleTitle: "CLI, API Testing, DevTools & Agile",
    moduleDescription: "Build daily fluency in Linux commands, Postman, Chrome DevTools, and Scrum workflows.",
    slug: "postman-and-api-testing",
    title: "Postman and API Testing",
    summary: "Organize API collections, switch environments (`local` vs `staging`), write automated JavaScript response assertions, and run collections in CI without leaking secrets.",
    estimatedMinutes: 40,
    difficulty: "Beginner",
    prerequisites: ["how-the-internet-dns-http-work"],
    skillTags: ["Postman", "API Testing", "REST", "HTTP", "Tools"],
    references: [
      { label: "Postman Learning Center — Test Scripts", url: "https://learning.postman.com/docs/tests-and-scripts/write-scripts/test-scripts/", source: "Postman" },
      { label: "Postman Collections & Environments", url: "https://learning.postman.com/docs/sending-requests/variables/variables/", source: "Postman" },
    ],
    officialReferences: [
      { label: "Postman Learning Center — Test Scripts", url: "https://learning.postman.com/docs/tests-and-scripts/write-scripts/test-scripts/", source: "Postman", verification: "link only" },
      { label: "Postman Collections & Environments", url: "https://learning.postman.com/docs/sending-requests/variables/variables/", source: "Postman", verification: "link only" },
    ],
    content: {
      introduction: "Testing backend endpoints directly — isolated from React forms or mobile screens — immediately tells you whether a bug lives in the API or the UI. Postman lets you organize requests into reusable collections, swap environments cleanly, and assert response contracts automatically.",
      objectives: [
        "Organize REST requests into Collections using environment variables (`{{baseUrl}}`) and secret values safely",
        "Inspect HTTP status codes, headers, request bodies, and response times accurately",
        "Write Postman JavaScript test assertions (`pm.test`, `pm.expect`) to verify status, schema, and auth failures",
      ],
      whatIsConcept: "**API testing** sends HTTP requests (`GET`, `POST`, `PATCH`, `DELETE`) directly to your endpoints and verifies status codes, JSON structure, headers, error handling, and side effects — both interactively and automatically in CI (e.g., via Newman or Postman CLI).",
      whyImportant: "Reproducing API bugs in Postman takes seconds and creates a shareable contract teammates and QA engineers can rerun before every release.",
      whereUsed: "Local backend development, frontend-backend contract handoffs, regression testing suites, and third-party webhook/API debugging.",
      beginnerExplanation: "Think of Postman like a smart remote control for your backend server. Instead of hardcoding `http://localhost:3000` in 30 requests, save it once as `{{baseUrl}}`. Switch the dropdown from **Local** to **Staging** and all 30 requests immediately point to the staging server.",
      intermediateExplanation: "Always store API keys and bearer tokens inside Postman **secret** environment variables (Current Value, never committed to shared JSON exports or Git!). Chain workflows cleanly using post-response scripts — e.g., saving `res.id` into a collection variable `{{createdTaskId}}` so subsequent `GET`, `PATCH`, and `DELETE` requests clean up after themselves.",
      advancedExplanation: "Test **negative and boundary cases**, not just `200 OK`: send missing required fields (`400`), expired/missing tokens (`401`), cross-user resource IDs (`403`), and unknown IDs (`404`). Export sanitized collections (zero secrets!) into your repository and run them in GitHub Actions with `newman` or Postman CLI against a fresh test database.",
      terminology: [
        { term: "Collection", definition: "Organized folder of saved API requests, shared auth rules, variables, and automated test scripts." },
        { term: "Environment Variable", definition: "Key-value setting (like `baseUrl`) allowing one collection to target `local`, `staging`, or `prod` cleanly." },
        { term: "Post-response Script", definition: "JavaScript snippet executed right after a response arrives to run assertions or capture variables (`pm.environment.set`)." },
        { term: "Newman / CLI Runner", definition: "Command-line runner that executes Postman collections automatically inside CI/CD pipelines." },
      ],
      diagramSvgType: "flow",
      diagramTitle: "Automated API Test Sequence",
      diagramCaption: "Create → read → update → assert negative auth → clean up so tests remain repeatable.",
      diagramNodes: [
        { label: "Env Variables", sublabel: "{{baseUrl}} + secrets", tone: "slate" },
        { label: "Send Request", sublabel: "Headers + JSON body", tone: "blue" },
        { label: "pm.test Checks", sublabel: "Status, schema, latency", tone: "cyan" },
        { label: "Chain / Cleanup", sublabel: "Save ID & DELETE test row", tone: "emerald" },
      ],
      realWorldExamples: [
        {
          title: "Backend vs Frontend Bug Isolation",
          scenario: "A React dashboard shows 'Failed to save profile' when clicking Submit.",
          explanation: "Replaying the exact `PATCH /api/profile` request in Postman reveals `400: bio exceeds 160 characters` — proving the API worked as designed and the UI missed displaying the error message.",
        },
        {
          title: "Automated Auth Regression Suite",
          scenario: "A refactor accidentally removed `requireAuth` middleware from `DELETE /api/notes/:id`.",
          explanation: "A Postman collection test sending an unauthenticated `DELETE` and asserting `401` catches the security regression in CI before merging.",
        },
      ],
      syntaxBlock: `// Postman Post-response test script for POST /api/notes
pm.test("returns 201 Created", () => {
  pm.response.to.have.status(201);
});

pm.test("returns JSON with id and title", () => {
  const json = pm.response.json();
  pm.expect(json).to.have.property("id");
  pm.expect(json.title).to.eql("Ship v1");
  pm.collectionVariables.set("noteId", json.id);
});`,
      syntaxLanguage: "javascript",
      codeExamples: [
        {
          title: "Negative Test: Verifying Protected Endpoint Returns 401",
          language: "javascript",
          code: `pm.test("unauthenticated request is rejected with 401", () => {
  pm.response.to.have.status(401);
});

pm.test("response does not leak stack traces", () => {
  const body = pm.response.text();
  pm.expect(body).to.not.include("node_modules");
  pm.expect(body).to.not.include("at Object.");
});`,
          lineByLine: [
            { line: `pm.response.to.have.status(401)`, explanation: "Confirms auth middleware guards the route when credentials are omitted." },
            { line: `pm.expect(body).to.not.include(...)`, explanation: "Ensures internal stack traces or filesystem paths never leak in error JSON." },
          ],
        },
      ],
      practicalDemo: "Build a 4-request folder (`POST` → `GET` → `PATCH` → `DELETE`) using `{{baseUrl}}` and `{{noteId}}`, then click **Run Collection** to watch every assertion pass green.",
      commonMistakes: [
        {
          mistake: "Hardcoding real production API keys or bearer tokens in exported Postman JSON committed to Git",
          why: "Exposes live credentials to everyone with repo access and automated secret scanners.",
          fix: "Mark tokens as Secret / Current Value only, export sanitized templates, and inject real test keys via CI secrets.",
        },
        {
          mistake: "Testing only happy-path `200`/`201` requests and never sending malformed JSON or missing auth",
          why: "Leaves validation errors, `401`/`403` gaps, and 500 stack-trace leaks undiscovered until users hit them.",
          fix: "Include explicit negative tests (`400`, `401`, `403`, `404`) for every resource collection.",
        },
      ],
      debuggingGuidance: [
        "Open the **Postman Console** to inspect the exact raw HTTP request (resolved `{{variables}}`, headers, cookies) and server response.",
        "If `POST` JSON fails to parse on Express, double-check that the `Content-Type: application/json` header is enabled.",
      ],
      bestPractices: [
        "Use `{{baseUrl}}` environments, add `pm.test` assertions covering status + body shape + auth errors, and delete created test records at the end of runs.",
        "Commit sanitized collection/environment template files so every teammate can test endpoints identically.",
      ],
      interviewQuestions: [
        {
          question: "How do you avoid committing secrets when sharing a Postman collection in Git?",
          answer: "Use environment variables with type `secret` (stored only in local Current Value, leaving Initial Value blank). Export only the collection structure and blank variable placeholders; inject actual test tokens via CI environment secrets.",
          difficulty: "Beginner",
        },
        {
          question: "What categories of tests should every REST API collection cover?",
          answer: "Happy-path CRUD lifecycle (200/201/204), response schema & header checks (`Content-Type`), input validation errors (400/422), authentication failure (401), authorization/ownership checks (403), missing resource handling (404), and verifying no stack traces leak.",
          difficulty: "Intermediate",
        },
      ],
      lessonSummary: "Postman accelerates API debugging and regression testing via environment variables, secret hygiene, chained `pm.test` assertions, and negative security checks runnable in CI.",
      practicePrompts: [
        "Write a `pm.test` snippet checking that a list response is an array and finishes in under 500 ms.",
        "List 4 negative test requests you would add for `PATCH /api/orders/:id`.",
      ],
      completionChecklist: [
        "I use `{{baseUrl}}` environment variables without hardcoding hosts or secrets",
        "I write `pm.test` assertions covering status codes, response fields, and auth failures",
        "I inspect raw HTTP traffic in the Postman Console when debugging headers/JSON",
      ],
    },
    quiz: {
      slug: "quiz-postman-api-testing",
      title: "Postman & API Testing",
      category: "Tools",
      questions: [
        {
          prompt: "Why use `{{baseUrl}}` in a Postman Environment instead of hardcoding `http://localhost:3000` in every request?",
          options: [
            "It bypasses HTTPS certificate checks",
            "It lets you switch the entire collection between local, staging, and test hosts instantly",
            "It encrypts JSON bodies automatically",
            "It speeds up DNS resolution",
          ],
          correctIdx: 1,
          explanation: "Environment variables decouple request paths from specific servers so one collection runs everywhere.",
          topicTag: "Environments",
        },
        {
          prompt: "Where should sensitive test bearer tokens live so they are not leaked when exporting a Postman environment to Git?",
          options: [
            "Hardcoded inside the URL query string",
            "In the exported Initial Value field",
            "In local Current Value marked as `secret` (or injected via CI secret at runtime)",
            "In request description text",
          ],
          correctIdx: 2,
          explanation: "Keeping Initial Value empty and using Secret/Current Value (or CI env vars) prevents committing live secrets.",
          topicTag: "Security",
        },
        {
          prompt: "Which `pm.test` assertion checks that an endpoint returned HTTP 201 Created?",
          options: [
            "pm.response.to.have.status(201)",
            "pm.request.status === 201",
            "pm.expect(url).to.be(201)",
            "pm.status.assert(201)",
          ],
          correctIdx: 0,
          explanation: "`pm.response.to.have.status(201)` is Postman's Chai-based status assertion helper.",
          topicTag: "Assertions",
        },
      ],
    },
    assignment: {
      title: "Build a 5-Test Postman Collection",
      prompt: "Create a Postman collection targeting any local REST API (e.g., `/api/notes` or JSONPlaceholder) with `{{baseUrl}}`, CRUD chaining, latency check (`< 1000ms`), and at least one negative test (`404` or `401`).",
      deliverables: [
        "Exported sanitized collection JSON (zero secrets)",
        "Environment template with empty Initial Values",
        "Screenshot or CLI output showing all `pm.test` assertions passing",
      ],
      rubric: [
        "All requests use `{{baseUrl}}` variable",
        "Post-response scripts verify both status codes and JSON properties",
        "No credentials embedded in exported files",
      ],
      estimatedMinutes: 40,
    },
  },
  {
    stageSlug: "stage-10-development-tools",
    courseSlug: "git-github-cli-tools",
    courseTitle: "Development Tools & Team Workflows",
    courseSubtitle: "VS Code, CLI/Linux, Git, GitHub, PRs, npm, Postman, DevTools & Agile/Scrum.",
    courseDescription: "Work like a professional software engineer collaborating safely inside a real development team.",
    courseLevel: "All Levels",
    courseIcon: "GitBranch",
    moduleSlug: "cli-api-debugging-agile",
    moduleTitle: "CLI, API Testing, DevTools & Agile",
    moduleDescription: "Build daily fluency in Linux commands, Postman, Chrome DevTools, and Scrum workflows.",
    slug: "chrome-devtools-network-debugging",
    title: "Chrome DevTools and Network Debugging",
    summary: "Diagnose failing requests, CORS errors, cookie flags, slow waterfalls, console exceptions, and layout/state bugs directly inside Chrome DevTools.",
    estimatedMinutes: 40,
    difficulty: "Beginner",
    prerequisites: ["how-the-internet-dns-http-work"],
    skillTags: ["Chrome DevTools", "Network", "Debugging", "CORS", "Frontend"],
    references: [
      { label: "Chrome DevTools Documentation", url: "https://developer.chrome.com/docs/devtools/", source: "Chrome" },
      { label: "Inspect Network Activity — Chrome DevTools", url: "https://developer.chrome.com/docs/devtools/network/", source: "Chrome" },
    ],
    officialReferences: [
      { label: "Chrome DevTools Documentation", url: "https://developer.chrome.com/docs/devtools/", source: "Chrome", verification: "link only" },
      { label: "Inspect Network Activity — Chrome DevTools", url: "https://developer.chrome.com/docs/devtools/network/", source: "Chrome", verification: "link only" },
    ],
    content: {
      introduction: "Staring at code guessing why a button does nothing or why a page loads slowly wastes hours. Chrome DevTools lets you observe the exact HTTP requests, response payloads, cookie flags, timing waterfalls, runtime exceptions, and breakpoints live inside the browser.",
      objectives: [
        "Filter Network requests by `Fetch/XHR`, inspect Headers/Payload/Preview/Timing, and use `Preserve log`",
        "Debug CORS errors, missing `HttpOnly` cookies, `4xx`/`5xx` API failures, and slow sequential waterfalls",
        "Use Console, Sources breakpoints, and Application storage inspection to pinpoint root causes quickly",
      ],
      whatIsConcept: "**Chrome DevTools** is the built-in browser suite for inspecting DOM/CSS (**Elements**), runtime errors (**Console**), JS debugging (**Sources**), HTTP traffic (**Network**), storage/cookies (**Application**), and speed (**Performance / Lighthouse**).",
      whyImportant: "Every frontend and full-stack developer uses DevTools dozens of times a day to separate client bugs from server bugs in seconds.",
      whereUsed: "Debugging React/Next.js fetches, auth cookies, CORS preflights, API latency, mobile viewport layouts, and production regressions.",
      beginnerExplanation: "When a web page misbehaves, check two tabs first:\n1. **Console** — shows red JavaScript crashes and CORS warnings.\n2. **Network** (filtered to **Fetch/XHR**) — shows every API call the page made, whether it returned green `200` or red `401`/`404`/`500`, what data you *sent* (**Payload**), and what the server *returned* (**Response**).",
      intermediateExplanation: "Enable **Preserve log** before clicking login/submit buttons that trigger redirects — otherwise DevTools clears the exact request you wanted to inspect! Right-click any failing request → **Copy → Copy as cURL** to replay it from your terminal or import it into Postman. Check the **Timing** waterfall: long *Waiting for server response (TTFB)* points to slow backend/SQL; stacked stair-step bars point to unnecessary sequential `await fetch()` waterfalls that can run in parallel via `Promise.all`.",
      advancedExplanation: "Use **Disable cache** and **Throttling** (e.g., Slow 4G) to reproduce real mobile user latency. Inspect **Application → Cookies** to verify `HttpOnly`, `Secure`, `SameSite`, `Domain`, and `Path` flags directly (remember `HttpOnly` cookies will not appear in `document.cookie`, yet DevTools shows them clearly!). Use **Sources → Conditional Breakpoints** and **Pause on uncaught exceptions** instead of scattering temporary `console.log` statements everywhere.",
      terminology: [
        { term: "TTFB (Time to First Byte)", definition: "Time elapsed between sending a request and receiving the very first byte of the server's response — reveals backend/DB latency." },
        { term: "CORS Preflight (`OPTIONS`)", definition: "Automatic browser probe checking whether a cross-origin API permits a custom header, method, or credentials." },
        { term: "Preserve Log", definition: "Network option keeping requests visible across page navigations and redirects." },
        { term: "Waterfall", definition: "Visual timeline showing requests executing in parallel vs waiting sequentially behind one another." },
      ],
      diagramSvgType: "flow",
      diagramTitle: "Network Tab Triage Workflow",
      diagramCaption: "Confirm the exact failing request, inspect sent payload and response body, then isolate client vs server.",
      diagramNodes: [
        { label: "Filter Fetch/XHR", sublabel: "Enable Preserve log", tone: "slate" },
        { label: "Check Status", sublabel: "401 / 403 / 404 / 500", tone: "purple" },
        { label: "Payload & Headers", sublabel: "Cookies, CORS, JSON", tone: "cyan" },
        { label: "Copy as cURL", sublabel: "Replay or fix source", tone: "emerald" },
      ],
      realWorldExamples: [
        {
          title: "Tracking Down a Missing Session Cookie",
          scenario: "Login returns `200 OK`, yet the very next `/api/me` request returns `401 Unauthorized`.",
          explanation: "Checking Network → `login` → Response Headers shows `Set-Cookie: ...; Secure`, while the local site ran on plain `http://localhost` with a mismatched domain/SameSite flag — explaining immediately why the cookie wasn't attached.",
        },
        {
          title: "Eliminating a 3-Second Loading Waterfall",
          scenario: "A dashboard loads slowly despite each API taking only 400 ms.",
          explanation: "The Network Timing waterfall shows 6 API requests stacked one after another instead of overlapping; switching to `Promise.all` runs them concurrently and slashes load time sharply.",
        },
      ],
      syntaxBlock: `// DevTools workflow shortcut: replay a failing API request directly in terminal
// (Right-click request in Network tab -> Copy -> Copy as cURL)
curl 'http://localhost:3000/api/notes' \\
  -H 'content-type: application/json' \\
  --data-raw '{"title":"Debug test"}'`,
      syntaxLanguage: "bash",
      codeExamples: [
        {
          title: "Quick Console Helpers Inside Chrome DevTools",
          language: "javascript",
          code: `// Inspect a selected DOM node ($0) and table-format fetched JSON
console.table(await fetch("/api/courses").then((r) => r.json()));
getEventListeners($0); // DevTools Console utility: shows attached click/submit handlers`,
          lineByLine: [
            { line: `console.table(...)`, explanation: "Renders arrays of API objects as a clean sortable table in the Console." },
            { line: `$0`, explanation: "Special DevTools reference pointing to the element currently selected in the Elements tab." },
            { line: `getEventListeners($0)`, explanation: "Lists active event listeners on that DOM node without hunting through source files." },
          ],
        },
      ],
      practicalDemo: "Open DevTools (`F12` or `Ctrl+Shift+I`), switch to **Network → Fetch/XHR**, check **Disable cache**, refresh any web app, and inspect the Timing breakdown of the slowest API call.",
      commonMistakes: [
        {
          mistake: "Forgetting to enable `Preserve log` when debugging login redirects or form submissions",
          why: "DevTools wipes previous requests as soon as navigation completes, hiding the `401` or `500` that caused the redirect.",
          fix: "Check **Preserve log** before reproducing any redirect or reload flow.",
        },
        {
          mistake: "Assuming a red CORS error in the Console is a frontend `fetch()` syntax bug",
          why: "CORS headers (`Access-Control-Allow-Origin`, `Access-Control-Allow-Credentials`) must be returned by the **server** (or reverse proxy), not fixed with random browser flags.",
          fix: "Inspect the failed `OPTIONS` / response headers and update the backend CORS allow-list properly.",
        },
      ],
      debuggingGuidance: [
        "When an API fails with `400`/`422`, always compare the exact **Payload** tab JSON keys and types against the backend validation schema.",
        "Use **Initiator** column in the Network tab to jump straight to the line of JavaScript/React code that triggered a duplicate or unwanted API call.",
      ],
      bestPractices: [
        "Triage in order: Console errors → Network status & Payload/Response → Cookie/CORS headers → Sources breakpoint.",
        "Test critical screens under Slow 4G throttling and mobile viewport emulation before opening a Pull Request.",
      ],
      interviewQuestions: [
        {
          question: "How do you investigate a `POST /api/login` that succeeds yet leaves the user logged out after redirect?",
          answer: "Enable `Preserve log` in the Network tab, inspect the `login` response's `Set-Cookie` header (`Domain`, `Path`, `Secure`, `SameSite`, `Expires`), check **Application → Cookies** to confirm storage, and inspect the subsequent `/api/me` request headers to see whether the browser sent the cookie.",
          difficulty: "Intermediate",
        },
        {
          question: "What does a high TTFB (Time to First Byte) in the Network Timing tab tell you?",
          answer: "The browser already sent the request quickly and is waiting for the server to compute the response — pointing to slow backend logic, unindexed database queries, cold starts, or upstream API calls rather than large image/JS downloads.",
          difficulty: "Beginner",
        },
      ],
      lessonSummary: "Chrome DevTools turns browser debugging into evidence: use Console + Network (`Fetch/XHR`, `Preserve log`, Timing, `Copy as cURL`), Application cookies, and Sources breakpoints to isolate bugs rapidly.",
      practicePrompts: [
        "Find the `Initiator` and `TTFB` of the largest Fetch/XHR request on your favorite web app using DevTools.",
        "Explain what the difference between `(disk cache)`, `(memory cache)`, and `200` status tells you in the Network `Size` column.",
      ],
      completionChecklist: [
        "I can filter Fetch/XHR requests, enable `Preserve log`, and read Payload/Response/Timing tabs",
        "I know how to diagnose CORS preflight failures and missing cookie flags",
        "I can copy a failing request as cURL and locate its JS `Initiator`",
      ],
    },
    quiz: {
      slug: "quiz-chrome-devtools-network",
      title: "Chrome DevTools & Network Debugging",
      category: "Tools",
      questions: [
        {
          prompt: "Which Network tab option stops DevTools from clearing failing requests when a login form redirects?",
          options: [
            "Invert match",
            "Preserve log",
            "Throttle CPU",
            "Override headers",
          ],
          correctIdx: 1,
          explanation: "`Preserve log` retains network entries across page navigations and redirects.",
          topicTag: "Network Tab",
        },
        {
          prompt: "A `GET /api/orders` call shows 2.1 s of `Waiting for server response (TTFB)` and only 3 ms downloading content. Where is the bottleneck most likely?",
          options: [
            "The user's monitor refresh rate",
            "Server-side code, slow SQL query, or upstream API call",
            "CSS bundle size",
            "Favicon resolution",
          ],
          correctIdx: 1,
          explanation: "High TTFB means the server took a long time before sending back the first byte of the response.",
          topicTag: "Performance",
        },
        {
          prompt: "Can client-side JavaScript (`document.cookie`) read a session cookie flagged `HttpOnly`?",
          options: [
            "Yes, always",
            "No — JavaScript cannot read it, though DevTools Application tab still displays it for debugging",
            "Only during `OPTIONS` requests",
            "Yes, if CORS is `*`",
          ],
          correctIdx: 1,
          explanation: "`HttpOnly` blocks JS access to protect tokens from XSS while still showing the cookie in DevTools.",
          topicTag: "Cookies & Auth",
        },
      ],
    },
    assignment: {
      title: "DevTools Investigation Report",
      prompt: "Pick any local or public web app, open Chrome DevTools Network + Application tabs, and document 3 API requests: status, TTFB, download size, initiator file, and one optimization or caching observation.",
      deliverables: [
        "Table summarizing 3 observed Fetch/XHR requests with timing metrics",
        "Brief check of cookies/headers (`HttpOnly`, `SameSite`, `Cache-Control`)",
        "One actionable performance or debugging insight found from the waterfall",
      ],
      rubric: [
        "Accurate distinction between TTFB (server wait) and download time",
        "Proper use of `Fetch/XHR` filter and `Preserve log`",
        "Clear explanation of request initiator and caching header",
      ],
      estimatedMinutes: 35,
    },
  },
  {
    stageSlug: "stage-10-development-tools",
    courseSlug: "git-github-cli-tools",
    courseTitle: "Development Tools & Team Workflows",
    courseSubtitle: "VS Code, CLI/Linux, Git, GitHub, PRs, npm, Postman, DevTools & Agile/Scrum.",
    courseDescription: "Work like a professional software engineer collaborating safely inside a real development team.",
    courseLevel: "All Levels",
    courseIcon: "GitBranch",
    moduleSlug: "cli-api-debugging-agile",
    moduleTitle: "CLI, API Testing, DevTools & Agile",
    moduleDescription: "Build daily fluency in Linux commands, Postman, Chrome DevTools, and Scrum workflows.",
    slug: "agile-and-scrum-workflows",
    title: "Agile and Scrum",
    summary: "Understand Agile values, Scrum roles (Product Owner, Scrum Master, Developers), Sprint events, user stories with acceptance criteria, and practical kanban/board hygiene.",
    estimatedMinutes: 35,
    difficulty: "Beginner",
    prerequisites: ["git-github-and-team-workflows"],
    skillTags: ["Agile", "Scrum", "Kanban", "Collaboration", "SDLC"],
    references: [
      { label: "The Official Scrum Guide", url: "https://scrumguides.org/scrum-guide.html", source: "Scrum.org" },
      { label: "Manifesto for Agile Software Development", url: "https://agilemanifesto.org/", source: "Agile Manifesto" },
    ],
    officialReferences: [
      { label: "The Official Scrum Guide", url: "https://scrumguides.org/scrum-guide.html", source: "Scrum.org", verification: "link only" },
      { label: "Manifesto for Agile Software Development", url: "https://agilemanifesto.org/", source: "Agile Manifesto", verification: "link only" },
    ],
    content: {
      introduction: "Writing great code alone is rarely enough — real products are shipped by cross-functional teams balancing changing user needs, technical debt, and deadlines. Agile and Scrum give teams a lightweight rhythm to deliver working software continuously instead of gambling on a single huge launch.",
      objectives: [
        "Explain the three Scrum accountabilities (Product Owner, Scrum Master, Developers) accurately per the Scrum Guide",
        "Walk through the five Scrum events: Sprint, Sprint Planning, Daily Scrum, Sprint Review, and Sprint Retrospective",
        "Write clear, testable User Stories with unambiguous Acceptance Criteria and a shared Definition of Done",
      ],
      whatIsConcept: "**Agile** is a mindset emphasizing short feedback loops, working software, and adapting to change. **Scrum** is a lightweight framework implementing Agile through fixed-length **Sprints** (typically 1–4 weeks, one month or less), prioritized backlogs, and empirical inspection/adaptation.",
      whyImportant: "Every engineering standup, ticket tracker (Jira/Linear/GitHub Projects), and behavioral interview expects you to communicate progress, blockers, and scope trade-offs fluently.",
      whereUsed: "Product startups, enterprise software teams, SaaS companies, agencies, and remote global engineering squads.",
      beginnerExplanation: "Instead of building a whole house in secret for 12 months and hoping the buyer likes it, **Scrum** builds usable, inspected pieces every 2 weeks (**Sprint**):\n- **Product Owner** decides *what* matters most next.\n- **Developers** decide *how* to build it cleanly.\n- **Scrum Master** helps the team follow Scrum effectively and remove roadblocks.\n- Every day has a quick 15-minute **Daily Scrum** to sync plans and flag blockers.",
      intermediateExplanation: "Break work into **vertical slices** (small end-to-end user value like 'user can reset password') rather than giant technical silos ('build entire database'). Pair every ticket with concrete **Acceptance Criteria** (often `Given / When / Then`) so developers and QA agree on what 'working' means before coding starts. Separate **Sprint Review** (inspect the working product increment with stakeholders) from **Sprint Retrospective** (inspect *how the team worked* to improve next sprint).",
      advancedExplanation: "According to the Scrum Guide, **story points are optional** and never a performance metric comparing individuals! Velocity is purely a forecasting aid for a single team's planning. Keep work-in-progress (WIP) low — finishing 3 tickets cleanly beats leaving 10 half-merged PRs open at Sprint end. Combine Scrum rituals with engineering discipline: small PRs, CI gates, automated tests, and explicit **Definition of Done (DoD)** (tests passing, reviewed, deployed to staging, accessible).",
      terminology: [
        { term: "Sprint", definition: "Fixed time-box of one month or less (commonly 2 weeks) producing a usable, potentially releasable Increment." },
        { term: "Daily Scrum", definition: "15-minute event for Developers to inspect progress toward the Sprint Goal and adapt the day's plan — not a status report to management." },
        { term: "Definition of Done (DoD)", definition: "Shared quality checklist every Increment must satisfy (e.g., code reviewed, automated tests passing, docs updated)." },
        { term: "Retrospective", definition: "End-of-sprint team meeting focused on improving collaboration, tools, and engineering processes in the next sprint." },
      ],
      diagramSvgType: "cycle",
      diagramTitle: "Scrum Sprint Cycle",
      diagramCaption: "Plan a realistic Sprint Goal, sync daily, ship a working Increment, review with users, and improve the process.",
      diagramNodes: [
        { label: "Sprint Planning", sublabel: "Goal + Backlog items", tone: "blue" },
        { label: "Daily Scrum", sublabel: "15-min dev sync", tone: "cyan" },
        { label: "Sprint Review", sublabel: "Demo working increment", tone: "emerald" },
        { label: "Retrospective", sublabel: "Process improvements", tone: "purple" },
      ],
      realWorldExamples: [
        {
          title: "Turning a Vague Ticket Into a Clear Story",
          scenario: "A Jira ticket says only: 'Add search feature.'",
          explanation: "Refining it with Acceptance Criteria (`Given 50 courses, when user types \"sql\", matching titles render in <300ms; empty state shows helpful prompt`) eliminates guesswork and endless rework during code review.",
        },
        {
          title: "Raising a Blocker Early in Daily Scrum",
          scenario: "A developer lacks staging API credentials on Day 2 of a 10-day sprint.",
          explanation: "Speaking up immediately ('I'm blocked on staging keys for task #142; can someone pair after standup?') prevents discovering the stall on Day 9.",
        },
      ],
      syntaxBlock: `# Well-structured User Story + Acceptance Criteria
Title: Filter tasks by status

As a signed-in user,
I want to filter my tasks by "Open" or "Completed",
so that I can focus on pending work quickly.

Acceptance Criteria (Given / When / Then):
- Given I have open and completed tasks
  When I select "Open"
  Then only incomplete tasks owned by me are displayed
- Given no tasks match the filter
  Then an empty-state message is shown with a "Clear filter" button`,
      syntaxLanguage: "text",
      codeExamples: [
        {
          title: "Crisp Daily Scrum Update Template",
          language: "text",
          code: `Yesterday: Completed /api/notes Zod validation and opened PR #42.
Today: Addressing review feedback and adding Vitest error-path tests.
Blockers: Waiting on staging DB env var from DevOps (needed before E2E run).`,
          lineByLine: [
            { line: `Yesterday: ... PR #42`, explanation: "Highlights concrete finished progress linked to verifiable work." },
            { line: `Today: ... Vitest ...`, explanation: "States focused next step toward the Sprint Goal." },
            { line: `Blockers: ...`, explanation: "Flags dependencies early so teammates can unblock immediately." },
          ],
        },
      ],
      practicalDemo: "Take your current personal project and create 5 backlog tickets on GitHub Projects with a concise title, Acceptance Criteria, and a shared Definition of Done.",
      commonMistakes: [
        {
          mistake: "Treating Daily Scrum as a long status meeting reporting upward to managers",
          why: "Turns a focused 15-minute planning sync into a slow monologue nobody listens to.",
          fix: "Keep updates crisp, focus on the Sprint Goal and handoffs, and move deep technical debates to a parking-lot follow-up.",
        },
        {
          mistake: "Skipping Sprint Retrospectives or leaving tickets ambiguous without Acceptance Criteria",
          why: "Teams repeat the same bottlenecks sprint after sprint and argue about whether features are 'finished'.",
          fix: "Define testable Acceptance Criteria upfront and commit to 1–2 concrete process improvements each retrospective.",
        },
      ],
      debuggingGuidance: [
        "If stories constantly spill across sprints, slice them smaller — aim for tickets completable in 1–2 days including tests and review.",
        "If PRs sit waiting for days, check team WIP limits and prioritize reviewing teammates' PRs before starting brand-new tickets.",
      ],
      bestPractices: [
        "Align every sprint around one clear Sprint Goal, keep tickets vertically sliced, and pair clear Acceptance Criteria with a strict Definition of Done.",
        "Communicate blockers early, write helpful PR descriptions linking the ticket, and treat Retrospectives as blameless improvement time.",
      ],
      interviewQuestions: [
        {
          question: "What is the difference between a Sprint Review and a Sprint Retrospective?",
          answer: "A **Sprint Review** inspects the *product* — demonstrating the working Increment to stakeholders and gathering feedback to adapt the Product Backlog. A **Sprint Retrospective** inspects the *process and teamwork* — identifying what went well, what hurt delivery, and concrete improvements for the next Sprint.",
          difficulty: "Beginner",
        },
        {
          question: "What makes a good Definition of Done (DoD) for a software engineering team?",
          answer: "A shared, objective checklist confirming real quality — e.g., Acceptance Criteria met, code peer-reviewed via PR, unit/integration tests passing in CI, no new lint/type errors, responsive/accessible UI checked, and documentation or migrations verified.",
          difficulty: "Beginner",
        },
      ],
      lessonSummary: "Agile and Scrum align teams around short Sprints, clear accountabilities (Product Owner, Scrum Master, Developers), Daily Scrum syncing, testable Acceptance Criteria, a shared Definition of Done, and blameless Retrospectives.",
      practicePrompts: [
        "Write a User Story with 3 Given/When/Then acceptance criteria for a 'Forgot Password' flow.",
        "Draft a concise 5-item Definition of Done for a full-stack web repository.",
      ],
      completionChecklist: [
        "I know the three Scrum accountabilities and five core events",
        "I can write a testable User Story with Given/When/Then Acceptance Criteria",
        "I understand Sprint Review vs Sprint Retrospective and Definition of Done",
      ],
    },
    quiz: {
      slug: "quiz-agile-scrum-workflows",
      title: "Agile & Scrum Workflows",
      category: "Tools",
      questions: [
        {
          prompt: "Which Scrum event focuses on inspecting *how the team works together* and improving processes for the next sprint?",
          options: [
            "Daily Scrum",
            "Sprint Review",
            "Sprint Retrospective",
            "Backlog Grooming",
          ],
          correctIdx: 2,
          explanation: "The Sprint Retrospective focuses on team process, collaboration, and tooling improvements.",
          topicTag: "Scrum Events",
        },
        {
          prompt: "Who is accountable for maximizing the value of the product and ordering the Product Backlog?",
          options: [
            "Product Owner",
            "Scrum Master",
            "QA Intern",
            "Database Admin",
          ],
          correctIdx: 0,
          explanation: "Per the Scrum Guide, the Product Owner manages and orders the Product Backlog to maximize product value.",
          topicTag: "Scrum Roles",
        },
        {
          prompt: "What is the recommended maximum duration of a Daily Scrum?",
          options: [
            "5 minutes",
            "15 minutes",
            "60 minutes",
            "Half a day",
          ],
          correctIdx: 1,
          explanation: "The Daily Scrum is time-boxed to 15 minutes so Developers quickly inspect progress and adapt their daily plan.",
          topicTag: "Scrum Events",
        },
      ],
    },
    assignment: {
      title: "Plan a Mini 1-Week Feature Sprint",
      prompt: "Create a mock 1-week Sprint plan for adding 'Bookmarks & Search' to a learning app: define 1 Sprint Goal, 3 vertical-slice User Stories with Acceptance Criteria, and a 5-point Definition of Done.",
      deliverables: [
        "Clear Sprint Goal statement",
        "3 User Stories with Given/When/Then Acceptance Criteria",
        "Shared Definition of Done checklist covering tests, PR review, and security",
      ],
      rubric: [
        "Stories deliver end-to-end user value (vertical slices)",
        "Acceptance Criteria are objectively testable",
        "Definition of Done covers CI/tests and code review",
      ],
      estimatedMinutes: 30,
    },
  },

  // =========================================================================
  // STAGE 11 — SOFTWARE TESTING (2 lessons)
  // =========================================================================
  {
    stageSlug: "stage-11-software-testing",
    courseSlug: "automated-testing-qa",
    courseTitle: "Software Testing & Quality Assurance",
    courseSubtitle: "Unit, integration, and E2E testing with Vitest, Jest, Playwright & TDD.",
    courseDescription: "Catch regressions before users do and ship refactors with complete confidence.",
    courseLevel: "Intermediate",
    courseIcon: "ShieldCheck",
    moduleSlug: "e2e-and-tdd-strategies",
    moduleTitle: "End-to-End Testing & TDD Strategies",
    moduleDescription: "Automate resilient browser flows with Playwright and design cleaner code through TDD.",
    slug: "playwright-e2e-testing",
    title: "Playwright End-to-End Testing",
    summary: "Write reliable, flake-free browser tests with Playwright using role-based locators, auto-waiting web-first assertions, isolated browser contexts, and Trace Viewer.",
    estimatedMinutes: 50,
    difficulty: "Intermediate",
    prerequisites: ["automated-testing-vitest-playwright"],
    skillTags: ["Playwright", "E2E Testing", "QA", "Browser Automation", "CI"],
    references: [
      { label: "Playwright Best Practices", url: "https://playwright.dev/docs/best-practices", source: "Playwright" },
      { label: "Playwright Locators & Assertions", url: "https://playwright.dev/docs/locators", source: "Playwright" },
    ],
    officialReferences: [
      { label: "Playwright Best Practices", url: "https://playwright.dev/docs/best-practices", source: "Playwright", verification: "link only" },
      { label: "Playwright Locators & Assertions", url: "https://playwright.dev/docs/locators", source: "Playwright", verification: "link only" },
    ],
    content: {
      introduction: "Unit tests verify functions in isolation, but real users click buttons, submit forms, follow redirects, and rely on cookies across real browsers. Playwright runs fast, isolated Chromium, Firefox, and WebKit tests with built-in auto-waiting and rich failure traces.",
      objectives: [
        "Select elements resiliently using user-facing locators (`getByRole`, `getByLabel`, `getByText`) over brittle CSS/XPath selectors",
        "Use web-first auto-retrying assertions (`await expect(locator).toBeVisible()`) instead of hard sleeps (`waitForTimeout`)",
        "Debug CI failures rapidly using Playwright Trace Viewer, isolated test contexts, and auth storage state reuse",
      ],
      whatIsConcept: "**Playwright** automates real browser engines across isolated **BrowserContexts** (equivalent to fresh incognito profiles created in milliseconds). Its **actionability checks** and **web-first assertions** automatically wait until elements are visible, enabled, and stable before interacting or asserting.",
      whyImportant: "One solid Playwright suite covering login, checkout, and core mutations catches broken builds, bad redirects, and broken API integrations before deployment.",
      whereUsed: "Critical user-journey verification in CI/CD pipelines across SaaS, e-commerce, fintech, and full-stack Next.js/React apps.",
      beginnerExplanation: "Write Playwright tests the way a *human* uses your page:\n- Find the email input with `page.getByLabel('Email')` instead of `div > input:nth-child(2)`.\n- Click the submit button with `page.getByRole('button', { name: 'Sign in' })`.\n- Check the result with `await expect(page.getByText('Dashboard')).toBeVisible()` — Playwright politely waits until it appears without needing `sleep(3000)`.",
      intermediateExplanation: "Keep every test **independent** (each test gets a fresh BrowserContext with clean cookies/localStorage — never rely on Test 1 leaving data for Test 2). Seed test data via API or database helper before visiting the page, or reuse authenticated cookies via `storageState` for non-auth specs so suites stay fast. Always configure `trace: 'on-first-retry'` in `playwright.config.ts` to capture DOM snapshots, console logs, and network traffic automatically on CI flakes.",
      advancedExplanation: "Avoid testing third-party services directly — mock unstable external APIs (e.g., Stripe webhooks/weather feeds) with `page.route()` while keeping your *own* backend real for true end-to-end confidence. Run Playwright in parallel shards in GitHub Actions against a production build (`npm run build && npm start`) rather than a slow dev server, and pair functional flows with accessibility assertions (`@axe-core/playwright`).",
      terminology: [
        { term: "User-Facing Locator", definition: "Selectors like `getByRole` and `getByLabel` reflecting accessibility semantics rather than fragile CSS class names." },
        { term: "Web-First Assertion", definition: "Async `expect(locator)` matcher that automatically retries until the condition passes or the timeout expires." },
        { term: "BrowserContext", definition: "Lightweight isolated browser session with independent cookies, storage, and cache created fresh per test." },
        { term: "Trace Viewer", definition: "Interactive Playwright debugger replaying every action, DOM snapshot, network call, and console log from a CI test run." },
      ],
      diagramSvgType: "flow",
      diagramTitle: "Playwright Reliable Test Flow",
      diagramCaption: "Fresh context per test, semantic locators, auto-waiting assertions, and automatic traces on failure.",
      diagramNodes: [
        { label: "Fresh Context", sublabel: "Clean cookies & state", tone: "slate" },
        { label: "Role Locators", sublabel: "getByRole / getByLabel", tone: "blue" },
        { label: "Web Assertions", sublabel: "Auto-retry (no sleep)", tone: "cyan" },
        { label: "Trace on Retry", sublabel: "DOM + Network replay", tone: "emerald" },
      ],
      realWorldExamples: [
        {
          title: "Eliminating Brittle CSS-Selector Failures",
          scenario: "A designer refactored Tailwind classes and wrapper `<div>`s, breaking 18 E2E tests.",
          explanation: "Switching to `page.getByRole('button', { name: 'Create Task' })` keeps tests passing across visual redesigns *and* verifies accessible labels simultaneously.",
        },
        {
          title: "Debugging a CI-Only Auth Timeout",
          scenario: "A login test passed locally but timed out in GitHub Actions.",
          explanation: "Opening the uploaded `trace.zip` artifact in Playwright Trace Viewer revealed the redirect returned HTTP `500` because `SESSION_SECRET` was missing in CI env vars.",
        },
      ],
      syntaxBlock: `import { test, expect } from "@playwright/test";

test("user signs in and creates a note", async ({ page }) => {
  await page.goto("/login");
  await page.getByLabel("Email").fill("student@example.com");
  await page.getByLabel("Password").fill("StrongPass!123");
  await page.getByRole("button", { name: "Sign in" }).click();

  await expect(page).toHaveURL(/\\/dashboard/);
  await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();
});`,
      syntaxLanguage: "typescript",
      codeExamples: [
        {
          title: "Hardened playwright.config.ts Defaults for CI",
          language: "typescript",
          code: `import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  retries: process.env.CI ? 2 : 0,
  use: {
    baseURL: "http://127.0.0.1:3000",
    trace: "on-first-retry",
    screenshot: "only-on-failure",
  },
});`,
          lineByLine: [
            { line: `retries: process.env.CI ? 2 : 0`, explanation: "Retries transient failures in CI while keeping local failures immediate." },
            { line: `baseURL: "http://127.0.0.1:3000"`, explanation: "Lets specs use clean relative URLs like `page.goto('/login')`." },
            { line: `trace: "on-first-retry"`, explanation: "Records full DOM/network traces only when needed, keeping CI fast and storage small." },
          ],
        },
      ],
      practicalDemo: "Run `npx playwright codegen http://localhost:3000` locally to watch Playwright generate resilient `getByRole` locators as you click through your app.",
      commonMistakes: [
        {
          mistake: "Adding `await page.waitForTimeout(3000)` hard sleeps to fix flaky tests",
          why: "Makes suites painfully slow when fast and still fails randomly when CI is slightly slower than 3 seconds.",
          fix: "Use web-first assertions (`await expect(locator).toBeVisible()`) or `waitForResponse` so tests proceed the instant state is ready.",
        },
        {
          mistake: "Using brittle deep CSS/XPath selectors like `.card > div:nth-child(3) > button`",
          why: "Breaks every time UI markup or styling changes even though user behavior works identically.",
          fix: "Prefer `getByRole`, `getByLabel`, `getByPlaceholder`, or explicit `getByTestId` as a last resort.",
        },
      ],
      debuggingGuidance: [
        "Run `npx playwright test --ui` locally to step through assertions visually with live DOM snapshots and network logs.",
        "Always inspect the generated `trace.zip` via `npx playwright show-trace trace.zip` when diagnosing headless CI failures.",
      ],
      bestPractices: [
        "Focus E2E tests on critical end-to-end user journeys — keep exhaustive edge-case permutations in fast unit/integration tests.",
        "Keep every Playwright spec isolated with clean state, user-facing locators, web-first assertions, and `trace: 'on-first-retry'`.",
      ],
      interviewQuestions: [
        {
          question: "Why are Playwright's web-first assertions better than `expect(await el.isVisible()).toBe(true)`?",
          answer: "`el.isVisible()` captures a one-time boolean immediately with zero waiting, causing flaky race failures if async rendering is still finishing. Web-first assertions like `await expect(el).toBeVisible()` auto-retry continuously until the element becomes visible or the timeout expires.",
          difficulty: "Intermediate",
        },
        {
          question: "What locator strategy does Playwright recommend first and why?",
          answer: "User-facing semantic locators (`getByRole`, `getByLabel`, `getByText`) come first because they stay resilient across CSS refactors and naturally verify that interactive controls are accessible to assistive technologies.",
          difficulty: "Beginner",
        },
      ],
      lessonSummary: "Playwright delivers trustworthy E2E coverage by combining isolated BrowserContexts, semantic role-based locators, auto-retrying web-first assertions (zero arbitrary sleeps), and Trace Viewer diagnostics.",
      practicePrompts: [
        "Rewrite `page.locator('#submit-btn')` and `await page.waitForTimeout(2000)` using idiomatic Playwright APIs.",
        "List 4 critical user journeys worth covering with Playwright (and 2 edge cases better suited for Vitest unit tests).",
      ],
      completionChecklist: [
        "I use semantic locators (`getByRole`, `getByLabel`) instead of fragile CSS paths",
        "I rely on web-first async assertions (`await expect(...).toBeVisible()`) instead of `waitForTimeout`",
        "I know how to capture and inspect CI failure traces with Trace Viewer",
      ],
    },
    quiz: {
      slug: "quiz-playwright-e2e-testing",
      title: "Playwright End-to-End Testing",
      category: "Testing",
      questions: [
        {
          prompt: "Which assertion properly waits and retries until a confirmation heading appears?",
          options: [
            "expect(await page.getByText('Saved').isVisible()).toBe(true)",
            "await page.waitForTimeout(3000); expect(true).toBe(true)",
            "await expect(page.getByRole('heading', { name: 'Saved' })).toBeVisible()",
            "if (page.locator('h1')) return true",
          ],
          correctIdx: 2,
          explanation: "Web-first assertions (`await expect(locator).toBeVisible()`) auto-retry until the condition is satisfied or times out.",
          topicTag: "Assertions",
        },
        {
          prompt: "Which locator strategy is recommended first for resilience and accessibility?",
          options: [
            "Deep XPath (`//div[3]/div[1]/button`)",
            "Dynamic CSS class selectors (`.bg-blue-500.px-4`)",
            "User-facing semantic locators (`getByRole`, `getByLabel`)",
            "Array index (`nth(7)`)",
          ],
          correctIdx: 2,
          explanation: "Semantic locators survive visual/DOM refactors and double-check accessibility attributes.",
          topicTag: "Locators",
        },
        {
          prompt: "Why does Playwright create a fresh `BrowserContext` per test by default?",
          options: [
            "To share login cookies intentionally across all tests",
            "To isolate cookies, storage, and state so tests stay independent and parallelizable",
            "To disable JavaScript execution",
            "To bypass HTTPS checks",
          ],
          correctIdx: 1,
          explanation: "Fresh contexts prevent state leaks between tests so order never affects outcomes.",
          topicTag: "Isolation",
        },
      ],
    },
    assignment: {
      title: "Write a 2-Spec Playwright E2E Suite",
      prompt: "Create two independent Playwright tests for a web app: (1) invalid login shows clear error message without crashing, and (2) valid login reaches the dashboard and creates + verifies a new item using role-based locators.",
      deliverables: [
        "`playwright.config.ts` with `baseURL` and `trace: 'on-first-retry'`",
        "`auth-and-crud.spec.ts` with zero `waitForTimeout` calls",
        "Brief explanation of which locator you chose for each interaction",
      ],
      rubric: [
        "All assertions use auto-retrying web-first matchers",
        "Tests pass independently in any order",
        "Zero fragile CSS/XPath selectors used",
      ],
      estimatedMinutes: 55,
    },
  },
  {
    stageSlug: "stage-11-software-testing",
    courseSlug: "automated-testing-qa",
    courseTitle: "Software Testing & Quality Assurance",
    courseSubtitle: "Unit, integration, and E2E testing with Vitest, Jest, Playwright & TDD.",
    courseDescription: "Catch regressions before users do and ship refactors with complete confidence.",
    courseLevel: "Intermediate",
    courseIcon: "ShieldCheck",
    moduleSlug: "e2e-and-tdd-strategies",
    moduleTitle: "End-to-End Testing & TDD Strategies",
    moduleDescription: "Automate resilient browser flows with Playwright and design cleaner code through TDD.",
    slug: "tdd-and-testing-strategies",
    title: "Test-Driven Development",
    summary: "Apply the Red → Green → Refactor cycle pragmatically with Vitest, design testable pure logic, choose smart mocks/fakes, and balance the Testing Trophy/Pyramid.",
    estimatedMinutes: 45,
    difficulty: "Intermediate",
    prerequisites: ["automated-testing-vitest-playwright"],
    skillTags: ["TDD", "Vitest", "Testing Strategy", "Mocking", "Software Quality"],
    references: [
      { label: "Vitest Official Guide", url: "https://vitest.dev/guide/", source: "Vitest" },
      { label: "Vitest Mocking Documentation", url: "https://vitest.dev/guide/mocking.html", source: "Vitest" },
    ],
    officialReferences: [
      { label: "Vitest Official Guide", url: "https://vitest.dev/guide/", source: "Vitest", verification: "link only" },
      { label: "Vitest Mocking Documentation", url: "https://vitest.dev/guide/mocking.html", source: "Vitest", verification: "link only" },
    ],
    content: {
      introduction: "Test-Driven Development (TDD) flips the usual coding order: you write a small failing test first, implement the simplest code to make it pass, and then refactor cleanly under the safety net of your green tests. Used pragmatically, it produces simpler APIs, fewer hidden bugs, and fearless refactoring.",
      objectives: [
        "Execute the **Red → Green → Refactor** loop cleanly in tiny, verifiable steps using Vitest",
        "Separate pure business logic from I/O (DB/HTTP/clock) so code stays easy to test without over-mocking",
        "Decide pragmatically when TDD shines (business rules, parsers, bug fixes) vs exploratory UI prototyping",
      ],
      whatIsConcept: "**TDD** is an iterative design discipline with three steps: **Red** (write a focused test that fails for the right reason), **Green** (write the minimal code needed to pass), and **Refactor** (improve clarity/duplication while keeping all tests green).",
      whyImportant: "Writing tests *before* fixing a bug proves you reproduced the exact defect — and guarantees that exact regression can never silently return.",
      whereUsed: "Pricing/tax engines, coupon rules, validation schemas, auth/permission logic, algorithmic utilities, and regression bug fixes.",
      beginnerExplanation: "Think of TDD like drawing the goalposts *before* kicking the ball:\n1. **Red:** Write one tiny test expecting `calcFee(1000) === 20` — watch it fail because `calcFee` isn't built yet.\n2. **Green:** Write just enough code to return `20` cleanly.\n3. **Refactor:** Tidy naming or remove duplication while running the test again to confirm everything stays green.",
      intermediateExplanation: "The **Red step is mandatory** — if a brand-new test passes immediately without changing production code, either the feature already works or your test assertion is broken! Prefer **testing public behavior** over spying on internal helper calls. Extract pure functions (e.g., `calculateLateFee(dueDate, now)`) so you pass `now` explicitly instead of fighting global clock mocks.",
      advancedExplanation: "Know the difference between **fakes** (lightweight working in-memory implementations), **stubs** (canned return values), and **mocks** (asserting interactions). Over-mocking internal collaborators couples tests tightly to implementation details so harmless refactors break every test while real integration bugs slip past! Pair TDD on core domain modules with integration tests against real test databases (Testing Trophy approach) and focused Playwright E2E specs.",
      terminology: [
        { term: "Red-Green-Refactor", definition: "Core TDD rhythm: fail on a new requirement, implement minimal passing code, then clean up structure safely." },
        { term: "Test Double", definition: "Umbrella term for fakes, stubs, spies, and mocks replacing slow or nondeterministic dependencies." },
        { term: "Over-mocking", definition: "Anti-pattern mocking so many internal units that tests verify mock wiring instead of real software behavior." },
        { term: "Regression Test", definition: "Test written specifically to reproduce a reported bug and ensure future edits never reintroduce it." },
      ],
      diagramSvgType: "cycle",
      diagramTitle: "TDD Red → Green → Refactor Cycle",
      diagramCaption: "Short 2–5 minute loops guide clean interfaces and keep bugs out from the very first line.",
      diagramNodes: [
        { label: "1. RED", sublabel: "Write 1 failing test", tone: "purple" },
        { label: "2. GREEN", sublabel: "Minimal passing code", tone: "emerald" },
        { label: "3. REFACTOR", sublabel: "Clean design safely", tone: "cyan" },
      ],
      realWorldExamples: [
        {
          title: "Fixing a Rounding Bug in Checkout Totals",
          scenario: "Coupons applying 15% off occasionally produced ₹99.999999999 floats or negative totals.",
          explanation: "Writing failing Vitest assertions for `subtotal = 0`, `discount = 100%`, and integer-paisa rounding first proves the defect clearly before changing one line of pricing logic.",
        },
        {
          title: "Zero-Flake Time-Dependent Logic",
          scenario: "A subscription expiration check passed all month except at midnight UTC on month-end.",
          explanation: "Passing `now: Date` as a parameter (or using `vi.setSystemTime`) made boundary tests deterministic in under 1 ms.",
        },
      ],
      syntaxBlock: `// Step 1 (RED): describe exact expected behavior before implementing
import { describe, it, expect } from "vitest";
import { applyCoupon } from "./pricing";

describe("applyCoupon", () => {
  it("caps discount so total never drops below zero", () => {
    expect(applyCoupon(500, 999)).toBe(0);
  });

  it("rejects negative coupon values", () => {
    expect(() => applyCoupon(500, -10)).toThrow("Invalid discount");
  });
});`,
      syntaxLanguage: "typescript",
      codeExamples: [
        {
          title: "Using Vitest Fake Timers for Deterministic Expiry Tests",
          language: "typescript",
          code: `import { describe, it, expect, vi, afterEach } from "vitest";

afterEach(() => { vi.useRealTimers(); });

it("expires session token after 15 minutes", () => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date("2026-06-01T10:00:00Z"));
  const token = issueToken();
  vi.advanceTimersByTime(16 * 60 * 1000);
  expect(isExpired(token)).toBe(true);
});`,
          lineByLine: [
            { line: `afterEach(() => vi.useRealTimers())`, explanation: "Always restores real clocks so subsequent tests are unaffected." },
            { line: `vi.setSystemTime(...)`, explanation: "Pins 'now' deterministically so date-boundary tests never flake." },
            { line: `vi.advanceTimersByTime(...)`, explanation: "Jumps forward 16 simulated minutes instantly without sleeping." },
          ],
        },
      ],
      practicalDemo: "Start `npx vitest` in watch mode side by side with your editor and complete one 3-cycle TDD loop for a `slugify(text)` helper (spaces → hyphens, lowercase, strip punctuation).",
      commonMistakes: [
        {
          mistake: "Skipping the Red step or asserting mocked return values instead of real behavior",
          why: "You can accidentally write a tautological test that passes even when production logic is broken.",
          fix: "Watch every new test fail for the expected reason first, and mock only true external boundaries (HTTP gateways, clocks, random IDs).",
        },
        {
          mistake: "Using TDD dogmatically on visual CSS tweaking or throwaway prototypes",
          why: "Slows discovery when requirements and layout are still changing minute by minute.",
          fix: "Use TDD where contracts/rules matter (domain logic, parsers, APIs, bug fixes) and switch to fast exploratory spikes when discovering UI design.",
        },
      ],
      debuggingGuidance: [
        "When refactoring breaks 12 unit tests even though app behavior didn't change, your tests are coupled to internal implementation details — assert inputs/outputs at the module boundary instead.",
        "Always clean up mocks and fake timers in `afterEach` (`vi.restoreAllMocks()`, `vi.useRealTimers()`) to stop cross-test contamination.",
      ],
      bestPractices: [
        "Keep pure business logic separated from I/O, follow tiny Red → Green → Refactor loops, and always reproduce bugs with a failing test before fixing them.",
        "Combine fast unit/TDD checks with realistic integration tests and a lean set of Playwright E2E flows.",
      ],
      interviewQuestions: [
        {
          question: "Explain the Red → Green → Refactor cycle in TDD.",
          answer: "**Red:** write a focused automated test for the next small behavior and watch it fail (confirming the test actually checks something missing). **Green:** write the minimal code to make that test pass. **Refactor:** clean up duplication and improve naming/structure while keeping every test green.",
          difficulty: "Beginner",
        },
        {
          question: "When does mocking hurt test quality?",
          answer: "Over-mocking internal collaborators creates brittle tests that mirror implementation details instead of verifying real contracts — refactors break tests needlessly while real integration bugs (wrong SQL column, mismatched payload shape) slip through. Mock external boundaries only (third-party APIs, clocks, SMTP) and prefer real logic or fakes elsewhere.",
          difficulty: "Intermediate",
        },
      ],
      lessonSummary: "TDD uses short Red → Green → Refactor cycles to build cleaner, testable modules and bulletproof regression fixes. Keep business logic pure, avoid over-mocking, and balance unit, integration, and E2E layers pragmatically.",
      practicePrompts: [
        "Write 4 TDD test cases (before implementation) for a password strength checker function.",
        "Identify 2 dependencies you *should* mock in unit tests and 2 dependencies you *should* keep real in integration tests.",
      ],
      completionChecklist: [
        "I can run the Red → Green → Refactor cycle cleanly in Vitest watch mode",
        "I know how to keep time/randomness deterministic with parameters or fake timers",
        "I avoid over-mocking and know when TDD fits best vs exploratory prototyping",
      ],
    },
    quiz: {
      slug: "quiz-tdd-testing-strategies",
      title: "TDD & Testing Strategies",
      category: "Testing",
      questions: [
        {
          prompt: "Why is watching a new test fail (the 'Red' step) important in TDD?",
          options: [
            "To consume extra CI minutes",
            "To confirm the test actually fails for the missing behavior rather than passing accidentally due to a broken assertion",
            "Because Vitest requires at least one failure before running",
            "To benchmark CPU speed",
          ],
          correctIdx: 1,
          explanation: "Observing the expected failure verifies the test genuinely exercises the target requirement.",
          topicTag: "TDD",
        },
        {
          prompt: "What happens if you over-mock internal helper functions in unit tests?",
          options: [
            "Tests become faster and immune to all bugs",
            "Tests couple to internal implementation details and break during harmless refactors while missing real integration bugs",
            "Playwright automatically runs them in Chromium",
            "Code coverage drops to zero immediately",
          ],
          correctIdx: 1,
          explanation: "Over-mocking tests wiring instead of real behavior; prefer testing public contracts and mocking only external boundaries.",
          topicTag: "Mocking",
        },
        {
          prompt: "What should you always do in `afterEach` after using `vi.useFakeTimers()`?",
          options: [
            "Delete the test file",
            "Call `vi.useRealTimers()` to restore normal time for later tests",
            "Restart PostgreSQL",
            "Disable TypeScript strict mode",
          ],
          correctIdx: 1,
          explanation: "Restoring real timers prevents state leakage into subsequent tests.",
          topicTag: "Vitest",
        },
      ],
    },
    assignment: {
      title: "TDD a Pure Pricing & Coupon Module",
      prompt: "Using Vitest, build a `calculateOrderTotal(items, coupon, now)` module strictly via Red → Green → Refactor covering expired coupons, percentage caps, empty carts, and negative price rejection.",
      deliverables: [
        "`pricing.test.ts` with at least 6 deterministic test cases (including fake timer expiry check)",
        "`pricing.ts` pure implementation with zero I/O or global clock coupling",
        "Short reflection describing one refactor made safely during the Refactor step",
      ],
      rubric: [
        "All boundary & invalid-input cases covered",
        "No leftover `vi.useFakeTimers()` leaks (`afterEach` cleanup present)",
        "Passing `npx vitest run` output",
      ],
      estimatedMinutes: 45,
    },
  },

  // =========================================================================
  // STAGE 12 — DEVOPS & CLOUD (5 lessons)
  // =========================================================================
  {
    stageSlug: "stage-12-devops-and-cloud",
    courseSlug: "docker-cicd-cloud",
    courseTitle: "DevOps, Docker & Cloud Basics",
    courseSubtitle: "Linux servers, domains, SSL, env vars, Docker, GitHub Actions CI/CD, AWS & Azure.",
    courseDescription: "Bridge the gap from `localhost:3000` to reliable, monitored production deployments.",
    courseLevel: "Advanced",
    courseIcon: "Cloud",
    moduleSlug: "servers-and-networking",
    moduleTitle: "Linux Servers, Nginx & Networking",
    moduleDescription: "Harden Linux servers, route domains over HTTPS with Nginx, and manage processes safely.",
    slug: "linux-server-fundamentals",
    title: "Linux Server Fundamentals",
    summary: "Administer production Linux VMs safely: SSH key auth, non-root users, UFW firewall rules, `systemd` services, `journalctl` logs, and disk/memory triage.",
    estimatedMinutes: 50,
    difficulty: "Intermediate",
    prerequisites: ["linux-commands-for-developers"],
    skillTags: ["Linux", "Servers", "SSH", "systemd", "DevOps", "Security"],
    references: [
      { label: "Ubuntu Server Documentation", url: "https://ubuntu.com/server/docs", source: "Ubuntu" },
      { label: "systemd Documentation & Manuals", url: "https://www.freedesktop.org/software/systemd/man/latest/", source: "freedesktop.org" },
    ],
    officialReferences: [
      { label: "Ubuntu Server Documentation", url: "https://ubuntu.com/server/docs", source: "Ubuntu", verification: "link only" },
      { label: "systemd Documentation & Manuals", url: "https://www.freedesktop.org/software/systemd/man/latest/", source: "freedesktop.org", verification: "link only" },
    ],
    content: {
      introduction: "When you deploy an application to AWS EC2, Azure VM, DigitalOcean, or Hetzner, you are usually handed a fresh headless Linux server reachable only over SSH. Knowing how to lock down access, run your app reliably as a managed service, and diagnose resource spikes turns fragile deployments into calm operations.",
      objectives: [
        "Harden SSH access using Ed25519 key pairs, a non-root `sudo` user, disabled password login, and a firewall (`ufw`)",
        "Run backend apps reliably using `systemd` unit files with automatic restarts and least-privilege users",
        "Inspect server health (`df -h`, `free -h`, `ss -tulpn`) and service logs (`journalctl -u`) during incidents",
      ],
      whatIsConcept: "A **production Linux server** strips away desktop UIs to run services continuously with minimal overhead. **`systemd`** manages background daemons (start on boot, restart on crash, capture stdout/stderr into the journal), while **`ufw`** (or cloud security groups) restricts inbound ports to only what is strictly required.",
      whyImportant: "Within minutes of receiving a public IP address, automated bots scan port 22 (SSH), 5432 (Postgres), and 6379 (Redis). Basic Linux server hygiene prevents instant compromise and silent crashes after reboot.",
      whereUsed: "Cloud VMs (EC2, Azure VMs, GCE), bare-metal servers, CI runners, and self-hosted staging/production boxes.",
      beginnerExplanation: "Think of setting up a new Linux server like moving into a new shop:\n1. Change the lock (**SSH keys** instead of weak passwords) and stop sharing the master key (**non-root user**).\n2. Lock every door except the customer entrance (**firewall**: allow `22`, `80`, `443` — keep database port `5432` closed to the public internet).\n3. Hire a reliable shift manager (**`systemd`**) who automatically restarts your app if it crashes or the server reboots.",
      intermediateExplanation: "Never run Node.js, Java, or Python apps as `root` — create a dedicated system user (`appuser`) and grant ownership only to its directory. Expose only `80`/`443` publicly via Nginx (and restrict `22` to your IP/VPN where possible), keeping app port `3000` and PostgreSQL `5432` bound to `127.0.0.1` or a private subnet. Use `EnvironmentFile=/etc/myapp.env` (`chmod 600`) inside the `systemd` unit instead of hardcoding secrets in the unit file.",
      advancedExplanation: "Inspect open listening sockets with `ss -tulpn` to confirm internal services aren't accidentally bound to `0.0.0.0`. Automate OS security patches (`unattended-upgrades`), monitor inode exhaustion (`df -i`) alongside disk space (`df -h`), and keep SSH hardening safely tested in a **second terminal session** before closing your active root/sudo session so you never lock yourself out!",
      terminology: [
        { term: "SSH Key Authentication", definition: "Public-key login (`ed25519`) replacing crackable passwords for remote Linux server access." },
        { term: "systemd", definition: "Linux init system and service manager supervising background daemons, boot startup, auto-restart, and logs." },
        { term: "Firewall (UFW / Security Group)", definition: "Packet filter blocking inbound network ports except explicitly allowed rules (e.g., 22, 80, 443)." },
        { term: "journalctl", definition: "CLI tool querying structured logs collected by `systemd-journald` for any managed service." },
      ],
      diagramSvgType: "layers",
      diagramTitle: "Hardened Linux Server Layers",
      diagramCaption: "Restrict public ports, run apps under non-root users, and supervise processes with systemd.",
      diagramNodes: [
        { label: "Firewall / SG", sublabel: "Allow 22, 80, 443 only", tone: "slate" },
        { label: "SSH + sudo User", sublabel: "Ed25519 keys, no root login", tone: "purple" },
        { label: "systemd Service", sublabel: "Auto-restart + journalctl", tone: "cyan" },
        { label: "Localhost Services", sublabel: "App :3000 & DB :5432", tone: "emerald" },
      ],
      realWorldExamples: [
        {
          title: "App Staying Down After a Cloud Host Reboot",
          scenario: "A developer launched `node server.js &` directly inside SSH; after a kernel reboot, the site stayed offline.",
          explanation: "Moving the app into a `systemd` unit with `WantedBy=multi-user.target` and `Restart=on-failure` ensures it starts automatically on boot and recovers cleanly from crashes.",
        },
        {
          title: "Disk Full Breaking PostgreSQL Writes",
          scenario: "An API suddenly returned `500` errors on every `INSERT` despite normal CPU and RAM.",
          explanation: "Running `df -h` immediately exposed `/` at `100%` due to unrotated log files — clearing/rotating logs restored writes in seconds.",
        },
      ],
      syntaxBlock: `# Essential server triage commands
df -h && free -h                  # Check disk & RAM usage
ss -tulpn                         # Inspect listening ports & owning processes
sudo ufw default deny incoming && sudo ufw allow OpenSSH && sudo ufw allow 80,443/tcp && sudo ufw enable
sudo systemctl status myapp
sudo journalctl -u myapp -n 100 --no-pager`,
      syntaxLanguage: "bash",
      codeExamples: [
        {
          title: "Production systemd Unit File (/etc/systemd/system/myapp.service)",
          language: "ini",
          code: `[Unit]
Description=My Node.js API
After=network.target

[Service]
User=appuser
WorkingDirectory=/srv/myapp
EnvironmentFile=/etc/myapp/env
ExecStart=/usr/bin/node dist/server.js
Restart=on-failure
RestartSec=5

[Install]
WantedBy=multi-user.target`,
          lineByLine: [
            { line: `User=appuser`, explanation: "Runs the server as a low-privilege non-root user for defense in depth." },
            { line: `EnvironmentFile=/etc/myapp/env`, explanation: "Loads runtime secrets from a `chmod 600` file outside source control." },
            { line: `Restart=on-failure`, explanation: "Automatically restarts the process after a crash with a 5-second backoff." },
            { line: `WantedBy=multi-user.target`, explanation: "Ensures `systemctl enable myapp` launches the service automatically on server boot." },
          ],
        },
      ],
      practicalDemo: "Inside any Linux VM (or WSL2), run `ss -tulpn` and `df -h` to see what ports are listening locally and how much free disk remains.",
      commonMistakes: [
        {
          mistake: "Running apps as `root` with `nohup node app.js &` and leaving PostgreSQL port `5432` open to `0.0.0.0/0`",
          why: "If the app is exploited, attackers get full root control; exposed databases get brute-forced or ransomed within hours.",
          fix: "Use a dedicated non-root user managed by `systemd` and keep databases bound privately behind firewall rules.",
        },
        {
          mistake: "Enabling `ufw` or disabling SSH password login without verifying key access in a second terminal first",
          why: "A typo in firewall port rules or `authorized_keys` locks you out of the server permanently.",
          fix: "Always allow SSH *before* enabling `ufw`, and keep your original session open until a brand-new SSH login succeeds.",
        },
      ],
      debuggingGuidance: [
        "When `systemctl restart myapp` fails, run `sudo journalctl -u myapp -n 50 --no-pager` immediately to read the exact crash traceback or missing env var.",
        "If an app feels sluggish or OOM-kills unexpectedly, check `free -h` and `dmesg | grep -i -E 'oom|killed'`.",
      ],
      bestPractices: [
        "Disable root SSH password login, apply `unattended-upgrades`, allow only required public ports, and isolate internal DBs on localhost or private subnets.",
        "Run every long-lived server app under a supervisor (`systemd` or container runtime) with structured logs and disk/memory alerts.",
      ],
      interviewQuestions: [
        {
          question: "Why should you run a web server as a `systemd` service under a non-root user instead of `node server.js &` as root?",
          answer: "A `systemd` unit automatically launches on boot, restarts on crashes, and captures logs in `journalctl` cleanly. Running as a non-root user applies least privilege so a vulnerability in the app cannot immediately modify OS binaries, other users' files, or firewall rules.",
          difficulty: "Intermediate",
        },
        {
          question: "Which 3 commands do you run first when SSH'ing into a slow or failing Linux server?",
          answer: "Check disk space (`df -h`), memory/swap pressure (`free -h`), active CPU/process usage (`top`/`htop` or `ps aux`), plus service status/logs (`systemctl status` and `journalctl -u <svc>`) and listening ports (`ss -tulpn`).",
          difficulty: "Beginner",
        },
      ],
      lessonSummary: "Harden Linux servers with SSH keys, non-root users, strict firewall rules (only 22/80/443 public), `systemd` supervision with private env files, and calm incident triage via `df`, `free`, `ss`, and `journalctl`.",
      practicePrompts: [
        "Explain the difference between binding a Node.js server to `127.0.0.1:3000` vs `0.0.0.0:3000` behind Nginx.",
        "Write the exact `systemctl` commands needed after editing `/etc/systemd/system/myapp.service` to reload, enable on boot, and restart.",
      ],
      completionChecklist: [
        "I can secure SSH access and firewall rules without locking myself out",
        "I can write a least-privilege `systemd` unit file with `EnvironmentFile` and auto-restart",
        "I can diagnose disk, RAM, port, and crash issues using `df`, `free`, `ss`, and `journalctl`",
      ],
    },
    quiz: {
      slug: "quiz-linux-server-fundamentals",
      title: "Linux Server Fundamentals",
      category: "DevOps",
      questions: [
        {
          prompt: "Which command shows recent logs emitted by a `systemd`-managed service named `api`?",
          options: [
            "df -h api",
            "journalctl -u api -n 100 --no-pager",
            "chmod 777 api",
            "ufw allow api",
          ],
          correctIdx: 1,
          explanation: "`journalctl -u <service>` reads the structured systemd journal logs for that unit.",
          topicTag: "systemd",
        },
        {
          prompt: "Which ports should normally be open to the public internet (`0.0.0.0/0`) on a typical web app VM?",
          options: [
            "80, 443, 5432, and 6379",
            "All ports 1–65535",
            "Only 80/443 for web traffic (plus SSH 22 restricted to trusted IPs/VPN)",
            "Only 3000 and 5432",
          ],
          correctIdx: 2,
          explanation: "Databases (5432, 6379) and internal app ports should remain private; expose only HTTP/HTTPS publicly and restrict SSH.",
          topicTag: "Security",
        },
        {
          prompt: "What happens if you run `sudo systemctl enable myapp`?",
          options: [
            "It grants root access to the app",
            "It configures `myapp` to start automatically when the server boots",
            "It opens port 3000 in the firewall",
            "It backs up PostgreSQL",
          ],
          correctIdx: 1,
          explanation: "`enable` links the service into the boot target so it starts automatically after reboots.",
          topicTag: "systemd",
        },
      ],
    },
    assignment: {
      title: "Author a Linux Server Hardening Checklist & systemd Unit",
      prompt: "Create a reproducible server setup guide for an Ubuntu VM running a Node.js API and PostgreSQL locally: SSH hardening, `ufw` rules, non-root `appuser`, `systemd` unit, and verification commands.",
      deliverables: [
        "Complete `myapp.service` unit file using non-root `User` and `EnvironmentFile`",
        "UFW command sequence keeping port `5432` and `3000` private",
        "Post-reboot verification commands (`systemctl`, `ss`, `curl`)",
      ],
      rubric: [
        "No root runtime user or hardcoded secrets inside unit file",
        "SSH rule applied before enabling firewall",
        "Clear rollback/lockout prevention guidance included",
      ],
      estimatedMinutes: 50,
    },
  },
  {
    stageSlug: "stage-12-devops-and-cloud",
    courseSlug: "docker-cicd-cloud",
    courseTitle: "DevOps, Docker & Cloud Basics",
    courseSubtitle: "Linux servers, domains, SSL, env vars, Docker, GitHub Actions CI/CD, AWS & Azure.",
    courseDescription: "Bridge the gap from `localhost:3000` to reliable, monitored production deployments.",
    courseLevel: "Advanced",
    courseIcon: "Cloud",
    moduleSlug: "servers-and-networking",
    moduleTitle: "Linux Servers, Nginx & Networking",
    moduleDescription: "Harden Linux servers, route domains over HTTPS with Nginx, and manage processes safely.",
    slug: "nginx-domains-and-reverse-proxies",
    title: "Nginx, Domains and Reverse Proxies",
    summary: "Connect custom DNS records to your server, terminate HTTPS/TLS with Let's Encrypt, and configure Nginx as a fast reverse proxy with safe forwarded headers and body limits.",
    estimatedMinutes: 45,
    difficulty: "Intermediate",
    prerequisites: ["linux-server-fundamentals"],
    skillTags: ["Nginx", "Reverse Proxy", "DNS", "TLS", "HTTPS", "DevOps"],
    references: [
      { label: "Nginx Reverse Proxy Documentation", url: "https://docs.nginx.com/nginx/admin-guide/web-server/reverse-proxy/", source: "Nginx" },
      { label: "Let's Encrypt — Getting Started", url: "https://letsencrypt.org/getting-started/", source: "Let's Encrypt" },
    ],
    officialReferences: [
      { label: "Nginx Reverse Proxy Documentation", url: "https://docs.nginx.com/nginx/admin-guide/web-server/reverse-proxy/", source: "Nginx", verification: "link only" },
      { label: "Let's Encrypt — Getting Started", url: "https://letsencrypt.org/getting-started/", source: "Let's Encrypt", verification: "link only" },
    ],
    content: {
      introduction: "Users should visit `https://app.yourdomain.com` — never `http://203.0.113.10:3000`. **Nginx** sits cleanly at the front door of your server, terminating TLS certificates, enforcing HTTP→HTTPS redirects, serving static assets fast, capping upload sizes, and forwarding clean requests to your internal backend ports.",
      objectives: [
        "Map domain names to servers using DNS `A`, `AAAA`, and `CNAME` records accurately",
        "Configure an Nginx `server` block to proxy traffic to `http://127.0.0.1:3000` with `Host` and `X-Forwarded-*` headers",
        "Enable automated HTTPS/TLS certificates (e.g., Certbot + Let's Encrypt) and validate configs safely with `nginx -t`",
      ],
      whatIsConcept: "A **reverse proxy** sits in front of one or more backend servers and accepts client traffic on their behalf (ports `80`/`443`). To the client, Nginx *is* the website; behind the scenes, it handles TLS termination, compression, routing (`/api` → Node, `/` → static/Next.js), and load balancing.",
      whyImportant: "Separating public networking (Nginx) from application runtimes (Node/Java/Python) simplifies HTTPS renewals, protects backend processes from slow clients, and lets one server host multiple domains cleanly.",
      whereUsed: "Cloud VMs, self-hosted Docker Compose stacks, API gateways, Kubernetes Ingress controllers, and high-traffic SaaS front doors.",
      beginnerExplanation: "Think of Nginx as a sharp hotel receptionist standing at the lobby desk (`443 HTTPS`). Guests ask for the website by domain name (`app.example.com`). The receptionist checks their encrypted ticket (TLS certificate), blocks oversized luggage (`client_max_body_size`), and privately directs the request down the hallway to your app waiting quietly on room `3000` (`127.0.0.1:3000`).",
      intermediateExplanation: "Always pass **`Host`**, **`X-Real-IP`**, **`X-Forwarded-For`**, and **`X-Forwarded-Proto`** headers when proxying so your app knows the real client IP (for rate limiting!) and knows the request originally arrived over HTTPS (for `Secure` cookies!). In Express, enable `app.set('trust proxy', 1)` ONLY when genuinely sitting behind 1 trusted reverse proxy — otherwise attackers could spoof `X-Forwarded-For` directly.",
      advancedExplanation: "Always run **`sudo nginx -t`** before **`sudo systemctl reload nginx`** so a syntax typo never drops live traffic (`reload` swaps configs gracefully with zero downtime unlike `restart`). Set `server_tokens off;` to hide the exact Nginx version, configure `gzip`/`brotli` compression cleanly, support WebSocket upgrades (`Upgrade` / `Connection` headers), and configure automated Certbot renewal timers checking TLS expiry well before 90 days.",
      terminology: [
        { term: "Reverse Proxy", definition: "Server accepting public client connections on behalf of backend services and forwarding responses back transparently." },
        { term: "DNS A / CNAME Record", definition: "`A` maps a domain directly to an IPv4 address; `CNAME` aliases one domain name to another hostname." },
        { term: "TLS Termination", definition: "Decrypting incoming HTTPS traffic at Nginx so backend apps can receive clean HTTP over localhost/private network." },
        { term: "X-Forwarded-Proto", definition: "Header telling the backend whether the original client connected via `https` or `http`." },
      ],
      diagramSvgType: "flow",
      diagramTitle: "Domain → HTTPS → Nginx → App",
      diagramCaption: "DNS resolves your domain to the server IP; Nginx terminates TLS and proxies privately to localhost.",
      diagramNodes: [
        { label: "DNS A Record", sublabel: "app.example.com → IP", tone: "slate" },
        { label: "Client HTTPS", sublabel: "Port 443 TLS 1.3", tone: "blue" },
        { label: "Nginx Proxy", sublabel: "Headers, limits, gzip", tone: "purple" },
        { label: "Backend App", sublabel: "127.0.0.1:3000", tone: "emerald" },
      ],
      realWorldExamples: [
        {
          title: "Hosting API & Frontend Under One Domain",
          scenario: "A team wants `https://example.com` served by Next.js on `:3000` and `/api/` served by FastAPI on `:8000`.",
          explanation: "Nginx routes both under the same origin (`location /` and `location /api/`), keeping cookies first-party and eliminating CORS preflight headaches completely.",
        },
        {
          title: "Fixing Unexpected 413 Upload Errors",
          scenario: "An Express route allows 5 MB PDF uploads, yet 2 MB uploads fail instantly with an HTML `413` page.",
          explanation: "Nginx defaults `client_max_body_size` to `1m`! Adding `client_max_body_size 6m;` aligned the proxy limit cleanly with the app validator.",
        },
      ],
      syntaxBlock: `server {
    listen 80;
    server_name app.example.com;
    return 301 https://$host$request_uri;
}

server {
    listen 443 ssl http2;
    server_name app.example.com;
    server_tokens off;
    client_max_body_size 6m;

    ssl_certificate     /etc/letsencrypt/live/app.example.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/app.example.com/privkey.pem;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}`,
      syntaxLanguage: "nginx",
      codeExamples: [
        {
          title: "Validating & Gracefully Reloading Nginx",
          language: "bash",
          code: `sudo nginx -t && sudo systemctl reload nginx
# Verify DNS propagation and HTTPS redirect headers
dig +short app.example.com
curl -I http://app.example.com`,
          lineByLine: [
            { line: `sudo nginx -t`, explanation: "Validates config syntax without touching active workers." },
            { line: `systemctl reload nginx`, explanation: "Applies the new config gracefully with zero dropped connections." },
            { line: `dig +short app.example.com`, explanation: "Confirms the DNS `A` record resolves to the expected server IP." },
            { line: `curl -I http://app.example.com`, explanation: "Inspects response headers to confirm `301` redirect to `https://`." },
          ],
        },
      ],
      practicalDemo: "Run `curl -I https://example.com` in your terminal to inspect real HTTP status, `server`, `cache-control`, and TLS redirect headers.",
      commonMistakes: [
        {
          mistake: "Forgetting `proxy_set_header X-Forwarded-Proto $scheme;` or blindly setting `trust proxy` without a real proxy",
          why: "Without `X-Forwarded-Proto`, frameworks refuse to send `Secure` cookies; setting `trust proxy` on a directly exposed app lets clients spoof their IP to bypass rate limits.",
          fix: "Pass all standard `X-Forwarded-*` headers in Nginx, keep port `3000` private on `127.0.0.1`, and set `trust proxy` strictly to the proxy hop count.",
        },
        {
          mistake: "Running `systemctl restart nginx` after editing configs without running `nginx -t` first",
          why: "A single missing semicolon crashes Nginx immediately and takes down every hosted domain.",
          fix: "Always chain `sudo nginx -t && sudo systemctl reload nginx`.",
        },
      ],
      debuggingGuidance: [
        "A **`502 Bad Gateway`** from Nginx means Nginx itself is healthy — your backend on `127.0.0.1:3000` is stopped, crashed, or listening on the wrong port.",
        "Check `/var/log/nginx/error.log` when troubleshooting `413` body-limit errors, upstream connection refused (`502`), or timeout (`504`) errors.",
      ],
      bestPractices: [
        "Redirect HTTP (`80`) permanently to HTTPS (`443`), automate TLS renewals (Certbot), keep `server_tokens off`, and align `client_max_body_size` with backend upload limits.",
        "Validate every config edit with `nginx -t` and use graceful `reload` rather than hard `restart`.",
      ],
      interviewQuestions: [
        {
          question: "What does an HTTP `502 Bad Gateway` returned by Nginx usually mean?",
          answer: "Nginx accepted the client's request, but failed to get a valid response from the upstream backend server (`proxy_pass`, e.g., `127.0.0.1:3000`). Typically the backend app process is down, crashed, listening on a different port, or dropped the connection prematurely.",
          difficulty: "Beginner",
        },
        {
          question: "Why must a reverse proxy forward `X-Forwarded-For` and `X-Forwarded-Proto`?",
          answer: "Because the backend only sees Nginx's localhost TCP connection (`127.0.0.1`) over plain HTTP. `X-Forwarded-For` preserves the real client IP for rate limiting/auditing, and `X-Forwarded-Proto` lets the backend know the client used HTTPS so it safely issues `Secure` cookies and HTTPS URLs.",
          difficulty: "Intermediate",
        },
      ],
      lessonSummary: "Nginx pairs custom DNS records and automated Let's Encrypt HTTPS with safe reverse proxying to private backend ports — keep `nginx -t && reload`, forwarded headers, and `client_max_body_size` top of mind.",
      practicePrompts: [
        "Add a second `location /api/` block to the Nginx example proxying to `http://127.0.0.1:8000`.",
        "Explain the difference between an HTTP `502 Bad Gateway` and `504 Gateway Timeout` behind Nginx.",
      ],
      completionChecklist: [
        "I know the difference between DNS `A` and `CNAME` records",
        "I can write an Nginx HTTPS reverse proxy block with `X-Forwarded-*` headers and `client_max_body_size`",
        "I always validate with `nginx -t && reload` and know how to diagnose `502` vs `504`",
      ],
    },
    quiz: {
      slug: "quiz-nginx-domains-reverse-proxies",
      title: "Nginx, Domains & Reverse Proxies",
      category: "DevOps",
      questions: [
        {
          prompt: "Which command sequence safely checks syntax and applies Nginx config changes with zero downtime?",
          options: [
            "sudo systemctl stop nginx && sudo systemctl start nginx",
            "sudo nginx -t && sudo systemctl reload nginx",
            "sudo chmod 777 /etc/nginx/nginx.conf",
            "sudo rm -rf /var/log/nginx/*",
          ],
          correctIdx: 1,
          explanation: "`nginx -t` validates syntax first, and `reload` applies changes gracefully without dropping active connections.",
          topicTag: "Nginx Ops",
        },
        {
          prompt: "Users receive `502 Bad Gateway` from Nginx. What is the most likely cause?",
          options: [
            "DNS TTL expired",
            "The upstream backend app (`proxy_pass`) is stopped, crashed, or listening on the wrong port",
            "The client's browser cache is full",
            "CSS gzip compression failed",
          ],
          correctIdx: 1,
          explanation: "502 indicates Nginx could not reach or receive a valid HTTP response from the upstream backend service.",
          topicTag: "Troubleshooting",
        },
        {
          prompt: "Why do file uploads over 1 MB sometimes fail at Nginx even when Express allows 5 MB?",
          options: [
            "Nginx default `client_max_body_size` is 1 MB",
            "HTTPS forbids files over 1 MB",
            "DNS strips POST bodies",
            "Browsers block multipart requests on port 443",
          ],
          correctIdx: 0,
          explanation: "Raise `client_max_body_size` in Nginx to match or slightly exceed the backend's allowed upload limit.",
          topicTag: "Configuration",
        },
      ],
    },
    assignment: {
      title: "Configure a Dual-Service Nginx Reverse Proxy",
      prompt: "Write a complete Nginx config for `example.com` redirecting HTTP→HTTPS, proxying `/` to Next.js (`127.0.0.1:3000`), `/api/` to FastAPI (`127.0.0.1:8000`), capping uploads at `10m`, and passing safe headers.",
      deliverables: [
        "Complete Nginx `server` block configuration file",
        "DNS records table (`A` / `CNAME`) needed to point the domain",
        "Verification commands checking syntax, HTTPS redirect, and `/api/health`",
      ],
      rubric: [
        "Includes `X-Forwarded-For`, `X-Forwarded-Proto`, and `Host` headers",
        "Sets `server_tokens off` and appropriate `client_max_body_size`",
        "Uses `nginx -t && reload` safely",
      ],
      estimatedMinutes: 45,
    },
  },
  {
    stageSlug: "stage-12-devops-and-cloud",
    courseSlug: "docker-cicd-cloud",
    courseTitle: "DevOps, Docker & Cloud Basics",
    courseSubtitle: "Linux servers, domains, SSL, env vars, Docker, GitHub Actions CI/CD, AWS & Azure.",
    courseDescription: "Bridge the gap from `localhost:3000` to reliable, monitored production deployments.",
    courseLevel: "Advanced",
    courseIcon: "Cloud",
    moduleSlug: "cloud-platforms-observability",
    moduleTitle: "Cloud Platforms & Observability",
    moduleDescription: "Navigate core AWS and Azure building blocks and instrument logs, metrics, and alerts.",
    slug: "aws-core-services",
    title: "AWS Core Services",
    summary: "Map real full-stack architecture onto AWS primitives: IAM least privilege, VPC/subnets, EC2 vs ECS/Lambda, S3 object storage, RDS PostgreSQL, and CloudWatch.",
    estimatedMinutes: 50,
    difficulty: "Intermediate",
    prerequisites: ["docker-cicd-and-cloud-deployment"],
    skillTags: ["AWS", "Cloud", "IAM", "S3", "RDS", "VPC"],
    references: [
      { label: "AWS Official Documentation", url: "https://docs.aws.amazon.com/", source: "AWS" },
      { label: "AWS IAM Security Best Practices", url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html", source: "AWS" },
    ],
    officialReferences: [
      { label: "AWS Official Documentation", url: "https://docs.aws.amazon.com/", source: "AWS", verification: "link only" },
      { label: "AWS IAM Security Best Practices", url: "https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html", source: "AWS", verification: "link only" },
    ],
    content: {
      introduction: "AWS offers over 200 services, which feels overwhelming at first — yet 90% of real web applications rely on the same 7 core building blocks: **IAM**, **VPC**, **compute (EC2/ECS/Lambda)**, **S3**, **RDS**, **Secrets Manager**, and **CloudWatch**.",
      objectives: [
        "Map each layer of a web app cleanly to core AWS services (compute, storage, DB, CDN, DNS, monitoring)",
        "Apply **IAM least-privilege** practices (MFA on root, no long-lived access keys on EC2, scoped IAM roles)",
        "Separate public vs private **VPC subnets** and keep S3 buckets private by default",
      ],
      whatIsConcept: "**Amazon Web Services (AWS)** provides managed on-demand cloud infrastructure organized across **Regions** (geographic data center clusters) and isolated **Availability Zones (AZs)** for high availability.",
      whyImportant: "Cloud fundamentals appear across full-stack, backend, DevOps, and system-design interviews, and understanding billing/IAM guards prevents painful mistakes.",
      whereUsed: "Startups, SaaS platforms, fintech systems, mobile backends, data pipelines, and global enterprise deployments.",
      beginnerExplanation: "Translate familiar local parts into AWS names:\n- **EC2:** A rented Linux virtual machine.\n- **ECS (Fargate):** Runs your Docker containers without managing Linux VMs yourself.\n- **Lambda:** Runs a small function only when triggered (pay per run).\n- **S3:** Infinite cloud folder for images, PDFs, and backups.\n- **RDS:** Managed PostgreSQL/MySQL with automated backups and patching.\n- **Route 53 / CloudFront:** DNS routing and global CDN caching.",
      intermediateExplanation: "Always enable **MFA on the AWS root user** and stop using it for daily work — create named IAM users or IAM Identity Center (SSO) roles instead. On EC2 or ECS, **never hardcode `AWS_ACCESS_KEY_ID` inside `.env` or Docker images**: attach an **IAM Role** scoped strictly to the exact S3 bucket prefix or secret it needs (`least privilege`). Place RDS PostgreSQL inside **private VPC subnets** reachable only from your app's Security Group, never `0.0.0.0/0`.",
      advancedExplanation: "Keep S3 buckets blocked from public access (`Block Public Access` enabled); serve private user files via short-lived **pre-signed URLs** or static assets via **CloudFront with Origin Access Control (OAC)**. Configure **AWS Budgets / Billing Alerts** on day one so runaway test resources never surprise you. Design critical apps across at least **2 Availability Zones** (Multi-AZ RDS + Application Load Balancer) to survive single-datacenter failures.",
      terminology: [
        { term: "IAM Role", definition: "Temporary identity with scoped permissions assumed by AWS services (EC2/ECS/Lambda) without static access keys." },
        { term: "VPC / Security Group", definition: "Isolated virtual private cloud network and stateful virtual firewall controlling inbound/outbound traffic." },
        { term: "S3 Pre-Signed URL", definition: "Time-limited signed link allowing a browser to upload or download one specific private S3 object securely." },
        { term: "RDS (Multi-AZ)", definition: "Managed relational database service offering automated backups, patching, and optional standby failover across AZs." },
      ],
      diagramSvgType: "flow",
      diagramTitle: "Classic Full-Stack AWS Architecture",
      diagramCaption: "Edge traffic hits Route 53/CloudFront/ALB in public subnets; apps and RDS stay protected in private subnets.",
      diagramNodes: [
        { label: "Route 53 + CF", sublabel: "DNS, TLS & CDN", tone: "slate" },
        { label: "ALB (Public)", sublabel: "Routes HTTPS traffic", tone: "blue" },
        { label: "ECS / EC2", sublabel: "Private app + IAM role", tone: "purple" },
        { label: "RDS + S3", sublabel: "Private DB + objects", tone: "emerald" },
      ],
      realWorldExamples: [
        {
          title: "Zero-Key Secure S3 Uploads",
          scenario: "A Node.js API on ECS needs to let users upload PDF resumes to S3.",
          explanation: "The ECS task assumes an **IAM Task Role** allowed only `s3:PutObject` on `arn:aws:s3:::my-app-uploads/resumes/*`, generating 2-minute pre-signed URLs — zero static AWS keys exist in code or `.env`.",
        },
        {
          title: "Preventing Accidental Public Database Exposure",
          scenario: "A student launches RDS PostgreSQL for a portfolio backend.",
          explanation: "Placing RDS in a private subnet with `Publicly accessible = No` and allowing inbound `5432` *only* from the app server's Security Group ID blocks the entire internet while allowing clean app access.",
        },
      ],
      syntaxBlock: `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": ["s3:GetObject", "s3:PutObject"],
      "Resource": "arn:aws:s3:::acme-app-uploads/avatars/*"
    }
  ]
}`,
      syntaxLanguage: "json",
      codeExamples: [
        {
          title: "AWS CLI Quick Inspection & Safe Identity Check",
          language: "bash",
          code: `# Verify which IAM identity/role is currently active
aws sts get-caller-identity
# List private S3 bucket prefix contents
aws s3 ls s3://acme-app-uploads/avatars/
# Always verify Secrets Manager secret existence (never print in CI logs)
aws secretsmanager describe-secret --secret-id prod/api/db`,
          lineByLine: [
            { line: `aws sts get-caller-identity`, explanation: "Shows exact account ID and IAM user/role before running any change." },
            { line: `aws s3 ls ...`, explanation: "Confirms scoped bucket access works cleanly without making objects public." },
            { line: `describe-secret`, explanation: "Inspects metadata safely without exposing the secret value to terminal/CI logs." },
          ],
        },
      ],
      practicalDemo: "Create a free-tier billing alarm in AWS Budgets ($5/month threshold) *before* launching any learning EC2 or RDS resource.",
      commonMistakes: [
        {
          mistake: "Attaching `AdministratorAccess` or `s3:*` on `*` to application roles and committing AWS access keys to GitHub",
          why: "Automated scrapers hijack leaked AWS keys within seconds to spin up expensive compute.",
          fix: "Use IAM Roles (temporary credentials), scope policies to exact actions and bucket ARNs, and use OIDC for GitHub Actions deployments.",
        },
        {
          mistake: "Making S3 buckets public or forgetting to stop idle EC2/RDS test instances",
          why: "Public buckets leak private user files, and forgotten resources generate surprise monthly bills.",
          fix: "Keep S3 `Block Public Access` ON, serve via pre-signed URLs/CloudFront OAC, and set AWS Budgets alerts.",
        },
      ],
      debuggingGuidance: [
        "When an EC2/ECS app times out connecting to RDS, check Security Group **inbound rules on RDS** (source = app Security Group ID) and verify both share the same VPC.",
        "When getting `AccessDenied` on S3, check *both* the IAM role policy and the S3 bucket policy (explicit `Deny` always overrides `Allow`).",
      ],
      bestPractices: [
        "Enable MFA on root, avoid static access keys via IAM roles / GitHub OIDC, store DB passwords in Secrets Manager, and keep S3/RDS private.",
        "Design for least privilege, tag resources by environment (`env=prod`), and configure automated backups + billing alarms.",
      ],
      interviewQuestions: [
        {
          question: "When would you choose AWS Lambda vs ECS Fargate vs EC2?",
          answer: "Use **Lambda** for short-lived, event-driven, spiky workloads (webhooks, image resizing, scheduled jobs). Use **ECS Fargate** for containerized web APIs/workers without patching Linux servers. Use **EC2** when you need full OS control, custom networking/GPUs, or predictable long-running compute optimized with Savings Plans.",
          difficulty: "Intermediate",
        },
        {
          question: "Why should an app running on EC2 or ECS use an IAM Role instead of hardcoded `AWS_ACCESS_KEY_ID`?",
          answer: "IAM Roles provide automatically rotated, short-lived temporary credentials directly via metadata endpoints — eliminating static secrets in `.env` files, Docker images, or Git history and making least-privilege scoping simple.",
          difficulty: "Intermediate",
        },
      ],
      lessonSummary: "Focus on core AWS building blocks — IAM roles (least privilege), VPC/Security Groups, EC2/ECS/Lambda, private S3 (pre-signed URLs/CloudFront), managed RDS, Secrets Manager, and CloudWatch — plus billing alerts from day one.",
      practicePrompts: [
        "Draw which AWS services sit in public subnets vs private subnets for a Dockerized Next.js + PostgreSQL app.",
        "Narrow an overly broad IAM policy (`Action: '*', Resource: '*'`) to read-only access on a single Secrets Manager secret.",
      ],
      completionChecklist: [
        "I can map compute, object storage, database, DNS/CDN, and monitoring to core AWS services",
        "I apply IAM least privilege with roles instead of static keys and keep root MFA-protected",
        "I keep S3 buckets and RDS instances private behind Security Groups and pre-signed URLs",
      ],
    },
    quiz: {
      slug: "quiz-aws-core-services",
      title: "AWS Core Services",
      category: "Cloud",
      questions: [
        {
          prompt: "How should a containerized API on AWS ECS authenticate when uploading files to an S3 bucket?",
          options: [
            "Hardcode the root user's access key in `.env`",
            "Make the S3 bucket completely public for read and write",
            "Attach a least-privilege IAM Task Role scoped to the specific bucket prefix",
            "Commit credentials inside `Dockerfile`",
          ],
          correctIdx: 2,
          explanation: "IAM Task Roles deliver short-lived temporary credentials scoped strictly to needed actions and resources.",
          topicTag: "IAM",
        },
        {
          prompt: "Which AWS service provides managed PostgreSQL with automated backups and Multi-AZ failover options?",
          options: [
            "S3",
            "Route 53",
            "RDS",
            "CloudFront",
          ],
          correctIdx: 2,
          explanation: "Amazon RDS manages relational databases like PostgreSQL and MySQL.",
          topicTag: "Databases",
        },
        {
          prompt: "How do you let a signed-in user securely download a private PDF from S3 without making the bucket public?",
          options: [
            "Generate a short-lived S3 pre-signed URL after verifying authorization on the backend",
            "Disable S3 Block Public Access permanently",
            "Email the root password to the user",
            "Rename the file to `secret.pdf`",
          ],
          correctIdx: 0,
          explanation: "Pre-signed URLs grant time-limited, cryptographic access to one exact private object.",
          topicTag: "S3 Security",
        },
      ],
    },
    assignment: {
      title: "Design a Production AWS Architecture Diagram & Policy",
      prompt: "Document the minimal AWS architecture for a full-stack web app (frontend assets, Node.js Docker API, PostgreSQL, file uploads, secrets, logs) plus one least-privilege IAM policy JSON.",
      deliverables: [
        "Text/Mermaid architecture mapping each component to an AWS service and subnet (public vs private)",
        "Least-privilege IAM JSON policy for S3 avatar uploads",
        "Cost & security guardrails checklist (MFA, billing alert, backups)",
      ],
      rubric: [
        "RDS placed in private subnet with restricted Security Group",
        "No static IAM access keys or public S3 write policies",
        "Clear rationale for compute choice (EC2 vs ECS vs Lambda)",
      ],
      estimatedMinutes: 50,
    },
  },

  {
    stageSlug: "stage-12-devops-and-cloud",
    courseSlug: "docker-cicd-cloud",
    courseTitle: "DevOps, Docker & Cloud Basics",
    courseSubtitle: "Linux servers, domains, SSL, env vars, Docker, GitHub Actions CI/CD, AWS & Azure.",
    courseDescription: "Bridge the gap from `localhost:3000` to reliable, monitored production deployments.",
    courseLevel: "Advanced",
    courseIcon: "Cloud",
    moduleSlug: "cloud-platforms-observability",
    moduleTitle: "Cloud Platforms & Observability",
    moduleDescription: "Navigate core AWS and Azure building blocks and instrument logs, metrics, and alerts.",
    slug: "microsoft-azure-core-services",
    title: "Microsoft Azure Core Services",
    summary: "Map full-stack apps onto Azure equivalents: Resource Groups, Microsoft Entra ID & Managed Identities, App Service / Container Apps, Blob Storage, Key Vault, and Azure PostgreSQL.",
    estimatedMinutes: 45,
    difficulty: "Intermediate",
    prerequisites: ["aws-core-services"],
    skillTags: ["Azure", "Cloud", "Microsoft Learn", "Managed Identity", "DevOps"],
    references: [
      { label: "Microsoft Azure Documentation", url: "https://learn.microsoft.com/en-us/azure/", source: "Microsoft Learn" },
      { label: "Azure Managed Identities Overview", url: "https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/overview", source: "Microsoft Learn" },
    ],
    officialReferences: [
      { label: "Microsoft Azure Documentation", url: "https://learn.microsoft.com/en-us/azure/", source: "Microsoft Learn", verification: "link only" },
      { label: "Azure Managed Identities Overview", url: "https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/overview", source: "Microsoft Learn", verification: "link only" },
    ],
    content: {
      introduction: "If you already know AWS concepts, learning **Microsoft Azure** is mostly mapping the same cloud ideas onto Azure's clean hierarchy (**Tenant → Subscription → Resource Group → Resource**). Azure dominates enterprise organizations, Microsoft 365 ecosystems, .NET/Java shops, and global GCCs.",
      objectives: [
        "Organize Azure workloads cleanly using Subscriptions and Resource Groups for isolated lifecycle & cost tracking",
        "Map core services between AWS and Azure (App Service, Container Apps, Functions, Blob Storage, Flexible Server for PostgreSQL, Key Vault, Azure Monitor)",
        "Use **Managed Identities** and **RBAC** instead of connection strings or shared storage keys",
      ],
      whatIsConcept: "**Microsoft Azure** is Microsoft's cloud platform grouping every resource (VMs, databases, storage accounts, secrets) inside a **Resource Group** scoped under a **Subscription** governed by **Microsoft Entra ID** RBAC permissions.",
      whyImportant: "Many enterprise, fintech, healthcare, and consulting employers deploy on Azure alongside GitHub Enterprise and Entra ID SSO.",
      whereUsed: "Enterprise web apps, .NET & Spring Boot backends, hybrid cloud systems, AI/OpenAI workloads, and internal corporate platforms.",
      beginnerExplanation: "Think of an Azure **Resource Group** like a labeled project folder: put your staging web app, staging database, and staging storage inside `rg-devpath-staging`. Delete that one folder when done, and every staging resource and its bill disappears cleanly together.",
      intermediateExplanation: "Quick AWS → Azure cheat sheet:\n- EC2 → **Azure Virtual Machines**\n- ECS Fargate → **Azure Container Apps**\n- Elastic Beanstalk → **Azure App Service**\n- Lambda → **Azure Functions**\n- S3 → **Azure Blob Storage**\n- RDS PostgreSQL → **Azure Database for PostgreSQL (Flexible Server)**\n- Secrets Manager → **Azure Key Vault**\n- IAM Roles → **Managed Identities + Azure RBAC**\n- CloudWatch → **Azure Monitor / Application Insights**",
      advancedExplanation: "Attach a **User-Assigned** or **System-Assigned Managed Identity** to App Service / Container Apps so the app authenticates to Azure Key Vault, Blob Storage, and Azure PostgreSQL with **zero secrets or static connection strings** stored in environment variables. Scope Azure RBAC roles (`Storage Blob Data Contributor`, `Key Vault Secrets User`) to the narrowest Resource Group or resource scope. Combine **Virtual Networks (VNet) + Private Endpoints** to keep database traffic completely off the public internet.",
      terminology: [
        { term: "Resource Group", definition: "Logical container holding related Azure resources sharing the same lifecycle, access rules, and cost tracking." },
        { term: "Microsoft Entra ID", definition: "Azure's identity and access management service (formerly Azure AD) handling users, SSO, and RBAC." },
        { term: "Managed Identity", definition: "Automatically managed identity assigned to an Azure compute resource so it accesses Key Vault/Blob/DB with zero hardcoded secrets." },
        { term: "Azure Key Vault", definition: "Managed vault securely storing secrets, API keys, and TLS certificates with audit logging and RBAC." },
      ],
      diagramSvgType: "layers",
      diagramTitle: "Azure Governance Hierarchy",
      diagramCaption: "Policies, budgets, and RBAC inherit downward from Subscription to Resource Groups to individual resources.",
      diagramNodes: [
        { label: "Entra ID Tenant", sublabel: "Users, SSO & identity", tone: "slate" },
        { label: "Subscription", sublabel: "Billing & budget alerts", tone: "blue" },
        { label: "Resource Group", sublabel: "rg-app-prod / staging", tone: "purple" },
        { label: "App + Key Vault", sublabel: "Managed Identity + RBAC", tone: "emerald" },
      ],
      realWorldExamples: [
        {
          title: "Secretless Key Vault Integration",
          scenario: "A Spring Boot app on Azure Container Apps needs a third-party webhook secret.",
          explanation: "Assigning a Managed Identity with the `Key Vault Secrets User` role lets Container Apps pull the secret straight from Key Vault automatically without pasting keys into GitHub or app settings.",
        },
        {
          title: "Clean Ephemeral PR Environments",
          scenario: "A team creates a temporary preview environment for a major release.",
          explanation: "Provisioning everything inside `rg-preview-142` via Bicep/Terraform allows deleting the entire environment with one command (`az group delete -n rg-preview-142`).",
        },
      ],
      syntaxBlock: `# Azure CLI workflow: inspect identity, list Resource Groups, create scoped container app group
az account show --query "{name:name, id:id, tenantId:tenantId}"
az group create --name rg-devpath-staging --location centralindia
az group list --output table`,
      syntaxLanguage: "bash",
      codeExamples: [
        {
          title: "Assigning Least-Privilege Blob Role to a Managed Identity",
          language: "bash",
          code: `az role assignment create \\
  --assignee-object-id "$APP_PRINCIPAL_ID" \\
  --assignee-principal-type ServicePrincipal \\
  --role "Storage Blob Data Contributor" \\
  --scope "$STORAGE_CONTAINER_ID"`,
          lineByLine: [
            { line: `--assignee-object-id "$APP_PRINCIPAL_ID"`, explanation: "Targets the app's Managed Identity instead of a shared human account." },
            { line: `--role "Storage Blob Data Contributor"`, explanation: "Grants data read/write only — cannot delete the entire storage account." },
            { line: `--scope "$STORAGE_CONTAINER_ID"`, explanation: "Restricts access strictly to one container instead of the whole Subscription." },
          ],
        },
      ],
      practicalDemo: "Create a mental mapping table comparing your favorite AWS project's 5 services directly to their Azure equivalents.",
      commonMistakes: [
        {
          mistake: "Using Storage Account Master Keys or broad `Owner` / `Contributor` roles for runtime apps",
          why: "Storage keys bypass per-container RBAC and grant full read/write/delete across the account until manually rotated.",
          fix: "Use Managed Identities with scoped data-plane RBAC roles (`Storage Blob Data Reader/Contributor`).",
        },
        {
          mistake: "Mixing dev, staging, and prod resources inside one single Resource Group",
          why: "Makes cleanup risky, blurs billing attribution, and increases the blast radius of accidental role grants or deletions.",
          fix: "Separate Resource Groups by environment (`rg-app-dev`, `rg-app-staging`, `rg-app-prod`).",
        },
      ],
      debuggingGuidance: [
        "When a Managed Identity gets `403 AuthorizationPermissionMismatch` on Blob Storage, verify you assigned a **data-plane** role (`Storage Blob Data Contributor`), not just the control-plane `Contributor` role.",
        "Use **Azure Monitor / Log Analytics** (`ContainerAppConsoleLogs` or App Service Log Stream) to inspect startup crashes and missing Key Vault references.",
      ],
      bestPractices: [
        "Group resources by environment inside separate Resource Groups, set Azure Cost Management budgets, and prefer Managed Identities + Key Vault over static keys.",
        "Define repeatable infrastructure using Bicep or Terraform rather than clicking manually in the Azure Portal.",
      ],
      interviewQuestions: [
        {
          question: "What is an Azure Managed Identity and what problem does it solve?",
          answer: "A Managed Identity is an automatically rotated Entra ID identity attached to an Azure resource (like App Service, Container Apps, or a VM). It lets the app authenticate to Key Vault, Blob Storage, or PostgreSQL via Azure RBAC without storing passwords, connection strings, or access keys in code or environment variables.",
          difficulty: "Intermediate",
        },
        {
          question: "How do AWS S3, RDS, Secrets Manager, and CloudWatch map to Azure?",
          answer: "S3 → **Azure Blob Storage**; RDS PostgreSQL → **Azure Database for PostgreSQL (Flexible Server)**; Secrets Manager → **Azure Key Vault**; CloudWatch → **Azure Monitor & Application Insights**.",
          difficulty: "Beginner",
        },
      ],
      lessonSummary: "Azure mirrors familiar cloud primitives inside a clean Entra ID → Subscription → Resource Group hierarchy. Separate environments by Resource Group, protect secrets with Key Vault, and favor Managed Identities with least-privilege RBAC.",
      practicePrompts: [
        "Name the exact Azure Resource Groups and services you would create for a React + Spring Boot + PostgreSQL app.",
        "Explain the difference between the Azure `Contributor` role and `Storage Blob Data Contributor`.",
      ],
      completionChecklist: [
        "I understand Azure's Subscription → Resource Group → Resource hierarchy",
        "I can map core AWS services cleanly to their Microsoft Azure equivalents",
        "I know why Managed Identities + Key Vault beat static connection strings",
      ],
    },
    quiz: {
      slug: "quiz-microsoft-azure-core-services",
      title: "Microsoft Azure Core Services",
      category: "Cloud",
      questions: [
        {
          prompt: "Which Azure feature lets an App Service read secrets from Azure Key Vault without storing static keys or passwords?",
          options: [
            "Public anonymous access",
            "Managed Identity with scoped Azure RBAC",
            "Storage master key committed to Git",
            "Disabling HTTPS",
          ],
          correctIdx: 1,
          explanation: "Managed Identities provide automatic Entra ID authentication with zero hardcoded credentials.",
          topicTag: "Identity & Security",
        },
        {
          prompt: "Which Azure service is the closest equivalent to AWS S3 for storing uploaded images, PDFs, and backups?",
          options: [
            "Azure Key Vault",
            "Azure Blob Storage",
            "Azure Functions",
            "Microsoft Entra ID",
          ],
          correctIdx: 1,
          explanation: "Azure Blob Storage is Azure's scalable object storage service equivalent to AWS S3.",
          topicTag: "Storage",
        },
        {
          prompt: "Why should dev, staging, and production workloads live in separate Azure Resource Groups?",
          options: [
            "Azure forbids more than 2 resources per group",
            "It isolates lifecycle deletion, RBAC blast radius, and cost tracking cleanly per environment",
            "It removes the need for backups",
            "It lowers database latency automatically",
          ],
          correctIdx: 1,
          explanation: "Separate Resource Groups keep permissions, budgets, and cleanup cleanly isolated by environment.",
          topicTag: "Governance",
        },
      ],
    },
    assignment: {
      title: "Create an AWS-to-Azure Architecture Translation",
      prompt: "Translate a full-stack web app (Docker API, static assets, PostgreSQL, secrets, uploads, monitoring) into an Azure Resource Group blueprint using Managed Identities and RBAC roles.",
      deliverables: [
        "Service mapping table (app need → AWS service → Azure equivalent)",
        "Resource Group layout for `staging` and `prod`",
        "RBAC role assignment list following least privilege (no `Owner` for apps)",
      ],
      rubric: [
        "Accurate Azure data-plane roles named for Blob Storage and Key Vault",
        "No static storage keys or public DB exposure",
        "Clear separation between staging and production Resource Groups",
      ],
      estimatedMinutes: 40,
    },
  },
  {
    stageSlug: "stage-12-devops-and-cloud",
    courseSlug: "docker-cicd-cloud",
    courseTitle: "DevOps, Docker & Cloud Basics",
    courseSubtitle: "Linux servers, domains, SSL, env vars, Docker, GitHub Actions CI/CD, AWS & Azure.",
    courseDescription: "Bridge the gap from `localhost:3000` to reliable, monitored production deployments.",
    courseLevel: "Advanced",
    courseIcon: "Cloud",
    moduleSlug: "cloud-platforms-observability",
    moduleTitle: "Cloud Platforms & Observability",
    moduleDescription: "Navigate core AWS and Azure building blocks and instrument logs, metrics, and alerts.",
    slug: "monitoring-logging-and-alerts",
    title: "Monitoring and Logging",
    summary: "Master the three pillars of observability — structured JSON logs, metrics (RED/Golden Signals), and distributed traces — plus health endpoints and actionable alerts.",
    estimatedMinutes: 45,
    difficulty: "Intermediate",
    prerequisites: ["docker-cicd-and-cloud-deployment"],
    skillTags: ["Observability", "Logging", "Monitoring", "Alerts", "OpenTelemetry", "DevOps"],
    references: [
      { label: "OpenTelemetry Documentation", url: "https://opentelemetry.io/docs/", source: "OpenTelemetry" },
      { label: "Google SRE Book — Monitoring Distributed Systems", url: "https://sre.google/sre-book/monitoring-distributed-systems/", source: "Google SRE" },
    ],
    officialReferences: [
      { label: "OpenTelemetry Documentation", url: "https://opentelemetry.io/docs/", source: "OpenTelemetry", verification: "link only" },
      { label: "Google SRE Book — Monitoring Distributed Systems", url: "https://sre.google/sre-book/monitoring-distributed-systems/", source: "Google SRE", verification: "link only" },
    ],
    content: {
      introduction: "Shipping code without monitoring means discovering outages only when angry users tweet or message support. Solid **structured logging**, **metrics**, **distributed tracing**, and **symptom-based alerts** let you spot regressions in minutes and pinpoint exact root causes calmly.",
      objectives: [
        "Distinguish the three observability pillars: **Logs**, **Metrics**, and **Traces**",
        "Emit structured JSON logs with request/correlation IDs while redacting passwords, tokens, and PII",
        "Monitor the Four Golden Signals (Latency, Traffic, Errors, Saturation) and design actionable, low-noise alerts",
      ],
      whatIsConcept: "**Monitoring** answers *'is the system healthy right now?'* using dashboards and alerts. **Observability** goes further — answering *'why is this specific request failing or slow?'* by correlating **structured logs**, **aggregated metrics**, and **distributed traces** (standardized via **OpenTelemetry**).",
      whyImportant: "Every production incident revolves around two numbers: **MTTD** (how fast you detect it) and **MTTR** (how fast you diagnose and fix it). Good telemetry slashes both.",
      whereUsed: "Every live SaaS platform, API backend, e-commerce checkout, cloud microservice, and on-call engineering team.",
      beginnerExplanation: "Think of running a car:\n- **Metrics** are the dashboard gauges (speed, engine temperature, fuel level) — cheap to watch continuously.\n- **Logs** are the mechanic's timestamped event diary ('brake sensor tripped at 10:04:12').\n- **Traces** follow one specific journey from start to finish ('user request spent 4 ms in Auth, 12 ms in Service, and 850 ms in PostgreSQL').",
      intermediateExplanation: "Replace messy `console.log('user ' + id + ' failed')` strings with **structured JSON logs** (using libraries like `pino`, `winston`, or Python `structlog`) containing consistent keys: `timestamp`, `level`, `service`, `requestId`, `route`, `status`, and `durationMs`. Always **redact secrets** (Authorization headers, cookies, passwords, API keys, card numbers) before logs leave your app. Expose a lightweight `/api/health` endpoint checking critical dependencies cleanly.",
      advancedExplanation: "Alert on **user-facing symptoms** (e.g., `5xx error rate > 2% for 5 min` or `p99 checkout latency > 1.5s`), NOT noisy causes (e.g., a brief 85% CPU spike that affected zero users). Watch **p95 / p99 tail latency** instead of averages — averages hide the slowest 1% of users! Adopt **OpenTelemetry (OTel)** SDKs so logs, metrics, and traces share a single `traceId` without vendor lock-in across Grafana/Prometheus, CloudWatch, Azure Monitor, Datadog, or Sentry.",
      terminology: [
        { term: "Structured Logging", definition: "Emitting machine-parseable JSON log events with consistent fields (`level`, `requestId`, `durationMs`) instead of free-form prose." },
        { term: "Four Golden Signals", definition: "Google SRE core metrics: **Latency**, **Traffic**, **Errors**, and **Saturation**." },
        { term: "Distributed Trace", definition: "Timeline linking spans across services/DB calls for one request via a shared `traceId`." },
        { term: "p95 / p99 Latency", definition: "Response time below which 95% or 99% of requests finish — exposes slow outliers hidden by averages." },
      ],
      diagramSvgType: "flow",
      diagramTitle: "Observability Pipeline",
      diagramCaption: "Correlate structured logs, metrics, and traces via a shared requestId/traceId to shrink incident resolution time.",
      diagramNodes: [
        { label: "App Telemetry", sublabel: "Logs + Metrics + Traces", tone: "blue" },
        { label: "Redact & Ship", sublabel: "Strip secrets / OTel", tone: "purple" },
        { label: "Dashboards", sublabel: "Golden Signals + p95/p99", tone: "cyan" },
        { label: "Actionable Alerts", sublabel: "Symptom + runbook link", tone: "emerald" },
      ],
      realWorldExamples: [
        {
          title: "Catching a Slow Database Query Before Outage",
          scenario: "Average API latency stayed at 120 ms, yet enterprise users reported timeouts.",
          explanation: "Monitoring **p99 latency** revealed a spike to 4.2 seconds, and clicking into the correlated `traceId` pointed straight to an unindexed PostgreSQL query on large organizations.",
        },
        {
          title: "Eliminating On-Call Alert Fatigue",
          scenario: "Engineers ignored Slack alerts after 40 nightly pings for harmless 80% CPU spikes.",
          explanation: "Replacing CPU-only alerts with symptom-based alerts (`5xx rate > 2% for 5m` or `disk > 90%`) linked to concise runbooks cut noise by 90% while catching real outages immediately.",
        },
      ],
      syntaxBlock: `// Structured JSON log with requestId + redaction (conceptual pino setup)
import pino from "pino";

export const logger = pino({
  level: process.env.LOG_LEVEL ?? "info",
  redact: ["req.headers.authorization", "req.headers.cookie", "*.password", "*.token"],
});

logger.info({ requestId: "req_9f2a", method: "POST", path: "/api/orders", status: 201, durationMs: 42 }, "request completed");`,
      syntaxLanguage: "typescript",
      codeExamples: [
        {
          title: "Clean Liveness & Readiness Health Endpoint",
          language: "typescript",
          code: `app.get("/api/health", async (_req, res) => {
  try {
    await db.query("SELECT 1");
    res.status(200).json({ status: "ok", db: "up" });
  } catch (err) {
    logger.error({ err }, "healthcheck db failure");
    res.status(503).json({ status: "degraded", db: "down" });
  }
});`,
          lineByLine: [
            { line: `await db.query("SELECT 1")`, explanation: "Lightweight connectivity probe verifying the database responds without heavy work." },
            { line: `res.status(503)`, explanation: "Signals load balancers/orchestrators not to send traffic until dependency recovers." },
            { line: `logger.error({ err }, ...)`, explanation: "Logs structured error details internally without leaking DB connection strings in HTTP JSON." },
          ],
        },
      ],
      practicalDemo: "Wrap one Express route with `performance.now()` timing and emit a single JSON log line containing `requestId`, `method`, `path`, `status`, and `durationMs` — observe how effortlessly you can filter it with `jq`.",
      commonMistakes: [
        {
          mistake: "Logging raw request bodies, `Authorization` headers, cookies, or passwords",
          why: "Log aggregators often have wider access and longer retention than production databases, turning logs into a massive credential leak.",
          fix: "Configure explicit log redaction lists and log only non-sensitive IDs (`userId`, `requestId`, `orderId`).",
        },
        {
          mistake: "Relying only on average latency and alerting on every temporary CPU blip",
          why: "Averages mask severe slowdowns affecting your heaviest users, and noisy alerts train engineers to mute critical pages.",
          fix: "Track `p95`/`p99` percentiles and alert on sustained user-facing symptoms with links to actionable runbooks.",
        },
      ],
      debuggingGuidance: [
        "When a user reports 'something broke', ask for the `X-Request-Id` response header (or timestamp + route) and filter your structured logs directly by `requestId`.",
        "Always check **Saturation** metrics (DB connection pool usage, disk space, memory) alongside 5xx spikes — exhausted pools cause cascading timeouts.",
      ],
      bestPractices: [
        "Emit structured JSON logs with `requestId`/`traceId`, redact secrets/PII centrally, expose `/api/health`, and track the Four Golden Signals.",
        "Attach a brief runbook link to every page-worthy alert explaining how to verify impact and mitigate first.",
      ],
      interviewQuestions: [
        {
          question: "What are the three pillars of observability, and how do they complement each other?",
          answer: "**Metrics** are cheap numeric time-series showing *that* something is wrong (error rate, p99 latency). **Logs** are detailed timestamped events showing *what* happened inside a service. **Traces** follow one request across services and DB queries showing *where* the time or failure occurred.",
          difficulty: "Beginner",
        },
        {
          question: "Why should teams monitor p95/p99 latency instead of just average latency?",
          answer: "Averages hide painful outliers. If 95% of requests finish in 50 ms and 5% hang for 4 seconds, the average looks fine (~247 ms), yet 1 in 20 users experiences a broken, frustrating app. Percentiles expose tail latency clearly.",
          difficulty: "Intermediate",
        },
      ],
      lessonSummary: "Observability combines redacted structured JSON logs, Golden Signal metrics (`p95`/`p99`), and OpenTelemetry traces tied together by `requestId`/`traceId` — paired with health checks and low-noise symptom-based alerts.",
      practicePrompts: [
        "List the 4 alert rules (with thresholds and duration) you would configure first for a production REST API + PostgreSQL service.",
        "Rewrite `console.log('Login failed for ' + req.body.email + ' pw=' + req.body.password)` into a safe structured log call.",
      ],
      completionChecklist: [
        "I can explain logs, metrics, traces, and the Four Golden Signals",
        "I emit structured JSON logs with `requestId` and explicit secret/PII redaction",
        "I monitor `p95`/`p99` latency and design symptom-based, low-noise alerts",
      ],
    },
    quiz: {
      slug: "quiz-monitoring-logging-alerts",
      title: "Monitoring, Logging & Alerts",
      category: "DevOps",
      questions: [
        {
          prompt: "Which of the following is Google SRE's Four Golden Signals set?",
          options: [
            "CPU, RAM, Disk, Fans",
            "Latency, Traffic, Errors, Saturation",
            "HTML, CSS, JS, SQL",
            "Build, Push, Pull, Merge",
          ],
          correctIdx: 1,
          explanation: "The Four Golden Signals measure Latency, Traffic, Errors, and Saturation.",
          topicTag: "Metrics",
        },
        {
          prompt: "Which field must NEVER be written into application log files?",
          options: [
            "requestId",
            "durationMs",
            "HTTP status code",
            "User passwords, session cookies, or Authorization bearer tokens",
          ],
          correctIdx: 3,
          explanation: "Always redact credentials, tokens, cookies, and sensitive PII before logs are emitted.",
          topicTag: "Security",
        },
        {
          prompt: "Why is `p99` latency usually more informative than average latency?",
          options: [
            "Average latency cannot be calculated for JSON APIs",
            "p99 reveals slow worst-case requests experienced by users that averages hide",
            "p99 ignores database queries",
            "p99 is always smaller than the average",
          ],
          correctIdx: 1,
          explanation: "Averages smooth over painful outliers; p99 captures the latency experienced by the slowest 1% of requests.",
          topicTag: "Observability",
        },
      ],
    },
    assignment: {
      title: "Instrument Structured Logs, Health Check & Alert Plan",
      prompt: "Add request-ID structured JSON logging (with secret redaction) and a `/api/health` endpoint to a sample API, and write a 1-page alerting plan covering the Four Golden Signals.",
      deliverables: [
        "Redacted JSON logger middleware attaching `X-Request-Id` and `durationMs`",
        "`/api/health` endpoint returning `200` / `503` based on lightweight DB probe",
        "Alert table with 4 symptom-based rules (metric, threshold, window, first runbook step)",
      ],
      rubric: [
        "Zero passwords, cookies, or `Authorization` headers logged",
        "Alert rules target sustained symptoms rather than momentary CPU blips",
        "Health endpoint does not expose internal credentials or stack traces",
      ],
      estimatedMinutes: 45,
    },
  },
];
