// FullPostModal - Modal to view full announcement
import { motion, AnimatePresence } from "framer-motion";
import { X, Pin } from "lucide-react";
import { getCategoryConfig, formatFullDate } from "../utils/announcementHelpers";

const FullPostModal = ({ announcement, onClose }) => {
  if (!announcement) return null;

  const category = getCategoryConfig(announcement.targetRole);
  const Icon = category.icon;

  return (
    <AnimatePresence>
      <div className="modal modal-open">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="modal-box max-w-2xl"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="avatar placeholder">
                <div className={`bg-${category.color}/10 text-${category.color} rounded-full w-12`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
              <div>
                <div className="font-semibold">Admin</div>
                <div className="text-xs text-base-content/60">
                  {formatFullDate(announcement.createdAt)}
                </div>
              </div>
            </div>
            <button 
              className="btn btn-ghost btn-sm btn-circle"
              onClick={onClose}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          
          <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-${category.color}/10 text-${category.color} text-xs font-medium mb-4`}>
            <Icon className="w-3 h-3" />
            {category.label}
          </div>
          
          <h2 className="text-2xl font-bold mb-4">{announcement.subject}</h2>
          <p className="text-base-content/80 whitespace-pre-wrap leading-relaxed">
            {announcement.body}
          </p>
          
          {announcement.priority === "high" && (
            <div className="mt-6 p-4 rounded-xl bg-warning/10 border border-warning/20 flex items-center gap-3">
              <Pin className="w-5 h-5 text-warning" />
              <span className="text-sm font-medium text-warning">This is a pinned announcement</span>
            </div>
          )}
        </motion.div>
        <div 
          className="modal-backdrop bg-neutral/60 backdrop-blur-sm" 
          onClick={onClose}
        />
      </div>
    </AnimatePresence>
  );
};

export default FullPostModal;
