// PrivacyTab - Privacy and security settings
import { Eye, Shield, Trash2 } from "lucide-react";

const PrivacyTab = ({ settings, onSettingChange, onReset }) => {
  return (
    <div className="space-y-6">
      <div className="card bg-base-100 shadow-lg">
        <div className="card-body">
          <h2 className="card-title mb-4">Privacy Settings</h2>
          <div className="space-y-1">
            <div className="flex items-center justify-between p-4 hover:bg-base-200 rounded-lg transition-colors">
              <div className="flex items-center gap-4">
                <div className="bg-success/10 p-3 rounded-lg">
                  <Eye className="w-5 h-5 text-success" />
                </div>
                <div>
                  <p className="font-medium">Show Online Status</p>
                  <p className="text-sm text-base-content/60">Let others see when you're online</p>
                </div>
              </div>
              <input
                type="checkbox"
                className="toggle toggle-success"
                checked={settings.showOnlineStatus}
                onChange={(e) => onSettingChange("showOnlineStatus", e.target.checked)}
              />
            </div>

            <div className="divider my-0"></div>

            <div className="flex items-center justify-between p-4 hover:bg-base-200 rounded-lg transition-colors">
              <div className="flex items-center gap-4">
                <div className="bg-warning/10 p-3 rounded-lg">
                  <Shield className="w-5 h-5 text-warning" />
                </div>
                <div>
                  <p className="font-medium">Two-Factor Authentication</p>
                  <p className="text-sm text-base-content/60">Add an extra layer of security</p>
                </div>
              </div>
              <input
                type="checkbox"
                className="toggle toggle-warning"
                checked={settings.twoFactorAuth}
                onChange={(e) => onSettingChange("twoFactorAuth", e.target.checked)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="card bg-error/5 border border-error/20 shadow-lg">
        <div className="card-body">
          <div className="flex items-center gap-2 mb-4">
            <Trash2 className="w-5 h-5 text-error" />
            <h2 className="card-title text-error">Danger Zone</h2>
          </div>
          <p className="text-base-content/60 mb-4">
            These actions are permanent and cannot be undone.
          </p>
          <div className="flex flex-wrap gap-3">
            <button onClick={onReset} className="btn btn-outline btn-error btn-sm">
              Reset All Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyTab;
