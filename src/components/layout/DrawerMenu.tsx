import { Home, MapPin, Clock, MessageCircle, User, Settings, LogOut, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

interface DrawerMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const menuItems = [
  { icon: Home, label: "Home", path: "/home" },
  { icon: MapPin, label: "Map", path: "/map" },
  { icon: Clock, label: "Ride History", path: "/history" },
  { icon: MessageCircle, label: "Chat & Support", path: "/help" },
  { icon: User, label: "Profile", path: "/profile" },
  { icon: Settings, label: "Settings", path: "/settings" },
];

const DrawerMenu = ({ isOpen, onClose }: DrawerMenuProps) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear any stored auth state
    localStorage.removeItem("ridify_user");
    navigate("/");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="drawer-overlay animate-fade-in"
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className="drawer-content animate-slide-in-left">
        <div className="flex flex-col h-full">
          {/* Close Button */}
          <div className="p-4">
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-muted transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Menu Items */}
          <nav className="flex-1 px-4 py-2">
            {menuItems.map((item, index) => {
              const Icon = item.icon;
              const isFirst = index === 0;
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  className={`
                    flex items-center gap-4 px-4 py-3 rounded-full mb-2
                    transition-all duration-200
                    ${isFirst 
                      ? "bg-primary text-primary-foreground" 
                      : "text-foreground hover:bg-muted"
                    }
                  `}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Logout Button */}
          <div className="p-4">
            <button
              onClick={handleLogout}
              className="flex items-center gap-4 px-4 py-3 rounded-full
                       bg-primary text-primary-foreground w-fit
                       transition-all duration-200 hover:opacity-90"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default DrawerMenu;
