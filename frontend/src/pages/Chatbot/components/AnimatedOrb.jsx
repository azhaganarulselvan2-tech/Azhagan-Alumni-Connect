// AnimatedOrb - Animated orb icon
import { motion } from "framer-motion";
import { Bot } from "lucide-react";

const AnimatedOrb = () => {
  return (
    <motion.div
      animate={{ 
        y: [0, -10, 0],
        scale: [1, 1.05, 1]
      }}
      transition={{ 
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }}
      className="relative mb-8"
    >
      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary via-secondary to-accent opacity-80 blur-sm absolute inset-0"></div>
      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary via-secondary to-accent relative flex items-center justify-center">
        <Bot className="w-10 h-10 text-primary-content" />
      </div>
    </motion.div>
  );
};

export default AnimatedOrb;
