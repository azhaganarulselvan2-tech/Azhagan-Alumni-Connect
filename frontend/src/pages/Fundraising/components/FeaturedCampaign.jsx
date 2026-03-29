// FeaturedCampaign - Featured campaign section
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Sparkles, Heart } from "lucide-react";
import { formatCurrencyFull, getDaysLeft, calculateProgress } from "../utils/fundraisingHelpers";

const FeaturedCampaign = ({ campaign }) => {
  if (!campaign) return null;

  const progress = calculateProgress(campaign.raised, campaign.goal);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="mb-8"
    >
      <div className="flex items-center gap-2 mb-4">
        <Sparkles className="w-4 h-4 text-base-content/40" />
        <span className="text-sm font-medium text-base-content/60">Featured Campaign</span>
      </div>
      <div className="bg-base-100 rounded-2xl border border-base-300 p-6 lg:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center gap-6">
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-base-content mb-2">{campaign.title}</h2>
            <p className="text-base-content/50 mb-4 line-clamp-2">{campaign.purpose}</p>
            
            <div className="flex items-center gap-4 mb-4">
              <div>
                <p className="text-xl font-bold text-base-content">{formatCurrencyFull(campaign.raised || 0)}</p>
                <p className="text-xs text-base-content/40">of {formatCurrencyFull(campaign.goal)}</p>
              </div>
              <div className="w-px h-10 bg-base-300" />
              <div>
                <p className="text-xl font-bold text-base-content">{getDaysLeft(campaign.deadline)}</p>
                <p className="text-xs text-base-content/40">days left</p>
              </div>
              <div className="w-px h-10 bg-base-300" />
              <div>
                <p className="text-xl font-bold text-base-content">{campaign.donors || 0}</p>
                <p className="text-xs text-base-content/40">donors</p>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="h-2 bg-base-200 rounded-full overflow-hidden mb-4">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="h-full bg-base-content/80 rounded-full"
              />
            </div>

            <Link to="/payments" className="btn btn-neutral gap-2">
              <Heart className="w-4 h-4" />
              Donate Now
            </Link>
          </div>
          
          {campaign.imageUrl && (
            <div className="lg:w-72">
              <img 
                src={campaign.imageUrl} 
                alt={campaign.title}
                className="w-full h-48 object-cover rounded-xl"
              />
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default FeaturedCampaign;
