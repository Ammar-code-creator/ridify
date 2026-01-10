import { initializeApp, FirebaseApp } from "firebase/app";
import { getFirestore, doc, setDoc, getDoc, updateDoc, arrayUnion, increment, Firestore } from "firebase/firestore";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, sendPasswordResetEmail, Auth } from "firebase/auth";

let app: FirebaseApp | null = null;
let db: Firestore | null = null;
let auth: Auth | null = null;
let firebaseError: string | null = null;

try {
  // Check if we have Firebase config
  const apiKey = import.meta.env.VITE_FIREBASE_API_KEY;
  const projectId = import.meta.env.VITE_FIREBASE_PROJECT_ID;
  const appId = import.meta.env.VITE_FIREBASE_APP_ID;

  if (apiKey && projectId && appId) {
    const firebaseConfig = {
      apiKey,
      authDomain: `${projectId}.firebaseapp.com`,
      projectId,
      storageBucket: `${projectId}.appspot.com`,
      appId,
    };

    app = initializeApp(firebaseConfig);
    db = getFirestore(app);
    auth = getAuth(app);
    console.log("Firebase initialized successfully");
  } else {
    console.warn("Firebase config not found. Running in demo mode.");
  }
} catch (error) {
  console.error("Firebase initialization error:", error);
  firebaseError = String(error);
}

export { db, auth, firebaseError };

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
  if (!db) return;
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
  if (!db) return null;
  try {
    const userRef = doc(db, "users", uid);
    const userSnap = await getDoc(userRef);
    if (userSnap.exists()) {
      return userSnap.data();
    }
  } catch (error) {
    console.error("Error getting user profile:", error);
  }
  return null;
};

export const updateWalletBalance = async (uid: string, amount: number) => {
  if (!db) return;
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
  
  if (db) {
    try {
      const userRef = doc(db, "users", uid);
      await updateDoc(userRef, {
        currentRide: rideData,
      });
    } catch (error) {
      console.error("Error starting ride:", error);
    }
  }
  
  return rideData;
};

export const completeRide = async (uid: string, rideData: RideData) => {
  const completedRide = {
    ...rideData,
    endTime: new Date(),
    status: "completed" as const,
  };
  
  if (db) {
    try {
      const userRef = doc(db, "users", uid);
      await updateDoc(userRef, {
        rides: arrayUnion(completedRide),
        totalRides: increment(1),
        walletBalance: increment(-rideData.fare),
        currentRide: null,
      });
    } catch (error) {
      console.error("Error completing ride:", error);
    }
  }
  
  return completedRide;
};

export const addFunds = async (uid: string, amount: number) => {
  if (!db) return;
  try {
    const userRef = doc(db, "users", uid);
    await updateDoc(userRef, {
      walletBalance: increment(amount),
    });
  } catch (error) {
    console.error("Error adding funds:", error);
  }
};

// Auth functions
export const signUp = async (email: string, password: string, name: string) => {
  if (!auth) throw new Error("Firebase not configured");
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  await createUserProfile(userCredential.user.uid, email, name);
  return userCredential.user;
};

export const signIn = async (email: string, password: string) => {
  if (!auth) throw new Error("Firebase not configured");
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  return userCredential.user;
};

export const logOut = async () => {
  if (!auth) return;
  await signOut(auth);
};

export const resetPassword = async (email: string) => {
  if (!auth) throw new Error("Firebase not configured");
  await sendPasswordResetEmail(auth, email);
};
