"use client";

import {
  doc,
  setDoc,
  getDoc,
  collection,
  addDoc,
  serverTimestamp,
} from "firebase/firestore";
import { getFirebaseDb } from "./config";

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: "parent" | "teacher" | "administrator";
  schoolName?: string;
  createdAt: ReturnType<typeof serverTimestamp>;
}

export interface DemoRequest {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  schoolName: string;
  createdAt: ReturnType<typeof serverTimestamp>;
}

/**
 * Save a user profile document to Firestore after registration.
 */
export async function saveUserProfile(profile: Omit<UserProfile, "createdAt">) {
  const db = getFirebaseDb();
  const userRef = doc(db, "users", profile.uid);

  await setDoc(userRef, {
    ...profile,
    createdAt: serverTimestamp(),
  });
}

/**
 * Fetch a user profile document from Firestore.
 */
export async function getUserProfile(uid: string): Promise<UserProfile | null> {
  const db = getFirebaseDb();
  const userRef = doc(db, "users", uid);
  const snapshot = await getDoc(userRef);

  if (!snapshot.exists()) {
    return null;
  }

  return snapshot.data() as UserProfile;
}

/**
 * Save a demo request from the Contact section form.
 */
export async function saveDemoRequest(data: Omit<DemoRequest, "createdAt">) {
  const db = getFirebaseDb();
  const demosRef = collection(db, "demoRequests");

  await addDoc(demosRef, {
    ...data,
    createdAt: serverTimestamp(),
  });
}
