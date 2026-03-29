// ProTip - Pro tip widget
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Sparkles } from "lucide-react";

const ProTip = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.6 }}
      className="bg-base-200/50 rounded-xl border border-base-300 p-5"
    >
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-lg bg-base-content/10 flex items-center justify-center shrink-0">
          <Sparkles className="w-4 h-4 text-base-content/50" />
        </div>
        <div>
          <h4 className="text-sm font-medium text-base-content mb-1">Pro Tip</h4>
          <p className="text-xs text-base-content/50">
            Complete your profile to get personalized recommendations.
          </p>
          <Link to="/profile" className="text-xs text-base-content/70 font-medium mt-2 inline-block hover:underline">
            Update Profile →
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default ProTip;
