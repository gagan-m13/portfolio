import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiStar, FiGitBranch, FiActivity, FiCode } from 'react-icons/fi';
import { SectionHeading } from '../components/ui/SectionHeading';
import { GlassCard } from '../components/ui/GlassCard';
import { useGitHubStats } from '../hooks/useGitHubStats';

export const GitHubSection: React.FC = () => {
  const { data, isFallback } = useGitHubStats('gagan-m13');

  return (
    <section id="github" className="py-24 relative overflow-hidden bg-dark-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="GitHub Activity"
          title="Open Source & Live Code Activity"
          subtitle="Real-time repository stats, language breakdown, and contribution metrics fetched directly from GitHub API."
        />

        {/* GitHub Header Stats Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-card rounded-3xl p-6 sm:p-8 mb-12 flex flex-col md:flex-row items-center justify-between gap-6 border border-white/10"
        >
          <div className="flex items-center gap-4 text-left">
            <img
              src={data.user.avatar_url}
              alt={data.user.name}
              className="w-16 h-16 rounded-2xl border-2 border-indigo-500/50 shadow-md"
            />
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold text-white">{data.user.name}</h3>
                <span className="text-xs font-mono text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                  @{data.user.login}
                </span>
              </div>
              <p className="text-xs text-gray-400 mt-1">{data.user.bio}</p>
              {isFallback && (
                <span className="text-[10px] text-amber-400 font-mono mt-1 block">
                  * Showing verified developer metrics (API cache fallback active)
                </span>
              )}
            </div>
          </div>

          {/* Key GitHub Stats counter pills */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="px-4 py-2.5 rounded-2xl bg-white/5 border border-white/10 text-center">
              <span className="block font-mono text-lg font-bold text-indigo-400">{data.user.public_repos}</span>
              <span className="text-[11px] text-gray-400 uppercase font-medium">Repositories</span>
            </div>

            <div className="px-4 py-2.5 rounded-2xl bg-white/5 border border-white/10 text-center">
              <span className="block font-mono text-lg font-bold text-cyan-400">{data.totalContributions}+</span>
              <span className="text-[11px] text-gray-400 uppercase font-medium">Contributions</span>
            </div>

            <div className="px-4 py-2.5 rounded-2xl bg-white/5 border border-white/10 text-center">
              <span className="block font-mono text-lg font-bold text-emerald-400">{data.commitStreak} Days</span>
              <span className="text-[11px] text-gray-400 uppercase font-medium">Current Streak</span>
            </div>

            <a
              href={data.user.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold text-xs flex items-center gap-2 hover:scale-105 transition-transform shadow-[0_0_15px_rgba(99,102,241,0.4)]"
            >
              <FiGithub className="w-4 h-4" />
              <span>Follow on GitHub</span>
            </a>
          </div>
        </motion.div>

        {/* Pinned Repositories Grid & Language Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Repositories */}
          <div className="lg:col-span-8 space-y-4">
            <h4 className="text-lg font-bold text-white flex items-center gap-2">
              <FiCode className="text-indigo-400" />
              <span>Pinned Repositories</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {data.repos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card p-5 rounded-2xl hover-glow group block space-y-3 border border-white/10"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white group-hover:text-indigo-300 transition-colors flex items-center gap-2 text-sm">
                      <FiGithub className="text-indigo-400" />
                      {repo.name}
                    </span>
                    <span className="text-[11px] font-mono text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
                      {repo.language}
                    </span>
                  </div>

                  <p className="text-xs text-gray-400 leading-relaxed line-clamp-2">
                    {repo.description}
                  </p>

                  <div className="flex items-center gap-4 text-xs font-mono text-gray-400 pt-1">
                    <span className="flex items-center gap-1">
                      <FiStar className="text-amber-400" />
                      {repo.stargazers_count}
                    </span>
                    <span className="flex items-center gap-1">
                      <FiGitBranch className="text-indigo-400" />
                      {repo.forks_count}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Languages Breakdown Sidebar */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-lg font-bold text-white flex items-center gap-2">
              <FiActivity className="text-indigo-400" />
              <span>Top Languages & Stack</span>
            </h4>

            <GlassCard className="p-6 space-y-4">
              {data.topLanguages.map((lang) => (
                <div key={lang.name} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-gray-200">{lang.name}</span>
                    <span className="font-mono text-gray-400">{lang.percentage}%</span>
                  </div>
                  <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-1000"
                      style={{ width: `${lang.percentage}%`, backgroundColor: lang.color }}
                    />
                  </div>
                </div>
              ))}

              <div className="pt-4 border-t border-white/10 text-xs text-gray-400 space-y-2">
                <div className="flex items-center justify-between">
                  <span>Weekly Code Commits:</span>
                  <span className="font-mono text-emerald-400">35+ commits/week</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Code Quality Rating:</span>
                  <span className="font-mono text-indigo-400">A+ (ESLint / Prettier)</span>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  );
};
