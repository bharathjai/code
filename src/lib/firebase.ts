
// src/lib/firebase.ts
import { initializeApp, getApp, getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore, initializeFirestore, persistentLocalCache, memoryLocalCache } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  projectId: "borderlandcoder-ex6q9",
  appId: "1:742478521855:web:1b88e66f3294d2ec9db3ca",
  storageBucket: "borderlandcoder-ex6q9.firebasestorage.app",
  apiKey: "AIzaSyABnoPyaY0e9e67R0HUgZufCy3TkAVi9GM",
  authDomain: "borderlandcoder-ex6q9.firebaseapp.com",
  messagingSenderId: "742478521855",
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

const firestore = initializeFirestore(app, {
  localCache: memoryLocalCache(),
});

const auth = getAuth(app);
const storage = getStorage(app);

export { app, firestore, auth, storage };
