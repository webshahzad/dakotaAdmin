/* eslint-disable @typescript-eslint/no-unused-vars */
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// import {getAnalytics} from 'firebase/analytics';

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC4zRzIZK0uIi3GAV303SZQvoTbZBqTgCA",
  authDomain: "bookreaderpro-1cbaf.firebaseapp.com",
  projectId: "bookreaderpro-1cbaf",
  storageBucket: "bookreaderpro-1cbaf.appspot.com",
  messagingSenderId: "911238201012",
  appId: "1:911238201012:web:59c6a4e000d2876ec521e1",
  measurementId: "G-W73S42E01R",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

// const analytics = getAnalytics(app);
export { app, auth, db, storage };
