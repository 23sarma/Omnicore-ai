import React from 'react';

export const CodeOptimizeIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    {...props}
  >
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
    <path d="M12 20.5V17" />
    <path d="M12 7V3.5" />
    <path d="M16.5 14.5L19 12" />
    <path d="M5 12l2.5-2.5" />
    <path d="M7.5 14.5L5 12" />
    <path d="M19 12l-2.5-2.5" />
  </svg>
);
