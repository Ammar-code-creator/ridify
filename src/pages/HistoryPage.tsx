import { Search, Filter, Trash2 } from "lucide-react";
import AppLayout from "@/components/layout/AppLayout";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

const HistoryPage = () => {
  const { profile, clearRideHistory } = useAuth();
  const { toast } = useToast();
  const rides = profile?.rides || [];

  const handleClearHistory = async () => {
    try {
      await clearRideHistory();
      toast({
        title: "History Cleared",
        description: "Your ride history has been cleared.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to clear history. Please try again.",
        variant: "destructive",
      });
    }
  };

  // Group rides by date
  const groupedRides = rides.reduce((acc: Record<string, any[]>, ride: any) => {
    const dateObj = ride.endTime?.seconds 
      ? new Date(ride.endTime.seconds * 1000) 
      : new Date(ride.endTime);
    
    const dateStr = dateObj.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
    
    if (!acc[dateStr]) {
      acc[dateStr] = [];
    }
    
    acc[dateStr].push({
      id: ride.id,
      from: ride.startStation || "Starting Point",
      to: ride.endStation || "Destination",
      duration: `${ride.duration} Minutes`,
      distance: `${ride.distance?.toFixed(1) || 0} km`,
      fare: `${ride.fare} PKR`,
      date: dateStr,
    });
    
    return acc;
  }, {});

  return (
    <AppLayout>
      <div className="px-4 pb-20">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Ride History</h1>
        </div>

        {/* Search Bar */}
        <div className="flex items-center gap-3 bg-muted rounded-full px-4 py-3 mb-6">
          <Search className="w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search for date/location"
            className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
          />
          <button className="p-1 hover:bg-background rounded-full transition-colors">
            <Filter className="w-5 h-5 text-foreground" />
          </button>
        </div>

        {/* History List */}
        <div className="space-y-6">
          {Object.keys(groupedRides).length > 0 ? (
            Object.entries(groupedRides).reverse().map(([date, dateRides]) => (
              <div key={date}>
                <h2 className="text-lg font-semibold mb-3">{date}</h2>
                <div className="space-y-3">
                  {dateRides.map((ride: any) => (
                    <div
                      key={ride.id}
                      className="bg-muted rounded-2xl p-4 transition-all duration-200 hover:shadow-md"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-medium text-foreground">
                            {ride.from} - {ride.to}
                          </p>
                          <p className="text-sm text-muted-foreground mt-1">
                            Duration: {ride.duration} • {ride.distance}
                          </p>
                        </div>
                        <p className="font-semibold text-primary">{ride.fare}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No rides yet</p>
              <p className="text-sm text-muted-foreground mt-2">
                Your completed rides will appear here
              </p>
            </div>
          )}
        </div>

        {/* End of Results */}
        {Object.keys(groupedRides).length > 0 && (
          <p className="text-center text-muted-foreground my-8">-- End of results --</p>
        )}

        {/* Clear History Button - Fixed at bottom */}
        {rides.length > 0 && (
          <button
            onClick={handleClearHistory}
            className="fixed bottom-24 left-4 right-4 py-3 bg-destructive text-destructive-foreground font-medium rounded-xl flex items-center justify-center gap-2 shadow-lg z-10"
          >
            <Trash2 className="w-5 h-5" />
            Clear All History
          </button>
        )}
      </div>
    </AppLayout>
  );
};

export default HistoryPage;
