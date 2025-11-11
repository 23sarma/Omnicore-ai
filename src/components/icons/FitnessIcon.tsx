import React from 'react';

export const FitnessIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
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
    <path d="M15.63 15.63L18.5 18.5" />
    <path d="M5.5 5.5L8.37 8.37" />
    <path d="M9.41 12.5l-4.24 4.24" />
    <path d="M12.5 9.41l4.24-4.24" />
    <path d="M18.17 12.5l1.06-1.06a2.5 2.5 0 0 0-3.53-3.53l-1.06 1.06" />
    <path d="M4.77 15.7l1.06-1.06a2.5 2.5 0 0 1 3.53 3.53l-1.06 1.06" />
  </svg>
);
