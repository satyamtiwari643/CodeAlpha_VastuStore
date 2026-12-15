// 1. Paste your Firebase Web App config below (from console.firebase.google.com)
const firebaseConfig = {
  apiKey: "AIzaSyC3PmWkbp3ERU3vqIC6Dqgf7w8VlnA0_yQ",
  authDomain: "vastustore-s.firebaseapp.com",
  projectId: "vastustore-s",
  storageBucket: "vastustore-s.firebasestorage.app",
  messagingSenderId: "489816646204",
  appId: "1:489816646204:web:c74b58221c40c8e7285939",
  measurementId: "G-8M7MN35C3E"
};

// 2. Optional: Paste EmailJS keys (from emailjs.com - Free) if you also want a 6-digit OTP sent to Gmail.
// Even without EmailJS, Firebase automatically sends a real Verification Link to Gmail & real SMS OTP to Phone!
const emailjsConfig = {
  publicKey: "",
  serviceId: "",
  templateId: ""
};

// 3. Optional: If you deploy backend/server.js on Render, paste its live URL here (e.g. "https://vastustore-api.onrender.com").
const EXPRESS_API_URL = "https://codealpha-vastustore.onrender.com/";

let auth = null;
let db = null;
let isFirebaseReady = false;
let isEmailJsReady = false;

try {
  if (firebaseConfig.apiKey && firebaseConfig.apiKey !== "YOUR_API_KEY" && typeof firebase !== "undefined") {
    firebase.initializeApp(firebaseConfig);
    auth = firebase.auth();
    db = firebase.firestore();
    isFirebaseReady = true;
  }
} catch (err) {
  console.warn("Firebase initialization skipped:", err);
}

try {
  if (emailjsConfig.publicKey && emailjsConfig.serviceId && emailjsConfig.templateId && typeof emailjs !== "undefined") {
    emailjs.init({ publicKey: emailjsConfig.publicKey });
    isEmailJsReady = true;
  }
} catch (err) {
  console.warn("EmailJS initialization skipped:", err);
}
