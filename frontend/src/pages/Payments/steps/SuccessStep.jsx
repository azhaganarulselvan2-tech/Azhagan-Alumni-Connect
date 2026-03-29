// SuccessStep - Step 4: Success state
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

const SuccessStep = ({ amount, formatCurrency, onReset }) => {
  return (
    <motion.div
      key="step4"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center py-8"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className="w-20 h-20 rounded-full bg-base-content/10 flex items-center justify-center mx-auto mb-6"
      >
        <CheckCircle className="w-10 h-10 text-base-content" />
      </motion.div>
      <h2 className="text-2xl font-bold text-base-content mb-2">Thank You!</h2>
      <p className="text-base-content/60 mb-2">
        Your donation of <span className="font-bold">{formatCurrency(amount)}</span> was successful.
      </p>
      <p className="text-xs text-base-content/40 mb-6">
        This was a demo transaction. No real payment was processed.
      </p>
      <div className="flex gap-3 justify-center">
        <button onClick={onReset} className="btn btn-neutral">
          Donate Again
        </button>
        <button className="btn btn-ghost">
          View Receipt
        </button>
      </div>
    </motion.div>
  );
};

export default SuccessStep;
