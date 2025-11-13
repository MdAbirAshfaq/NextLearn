// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAj7Fm9duViuBnNoWtSGYyoIHS8UqOsWxc",
  authDomain: "nextlearn-2b3b9.firebaseapp.com",
  projectId: "nextlearn-2b3b9",
  storageBucket: "nextlearn-2b3b9.firebasestorage.app",
  messagingSenderId: "781593963108",
  appId: "1:781593963108:web:0beb8221c2f4160380cd71"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);