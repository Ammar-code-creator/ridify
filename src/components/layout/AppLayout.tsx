import { useState } from "react";
import { Menu } from "lucide-react";
import BottomNav from "./BottomNav";
import DrawerMenu from "./DrawerMenu";
import mainLogo from "@/assets/icons/main-logo.png";

interface AppLayoutProps {
  children: React.ReactNode;
  showNav?: boolean;
  showHeader?: boolean;
}

const AppLayout = ({ children, showNav = true, showHeader = true }: AppLayoutProps) => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  return (
    <div className="app-container">
      {showHeader && (
        <header className="flex items-center justify-between px-4 py-3 bg-background">
          <button
            onClick={() => setIsDrawerOpen(true)}
            className="p-2 rounded-lg border border-primary/30 hover:bg-muted transition-colors"
          >
            <Menu className="w-5 h-5 text-primary" />
          </button>
          
          <div className="flex items-center gap-2">
            <img src={mainLogo} alt="Ridify" className="w-8 h-8 object-contain" />
          </div>
        </header>
      )}

      <main className={showNav ? "safe-bottom" : ""}>
        {children}
      </main>

      {showNav && <BottomNav />}
      
      <DrawerMenu 
        isOpen={isDrawerOpen} 
        onClose={() => setIsDrawerOpen(false)} 
      />
    </div>
  );
};

export default AppLayout;
