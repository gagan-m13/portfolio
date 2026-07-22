import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiUser, FiCode, FiBriefcase, FiMail, FiMoon, FiSun, FiFileText, FiGithub, FiCheck } from 'react-icons/fi';
import { PERSONAL_INFO } from '../constants/portfolioData';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  toggleTheme: () => void;
  theme: string;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  toggleTheme,
  theme,
}) => {
  const [query, setQuery] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          // Open handled by parent or state trigger
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const navigateTo = (id: string) => {
    onClose();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const copyEmailToClipboard = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const items = [
    { id: 'hero', title: 'Go to Hero Section', category: 'Navigation', icon: FiUser, action: () => navigateTo('hero') },
    { id: 'about', title: 'Go to About Me', category: 'Navigation', icon: FiUser, action: () => navigateTo('about') },
    { id: 'skills', title: 'Go to Skills', category: 'Navigation', icon: FiCode, action: () => navigateTo('skills') },
    { id: 'projects', title: 'Go to Featured Projects', category: 'Navigation', icon: FiBriefcase, action: () => navigateTo('projects') },
    { id: 'experience', title: 'Go to Experience', category: 'Navigation', icon: FiBriefcase, action: () => navigateTo('experience') },
    { id: 'github', title: 'Go to GitHub Section', category: 'Navigation', icon: FiGithub, action: () => navigateTo('github') },
    { id: 'contact', title: 'Go to Contact', category: 'Navigation', icon: FiMail, action: () => navigateTo('contact') },
    { id: 'theme', title: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`, category: 'Actions', icon: theme === 'dark' ? FiSun : FiMoon, action: () => { toggleTheme(); onClose(); } },
    { id: 'email', title: copiedEmail ? 'Email Copied!' : `Copy Email (${PERSONAL_INFO.email})`, category: 'Actions', icon: copiedEmail ? FiCheck : FiMail, action: copyEmailToClipboard },
    { id: 'resume', title: 'Download Resume (PDF)', category: 'Actions', icon: FiFileText, action: () => { window.open(PERSONAL_INFO.resumeUrl, '_blank'); onClose(); } },
  ];

  const filteredItems = items.filter(item =>
    item.title.toLowerCase().includes(query.toLowerCase()) ||
    item.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[9999] flex items-start justify-center pt-20 px-4 bg-black/70 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          transition={{ duration: 0.15 }}
          className="w-full max-w-xl bg-[#111726] border border-white/10 rounded-2xl shadow-2xl overflow-hidden glass-card"
        >
          {/* Search Header */}
          <div className="flex items-center px-4 py-3 border-b border-white/10">
            <FiSearch className="text-indigo-400 w-5 h-5 mr-3" />
            <input
              type="text"
              autoFocus
              placeholder="Type a command or search..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-transparent text-gray-100 placeholder-gray-500 focus:outline-none text-base"
            />
            <kbd className="hidden sm:inline-block px-2 py-0.5 text-xs text-gray-400 bg-white/5 border border-white/10 rounded">
              ESC
            </kbd>
          </div>

          {/* List Content */}
          <div className="max-h-80 overflow-y-auto p-2 space-y-1">
            {filteredItems.length === 0 ? (
              <div className="p-6 text-center text-gray-400 text-sm">
                No matching results found for "{query}"
              </div>
            ) : (
              filteredItems.map((item) => {
                const IconComponent = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={item.action}
                    className="w-full flex items-center justify-between px-4 py-3 rounded-xl hover:bg-indigo-500/10 hover:border hover:border-indigo-500/20 text-left group transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-white/5 text-indigo-400 group-hover:bg-indigo-500/20 transition-colors">
                        <IconComponent className="w-4 h-4" />
                      </div>
                      <span className="text-sm font-medium text-gray-200 group-hover:text-white">
                        {item.title}
                      </span>
                    </div>
                    <span className="text-xs text-gray-500 group-hover:text-indigo-300">
                      {item.category}
                    </span>
                  </button>
                );
              })
            )}
          </div>

          {/* Footer Helper */}
          <div className="px-4 py-2 bg-black/30 border-t border-white/5 flex items-center justify-between text-xs text-gray-500">
            <span>Navigation Shortcut</span>
            <div className="flex items-center gap-2">
              <span>Press <kbd className="px-1.5 py-0.5 bg-white/10 rounded text-gray-300">Ctrl + K</kbd> anytime</span>
            </div>
          </div>
        </motion.div>

        {/* Backdrop click dismiss */}
        <div className="absolute inset-0 -z-10" onClick={onClose} />
      </div>
    </AnimatePresence>
  );
};
