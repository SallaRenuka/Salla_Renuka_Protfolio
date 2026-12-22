import React from 'react';
import { SKILL_CATEGORIES } from '../data/portfolio';

export const Skills: React.FC = () => {
  const coreCategories = SKILL_CATEGORIES.slice(0, 6);
  const additionalCategories = SKILL_CATEGORIES.slice(6);

  return (
    <section className="portfolio-section portfolio-section--alt" id="skills">
      <div className="portfolio-container">
        <span className="section-eyebrow reveal">02 · Capabilities</span>
        <h2 className="section-title reveal">Technical Skills</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {coreCategories.map((category, idx) => (
            <div
              key={category.title}
              className="glass-card glass-card--hover p-6 reveal"
              style={{ transitionDelay: `${Math.min(idx * 65, 325)}ms` }}
            >
              <h3 className="font-display text-[1.03rem] font-semibold text-[var(--heading)] mb-3.5">
                {category.title}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {category.items.map((skill) => (
                  <li
                    key={skill}
                    className={`skill-tag ${
                      category.variant === 'accent' ? 'skill-tag--accent' : ''
                    }`}
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">
          {additionalCategories.map((category, idx) => (
            <div
              key={category.title}
              className="glass-card glass-card--hover p-6 reveal"
              style={{ transitionDelay: `${(idx + 3) * 65}ms` }}
            >
              <h3 className="font-display text-[1.03rem] font-semibold text-[var(--heading)] mb-3.5">
                {category.title}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {category.items.map((skill) => (
                  <li
                    key={skill}
                    className={`skill-tag ${
                      category.variant === 'accent' ? 'skill-tag--accent' : ''
                    }`}
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
