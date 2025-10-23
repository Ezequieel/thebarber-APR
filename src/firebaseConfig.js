// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA8EX6a3grYgKu8RHqtYcXQoMNnI5evpeQ",
  authDomain: "thebarbersv-53c74.firebaseapp.com",
  projectId: "thebarbersv-53c74",
  storageBucket: "thebarbersv-53c74.firebasestorage.app",
  messagingSenderId: "996454230735",
  appId: "1:996454230735:web:df97ce30fda70b605125ba"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Inicializar Authentication
export const auth = getAuth(app); 
export const db = getFirestore(app);