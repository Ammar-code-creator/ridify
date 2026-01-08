import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Camera, QrCode } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import { useToast } from "@/hooks/use-toast";

const ScanQRPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [isScanning, setIsScanning] = useState(false);

  const handleScan = () => {
    setIsScanning(true);
    
    // Simulate QR scan
    setTimeout(() => {
      toast({
        title: "Bike unlocked!",
        description: "Your ride has started. Enjoy!",
      });
      navigate("/ongoing-ride");
    }, 2000);
  };

  return (
    <div className="app-container min-h-screen">
      <PageHeader title="Scan QR Code" />

      <div className="flex flex-col items-center justify-center px-4 pt-12">
        {/* QR Scanner Frame */}
        <div className="qr-frame mb-8">
          {/* Corner decorations */}
          <div className="qr-corner border-t-4 border-l-4 rounded-tl-lg top-0 left-0" />
          <div className="qr-corner border-t-4 border-r-4 rounded-tr-lg top-0 right-0" />
          <div className="qr-corner border-b-4 border-l-4 rounded-bl-lg bottom-0 left-0" />
          <div className="qr-corner border-b-4 border-r-4 rounded-br-lg bottom-0 right-0" />

          {/* Scanning animation */}
          {isScanning && (
            <div className="absolute inset-4">
              <div className="h-1 bg-primary animate-bounce rounded-full" />
            </div>
          )}

          {/* Camera placeholder */}
          <div className="flex flex-col items-center justify-center text-muted-foreground">
            <Camera className="w-12 h-12 mb-2" />
            <p className="text-sm">Point camera at QR code</p>
          </div>
        </div>

        <p className="text-center text-muted-foreground mb-8 max-w-xs">
          Find the QR code on the bike's handlebar and scan it to unlock
        </p>

        <button
          onClick={handleScan}
          disabled={isScanning}
          className="ridify-btn-primary flex items-center justify-center gap-2 max-w-xs disabled:opacity-70"
        >
          <QrCode className="w-5 h-5" />
          {isScanning ? "Scanning..." : "Start Scanning"}
        </button>

        {/* Manual Entry Option */}
        <button className="mt-4 text-primary font-medium hover:underline">
          Enter code manually
        </button>
      </div>
    </div>
  );
};

export default ScanQRPage;
