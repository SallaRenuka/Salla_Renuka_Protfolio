import React from 'react';
import { MARQUEE_SKILLS } from '../data/portfolio';

export const Marquee: React.FC = () => {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {[...MARQUEE_SKILLS, ...MARQUEE_SKILLS].map((skill, idx) => (
          <span key={`${skill}-${idx}`}>{skill}</span>
        ))}
      </div>
    </div>
  );
};
