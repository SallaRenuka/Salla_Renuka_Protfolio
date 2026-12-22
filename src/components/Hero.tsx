import React, { useRef } from 'react';
import { ArrowRight, BrainCircuit, Download, Mail, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './Icons';
import { NeuralCanvas } from './NeuralCanvas';

export const Hero: React.FC = () => {
  const heroRef = useRef<HTMLElement>(null);

  return (
    <section className="hero-section ai-grid-bg" id="home" ref={heroRef}>
      <div className="hero-orb hero-orb--primary" aria-hidden="true" />
      <div className="hero-orb hero-orb--electric" aria-hidden="true" />
      <NeuralCanvas hostRef={heroRef} />

      <div className="portfolio-container relative z-[1] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left: Editorial headline & CTAs */}
        <div className="lg:col-span-7">
          <p
            className="inline-flex items-center gap-2 font-mono text-[0.7rem] sm:text-[0.78rem] font-medium text-[var(--accent-electric)] bg-[var(--electric-soft)] border border-[var(--border-accent)] px-3 sm:px-3.5 py-1.5 rounded-2xl sm:rounded-full mb-6 hero-anim"
            style={{ ['--d' as string]: '0.08s' }}
          >
            <span className="pulse-dot" aria-hidden="true" />
            {PROFILE.eyebrow}
          </p>

          <h1 className="font-display text-[clamp(2.8rem,7vw,4.85rem)] font-bold leading-[1.03] tracking-[-0.035em]">
            <span className="hero-word mr-3 sm:mr-4">
              <span className="gradient-text" style={{ ['--d' as string]: '0.2s' }}>
                {PROFILE.firstName}
              </span>
            </span>
            <span className="hero-word">
              <span className="gradient-text" style={{ ['--d' as string]: '0.32s' }}>
                {PROFILE.lastName}
              </span>
            </span>
          </h1>

          <p
            className="font-display text-[clamp(1.06rem,2.1vw,1.34rem)] font-medium text-[var(--heading)] mt-4 tracking-[-0.01em] hero-anim"
            style={{ ['--d' as string]: '0.46s' }}
          >
            {PROFILE.roleLine}
          </p>

          <p
            className="max-w-[600px] text-[var(--muted)] mt-5 mb-8 text-[1rem] sm:text-[1.04rem] leading-[1.72] hero-anim"
            style={{ ['--d' as string]: '0.62s' }}
          >
            {PROFILE.heroIntro}
          </p>

          <div
            className="flex flex-wrap gap-3 hero-anim"
            style={{ ['--d' as string]: '0.78s' }}
          >
            <a href="#projects" className="btn btn--primary">
              View Projects
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a
              href={PROFILE.resumePath}
              className="btn btn--ghost"
              download={PROFILE.resumeFileName}
            >
              <Download size={16} aria-hidden="true" />
              Download Resume
            </a>
            <a href="#contact" className="btn btn--ghost">
              Contact Me
            </a>
          </div>

          <ul
            className="flex items-center gap-3 mt-8 hero-anim"
            style={{ ['--d' as string]: '0.92s' }}
            aria-label="Social links"
          >
            <li>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="icon-btn"
              >
                <GitHubIcon size={18} />
              </a>
            </li>
            <li>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="icon-btn"
              >
                <LinkedInIcon size={18} />
              </a>
            </li>
            <li>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Send email"
                className="icon-btn"
              >
                <Mail size={18} strokeWidth={2} />
              </a>
            </li>
          </ul>
        </div>

        {/* Right: Minimal AI-inspired glass visual card */}
        <div
          className="lg:col-span-5 hidden sm:block hero-anim"
          style={{ ['--d' as string]: '0.68s' }}
        >
          <div className="glass-card p-6 relative overflow-hidden">
            <div
              className="absolute -top-16 -right-16 w-48 h-48 rounded-full pointer-events-none"
              style={{
                background: 'radial-gradient(circle, rgba(56,189,248,0.22), transparent 70%)',
              }}
              aria-hidden="true"
            />

            <div className="flex items-center justify-between mb-5">
              <span className="inline-flex items-center gap-2 font-mono text-[0.74rem] uppercase tracking-[0.08em] text-[var(--accent-electric)]">
                <BrainCircuit size={15} aria-hidden="true" />
                AI / ML Profile
              </span>
              <span className="font-mono text-[0.72rem] text-[var(--subtle)] px-2.5 py-0.5 rounded-full border border-[var(--border)]">
                2024–2028
              </span>
            </div>

            {/* Minimal orbital neural core graphic */}
            <div className="relative flex items-center justify-center py-4 mb-5">
              <svg
                viewBox="0 0 240 240"
                className="w-[188px] h-[188px]"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#2563eb" stopOpacity="0.85" />
                    <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.85" />
                  </linearGradient>
                  <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.32" />
                    <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
                  </radialGradient>
                </defs>
                <circle cx="120" cy="120" r="88" fill="url(#coreGlow)" />
                <g className="ai-orbit-slow">
                  <circle
                    cx="120"
                    cy="120"
                    r="94"
                    fill="none"
                    stroke="url(#ringGrad)"
                    strokeWidth="1.2"
                    strokeDasharray="6 8"
                    opacity="0.6"
                  />
                  <circle cx="120" cy="26" r="4.5" fill="#38bdf8" />
                  <circle cx="201" cy="167" r="3.5" fill="#3b82f6" />
                  <circle cx="39" cy="167" r="3.5" fill="#60a5fa" />
                </g>
                <g className="ai-orbit-reverse">
                  <circle
                    cx="120"
                    cy="120"
                    r="62"
                    fill="none"
                    stroke="url(#ringGrad)"
                    strokeWidth="1.2"
                    opacity="0.55"
                  />
                  <circle cx="182" cy="120" r="4" fill="#60a5fa" />
                  <circle cx="58" cy="120" r="4" fill="#38bdf8" />
                </g>
                <circle
                  cx="120"
                  cy="120"
                  r="34"
                  fill="rgba(37, 99, 235, 0.14)"
                  stroke="url(#ringGrad)"
                  strokeWidth="1.5"
                />
                <text
                  x="120"
                  y="125"
                  textAnchor="middle"
                  className="font-mono fill-[var(--heading)]"
                  fontSize="13"
                  fontWeight="600"
                  letterSpacing="0.06em"
                >
                  AI·ML
                </text>
              </svg>
            </div>

            {/* Verified profile snapshot */}
            <div className="grid grid-cols-2 gap-3 text-left">
              <div className="rounded-xl bg-[var(--surface-inset)] border border-[var(--border)] px-3.5 py-3">
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.06em] text-[var(--subtle)]">
                  CGPA
                </p>
                <p className="font-display text-[1.35rem] font-bold text-[var(--heading)] mt-0.5">
                  9.23
                </p>
                <p className="text-[0.74rem] text-[var(--muted)]">4 Semesters</p>
              </div>
              <div className="rounded-xl bg-[var(--surface-inset)] border border-[var(--border)] px-3.5 py-3">
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.06em] text-[var(--subtle)]">
                  Research
                </p>
                <p className="font-display text-[1.08rem] font-bold text-[var(--accent-electric)] mt-1 leading-tight">
                  IIT Tirupati
                </p>
                <p className="text-[0.74rem] text-[var(--muted)] mt-0.5">3-Month Intern</p>
              </div>
            </div>

            <div className="mt-3 rounded-xl bg-[var(--accent-soft)] border border-[var(--border-accent)] px-3.5 py-2.5 flex items-center gap-2.5">
              <Sparkles size={15} className="text-[var(--accent-electric)] shrink-0" aria-hidden="true" />
              <p className="text-[0.82rem] font-medium text-[var(--heading)]">
                Google Student Ambassador · 2026
              </p>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="scroll-cue hero-anim"
        style={{ ['--d' as string]: '1.2s' }}
        aria-label="Scroll to About section"
      >
        <span />
      </a>
    </section>
  );
};
