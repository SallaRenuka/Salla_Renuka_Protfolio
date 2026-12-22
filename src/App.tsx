import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Internship } from './components/Internship';
import { Education } from './components/Education';
import { Projects } from './components/Projects';
import { Certifications } from './components/Certifications';
import { Achievements } from './components/Achievements';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { useTheme } from './hooks/useTheme';
import {
  useActiveSection,
  useRevealOnScroll,
  useScrollProgress,
} from './hooks/useScrollEffects';

const SECTION_IDS = [
  'home',
  'about',
  'skills',
  'internship',
  'education',
  'projects',
  'certifications',
  'achievements',
  'contact',
] as const;

export const App: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const progressRef = useScrollProgress();
  const activeSection = useActiveSection(SECTION_IDS);
  useRevealOnScroll();

  return (
    <>
      <div ref={progressRef} className="scroll-progress" aria-hidden="true" />
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        activeSection={activeSection}
      />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Skills />
        <Internship />
        <Education />
        <Projects />
        <Certifications />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </>
  );
};

export default App;
