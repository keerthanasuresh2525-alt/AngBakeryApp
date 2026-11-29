// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAZhieeJwCgh-pWFd7XZ6vlF4iq4HUHfqs",
  authDomain: "angappbackery-f9626.firebaseapp.com",
  projectId: "angappbackery-f9626",
  storageBucket: "angappbackery-f9626.firebasestorage.app",
  messagingSenderId: "341997681682",
  appId: "1:341997681682:web:64fc62a5e7c9ecbf1a2ccb",
  measurementId: "G-EM5NK8BCF1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const db = getFirestore(app);