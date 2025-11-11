import React from 'react';

export const BugIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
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
    <path d="M20 9V7a2 2 0 0 0-2-2h-4M4 9V7a2 2 0 0 1 2-2h4"/>
    <path d="M12 20v-4"/>
    <path d="M4 15h16"/>
    <path d="M18 9a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z"/>
  </svg>
);
