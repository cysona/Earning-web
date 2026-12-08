
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import {
  getFirestore
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyB0USXR2wBjs2uBY2Gac2lBRKNQPKAISnw",
  authDomain: "earning-7b059.firebaseapp.com",
  projectId: "earning-7b059",
  storageBucket: "earning-7b059.firebasestorage.app",
  messagingSenderId: "236066659227",
  appId: "1:236066659227:web:b0595ec505d64cc2ac1f3e"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);
const googleProvider = new GoogleAuthProvider();

window.auth = auth;
window.db = db;
window.googleProvider = googleProvider;

console.log("Earnig Firebase connected!");
export { auth, db, googleProvider };
