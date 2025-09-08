
// src/lib/firebase.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  projectId: "borderlandcoder-ex6q9",
  appId: "1:742478521855:web:1b88e66f3294d2ec9db3ca",
  storageBucket: "borderlandcoder-ex6q9.appspot.com",
  apiKey: "AIzaSyDF3s5o4R-s8a9d7s6f5g4h3j2k1l0q9z",
  authDomain: "borderlandcoder-ex6q9.firebaseapp.com",
  messagingSenderId: "742478521855",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const firestore = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);

export { app, firestore, auth, storage };
