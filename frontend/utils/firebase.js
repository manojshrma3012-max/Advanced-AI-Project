// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { GoogleAuthProvider } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey:  "AIzaSyA17U8FQ9NweVKv1Y4Y-KXeWQ3pjANiU1g",
  authDomain: "advanced-ai-384ff.firebaseapp.com",
  projectId: "advanced-ai-384ff",
  storageBucket: "advanced-ai-384ff.firebasestorage.app",
  messagingSenderId: "918856548684",
  appId: "1:918856548684:web:66712ba8f864d509bccfe9"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleAuthProvider = new GoogleAuthProvider();