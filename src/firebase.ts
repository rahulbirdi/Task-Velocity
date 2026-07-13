import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDE2jYw8B7i5zwWKlSH--Of02UH48q5nks",
  authDomain: "taskvelocity.firebaseapp.com",
  projectId: "taskvelocity",
  storageBucket: "taskvelocity.firebasestorage.app",
  messagingSenderId: "123644909832",
  appId: "1:123644909832:web:34e097ac452c52dfbcb4bd",
  measurementId: "G-S38D8WNY38"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;
