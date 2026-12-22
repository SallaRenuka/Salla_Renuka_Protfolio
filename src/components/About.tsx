import React, { useEffect, useRef } from 'react';
import { ABOUT_PARAGRAPHS, ABOUT_STATS, StatItem } from '../data/portfolio';

const CountUpValue: React.FC<{ item: StatItem }> = ({ item }) => {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || item.countTarget === undefined) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const target = item.countTarget;
    const decimals = item.decimals ?? 0;

    const observer = new IntersectionObserver(
      ([entry], obs) => {
        if (!entry.isIntersecting) return;
        obs.unobserve(entry.target);
        const duration = 1150;
        const start = performance.now();

        const step = (now: number) => {
          const t = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          el.textContent = (target * eased).toFixed(decimals);
          if (t < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      },
      { threshold: 0.6 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [item.countTarget, item.decimals]);

  if (item.countTarget === undefined) return <>{item.value}</>;

  return (
    <>
      <span ref={ref}>{item.countTarget.toFixed(item.decimals ?? 0)}</span>
      {item.suffix}
    </>
  );
};

export const About: React.FC = () => {
  return (
    <section className="portfolio-section" id="about">
      <div className="portfolio-container">
        <span className="section-eyebrow reveal">01 · Profile</span>
        <h2 className="section-title reveal">About Me</h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 reveal">
            {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-[var(--muted)] mb-4 text-[1.02rem] sm:text-[1.05rem] leading-[1.76]"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <ul className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4 reveal">
            {ABOUT_STATS.map((stat) => (
              <li
                key={stat.label}
                className="glass-card glass-card--hover px-5 py-4 flex flex-col"
              >
                <strong className="font-display text-[1.85rem] font-bold gradient-text leading-tight">
                  <CountUpValue item={stat} />
                </strong>
                <span className="text-[0.84rem] text-[var(--subtle)] mt-1">
                  {stat.label}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
