// PaymentStep - Step 3: Payment method
import { motion } from "framer-motion";
import { CreditCard, Sparkles, Lock } from "lucide-react";

const PaymentStep = ({
  paymentMethod,
  setPaymentMethod,
  error,
}) => {
  return (
    <motion.div
      key="step3"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-xl font-bold text-base-content mb-1">Payment Method</h2>
        <p className="text-sm text-base-content/50">Demo mode - no real payment processed</p>
      </div>

      <div className="p-4 bg-base-200 rounded-xl text-sm text-base-content/70">
        <strong>Demo:</strong> This is a simulated payment. Click "Complete" to test the flow.
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={() => setPaymentMethod("card")}
          className={`p-4 rounded-xl flex flex-col items-center gap-2 transition-all ${
            paymentMethod === "card"
              ? "bg-base-content text-base-100"
              : "bg-base-200 text-base-content hover:bg-base-300"
          }`}
        >
          <CreditCard className="w-6 h-6" />
          <span className="text-sm font-medium">Card</span>
        </button>
        <button
          onClick={() => setPaymentMethod("upi")}
          className={`p-4 rounded-xl flex flex-col items-center gap-2 transition-all ${
            paymentMethod === "upi"
              ? "bg-base-content text-base-100"
              : "bg-base-200 text-base-content hover:bg-base-300"
          }`}
        >
          <Sparkles className="w-6 h-6" />
          <span className="text-sm font-medium">UPI</span>
        </button>
      </div>

      {paymentMethod === "card" && (
        <div className="space-y-4">
          <div>
            <label className="text-sm text-base-content/60 mb-2 block">Card Number</label>
            <input
              type="text"
              defaultValue="4242 4242 4242 4242"
              className="input input-bordered w-full"
              readOnly
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-base-content/60 mb-2 block">Expiry</label>
              <input
                type="text"
                defaultValue="12/25"
                className="input input-bordered w-full"
                readOnly
              />
            </div>
            <div>
              <label className="text-sm text-base-content/60 mb-2 block">CVC</label>
              <input
                type="text"
                defaultValue="123"
                className="input input-bordered w-full"
                readOnly
              />
            </div>
          </div>
        </div>
      )}

      {paymentMethod === "upi" && (
        <div>
          <label className="text-sm text-base-content/60 mb-2 block">UPI ID</label>
          <input
            type="text"
            placeholder="yourname@upi"
            className="input input-bordered w-full"
          />
        </div>
      )}

      <div className="flex items-center gap-2 text-sm text-base-content/50">
        <Lock className="w-4 h-4" />
        Demo mode - no real payment will be processed
      </div>

      {error && (
        <div className="text-sm text-error bg-error/10 rounded-lg p-3">{error}</div>
      )}
    </motion.div>
  );
};

export default PaymentStep;
