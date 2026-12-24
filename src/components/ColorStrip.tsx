import React from 'react';
import institutionalColorStrip from '../assets/images/institutional-color-strip.png';

export const ColorStrip: React.FC<{ className?: string }> = ({ className = '' }) => (
  <img
    src={institutionalColorStrip}
    alt=""
    width={1024}
    height={17}
    loading="lazy"
    decoding="async"
    aria-hidden="true"
    className={`block h-[14px] w-full object-fill ${className}`}
  />
);
