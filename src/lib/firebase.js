import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getFunctions } from "firebase/functions";

// TODO: Replace with your actual Firebase config
const firebaseConfig = {
    apiKey: "AIzaSyAesWCcpHHqSwBUfbA_3ZTSwRe68OObA6Y",
    authDomain: "global-rescue-command.firebaseapp.com",
    projectId: "global-rescue-command",
    storageBucket: "global-rescue-command.firebasestorage.app",
    messagingSenderId: "418548184275",
    appId: "1:418548184275:web:82ad187690df157ee75026",
    measurementId: "G-H4VKT8RZ3S"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
export const functions = getFunctions(app);
