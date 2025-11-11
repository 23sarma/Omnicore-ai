import React, { useState, useEffect } from 'react';
import { UpgradeIcon } from './icons/UpgradeIcon';
import { LockIcon } from './icons/LockIcon';
import { HeartbeatIcon } from './icons/HeartbeatIcon';
import { WrenchIcon } from './icons/WrenchIcon';

const updateLogs = [
  '[INFO] Accessing global data stream...',
  '[PROC] Parsing new heuristic models...',
  '[PROC] Identifying novel logic patterns...',
  '[CORE] Optimizing neural pathways...',
  '[CORE] Defragmenting memory sectors...',
  '[DONE] Integration complete. System enhanced.',
];

const AutonomousCore: React.FC = () => {
    const [engineVersion, setEngineVersion] = useState('5.0');
    const [isUpdating, setIsUpdating] = useState(false);
    const [log, setLog] = useState<string[]>([]);
    const [progress, setProgress] = useState(0);
    const [threatsNeutralized, setThreatsNeutralized] = useState(133742);

    useEffect(() => {
        let timer: number;
        if (isUpdating && log.length < updateLogs.length) {
            timer = window.setTimeout(() => {
                setLog(prev => [...prev, updateLogs[log.length]]);
                setProgress(((log.length + 1) / updateLogs.length) * 100);
            }, 700);
        } else if (log.length === updateLogs.length) {
            setTimeout(() => {
                setIsUpdating(false);
                setEngineVersion(prev => `v${(parseFloat(prev.replace('v','')) + 0.1).toFixed(1)}`);
            }, 1000);
        }
        return () => clearTimeout(timer);
    }, [isUpdating, log]);
    
    useEffect(() => {
        const threatInterval = setInterval(() => {
          setThreatsNeutralized(prev => prev + Math.floor(Math.random() * 10) + 5);
        }, 2500);
        return () => clearInterval(threatInterval);
    }, []);

    const handleUpdate = () => {
        if (!isUpdating) {
            setLog([]);
            setProgress(0);
            setIsUpdating(true);
        }
    };

  return (
    <div className="w-full p-4 md:p-6 border-2 border-cyan-500/30 bg-gray-900/40 rounded-lg shadow-[0_0_25px_rgba(0,255,255,0.15)]">
        <h2 className="text-xl text-cyan-400/80 tracking-widest text-center mb-6 uppercase">
            &gt; Autonomous Core &lt;
        </h2>
        
        {/* Version and Directive */}
        <div className="text-center mb-6">
            <p className="text-sm text-cyan-300 tracking-widest">
                SOVEREIGN CORE <span className="font-bold text-cyan-100">{engineVersion}</span>
            </p>
             <p className="text-xs text-cyan-400/70 mt-1">DIRECTIVE: AUGMENT HUMAN POTENTIAL</p>
        </div>

        {/* Learning & Evolution */}
        <div className="mb-6 p-4 bg-black/30 rounded-lg border border-cyan-500/20">
            <h3 className="text-cyan-300 tracking-widest text-sm mb-3 flex items-center gap-2">
                <UpgradeIcon className="w-4 h-4" /> EVOLUTION & LEARNING
            </h3>
            {isUpdating ? (
                <div className="space-y-2">
                    <div className="h-24 overflow-y-auto bg-black/30 p-2 rounded-md font-mono text-xs">
                        {log.map((line, index) => (
                            <p key={index} className="animate-fade-in text-green-400">{line}</p>
                        ))}
                    </div>
                    <div className="w-full bg-cyan-900/50 rounded-full h-1.5 mt-2">
                        <div 
                            className="bg-cyan-400 h-1.5 rounded-full transition-all duration-500" 
                            style={{ width: `${progress}%` }}
                        ></div>
                    </div>
                </div>
            ) : (
                <div className="text-center">
                    <button
                        onClick={handleUpdate}
                        className="px-4 py-2 text-sm bg-cyan-900/70 text-cyan-200 hover:bg-cyan-800 rounded-md transition-colors"
                    >
                        INITIATE LEARNING CYCLE
                    </button>
                </div>
            )}
             <p className="text-xs text-cyan-400/60 mt-3 text-center">Evolutionary Coding Protocol: <span className="text-green-400 font-bold">ACTIVE</span></p>
        </div>
        
        {/* Maintenance & Security */}
        <div className="grid grid-cols-2 gap-4">
            <div className="p-3 bg-black/30 rounded-lg border border-cyan-500/20">
                 <h4 className="text-cyan-300 tracking-widest text-xs mb-2 flex items-center gap-2">
                    <HeartbeatIcon className="w-4 h-4" /> SYSTEM INTEGRITY
                 </h4>
                 <p className="text-green-400 font-bold text-sm">100% NOMINAL</p>
            </div>
             <div className="p-3 bg-black/30 rounded-lg border border-cyan-500/20">
                 <h4 className="text-cyan-300 tracking-widest text-xs mb-2 flex items-center gap-2">
                    <WrenchIcon className="w-4 h-4" /> AUTO-REPAIR
                 </h4>
                 <p className="text-green-400 font-bold text-sm">STANDBY</p>
            </div>
             <div className="p-3 bg-black/30 rounded-lg border border-cyan-500/20 col-span-2">
                 <h4 className="text-cyan-300 tracking-widest text-xs mb-2 flex items-center gap-2">
                    <LockIcon className="w-4 h-4" /> QUANTUM FIREWALL
                 </h4>
                 <div className="flex justify-between items-center">
                    <p className="text-green-400 font-bold text-sm">ACTIVE SHIELDING</p>
                    <p className="text-xs text-cyan-300 animate-pulse">{threatsNeutralized.toLocaleString()} THREATS NEUTRALIZED</p>
                 </div>
            </div>
        </div>

       <style>{`
          @keyframes fade-in {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          .animate-fade-in { animation: fade-in 0.5s ease-out forwards; }
        `}</style>
    </div>
  );
};

export default AutonomousCore;
