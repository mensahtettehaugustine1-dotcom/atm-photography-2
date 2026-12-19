// Firebase SDK imports
import { initializeApp } from
  "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import { getAuth } from
  "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

// Firebase project configuration
const firebaseConfig = {
  apiKey: "AIzaSyDxeAXUu-hQjAxllKnSqhK1SEIIraX9Heg",
  authDomain: "atm-photography-2.firebaseapp.com",
  projectId: "atm-photography-2",
  storageBucket: "atm-photography-2.firebasestorage.app",
  messagingSenderId: "84738958594",
  appId: "1:84738958594:web:b8454783d719de05cece1b",
  measurementId: "G-WW8S77JM14"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Authentication
export const auth = getAuth(app);