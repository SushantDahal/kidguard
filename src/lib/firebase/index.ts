export { getFirebaseApp, getFirebaseAuth, getFirebaseDb } from "./config";
export { registerUser, loginUser, logoutUser, onAuthChange } from "./auth";
export { saveUserProfile, getUserProfile, saveDemoRequest } from "./firestore";
export type { UserProfile, DemoRequest } from "./firestore";
