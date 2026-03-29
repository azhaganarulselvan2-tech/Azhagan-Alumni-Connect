// FeaturedAlumni - List of featured alumni achievements
import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const getInitials = (name) => {
  return name.split(' ').map(n => n[0]).join('').toUpperCase();
};

const AlumniCard = ({ alum, index }) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      className="bg-base-100 rounded-xl p-4 hover:shadow-md transition-all"
    >
      <div className="flex items-center gap-4">
        {/* Avatar */}
        <div className="avatar placeholder shrink-0">
          <div className="bg-neutral text-neutral-content rounded-full w-12 h-12">
            <span className="text-sm font-medium">{getInitials(alum.name)}</span>
          </div>
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-base-content">{alum.name}</h3>
            <span className="text-xs px-2 py-0.5 rounded bg-base-200 text-base-content/70">
              {alum.year}
            </span>
          </div>
          <p className="text-sm text-base-content/60 mt-0.5">
            {alum.role} at {alum.company}
          </p>
        </div>

        {/* Achievement */}
        <div className="hidden md:block flex-1 max-w-sm">
          <p className="text-sm text-base-content/70 line-clamp-2">
            {alum.achievement}
          </p>
        </div>

        {/* Quote on hover tooltip */}
        <div className="tooltip tooltip-left hidden lg:block" data-tip={`"${alum.quote}"`}>
          <div className="p-2 rounded-lg bg-base-200 text-base-content/50">
            <Quote className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Mobile Achievement */}
      <div className="md:hidden mt-3 pt-3 border-t border-base-200">
        <p className="text-sm text-base-content/70">{alum.achievement}</p>
      </div>
    </motion.article>
  );
};

const FeaturedAlumni = ({ alumni }) => {
  return (
    <section id="achievements" className="py-16">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h2 className="text-2xl font-bold text-base-content pb-2 border-b-2 border-primary inline-block">
            Featured Alumni
          </h2>
        </motion.div>

        <div className="space-y-3">
          {alumni.map((alum, index) => (
            <AlumniCard key={alum.name} alum={alum} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedAlumni;
