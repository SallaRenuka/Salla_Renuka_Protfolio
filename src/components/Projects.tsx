import React from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { PROFILE, PROJECTS, ProjectItem } from '../data/portfolio';
import { GitHubIcon } from './Icons';

const ProjectCard: React.FC<{ project: ProjectItem; delayMs: number }> = ({
  project,
  delayMs,
}) => {
  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <article
      className="glass-card glass-card--hover spotlight-card p-6 sm:p-7 flex flex-col reveal"
      style={{ transitionDelay: `${delayMs}ms` }}
      onPointerMove={handlePointerMove}
    >
      <div className="flex flex-wrap justify-between items-center gap-3 mb-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[0.74rem] uppercase tracking-[0.05em] text-[var(--subtle)]">
            {project.date}
          </span>
          <span className="font-mono text-[0.71rem] font-medium px-2.5 py-0.5 rounded-full bg-[var(--electric-soft)] border border-[var(--border-accent)] text-[var(--accent-electric)]">
            {project.category}
          </span>
        </div>

        <div className="flex items-center gap-2">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[0.8rem] font-semibold px-3 py-1.5 rounded-lg border border-[var(--border)] bg-[var(--surface-inset)] text-[var(--text)] hover:text-[var(--accent-electric)] hover:border-[var(--border-accent)] transition-colors"
            >
              <GitHubIcon size={14} />
              GitHub
            </a>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[0.8rem] font-semibold px-3 py-1.5 rounded-lg text-white transition-all hover:brightness-110"
              style={{ background: 'linear-gradient(135deg, #2563eb 0%, #0ea5e9 100%)' }}
            >
              <ExternalLink size={13} aria-hidden="true" />
              Live Demo
            </a>
          )}
        </div>
      </div>

      <h3 className="font-display text-[1.28rem] font-bold text-[var(--heading)] leading-snug mb-2">
        {project.title}
      </h3>

      <p className="text-[var(--muted)] text-[0.95rem] mb-4 leading-relaxed">
        {project.description}
      </p>

      <div className="mb-4 rounded-xl bg-[var(--surface-inset)] border border-[var(--border)] px-4 py-3">
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.07em] text-[var(--accent-electric)] mb-1">
          Problem Solved
        </p>
        <p className="text-[0.89rem] text-[var(--muted)] leading-relaxed">
          {project.problem}
        </p>
      </div>

      <div className="mb-5 flex-1">
        <p className="font-mono text-[0.7rem] uppercase tracking-[0.07em] text-[var(--subtle)] mb-2">
          Key Features
        </p>
        <ul className="accent-bullets text-[0.91rem]">
          {project.features.map((feature, idx) => (
            <li key={idx}>{feature}</li>
          ))}
        </ul>
      </div>

      <ul
        className="flex flex-wrap gap-2 pt-4 border-t border-[var(--border)]"
        aria-label="Technologies used"
      >
        {project.technologies.map((tech) => (
          <li
            key={tech}
            className="font-mono text-[0.74rem] text-[var(--subtle)] px-2.5 py-1 rounded-md bg-[var(--surface-inset)] border border-[var(--border)]"
          >
            {tech}
          </li>
        ))}
      </ul>
    </article>
  );
};

export const Projects: React.FC = () => {
  return (
    <section className="portfolio-section" id="projects">
      <div className="portfolio-container">
        <span className="section-eyebrow reveal">05 · Selected Work</span>
        <h2 className="section-title reveal">Projects</h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {PROJECTS.map((project, idx) => (
            <ProjectCard
              key={project.shortTitle}
              project={project}
              delayMs={idx * 100}
            />
          ))}
        </div>

        <p className="text-center mt-10 text-[var(--muted)] reveal">
          Explore more repositories on{' '}
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--accent-electric)] font-semibold inline-flex items-center gap-1 hover:underline"
          >
            GitHub
            <ArrowRight size={15} aria-hidden="true" />
          </a>
        </p>
      </div>
    </section>
  );
};
