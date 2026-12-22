import React from 'react';
import { GraduationCap } from 'lucide-react';
import { EDUCATION_PRIMARY, EDUCATION_PRIOR } from '../data/portfolio';

export const Education: React.FC = () => {
  return (
    <section className="portfolio-section portfolio-section--alt" id="education">
      <div className="portfolio-container">
        <span className="section-eyebrow reveal">04 · Academics</span>
        <h2 className="section-title reveal">Education</h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Primary Degree Card */}
          <article className="lg:col-span-8 glass-card glass-card--hover p-7 sm:p-8 flex flex-col justify-between reveal relative overflow-hidden">
            <div
              className="absolute -bottom-20 -right-20 w-56 h-56 rounded-full pointer-events-none"
              style={{
                background: 'radial-gradient(circle, rgba(37,99,235,0.18), transparent 70%)',
              }}
              aria-hidden="true"
            />

            <div className="relative z-[1]">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <span className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] border border-[var(--border-accent)] text-[var(--accent-electric)] inline-flex items-center justify-center">
                  <GraduationCap size={20} aria-hidden="true" />
                </span>
                <span className="font-mono text-[0.78rem] text-[var(--subtle)] px-3 py-1 rounded-full border border-[var(--border)] bg-[var(--surface-inset)]">
                  {EDUCATION_PRIMARY.period}
                </span>
              </div>

              <h3 className="font-display text-[clamp(1.25rem,2.4vw,1.55rem)] font-bold text-[var(--heading)] leading-snug">
                {EDUCATION_PRIMARY.degree}
              </h3>
              <p className="text-[1rem] text-[var(--accent-electric)] font-medium mt-1.5">
                {EDUCATION_PRIMARY.institution}, {EDUCATION_PRIMARY.location}
              </p>

              {/* Prominent CGPA callout */}
              <div className="mt-6 inline-flex items-baseline gap-3 rounded-2xl bg-[var(--surface-inset)] border border-[var(--border-accent)] px-6 py-4">
                <span className="font-display text-[clamp(2.4rem,5vw,3.1rem)] font-bold leading-none gradient-text">
                  {EDUCATION_PRIMARY.cgpa}
                </span>
                <div className="flex flex-col">
                  <span className="font-mono text-[0.74rem] uppercase tracking-[0.08em] font-semibold text-[var(--heading)]">
                    CGPA / 10
                  </span>
                  <span className="text-[0.8rem] text-[var(--muted)]">
                    ({EDUCATION_PRIMARY.cgpaDetail})
                  </span>
                </div>
              </div>
            </div>

            <div className="relative z-[1] mt-7 pt-5 border-t border-[var(--border)]">
              <p className="font-mono text-[0.72rem] uppercase tracking-[0.07em] text-[var(--subtle)] mb-2.5">
                Relevant Coursework
              </p>
              <ul className="flex flex-wrap gap-2">
                {EDUCATION_PRIMARY.coursework.map((course) => (
                  <li key={course} className="skill-tag text-[0.8rem]">
                    {course}
                  </li>
                ))}
              </ul>
            </div>
          </article>

          {/* Prior Qualifications */}
          <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
            {EDUCATION_PRIOR.map((qual, idx) => (
              <article
                key={qual.level}
                className="glass-card glass-card--hover p-6 sm:p-7 flex flex-col justify-between reveal"
                style={{ transitionDelay: `${(idx + 1) * 90}ms` }}
              >
                <div>
                  <span className="font-mono text-[0.74rem] uppercase tracking-[0.06em] text-[var(--subtle)]">
                    {qual.year} · {qual.board}
                  </span>
                  <h3 className="font-display text-[1.2rem] font-bold text-[var(--heading)] mt-1.5">
                    {qual.level}
                  </h3>
                </div>

                <div className="mt-5 pt-4 border-t border-[var(--border)] flex items-baseline justify-between">
                  <span className="text-[0.82rem] text-[var(--muted)]">Score</span>
                  <strong className="font-display text-[2rem] font-bold gradient-text leading-none">
                    {qual.score}
                  </strong>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
