import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBnu7-WGr1Xz1R61Akc2mgnlfTXATr31RA",
  authDomain: "smart-issue-board-ab8ec.firebaseapp.com",
  projectId: "smart-issue-board-ab8ec",
  storageBucket: "smart-issue-board-ab8ec.appspot.com",
  messagingSenderId: "1052709565674",
  appId: "1:1052709565674:web:0a632d8ab9837c32809393"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
