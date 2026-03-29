// SoundsTab - Sound settings
import {
  Volume2,
  VolumeX,
  Play,
  Bell,
  AlertCircle,
  AlertTriangle,
  CheckCircle,
  Info,
  MessageSquare,
} from "lucide-react";

const SoundsTab = ({ settings, onSettingChange, onTestSound }) => {
  return (
    <div className="space-y-6">
      {/* Master Sound Control */}
      <div className="card bg-base-100 shadow-lg">
        <div className="card-body">
          <div className="flex items-center gap-2 mb-4">
            {settings.soundEffects ? (
              <Volume2 className="w-5 h-5 text-primary" />
            ) : (
              <VolumeX className="w-5 h-5 text-base-content/40" />
            )}
            <h2 className="card-title">Sound Effects</h2>
          </div>

          {/* Master Toggle */}
          <div className="flex items-center justify-between p-4 bg-base-200 rounded-xl mb-4">
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-lg ${settings.soundEffects ? 'bg-primary/20' : 'bg-base-300'}`}>
                {settings.soundEffects ? (
                  <Volume2 className="w-6 h-6 text-primary" />
                ) : (
                  <VolumeX className="w-6 h-6 text-base-content/40" />
                )}
              </div>
              <div>
                <p className="font-semibold">Master Sound</p>
                <p className="text-sm text-base-content/60">
                  {settings.soundEffects ? "Sound effects are enabled" : "All sounds are muted"}
                </p>
              </div>
            </div>
            <input
              type="checkbox"
              className="toggle toggle-primary toggle-lg"
              checked={settings.soundEffects}
              onChange={(e) => onSettingChange("soundEffects", e.target.checked)}
            />
          </div>

          {/* Volume Slider */}
          <div className={`transition-opacity ${settings.soundEffects ? 'opacity-100' : 'opacity-40 pointer-events-none'}`}>
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium">Volume Level</span>
              <span className="badge badge-primary">{Math.round(settings.notificationVolume * 100)}%</span>
            </div>
            <div className="flex items-center gap-4">
              <VolumeX className="w-5 h-5 text-base-content/40" />
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={settings.notificationVolume}
                onChange={(e) => onSettingChange("notificationVolume", parseFloat(e.target.value))}
                className="range range-primary flex-1"
              />
              <Volume2 className="w-5 h-5 text-primary" />
            </div>
          </div>
        </div>
      </div>

      {/* Sound Preview */}
      <div className="card bg-base-100 shadow-lg">
        <div className="card-body">
          <div className="flex items-center gap-2 mb-2">
            <Play className="w-5 h-5 text-accent" />
            <h2 className="card-title">Preview Sounds</h2>
          </div>
          <p className="text-sm text-base-content/60 mb-4">
            Listen to different notification sounds
          </p>

          <div className={`grid grid-cols-1 sm:grid-cols-2 gap-3 ${!settings.soundEffects && 'opacity-40 pointer-events-none'}`}>
            <SoundButton
              onClick={() => onTestSound("success")}
              icon={CheckCircle}
              label="Success Sound"
              description="Pleasant chime"
              color="success"
            />
            <SoundButton
              onClick={() => onTestSound("error")}
              icon={AlertCircle}
              label="Error Sound"
              description="Warning tone"
              color="error"
            />
            <SoundButton
              onClick={() => onTestSound("info")}
              icon={Info}
              label="Info Sound"
              description="Soft ping"
              color="info"
            />
            <SoundButton
              onClick={() => onTestSound("message")}
              icon={MessageSquare}
              label="Message Sound"
              description="Chat bubble"
              color="primary"
            />
            <SoundButton
              onClick={() => onTestSound("warning")}
              icon={AlertTriangle}
              label="Warning Sound"
              description="Alert tone"
              color="warning"
            />
            <SoundButton
              onClick={() => onTestSound("default")}
              icon={Bell}
              label="Default Click"
              description="Soft click"
              color="base"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

function SoundButton({ onClick, icon: Icon, label, description, color }) {
  const bgClass = color === "base" ? "bg-base-200 hover:bg-base-300" : `bg-${color}/10 hover:bg-${color}/20`;
  const iconBgClass = color === "base" ? "bg-base-300" : `bg-${color}/20`;
  const iconClass = color === "base" ? "text-base-content/60" : `text-${color}`;

  return (
    <button
      onClick={onClick}
      className={`btn btn-ghost ${bgClass} justify-start gap-3`}
    >
      <div className={`w-10 h-10 rounded-full ${iconBgClass} flex items-center justify-center`}>
        <Icon className={`w-5 h-5 ${iconClass}`} />
      </div>
      <div className="text-left">
        <p className="font-medium">{label}</p>
        <p className="text-xs text-base-content/60">{description}</p>
      </div>
      <Play className="w-4 h-4 ml-auto" />
    </button>
  );
}

export default SoundsTab;
