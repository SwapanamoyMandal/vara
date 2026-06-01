// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth, RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDAAQodigCqZMGP8x7qnr5IhrDygRURJFA",
  authDomain: "vara-s9.firebaseapp.com",
  projectId: "vara-s9",
  storageBucket: "vara-s9.firebasestorage.app",
  messagingSenderId: "1007892022350",
  appId: "1:1007892022350:web:720c26122b6759f2f7ef1f",
  measurementId: "G-775LN1W83V"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export { RecaptchaVerifier, signInWithPhoneNumber };
