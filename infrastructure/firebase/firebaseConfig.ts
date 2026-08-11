import { initializeApp, getApps, getApp } from "firebase/app";
import { initializeAuth, getAuth, Auth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage";
// @ts-ignore
import { getReactNativePersistence } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDdbi-8Zg-DWfSCLSfuFptysvuDdoq_074",
  authDomain: "pedidos-artesanales-v2.firebaseapp.com",
  projectId: "pedidos-artesanales-v2",
  storageBucket: "pedidos-artesanales-v2.firebasestorage.app",
  messagingSenderId: "806460532765",
  appId: "1:806460532765:web:69a6f48a31819080277ef4"
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

let auth: Auth;
try {
  auth = initializeAuth(app, {
    persistence: getReactNativePersistence(AsyncStorage)
  });
} catch (e) {
  auth = getAuth(app);
}

export { auth };
export const dbFirestore = getFirestore(app);