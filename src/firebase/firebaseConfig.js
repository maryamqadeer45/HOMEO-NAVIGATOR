import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyApfx3zzwPEIWjTP5eFaFjcSait_CsHCrU",
  authDomain: "haris-homeo-pathic-clinic.firebaseapp.com",
  projectId: "haris-homeo-pathic-clinic",
  storageBucket: "haris-homeo-pathic-clinic.appspot.com", // ✅ corrected domain
  messagingSenderId: "825235512381",
  appId: "1:825235512381:web:5b0d1007612ef9b4759e54"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };