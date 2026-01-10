import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Camera, QrCode, X } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { startRide } from "@/lib/firebase";

const ScanQRPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user, refreshProfile } = useAuth();
  const [isScanning, setIsScanning] = useState(false);
  const [hasCameraAccess, setHasCameraAccess] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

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

  const handleScan = async () => {
    if (!user) {
      toast({
        title: "Not logged in",
        description: "Please log in to start a ride.",
        variant: "destructive",
      });
      return;
    }

    setIsScanning(true);
    
    // Simulate QR scan (in real app, use a QR library like jsQR)
    setTimeout(async () => {
      try {
        const rideData = await startRide(user.uid);
        await refreshProfile();
        
        toast({
          title: "Bike unlocked!",
          description: "Your ride has started. Enjoy!",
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
        setIsScanning(false);
      }
    }, 2000);
  };

  const handleManualEntry = async () => {
    if (!user) {
      toast({
        title: "Not logged in",
        description: "Please log in to start a ride.",
        variant: "destructive",
      });
      return;
    }

    // Simulate manual code entry and start ride
    try {
      const rideData = await startRide(user.uid);
      await refreshProfile();
      
      toast({
        title: "Bike unlocked!",
        description: "Your ride has started. Enjoy!",
      });
      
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
        <button 
          onClick={handleManualEntry}
          className="mt-4 text-primary font-medium hover:underline"
        >
          Enter code manually
        </button>
      </div>
    </div>
  );
};

export default ScanQRPage;
