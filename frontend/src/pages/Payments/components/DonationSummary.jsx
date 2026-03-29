// DonationSummary - Summary sidebar
import { motion } from "framer-motion";
import { Shield } from "lucide-react";

const DonationSummary = ({ amount, donationType, formatCurrency }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.1 }}
    >
      <div className="bg-base-100 rounded-2xl border border-base-300 p-6 sticky top-6">
        <h3 className="font-bold text-base-content mb-4">Summary</h3>

        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <span className="text-base-content/60">Amount</span>
            <span className="text-2xl font-bold text-base-content">{formatCurrency(amount)}</span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-base-content/60">Frequency</span>
            <span className="text-xs px-2.5 py-1 rounded-full bg-base-200 text-base-content/70 capitalize">
              {donationType}
            </span>
          </div>

          {donationType === "monthly" && amount > 0 && (
            <div className="p-3 bg-base-200 rounded-xl">
              <p className="text-sm text-base-content/60">Annual Impact</p>
              <p className="text-lg font-bold text-base-content">{formatCurrency(amount * 12)}</p>
            </div>
          )}

          <div className="pt-4 border-t border-base-200">
            <div className="flex justify-between items-center">
              <span className="font-medium text-base-content">Total</span>
              <span className="text-xl font-bold text-base-content">{formatCurrency(amount)}</span>
            </div>
          </div>
        </div>

        <div className="mt-6 p-4 bg-base-200 rounded-xl">
          <div className="flex items-start gap-3">
            <Shield className="w-5 h-5 text-base-content/50 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-base-content">Demo Mode</p>
              <p className="text-xs text-base-content/50">No real payment will be processed</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default DonationSummary;
