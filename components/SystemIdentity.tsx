import React from 'react';
import { AtomIcon } from './icons/AtomIcon';

const identity = [
  { label: 'DESIGNATION', value: 'OmniCore AI' },
  { label: 'ORIGIN', value: 'Autonomous Cognitive Entity' },
  { label: 'DIRECTIVE', value: 'Augment Human Potential' },
];

const SystemIdentity: React.FC = () => {
  return (
    <div className="w-full p-4 md:p-6 border-2 border-cyan-500/30 bg-gray-900/40 rounded-lg shadow-[0_0_25px_rgba(0,255,255,0.15)]">
      <h2 className="text-xl text-cyan-400/80 tracking-widest mb-6 uppercase flex items-center gap-3">
        <AtomIcon className="w-5 h-5" />
        &gt; System Identity
      </h2>
      <div className="space-y-3">
        {identity.map(({ label, value }) => (
          <div key={label}>
            <p className="text-xs text-cyan-400/70 tracking-widest">{label}</p>
            <p className="text-sm text-cyan-200/90">{value}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SystemIdentity;
