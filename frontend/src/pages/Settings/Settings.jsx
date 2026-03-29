// Settings.jsx - Settings page
import React, { useState, useEffect } from "react";
import { useTheme } from "../../context/ThemeContext";
import { motion } from "framer-motion";
import { auth } from "../../firebase";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import {
  showSuccess,
  showError,
  showInfo,
  showWarning,
  showMessage,
  testSound,
  requestPushPermission,
  isPushSupported,
  getPushPermission,
} from "../../utils/notifications";
import { SettingsSidebar, SettingsHeader } from "./components";
import {
  AppearanceTab,
  NotificationsTab,
  SoundsTab,
  PrivacyTab,
  PreferencesTab,
} from "./tabs";

export default function SettingPage() {
  const { currentTheme, changeTheme, themes, isDarkTheme } = useTheme();
  const [activeTab, setActiveTab] = useState("appearance");
  const navigate = useNavigate();
  const [pushPermission, setPushPermission] = useState(getPushPermission());

  // Settings states
  const [settings, setSettings] = useState({
    notifications: true,
    emailNotifications: true,
    pushNotifications: false,
    showOnlineStatus: true,
    twoFactorAuth: false,
    soundEffects: true,
    notificationVolume: 0.5,
    compactView: false,
    autoSave: true,
    successSound: true,
    errorSound: true,
    messageSound: true,
    warningSound: true,
  });

  // Initialize from localStorage
  useEffect(() => {
    const savedSettings = localStorage.getItem("appSettings");
    if (savedSettings) {
      setSettings((prev) => ({ ...prev, ...JSON.parse(savedSettings) }));
    }
    setPushPermission(getPushPermission());
  }, []);

  // Save settings to localStorage
  useEffect(() => {
    localStorage.setItem("appSettings", JSON.stringify(settings));
  }, [settings]);

  const handleSettingChange = (key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
    if (settings.soundEffects) {
      showSuccess("Setting updated");
    }
  };

  const handlePushToggle = async () => {
    if (!settings.pushNotifications) {
      if (pushPermission === "granted") {
        handleSettingChange("pushNotifications", true);
      } else {
        const granted = await requestPushPermission();
        if (granted) {
          handleSettingChange("pushNotifications", true);
          setPushPermission("granted");
        }
      }
    } else {
      handleSettingChange("pushNotifications", false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      showSuccess("Signed out successfully");
      navigate("/");
    } catch (error) {
      console.error("Logout error:", error);
      showError("Failed to sign out");
    }
  };

  const handleThemeChange = (themeName) => {
    changeTheme(themeName);
    showSuccess(`Theme changed to ${themeName}`);
  };

  const exportSettings = () => {
    const exportData = {
      theme: currentTheme,
      settings,
      exportedAt: new Date().toISOString(),
    };
    const dataStr = JSON.stringify(exportData, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "alumni-connect-settings.json";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showSuccess("Settings exported successfully");
  };

  const importSettings = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const importedData = JSON.parse(e.target.result);
        if (importedData.theme) changeTheme(importedData.theme);
        if (importedData.settings) setSettings((prev) => ({ ...prev, ...importedData.settings }));
        showSuccess("Settings imported successfully");
      } catch (error) {
        showError("Failed to import settings");
      }
    };
    reader.readAsText(file);
  };

  const resetSettings = () => {
    const defaultSettings = {
      notifications: true,
      emailNotifications: true,
      pushNotifications: false,
      showOnlineStatus: true,
      twoFactorAuth: false,
      soundEffects: true,
      notificationVolume: 0.5,
      compactView: false,
      autoSave: true,
      successSound: true,
      errorSound: true,
      messageSound: true,
      warningSound: true,
    };
    setSettings(defaultSettings);
    changeTheme("lofi");
    showInfo("Settings reset to defaults");
  };

  // Test notification functions
  const testNotification = (type) => {
    switch (type) {
      case "success":
        showSuccess("This is a success notification!");
        break;
      case "error":
        showError("This is an error notification!");
        break;
      case "info":
        showInfo("This is an info notification!");
        break;
      case "warning":
        showWarning("This is a warning notification!");
        break;
      case "message":
        showMessage("New message from John Doe");
        break;
      default:
        testSound(type);
    }
  };

  // Group themes by category
  const lightThemes = themes.filter((t) => t.category === "light");
  const darkThemes = themes.filter((t) => t.category === "dark");

  return (
    <div className="min-h-screen bg-base-200">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <SettingsHeader onExport={exportSettings} onImport={importSettings} />

        {/* Main Content */}
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar Navigation */}
          <SettingsSidebar
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            onLogout={handleLogout}
          />

          {/* Content Area */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-1"
          >
            {activeTab === "appearance" && (
              <AppearanceTab
                currentTheme={currentTheme}
                isDarkTheme={isDarkTheme}
                lightThemes={lightThemes}
                darkThemes={darkThemes}
                onThemeChange={handleThemeChange}
              />
            )}

            {activeTab === "notifications" && (
              <NotificationsTab
                settings={settings}
                pushPermission={pushPermission}
                isPushSupported={isPushSupported()}
                onSettingChange={handleSettingChange}
                onPushToggle={handlePushToggle}
                onTestNotification={testNotification}
              />
            )}

            {activeTab === "sounds" && (
              <SoundsTab
                settings={settings}
                onSettingChange={handleSettingChange}
                onTestSound={testSound}
              />
            )}

            {activeTab === "privacy" && (
              <PrivacyTab
                settings={settings}
                onSettingChange={handleSettingChange}
                onReset={resetSettings}
              />
            )}

            {activeTab === "preferences" && (
              <PreferencesTab
                settings={settings}
                onSettingChange={handleSettingChange}
              />
            )}
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-12 text-center"
        >
          <p className="text-base-content/40 text-sm">
            Settings are saved automatically • Version 2.0.0
          </p>
        </motion.div>
      </div>
    </div>
  );
}
