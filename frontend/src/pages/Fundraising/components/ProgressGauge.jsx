// ProgressGauge - Semi-circular progress gauge
import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";

function ProgressGauge({ progress, raised, goal, formatCurrency }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [animatedProgress, setAnimatedProgress] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const timer = setTimeout(() => setAnimatedProgress(progress), 100);
    return () => clearTimeout(timer);
  }, [progress, isInView]);

  const radius = 80;
  const circumference = Math.PI * radius;
  const offset = circumference - (animatedProgress / 100) * circumference;

  return (
    <div ref={ref} className="relative flex flex-col items-center">
      <svg width="200" height="110" className="overflow-visible">
        {/* Background Arc */}
        <path
          d="M 20 100 A 80 80 0 0 1 180 100"
          fill="none"
          stroke="currentColor"
          strokeWidth="12"
          strokeLinecap="round"
          className="text-base-300"
        />
        {/* Progress Arc */}
        <motion.path
          d="M 20 100 A 80 80 0 0 1 180 100"
          fill="none"
          stroke="currentColor"
          strokeWidth="12"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="text-base-content"
        />
        {/* Center Text */}
        <text x="100" y="75" textAnchor="middle" className="fill-base-content text-3xl font-bold">
          {Math.round(animatedProgress)}%
        </text>
        <text x="100" y="95" textAnchor="middle" className="fill-base-content/50 text-xs">
          funded
        </text>
      </svg>
      
      {/* Labels below gauge */}
      <div className="flex justify-between w-full mt-2 px-2">
        <div className="text-center">
          <p className="text-lg font-bold text-base-content">{formatCurrency(raised)}</p>
          <p className="text-xs text-base-content/40">raised</p>
        </div>
        <div className="text-center">
          <p className="text-lg font-bold text-base-content/50">{formatCurrency(goal)}</p>
          <p className="text-xs text-base-content/40">goal</p>
        </div>
      </div>
    </div>
  );
}

export default ProgressGauge;
