import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import { DEMO_STATIONS, getBikesAtStation } from "@/data/stations";

const StationsPage = () => {
  return (
    <div className="app-container min-h-screen">
      <PageHeader title="Available bikes at stations" />

      <div className="px-4 space-y-4">
        {DEMO_STATIONS.map((station) => {
          const bikes = getBikesAtStation(station.id);
          const regularBikes = bikes.filter(b => b.type === "bike").length;
          const eBikes = bikes.filter(b => b.type === "ebike").length;

          return (
            <div key={station.id} className="station-card">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-bold text-lg">{station.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    E-Bikes: {eBikes} | Bikes: {regularBikes}
                  </p>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                    <MapPin className="w-4 h-4" />
                    <span>{station.availableBikes + station.availableEBikes} vehicles available</span>
                  </div>
                </div>
                
                {/* Station illustration */}
                <div className="w-16 h-12 flex items-center justify-center">
                  <svg viewBox="0 0 64 40" className="w-full h-full">
                    <rect x="4" y="8" width="56" height="3" fill="currentColor" />
                    <line x1="8" y1="11" x2="8" y2="36" stroke="currentColor" strokeWidth="2" />
                    <line x1="56" y1="11" x2="56" y2="36" stroke="currentColor" strokeWidth="2" />
                    <circle cx="22" cy="30" r="6" fill="none" stroke="currentColor" strokeWidth="1.5" />
                    <circle cx="34" cy="30" r="6" fill="none" stroke="currentColor" strokeWidth="1.5" />
                    <circle cx="46" cy="30" r="6" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </div>
              </div>

              <div className="flex gap-3">
                <button className="ridify-btn-outline flex-1 py-2.5 text-sm">
                  Book later
                </button>
                <Link
                  to={`/vehicles?station=${station.id}&name=${encodeURIComponent(station.name)}`}
                  className="ridify-btn-primary flex-1 py-2.5 text-sm text-center"
                >
                  Ride Now
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StationsPage;
