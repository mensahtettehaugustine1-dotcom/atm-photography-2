// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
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
const analytics = getAnalytics(app);