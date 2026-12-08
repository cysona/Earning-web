
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithRedirect,
  getRedirectResult,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

import {
  doc,
  getDoc,
  setDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

import { auth, db, googleProvider } from "./firebase.js";

// Email signup
window.earnigSignup = async (email, password) => {
  const result = await createUserWithEmailAndPassword(
    auth, email, password
  );

  await setDoc(doc(db, "users", result.user.uid), {
    uid: result.user.uid,
    email: result.user.email,
    coins: 0,
    createdAt: serverTimestamp()
  });

  return result.user;
};

// Email login
window.earnigLogin = async (email, password) => {
  const result = await signInWithEmailAndPassword(
    auth, email, password
  );
  return result.user;
};

// Google login (mobile-friendly redirect)
window.earnigGoogleLogin = async () => {
  await signInWithRedirect(auth, googleProvider);
};

// Check login status
getRedirectResult(auth).catch(console.error);

onAuthStateChanged(auth, (user) => {
  window.currentEarnigUser = user;
  console.log(user ? "Logged in: " + user.email : "Not logged in");
});

// Logout
window.earnigLogout = async () => {
  await signOut(auth);
};
