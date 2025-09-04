// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDvOyOYLaPpXpYpz-mDiwVFDCpEmswgVps",
  authDomain: "netflix-clone-f954f.firebaseapp.com",
  projectId: "netflix-clone-f954f",
  storageBucket: "netflix-clone-f954f.appspot.com",
  messagingSenderId: "957822537163",
  appId: "1:957822537163:web:e4ed913e1f285d2e3c3a4e",
  measurementId: "G-W1NPZYEV0T"
};

// Initialize Firebase app
const app = initializeApp(firebaseConfig);

// Initialize services
const auth = getAuth(app);
const db = getFirestore(app);

// Export for use in other files
export { auth, db };