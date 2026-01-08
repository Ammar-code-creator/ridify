import { Home, Clock, Wallet, MapPin, User } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const navItems = [
  { icon: Home, label: "Home", path: "/home" },
  { icon: Clock, label: "History", path: "/history" },
  { icon: Wallet, label: "Wallet", path: "/wallet" },
  { icon: MapPin, label: "Map", path: "/map" },
  { icon: User, label: "Profile", path: "/profile" },
];

const BottomNav = () => {
  const location = useLocation();

  return (
    <nav className="bottom-nav">
      <div className="flex items-center justify-between">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          
          // Special styling for Wallet (center item)
          if (item.label === "Wallet") {
            return (
              <Link key={item.path} to={item.path} className="relative -mt-8">
                <div className={`
                  w-14 h-14 rounded-xl flex items-center justify-center
                  bg-primary shadow-lg transform transition-all duration-200
                  hover:scale-105 active:scale-95
                `}>
                  <Icon className="w-6 h-6 text-primary-foreground" />
                </div>
              </Link>
            );
          }

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-item ${isActive ? "active" : ""}`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-xs font-medium">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
