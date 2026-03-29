// CampaignCard - Individual campaign card
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Calendar, Users, Heart, MoreHorizontal, Edit3, Trash2, CheckCircle } from "lucide-react";
import { formatCurrency, formatCurrencyFull, getDaysLeft, calculateProgress } from "../utils/fundraisingHelpers";

const CampaignCard = ({ campaign, index, role, viewMode, onEdit, onDelete }) => {
  const progress = calculateProgress(campaign.raised, campaign.goal);
  const daysLeft = getDaysLeft(campaign.deadline);
  const isCompleted = progress >= 100;

  if (viewMode === "list") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.03 }}
        className="bg-base-100 rounded-xl border border-base-300 p-5 hover:shadow-md transition-all group"
      >
        <div className="flex items-start gap-5">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="font-semibold text-base-content line-clamp-1">{campaign.title}</h3>
              {isCompleted && (
                <span className="flex items-center gap-1 text-xs px-2 py-0.5 rounded-full bg-success/10 text-success">
                  <CheckCircle className="w-3 h-3" />
                  Funded
                </span>
              )}
            </div>
            <p className="text-sm text-base-content/50 line-clamp-1 mb-3">{campaign.purpose}</p>
            
            <div className="flex items-center gap-4 text-sm text-base-content/60">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {daysLeft !== null ? `${daysLeft} days left` : "No deadline"}
              </span>
              <span className="flex items-center gap-1">
                <Users className="w-4 h-4" />
                {campaign.donors || 0} donors
              </span>
            </div>
          </div>
          
          <div className="text-right shrink-0">
            <p className="text-lg font-bold text-base-content">{formatCurrency(campaign.raised || 0)}</p>
            <p className="text-xs text-base-content/40">of {formatCurrency(campaign.goal)}</p>
            <div className="w-24 h-1.5 bg-base-200 rounded-full mt-2 overflow-hidden">
              <div className="h-full bg-base-content/70 rounded-full" style={{ width: `${progress}%` }} />
            </div>
          </div>

          {role === "admin" && (
            <div className="dropdown dropdown-end shrink-0">
              <label tabIndex={0} className="btn btn-ghost btn-xs btn-square opacity-0 group-hover:opacity-100">
                <MoreHorizontal className="w-4 h-4" />
              </label>
              <ul tabIndex={0} className="dropdown-content z-10 menu p-2 shadow-lg bg-base-100 rounded-lg w-32 border border-base-200">
                <li>
                  <button onClick={() => onEdit(campaign)}>
                    <Edit3 className="w-4 h-4" />
                    Edit
                  </button>
                </li>
                <li>
                  <button onClick={() => onDelete(campaign.id)} className="text-error">
                    <Trash2 className="w-4 h-4" />
                    Delete
                  </button>
                </li>
              </ul>
            </div>
          )}
        </div>
      </motion.div>
    );
  }

  // Grid view
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.03 }}
      className="bg-base-100 rounded-2xl border border-base-300 overflow-hidden hover:shadow-lg transition-all group"
    >
      {campaign.imageUrl && (
        <img src={campaign.imageUrl} alt={campaign.title} className="w-full h-32 object-cover" />
      )}
      <div className="p-5">
        <div className="flex items-center gap-2 mb-2">
          <h3 className="font-semibold text-base-content line-clamp-1 flex-1">{campaign.title}</h3>
          {isCompleted && <CheckCircle className="w-4 h-4 text-success shrink-0" />}
        </div>
        <p className="text-sm text-base-content/50 line-clamp-2 mb-4">{campaign.purpose}</p>
        
        {/* Progress */}
        <div className="mb-3">
          <div className="flex justify-between text-sm mb-1">
            <span className="font-semibold text-base-content">{formatCurrency(campaign.raised || 0)}</span>
            <span className="text-base-content/50">{progress.toFixed(0)}%</span>
          </div>
          <div className="h-2 bg-base-200 rounded-full overflow-hidden">
            <div className="h-full bg-base-content/70 rounded-full transition-all" style={{ width: `${progress}%` }} />
          </div>
          <p className="text-xs text-base-content/40 mt-1">Goal: {formatCurrencyFull(campaign.goal)}</p>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-base-200">
          <div className="flex items-center gap-3 text-xs text-base-content/50">
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {daysLeft !== null ? `${daysLeft}d` : "∞"}
            </span>
            <span className="flex items-center gap-1">
              <Users className="w-3 h-3" />
              {campaign.donors || 0}
            </span>
          </div>
          
          <Link to="/payments" className="btn btn-xs btn-ghost gap-1">
            <Heart className="w-3 h-3" />
            Donate
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default CampaignCard;
