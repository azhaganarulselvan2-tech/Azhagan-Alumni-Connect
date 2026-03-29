// SettingsHeader - Page header
import { motion } from "framer-motion";
import { Download, Upload } from "lucide-react";

const SettingsHeader = ({ onExport, onImport }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-8"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold text-base-content">Settings</h1>
          <p className="text-base-content/60 mt-1">Manage your preferences and account settings</p>
        </div>
        <div className="flex gap-2">
          <button onClick={onExport} className="btn btn-outline btn-sm gap-2">
            <Download className="w-4 h-4" />
            Export
          </button>
          <label className="btn btn-outline btn-sm gap-2 cursor-pointer">
            <Upload className="w-4 h-4" />
            Import
            <input type="file" accept=".json" onChange={onImport} className="hidden" />
          </label>
        </div>
      </div>
    </motion.div>
  );
};

export default SettingsHeader;
