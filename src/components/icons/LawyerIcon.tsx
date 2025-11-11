import React from 'react';

export const LawyerIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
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
    <path d="M2 6l4 4" />
    <path d="M6 2l4 4" />
    <path d="M18 22l4-4" />
    <path d="M22 18l-4 4" />
    <path d="M14 4l-8.5 8.5" />
    <path d="M18 8l-8.5 8.5" />
    <path d="M20 14l-8.5 8.5" />
  </svg>
);
