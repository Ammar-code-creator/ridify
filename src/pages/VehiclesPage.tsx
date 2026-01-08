import { Link, useSearchParams } from "react-router-dom";
import { Battery, Users } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";

interface Vehicle {
  id: string;
  type: string;
  transmission: string;
  seats: number;
  batteryPercent: number;
  batteryMins: number;
  pricePerMin: number;
  image: "ebike" | "escooter";
}

const vehicles: Vehicle[] = [
  {
    id: "1",
    type: "E-Bike",
    transmission: "Automatic",
    seats: 2,
    batteryPercent: 50,
    batteryMins: 120,
    pricePerMin: 20,
    image: "ebike",
  },
  {
    id: "2",
    type: "E-Scooter",
    transmission: "Automatic",
    seats: 2,
    batteryPercent: 100,
    batteryMins: 300,
    pricePerMin: 15,
    image: "escooter",
  },
];

const VehiclesPage = () => {
  const [searchParams] = useSearchParams();
  const stationId = searchParams.get("station");

  return (
    <div className="app-container min-h-screen">
      <PageHeader title="Available vehicles for ride" />

      <div className="px-4">
        <p className="text-muted-foreground mb-4">{vehicles.length} vehicles found</p>

        <div className="space-y-4">
          {vehicles.map((vehicle) => (
            <Link
              key={vehicle.id}
              to={`/scan?vehicle=${vehicle.id}`}
              className="vehicle-card block"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-lg">{vehicle.type}</h3>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                    <span>{vehicle.transmission}</span>
                    <span>|</span>
                    <span>{vehicle.seats} seats</span>
                    <span>|</span>
                    <span>Lithium</span>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex items-center gap-1">
                      <Battery className={`w-4 h-4 ${vehicle.batteryPercent > 30 ? "text-success" : "text-warning"}`} />
                      <span className="text-sm">
                        {vehicle.batteryPercent}% ({vehicle.batteryMins} mins remaining)
                      </span>
                    </div>
                  </div>
                </div>

                {/* Vehicle illustration */}
                <div className="w-20 h-16 flex items-center justify-center">
                  {vehicle.image === "ebike" ? (
                    <svg viewBox="0 0 80 60" className="w-full h-full">
                      <ellipse cx="20" cy="45" rx="12" ry="12" fill="none" stroke="#1a1a2e" strokeWidth="2" />
                      <ellipse cx="60" cy="45" rx="12" ry="12" fill="none" stroke="#1a1a2e" strokeWidth="2" />
                      <path d="M20 45 L32 28 L50 28 L60 45" fill="none" stroke="#1a1a2e" strokeWidth="2" />
                      <ellipse cx="38" cy="22" rx="10" ry="8" fill="#f4a460" />
                      <circle cx="42" cy="16" r="5" fill="#1a1a2e" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 80 60" className="w-full h-full">
                      <ellipse cx="20" cy="48" rx="10" ry="10" fill="none" stroke="#1a1a2e" strokeWidth="2" />
                      <ellipse cx="60" cy="48" rx="10" ry="10" fill="none" stroke="#1a1a2e" strokeWidth="2" />
                      <path d="M28 48 L32 36 L54 36 L58 48" fill="none" stroke="#1a1a2e" strokeWidth="2" />
                      <rect x="30" y="24" width="24" height="12" rx="4" fill="#4ade80" stroke="#1a1a2e" strokeWidth="2" />
                      <path d="M54 30 L64 20 L70 20" fill="none" stroke="#1a1a2e" strokeWidth="2" />
                    </svg>
                  )}
                </div>
              </div>

              <div className="py-3 px-4 bg-muted rounded-full text-center">
                <span className="font-bold text-primary">{vehicle.pricePerMin} PKR/MIN</span>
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
