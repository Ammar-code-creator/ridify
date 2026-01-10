import { Link, useSearchParams } from "react-router-dom";
import { Battery, Zap } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import { getBikesAtStation, getStationById, DEMO_STATIONS, Bike } from "@/data/stations";

const VehiclesPage = () => {
  const [searchParams] = useSearchParams();
  const stationId = searchParams.get("station");
  const stationName = searchParams.get("name") || "Available Bikes";

  // Get bikes for selected station, or all bikes if no station selected
  const bikes = stationId 
    ? getBikesAtStation(stationId) 
    : DEMO_STATIONS.flatMap(s => getBikesAtStation(s.id));

  const getStationName = (bike: Bike) => {
    const station = getStationById(bike.stationId);
    return station?.name || "Unknown Station";
  };

  return (
    <div className="app-container min-h-screen">
      <PageHeader title={stationName} />

      <div className="px-4">
        <p className="text-muted-foreground mb-4">{bikes.length} vehicles found</p>

        <div className="space-y-4">
          {bikes.map((bike) => (
            <Link
              key={bike.id}
              to={`/scan?station=${bike.stationId}&name=${encodeURIComponent(getStationName(bike))}`}
              className="vehicle-card block"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-lg">
                      {bike.type === "ebike" ? "E-Bike" : "Regular Bike"}
                    </h3>
                    {bike.type === "ebike" && (
                      <span className="px-2 py-0.5 bg-primary/20 text-primary text-xs rounded-full flex items-center gap-1">
                        <Zap className="w-3 h-3" />
                        Electric
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    Code: {bike.qrCode}
                  </p>
                  {!stationId && (
                    <p className="text-xs text-muted-foreground mt-0.5">
                      📍 {getStationName(bike)}
                    </p>
                  )}
                  {bike.type === "ebike" && bike.batteryLevel && (
                    <div className="flex items-center gap-2 mt-2">
                      <Battery className={`w-4 h-4 ${bike.batteryLevel > 30 ? "text-green-500" : "text-yellow-500"}`} />
                      <span className="text-sm">
                        {bike.batteryLevel}% battery
                      </span>
                    </div>
                  )}
                </div>

                {/* Vehicle illustration */}
                <div className="w-20 h-16 flex items-center justify-center">
                  {bike.type === "ebike" ? (
                    <svg viewBox="0 0 80 60" className="w-full h-full">
                      <ellipse cx="20" cy="45" rx="12" ry="12" fill="none" stroke="currentColor" strokeWidth="2" />
                      <ellipse cx="60" cy="45" rx="12" ry="12" fill="none" stroke="currentColor" strokeWidth="2" />
                      <path d="M20 45 L32 28 L50 28 L60 45" fill="none" stroke="currentColor" strokeWidth="2" />
                      <rect x="32" y="22" width="16" height="8" rx="2" fill="hsl(var(--primary))" />
                      <circle cx="42" cy="16" r="5" fill="currentColor" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 80 60" className="w-full h-full">
                      <ellipse cx="20" cy="45" rx="12" ry="12" fill="none" stroke="currentColor" strokeWidth="2" />
                      <ellipse cx="60" cy="45" rx="12" ry="12" fill="none" stroke="currentColor" strokeWidth="2" />
                      <path d="M20 45 L32 28 L50 28 L60 45" fill="none" stroke="currentColor" strokeWidth="2" />
                      <circle cx="42" cy="16" r="5" fill="currentColor" />
                    </svg>
                  )}
                </div>
              </div>

              <div className="py-3 px-4 bg-muted rounded-full text-center">
                <span className="font-bold text-primary">{bike.pricePerMinute} PKR/MIN</span>
              </div>
            </Link>
          ))}
        </div>

        <p className="text-center text-muted-foreground my-6">-- End of results --</p>
      </div>
    </div>
  );
};

export default VehiclesPage;
