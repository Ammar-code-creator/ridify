import { useState, useRef, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Camera, QrCode, X } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { startRide } from "@/lib/firebase";
import { getBikeByQRCode, getStationById, Bike } from "@/data/stations";

const ScanQRPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { toast } = useToast();
  const { user, refreshProfile } = useAuth();
  const [isScanning, setIsScanning] = useState(false);
  const [hasCameraAccess, setHasCameraAccess] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [manualCode, setManualCode] = useState("");
  const [showManualInput, setShowManualInput] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Get station info from URL params
  const stationId = searchParams.get("station");
  const stationName = searchParams.get("name") || "Unknown Station";

  const startCamera = async () => {
    try {
      setCameraError(null);
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" }
      });
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        streamRef.current = stream;
        setHasCameraAccess(true);
      }
    } catch (error) {
      console.error("Camera access error:", error);
      setCameraError("Camera access denied. Please allow camera access to scan QR codes.");
      setHasCameraAccess(false);
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setHasCameraAccess(false);
  };

  useEffect(() => {
    return () => {
      stopCamera();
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
      
      stopCamera();
      navigate("/ongoing-ride", { state: { rideData } });
    } catch (error) {
      console.error("Failed to start ride:", error);
      toast({
        title: "Failed to start ride",
        description: "Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleScan = async () => {
    setIsScanning(true);
    
    // Simulate QR scan - in production, use a QR library
    setTimeout(async () => {
      // Simulate finding a bike (use first available demo code)
      const demoBike = getBikeByQRCode("RIDIFY-001");
      if (demoBike) {
        await startRideWithBike(demoBike);
      } else {
        toast({
          title: "Invalid QR Code",
          description: "This QR code is not recognized.",
          variant: "destructive",
        });
      }
      setIsScanning(false);
    }, 2000);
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
          {/* Camera Video */}
          {hasCameraAccess && (
            <>
              <video
                ref={videoRef}
                autoPlay
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
              />
              <button
                onClick={stopCamera}
                className="absolute top-2 right-2 p-2 bg-background/80 rounded-full z-10"
              >
                <X className="w-4 h-4" />
              </button>
            </>
          )}

          {/* Corner decorations */}
          <div className="qr-corner border-t-4 border-l-4 rounded-tl-lg top-0 left-0 z-10" />
          <div className="qr-corner border-t-4 border-r-4 rounded-tr-lg top-0 right-0 z-10" />
          <div className="qr-corner border-b-4 border-l-4 rounded-bl-lg bottom-0 left-0 z-10" />
          <div className="qr-corner border-b-4 border-r-4 rounded-br-lg bottom-0 right-0 z-10" />

          {/* Scanning animation */}
          {isScanning && (
            <div className="absolute inset-4 z-20">
              <div className="h-1 bg-primary animate-bounce rounded-full" />
            </div>
          )}

          {/* Camera placeholder */}
          {!hasCameraAccess && (
            <div className="flex flex-col items-center justify-center text-muted-foreground">
              <Camera className="w-12 h-12 mb-2" />
              <p className="text-sm text-center">
                {cameraError || "Tap to enable camera"}
              </p>
            </div>
          )}
        </div>

        <p className="text-center text-muted-foreground mb-8 max-w-xs">
          Find the QR code on the bike's handlebar and scan it to unlock
        </p>

        {!hasCameraAccess ? (
          <button
            onClick={startCamera}
            className="ridify-btn-primary flex items-center justify-center gap-2 max-w-xs"
          >
            <Camera className="w-5 h-5" />
            Enable Camera
          </button>
        ) : (
          <button
            onClick={handleScan}
            disabled={isScanning}
            className="ridify-btn-primary flex items-center justify-center gap-2 max-w-xs disabled:opacity-70"
          >
            <QrCode className="w-5 h-5" />
            {isScanning ? "Scanning..." : "Scan QR Code"}
          </button>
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
              className="ridify-btn-primary w-full"
            >
              Unlock Bike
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
