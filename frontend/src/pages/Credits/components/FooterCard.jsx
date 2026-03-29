// FooterCard - Footer with team avatars
import { motion } from "framer-motion";
import { Heart, Github, ExternalLink, Coffee } from "lucide-react";
import { getInitials } from "../data/creditsData";

const FooterCard = ({ teamMembers }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="relative"
    >
      <div className="card bg-base-100 shadow-sm border border-base-300 overflow-hidden">
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-pink-500/5 pointer-events-none" />
        
        <div className="card-body p-8 md:p-12 relative">
          <div className="max-w-2xl mx-auto text-center">
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-500/10 mb-6"
            >
              <Heart className="w-8 h-8 text-red-500 fill-red-500" />
            </motion.div>
            
            <h3 className="text-2xl font-bold text-base-content mb-4">
              Built with Passion & Purpose
            </h3>
            <p className="text-base-content/60 mb-8 leading-relaxed">
              This platform was crafted with care to help connect alumni, students, and faculty. 
              Every feature was designed with our community in mind. We hope it serves you well.
            </p>
            
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <a
                href="https://github.com/AbhishekVinod-dev"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-neutral gap-2"
              >
                <Github className="w-4 h-4" />
                View on GitHub
                <ExternalLink className="w-3 h-3" />
              </a>
              
              <div className="flex items-center gap-2 text-sm text-base-content/50">
                <Coffee className="w-4 h-4" />
                <span>Fueled by countless cups of coffee</span>
              </div>
            </div>

            {/* Team Avatars */}
            <div className="flex items-center justify-center mt-8">
              <div className="flex -space-x-3">
                {teamMembers.map((member, i) => (
                  <motion.div
                    key={member.id}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="relative"
                  >
                    {member.avatar ? (
                      <img
                        src={member.avatar}
                        alt={member.name}
                        className="w-10 h-10 rounded-full border-2 border-base-100 object-cover"
                      />
                    ) : (
                      <div className={`w-10 h-10 rounded-full border-2 border-base-100 bg-gradient-to-br ${member.color} flex items-center justify-center text-white text-xs font-bold`}>
                        {getInitials(member.name)}
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
              <span className="ml-4 text-sm text-base-content/50">The Team</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default FooterCard;
