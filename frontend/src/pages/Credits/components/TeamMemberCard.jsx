// TeamMemberCard - Individual team member card
import { motion } from "framer-motion";
import { Github, Linkedin } from "lucide-react";
import { getInitials } from "../data/creditsData";

const TeamMemberCard = ({ member, index }) => {
  const Icon = member.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      className="group"
    >
      <div className="card bg-base-100 shadow-sm border border-base-300 hover:shadow-xl hover:border-base-content/10 transition-all duration-500 h-full overflow-hidden">
        {/* Gradient top bar */}
        <div className={`h-1 bg-gradient-to-r ${member.color}`} />
        
        <div className="card-body p-6">
          {/* Header */}
          <div className="flex items-start gap-4 mb-5">
            <div className="relative">
              {member.avatar ? (
                <motion.img
                  whileHover={{ scale: 1.05 }}
                  src={member.avatar}
                  alt={member.name}
                  className="w-20 h-20 rounded-2xl object-cover shadow-lg"
                />
              ) : (
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${member.color} flex items-center justify-center text-white font-bold text-2xl shadow-lg`}
                >
                  {getInitials(member.name)}
                </motion.div>
              )}
              <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-xl bg-base-100 border-2 border-base-200 flex items-center justify-center shadow-sm">
                <Icon className="w-4 h-4 text-base-content/70" />
              </div>
            </div>
            
            <div className="flex-1 min-w-0 pt-1">
              <h3 className="font-bold text-xl text-base-content mb-1">
                {member.name}
              </h3>
              <p className="text-sm font-medium text-base-content/70">{member.role}</p>
              <div className="flex items-center gap-2 mt-2">
                <span className={`px-2.5 py-0.5 text-xs font-medium rounded-full bg-gradient-to-r ${member.color} text-white`}>
                  {member.team}
                </span>
              </div>
            </div>
          </div>

          {/* Bio */}
          <p className="text-sm text-base-content/60 leading-relaxed mb-4">
            {member.bio}
          </p>

          {/* Contributions */}
          <div className="mb-4">
            <p className="text-xs text-base-content/40 uppercase tracking-wider mb-2">Contributions</p>
            <p className="text-sm text-base-content/70">{member.contributions}</p>
          </div>

          {/* Tech Stack */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {member.tech.map((tech, i) => (
              <span 
                key={i}
                className="px-2.5 py-1 text-xs bg-base-200/80 text-base-content/70 rounded-lg font-medium"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-2 pt-4 border-t border-base-200">
            {member.github && (
              <motion.a
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                href={member.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm btn-circle bg-base-200 hover:bg-base-300 border-0"
              >
                <Github className="w-4 h-4" />
              </motion.a>
            )}
            {member.linkedin && (
              <motion.a
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm btn-circle bg-base-200 hover:bg-base-300 border-0"
              >
                <Linkedin className="w-4 h-4" />
              </motion.a>
            )}
            {!member.github && !member.linkedin && (
              <span className="text-xs text-base-content/40 italic">Project Mentor & Guide</span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default TeamMemberCard;
