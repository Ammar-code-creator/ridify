import { Link, useSearchParams } from "react-router-dom";
import { ArrowLeft, MapPin } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";

interface Station {
  id: string;
  name: string;
  eBikes: number;
  bikes: number;
  scooters: number;
  distance: string;
  time: string;
}

const stations: Station[] = [
  { id: "1", name: "Thokar Niaz Baig", eBikes: 3, bikes: 2, scooters: 2, distance: "800m", time: "5 mins away" },
  { id: "2", name: "Ali Town", eBikes: 2, bikes: 3, scooters: 3, distance: "600m", time: "4 mins away" },
  { id: "3", name: "UCP", eBikes: 13, bikes: 9, scooters: 0, distance: "10m", time: "1 mins away" },
  { id: "4", name: "Sabzazar", eBikes: 5, bikes: 3, scooters: 0, distance: "1800m", time: "15 mins away" },
];

const StationsPage = () => {
  const [searchParams] = useSearchParams();
  const vehicleType = searchParams.get("type");

  return (
    <div className="app-container min-h-screen">
      <PageHeader title="Available bikes at stations" />

      <div className="px-4 space-y-4">
        {stations.map((station) => (
          <div key={station.id} className="station-card">
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="font-bold text-lg">{station.name}</h3>
                <p className="text-sm text-muted-foreground">
                  E-Bikes: {station.eBikes} | Bikes: {station.bikes} | Scooters: {station.scooters}
                </p>
                <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                  <MapPin className="w-4 h-4" />
                  <span>{station.distance} ({station.time})</span>
                </div>
              </div>
              
              {/* Station illustration */}
              <div className="w-16 h-12 flex items-center justify-center">
                <svg viewBox="0 0 64 40" className="w-full h-full">
                  <rect x="4" y="8" width="56" height="3" fill="#1a1a2e" />
                  <line x1="8" y1="11" x2="8" y2="36" stroke="#1a1a2e" strokeWidth="2" />
                  <line x1="56" y1="11" x2="56" y2="36" stroke="#1a1a2e" strokeWidth="2" />
                  <circle cx="22" cy="30" r="6" fill="none" stroke="#1a1a2e" strokeWidth="1.5" />
                  <circle cx="34" cy="30" r="6" fill="none" stroke="#1a1a2e" strokeWidth="1.5" />
                  <circle cx="46" cy="30" r="6" fill="none" stroke="#1a1a2e" strokeWidth="1.5" />
                </svg>
              </div>
            </div>

            <div className="flex gap-3">
              <button className="ridify-btn-outline flex-1 py-2.5 text-sm">
                Book later
              </button>
              <Link
                to={`/vehicles?station=${station.id}`}
                className="ridify-btn-primary flex-1 py-2.5 text-sm text-center"
              >
                Ride Now
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StationsPage;
