import { Search, Filter } from "lucide-react";
import AppLayout from "@/components/layout/AppLayout";

interface RideHistoryItem {
  id: string;
  from: string;
  to: string;
  duration: string;
  date: string;
}

const mockHistory: Record<string, RideHistoryItem[]> = {
  "17 June 2025": [
    { id: "1", from: "Thokar Niaz Baig", to: "Shalimar", duration: "45 Minutes", date: "17 June 2025" },
    { id: "2", from: "Shalimar", to: "Thokar Niaz Baig", duration: "45 Minutes", date: "17 June 2025" },
  ],
  "18 June 2025": [
    { id: "3", from: "Sabzazar", to: "Thokar Niaz Baig", duration: "20 Minutes", date: "18 June 2025" },
    { id: "4", from: "Thokar Niaz Baig", to: "Ali town", duration: "5 Minutes", date: "18 June 2025" },
  ],
};

const HistoryPage = () => {
  return (
    <AppLayout>
      <div className="px-4">
        {/* Header */}
        <h1 className="text-2xl font-bold text-center mb-6">Ride History</h1>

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
          {Object.entries(mockHistory).map(([date, rides]) => (
            <div key={date}>
              <h2 className="text-lg font-semibold mb-3">{date}</h2>
              <div className="space-y-3">
                {rides.map((ride) => (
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
                          Duration: {ride.duration}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* End of Results */}
        <p className="text-center text-muted-foreground my-8">-- End of results --</p>
      </div>
    </AppLayout>
  );
};

export default HistoryPage;
