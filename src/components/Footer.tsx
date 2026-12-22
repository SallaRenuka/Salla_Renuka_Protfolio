import React from 'react';
import { PROFILE } from '../data/portfolio';

export const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="py-8 text-center text-[var(--subtle)] text-[0.86rem] border-t border-[var(--border)] bg-[var(--bg)]">
      <div className="portfolio-container">
        <p>
          Designed &amp; built by{' '}
          <span className="font-medium text-[var(--heading)]">{PROFILE.fullName}</span> · © {year}
        </p>
      </div>
    </footer>
  );
};
