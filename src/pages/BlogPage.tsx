import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowLeft, FiClock, FiBookOpen } from 'react-icons/fi';
import { BLOG_POSTS } from '../constants/portfolioData';

export const BlogPage: React.FC = () => {
  return (
    <div className="min-h-screen pt-32 pb-24 bg-dark-bg text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 text-xs font-semibold transition-all"
        >
          <FiArrowLeft className="w-4 h-4" />
          <span>Back to Portfolio</span>
        </Link>

        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold uppercase tracking-wider">
            <FiBookOpen />
            <span>Engineering Blog</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Articles & Technical Insights
          </h1>
          <p className="text-gray-400 text-base">
            Deep dives into React 19, Node.js internals, performance optimizations, and full-stack web architecture.
          </p>
        </div>

        <div className="space-y-6">
          {BLOG_POSTS.map((post) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card rounded-3xl p-6 sm:p-8 hover-glow group space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-gray-400">
                <span className="text-indigo-400 font-semibold">{post.publishedDate}</span>
                <span className="flex items-center gap-1">
                  <FiClock />
                  {post.readTime}
                </span>
              </div>

              <h2 className="text-xl sm:text-2xl font-bold text-white group-hover:text-indigo-300 transition-colors">
                {post.title}
              </h2>

              <p className="text-gray-300 text-sm leading-relaxed">
                {post.summary}
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-lg text-xs font-mono bg-white/5 border border-white/10 text-gray-300"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
};
