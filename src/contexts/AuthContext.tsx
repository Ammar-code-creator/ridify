import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { User, onAuthStateChanged } from "firebase/auth";
import { auth, getUserProfile, signIn as fbSignIn, signUp as fbSignUp, logOut, resetPassword as fbResetPassword, RideData, clearRideHistory as fbClearRideHistory } from "@/lib/firebase";

interface UserProfile {
  uid: string;
  email: string;
  name: string;
  walletBalance: number;
  totalRides: number;
  rides: RideData[];
  currentRide?: RideData | null;
  profilePicture?: string;
}

interface AuthContextType {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  isFirebaseConfigured: boolean;
  signIn: (email: string, password: string, rememberMe?: boolean) => Promise<void>;
  signUp: (email: string, password: string, name: string) => Promise<void>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  refreshProfile: () => Promise<void>;
  clearRideHistory: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  
  const isFirebaseConfigured = auth !== null;

  const refreshProfile = async () => {
    if (user) {
      const userProfile = await getUserProfile(user.uid);
      setProfile(userProfile as UserProfile);
    }
  };

  useEffect(() => {
    if (!auth) {
      // Firebase not configured - use demo mode
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setUser(user);
      if (user) {
        const userProfile = await getUserProfile(user.uid);
        setProfile(userProfile as UserProfile);
      } else {
        setProfile(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleSignIn = async (email: string, password: string, rememberMe: boolean = false) => {
    await fbSignIn(email, password, rememberMe);
  };

  const handleSignUp = async (email: string, password: string, name: string) => {
    await fbSignUp(email, password, name);
  };

  const handleSignOut = async () => {
    await logOut();
    setProfile(null);
  };

  const handleResetPassword = async (email: string) => {
    await fbResetPassword(email);
  };

  const handleClearRideHistory = async () => {
    if (user) {
      await fbClearRideHistory(user.uid);
      await refreshProfile();
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        loading,
        isFirebaseConfigured,
        signIn: handleSignIn,
        signUp: handleSignUp,
        signOut: handleSignOut,
        resetPassword: handleResetPassword,
        refreshProfile,
        clearRideHistory: handleClearRideHistory,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
