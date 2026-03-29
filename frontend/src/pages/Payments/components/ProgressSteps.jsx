// ProgressSteps - Progress indicator
import React from "react";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

const ProgressSteps = ({ currentStep, steps }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-8"
    >
      <div className="flex items-center justify-center gap-2">
        {steps.map((s, index) => (
          <React.Fragment key={s.num}>
            <div className="flex flex-col items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium transition-all ${
                currentStep >= s.num 
                  ? "bg-base-content text-base-100" 
                  : "bg-base-300 text-base-content/50"
              }`}>
                {currentStep > s.num ? <CheckCircle className="w-5 h-5" /> : s.num}
              </div>
              <span className={`text-xs mt-1 ${currentStep >= s.num ? "text-base-content" : "text-base-content/40"}`}>
                {s.label}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div className={`w-12 lg:w-20 h-0.5 mb-5 ${currentStep > s.num ? "bg-base-content" : "bg-base-300"}`} />
            )}
          </React.Fragment>
        ))}
      </div>
    </motion.div>
  );
};

export default ProgressSteps;
