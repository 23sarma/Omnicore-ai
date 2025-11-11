import React, { useState, useEffect } from 'react';

interface SelfHealingAnimationProps {
  error: string;
  onComplete: () => void;
}

const steps = [
  'SYSTEM ANOMALY DETECTED...',
  'INITIATING AUTO-REPAIR PROTOCOL...',
  'SCANNING FOR CORRUPTION...',
  'PATCHING CORE LOGIC...',
  'REPAIR COMPLETE. SYSTEM STABLE.',
];

const SelfHealingAnimation: React.FC<SelfHealingAnimationProps> = ({ error, onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    if (currentStep < steps.length) {
      const timer = setTimeout(() => {
        setCurrentStep(currentStep + 1);
      }, 1200);
      return () => clearTimeout(timer);
    } else {
        const finalTimer = setTimeout(() => {
            onComplete();
        }, 1000);
        return () => clearTimeout(finalTimer);
    }
  }, [currentStep, onComplete]);

  return (
    <div className="flex flex-col items-center justify-center text-center text-cyan-300 w-full">
       <div className="font-bold text-red-500 text-lg mb-4 animate-pulse">
        ! ALERT !
       </div>
       <div className="h-24 flex items-center justify-center">
         <p className="tracking-widest text-lg font-mono">
            {steps[currentStep] || 'Finalizing...'}
         </p>
       </div>
       <div className="w-full bg-gray-700 rounded-full h-1.5 mt-4">
        <div 
          className="bg-cyan-400 h-1.5 rounded-full transition-all duration-1000 ease-linear" 
          style={{ width: `${(currentStep / steps.length) * 100}%` }}>
        </div>
      </div>
    </div>
  );
};

export default SelfHealingAnimation;
