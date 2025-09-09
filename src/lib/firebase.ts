
// src/lib/firebase.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  "projectId": "codeborderland",
  "appId": "1:742478521855:web:1b88e66f3294d2ec9db3ca",
  "storageBucket": "codeborderland.appspot.com",
  "apiKey": "AIzaSyABnoPyaY0e9e67R0HUgZufCy3TkAVi9GM",
  "authDomain": "codeborderland.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "742478521855"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const firestore = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);

export { app, firestore, auth, storage };
