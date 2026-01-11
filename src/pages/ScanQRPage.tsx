import { useState, useRef, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Camera, QrCode, X } from "lucide-react";
import { Html5Qrcode } from "html5-qrcode";
import PageHeader from "@/components/layout/PageHeader";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { startRide } from "@/lib/firebase";
import { getBikeByQRCode, getStationById, Bike } from "@/data/stations";

const MIN_BALANCE_REQUIRED = 200; // Minimum wallet balance to book a ride

const ScanQRPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { toast } = useToast();
  const { user, profile, refreshProfile } = useAuth();
  const [isScanning, setIsScanning] = useState(false);
  const [isBooking, setIsBooking] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [manualCode, setManualCode] = useState("");
  const [showManualInput, setShowManualInput] = useState(false);
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const scannerContainerRef = useRef<HTMLDivElement>(null);

  // Get station info from URL params
  const stationId = searchParams.get("station");
  const stationName = searchParams.get("name") || "Unknown Station";

  const stopScanner = async () => {
    if (scannerRef.current) {
      try {
        await scannerRef.current.stop();
        scannerRef.current.clear();
      } catch (error) {
        console.log("Scanner already stopped");
      }
      scannerRef.current = null;
    }
    setIsScanning(false);
  };

  useEffect(() => {
    return () => {
      stopScanner();
    };
  }, []);

  const startRideWithBike = async (bike: Bike) => {
    if (!user) {
      toast({
        title: "Not logged in",
        description: "Please log in to start a ride.",
        variant: "destructive",
      });
      return;
    }

    // Check wallet balance
    const walletBalance = profile?.walletBalance || 0;
    if (walletBalance < MIN_BALANCE_REQUIRED) {
      toast({
        title: "Insufficient balance",
        description: `Minimum balance of ${MIN_BALANCE_REQUIRED} PKR required. Please top up your wallet.`,
        variant: "destructive",
      });
      await stopScanner();
      navigate("/wallet");
      return;
    }

    if (isBooking) return; // Prevent duplicate bookings
    setIsBooking(true);

    const station = getStationById(bike.stationId);
    
    try {
      const rideData = await startRide(user.uid, {
        stationId: bike.stationId,
        stationName: station?.name || stationName,
        bikeId: bike.id,
        bikeType: bike.type,
        pricePerMinute: bike.pricePerMinute,
      });
      
      await refreshProfile();
      
      toast({
        title: "Bike unlocked!",
        description: `${bike.type === "ebike" ? "E-Bike" : "Bike"} ${bike.qrCode} is ready. Enjoy your ride!`,
      });
      
      await stopScanner();
      navigate("/ongoing-ride", { state: { rideData } });
    } catch (error) {
      console.error("Failed to start ride:", error);
      toast({
        title: "Failed to start ride",
        description: "Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsBooking(false);
    }
  };

  const processQRCode = async (qrContent: string) => {
    console.log("Raw QR content:", qrContent);
    
    // Clean and normalize the QR content
    let bikeCode = qrContent.trim().toUpperCase();
    
    // Try to extract RIDIFY-XXX pattern (supports 1-3 digits)
    const match = bikeCode.match(/RIDIFY-(\d{1,3})/);
    
    if (match) {
      // Normalize to 3-digit format: RIDIFY-1 -> RIDIFY-001
      const number = match[1].padStart(3, '0');
      bikeCode = `RIDIFY-${number}`;
    }
    
    console.log("Processed bike code:", bikeCode);

    const bike = getBikeByQRCode(bikeCode);
    
    if (bike) {
      await stopScanner();
      await startRideWithBike(bike);
    } else {
      toast({
        title: "Invalid QR Code",
        description: `Code "${bikeCode}" not recognized. Valid codes: RIDIFY-001 to RIDIFY-011`,
        variant: "destructive",
      });
    }
  };

  const startScanner = async () => {
    try {
      setCameraError(null);
      setIsScanning(true);
      
      if (!scannerContainerRef.current) return;
      
      const scanner = new Html5Qrcode("qr-reader");
      scannerRef.current = scanner;
      
      await scanner.start(
        { facingMode: "environment" },
        {
          fps: 10,
          qrbox: { width: 200, height: 200 },
        },
        async (decodedText) => {
          console.log("QR Code detected:", decodedText);
          await processQRCode(decodedText);
        },
        () => {
          // QR code not detected - do nothing, keep scanning
        }
      );
    } catch (error) {
      console.error("Scanner error:", error);
      setCameraError("Camera access denied. Please allow camera access to scan QR codes.");
      setIsScanning(false);
    }
  };

  const handleManualEntry = async () => {
    if (!manualCode.trim()) {
      toast({
        title: "Enter a code",
        description: "Please enter the bike code from the handlebar.",
        variant: "destructive",
      });
      return;
    }

    const bike = getBikeByQRCode(manualCode.toUpperCase());
    
    if (bike) {
      await startRideWithBike(bike);
    } else {
      toast({
        title: "Invalid Code",
        description: "No bike found with this code. Try: RIDIFY-001 to RIDIFY-011",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="app-container min-h-screen">
      <PageHeader title="Scan QR Code" />

      <div className="flex flex-col items-center justify-center px-4 pt-12">
        {/* QR Scanner Frame */}
        <div className="qr-frame mb-8 relative overflow-hidden">
          {/* Scanner container */}
          <div 
            id="qr-reader" 
            ref={scannerContainerRef}
            className="absolute inset-0 w-full h-full"
            style={{ display: isScanning ? 'block' : 'none' }}
          />
          
          {isScanning && (
            <button
              onClick={stopScanner}
              className="absolute top-2 right-2 p-2 bg-background/80 rounded-full z-20"
            >
              <X className="w-4 h-4" />
            </button>
          )}

          {/* Corner decorations */}
          <div className="qr-corner border-t-4 border-l-4 rounded-tl-lg top-0 left-0 z-10 pointer-events-none" />
          <div className="qr-corner border-t-4 border-r-4 rounded-tr-lg top-0 right-0 z-10 pointer-events-none" />
          <div className="qr-corner border-b-4 border-l-4 rounded-bl-lg bottom-0 left-0 z-10 pointer-events-none" />
          <div className="qr-corner border-b-4 border-r-4 rounded-br-lg bottom-0 right-0 z-10 pointer-events-none" />

          {/* Camera placeholder */}
          {!isScanning && (
            <div className="flex flex-col items-center justify-center text-muted-foreground">
              <Camera className="w-12 h-12 mb-2" />
              <p className="text-sm text-center">
                {cameraError || "Tap to start scanning"}
              </p>
            </div>
          )}
        </div>

        <p className="text-center text-muted-foreground mb-8 max-w-xs">
          Scan QR code on bike (e.g., RIDIFY-001) to unlock
        </p>

        {isBooking ? (
          <div className="flex flex-col items-center gap-2">
            <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
            <p className="text-primary font-medium">Starting ride...</p>
          </div>
        ) : !isScanning ? (
          <button
            onClick={startScanner}
            className="ridify-btn-primary flex items-center justify-center gap-2 max-w-xs"
          >
            <QrCode className="w-5 h-5" />
            Start Scanning
          </button>
        ) : (
          <p className="text-primary font-medium animate-pulse">
            Point camera at QR code...
          </p>
        )}

        {/* Manual Entry Option */}
        {!showManualInput ? (
          <button 
            onClick={() => setShowManualInput(true)}
            className="mt-4 text-primary font-medium hover:underline"
          >
            Enter code manually
          </button>
        ) : (
          <div className="mt-6 w-full max-w-xs space-y-3">
            <input
              type="text"
              value={manualCode}
              onChange={(e) => setManualCode(e.target.value)}
              placeholder="Enter bike code (e.g., RIDIFY-001)"
              className="w-full px-4 py-3 border border-border rounded-xl bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <button
              onClick={handleManualEntry}
              disabled={isBooking}
              className="ridify-btn-primary w-full disabled:opacity-70"
            >
              {isBooking ? "Starting ride..." : "Unlock Bike"}
            </button>
            <button
              onClick={() => setShowManualInput(false)}
              className="w-full text-muted-foreground text-sm"
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ScanQRPage;
