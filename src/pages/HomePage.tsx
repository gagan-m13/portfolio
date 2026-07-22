import React from 'react';
import { Hero } from '../sections/Hero';
import { About } from '../sections/About';
import { Skills } from '../sections/Skills';
import { FeaturedProjects } from '../sections/FeaturedProjects';
import { Experience } from '../sections/Experience';
import { Achievements } from '../sections/Achievements';
import { GitHubSection } from '../sections/GitHubSection';
import { Contact } from '../sections/Contact';

export const HomePage: React.FC = () => {
  return (
    <main className="relative">
      <Hero />
      <About />
      <Skills />
      <FeaturedProjects />
      <Experience />
      <Achievements />
      <GitHubSection />
      <Contact />
    </main>
  );
};
