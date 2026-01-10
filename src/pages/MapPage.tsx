import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import { Icon, LatLngExpression } from "leaflet";
import { MapPin, Navigation, Bike } from "lucide-react";
import AppLayout from "@/components/layout/AppLayout";
import { DEMO_STATIONS, Station } from "@/data/stations";
import "leaflet/dist/leaflet.css";

// Custom marker icon
const stationIcon = new Icon({
  iconUrl: "data:image/svg+xml;base64," + btoa(`
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="40" viewBox="0 0 32 40">
      <path d="M16 0C7.163 0 0 7.163 0 16c0 8.837 16 24 16 24s16-15.163 16-24C32 7.163 24.837 0 16 0z" fill="#10B981"/>
      <circle cx="16" cy="14" r="8" fill="white"/>
      <path d="M12 14a4 4 0 1 1 8 0 4 4 0 0 1-8 0z" fill="#10B981"/>
    </svg>
  `),
  iconSize: [32, 40],
  iconAnchor: [16, 40],
  popupAnchor: [0, -40],
});

const userIcon = new Icon({
  iconUrl: "data:image/svg+xml;base64," + btoa(`
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="12" fill="#3B82F6"/>
      <circle cx="12" cy="12" r="6" fill="white"/>
      <circle cx="12" cy="12" r="4" fill="#3B82F6"/>
    </svg>
  `),
  iconSize: [24, 24],
  iconAnchor: [12, 12],
});

// Component to handle user location
const LocationMarker = () => {
  const [position, setPosition] = useState<LatLngExpression | null>(null);
  const map = useMap();

  useEffect(() => {
    map.locate().on("locationfound", (e) => {
      setPosition(e.latlng);
      map.flyTo(e.latlng, 14);
    });
  }, [map]);

  return position ? (
    <Marker position={position} icon={userIcon}>
      <Popup>You are here</Popup>
    </Marker>
  ) : null;
};

const MapPage = () => {
  const navigate = useNavigate();
  const [selectedStation, setSelectedStation] = useState<Station | null>(null);

  // Default center: Lahore
  const defaultCenter: LatLngExpression = [31.4697, 74.2728];

  const handleStationClick = (station: Station) => {
    setSelectedStation(station);
  };

  const handleViewBikes = (station: Station) => {
    navigate(`/vehicles?station=${station.id}&name=${encodeURIComponent(station.name)}`);
  };

  return (
    <AppLayout>
      <div className="relative h-[calc(100vh-160px)]">
        <MapContainer
          center={defaultCenter}
          zoom={13}
          className="w-full h-full z-0"
          style={{ background: "#e8f4e8" }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          <LocationMarker />

          {DEMO_STATIONS.map((station) => (
            <Marker
              key={station.id}
              position={[station.lat, station.lng]}
              icon={stationIcon}
              eventHandlers={{
                click: () => handleStationClick(station),
              }}
            >
              <Popup>
                <div className="text-center">
                  <p className="font-semibold">{station.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {station.availableBikes} bikes • {station.availableEBikes} e-bikes
                  </p>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>

        {/* Bottom Sheet */}
        <div className="absolute bottom-0 left-0 right-0 bg-card rounded-t-3xl p-4 shadow-lg z-[1000]">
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
