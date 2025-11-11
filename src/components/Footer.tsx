import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full text-center py-6 mt-8 border-t-2 border-cyan-500/20">
      <p className="text-xs text-cyan-200/50 tracking-widest">
        &copy; {new Date().getFullYear()} OmniCore AI. All Rights Reserved. Sovereign Core v5.0+
      </p>
    </footer>
  );
};

export default Footer;
