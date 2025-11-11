import React from 'react';

export const AdminIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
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
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="M12 11.1l2.5 1.4-2.5 1.4-2.5-1.4 2.5-1.4z" />
    <path d="M12 8l2.5 1.4L12 10.8 9.5 9.4 12 8z" />
    <path d="M12 14.2l2.5 1.4L12 17l-2.5-1.4 2.5-1.4z" />
  </svg>
);
