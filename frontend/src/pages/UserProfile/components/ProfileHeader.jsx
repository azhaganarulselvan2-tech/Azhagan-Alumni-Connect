// ProfileHeader - Header with edit/save buttons
import { motion } from "framer-motion";
import { Edit2, Check, X, Loader2 } from "lucide-react";

const ProfileHeader = ({ editing, saving, onEdit, onSave, onCancel }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8"
    >
      <div>
        <h1 className="text-3xl font-bold text-base-content">Profile Settings</h1>
        <p className="text-base-content/60 mt-1">Manage your personal information and account settings</p>
      </div>
      
      {!editing ? (
        <button
          onClick={onEdit}
          className="btn btn-neutral gap-2"
        >
          <Edit2 className="w-4 h-4" />
          Edit Profile
        </button>
      ) : (
        <div className="flex gap-2">
          <button
            onClick={onCancel}
            className="btn btn-ghost gap-2"
          >
            <X className="w-4 h-4" />
            Cancel
          </button>
          <button
            onClick={onSave}
            disabled={saving}
            className="btn btn-neutral gap-2"
          >
            {saving ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Check className="w-4 h-4" />
            )}
            Save Changes
          </button>
        </div>
      )}
    </motion.div>
  );
};

export default ProfileHeader;
