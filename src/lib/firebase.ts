import { initializeApp, FirebaseApp } from "firebase/app";
import { getFirestore, doc, setDoc, getDoc, updateDoc, arrayUnion, increment, Firestore } from "firebase/firestore";
import { 
  getAuth, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut, 
  sendPasswordResetEmail, 
  sendEmailVerification, 
  Auth, 
  setPersistence, 
  browserLocalPersistence, 
  browserSessionPersistence,
  GoogleAuthProvider,
  FacebookAuthProvider,
  OAuthProvider,
  signInWithPopup,
  reauthenticateWithCredential,
  EmailAuthProvider,
  updatePassword
} from "firebase/auth";

let app: FirebaseApp | null = null;
let db: Firestore | null = null;
let auth: Auth | null = null;
let firebaseError: string | null = null;

const firebaseConfig = {
  apiKey: "AIzaSyDxZbjRpTwAy5PW0t4fYjV3z1r_hRtwqIE",
  authDomain: "ridify-ddf6e.firebaseapp.com",
  projectId: "ridify-ddf6e",
  storageBucket: "ridify-ddf6e.firebasestorage.app",
  messagingSenderId: "557872067156",
  appId: "1:557872067156:web:4c7adbe1d3b857b1d973c1",
  measurementId: "G-H4DG8K5JHD"
};

try {
  app = initializeApp(firebaseConfig);
  db = getFirestore(app);
  auth = getAuth(app);
  console.log("Firebase initialized successfully");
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
  startStation?: string;
  startStationId?: string;
  endStation?: string;
  endStationId?: string;
  bikeId?: string;
  bikeType?: "bike" | "ebike";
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

export interface StartRideParams {
  stationId: string;
  stationName: string;
  bikeId: string;
  bikeType: "bike" | "ebike";
  pricePerMinute: number;
}

export const startRide = async (uid: string, params?: StartRideParams): Promise<RideData> => {
  const rideData: RideData = {
    id: `ride_${Date.now()}`,
    startTime: new Date(),
    duration: 0,
    distance: 0,
    fare: 50, // Base fare
    status: "ongoing",
    startStation: params?.stationName || "Unknown Station",
    startStationId: params?.stationId,
    bikeId: params?.bikeId,
    bikeType: params?.bikeType,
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

export const clearRideHistory = async (uid: string) => {
  if (!db) return;
  try {
    const userRef = doc(db, "users", uid);
    await updateDoc(userRef, {
      rides: [],
    });
  } catch (error) {
    console.error("Error clearing ride history:", error);
    throw error;
  }
};

export const updateProfilePicture = async (uid: string, base64Image: string) => {
  if (!db) return;
  try {
    const userRef = doc(db, "users", uid);
    await updateDoc(userRef, {
      profilePicture: base64Image,
    });
  } catch (error) {
    console.error("Error updating profile picture:", error);
    throw error;
  }
};

// Auth functions
export const signUp = async (email: string, password: string, name: string) => {
  if (!auth) throw new Error("Firebase not configured");
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  
  // Send email verification
  await sendEmailVerification(userCredential.user);
  
  await createUserProfile(userCredential.user.uid, email, name);
  return userCredential.user;
};

export const signIn = async (email: string, password: string, rememberMe: boolean = false) => {
  if (!auth) throw new Error("Firebase not configured");
  
  // Set persistence based on rememberMe option
  await setPersistence(auth, rememberMe ? browserLocalPersistence : browserSessionPersistence);
  
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  
  // Check if email is verified
  if (!userCredential.user.emailVerified) {
    await signOut(auth);
    const error = new Error("Please verify your email before logging in.");
    (error as any).code = "auth/email-not-verified";
    throw error;
  }
  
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

export const changePassword = async (oldPassword: string, newPassword: string) => {
  if (!auth) throw new Error("Firebase not configured");
  const user = auth.currentUser;
  if (!user || !user.email) throw new Error("No user logged in");
  
  // Re-authenticate user with old password
  const credential = EmailAuthProvider.credential(user.email, oldPassword);
  await reauthenticateWithCredential(user, credential);
  
  // Update to new password
  await updatePassword(user, newPassword);
};

// Social Auth Providers
const googleProvider = new GoogleAuthProvider();
const facebookProvider = new FacebookAuthProvider();
const appleProvider = new OAuthProvider('apple.com');

export const signInWithGoogle = async () => {
  if (!auth) throw new Error("Firebase not configured");
  const result = await signInWithPopup(auth, googleProvider);
  
  // Check if user profile exists, if not create one
  const existingProfile = await getUserProfile(result.user.uid);
  if (!existingProfile) {
    await createUserProfile(
      result.user.uid, 
      result.user.email || "", 
      result.user.displayName || "User"
    );
  }
  
  return result.user;
};

export const signInWithFacebook = async () => {
  if (!auth) throw new Error("Firebase not configured");
  const result = await signInWithPopup(auth, facebookProvider);
  
  const existingProfile = await getUserProfile(result.user.uid);
  if (!existingProfile) {
    await createUserProfile(
      result.user.uid, 
      result.user.email || "", 
      result.user.displayName || "User"
    );
  }
  
  return result.user;
};

export const signInWithApple = async () => {
  if (!auth) throw new Error("Firebase not configured");
  appleProvider.addScope('email');
  appleProvider.addScope('name');
  
  const result = await signInWithPopup(auth, appleProvider);
  
  const existingProfile = await getUserProfile(result.user.uid);
  if (!existingProfile) {
    await createUserProfile(
      result.user.uid, 
      result.user.email || "", 
      result.user.displayName || "User"
    );
  }
  
  return result.user;
};
