import { initializeApp, getApps } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { initializeAuth, getAuth, getReactNativePersistence } from "firebase/auth";
import ReactNativeAsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
  apiKey: "AIzaSyAR_03NzpVI13zYPfdIxZpfr2-j0st32vk",
  authDomain: "shinehub-official.firebaseapp.com",
  projectId: "shinehub-official",
  storageBucket: "shinehub-official.appspot.com",
  messagingSenderId: "296586784319",
  appId: "1:296586784319:web:f5dd1e19ce4644d798528a",
  measurementId: "G-WSBJTBNE6F"
};

// Initialize Firebase app only if it hasn't been initialized yet
let FIREBASE_APP;
if (getApps().length === 0) {
  FIREBASE_APP = initializeApp(firebaseConfig);
} else {
  FIREBASE_APP = getApps()[0]; // Use the already initialized app
}

// Initialize Firebase Auth with AsyncStorage persistence
let FIREBASE_AUTH;
try {
  FIREBASE_AUTH = initializeAuth(FIREBASE_APP, {
    persistence: getReactNativePersistence(ReactNativeAsyncStorage),
  });
} catch (error) {
  // Use already initialized auth instance if available
  if (error.code === "auth/already-initialized") {
    FIREBASE_AUTH = getAuth(FIREBASE_APP);
  } else {
    throw error; // rethrow if it's another error
  }
}

// Initialize Firestore
const FIRESTORE_DB = getFirestore(FIREBASE_APP);
const FIREBASE_STORAGE = getStorage(FIREBASE_APP);

export { FIREBASE_APP, FIREBASE_AUTH, FIRESTORE_DB, FIREBASE_STORAGE };

