import { User } from "lucide-react";
import AppLayout from "@/components/layout/AppLayout";

interface Transaction {
  id: string;
  type: "credit" | "debit";
  description: string;
  amount: number;
  date: string;
}

const transactions: Transaction[] = [
  { id: "1", type: "credit", description: "Money Refund", amount: 50, date: "17 June 2025" },
  { id: "2", type: "debit", description: "Ride Fare", amount: 300, date: "17 June 2025" },
  { id: "3", type: "debit", description: "Ride Fare", amount: 250, date: "17 June 2025" },
  { id: "4", type: "debit", description: "Ride Fare", amount: 100, date: "17 June 2025" },
  { id: "5", type: "debit", description: "Ride Fare", amount: 50, date: "17 June 2025" },
];

const WalletPage = () => {
  const currentBalance = 1000;
  const lastTransaction = transactions[0];

  return (
    <AppLayout>
      <div className="px-4">
        {/* Header */}
        <h1 className="text-2xl font-bold text-center mb-6">Transaction History/Wallet</h1>

        {/* Balance Card */}
        <div className="balance-card mb-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-muted-foreground">Current Balance:</p>
              <p className="text-3xl font-bold text-foreground">{currentBalance.toFixed(2)} PKR</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-muted-foreground">Last Transaction</p>
              <p className={`text-xl font-bold ${lastTransaction.type === "credit" ? "text-success" : "text-destructive"}`}>
                {lastTransaction.type === "credit" ? "+" : "-"} {lastTransaction.amount.toFixed(2)} PKR
              </p>
            </div>
          </div>
        </div>

        {/* Transactions List */}
        <div className="space-y-3">
          {/* Group by date */}
          <p className="text-sm text-muted-foreground">Date: <span className="font-medium text-foreground">17 June 2025</span></p>
          
          {transactions.map((transaction) => (
            <div
              key={transaction.id}
              className="flex items-center gap-4 py-3"
            >
              <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                <User className="w-5 h-5 text-muted-foreground" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-foreground">{transaction.description}</p>
              </div>
              <p className={`font-semibold ${
                transaction.type === "credit" ? "text-success" : "text-destructive"
              }`}>
                {transaction.type === "credit" ? "+" : "-"} {transaction.amount.toFixed(2)} PKR
              </p>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
};

export default WalletPage;
