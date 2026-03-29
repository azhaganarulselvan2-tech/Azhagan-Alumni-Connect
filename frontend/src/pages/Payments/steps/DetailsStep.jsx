// DetailsStep - Step 2: Donor information
import { motion } from "framer-motion";
import { User, Mail, Phone } from "lucide-react";

const DetailsStep = ({
  donorInfo,
  onDonorInfoChange,
  error,
}) => {
  return (
    <motion.div
      key="step2"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-xl font-bold text-base-content mb-1">Your Details</h2>
        <p className="text-sm text-base-content/50">We'll send a receipt to your email</p>
      </div>

      <label className="flex items-center gap-3 p-4 bg-base-200 rounded-xl cursor-pointer">
        <input
          type="checkbox"
          checked={donorInfo.anonymous}
          onChange={(e) => onDonorInfoChange("anonymous", e.target.checked)}
          className="checkbox checkbox-sm"
        />
        <span className="text-sm text-base-content">Make this donation anonymous</span>
      </label>

      {!donorInfo.anonymous && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-base-content/60 mb-2 block">Full Name *</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-base-content/40" />
                <input
                  type="text"
                  placeholder="John Doe"
                  value={donorInfo.name}
                  onChange={(e) => onDonorInfoChange("name", e.target.value)}
                  className="input input-bordered w-full pl-11"
                />
              </div>
            </div>
            <div>
              <label className="text-sm text-base-content/60 mb-2 block">Email *</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-base-content/40" />
                <input
                  type="email"
                  placeholder="john@example.com"
                  value={donorInfo.email}
                  onChange={(e) => onDonorInfoChange("email", e.target.value)}
                  className="input input-bordered w-full pl-11"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="text-sm text-base-content/60 mb-2 block">Phone (Optional)</label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-base-content/40" />
              <input
                type="tel"
                placeholder="+91 98765 43210"
                value={donorInfo.phone}
                onChange={(e) => onDonorInfoChange("phone", e.target.value)}
                className="input input-bordered w-full pl-11"
              />
            </div>
          </div>
        </div>
      )}

      {error && (
        <div className="text-sm text-error bg-error/10 rounded-lg p-3">{error}</div>
      )}
    </motion.div>
  );
};

export default DetailsStep;
