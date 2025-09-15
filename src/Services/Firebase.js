//برای راه اندازی ابتدای پروژه
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth"; // اضافه کردیم
import {getStorage} from 'firebase/storage';
import {getFirestore} from 'firebase/firestore'
// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBakiNT8ixsE0ZBhzUg8FWnKJZ5E17FI7U",
  authDomain: "authentication-892bd.firebaseapp.com",
  projectId: "authentication-892bd",
  storageBucket: "authentication-892bd.firebasestorage.app",
  messagingSenderId: "993442551834",
  appId: "1:993442551834:web:cd5f9db911bc9bad4b99a3",
  measurementId: "G-7YGEW048DL"
};

// Initialize Firebase

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const db=getFirestore(app);
export const storage= getStorage(app);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);
export default app;