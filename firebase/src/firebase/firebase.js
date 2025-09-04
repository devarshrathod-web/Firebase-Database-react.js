// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { GoogleAuthProvider } from "firebase/auth";
  
const firebaseConfig = {
  apiKey: "AIzaSyCvJvUD5wufGuF4GFT2W9rB6c2aXyXo_1w",
  authDomain: "auth-41240.firebaseapp.com",
  projectId: "auth-41240",
  storageBucket: "auth-41240.firebasestorage.app",
  messagingSenderId: "249790131383",
  appId: "1:249790131383:web:5f0b78504f4d0f3dedb132",
  measurementId: "G-Q6YS18LZWT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();