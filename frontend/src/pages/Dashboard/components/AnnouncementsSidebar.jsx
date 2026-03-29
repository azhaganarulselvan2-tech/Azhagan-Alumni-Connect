// AnnouncementsSidebar - Announcements sidebar widget
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Bell, Clock, ChevronRight } from "lucide-react";
import { getTimeAgo } from "../utils/dashboardHelpers";

const AnnouncementsSidebar = ({ announcements }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.5 }}
      className="bg-base-100 rounded-xl border border-base-300 p-5"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-base-content flex items-center gap-2">
          <Bell className="w-5 h-5 text-base-content/50" />
          Announcements
        </h3>
        <Link to="/announcements" className="btn btn-ghost btn-xs gap-1 text-base-content/50">
          All <ChevronRight className="w-3 h-3" />
        </Link>
      </div>

      <div className="space-y-3">
        {announcements.slice(0, 3).map((item) => (
          <div key={item.id} className="p-3 bg-base-200 rounded-lg cursor-pointer hover:bg-base-300 transition-colors">
            <h4 className="text-sm font-medium text-base-content line-clamp-1">
              {item.subject || item.title}
            </h4>
            <p className="text-xs text-base-content/50 mt-1 line-clamp-2">
              {item.body || item.description}
            </p>
            <p className="text-[10px] text-base-content/40 mt-2 flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {getTimeAgo(item.createdAt)}
            </p>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default AnnouncementsSidebar;
