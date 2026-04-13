// src/api/firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBSATEzJ9uEtA3-QQHBUcdY__nJMcclc00",
  authDomain: "turismotarija-e3f19.firebaseapp.com",
  projectId: "turismotarija-e3f19",
  storageBucket: "turismotarija-e3f19.firebasestorage.app",
  messagingSenderId: "531032801203",
  appId: "1:531032801203:web:637a07407a9446f2d995c6"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);