
import React from 'react';

export const BrainCircuitIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => {
  return (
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
      <path d="M12 2a10 10 0 0 0-3.95 19.14" />
      <path d="M12 2a10 10 0 0 1 3.95 19.14" />
      <path d="M9 12a3 3 0 1 1-3.46 2.65" />
      <path d="M15 12a3 3 0 1 0 3.46 2.65" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="M4.93 4.93l1.41 1.41" />
      <path d="M17.66 17.66l1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="M4.93 19.07l1.41-1.41" />
      <path d="M17.66 6.34l1.41-1.41" />
      <path d="M12 12v-2" />
      <path d="M12 12h-2" />
      <path d="M12 12l-1.5-1.5" />
      <path d="M12 12l1.5-1.5" />
      <path d="M12 12l1.5 1.5" />
      <path d="M12 12l-1.5 1.5" />
    </svg>
  );
};
