import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.0/firebase-app.js";
import { getFirestore, collection, addDoc, serverTimestamp }
    from "https://www.gstatic.com/firebasejs/10.13.0/firebase-firestore.js";

// ===============================
// 🔧 Your Firebase Config Here
// ===============================
const firebaseConfig = {
    apiKey: "AIzaSyD06-q5Dr45cbyHSanm_DYWFchHqmqNZH8",
    authDomain: "service-order-form-audi.firebaseapp.com",
    projectId: "service-order-form-audi",
    storageBucket: "service-order-form-audi.firebasestorage.app",
    messagingSenderId: "68024562415",
    appId: "1:68024562415:web:3de930c1c6f97050a9611a",
    measurementId: "G-V2G80BZW6D"
};
// Initialize Firebase + Firestore
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db, addDoc, collection, serverTimestamp };
