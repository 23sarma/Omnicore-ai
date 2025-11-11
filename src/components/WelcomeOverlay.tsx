import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';

const WelcomeOverlay: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const [fading, setFading] = useState(false);
  const { user } = useAuth();

  useEffect(() => {
    const hasSeenWelcome = sessionStorage.getItem('omnicore_welcomed');
    if (!hasSeenWelcome) {
      setVisible(true);
      sessionStorage.setItem('omnicore_welcomed', 'true');
      
      const fadeTimer = setTimeout(() => {
        setFading(true);
      }, 3000);

      const hideTimer = setTimeout(() => {
        setVisible(false);
      }, 4000);

      return () => {
        clearTimeout(fadeTimer);
        clearTimeout(hideTimer);
      };
    }
  }, []);

  if (!visible) {
    return null;
  }

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm transition-opacity duration-1000 ${fading ? 'opacity-0' : 'opacity-100'}`}>
      <div className="text-center p-8 border-2 border-cyan-500/30 bg-gray-900/40 rounded-lg shadow-[0_0_25px_rgba(0,255,255,0.15)]">
        <h1 className="text-3xl font-bold text-cyan-400 tracking-widest uppercase">
          Welcome, {user?.name || 'Operator'}
        </h1>
        <p className="text-lg text-cyan-200/80 tracking-widest mt-4">
          All OmniCore Systems Online.
        </p>
      </div>
    </div>
  );
};

export default WelcomeOverlay;
