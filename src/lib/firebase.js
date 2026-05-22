// ─── Firebase Configuration ───
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCv6aFm7LyRxCyc44czA_iyRQ0rZB1rRR0",
  authDomain: "tanish-portfolio-b78ff.firebaseapp.com",
  projectId: "tanish-portfolio-b78ff",
  storageBucket: "tanish-portfolio-b78ff.firebasestorage.app",
  messagingSenderId: "594031477300",
  appId: "1:594031477300:web:ca76ec5c7d75f7c5b68061",
  measurementId: "G-R8LN5QPQRN",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export default app;