import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink, FiCheck, FiX, FiInfo } from 'react-icons/fi';
import { SectionHeading } from '../components/ui/SectionHeading';
import { PROJECTS } from '../constants/portfolioData';
import type { Project } from '../types';

const CATEGORIES = ['All', 'Full Stack', 'Frontend', 'Backend'];

export const FeaturedProjects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedModalProject, setSelectedModalProject] = useState<Project | null>(null);

  const filteredProjects = activeCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-dark-bg/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Featured Projects"
          title="Architected & Built For Real Impact"
          subtitle="Explore selected full-stack web applications featuring modern React interfaces, Node.js microservices, and production deployment."
        />

        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                activeCategory === cat
                  ? 'bg-indigo-600 text-white shadow-[0_0_15px_rgba(99,102,241,0.4)] border border-indigo-400'
                  : 'bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project: Project, idx: number) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-card rounded-3xl overflow-hidden hover-glow group flex flex-col justify-between"
              >
                <div>
                  {/* Thumbnail Image Container */}
                  <div className="relative h-60 sm:h-72 w-full overflow-hidden bg-dark-card border-b border-white/10">
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/90 via-dark-bg/30 to-transparent" />

                    {/* Category Badge */}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-indigo-600/80 border border-indigo-400/50 text-white backdrop-blur-md">
                        {project.category}
                      </span>
                    </div>

                    {/* Featured Star Pill */}
                    {project.featured && (
                      <div className="absolute top-4 right-4">
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 backdrop-blur-md">
                          ★ Featured
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Card Content Body */}
                  <div className="p-6 space-y-4">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-indigo-300 transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs font-medium text-indigo-400 mt-1">
                        {project.subtitle}
                      </p>
                    </div>

                    <p className="text-gray-300 text-sm leading-relaxed">
                      {project.description}
                    </p>

                    {/* Features Bullet List */}
                    <div className="space-y-1.5 pt-2">
                      {project.features.slice(0, 3).map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-center gap-2 text-xs text-gray-400">
                          <FiCheck className="text-indigo-400 flex-shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech Stack Badges */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-lg text-[11px] font-mono font-medium bg-white/5 border border-white/10 text-indigo-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Buttons */}
                <div className="p-6 pt-0 flex flex-wrap items-center justify-between gap-3 border-t border-white/5 mt-4">
                  <div className="flex items-center gap-2">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 text-xs font-semibold flex items-center gap-2 transition-all"
                    >
                      <FiGithub className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </a>

                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-2 rounded-xl bg-indigo-600/30 border border-indigo-500/40 text-indigo-300 hover:bg-indigo-600/50 hover:text-white text-xs font-semibold flex items-center gap-2 transition-all"
                    >
                      <FiExternalLink className="w-3.5 h-3.5" />
                      <span>Live Demo</span>
                    </a>
                  </div>

                  <button
                    onClick={() => setSelectedModalProject(project)}
                    className="px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-gray-400 hover:text-indigo-300 text-xs font-semibold flex items-center gap-1.5 transition-all"
                  >
                    <FiInfo className="w-3.5 h-3.5" />
                    <span>Case Study</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {selectedModalProject && (
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="w-full max-w-3xl max-h-[90vh] overflow-y-auto glass-card rounded-3xl p-6 sm:p-8 space-y-6 relative border border-white/15 shadow-2xl"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedModalProject(null)}
                className="absolute top-6 right-6 p-2 rounded-xl bg-white/10 text-gray-300 hover:text-white hover:bg-white/20 transition-all"
              >
                <FiX className="w-5 h-5" />
              </button>

              <div>
                <span className="text-xs font-mono font-semibold text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
                  Case Study & Architecture
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
                  {selectedModalProject.title}
                </h2>
                <p className="text-sm text-gray-400 mt-1">
                  {selectedModalProject.subtitle}
                </p>
              </div>

              <img
                src={selectedModalProject.thumbnail}
                alt={selectedModalProject.title}
                className="w-full h-64 object-cover rounded-2xl border border-white/10"
              />

              <div className="space-y-4">
                <h4 className="text-base font-bold text-white">Full Overview</h4>
                <p className="text-sm text-gray-300 leading-relaxed">
                  {selectedModalProject.fullDescription || selectedModalProject.description}
                </p>

                {selectedModalProject.architectureHighlights && (
                  <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 space-y-2">
                    <h5 className="text-xs font-bold text-indigo-300 uppercase tracking-wider">
                      Architectural Highlights
                    </h5>
                    <ul className="space-y-1 text-xs text-gray-300 list-disc list-inside">
                      {selectedModalProject.architectureHighlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedModalProject.metrics && (
                  <div className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-3.5 py-2 rounded-xl border border-emerald-500/20">
                    Metrics: {selectedModalProject.metrics}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                <a
                  href={selectedModalProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-white/10 border border-white/10 text-white font-semibold text-xs flex items-center gap-2 hover:bg-white/20 transition-all"
                >
                  <FiGithub />
                  <span>View Repository</span>
                </a>

                <a
                  href={selectedModalProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 border border-indigo-400 text-white font-semibold text-xs flex items-center gap-2 hover:bg-indigo-500 transition-all shadow-[0_0_15px_rgba(99,102,241,0.5)]"
                >
                  <FiExternalLink />
                  <span>Launch Live App</span>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
