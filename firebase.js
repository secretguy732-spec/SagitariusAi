import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyDAObpfVGA9TN4W4xo-MeQvTFwykwRy6sY",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "bionapp-db8f6.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "bionapp-db8f6",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "bionapp-db8f6.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "683646666202",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:683646666202:web:fadad0d6611d0d05ffece3",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-5R09PRXWG4"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();
export const analytics = typeof window !== "undefined" ? getAnalytics(app) : null;

export default app;
