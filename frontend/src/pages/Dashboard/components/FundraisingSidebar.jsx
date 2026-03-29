// FundraisingSidebar - Fundraising sidebar widget
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { TrendingUp, ChevronRight } from "lucide-react";
import { formatCurrency } from "../utils/dashboardHelpers";

const FundraisingSidebar = ({ totalDonations, campaigns }) => {
  const calculateProgress = (raised, goal) => {
    if (!raised || !goal) return 0;
    return Math.min(100, (raised / goal) * 100);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3 }}
      className="bg-base-100 rounded-xl border border-base-300 p-5"
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-9 h-9 rounded-lg bg-base-200 flex items-center justify-center">
          <TrendingUp className="w-5 h-5 text-base-content/50" />
        </div>
        <div>
          <h3 className="font-semibold text-base-content">Total Raised</h3>
          <p className="text-xs text-base-content/40">Community impact</p>
        </div>
      </div>

      <p className="text-3xl font-bold text-base-content mb-4">{formatCurrency(totalDonations)}</p>

      <div className="space-y-3">
        {campaigns.slice(0, 2).map((campaign) => {
          const progress = calculateProgress(campaign.raised, campaign.goal);
          return (
            <div key={campaign.id} className="p-3 bg-base-200 rounded-lg">
              <div className="flex justify-between items-start mb-2">
                <h4 className="text-sm font-medium text-base-content line-clamp-1">{campaign.title}</h4>
                <span className="text-xs text-base-content/50">{progress.toFixed(0)}%</span>
              </div>
              <div className="h-1.5 bg-base-300 rounded-full overflow-hidden">
                <div className="h-full bg-base-content/70 rounded-full" style={{ width: `${progress}%` }} />
              </div>
            </div>
          );
        })}
      </div>

      <Link to="/fundraising" className="btn btn-ghost btn-sm btn-block mt-4 gap-1 text-base-content/60">
        View campaigns <ChevronRight className="w-4 h-4" />
      </Link>
    </motion.div>
  );
};

export default FundraisingSidebar;
