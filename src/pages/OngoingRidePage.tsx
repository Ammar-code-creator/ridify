import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { completeRide, RideData } from "@/lib/firebase";

const OngoingRidePage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();
  const { user, refreshProfile } = useAuth();
  
  const initialRideData = location.state?.rideData as RideData | undefined;
  
  const [rideData, setRideData] = useState({
    duration: initialRideData?.duration || 0,
    distance: initialRideData?.distance || 0,
    expense: initialRideData?.fare || 50,
  });

  // Simulate ride progress
  useEffect(() => {
    const interval = setInterval(() => {
      setRideData(prev => ({
        duration: prev.duration + 1,
        distance: prev.distance + 0.1,
        expense: prev.expense + 20,
      }));
    }, 60000); // Update every minute

    return () => clearInterval(interval);
  }, []);

  const handleFinishRide = async () => {
    if (!user || !initialRideData) {
      toast({
        title: "Error",
        description: "Unable to complete ride. Please try again.",
        variant: "destructive",
      });
      return;
    }

    try {
      const completedRideData: RideData = {
        ...initialRideData,
        duration: rideData.duration,
        distance: rideData.distance,
        fare: rideData.expense,
        status: "completed",
      };

      await completeRide(user.uid, completedRideData);
      await refreshProfile();

      toast({
        title: "Ride completed!",
        description: `Total fare: ${rideData.expense} PKR. Thanks for riding with Ridify!`,
      });
      navigate("/history");
    } catch (error) {
      console.error("Failed to complete ride:", error);
      toast({
        title: "Failed to complete ride",
        description: "Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="app-container min-h-screen">
      {/* Header */}
      <div className="flex items-center gap-4 px-4 py-4 border-b border-border">
        <button
          onClick={() => navigate(-1)}
          className="p-2 -ml-2 rounded-full hover:bg-muted transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-xl font-bold">Ongoing Ride</h1>
      </div>

      {/* Ride Stats */}
      <div className="px-4 py-8 space-y-6">
        {/* Duration */}
        <div className="ride-stat-card">
          <p className="text-muted-foreground text-sm">Current Duration:</p>
          <p className="text-2xl font-bold text-foreground">{rideData.duration} Minutes</p>
        </div>

        {/* Distance */}
        <div className="ride-stat-card">
          <p className="text-muted-foreground text-sm">Distance Travelled:</p>
          <p className="text-2xl font-bold text-foreground">{rideData.distance.toFixed(1)} Kilometers</p>
        </div>

        {/* Expense */}
        <div className="ride-stat-card">
          <p className="text-muted-foreground text-sm">Current Expense:</p>
          <p className="text-2xl font-bold text-foreground">{rideData.expense} PKR</p>
        </div>
      </div>

      {/* Finish Ride Button */}
      <div className="fixed bottom-8 left-4 right-4 max-w-md mx-auto">
        <button
          onClick={handleFinishRide}
          className="w-full py-4 bg-primary text-primary-foreground font-bold text-xl
                   rounded-2xl shadow-lg transform transition-all duration-200
                   hover:scale-[1.02] active:scale-[0.98]"
        >
          FINISH RIDE
        </button>
      </div>
    </div>
  );
};

export default OngoingRidePage;
