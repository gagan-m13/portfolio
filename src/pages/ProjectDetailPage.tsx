import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiArrowLeft, FiGithub, FiExternalLink, FiCheck } from 'react-icons/fi';
import { PROJECTS } from '../constants/portfolioData';

export const ProjectDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  const project = PROJECTS.find((p) => p.id === id) || PROJECTS[0];

  return (
    <div className="min-h-screen pt-32 pb-24 bg-dark-bg text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Back navigation */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 text-xs font-semibold transition-all"
        >
          <FiArrowLeft className="w-4 h-4" />
          <span>Back to Portfolio</span>
        </Link>

        {/* Title Header */}
        <div className="space-y-3">
          <span className="text-xs font-mono font-semibold text-indigo-400 bg-indigo-500/10 px-3 py-1 rounded-full border border-indigo-500/20">
            {project.category}
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            {project.title}
          </h1>
          <p className="text-base sm:text-lg text-gray-300 font-medium">
            {project.subtitle}
          </p>
        </div>

        {/* Big Hero Image */}
        <div className="rounded-3xl overflow-hidden border border-white/10 shadow-2xl h-80 sm:h-96 w-full">
          <img
            src={project.thumbnail}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content body */}
        <div className="glass-card rounded-3xl p-8 space-y-6">
          <div>
            <h2 className="text-xl font-bold text-white mb-2">Project Overview</h2>
            <p className="text-gray-300 text-sm leading-relaxed">
              {project.fullDescription || project.description}
            </p>
          </div>

          {/* Key Features */}
          <div className="space-y-3">
            <h3 className="text-base font-bold text-white">Key Features</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.features.map((feat, i) => (
                <div key={i} className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-start gap-2 text-xs text-gray-300">
                  <FiCheck className="text-emerald-400 mt-0.5 flex-shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div className="space-y-3">
            <h3 className="text-base font-bold text-white">Technologies Used</h3>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 rounded-xl text-xs font-mono font-semibold bg-indigo-500/10 border border-indigo-500/20 text-indigo-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Metrics */}
          {project.metrics && (
            <div className="p-4 rounded-2xl bg-indigo-600/10 border border-indigo-500/30 text-indigo-300 text-xs font-mono">
              Performance & SLA: {project.metrics}
            </div>
          )}

          {/* Actions */}
          <div className="pt-4 flex flex-wrap gap-4 border-t border-white/10">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-xl bg-white/10 border border-white/10 text-white font-semibold text-xs flex items-center gap-2 hover:bg-white/20 transition-all"
            >
              <FiGithub className="w-4 h-4" />
              <span>View Source Code</span>
            </a>

            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold text-xs flex items-center gap-2 hover:scale-105 transition-all shadow-[0_0_15px_rgba(99,102,241,0.5)]"
            >
              <FiExternalLink className="w-4 h-4" />
              <span>Launch Production App</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
