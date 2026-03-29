// StatsCards - Chat statistics cards
import { motion } from "framer-motion";
import { MessageSquare, Users, TrendingUp, Circle } from "lucide-react";

const StatsCards = ({ totalMessages, participantCount, todayMessages }) => {
  const stats = [
    {
      icon: MessageSquare,
      value: totalMessages,
      label: "Total Messages",
      color: "primary"
    },
    {
      icon: Users,
      value: participantCount,
      label: "Participants",
      color: "success"
    },
    {
      icon: TrendingUp,
      value: todayMessages,
      label: "Today",
      color: "warning"
    },
    {
      icon: Circle,
      value: participantCount,
      label: "Online Now",
      color: "info",
      fill: true
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6"
    >
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <div key={index} className="bg-base-100 rounded-xl p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-lg bg-${stat.color}/10 flex items-center justify-center`}>
                <Icon className={`w-5 h-5 text-${stat.color} ${stat.fill ? `fill-${stat.color}` : ''}`} />
              </div>
              <div>
                <p className="text-2xl font-bold text-base-content">{stat.value}</p>
                <p className="text-xs text-base-content/60">{stat.label}</p>
              </div>
            </div>
          </div>
        );
      })}
    </motion.div>
  );
};

export default StatsCards;
