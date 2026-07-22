import React from 'react';
import { motion } from 'framer-motion';
import { FiUsers, FiCalendar, FiMapPin, FiCheckCircle } from 'react-icons/fi';
import { SectionHeading } from '../components/ui/SectionHeading';
import { GlassCard } from '../components/ui/GlassCard';
import { EXPERIENCES } from '../constants/portfolioData';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Leadership & Initiatives"
          title="Campus Leadership & Technical Roles"
          subtitle="Hackathon organization, Google Student Ambassador workshops, and computer science department coordination at U.B.D.T. College of Engineering."
        />

        <div className="space-y-8 max-w-4xl mx-auto">
          {EXPERIENCES.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <GlassCard className="p-6 sm:p-8 space-y-6">
                {/* Top Bar: Role & Organization */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-4">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 text-indigo-400 text-xl shadow-[0_0_12px_rgba(99,102,241,0.3)]">
                      <FiUsers />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-xl font-bold text-white">
                          {exp.role}
                        </h3>
                        <span className="text-xs font-mono font-semibold text-indigo-400 bg-indigo-500/10 px-2.5 py-0.5 rounded-full border border-indigo-500/20">
                          {exp.type}
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-gray-300 mt-0.5">
                        {exp.company}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap sm:flex-col items-start sm:items-end gap-2 text-xs text-gray-400 font-mono">
                    <div className="flex items-center gap-1.5 bg-white/5 px-3 py-1 rounded-lg border border-white/10">
                      <FiCalendar className="text-indigo-400" />
                      <span>{exp.period}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-gray-400">
                      <FiMapPin className="text-indigo-400" />
                      <span>{exp.location}</span>
                    </div>
                  </div>
                </div>

                {/* Description bullet list */}
                <ul className="space-y-2.5">
                  {exp.description.map((desc, dIdx) => (
                    <li key={dIdx} className="flex items-start gap-3 text-sm text-gray-300 leading-relaxed">
                      <FiCheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span>{desc}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech & Initiative badges */}
                <div className="pt-2 flex flex-wrap gap-2">
                  {exp.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono font-medium bg-indigo-500/10 border border-indigo-500/20 text-indigo-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
