import React from 'react';
import { Building2, Calendar, FileText, MapPin } from 'lucide-react';
import { INTERNSHIP } from '../data/portfolio';

export const Internship: React.FC = () => {
  return (
    <section className="portfolio-section" id="internship">
      <div className="portfolio-container">
        <span className="section-eyebrow reveal">03 · Research</span>
        <h2 className="section-title reveal">Internship</h2>

        <article className="glass-card glass-card--hover p-7 sm:p-9 relative overflow-hidden reveal">
          {/* Subtle accent rail */}
          <div
            className="absolute top-0 left-0 right-0 h-[3px]"
            style={{ background: 'linear-gradient(90deg, #2563eb, #38bdf8)' }}
            aria-hidden="true"
          />

          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 pb-6 border-b border-[var(--border)]">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[0.75rem] uppercase tracking-[0.06em] text-[var(--accent-electric)] bg-[var(--electric-soft)] border border-[var(--border-accent)] px-3 py-1 rounded-full mb-3">
                {INTERNSHIP.position}
              </span>
              <h3 className="font-display text-[clamp(1.32rem,2.6vw,1.65rem)] font-bold text-[var(--heading)] leading-snug">
                {INTERNSHIP.organization}
              </h3>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-2 text-[0.92rem] text-[var(--muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <Building2 size={15} className="text-[var(--accent-electric)]" aria-hidden="true" />
                  {INTERNSHIP.department}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={15} className="text-[var(--accent-electric)]" aria-hidden="true" />
                  {INTERNSHIP.location}
                </span>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 font-mono text-[0.8rem] font-medium text-[var(--heading)] bg-[var(--surface-inset)] border border-[var(--border)] rounded-xl px-4 py-2.5 shrink-0 self-start">
              <Calendar size={15} className="text-[var(--accent-electric)]" aria-hidden="true" />
              {INTERNSHIP.duration}
            </div>
          </div>

          <div className="mt-6 rounded-xl bg-[var(--surface-inset)] border border-[var(--border)] border-l-[3px] border-l-[var(--accent-electric)] p-4 sm:p-5">
            <p className="inline-flex items-center gap-1.5 font-mono text-[0.72rem] uppercase tracking-[0.07em] text-[var(--accent-electric)] mb-1.5">
              <FileText size={13} aria-hidden="true" />
              Research Topic
            </p>
            <p className="text-[0.98rem] font-medium text-[var(--heading)] leading-relaxed">
              {INTERNSHIP.researchTopic}
            </p>
          </div>

          <div className="mt-6">
            <p className="font-mono text-[0.72rem] uppercase tracking-[0.07em] text-[var(--subtle)] mb-3">
              Key Research Responsibilities
            </p>
            <ul className="accent-bullets text-[0.96rem] leading-[1.7] max-w-[820px]">
              {INTERNSHIP.responsibilities.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>

          <ul
            className="flex flex-wrap gap-2 mt-7 pt-5 border-t border-[var(--border)]"
            aria-label="Research focus areas"
          >
            {INTERNSHIP.focusTags.map((tag) => (
              <li key={tag} className="skill-tag skill-tag--accent font-mono text-[0.78rem]">
                {tag}
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  );
};
