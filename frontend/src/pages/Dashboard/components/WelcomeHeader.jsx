// WelcomeHeader - Dashboard welcome header
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Calendar, MessageCircle } from "lucide-react";
import { getGreeting } from "../utils/dashboardHelpers";

const WelcomeHeader = ({ user }) => {
  const greeting = getGreeting();
  const GreetingIcon = greeting.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-8"
    >
      <div className="bg-base-100 rounded-2xl border border-base-300 p-6 lg:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-base-content/50 text-sm mb-2">
              <GreetingIcon className="w-4 h-4" />
              <span>{greeting.text}</span>
            </div>
            <h1 className="text-2xl lg:text-3xl font-bold text-base-content mb-1">
              Welcome back, {user.displayName?.split(" ")[0] || "User"}
            </h1>
            <p className="text-base-content/50">
              Here's what's happening in your alumni network today.
            </p>
          </div>
          <div className="flex gap-3">
            <Link to="/events" className="btn btn-ghost gap-2">
              <Calendar className="w-4 h-4" />
              Events
            </Link>
            <Link to="/chat" className="btn btn-neutral gap-2">
              <MessageCircle className="w-4 h-4" />
              Chat
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default WelcomeHeader;
