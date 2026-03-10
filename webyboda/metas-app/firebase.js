import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCG87c5Wuo0_Y1e2xEP5TzGIk-eVq0iiA0",
  authDomain: "mis-metas-cda48.firebaseapp.com",
  projectId: "mis-metas-cda48",
  storageBucket: "mis-metas-cda48.firebasestorage.app",
  messagingSenderId: "168346685210",
  appId: "1:168346685210:web:e151cc5e97ef2102ee66a3",
  measurementId: "G-NGJLJZLWKV"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
