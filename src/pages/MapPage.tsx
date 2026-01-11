import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import L from "leaflet";
import { MapPin, Bike, Navigation } from "lucide-react";
import AppLayout from "@/components/layout/AppLayout";
import { DEMO_STATIONS, Station } from "@/data/stations";
import "leaflet/dist/leaflet.css";

// Fix Leaflet default icon
const icon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const MapPage = () => {
  const navigate = useNavigate();
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const userMarkerRef = useRef<L.Marker | null>(null);
  const [selectedStation, setSelectedStation] = useState<Station | null>(null);
  const [mapReady, setMapReady] = useState(false);
  const [locating, setLocating] = useState(false);

  const handleLocateMe = () => {
    if (!mapInstanceRef.current) return;
    
    setLocating(true);
    mapInstanceRef.current.locate({ setView: true, maxZoom: 15 });
  };

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    // Initialize map
    const map = L.map(mapRef.current).setView([31.4697, 74.2728], 13);
    mapInstanceRef.current = map;

    // Add tile layer
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);

    // Add station markers
    DEMO_STATIONS.forEach((station) => {
      const marker = L.marker([station.lat, station.lng], { icon }).addTo(map);
      marker.bindPopup(`
        <div style="text-align: center;">
          <strong>${station.name}</strong><br/>
          <span style="color: #666;">${station.availableBikes} bikes • ${station.availableEBikes} e-bikes</span>
        </div>
      `);
      marker.on("click", () => {
        setSelectedStation(station);
      });
    });

    // Handle location events
    map.on("locationfound", (e) => {
      setLocating(false);
      if (userMarkerRef.current) {
        userMarkerRef.current.setLatLng(e.latlng);
      } else {
        userMarkerRef.current = L.marker(e.latlng, { icon }).addTo(map).bindPopup("You are here");
      }
      userMarkerRef.current.openPopup();
    });

    map.on("locationerror", () => {
      setLocating(false);
    });

    setMapReady(true);

    // Cleanup
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  const handleViewBikes = (station: Station) => {
    navigate(`/vehicles?station=${station.id}&name=${encodeURIComponent(station.name)}`);
  };

  return (
    <AppLayout>
      <div className="relative" style={{ height: "calc(100vh - 160px)" }}>
        {/* Map Container */}
        <div 
          ref={mapRef} 
          style={{ 
            height: "100%", 
            width: "100%",
            background: "#e8f4e8"
          }}
        />

        {/* Locate Me Button */}
        <button
          onClick={handleLocateMe}
          disabled={locating}
          className="absolute top-4 right-4 z-[1000] bg-card p-3 rounded-full shadow-lg hover:bg-muted transition-colors disabled:opacity-50"
        >
          <Navigation className={`w-5 h-5 text-primary ${locating ? 'animate-pulse' : ''}`} />
        </button>

        {/* Loading overlay */}
        {!mapReady && (
          <div className="absolute inset-0 flex items-center justify-center bg-muted">
            <div className="text-center">
              <Navigation className="w-8 h-8 text-primary animate-pulse mx-auto mb-2" />
              <p className="text-muted-foreground">Loading map...</p>
            </div>
          </div>
        )}

        {/* Bottom Sheet - z-20 to stay below drawer (z-50) and bottom nav (z-30) */}
        <div className="absolute bottom-0 left-0 right-0 bg-card rounded-t-3xl p-4 shadow-lg z-20">
          <div className="w-12 h-1 bg-muted rounded-full mx-auto mb-4" />
          
          {selectedStation ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-lg">{selectedStation.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {selectedStation.availableBikes} bikes • {selectedStation.availableEBikes} e-bikes available
                  </p>
                </div>
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
              </div>
              
              <button
                onClick={() => handleViewBikes(selectedStation)}
                className="w-full py-3 bg-primary text-primary-foreground font-semibold rounded-xl flex items-center justify-center gap-2"
              >
                <Bike className="w-5 h-5" />
                View Available Bikes
              </button>
              
              <button
                onClick={() => setSelectedStation(null)}
                className="w-full py-2 text-muted-foreground text-sm"
              >
                Close
              </button>
            </div>
          ) : (
            <p className="text-center text-muted-foreground">
              Tap a station marker to see available bikes
            </p>
          )}
        </div>
      </div>
    </AppLayout>
  );
};

export default MapPage;
