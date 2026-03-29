// DonationHeader - Page header
import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const DonationHeader = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center mb-8"
    >
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-base-content/10 mb-4">
        <Heart className="w-8 h-8 text-base-content" />
      </div>
      <h1 className="text-3xl lg:text-4xl font-bold text-base-content mb-2">
        Support Our Community
      </h1>
      <p className="text-base-content/50 max-w-lg mx-auto">
        Your contribution helps us continue our mission and make a difference.
      </p>
    </motion.div>
  );
};

export default DonationHeader;
