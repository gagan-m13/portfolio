import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHome, FiAlertOctagon } from 'react-icons/fi';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-bg text-white px-4 relative overflow-hidden">
      <div className="bg-mesh-blob-1 top-1/4 left-1/4" />

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="glass-card rounded-3xl p-10 max-w-md w-full text-center space-y-6 border border-white/10 shadow-2xl relative z-10"
      >
        <div className="w-16 h-16 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 flex items-center justify-center text-3xl mx-auto shadow-[0_0_20px_rgba(244,63,94,0.3)]">
          <FiAlertOctagon />
        </div>

        <div>
          <span className="text-6xl font-extrabold font-mono text-gradient-primary">
            404
          </span>
          <h1 className="text-2xl font-bold text-white mt-2">
            Page Not Found
          </h1>
          <p className="text-sm text-gray-400 mt-2 leading-relaxed">
            The page or route you are looking for does not exist or has been moved.
          </p>
        </div>

        <Link
          to="/"
          className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold text-sm shadow-[0_0_20px_rgba(99,102,241,0.4)] hover:shadow-[0_0_30px_rgba(99,102,241,0.7)] transition-all"
        >
          <FiHome className="w-4 h-4" />
          <span>Return To Portfolio</span>
        </Link>
      </motion.div>
    </div>
  );
};
