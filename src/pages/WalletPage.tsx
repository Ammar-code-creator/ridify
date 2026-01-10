import { useState } from "react";
import { User, Plus } from "lucide-react";
import AppLayout from "@/components/layout/AppLayout";
import { useAuth } from "@/contexts/AuthContext";
import { addFunds } from "@/lib/firebase";
import { useToast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const fundOptions = [100, 250, 500, 1000, 2000, 5000];

const WalletPage = () => {
  const { profile, user, refreshProfile } = useAuth();
  const { toast } = useToast();
  const [isAddingFunds, setIsAddingFunds] = useState(false);
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const currentBalance = profile?.walletBalance || 0;
  const rides = profile?.rides || [];
  
  // Create transactions from rides
  const transactions: Array<{
    id: string;
    type: "credit" | "debit";
    description: string;
    amount: number;
    date: string;
  }> = rides.map((ride: any, index: number) => ({
    id: ride.id || `ride_${index}`,
    type: "debit" as const,
    description: "Ride Fare",
    amount: ride.fare,
    date: new Date(ride.endTime?.seconds * 1000 || ride.endTime).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }),
  })).reverse();

  const lastTransaction = transactions[0];

  const handleAddFunds = async () => {
    if (!user || !selectedAmount) return;
    
    setIsAddingFunds(true);
    try {
      await addFunds(user.uid, selectedAmount);
      await refreshProfile();
      toast({
        title: "Funds added!",
        description: `${selectedAmount} PKR has been added to your wallet.`,
      });
      setIsDialogOpen(false);
      setSelectedAmount(null);
    } catch (error) {
      console.error("Failed to add funds:", error);
      toast({
        title: "Failed to add funds",
        description: "Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsAddingFunds(false);
    }
  };

  return (
    <AppLayout>
      <div className="px-4">
        {/* Header */}
        <h1 className="text-2xl font-bold text-center mb-6">Transaction History/Wallet</h1>

        {/* Balance Card */}
        <div className="balance-card mb-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-muted-foreground">Current Balance:</p>
              <p className="text-3xl font-bold text-foreground">{currentBalance.toFixed(2)} PKR</p>
            </div>
            {lastTransaction && (
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Last Transaction</p>
                <p className={`text-xl font-bold ${lastTransaction.type === "credit" ? "text-success" : "text-destructive"}`}>
                  {lastTransaction.type === "credit" ? "+" : "-"} {lastTransaction.amount.toFixed(2)} PKR
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Add Funds Button */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <button className="w-full mb-6 py-3 bg-primary text-primary-foreground font-semibold rounded-xl flex items-center justify-center gap-2 hover:opacity-90 transition-opacity">
              <Plus className="w-5 h-5" />
              Add Funds
            </button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Add Funds to Wallet</DialogTitle>
            </DialogHeader>
            <div className="grid grid-cols-3 gap-3 py-4">
              {fundOptions.map((amount) => (
                <button
                  key={amount}
                  onClick={() => setSelectedAmount(amount)}
                  className={`py-3 px-4 rounded-xl font-semibold transition-all ${
                    selectedAmount === amount
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-foreground hover:bg-muted/80"
                  }`}
                >
                  {amount} PKR
                </button>
              ))}
            </div>
            <button
              onClick={handleAddFunds}
              disabled={!selectedAmount || isAddingFunds}
              className="w-full py-3 bg-primary text-primary-foreground font-semibold rounded-xl disabled:opacity-50"
            >
              {isAddingFunds ? "Adding..." : `Add ${selectedAmount || 0} PKR`}
            </button>
          </DialogContent>
        </Dialog>

        {/* Transactions List */}
        <div className="space-y-3">
          {transactions.length > 0 ? (
            <>
              <p className="text-sm text-muted-foreground">Recent Transactions</p>
              {transactions.map((transaction: any) => (
                <div
                  key={transaction.id}
                  className="flex items-center gap-4 py-3"
                >
                  <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                    <User className="w-5 h-5 text-muted-foreground" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-foreground">{transaction.description}</p>
                    <p className="text-xs text-muted-foreground">{transaction.date}</p>
                  </div>
                  <p className={`font-semibold ${
                    transaction.type === "credit" ? "text-success" : "text-destructive"
                  }`}>
                    {transaction.type === "credit" ? "+" : "-"} {transaction.amount.toFixed(2)} PKR
                  </p>
                </div>
              ))}
            </>
          ) : (
            <p className="text-center text-muted-foreground py-8">No transactions yet</p>
          )}
        </div>
      </div>
    </AppLayout>
  );
};

export default WalletPage;
