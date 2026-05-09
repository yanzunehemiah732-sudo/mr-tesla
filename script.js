import { initializeApp } from "https://www.gstatic.com/firebasejs/12.13.0/firebase-app.js";

import {
  getAuth,
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.13.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyArONQObcM3SqcxDXfQhmhOaKjeU-xoLbQ",
  authDomain: "mr-tesla.firebaseapp.com",
  projectId: "mr-tesla",
  storageBucket: "mr-tesla.firebasestorage.app",
  messagingSenderId: "603608725837",
  appId: "1:603608725837:web:e7f605fa8eec795c0c9f04"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Login Button
const loginBtn = document.getElementById("loginBtn");

loginBtn.addEventListener("click", () => {

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  signInWithEmailAndPassword(auth, email, password)

 .then((userCredential) => {

    window.location.href = "dashboard.html";
    console.log(userCredential.user);

})   

    .catch((error) => {
      alert(error.message);
      console.log(error);
    });

});