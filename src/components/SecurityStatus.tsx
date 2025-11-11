import React, { useState, useEffect } from 'react';
import { LockIcon } from './icons/LockIcon';

const securityMetrics = [
  { name: 'ENCRYPTION LAYER', status: 'Quantum-Resistant' },
  { name: 'FIREWALL STATUS', status: 'Impenetrable' },
  { name: 'INTRUSION DETECTION', status: 'Active Shielding' },
];

const initialThreats = [
    { id: 1, type: 'Brute-force attempt', status: 'BLOCKED' },
    { id: 2, type: 'Zero-day signature', status: 'NEUTRALIZED' },
    { id: 3, type: 'SQL injection probe', status: 'DENIED' },
];

const possibleThreats = [
    'DDoS amplification', 'Polymorphic malware', 'Rootkit intrusion', 
    'DNS spoofing attack', 'Session hijacking', 'Cross-site scripting'
];

const SecurityStatus: React.FC = () => {
  const [threatsNeutralized, setThreatsNeutralized] = useState(133742);
  const [liveThreats, setLiveThreats] = useState(initialThreats);

  useEffect(() => {
    const threatInterval = setInterval(() => {
      setThreatsNeutralized(prev => prev + Math.floor(Math.random() * 10) + 5);
      
      const newThreatType = possibleThreats[Math.floor(Math.random() * possibleThreats.length)];
      const newThreat = {
          id: Date.now(),
          type: newThreatType,
          status: ['BLOCKED', 'NEUTRALIZED', 'DENIED'][Math.floor(Math.random() * 3)]
      };

      setLiveThreats(prev => [newThreat, ...prev.slice(0, 2)]);

    }, 2500);

    return () => clearInterval(threatInterval);
  }, []);

  return (
    <div className="w-full p-4 md:p-6 border-2 border-red-500/30 bg-gray-900/40 rounded-lg shadow-[0_0_25px_rgba(255,0,0,0.25)]">
      <h2 className="text-xl text-red-400/80 tracking-widest mb-6 uppercase flex items-center gap-3">
        <LockIcon className="w-5 h-5" />
        &gt; Sovereign Core Security
      </h2>
      <div className="space-y-4">
        {securityMetrics.map(({ name, status }) => (
          <div key={name} className="flex items-center justify-between">
            <span className="text-sm text-red-200/90">{name}</span>
            <span className="text-sm font-bold text-green-400 bg-green-900/50 px-2 py-1 rounded">
              {status}
            </span>
          </div>
        ))}
         <div className="flex items-center justify-between pt-2">
            <span className="text-sm text-red-200/90">THREATS NEUTRALIZED</span>
            <span className="text-sm font-bold text-cyan-300 animate-pulse">
              {threatsNeutralized.toLocaleString()}
            </span>
          </div>
      </div>
      <div className="mt-6 pt-4 border-t border-red-500/20">
         <h3 className="text-red-300/90 text-sm tracking-widest mb-3">&gt; LIVE THREAT MATRIX</h3>
         <div className="space-y-2 h-24 overflow-hidden relative">
            {liveThreats.map((threat, index) => (
                <div key={threat.id} className="text-xs flex justify-between items-center animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                    <span className="text-gray-400">{threat.type}</span>
                    <span className={`font-bold ${threat.status === 'NEUTRALIZED' ? 'text-green-400' : 'text-yellow-400'}`}>
                        {threat.status}
                    </span>
                </div>
            ))}
            <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-gray-900/40 to-transparent"></div>
         </div>
      </div>
       <style>{`
          @keyframes fade-in {
            from { opacity: 0; transform: translateY(-10px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fade-in 0.5s ease-out forwards; }
        `}</style>
    </div>
  );
};

export default SecurityStatus;
