import React from 'react';
import { LucideIcon, Microscope, Sparkles, Trophy, Users } from 'lucide-react';
import { ACHIEVEMENTS, AchievementItem } from '../data/portfolio';

const ICON_MAP: Record<AchievementItem['icon'], LucideIcon> = {
  trophy: Trophy,
  microscope: Microscope,
  sparkles: Sparkles,
  users: Users,
};

export const Achievements: React.FC = () => {
  return (
    <section className="portfolio-section" id="achievements">
      <div className="portfolio-container">
        <span className="section-eyebrow reveal">07 · Recognition</span>
        <h2 className="section-title reveal">Achievements</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {ACHIEVEMENTS.map((item, idx) => {
            const Icon = ICON_MAP[item.icon];
            return (
              <article
                key={item.title}
                className="glass-card glass-card--hover p-6 sm:p-7 flex gap-4 reveal"
                style={{ transitionDelay: `${idx * 75}ms` }}
              >
                <span className="w-11 h-11 rounded-xl bg-[var(--electric-soft)] border border-[var(--border-accent)] text-[var(--accent-electric)] inline-flex items-center justify-center shrink-0 mt-0.5">
                  <Icon size={20} />
                </span>
                <div>
                  <span className="font-mono text-[0.72rem] uppercase tracking-[0.06em] text-[var(--accent-electric)]">
                    {item.tag}
                  </span>
                  <h3 className="font-display text-[1.14rem] font-bold text-[var(--heading)] mt-1 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[0.94rem] text-[var(--muted)] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
