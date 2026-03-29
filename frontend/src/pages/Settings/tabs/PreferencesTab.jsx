// PreferencesTab - App preferences
import { Save, EyeOff } from "lucide-react";

const PreferencesTab = ({ settings, onSettingChange }) => {
  return (
    <div className="card bg-base-100 shadow-lg">
      <div className="card-body">
        <h2 className="card-title mb-4">App Preferences</h2>
        <div className="space-y-1">
          <div className="flex items-center justify-between p-4 hover:bg-base-200 rounded-lg transition-colors">
            <div className="flex items-center gap-4">
              <div className="bg-info/10 p-3 rounded-lg">
                <Save className="w-5 h-5 text-info" />
              </div>
              <div>
                <p className="font-medium">Auto Save</p>
                <p className="text-sm text-base-content/60">Automatically save your changes</p>
              </div>
            </div>
            <input
              type="checkbox"
              className="toggle toggle-info"
              checked={settings.autoSave}
              onChange={(e) => onSettingChange("autoSave", e.target.checked)}
            />
          </div>

          <div className="divider my-0"></div>

          <div className="flex items-center justify-between p-4 hover:bg-base-200 rounded-lg transition-colors">
            <div className="flex items-center gap-4">
              <div className="bg-neutral/10 p-3 rounded-lg">
                <EyeOff className="w-5 h-5 text-neutral-content" />
              </div>
              <div>
                <p className="font-medium">Compact View</p>
                <p className="text-sm text-base-content/60">Use a more condensed layout</p>
              </div>
            </div>
            <input
              type="checkbox"
              className="toggle"
              checked={settings.compactView}
              onChange={(e) => onSettingChange("compactView", e.target.checked)}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PreferencesTab;
