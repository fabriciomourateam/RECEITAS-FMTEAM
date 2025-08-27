// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBRejV4zjbv1omRFj_kiv-M50LU-v1itIM",
  authDomain: "receitas-dccc7.firebaseapp.com",
  projectId: "receitas-dccc7",
  storageBucket: "receitas-dccc7.firebasestorage.app",
  messagingSenderId: "924952738478",
  appId: "1:924952738478:web:11789d300fc43643e48b3f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);

export default app;