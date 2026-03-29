// LoadingIndicator - Progressive loading messages
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, 
  Database, 
  Search, 
  Brain, 
  Wand2,
  CheckCircle2
} from "lucide-react";

const loadingSteps = [
  { 
    message: "Connecting to database...", 
    icon: Database,
    color: "text-info"
  },
  { 
    message: "Fetching alumni records...", 
    icon: Search,
    color: "text-warning"
  },
  { 
    message: "Analyzing your query...", 
    icon: Brain,
    color: "text-secondary"
  },
  { 
    message: "Generating response...", 
    icon: Wand2,
    color: "text-primary"
  },
  { 
    message: "Almost there...", 
    icon: Sparkles,
    color: "text-success"
  },
];

const LoadingIndicator = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < loadingSteps.length - 1) {
          setCompletedSteps((completed) => [...completed, prev]);
          return prev + 1;
        }
        return prev;
      });
    }, 1500); // Change step every 1.5 seconds

    return () => clearInterval(interval);
  }, []);

  const CurrentIcon = loadingSteps[currentStep].icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex gap-3"
    >
      {/* Avatar */}
      <div className="shrink-0 w-9 h-9 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        >
          <Sparkles className="w-4 h-4 text-primary" />
        </motion.div>
      </div>

      {/* Loading Card */}
      <div className="bg-base-200/80 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm min-w-[280px]">
        <p className="text-xs font-medium text-base-content/50 mb-2">
          Azhagan AI is working...
        </p>
        
        {/* Progress Steps */}
        <div className="space-y-2">
          <AnimatePresence mode="wait">
            {loadingSteps.map((step, index) => {
              const StepIcon = step.icon;
              const isCompleted = completedSteps.includes(index);
              const isCurrent = index === currentStep;
              const isUpcoming = index > currentStep;

              if (isUpcoming) return null;

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex items-center gap-2 ${
                    isCompleted ? "opacity-50" : ""
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
                  ) : (
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      <StepIcon className={`w-4 h-4 ${step.color} shrink-0`} />
                    </motion.div>
                  )}
                  <span className={`text-sm ${
                    isCurrent 
                      ? "text-base-content font-medium" 
                      : "text-base-content/60"
                  }`}>
                    {step.message}
                  </span>
                  {isCurrent && (
                    <span className="loading loading-dots loading-xs text-primary ml-1"></span>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Progress Bar */}
        <div className="mt-3 h-1 bg-base-300 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
            initial={{ width: "0%" }}
            animate={{ 
              width: `${((currentStep + 1) / loadingSteps.length) * 100}%` 
            }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default LoadingIndicator;
