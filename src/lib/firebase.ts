import { initializeApp } from "firebase/app";
import { getFirestore, doc, setDoc, getDoc, updateDoc, arrayUnion, increment } from "firebase/firestore";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, sendPasswordResetEmail } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: `${import.meta.env.VITE_FIREBASE_PROJECT_ID}.firebaseapp.com`,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: `${import.meta.env.VITE_FIREBASE_PROJECT_ID}.appspot.com`,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);

// User Profile Management
export interface UserProfile {
  uid: string;
  email: string;
  name: string;
  walletBalance: number;
  totalRides: number;
  createdAt: Date;
}

export interface RideData {
  id: string;
  startTime: Date;
  endTime?: Date;
  duration: number; // in minutes
  distance: number; // in km
  fare: number; // in PKR
  status: "ongoing" | "completed";
}

export const createUserProfile = async (uid: string, email: string, name: string) => {
  const userRef = doc(db, "users", uid);
  await setDoc(userRef, {
    uid,
    email,
    name,
    walletBalance: 1000, // Starting balance
    totalRides: 0,
    createdAt: new Date(),
    rides: [],
  });
};

export const getUserProfile = async (uid: string) => {
  const userRef = doc(db, "users", uid);
  const userSnap = await getDoc(userRef);
  if (userSnap.exists()) {
    return userSnap.data();
  }
  return null;
};

export const updateWalletBalance = async (uid: string, amount: number) => {
  const userRef = doc(db, "users", uid);
  await updateDoc(userRef, {
    walletBalance: increment(amount),
  });
};

export const startRide = async (uid: string): Promise<RideData> => {
  const rideData: RideData = {
    id: `ride_${Date.now()}`,
    startTime: new Date(),
    duration: 0,
    distance: 0,
    fare: 50, // Base fare
    status: "ongoing",
  };
  
  const userRef = doc(db, "users", uid);
  await updateDoc(userRef, {
    currentRide: rideData,
  });
  
  return rideData;
};

export const completeRide = async (uid: string, rideData: RideData) => {
  const completedRide = {
    ...rideData,
    endTime: new Date(),
    status: "completed" as const,
  };
  
  const userRef = doc(db, "users", uid);
  await updateDoc(userRef, {
    rides: arrayUnion(completedRide),
    totalRides: increment(1),
    walletBalance: increment(-rideData.fare),
    currentRide: null,
  });
  
  return completedRide;
};

export const addFunds = async (uid: string, amount: number) => {
  const userRef = doc(db, "users", uid);
  await updateDoc(userRef, {
    walletBalance: increment(amount),
  });
};

// Auth functions
export const signUp = async (email: string, password: string, name: string) => {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  await createUserProfile(userCredential.user.uid, email, name);
  return userCredential.user;
};

export const signIn = async (email: string, password: string) => {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  return userCredential.user;
};

export const logOut = async () => {
  await signOut(auth);
};

export const resetPassword = async (email: string) => {
  await sendPasswordResetEmail(auth, email);
};
