// EmptyFeed - Empty state when no announcements
import { motion } from "framer-motion";
import { Bell } from "lucide-react";

const EmptyFeed = ({ searchQuery }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-base-100 rounded-2xl shadow-sm p-12 text-center"
    >
      <div className="w-16 h-16 rounded-full bg-base-200 flex items-center justify-center mx-auto mb-4">
        <Bell className="w-8 h-8 text-base-content/30" />
      </div>
      <h3 className="font-semibold text-base-content mb-2">No announcements</h3>
      <p className="text-base-content/60 text-sm">
        {searchQuery ? `No results for "${searchQuery}"` : "Check back later for updates"}
      </p>
    </motion.div>
  );
};

export default EmptyFeed;
