import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiDownload, FiArrowDown, FiGithub, FiLinkedin, FiMail, FiCode, FiLayers, FiCpu } from 'react-icons/fi';
import { PERSONAL_INFO } from '../constants/portfolioData';

export const Hero: React.FC = () => {
  const [titleIndex, setTitleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const titles = PERSONAL_INFO.typingTitles;

  useEffect(() => {
    const targetTitle = titles[titleIndex];
    const typingSpeed = isDeleting ? 40 : 80;

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setCurrentText(targetTitle.substring(0, currentText.length + 1));
        if (currentText === targetTitle) {
          setTimeout(() => setIsDeleting(true), 1800);
        }
      } else {
        setCurrentText(targetTitle.substring(0, currentText.length - 1));
        if (currentText === '') {
          setIsDeleting(false);
          setTitleIndex((prev) => (prev + 1) % titles.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, titleIndex, titles]);

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden">
      {/* Radial ambient glow background blobs */}
      <div className="bg-mesh-blob-1 -top-20 -left-20" />
      <div className="bg-mesh-blob-2 bottom-10 right-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

          {/* Left Text & CTA column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            {/* Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>Available for Full-time Roles & Internships</span>
            </div>

            {/* Main Headline */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight">
                Hi, I'm <span className="text-gradient-primary">{PERSONAL_INFO.name}</span>
              </h1>

              <div className="h-12 sm:h-16 flex items-center">
                <span className="text-2xl sm:text-4xl font-bold text-gray-300">
                  I am a{' '}
                  <span className="text-indigo-400 font-mono underline decoration-indigo-500/40 decoration-wavy">
                    {currentText}
                  </span>
                  <span className="animate-pulse text-indigo-400 font-mono">|</span>
                </span>
              </div>
            </div>

            {/* Bio intro paragraph */}
            <p className="text-gray-300 text-base sm:text-lg max-w-2xl font-normal leading-relaxed">
              {PERSONAL_INFO.bioIntro}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={scrollToProjects}
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-700 text-white font-semibold text-sm shadow-[0_0_20px_rgba(99,102,241,0.4)] hover:shadow-[0_0_30px_rgba(99,102,241,0.7)] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2 group"
              >
                <span>View Projects</span>
                <FiArrowDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
              </button>

              <a
                href={PERSONAL_INFO.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3.5 rounded-xl bg-white/5 border border-white/10 text-gray-200 hover:text-white font-semibold text-sm hover:bg-white/10 hover:border-white/20 transition-all flex items-center gap-2"
              >
                <FiDownload className="w-4 h-4 text-indigo-400" />
                <span>Download Resume</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="pt-4 flex items-center gap-4 text-gray-400 text-sm">
              <span className="text-xs uppercase tracking-wider text-gray-500 font-mono">Connect:</span>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-white/5 border border-white/10 hover:text-white hover:bg-indigo-500/20 hover:border-indigo-500/30 transition-all group"
                aria-label="GitHub"
              >
                <FiGithub className="w-5 h-5 text-gray-300 group-hover:text-indigo-300" />
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl bg-white/5 border border-white/10 hover:text-white hover:bg-indigo-500/20 hover:border-indigo-500/30 transition-all group"
                aria-label="LinkedIn"
              >
                <FiLinkedin className="w-5 h-5 text-gray-300 group-hover:text-indigo-300" />
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="p-3 rounded-xl bg-white/5 border border-white/10 hover:text-white hover:bg-indigo-500/20 hover:border-indigo-500/30 transition-all group"
                aria-label="Email"
              >
                <FiMail className="w-5 h-5 text-gray-300 group-hover:text-indigo-300" />
              </a>
            </div>
          </motion.div>

          {/* Right Profile Avatar Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 flex justify-center relative"
          >
            {/* Animated Glowing Outer Ring */}
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96">
              <div className="glowing-border-wrapper w-full h-full rounded-full shadow-[0_0_50px_rgba(99,102,241,0.3)]">
                <div className="w-full h-full rounded-full overflow-hidden border-4 border-dark-bg bg-dark-card relative">
                  <img
                    src={PERSONAL_INFO.avatarUrl}
                    alt={PERSONAL_INFO.name}
                    className="w-full h-full object-cover filter brightness-95 hover:scale-105 transition-transform duration-500"
                  />
                  {/* Glass overlay gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/80 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Floating Tech Badges around avatar */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -left-4 px-3.5 py-2 rounded-2xl glass-card text-xs font-semibold text-indigo-300 flex items-center gap-2 border border-indigo-500/30 shadow-lg"
              >
                <FiCode className="text-indigo-400" />
                <span>React 19</span>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -bottom-2 -right-4 px-3.5 py-2 rounded-2xl glass-card text-xs font-semibold text-emerald-300 flex items-center gap-2 border border-emerald-500/30 shadow-lg"
              >
                <FiCpu className="text-emerald-400" />
                <span>Node.js & Express</span>
              </motion.div>

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
                className="absolute top-1/2 -right-8 px-3.5 py-2 rounded-2xl glass-card text-xs font-semibold text-cyan-300 flex items-center gap-2 border border-cyan-500/30 shadow-lg"
              >
                <FiLayers className="text-cyan-400" />
                <span>Full Stack Architecture</span>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
