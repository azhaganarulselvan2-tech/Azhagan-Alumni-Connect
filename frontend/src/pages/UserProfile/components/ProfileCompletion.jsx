// ProfileCompletion - Completion progress bar
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

const ProfileCompletion = ({ completedFields, totalFields, percentage }) => {
  return (
    <div className="card bg-base-100 shadow-sm border border-base-300">
      <div className="card-body p-5">
        <h3 className="font-semibold text-base-content mb-3">Profile Completion</h3>
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-base-content/60">
            {completedFields} of {totalFields} fields
          </span>
          <span className="text-sm font-bold text-base-content">{percentage}%</span>
        </div>
        <div className="w-full bg-base-200 rounded-full h-2">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="bg-base-content/70 h-2 rounded-full"
          />
        </div>
        {percentage < 100 && (
          <p className="text-xs text-base-content/50 mt-3">
            Complete your profile to unlock all features
          </p>
        )}
        {percentage === 100 && (
          <div className="flex items-center gap-2 mt-3 text-success text-sm">
            <CheckCircle className="w-4 h-4" />
            Profile complete!
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfileCompletion;
