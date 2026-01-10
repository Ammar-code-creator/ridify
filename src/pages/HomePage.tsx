import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, Heart } from "lucide-react";
import AppLayout from "@/components/layout/AppLayout";
import { DEMO_STATIONS } from "@/data/stations";
import bikeIcon from "@/assets/icons/bike.png";
import scooterIcon from "@/assets/icons/scooter.png";
import pricingTagIcon from "@/assets/icons/pricing-tag.png";
import availableScootersIcon from "@/assets/icons/available-scooters.png";

const HomePage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [showResults, setShowResults] = useState(false);

  const filteredStations = DEMO_STATIONS.filter((station) =>
    station.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleStationSelect = (stationId: string, stationName: string) => {
    setSearchQuery("");
    setShowResults(false);
    navigate(`/vehicles?station=${stationId}&name=${encodeURIComponent(stationName)}`);
  };

  return (
    <AppLayout>
      <div className="px-4 pb-4">
        {/* Vehicle Categories */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          {/* Bike Card */}
          <Link to="/available-bikes?type=bike" className="feature-card">
            <div className="w-16 h-16 mb-2 flex items-center justify-center">
              <img src={bikeIcon} alt="Bike" className="w-full h-full object-contain" />
            </div>
            <span className="text-primary-foreground font-semibold">Bike</span>
          </Link>

          {/* Scooter Card */}
          <Link to="/available-bikes?type=scooter" className="feature-card">
            <div className="w-16 h-16 mb-2 flex items-center justify-center">
              <img src={scooterIcon} alt="Scooter" className="w-full h-full object-contain" />
            </div>
            <span className="text-primary-foreground font-semibold">Scooter</span>
          </Link>

          {/* Pricing Plan Card */}
          <Link to="/pricing" className="feature-card bg-primary/90">
            <div className="w-16 h-16 mb-2 flex items-center justify-center">
              <img src={pricingTagIcon} alt="Pricing" className="w-12 h-12 object-contain" />
            </div>
            <span className="text-primary-foreground font-semibold">Pricing Plan</span>
          </Link>
          {/* Station & Availability Card */}
          <Link to="/stations" className="feature-card">
            <div className="w-16 h-16 mb-2 flex items-center justify-center">
              <img src={availableScootersIcon} alt="Stations" className="w-full h-full object-contain" />
            </div>
            <span className="text-primary-foreground font-semibold text-center">Station &<br/>Availability</span>
          </Link>
        </div>

        {/* Search Bar */}
        <div className="ridify-card mb-6 relative">
          <div className="flex items-center gap-3">
            <Search className="w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search for a station..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowResults(e.target.value.length > 0);
              }}
              onFocus={() => searchQuery.length > 0 && setShowResults(true)}
              className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
            />
            <button className="text-primary/50 hover:text-primary transition-colors">
              <Heart className="w-5 h-5" />
            </button>
          </div>

          {/* Search Results Dropdown */}
          {showResults && (
            <div className="absolute left-0 right-0 top-full mt-2 bg-card rounded-xl shadow-lg border border-border z-50 max-h-60 overflow-y-auto">
              {filteredStations.length > 0 ? (
                filteredStations.map((station) => (
                  <button
                    key={station.id}
                    onClick={() => handleStationSelect(station.id, station.name)}
                    className="w-full px-4 py-3 text-left hover:bg-muted transition-colors flex items-center justify-between"
                  >
                    <span className="font-medium">{station.name}</span>
                    <span className="text-sm text-muted-foreground">
                      {station.availableBikes + station.availableEBikes} bikes
                    </span>
                  </button>
                ))
              ) : (
                <p className="px-4 py-3 text-muted-foreground text-sm">No stations found</p>
              )}
            </div>
          )}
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
