import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type Timestamp,
  type Unsubscribe,
} from "firebase/firestore";
import { getFirebaseDb } from "./firebase-client";

export interface SiteConfig {
  siteName: string;
  tagline: string;
  allowRegistrations: boolean;
  requireApproval: boolean;
  maintenanceMode: boolean;
  maintenanceMessage: string;
  showAnnouncementsBanner: boolean;
  featureAiTools: boolean;
  featureCodingLabs: boolean;
  updatedAt?: Timestamp | null;
}

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  siteName: "DEVPATH",
  tagline: "Learn. Build. Practice. Become a Software Engineer.",
  allowRegistrations: true,
  requireApproval: true,
  maintenanceMode: false,
  maintenanceMessage: "DEVPATH is currently receiving updates. Please check back shortly.",
  showAnnouncementsBanner: true,
  featureAiTools: true,
  featureCodingLabs: true,
};

export type AnnouncementTone = "info" | "success" | "warning" | "feature";

export interface SiteAnnouncement {
  id: string;
  title: string;
  message: string;
  tone: AnnouncementTone;
  active: boolean;
  pinned: boolean;
  linkLabel: string;
  linkUrl: string;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

export type CustomContentCategory =
  | "New Feature"
  | "Resource"
  | "Interview Tip"
  | "Project Idea"
  | "Platform Update";

export interface SiteContentItem {
  id: string;
  title: string;
  category: CustomContentCategory;
  summary: string;
  body: string;
  url: string;
  published: boolean;
  createdAt?: Timestamp | null;
  updatedAt?: Timestamp | null;
}

// --- Site Config ---
export async function fetchSiteConfig(): Promise<SiteConfig> {
  const db = getFirebaseDb();
  const snap = await getDoc(doc(db, "siteConfig", "global"));
  if (!snap.exists()) return { ...DEFAULT_SITE_CONFIG };
  return { ...DEFAULT_SITE_CONFIG, ...(snap.data() as Partial<SiteConfig>) };
}

export function subscribeSiteConfig(
  onData: (cfg: SiteConfig) => void,
  onError?: (err: unknown) => void
): Unsubscribe {
  const db = getFirebaseDb();
  return onSnapshot(
    doc(db, "siteConfig", "global"),
    (snap) => {
      if (!snap.exists()) {
        onData({ ...DEFAULT_SITE_CONFIG });
      } else {
        onData({ ...DEFAULT_SITE_CONFIG, ...(snap.data() as Partial<SiteConfig>) });
      }
    },
    (err) => {
      if (onError) onError(err);
      else onData({ ...DEFAULT_SITE_CONFIG });
    }
  );
}

export async function saveSiteConfig(patch: Partial<SiteConfig>): Promise<void> {
  const db = getFirebaseDb();
  await setDoc(
    doc(db, "siteConfig", "global"),
    { ...patch, updatedAt: serverTimestamp() },
    { merge: true }
  );
}

// --- Announcements ---
export function subscribeAllAnnouncements(
  onData: (items: SiteAnnouncement[]) => void,
  onError?: (err: unknown) => void
): Unsubscribe {
  const db = getFirebaseDb();
  const q = query(collection(db, "announcements"), orderBy("createdAt", "desc"));
  return onSnapshot(
    q,
    (snap) => {
      onData(
        snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<SiteAnnouncement, "id">) }))
      );
    },
    (err) => onError?.(err)
  );
}

export function subscribeActiveAnnouncements(
  onData: (items: SiteAnnouncement[]) => void
): Unsubscribe {
  const db = getFirebaseDb();
  const q = query(collection(db, "announcements"), where("active", "==", true));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<SiteAnnouncement, "id">),
      }));
      list.sort((a, b) => {
        if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
        const ta = a.createdAt?.toMillis?.() ?? 0;
        const tb = b.createdAt?.toMillis?.() ?? 0;
        return tb - ta;
      });
      onData(list);
    },
    () => onData([])
  );
}

export async function saveAnnouncement(
  data: Omit<SiteAnnouncement, "id" | "createdAt" | "updatedAt">,
  existingId?: string
): Promise<void> {
  const db = getFirebaseDb();
  if (existingId) {
    await updateDoc(doc(db, "announcements", existingId), {
      ...data,
      updatedAt: serverTimestamp(),
    });
  } else {
    const newRef = doc(collection(db, "announcements"));
    await setDoc(newRef, {
      ...data,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }
}

export async function deleteAnnouncement(id: string): Promise<void> {
  const db = getFirebaseDb();
  await deleteDoc(doc(db, "announcements", id));
}

// --- Custom Site Content & Features ---
export function subscribeAllSiteContent(
  onData: (items: SiteContentItem[]) => void,
  onError?: (err: unknown) => void
): Unsubscribe {
  const db = getFirebaseDb();
  const q = query(collection(db, "siteContent"), orderBy("createdAt", "desc"));
  return onSnapshot(
    q,
    (snap) => {
      onData(
        snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<SiteContentItem, "id">) }))
      );
    },
    (err) => onError?.(err)
  );
}

export function subscribePublishedSiteContent(
  onData: (items: SiteContentItem[]) => void
): Unsubscribe {
  const db = getFirebaseDb();
  const q = query(collection(db, "siteContent"), where("published", "==", true));
  return onSnapshot(
    q,
    (snap) => {
      const list = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<SiteContentItem, "id">),
      }));
      list.sort((a, b) => (b.createdAt?.toMillis?.() ?? 0) - (a.createdAt?.toMillis?.() ?? 0));
      onData(list);
    },
    () => onData([])
  );
}

export async function saveSiteContent(
  data: Omit<SiteContentItem, "id" | "createdAt" | "updatedAt">,
  existingId?: string
): Promise<void> {
  const db = getFirebaseDb();
  if (existingId) {
    await updateDoc(doc(db, "siteContent", existingId), {
      ...data,
      updatedAt: serverTimestamp(),
    });
  } else {
    const newRef = doc(collection(db, "siteContent"));
    await setDoc(newRef, {
      ...data,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  }
}

export async function deleteSiteContent(id: string): Promise<void> {
  const db = getFirebaseDb();
  await deleteDoc(doc(db, "siteContent", id));
}

// --- User Admin Note helper ---
export async function adminSaveUserNote(uid: string, note: string): Promise<void> {
  const db = getFirebaseDb();
  await updateDoc(doc(db, "users", uid), {
    adminNote: note.trim(),
    updatedAt: serverTimestamp(),
  });
}
