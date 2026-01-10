import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";

// Pages
import SplashPage from "./pages/SplashPage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import HomePage from "./pages/HomePage";
import MapPage from "./pages/MapPage";
import HistoryPage from "./pages/HistoryPage";
import WalletPage from "./pages/WalletPage";
import ProfilePage from "./pages/ProfilePage";
import SettingsPage from "./pages/SettingsPage";
import ChangePasswordPage from "./pages/ChangePasswordPage";
import LanguagePage from "./pages/LanguagePage";
import HelpCenterPage from "./pages/HelpCenterPage";
import StationsPage from "./pages/StationsPage";
import VehiclesPage from "./pages/VehiclesPage";
import ScanQRPage from "./pages/ScanQRPage";
import OngoingRidePage from "./pages/OngoingRidePage";
import PricingPage from "./pages/PricingPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

// Main App component with Firebase authentication
const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            {/* Auth Flow */}
            <Route path="/" element={<SplashPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />
            
            {/* Main App */}
            <Route path="/home" element={<HomePage />} />
            <Route path="/map" element={<MapPage />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/wallet" element={<WalletPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            
            {/* Settings */}
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/change-password" element={<ChangePasswordPage />} />
            <Route path="/language" element={<LanguagePage />} />
            <Route path="/help" element={<HelpCenterPage />} />
            
            {/* Ride Flow */}
            <Route path="/stations" element={<StationsPage />} />
            <Route path="/available-bikes" element={<StationsPage />} />
            <Route path="/vehicles" element={<VehiclesPage />} />
            <Route path="/scan" element={<ScanQRPage />} />
            <Route path="/ongoing-ride" element={<OngoingRidePage />} />
            <Route path="/pricing" element={<PricingPage />} />
            
            {/* Catch-all */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
