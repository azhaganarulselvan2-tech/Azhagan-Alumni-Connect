// AppearanceTab - Theme selection
import { Sun, Moon, Check } from "lucide-react";

const AppearanceTab = ({ currentTheme, isDarkTheme, lightThemes, darkThemes, onThemeChange }) => {
  return (
    <div className="space-y-6">
      {/* Current Theme Card */}
      <div className="card bg-base-100 shadow-lg">
        <div className="card-body">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="card-title">Current Theme</h2>
              <p className="text-base-content/60">
                You're using the <span className="badge badge-primary">{currentTheme}</span> theme
              </p>
            </div>
            <div className="flex items-center gap-2">
              {isDarkTheme() ? (
                <Moon className="w-6 h-6 text-primary" />
              ) : (
                <Sun className="w-6 h-6 text-warning" />
              )}
            </div>
          </div>

          {/* Theme Preview */}
          <div className="grid grid-cols-5 gap-2 p-4 bg-base-200 rounded-lg">
            <div className="h-8 rounded bg-primary"></div>
            <div className="h-8 rounded bg-secondary"></div>
            <div className="h-8 rounded bg-accent"></div>
            <div className="h-8 rounded bg-neutral"></div>
            <div className="h-8 rounded bg-base-content"></div>
          </div>
        </div>
      </div>

      {/* Light Themes */}
      <div className="card bg-base-100 shadow-lg">
        <div className="card-body">
          <div className="flex items-center gap-2 mb-4">
            <Sun className="w-5 h-5 text-warning" />
            <h2 className="card-title">Light Themes</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {lightThemes.map((theme) => (
              <ThemeButton
                key={theme.name}
                theme={theme}
                isSelected={currentTheme === theme.name}
                onClick={() => onThemeChange(theme.name)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Dark Themes */}
      <div className="card bg-base-100 shadow-lg">
        <div className="card-body">
          <div className="flex items-center gap-2 mb-4">
            <Moon className="w-5 h-5 text-primary" />
            <h2 className="card-title">Dark Themes</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
            {darkThemes.map((theme) => (
              <ThemeButton
                key={theme.name}
                theme={theme}
                isSelected={currentTheme === theme.name}
                onClick={() => onThemeChange(theme.name)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

function ThemeButton({ theme, isSelected, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`group relative overflow-hidden rounded-xl border-2 transition-all hover:scale-105 ${
        isSelected
          ? "border-primary ring-2 ring-primary/30"
          : "border-base-300 hover:border-primary/50"
      }`}
      data-theme={theme.name}
    >
      <div className="bg-base-100 p-3">
        <div className="flex gap-1 mb-2">
          <div className="h-4 w-4 rounded-full bg-primary"></div>
          <div className="h-4 w-4 rounded-full bg-secondary"></div>
          <div className="h-4 w-4 rounded-full bg-accent"></div>
        </div>
        <div className="space-y-1">
          <div className="h-2 w-full rounded bg-base-content/20"></div>
          <div className="h-2 w-3/4 rounded bg-base-content/20"></div>
        </div>
      </div>
      <div className="bg-base-200 px-3 py-2 text-center">
        <span className="text-xs font-medium text-base-content">{theme.label}</span>
      </div>
      {isSelected && (
        <div className="absolute top-1 right-1 bg-primary text-primary-content rounded-full p-1">
          <Check className="w-3 h-3" />
        </div>
      )}
    </button>
  );
}

export default AppearanceTab;
