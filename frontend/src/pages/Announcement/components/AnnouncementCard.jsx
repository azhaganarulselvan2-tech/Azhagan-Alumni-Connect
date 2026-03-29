// AnnouncementCard - Individual announcement card in the feed
import { motion } from "framer-motion";
import { 
  Edit3, 
  Trash2, 
  Pin, 
  MoreHorizontal, 
  MessageCircle, 
  Share2, 
  ThumbsUp, 
  Eye 
} from "lucide-react";
import { getCategoryConfig, formatDate } from "../utils/announcementHelpers";

const AnnouncementCard = ({ 
  announcement, 
  index, 
  isAdmin, 
  onEdit, 
  onDelete, 
  onViewFull 
}) => {
  const category = getCategoryConfig(announcement.targetRole);
  const Icon = category.icon;
  const isPinned = announcement.priority === "high";

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="bg-base-100 rounded-2xl shadow-sm overflow-hidden group"
    >
      {/* Post Header */}
      <div className="p-4 pb-0">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="avatar placeholder">
              <div className={`bg-${category.color}/10 text-${category.color} rounded-full w-11`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-base-content">Admin</span>
                <span className="text-xs text-base-content/50">• {formatDate(announcement.createdAt)}</span>
              </div>
              <span className="text-xs text-base-content/60">{category.label}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            {/* Category Badge */}
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-base-300 bg-base-100 text-sm text-base-content/80">
              <Icon className="w-4 h-4" />
              {category.label}
            </span>
            {/* Pin Icon */}
            {isPinned && (
              <div className="tooltip tooltip-left" data-tip="Pinned">
                <Pin className="w-4 h-4 text-warning fill-warning" />
              </div>
            )}
            {isAdmin && (
              <div className="dropdown dropdown-end">
                <label tabIndex={0} className="btn btn-ghost btn-xs btn-square">
                  <MoreHorizontal className="w-4 h-4" />
                </label>
                <ul tabIndex={0} className="dropdown-content z-10 menu p-2 shadow-lg bg-base-100 rounded-xl w-36 border border-base-200">
                  <li>
                    <button onClick={onEdit}>
                      <Edit3 className="w-4 h-4" />
                      Edit
                    </button>
                  </li>
                  <li>
                    <button onClick={onDelete} className="text-error">
                      <Trash2 className="w-4 h-4" />
                      Delete
                    </button>
                  </li>
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Post Content */}
      <div className="p-4 pt-2">
        <h3 className="text-lg font-bold text-base-content mb-2">
          {announcement.subject}
        </h3>
        
        <p className="text-base-content/70 leading-relaxed line-clamp-3">
          {announcement.body}
        </p>
        
        {announcement.body?.length > 200 && (
          <button 
            onClick={onViewFull}
            className="text-primary text-sm font-medium mt-2 hover:underline"
          >
            Read more...
          </button>
        )}
      </div>

      {/* Post Footer */}
      <div className="px-4 py-3 border-t border-base-200 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-2 text-base-content/60 hover:text-primary transition-colors text-sm">
            <ThumbsUp className="w-4 h-4" />
            <span>Like</span>
          </button>
          <button className="flex items-center gap-2 text-base-content/60 hover:text-primary transition-colors text-sm">
            <MessageCircle className="w-4 h-4" />
            <span>Comment</span>
          </button>
          <button className="flex items-center gap-2 text-base-content/60 hover:text-primary transition-colors text-sm">
            <Share2 className="w-4 h-4" />
            <span>Share</span>
          </button>
        </div>
        <button 
          onClick={onViewFull}
          className="btn btn-ghost btn-sm gap-2 text-base-content/60"
        >
          <Eye className="w-4 h-4" />
          View Full Post
        </button>
      </div>
    </motion.article>
  );
};

export default AnnouncementCard;
