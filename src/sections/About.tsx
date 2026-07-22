import React from 'react';
import { motion } from 'framer-motion';
import { FiBookOpen, FiCode, FiServer, FiCpu, FiAward } from 'react-icons/fi';
import { SectionHeading } from '../components/ui/SectionHeading';
import { GlassCard } from '../components/ui/GlassCard';
import { PERSONAL_INFO } from '../constants/portfolioData';

const TIMELINE = [
  {
    year: '2026 - Present',
    title: 'Final Year CSE & Internship',
    institution: 'Visvesvaraya Technological University (VTU)',
    description: 'Specializing in distributed systems, backend APIs, and React frontend performance. Engineering production-ready features during internship.',
    icon: FiServer,
  },
  {
    year: '2025',
    title: 'Full Stack Development & Independent Projects',
    institution: 'Independent Projects',
    description: 'Built high-scale MERN projects, learned TypeScript, Docker containerization, and projects with custom UI design systems.',
    icon: FiCode,
  },
  {
    year: '2024',
    title: 'CS Core Fundamentals & DSA',
    institution: 'Engineering Curriculum',
    description: 'Mastered Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems (MySQL/MongoDB), and OS concepts.',
    icon: FiBookOpen,
  },
  {
    year: '2023',
    title: 'Started CSE Engineering at UBDT Davanagere',
    institution: 'U.B.D.T. College of Engineering, Davanagere',
    description: 'Wrote first HTML/CSS/JavaScript code, developed interactive web tools, and fell in love with software architecture.',
    icon: FiCpu,
  },
];

const HIGHLIGHT_CARDS = [
  {
    title: 'Final Year CSE Student',
    desc: 'Pursuing Bachelor of Engineering in Computer Science with strong CS core foundation.',
    icon: FiBookOpen,
    color: 'from-indigo-500 to-violet-500',
  },
  {
    title: 'Full Stack Developer',
    desc: 'Crafting end-to-end applications from database schemas to polished frontend UI.',
    icon: FiCode,
    color: 'from-violet-500 to-cyan-500',
  },
  {
    title: 'Scalable Web Architect',
    desc: 'Passionate about microservices, clean RESTful APIs, and cloud infrastructure.',
    icon: FiServer,
    color: 'from-cyan-500 to-emerald-500',
  },
  {
    title: 'React & Node.js Enthusiast',
    desc: 'Leveraging asynchronous JavaScript runtimes and modern component state hooks.',
    icon: FiCpu,
    color: 'from-emerald-500 to-indigo-500',
  },
];

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-dark-bg/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="About Me"
          title="Engineering Solutions With Passion & Precision"
          subtitle="A glimpse into my background, technical focus, and continuous learning journey."
        />

        {/* Highlight Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {HIGHLIGHT_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
              >
                <GlassCard className="h-full flex flex-col justify-between">
                  <div className="space-y-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${card.color} flex items-center justify-center text-white text-xl shadow-lg`}>
                      <Icon />
                    </div>
                    <h3 className="text-lg font-bold text-white tracking-tight">
                      {card.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>

        {/* Detailed Bio & Timeline Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Detailed Biography Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6"
          >
            <h3 className="text-2xl font-bold text-white tracking-tight">
              Driven by curiosity, grounded in computer science principles.
            </h3>
            <p className="text-gray-300 text-base leading-relaxed">
              {PERSONAL_INFO.fullBio}
            </p>
            <p className="text-gray-400 text-sm leading-relaxed">
              I believe that great software comes from the intersection of thoughtful UI design, robust backend systems, and clean, maintainable code. When I'm not writing code, I love solving algorithmic problems, writing tech articles, and contributing to open-source developer tools.
            </p>

            <div className="p-5 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 space-y-2">
              <div className="flex items-center gap-2 text-indigo-300 font-semibold text-sm">
                <FiAward className="text-indigo-400" />
                <span>Primary Engineering Focus</span>
              </div>
              <p className="text-xs text-gray-300">
                Full Stack Web Development • Backend Engineering • REST APIs • React 19 • Node.js Ecosystem • Database Architecture
              </p>
            </div>
          </motion.div>

          {/* Vertical Learning Journey Timeline */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-indigo-400" />
              <span>Learning Journey & Milestones</span>
            </h3>

            <div className="relative border-l border-white/10 pl-6 space-y-8 ml-3">
              {TIMELINE.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div key={idx} className="relative group">
                    {/* Timeline Node Icon */}
                    <div className="absolute -left-[35px] top-0 w-8 h-8 rounded-full bg-[#111726] border border-indigo-500/40 text-indigo-400 flex items-center justify-center text-sm shadow-[0_0_10px_rgba(99,102,241,0.3)] group-hover:scale-110 group-hover:border-indigo-400 transition-all">
                      <Icon />
                    </div>

                    <div className="space-y-1">
                      <span className="text-xs font-mono font-semibold text-indigo-400 bg-indigo-500/10 px-2.5 py-0.5 rounded-full border border-indigo-500/20">
                        {item.year}
                      </span>
                      <h4 className="text-base font-bold text-white pt-1">
                        {item.title}
                      </h4>
                      <p className="text-xs font-medium text-gray-400">
                        {item.institution}
                      </p>
                      <p className="text-sm text-gray-400 pt-1 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
