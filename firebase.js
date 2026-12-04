
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

// Your Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyD5cQpgYFtCA3M9gLrwb92FYviofn9oCRk",
    authDomain: "learnhub-ad877.firebaseapp.com",
    projectId: "learnhub-ad877",
    storageBucket: "learnhub-ad877.firebasestorage.app",
    messagingSenderId: "1078083634219",
    appId: "1:1078083634219:web:75f2cd2eaa62daa4f2166e",
    measurementId: "G-YMVJW8491B"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Authentication
export const auth = getAuth(app);

// Initialize Firestore Database
export const db = getFirestore(app);

console.log("LearnHub Firebase Connected!");
