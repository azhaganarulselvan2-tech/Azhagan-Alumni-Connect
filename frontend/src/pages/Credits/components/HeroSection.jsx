// HeroSection - Credits page hero with stats
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import AnimatedCounter from "./AnimatedCounter";

const HeroSection = ({ projectStats }) => {
  return (
    <div className="relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }} />
      </div>
      
      <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 relative">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-base-100 rounded-full border border-base-300 shadow-sm mb-6"
          >
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span className="text-sm font-medium text-base-content/70">The Team Behind The Platform</span>
          </motion.div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-base-content mb-6 leading-tight">
            Meet the <span className="relative">
              Creators
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="absolute -bottom-2 left-0 right-0 h-3 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 rounded-full origin-left"
              />
            </span>
          </h1>
          <p className="text-base-content/60 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            A passionate team of developers, designers, and mentors who worked together to build this alumni platform from the ground up.
          </p>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12"
        >
          {projectStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="bg-base-100 rounded-2xl p-5 border border-base-300 text-center group hover:shadow-lg hover:border-base-content/10 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-base-200 flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6 text-base-content/60" />
                </div>
                <div className="text-3xl font-bold text-base-content mb-1">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-xs text-base-content/50 font-medium uppercase tracking-wider">{stat.label}</div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
};

export default HeroSection;
