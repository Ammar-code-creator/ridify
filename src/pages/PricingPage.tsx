import { CreditCard } from "lucide-react";
import { useNavigate } from "react-router-dom";
import PageHeader from "@/components/layout/PageHeader";
import bikeIcon from "@/assets/icons/bike.png";
import scooterIcon from "@/assets/icons/scooter.png";

interface PricingPlan {
  name: string;
  iconSrc: string;
  pricePerMin: number;
  description: string;
  features: string[];
}

const pricingPlans: PricingPlan[] = [
  {
    name: "Standard Bike",
    iconSrc: bikeIcon,
    pricePerMin: 15,
    description: "Perfect for short trips",
    features: ["Pedal-powered", "Helmet included", "24/7 availability"],
  },
  {
    name: "E-Bike",
    iconSrc: scooterIcon,
    pricePerMin: 25,
    description: "Electric assist for easier rides",
    features: ["Electric motor", "Up to 25km/h", "Battery indicator"],
  },
];

const BASE_FARE = 50; // Base fare for all rides

const PricingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="app-container min-h-screen">
      <PageHeader title="Pricing Plan" />

      <div className="px-4 pb-8">
        <p className="text-muted-foreground text-center mb-2">
          Choose your ride, pay by the minute
        </p>
        <p className="text-sm text-muted-foreground text-center mb-6">
          Base fare: <span className="font-semibold text-primary">{BASE_FARE} PKR</span> + per minute rate
        </p>

        <div className="space-y-4">
          {pricingPlans.map((plan, index) => (
            <div key={index} className="ridify-card">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                  <img src={plan.iconSrc} alt={plan.name} className="w-10 h-10 object-contain" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-lg">{plan.name}</h3>
                  <p className="text-sm text-muted-foreground">{plan.description}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-primary">{plan.pricePerMin}</p>
                  <p className="text-xs text-muted-foreground">PKR/min</p>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-border">
                <ul className="space-y-2">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="text-primary">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Wallet Card */}
        <button 
          onClick={() => navigate("/wallet")}
          className="mt-6 p-4 bg-primary rounded-2xl text-primary-foreground w-full text-left hover:opacity-90 transition-opacity"
        >
          <div className="flex items-center gap-3">
            <CreditCard className="w-8 h-8" />
            <div>
              <p className="font-bold">Top up your wallet</p>
              <p className="text-sm opacity-90">Add funds for seamless rides</p>
            </div>
          </div>
        </button>
      </div>
    </div>
  );
};

export default PricingPage;
