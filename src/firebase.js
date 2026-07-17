// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getAuth} from 'firebase/auth';

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCOlPX1PrBpf4pOSf3OzTGi2hu5JeqPm24",
  authDomain: "sendotp-c5882.firebaseapp.com",
  projectId: "sendotp-c5882",
  storageBucket: "sendotp-c5882.firebasestorage.app",
  messagingSenderId: "1016618089907",
  appId: "1:1016618089907:web:401e298d7f39f955c9dfc6",
  measurementId: "G-H14425X3V7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth=getAuth(app);