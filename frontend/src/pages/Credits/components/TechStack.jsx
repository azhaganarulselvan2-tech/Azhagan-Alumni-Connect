// TechStack - Technologies section
import { motion } from "framer-motion";
import { Cpu } from "lucide-react";

const TechStack = ({ technologies }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="card bg-base-100 shadow-sm border border-base-300 mb-16 overflow-hidden"
    >
      <div className="card-body p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-xl font-bold text-base-content flex items-center gap-2">
              <Cpu className="w-5 h-5 text-base-content/60" />
              Tech Stack
            </h2>
            <p className="text-sm text-base-content/60 mt-1">The technologies powering this platform</p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {technologies.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -4 }}
              className="flex flex-col items-center gap-2 p-5 bg-base-200/50 rounded-2xl hover:bg-base-200 transition-all duration-300 cursor-default"
            >
              <span className="text-3xl">{tech.icon}</span>
              <span className="text-sm font-semibold text-base-content">{tech.name}</span>
              <span className="text-xs text-base-content/50">{tech.desc}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default TechStack;
