// AmountStep - Step 1: Choose donation amount
import { motion } from "framer-motion";
import { Zap, Repeat } from "lucide-react";

const AmountStep = ({
  donationType,
  setDonationType,
  donationAmount,
  customAmount,
  isValidAmount,
  presetAmounts,
  formatCurrency,
  onAmountSelect,
  onCustomAmountChange,
  error,
}) => {
  return (
    <motion.div
      key="step1"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-xl font-bold text-base-content mb-1">Choose Amount</h2>
        <p className="text-sm text-base-content/50">Select a preset or enter custom amount</p>
      </div>

      {/* Donation Type Toggle */}
      <div className="flex gap-2 p-1 bg-base-200 rounded-xl">
        <button
          onClick={() => setDonationType("one-time")}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-medium transition-all ${
            donationType === "one-time" 
              ? "bg-base-100 text-base-content shadow-sm" 
              : "text-base-content/60 hover:text-base-content"
          }`}
        >
          <Zap className="w-4 h-4" />
          One-Time
        </button>
        <button
          onClick={() => setDonationType("monthly")}
          className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-medium transition-all ${
            donationType === "monthly" 
              ? "bg-base-100 text-base-content shadow-sm" 
              : "text-base-content/60 hover:text-base-content"
          }`}
        >
          <Repeat className="w-4 h-4" />
          Monthly
        </button>
      </div>

      {/* Preset Amounts */}
      <div className="grid grid-cols-3 gap-3">
        {presetAmounts.map((amount) => (
          <button
            key={amount}
            onClick={() => onAmountSelect(amount)}
            className={`py-4 rounded-xl text-center font-semibold transition-all ${
              donationAmount === amount.toString()
                ? "bg-base-content text-base-100"
                : "bg-base-200 text-base-content hover:bg-base-300"
            }`}
          >
            {formatCurrency(amount)}
          </button>
        ))}
      </div>

      {/* Custom Amount */}
      <div>
        <label className="text-sm text-base-content/60 mb-2 block">Or enter custom amount</label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-base-content/40 font-medium">₹</span>
          <input
            type="number"
            placeholder="Enter amount"
            value={customAmount}
            onChange={(e) => onCustomAmountChange(e.target.value)}
            className={`input input-bordered w-full pl-10 h-14 text-lg ${!isValidAmount ? 'input-error' : ''}`}
          />
        </div>
      </div>

      {error && (
        <div className="text-sm text-error bg-error/10 rounded-lg p-3">{error}</div>
      )}
    </motion.div>
  );
};

export default AmountStep;
