
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "mockverse-a2582.firebaseapp.com",
  projectId: "mockverse-a2582",
  storageBucket: "mockverse-a2582.firebasestorage.app",
  messagingSenderId: "1056851981796",
  appId: "1:1056851981796:web:a652fb0f840577783a83f1"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider()

export {auth , provider}

