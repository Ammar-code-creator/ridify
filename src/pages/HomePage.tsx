import { Link } from "react-router-dom";
import { Bike, Truck, DollarSign, MapPin, Search, Heart } from "lucide-react";
import AppLayout from "@/components/layout/AppLayout";

const HomePage = () => {
  return (
    <AppLayout>
      <div className="px-4 pb-4">
        {/* Vehicle Categories */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          {/* Bike Card */}
          <Link to="/available-bikes?type=bike" className="feature-card">
            <div className="w-16 h-16 mb-2 flex items-center justify-center">
              <svg viewBox="0 0 64 64" className="w-full h-full">
                {/* Motorcycle/Bike illustration */}
                <ellipse cx="14" cy="46" rx="10" ry="10" fill="none" stroke="#1a1a2e" strokeWidth="2" />
                <ellipse cx="50" cy="46" rx="10" ry="10" fill="none" stroke="#1a1a2e" strokeWidth="2" />
                <path d="M14 46 L24 32 L38 32 L50 46" fill="none" stroke="#1a1a2e" strokeWidth="2" />
                <path d="M24 32 L28 20 L34 20" fill="none" stroke="#1a1a2e" strokeWidth="2" />
                <ellipse cx="32" cy="26" rx="8" ry="6" fill="#f4a460" />
                <circle cx="35" cy="22" r="4" fill="#1a1a2e" />
              </svg>
            </div>
            <span className="text-primary-foreground font-semibold">Bike</span>
          </Link>

          {/* Scooter Card */}
          <Link to="/available-bikes?type=scooter" className="feature-card">
            <div className="w-16 h-16 mb-2 flex items-center justify-center">
              <svg viewBox="0 0 64 64" className="w-full h-full">
                {/* Scooter illustration */}
                <ellipse cx="14" cy="48" rx="8" ry="8" fill="none" stroke="#1a1a2e" strokeWidth="2" />
                <ellipse cx="50" cy="48" rx="8" ry="8" fill="none" stroke="#1a1a2e" strokeWidth="2" />
                <path d="M22 48 L26 36 L44 36 L48 48" fill="none" stroke="#1a1a2e" strokeWidth="2" />
                <rect x="24" y="26" width="20" height="10" rx="4" fill="#4ade80" stroke="#1a1a2e" strokeWidth="2" />
                <path d="M44 31 L52 24 L56 24" fill="none" stroke="#1a1a2e" strokeWidth="2" />
              </svg>
            </div>
            <span className="text-primary-foreground font-semibold">Scooter</span>
          </Link>

          {/* Pricing Plan Card */}
          <Link to="/pricing" className="feature-card bg-primary/90">
            <div className="w-16 h-16 mb-2 flex items-center justify-center">
              <DollarSign className="w-12 h-12 text-foreground" />
            </div>
            <span className="text-primary-foreground font-semibold">Pricing Plan</span>
          </Link>

          {/* Station & Availability Card */}
          <Link to="/stations" className="feature-card">
            <div className="w-16 h-16 mb-2 flex items-center justify-center">
              <svg viewBox="0 0 64 64" className="w-full h-full">
                {/* Station with bikes */}
                <rect x="8" y="20" width="48" height="4" fill="#1a1a2e" />
                <line x1="12" y1="24" x2="12" y2="50" stroke="#1a1a2e" strokeWidth="2" />
                <line x1="52" y1="24" x2="52" y2="50" stroke="#1a1a2e" strokeWidth="2" />
                {/* Bike 1 */}
                <circle cx="22" cy="42" r="6" fill="none" stroke="#1a1a2e" strokeWidth="1.5" />
                <circle cx="34" cy="42" r="6" fill="none" stroke="#1a1a2e" strokeWidth="1.5" />
                <path d="M22 42 L28 34 L34 42" fill="none" stroke="#1a1a2e" strokeWidth="1.5" />
              </svg>
            </div>
            <span className="text-primary-foreground font-semibold text-center">Station &<br/>Availability</span>
          </Link>
        </div>

        {/* Search Bar */}
        <div className="ridify-card mb-6">
          <div className="flex items-center gap-3">
            <Search className="w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Where would you go?"
              className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
            />
            <button className="text-primary/50 hover:text-primary transition-colors">
              <Heart className="w-5 h-5" />
            </button>
          </div>
          
          {/* Transport / Delivery Toggle */}
          <div className="flex mt-4 bg-muted rounded-full p-1">
            <button className="flex-1 py-2 px-4 rounded-full bg-primary text-primary-foreground font-medium text-sm">
              Transport
            </button>
            <button className="flex-1 py-2 px-4 rounded-full text-muted-foreground font-medium text-sm
                             hover:text-foreground transition-colors">
              Delivery
            </button>
          </div>
        </div>

        {/* Scan QR Code Button */}
        <Link
          to="/scan"
          className="block w-full py-4 text-center bg-accent text-accent-foreground
                   font-semibold rounded-2xl shadow-md hover:shadow-lg
                   transform transition-all duration-200 hover:scale-[1.02]"
        >
          📷 Scan QR Code to Start Ride
        </Link>
      </div>
    </AppLayout>
  );
};

export default HomePage;
