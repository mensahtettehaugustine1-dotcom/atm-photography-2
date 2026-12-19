import { auth } from "./firebase.js";

import {
  createUserWithEmailAndPassword,
  updateProfile,
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

// CUSTOMER REGISTRATION
const registerForm = document.getElementById("registerForm");

if (registerForm) {
  registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword =
      document.getElementById("confirmPassword").value;

    if (password !== confirmPassword) {
      alert("Your passwords do not match.");
      return;
    }

    try {
      const result = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      await updateProfile(result.user, {
        displayName: fullName
      });

      alert("Your account has been created successfully!");
      window.location.href = "login.html";

    } catch (error) {
      alert(error.message);
    }
  });
}

// CUSTOMER LOGIN
const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password =
      document.getElementById("loginPassword").value;

    try {
      await signInWithEmailAndPassword(auth, email, password);

      alert("Login successful!");
      window.location.href = "dashboard.html";

    } catch (error) {
      alert(error.message);
    }
  });
}