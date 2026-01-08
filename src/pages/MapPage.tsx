import { MapPin, Navigation } from "lucide-react";
import AppLayout from "@/components/layout/AppLayout";

const MapPage = () => {
  return (
    <AppLayout>
      <div className="relative h-[calc(100vh-160px)]">
        {/* Map Placeholder - In production, integrate with actual map service */}
        <div className="w-full h-full bg-gradient-to-b from-green-100 to-green-200 flex items-center justify-center relative overflow-hidden">
          {/* Simulated map grid */}
          <div className="absolute inset-0 opacity-20">
            {Array.from({ length: 20 }).map((_, i) => (
              <div
                key={i}
                className="absolute border-l border-primary/30"
                style={{ left: `${i * 5}%`, height: "100%" }}
              />
            ))}
            {Array.from({ length: 20 }).map((_, i) => (
              <div
                key={i}
                className="absolute border-t border-primary/30"
                style={{ top: `${i * 5}%`, width: "100%" }}
              />
            ))}
          </div>

          {/* Station markers */}
          <div className="absolute top-1/4 left-1/4">
            <div className="relative">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center shadow-lg animate-pulse-soft">
                <MapPin className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs font-medium whitespace-nowrap bg-card px-2 py-0.5 rounded shadow">
                UCP Station
              </span>
            </div>
          </div>

          <div className="absolute top-1/2 right-1/4">
            <div className="relative">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center shadow-lg">
                <MapPin className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs font-medium whitespace-nowrap bg-card px-2 py-0.5 rounded shadow">
                Ali Town
              </span>
            </div>
          </div>

          <div className="absolute bottom-1/3 left-1/3">
            <div className="relative">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center shadow-lg">
                <MapPin className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-xs font-medium whitespace-nowrap bg-card px-2 py-0.5 rounded shadow">
                Thokar Niaz Baig
              </span>
            </div>
          </div>

          {/* User location */}
          <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center shadow-lg border-4 border-white">
            <Navigation className="w-5 h-5 text-white" />
          </div>

          {/* Map attribution */}
          <div className="absolute bottom-4 left-4 bg-card/80 backdrop-blur-sm px-3 py-1.5 rounded-lg text-xs text-muted-foreground">
            Map view - Connect Mapbox for live data
          </div>
        </div>

        {/* Bottom Sheet */}
        <div className="absolute bottom-0 left-0 right-0 bg-card rounded-t-3xl p-4 shadow-lg">
          <div className="w-12 h-1 bg-muted rounded-full mx-auto mb-4" />
          <p className="text-center text-muted-foreground">
            Find nearby stations and available bikes
          </p>
        </div>
      </div>
    </AppLayout>
  );
};

export default MapPage;
