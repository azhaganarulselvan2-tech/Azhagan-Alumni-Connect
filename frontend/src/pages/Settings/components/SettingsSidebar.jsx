// SettingsSidebar - Navigation sidebar
import { motion } from "framer-motion";
import { Palette, Bell, Volume2, Shield, Settings, LogOut } from "lucide-react";

const SettingsSidebar = ({ activeTab, setActiveTab, onLogout }) => {
  const tabs = [
    { id: "appearance", label: "Appearance", icon: Palette },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "sounds", label: "Sounds", icon: Volume2 },
    { id: "privacy", label: "Privacy & Security", icon: Shield },
    { id: "preferences", label: "Preferences", icon: Settings },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="lg:w-64 shrink-0"
    >
      <ul className="menu bg-base-100 rounded-box shadow-lg p-2">
        <li className="menu-title">
          <span>Settings</span>
        </li>
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <li key={tab.id}>
              <button
                onClick={() => setActiveTab(tab.id)}
                className={activeTab === tab.id ? "active" : ""}
              >
                <Icon className="w-5 h-5" />
                {tab.label}
              </button>
            </li>
          );
        })}
        <li className="menu-title mt-4">
          <span>Account</span>
        </li>
        <li>
          <button onClick={onLogout} className="text-error hover:bg-error/10">
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </li>
      </ul>
    </motion.div>
  );
};

export default SettingsSidebar;
