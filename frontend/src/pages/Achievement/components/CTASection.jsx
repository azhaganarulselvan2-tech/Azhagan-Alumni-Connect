// CTASection - Call to action section
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Users, Briefcase } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-neutral text-neutral-content rounded-2xl p-8 md:p-12"
        >
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Join Our Growing Alumni Network
            </h2>
            <p className="text-neutral-content/80 mb-8 max-w-xl mx-auto">
              Connect with fellow alumni, mentor current students, and be part of a community 
              that's shaping the future.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link to="/register" className="btn btn-primary gap-2">
                <Users className="w-4 h-4" />
                Register Now
              </Link>
              <Link to="/directory" className="btn btn-ghost gap-2">
                <Briefcase className="w-4 h-4" />
                Explore Directory
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
