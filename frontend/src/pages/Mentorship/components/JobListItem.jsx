// JobListItem - Job item in list view
import { motion } from "framer-motion";
import { MapPin, Clock, Building, Bookmark, Share2 } from "lucide-react";
import { getDomainIcon, formatDate } from "../data/mentorshipData";

const JobListItem = ({ 
  post, 
  index, 
  isSelected, 
  isSaved, 
  onSelect, 
  onSave 
}) => {
  const DomainIcon = getDomainIcon(post.domain);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.02 }}
      onClick={onSelect}
      className={`bg-base-100 rounded-xl p-4 cursor-pointer transition-all border ${
        isSelected ? "border-base-content/30 shadow-md" : "border-base-300 hover:border-base-content/20"
      }`}
    >
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-lg bg-base-200 flex items-center justify-center shrink-0">
          <DomainIcon className="w-5 h-5 text-base-content/60" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-base-content line-clamp-1">{post.title}</h3>
          <p className="text-sm text-base-content/60">{post.company}</p>
          <div className="flex items-center gap-3 text-xs text-base-content/40 mt-1.5">
            {post.location && (
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {post.location}
              </span>
            )}
            <span>{formatDate(post.createdAt)}</span>
          </div>
        </div>
        <div className="flex flex-col items-end gap-2 shrink-0">
          <span className="text-xs px-2 py-0.5 rounded-full bg-base-200 text-base-content/70">
            {post.type}
          </span>
          <button 
            onClick={(e) => { e.stopPropagation(); onSave(); }}
            className={`btn btn-xs btn-ghost btn-square ${isSaved ? "text-primary" : ""}`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isSaved ? "fill-current" : ""}`} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default JobListItem;
