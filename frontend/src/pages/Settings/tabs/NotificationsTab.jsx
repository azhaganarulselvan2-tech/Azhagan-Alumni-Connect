// NotificationsTab - Notification settings
import {
  BellRing,
  BellOff,
  Bell,
  Mail,
  Zap,
  AlertCircle,
  AlertTriangle,
  CheckCircle,
  Info,
  MessageSquare,
} from "lucide-react";

const NotificationsTab = ({
  settings,
  pushPermission,
  isPushSupported,
  onSettingChange,
  onPushToggle,
  onTestNotification,
}) => {
  return (
    <div className="space-y-6">
      {/* Push Notifications Card */}
      <div className="card bg-base-100 shadow-lg">
        <div className="card-body">
          <div className="flex items-center gap-2 mb-2">
            <BellRing className="w-5 h-5 text-primary" />
            <h2 className="card-title">Push Notifications</h2>
          </div>
          <p className="text-sm text-base-content/60 mb-4">
            Receive real-time notifications even when the app is in background
          </p>

          {/* Permission Status */}
          <div className="bg-base-200 rounded-xl p-4 mb-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {pushPermission === "granted" ? (
                  <div className="w-10 h-10 rounded-full bg-success/20 flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-success" />
                  </div>
                ) : pushPermission === "denied" ? (
                  <div className="w-10 h-10 rounded-full bg-error/20 flex items-center justify-center">
                    <BellOff className="w-5 h-5 text-error" />
                  </div>
                ) : (
                  <div className="w-10 h-10 rounded-full bg-warning/20 flex items-center justify-center">
                    <AlertCircle className="w-5 h-5 text-warning" />
                  </div>
                )}
                <div>
                  <p className="font-medium">
                    {pushPermission === "granted"
                      ? "Notifications Enabled"
                      : pushPermission === "denied"
                      ? "Notifications Blocked"
                      : "Permission Required"}
                  </p>
                  <p className="text-sm text-base-content/60">
                    {pushPermission === "granted"
                      ? "You'll receive browser notifications"
                      : pushPermission === "denied"
                      ? "Please enable in browser settings"
                      : "Click to enable push notifications"}
                  </p>
                </div>
              </div>
              <input
                type="checkbox"
                className="toggle toggle-primary toggle-lg"
                checked={settings.pushNotifications && pushPermission === "granted"}
                onChange={onPushToggle}
                disabled={pushPermission === "denied"}
              />
            </div>
          </div>

          {pushPermission === "denied" && (
            <div className="alert alert-warning">
              <AlertTriangle className="w-5 h-5" />
              <span>
                Push notifications are blocked. Please enable them in your browser settings to receive alerts.
              </span>
            </div>
          )}

          {!isPushSupported && (
            <div className="alert alert-error">
              <AlertCircle className="w-5 h-5" />
              <span>Push notifications are not supported in this browser.</span>
            </div>
          )}
        </div>
      </div>

      {/* Notification Channels */}
      <div className="card bg-base-100 shadow-lg">
        <div className="card-body">
          <h2 className="card-title mb-4">Notification Channels</h2>
          <div className="space-y-1">
            {/* In-App Notifications */}
            <div className="flex items-center justify-between p-4 hover:bg-base-200 rounded-lg transition-colors">
              <div className="flex items-center gap-4">
                <div className="bg-primary/10 p-3 rounded-lg">
                  <Bell className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">In-App Notifications</p>
                  <p className="text-sm text-base-content/60">Toast notifications within the app</p>
                </div>
              </div>
              <input
                type="checkbox"
                className="toggle toggle-primary"
                checked={settings.notifications}
                onChange={(e) => onSettingChange("notifications", e.target.checked)}
              />
            </div>

            <div className="divider my-0"></div>

            {/* Email Notifications */}
            <div className="flex items-center justify-between p-4 hover:bg-base-200 rounded-lg transition-colors">
              <div className="flex items-center gap-4">
                <div className="bg-secondary/10 p-3 rounded-lg">
                  <Mail className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <p className="font-medium">Email Notifications</p>
                  <p className="text-sm text-base-content/60">Receive updates via email</p>
                </div>
              </div>
              <input
                type="checkbox"
                className="toggle toggle-secondary"
                checked={settings.emailNotifications}
                onChange={(e) => onSettingChange("emailNotifications", e.target.checked)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Test Notifications */}
      <div className="card bg-base-100 shadow-lg">
        <div className="card-body">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-5 h-5 text-accent" />
            <h2 className="card-title">Test Notifications</h2>
          </div>
          <p className="text-sm text-base-content/60 mb-4">
            Click to preview different notification styles
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            <button onClick={() => onTestNotification("success")} className="btn btn-success btn-outline gap-2">
              <CheckCircle className="w-4 h-4" />
              Success
            </button>
            <button onClick={() => onTestNotification("error")} className="btn btn-error btn-outline gap-2">
              <AlertCircle className="w-4 h-4" />
              Error
            </button>
            <button onClick={() => onTestNotification("info")} className="btn btn-info btn-outline gap-2">
              <Info className="w-4 h-4" />
              Info
            </button>
            <button onClick={() => onTestNotification("warning")} className="btn btn-warning btn-outline gap-2">
              <AlertTriangle className="w-4 h-4" />
              Warning
            </button>
            <button onClick={() => onTestNotification("message")} className="btn btn-primary btn-outline gap-2">
              <MessageSquare className="w-4 h-4" />
              Message
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationsTab;
