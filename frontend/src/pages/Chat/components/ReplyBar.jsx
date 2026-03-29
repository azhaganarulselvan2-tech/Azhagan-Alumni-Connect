// ReplyBar - Reply indicator bar
import { motion, AnimatePresence } from "framer-motion";
import { Reply, X } from "lucide-react";

const ReplyBar = ({ replyToMessage, onCancel }) => {
  return (
    <AnimatePresence>
      {replyToMessage && (
        <motion.div
          initial={{ height: 0 }}
          animate={{ height: "auto" }}
          exit={{ height: 0 }}
          className="border-t border-base-200 bg-primary/5 px-4 py-2 overflow-hidden"
        >
          <div className="flex items-center gap-2">
            <Reply className="w-4 h-4 text-primary shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-primary">Replying to {replyToMessage.senderName}</p>
              <p className="text-xs text-base-content/50 truncate">{replyToMessage.text}</p>
            </div>
            <button onClick={onCancel} className="btn btn-xs btn-ghost btn-circle">
              <X className="w-3 h-3" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ReplyBar;
