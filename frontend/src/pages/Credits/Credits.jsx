// Credits.jsx - Refactored to use components
import React from "react";
import { motion } from "framer-motion";
import {
  HeroSection,
  TeamMemberCard,
  ProjectJourney,
  TechStack,
  FooterCard,
} from "./components";
import {
  teamMembers,
  projectStats,
  technologies,
  milestones,
} from "./data/creditsData";

export default function Credits() {
  return (
    <div className="min-h-screen bg-base-200">
      {/* Hero Section with Stats */}
      <HeroSection projectStats={projectStats} />

      {/* Team Section */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-base-content mb-3">Our Team</h2>
          <p className="text-base-content/60 max-w-lg mx-auto">
            Four individuals, one vision — to create an exceptional platform for our alumni community.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {teamMembers.map((member, index) => (
            <TeamMemberCard key={member.id} member={member} index={index} />
          ))}
        </div>

        {/* Project Journey */}
        <ProjectJourney milestones={milestones} />

        {/* Technologies Section */}
        <TechStack technologies={technologies} />

        {/* Footer Card */}
        <FooterCard teamMembers={teamMembers} />

        {/* Copyright */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-xs text-base-content/40 mt-8"
        >
          © {new Date().getFullYear()} Alumni Connect Platform. All rights reserved.
        </motion.p>
      </div>
    </div>
  );
}
