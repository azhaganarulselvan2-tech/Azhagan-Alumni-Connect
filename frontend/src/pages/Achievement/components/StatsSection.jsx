// StatsSection - Statistics display with animated counters
import { motion } from "framer-motion";
import AnimatedCounter from "./AnimatedCounter";

const StatsSection = ({ stats }) => {
  return (
    <section className="py-12 border-y border-base-300 bg-base-100">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="text-center"
              >
                <div className={`w-12 h-12 rounded-xl bg-${stat.color}/10 flex items-center justify-center mx-auto mb-3`}>
                  <Icon className={`w-6 h-6 text-${stat.color}`} />
                </div>
                <div className="text-3xl md:text-4xl font-bold text-base-content mb-1">
                  <AnimatedCounter value={stat.number} duration={1500} />
                </div>
                <div className="text-sm text-base-content/60">{stat.label}</div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
