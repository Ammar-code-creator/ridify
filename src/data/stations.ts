// Demo stations data - these would come from Firebase in production
export interface Station {
  id: string;
  name: string;
  lat: number;
  lng: number;
  availableBikes: number;
  availableEBikes: number;
}

export interface Bike {
  id: string;
  stationId: string;
  type: "bike" | "ebike";
  batteryLevel?: number;
  pricePerMinute: number;
  qrCode: string;
}

// Lahore coordinates with nearby stations
export const DEMO_STATIONS: Station[] = [
  {
    id: "station_1",
    name: "UCP Station",
    lat: 31.4697,
    lng: 74.2728,
    availableBikes: 5,
    availableEBikes: 3,
  },
  {
    id: "station_2",
    name: "Ali Town Metro",
    lat: 31.4745,
    lng: 74.2856,
    availableBikes: 8,
    availableEBikes: 2,
  },
  {
    id: "station_3",
    name: "Thokar Niaz Baig",
    lat: 31.4612,
    lng: 74.2654,
    availableBikes: 3,
    availableEBikes: 4,
  },
  {
    id: "station_4",
    name: "Kalma Chowk",
    lat: 31.4823,
    lng: 74.2912,
    availableBikes: 6,
    availableEBikes: 5,
  },
  {
    id: "station_5",
    name: "Model Town Park",
    lat: 31.4789,
    lng: 74.2567,
    availableBikes: 4,
    availableEBikes: 6,
  },
];

// Demo bikes at each station
export const DEMO_BIKES: Bike[] = [
  // UCP Station bikes
  { id: "bike_001", stationId: "station_1", type: "bike", pricePerMinute: 15, qrCode: "RIDIFY-001" },
  { id: "bike_002", stationId: "station_1", type: "bike", pricePerMinute: 15, qrCode: "RIDIFY-002" },
  { id: "bike_003", stationId: "station_1", type: "ebike", batteryLevel: 85, pricePerMinute: 25, qrCode: "RIDIFY-003" },
  
  // Ali Town bikes
  { id: "bike_004", stationId: "station_2", type: "bike", pricePerMinute: 15, qrCode: "RIDIFY-004" },
  { id: "bike_005", stationId: "station_2", type: "ebike", batteryLevel: 92, pricePerMinute: 25, qrCode: "RIDIFY-005" },
  
  // Thokar bikes
  { id: "bike_006", stationId: "station_3", type: "bike", pricePerMinute: 15, qrCode: "RIDIFY-006" },
  { id: "bike_007", stationId: "station_3", type: "ebike", batteryLevel: 78, pricePerMinute: 25, qrCode: "RIDIFY-007" },
  
  // Kalma Chowk bikes
  { id: "bike_008", stationId: "station_4", type: "bike", pricePerMinute: 15, qrCode: "RIDIFY-008" },
  { id: "bike_009", stationId: "station_4", type: "ebike", batteryLevel: 95, pricePerMinute: 25, qrCode: "RIDIFY-009" },
  
  // Model Town bikes
  { id: "bike_010", stationId: "station_5", type: "bike", pricePerMinute: 15, qrCode: "RIDIFY-010" },
  { id: "bike_011", stationId: "station_5", type: "ebike", batteryLevel: 88, pricePerMinute: 25, qrCode: "RIDIFY-011" },
];

export const getBikesAtStation = (stationId: string): Bike[] => {
  return DEMO_BIKES.filter(bike => bike.stationId === stationId);
};

export const getBikeByQRCode = (qrCode: string): Bike | undefined => {
  return DEMO_BIKES.find(bike => bike.qrCode === qrCode);
};

export const getStationById = (stationId: string): Station | undefined => {
  return DEMO_STATIONS.find(station => station.id === stationId);
};
