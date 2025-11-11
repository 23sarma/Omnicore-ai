
import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <svg 
      width="64" 
      height="64" 
      viewBox="0 0 24 24" 
      xmlns="http://www.w3.org/2000/svg" 
      className="text-cyan-400"
    >
      <defs>
        <filter id="glow">
          <feGaussianBlur stdDeviation="1.5" result="coloredBlur"/>
          <feMerge>
            <feMergeNode in="coloredBlur"/>
            <feMergeNode in="SourceGraphic"/>
          </feMerge>
        </filter>
      </defs>
      <g style={{ filter: 'url(#glow)' }}>
        <circle cx="12" cy="12" r="9.5" fill="none" strokeWidth="1" stroke="currentColor" strokeOpacity="0.3"/>
        <path d="M12,2.5A9.5,9.5 0 0 1 21.5,12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <animateTransform 
            attributeName="transform"
            type="rotate"
            from="0 12 12"
            to="360 12 12"
            dur="1s"
            repeatCount="indefinite"
          />
        </path>
        <circle cx="12" cy="12" r="2.5" fill="currentColor" stroke="none">
            <animate 
                attributeName="r" 
                values="2.5; 3; 2.5" 
                dur="1.5s" 
                repeatCount="indefinite"
            />
        </circle>
      </g>
    </svg>
  );
};

export default LoadingSpinner;
