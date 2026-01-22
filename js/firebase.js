// js/firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";

const firebaseConfig = {
    apiKey: "AIzaSyDRuzaEQNKxP1h7AUS3XDpEk3jIbJyjjGU",
    authDomain: "catering-system-a6371.firebaseapp.com",
    projectId: "catering-system-a6371",
    storageBucket: "catering-system-a6371.firebasestorage.app",
    messagingSenderId: "96970076824",
    appId: "1:96970076824:web:9f356d1a21aadfcb6d16ed"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getDatabase(app);
