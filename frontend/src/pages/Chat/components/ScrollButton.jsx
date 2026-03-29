// ScrollButton - Scroll to bottom button
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown } from "lucide-react";

const ScrollButton = ({ show, onClick }) => {
  return (
    <AnimatePresence>
      {show && (
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          onClick={onClick}
          className="fixed bottom-8 left-1/2 -translate-x-1/2 btn btn-sm btn-neutral shadow-lg gap-2"
        >
          <ArrowDown className="w-4 h-4" />
          New messages
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default ScrollButton;
