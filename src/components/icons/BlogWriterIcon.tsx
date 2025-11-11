import React from 'react';

export const BlogWriterIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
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
    <path d="M20 14.66V20a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h5.34" />
    <path d="M18 2L22 6" />
    <path d="M12.3 21.7a2 2 0 0 1-2.6 0l-2-2a2 2 0 0 1 0-2.6l9.6-9.6L22 12.3l-9.7 9.4z" />
  </svg>
);
