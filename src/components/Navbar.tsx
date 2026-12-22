import React, { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { Theme } from '../hooks/useTheme';

interface NavbarProps {
  theme: Theme;
  onToggleTheme: () => void;
  activeSection: string;
}

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'internship', label: 'Internship' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
] as const;

export const Navbar: React.FC<NavbarProps> = ({ theme, onToggleTheme, activeSection }) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header className={`site-nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="portfolio-container h-full flex items-center justify-between gap-4">
        <a
          href="#home"
          className="font-display font-bold text-[1.35rem] tracking-[-0.03em] text-[var(--heading)] shrink-0"
          aria-label="Salla Renuka — Back to top"
        >
          {PROFILE.initials}
          <span className="text-[var(--accent-electric)]">.</span>
        </a>

        <nav aria-label="Primary Navigation">
          <ul className="nav-desktop">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            type="button"
            className={`icon-btn nav-burger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobileNav"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* Mobile & tablet slide-out drawer */}
      <div
        id="mobileNav"
        className={`min-[1041px]:hidden fixed top-[var(--nav-h)] right-0 w-[min(290px,82vw)] h-[calc(100vh-var(--nav-h))] bg-[var(--bg)] border-l border-[var(--border)] p-8 backdrop-blur-xl transition-transform duration-300 ${
          menuOpen ? 'translate-x-0 visible' : 'translate-x-full invisible'
        }`}
      >
        <ul className="flex flex-col gap-5">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`nav-link text-[1.02rem] ${
                  activeSection === item.id ? 'active' : ''
                }`}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
};
