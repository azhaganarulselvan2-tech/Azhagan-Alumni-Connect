// CreatePostCard - Card for admins to create new announcements
import { motion } from "framer-motion";
import { Plus } from "lucide-react";

const CreatePostCard = ({ user, onCreateClick }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-base-100 rounded-2xl shadow-sm p-4 mb-4"
    >
      <div 
        className="flex items-center gap-3 cursor-pointer"
        onClick={onCreateClick}
      >
        <div className="avatar placeholder">
          <div className="bg-primary text-primary-content rounded-full w-10">
            <span className="text-sm font-medium">
              {user.displayName?.[0] || user.email?.[0]?.toUpperCase() || 'A'}
            </span>
          </div>
        </div>
        <div className="flex-1 px-4 py-2.5 bg-base-200 rounded-full text-base-content/50 hover:bg-base-300 transition-colors">
          What would you like to announce?
        </div>
        <button className="btn btn-primary btn-sm gap-2">
          <Plus className="w-4 h-4" />
          Create
        </button>
      </div>
    </motion.div>
  );
};

export default CreatePostCard;
