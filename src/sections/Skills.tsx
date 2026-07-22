import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  SiReact, SiTypescript, SiJavascript, SiTailwindcss, SiHtml5, SiCss, SiBootstrap,
  SiNodedotjs, SiExpress, SiMongodb, SiMysql, SiGit, SiGithub, SiDocker,
  SiPostman, SiFigma, SiLeetcode, SiCplusplus
} from 'react-icons/si';
import { FiCode, FiCheckCircle, FiCpu } from 'react-icons/fi';
import { SectionHeading } from '../components/ui/SectionHeading';
import { SKILLS } from '../constants/portfolioData';
import type { SkillItem } from '../types';

const CATEGORIES = ['All', 'Frontend', 'Backend', 'Database', 'Tools', 'Core CS'] as const;

// Icon resolver map
const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  SiReact, SiTypescript, SiJavascript, SiTailwindcss, SiHtml5, SiCss3: SiCss, SiCss, SiBootstrap,
  SiNodedotjs, SiExpress, SiMongodb, SiMysql, SiGit, SiGithub, SiDocker,
  SiVisualstudiocode: FiCode, SiPostman, SiFigma, SiLeetcode, SiCplusplus, SiBrainly: FiCpu
};

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filteredSkills = activeCategory === 'All'
    ? SKILLS
    : SKILLS.filter(s => s.category === activeCategory);

  return (
    <section id="skills" className="py-24 relative overflow-hidden bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Skills & Technologies"
          title="Technical Stack & Engineering Capabilities"
          subtitle="A comprehensive overview of technologies, frameworks, and core CS fundamentals I work with daily."
        />

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-[0_0_15px_rgba(99,102,241,0.4)] border border-indigo-400'
                    : 'bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Skills Cards Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredSkills.map((skill: SkillItem, idx: number) => {
              const IconComponent = ICON_MAP[skill.iconName] || FiCode;
              return (
                <motion.div
                  key={skill.name}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  className="glass-card rounded-2xl p-5 hover-glow group transition-all"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 group-hover:scale-110 group-hover:bg-indigo-600/20 transition-all">
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-white group-hover:text-indigo-300 transition-colors">
                          {skill.name}
                        </h3>
                        <span className="text-xs text-gray-400 font-mono">
                          {skill.category}
                        </span>
                      </div>
                    </div>

                    <span className="text-xs font-mono font-bold text-indigo-400 bg-indigo-500/10 px-2.5 py-1 rounded-full border border-indigo-500/20">
                      {skill.level}%
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden mb-3">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                      className="h-full bg-gradient-to-r from-indigo-500 via-violet-500 to-cyan-400 rounded-full"
                    />
                  </div>

                  <p className="text-xs text-gray-400 leading-normal flex items-center gap-1.5">
                    <FiCheckCircle className="text-emerald-400 w-3.5 h-3.5 flex-shrink-0" />
                    <span>{skill.proficiencyText}</span>
                  </p>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
