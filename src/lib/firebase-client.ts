import { initializeApp, getApps, getApp, type FirebaseApp } from "firebase/app";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  sendPasswordResetEmail,
  browserLocalPersistence,
  setPersistence,
  type Auth,
  type User as FirebaseUser,
} from "firebase/auth";
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  collection,
  onSnapshot,
  serverTimestamp,
  orderBy,
  query,
  type Firestore,
  type Unsubscribe,
  type Timestamp,
} from "firebase/firestore";

export const firebaseConfig = {
  apiKey:
    process.env.NEXT_PUBLIC_FIREBASE_API_KEY ||
    "AIzaSyBCD7EYrw4HLIDO0CKn3MYJiq-mpbBcXTU",
  authDomain:
    process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN ||
    "devpath-c0b7e.firebaseapp.com",
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "devpath-c0b7e",
  storageBucket:
    process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET ||
    "devpath-c0b7e.firebasestorage.app",
  messagingSenderId:
    process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "978619266365",
  appId:
    process.env.NEXT_PUBLIC_FIREBASE_APP_ID ||
    "1:978619266365:web:41dd79a0793e62c9640154",
};

const USERNAME_DOMAIN = "users.devpath.app";
const ADMIN_USERNAME = "devpath2026";

export type UserApprovalStatus = "pending" | "approved" | "rejected" | "disabled";

export interface SparkUserRecord {
  uid: string;
  username: string;
  name: string;
  email: string;
  role: "ADMIN" | "STUDENT";
  status: UserApprovalStatus;
  adminNote?: string;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
  approvedAt?: Timestamp | null;
}

export function isFirebaseAuthEnabled(): boolean {
  return process.env.NEXT_PUBLIC_USE_FIREBASE_AUTH === "1";
}

export function normalizeIdentifierToEmail(raw: string): string {
  const cleaned = raw.trim().toLowerCase();
  if (cleaned.includes("@")) return cleaned;
  return `${cleaned}@${USERNAME_DOMAIN}`;
}

export function extractUsername(email?: string | null): string {
  if (!email) return "user";
  return email.split("@")[0].toLowerCase();
}

export function isValidUsername(raw: string): boolean {
  const cleaned = raw.trim();
  if (cleaned.includes("@")) return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned);
  return /^[a-zA-Z0-9._-]{3,30}$/.test(cleaned);
}

export function isAdminFirebaseUser(email?: string | null): boolean {
  if (!email) return false;
  return email.toLowerCase() === `${ADMIN_USERNAME}@${USERNAME_DOMAIN}`;
}

export function formatDisplayName(
  displayName?: string | null,
  email?: string | null
): string {
  if (displayName && displayName.trim()) return displayName.trim();
  if (!email) return "Learner";
  return email.split("@")[0];
}

let cachedApp: FirebaseApp | null = null;
let cachedAuth: Auth | null = null;
let cachedDb: Firestore | null = null;

function ensureApp(): FirebaseApp {
  if (!cachedApp) {
    cachedApp = getApps().length ? getApp() : initializeApp(firebaseConfig);
  }
  return cachedApp;
}

export function getFirebaseAuth(): Auth {
  if (cachedAuth) return cachedAuth;
  cachedAuth = getAuth(ensureApp());
  setPersistence(cachedAuth, browserLocalPersistence).catch(() => {});
  return cachedAuth;
}

export function getFirebaseDb(): Firestore {
  if (cachedDb) return cachedDb;
  cachedDb = getFirestore(ensureApp());
  return cachedDb;
}

export function formatFirebaseAuthError(err: unknown): string {
  const code =
    typeof err === "object" && err !== null && "code" in err
      ? String((err as { code?: unknown }).code)
      : "";

  switch (code) {
    case "auth/email-already-in-use":
      return "This username is already taken. Please switch to Login.";
    case "auth/invalid-email":
      return "Invalid username format. Use 3–30 letters, numbers, dots, underscores, or hyphens.";
    case "auth/weak-password":
      return "Password is too weak. Use at least 6 characters.";
    case "auth/user-not-found":
    case "auth/invalid-credential":
    case "auth/wrong-password":
      return "Invalid username or password. If you're new here, switch to Register.";
    case "auth/too-many-requests":
      return "Too many attempts. Please wait a minute and try again.";
    case "auth/network-request-failed":
      return "Network error. Please check your internet connection.";
    case "auth/operation-not-allowed":
    case "auth/configuration-not-found":
      return "Sign-in isn't enabled yet in Firebase Console. Enable Authentication → Sign-in method → Email/Password.";
    case "permission-denied":
      return "Database permission denied. Ask the admin to deploy firestore.rules in Firebase Console.";
    default:
      return err instanceof Error && err.message
        ? err.message.replace(/^Firebase:\s*/i, "")
        : "Something went wrong. Please try again.";
  }
}

export async function ensureUserRecord(user: FirebaseUser): Promise<void> {
  const db = getFirebaseDb();
  const ref = doc(db, "users", user.uid);
  const isAdmin = isAdminFirebaseUser(user.email);

  const snap = await getDoc(ref);
  if (!snap.exists()) {
    let autoApprove = false;
    if (!isAdmin) {
      try {
        const cfgSnap = await getDoc(doc(db, "siteConfig", "global"));
        if (cfgSnap.exists() && cfgSnap.data()?.requireApproval === false) {
          autoApprove = true;
        }
      } catch {
        autoApprove = false;
      }
    }
    const initialStatus: UserApprovalStatus = isAdmin || autoApprove ? "approved" : "pending";
    await setDoc(ref, {
      uid: user.uid,
      username: extractUsername(user.email),
      name: formatDisplayName(user.displayName, user.email),
      email: (user.email || "").toLowerCase(),
      role: isAdmin ? "ADMIN" : "STUDENT",
      status: initialStatus,
      adminNote: "",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      ...(initialStatus === "approved" ? { approvedAt: serverTimestamp() } : {}),
    });
  } else if (isAdmin) {
    const data = snap.data() as Partial<SparkUserRecord>;
    if (data.role !== "ADMIN" || data.status !== "approved") {
      await updateDoc(ref, {
        role: "ADMIN",
        status: "approved",
        updatedAt: serverTimestamp(),
        approvedAt: serverTimestamp(),
      });
    }
  }
}

export function subscribeUserRecord(
  uid: string,
  onData: (record: SparkUserRecord | null) => void,
  onError: (err: unknown) => void
): Unsubscribe {
  const db = getFirebaseDb();
  return onSnapshot(
    doc(db, "users", uid),
    (snap) => {
      onData(snap.exists() ? (snap.data() as SparkUserRecord) : null);
    },
    onError
  );
}

export function subscribeAllUsers(
  onData: (records: SparkUserRecord[]) => void,
  onError: (err: unknown) => void
): Unsubscribe {
  const db = getFirebaseDb();
  const q = query(collection(db, "users"), orderBy("createdAt", "desc"));
  return onSnapshot(
    q,
    (snap) => {
      onData(snap.docs.map((d) => d.data() as SparkUserRecord));
    },
    onError
  );
}

export async function adminSetUserStatus(
  uid: string,
  status: UserApprovalStatus
): Promise<void> {
  const db = getFirebaseDb();
  await updateDoc(doc(db, "users", uid), {
    status,
    updatedAt: serverTimestamp(),
    ...(status === "approved" ? { approvedAt: serverTimestamp() } : {}),
  });
}

export async function adminDeleteUserRecord(uid: string): Promise<void> {
  const db = getFirebaseDb();
  await deleteDoc(doc(db, "users", uid));
}

export async function firebaseRegister(
  name: string,
  username: string,
  password: string
) {
  if (!isValidUsername(username)) {
    throw new Error(
      "Username must be 3–30 characters using only letters, numbers, dots, underscores, or hyphens."
    );
  }
  const auth = getFirebaseAuth();
  const mappedEmail = normalizeIdentifierToEmail(username);
  const cred = await createUserWithEmailAndPassword(auth, mappedEmail, password);
  const finalName = name.trim() || username.trim();
  await updateProfile(cred.user, { displayName: finalName });
  try {
    await ensureUserRecord(cred.user);
  } catch {
    // AuthGate will surface the exact Firestore setup/rules status cleanly
  }
  return cred.user;
}

export async function firebaseLogin(username: string, password: string) {
  if (!isValidUsername(username)) {
    throw new Error("Please enter a valid username (3–30 characters).");
  }
  const auth = getFirebaseAuth();
  const mappedEmail = normalizeIdentifierToEmail(username);
  const cred = await signInWithEmailAndPassword(auth, mappedEmail, password);
  try {
    await ensureUserRecord(cred.user);
  } catch {
    // AuthGate handles status subscription cleanly
  }
  return cred.user;
}

export async function firebaseResetPassword(identifier: string) {
  const auth = getFirebaseAuth();
  await sendPasswordResetEmail(auth, normalizeIdentifierToEmail(identifier));
}

export async function firebaseLogout() {
  const auth = getFirebaseAuth();
  await signOut(auth);
}
