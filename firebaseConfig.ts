import AsyncStorage from "@react-native-async-storage/async-storage";
import { initializeApp } from "firebase/app";
import { getReactNativePersistence, initializeAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";


const firebaseConfig = {
  apiKey: "AIzaSyBMdrYRCJsGtIfYnjs_8n1CAGe4EosfsQ0",
  authDomain: "snaptrade.firebaseapp.com",
  projectId: "snaptrade-8f4ee",
  storageBucket: "snaptrade-8f4ee.firebasestorage.app",
  messagingSenderId: "1080316790310",
  appId: "1:1080316790310:ios:6b8ba19310a480b210c8e7",
};

export const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

export const db = getFirestore(app);
export const storage = getStorage(app);
