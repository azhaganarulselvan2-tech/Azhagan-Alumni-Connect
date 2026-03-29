// HeroSection - Achievement page hero banner
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Users, ArrowRight } from "lucide-react";

const HeroSection = () => {
  const scrollToAchievements = () => {
    document.getElementById('achievements')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5"></div>
      <div className="max-w-7xl mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            Alumni Success Stories
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-base-content mb-6">
            Where Our Alumni
            <br />
            <span className="text-primary">Make an Impact</span>
          </h1>
          <p className="text-base-content/60 text-lg max-w-2xl mx-auto mb-8">
            Discover the remarkable journeys of our graduates who are leading innovation 
            and driving change across industries worldwide.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link to="/directory" className="btn btn-primary gap-2">
              <Users className="w-4 h-4" />
              Browse Directory
            </Link>
            <button 
              onClick={scrollToAchievements}
              className="btn btn-ghost gap-2"
            >
              View Achievements
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
