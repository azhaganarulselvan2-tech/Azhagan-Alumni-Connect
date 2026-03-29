// QuickStats - Quick stats grid
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Calendar, Briefcase, Heart, Bell, ChevronRight } from "lucide-react";

const iconMap = {
  Events: Calendar,
  Opportunities: Briefcase,
  Campaigns: Heart,
  Announcements: Bell,
};

const QuickStats = ({ stats }) => {
  const quickStats = [
    { label: "Events", value: stats.totalEvents, href: "/events" },
    { label: "Opportunities", value: stats.totalOpportunities, href: "/opportunities" },
    { label: "Campaigns", value: stats.totalCampaigns, href: "/fundraising" },
    { label: "Announcements", value: stats.totalAnnouncements, href: "/announcements" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
    >
      {quickStats.map((stat, index) => {
        const Icon = iconMap[stat.label] || Calendar;
        return (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Link
              to={stat.href}
              className="block bg-base-100 rounded-xl border border-base-300 p-5 hover:border-base-content/20 transition-all group"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="w-10 h-10 rounded-lg bg-base-200 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-base-content/50" />
                </div>
                <ChevronRight className="w-4 h-4 text-base-content/20 group-hover:text-base-content/50 group-hover:translate-x-1 transition-all" />
              </div>
              <p className="text-2xl font-bold text-base-content">{stat.value}</p>
              <p className="text-sm text-base-content/50">{stat.label}</p>
            </Link>
          </motion.div>
        );
      })}
    </motion.div>
  );
};

export default QuickStats;
