import { getAuth } from 'firebase/auth';
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyA3JHdNIUqFvXhrGVvgzHTKJy6F_eiXpdg",
    authDomain: "gym-fitness-f1f28.firebaseapp.com",
    projectId: "gym-fitness-f1f28",
    storageBucket: "gym-fitness-f1f28.firebasestorage.app",
    messagingSenderId: "970970632408",
    appId: "1:970970632408:web:b34d8f18533e737df607ad"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

export default auth;