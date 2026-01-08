import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import PageHeader from "@/components/layout/PageHeader";

const settingsItems = [
  { label: "Change Password", path: "/change-password" },
  { label: "Change Language", path: "/language" },
  { label: "Contact Us", path: "/help" },
];

const SettingsPage = () => {
  return (
    <div className="app-container min-h-screen">
      <PageHeader title="Settings" />

      <div className="px-4 space-y-4">
        {settingsItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className="settings-item"
          >
            <span className="font-medium">{item.label}</span>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default SettingsPage;
