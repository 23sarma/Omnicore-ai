import React from 'react';

export const OmniCoreIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="1.5" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    {...props}
  >
    <defs>
      <filter id="omni_glow">
        <feGaussianBlur stdDeviation="0.5" result="coloredBlur"/>
        <feMerge>
          <feMergeNode in="coloredBlur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>
    <g style={{ filter: 'url(#omni_glow)' }}>
      {/* Central Core */}
      <circle cx="12" cy="12" r="2.5" />
      {/* Inner Circuitry */}
      <path d="M12 9.5V7" />
      <path d="M12 14.5V17" />
      <path d="M9.5 12H7" />
      <path d="M14.5 12H17" />
      <path d="M10.05 10.05 8.5 8.5" />
      <path d="M13.95 13.95 15.5 15.5" />
      <path d="M10.05 13.95 8.5 15.5" />
      <path d="M13.95 10.05 15.5 8.5" />
      {/* Orbital Paths */}
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(45 12 12)" strokeOpacity="0.7"/>
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-45 12 12)" strokeOpacity="0.7"/>
      <circle cx="12" cy="12" r="10" strokeOpacity="0.3"/>
    </g>
  </svg>
);
