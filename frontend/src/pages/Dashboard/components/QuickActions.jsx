// QuickActions - Quick actions grid
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Calendar, Briefcase, MessageCircle, Users, Target } from "lucide-react";

const iconMap = {
  Events: Calendar,
  Jobs: Briefcase,
  Chat: MessageCircle,
  Directory: Users,
};

const QuickActions = () => {
  const actions = [
    { label: "Events", href: "/events" },
    { label: "Jobs", href: "/opportunities" },
    { label: "Chat", href: "/chat" },
    { label: "Directory", href: "/directory" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.4 }}
      className="bg-base-100 rounded-xl border border-base-300 p-5"
    >
      <h3 className="font-semibold text-base-content mb-4 flex items-center gap-2">
        <Target className="w-5 h-5 text-base-content/50" />
        Quick Actions
      </h3>

      <div className="grid grid-cols-2 gap-2">
        {actions.map((action) => {
          const Icon = iconMap[action.label] || Calendar;
          return (
            <Link
              key={action.label}
              to={action.href}
              className="flex flex-col items-center gap-2 p-4 rounded-lg bg-base-200 hover:bg-base-300 transition-colors"
            >
              <div className="w-9 h-9 rounded-lg bg-base-100 flex items-center justify-center">
                <Icon className="w-5 h-5 text-base-content/50" />
              </div>
              <span className="text-xs text-base-content/60">{action.label}</span>
            </Link>
          );
        })}
      </div>
    </motion.div>
  );
};

export default QuickActions;
