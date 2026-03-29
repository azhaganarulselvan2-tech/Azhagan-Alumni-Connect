// PlacementPartners - Grid of company partner logos
import { motion } from "framer-motion";

const PlacementPartners = ({ companies }) => {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold text-base-content pb-2 border-b-2 border-primary inline-block">
            Placement Partners
          </h2>
          <p className="text-base-content/60 mt-4 max-w-2xl">
            Our alumni are placed at some of the world's most innovative companies.
          </p>
        </motion.div>

        <div className="bg-base-100 rounded-2xl p-8">
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-8">
            {companies.slice(0, 6).map((company, index) => (
              <motion.div
                key={`partner-${index}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05, duration: 0.3 }}
                className="flex items-center justify-center p-4 rounded-xl hover:bg-base-200 transition-colors group"
              >
                <img
                  src={company.src}
                  alt={company.name}
                  className="max-h-12 max-w-full object-contain grayscale group-hover:grayscale-0 opacity-70 group-hover:opacity-100 transition-all"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.parentElement.innerHTML = `<span class="text-base-content/40 font-medium">${company.name}</span>`;
                  }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlacementPartners;
