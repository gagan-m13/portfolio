import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CommandPalette } from './components/CommandPalette';
import { AnimatedCursor } from './components/AnimatedCursor';
import { ReadingProgressBar } from './components/ReadingProgressBar';
import { useTheme } from './hooks/useTheme';
import { HomePage } from './pages/HomePage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { BlogPage } from './pages/BlogPage';
import { NotFoundPage } from './pages/NotFoundPage';

export const App: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);

  return (
    <Router>
      <div className="relative min-h-screen bg-dark-bg text-dark-text selection:bg-indigo-500/30 selection:text-indigo-300">
        {/* Scroll Reading Progress Bar */}
        <ReadingProgressBar />

        {/* Custom Animated Cursor */}
        <AnimatedCursor />

        {/* Command Palette Modal (Ctrl + K) */}
        <CommandPalette
          isOpen={isCommandPaletteOpen}
          onClose={() => setIsCommandPaletteOpen(false)}
          toggleTheme={toggleTheme}
          theme={theme}
        />

        {/* Top Navbar */}
        <Navbar
          theme={theme}
          toggleTheme={toggleTheme}
          onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
        />

        {/* Page Routes */}
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/project/:id" element={<ProjectDetailPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>

        {/* Footer */}
        <Footer />
      </div>
    </Router>
  );
};

export default App;
