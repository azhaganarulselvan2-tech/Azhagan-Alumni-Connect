// StatsGrid - Fundraising stats bento grid
import { motion } from "framer-motion";
import { IndianRupee, Target, Users, ArrowUp } from "lucide-react";
import AnimatedCounter from "./AnimatedCounter";
import ProgressGauge from "./ProgressGauge";
import { formatCurrency, formatCurrencyFull } from "../utils/fundraisingHelpers";

const StatsGrid = ({ stats }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="grid grid-cols-12 gap-4 mb-8"
    >
      {/* Main Progress Card - Large */}
      <div className="col-span-12 lg:col-span-5 bg-base-100 rounded-2xl border border-base-300 p-6">
        <div className="flex items-center justify-between mb-4">
          <span className="text-xs font-medium text-base-content/50 uppercase tracking-wider">Overall Progress</span>
          <span className="text-xs px-2 py-1 rounded-full bg-base-200 text-base-content/60">
            {stats.activeCampaigns} active
          </span>
        </div>
        <ProgressGauge 
          progress={stats.overallProgress} 
          raised={stats.totalRaised}
          goal={stats.totalGoal}
          formatCurrency={formatCurrency}
        />
      </div>

      {/* Right Column - Stacked Cards */}
      <div className="col-span-12 lg:col-span-7 grid grid-cols-2 gap-4">
        {/* Total Raised - Featured */}
        <div className="col-span-2 bg-base-100 rounded-2xl border border-base-300 p-5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-base-content/[0.02] rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="relative">
            <div className="flex items-center gap-2 mb-3">
              <IndianRupee className="w-4 h-4 text-base-content/40" />
              <span className="text-xs font-medium text-base-content/50 uppercase tracking-wider">Total Raised</span>
            </div>
            <div className="flex items-end gap-3">
              <p className="text-4xl font-bold text-base-content">
                <AnimatedCounter value={stats.totalRaised} prefix="₹" />
              </p>
              {stats.overallProgress > 0 && (
                <span className="text-xs px-2 py-1 rounded-full bg-base-content/10 text-base-content/70 flex items-center gap-1 mb-1">
                  <ArrowUp className="w-3 h-3" />
                  {stats.overallProgress.toFixed(0)}%
                </span>
              )}
            </div>
            {/* Visual Bar */}
            <div className="mt-4 h-2 bg-base-200 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${stats.overallProgress}%` }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="h-full bg-base-content/80 rounded-full"
              />
            </div>
            <p className="text-xs text-base-content/40 mt-2">Goal: {formatCurrencyFull(stats.totalGoal)}</p>
          </div>
        </div>

        {/* Campaigns Count */}
        <div className="bg-base-100 rounded-2xl border border-base-300 p-5">
          <div className="flex items-center gap-2 mb-3">
            <Target className="w-4 h-4 text-base-content/40" />
            <span className="text-xs font-medium text-base-content/50 uppercase tracking-wider">Campaigns</span>
          </div>
          <p className="text-3xl font-bold text-base-content mb-2">
            <AnimatedCounter value={stats.total} />
          </p>
          <div className="flex gap-3 text-xs">
            <span className="flex items-center gap-1 text-base-content/60">
              <span className="w-2 h-2 rounded-full bg-base-content/60"></span>
              {stats.activeCampaigns} active
            </span>
            <span className="flex items-center gap-1 text-base-content/40">
              <span className="w-2 h-2 rounded-full bg-base-content/30"></span>
              {stats.completedCampaigns} done
            </span>
          </div>
        </div>

        {/* Donors Count */}
        <div className="bg-base-100 rounded-2xl border border-base-300 p-5">
          <div className="flex items-center gap-2 mb-3">
            <Users className="w-4 h-4 text-base-content/40" />
            <span className="text-xs font-medium text-base-content/50 uppercase tracking-wider">Supporters</span>
          </div>
          <p className="text-3xl font-bold text-base-content mb-2">
            <AnimatedCounter value={stats.totalDonors} />
          </p>
          <div className="flex -space-x-2">
            {[...Array(Math.min(5, stats.totalDonors || 3))].map((_, i) => (
              <div key={i} className="w-6 h-6 rounded-full bg-base-300 border-2 border-base-100 flex items-center justify-center">
                <span className="text-[8px] text-base-content/50">{String.fromCharCode(65 + i)}</span>
              </div>
            ))}
            {stats.totalDonors > 5 && (
              <div className="w-6 h-6 rounded-full bg-base-200 border-2 border-base-100 flex items-center justify-center">
                <span className="text-[8px] text-base-content/50">+{stats.totalDonors - 5}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default StatsGrid;
