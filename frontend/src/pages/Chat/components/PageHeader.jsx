// PageHeader - Chat page header with title and online status
import { motion } from "framer-motion";
import { MessageCircle, Wifi, WifiOff } from "lucide-react";

const PageHeader = ({ isOnline }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-8"
    >
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="text-3xl font-bold text-base-content flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-primary-content" />
            </div>
            Community Chat
          </h1>
          <p className="text-base-content/60 mt-1">
            Connect with fellow alumni in real-time
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className={`badge badge-lg gap-2 ${isOnline ? "badge-success" : "badge-error"}`}>
            {isOnline ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
            {isOnline ? "Connected" : "Offline"}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default PageHeader;
