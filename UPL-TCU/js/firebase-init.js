// Firebase Modular SDK v9+
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCfmICBW4Qpcmp-GzUUYajm5FDf85cDK5M",
  authDomain: "unpuertolimpio-11827.firebaseapp.com",
  projectId: "unpuertolimpio-11827",
  storageBucket: "unpuertolimpio-11827.firebasestorage.app",
  messagingSenderId: "364897924586",
  appId: "1:364897924586:web:6e618559393c7090a76e93"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
