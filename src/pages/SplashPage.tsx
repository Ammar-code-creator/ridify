import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import BikeIcon from "@/components/ui/BikeIcon";

const SplashPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate("/login");
    }, 2500);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="app-container min-h-screen bg-primary flex flex-col items-center justify-center">
      <div className="animate-fade-in-up flex flex-col items-center">
        {/* Bike Icon */}
        <div className="mb-4 animate-bounce-soft">
          <BikeIcon className="text-foreground" size={100} />
        </div>

        {/* Logo Text */}
        <h1 className="text-4xl font-extrabold text-foreground tracking-wide">
          RIDIFY
        </h1>
      </div>

      {/* Tagline */}
      <div className="absolute bottom-24 text-center animate-fade-in" style={{ animationDelay: "0.5s" }}>
        <p className="text-2xl font-bold text-foreground">Share The Road</p>
        <p className="text-2xl font-bold text-foreground">Save The Planet</p>
      </div>
    </div>
  );
};

export default SplashPage;
