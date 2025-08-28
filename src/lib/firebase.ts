import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  projectId: "campusconnect-2ofap",
  appId: "1:695093360792:web:f9db2e39814ef6ab56b8ed",
  storageBucket: "campusconnect-2ofap.firebasestorage.app",
  apiKey: "AIzaSyB4PFrutQzQu67evYjd-4wRq3OL-udfRzE",
  authDomain: "campusconnect-2ofap.firebaseapp.com",
  measurementId: "",
  messagingSenderId: "695093360792",
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);

export { db };
