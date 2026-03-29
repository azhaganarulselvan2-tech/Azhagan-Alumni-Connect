// ProjectJourney - Project milestones section
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const ProjectJourney = ({ milestones }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="mb-16"
    >
      <div className="text-center mb-10">
        <h2 className="text-2xl md:text-3xl font-bold text-base-content mb-3">Project Journey</h2>
        <p className="text-base-content/60 max-w-lg mx-auto">
          From concept to launch — the milestones that shaped this platform.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {milestones.map((milestone, index) => {
          const Icon = milestone.icon;
          return (
            <motion.div
              key={milestone.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              <div className="bg-base-100 rounded-2xl p-6 border border-base-300 h-full hover:shadow-lg hover:border-base-content/10 transition-all duration-300">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-base-200 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-base-content/70" />
                  </div>
                  <span className="text-xs font-bold text-base-content/30">0{index + 1}</span>
                </div>
                <h3 className="font-semibold text-base-content mb-2">{milestone.title}</h3>
                <p className="text-sm text-base-content/60">{milestone.desc}</p>
              </div>
              {index < milestones.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-2 transform -translate-y-1/2 z-10">
                  <ArrowRight className="w-4 h-4 text-base-content/20" />
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default ProjectJourney;
