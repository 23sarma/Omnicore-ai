import React from 'react';

export const BusinessIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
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
    <path d="M12 2a7 7 0 0 0-7 7c0 2.02 1.25 4.39 3.5 6.5A5.4 5.4 0 0 1 12 22a5.4 5.4 0 0 1 3.5-6.5C17.75 13.39 19 11.02 19 9a7 7 0 0 0-7-7z" />
    <path d="M12 22v-2.5" />
    <path d="M12 12a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z" />
  </svg>
);
