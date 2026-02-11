import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';
import { getStorage, FirebaseStorage } from 'firebase/storage';

// FEATURE FLAG: Set to false to bypass real Firebase in restricted sandboxes like AI Studio
const USE_FIREBASE = false;

const firebaseConfig = {
  apiKey: "AIzaSyDummyKey_PassionPages_2024",
  authDomain: "passion-pages.firebaseapp.com",
  projectId: "passion-pages",
  storageBucket: "passion-pages.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef"
};

// Mock Services for Demo Mode
const mockAuth = {
  currentUser: null,
  onAuthStateChanged: (callback: any) => {
    console.warn("Firebase Auth is in MOCK mode.");
    return () => {};
  },
  signOut: async () => {}
} as unknown as Auth;

const mockDb = {
  type: 'firestore',
  _isMock: true
} as unknown as Firestore;

const mockStorage = {
  type: 'storage',
  _isMock: true
} as unknown as FirebaseStorage;

let app: FirebaseApp | null = null;
let auth: Auth = mockAuth;
let db: Firestore = mockDb;
let storage: FirebaseStorage = mockStorage;

if (USE_FIREBASE) {
  try {
    if (!getApps().length) {
      app = initializeApp(firebaseConfig);
    } else {
      app = getApp();
    }
    
    auth = getAuth(app);
    db = getFirestore(app);
    storage = getStorage(app);
  } catch (error) {
    console.error("Firebase Initialization Failed (Sandbox Restriction):", error);
    // Maintain mock defaults
  }
} else {
  console.log("Application running in DEMO MODE (Firebase Disabled)");
}

export { auth, db, storage, USE_FIREBASE };
export default app;