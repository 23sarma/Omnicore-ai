import React, { useState, useEffect } from 'react';
import { UpgradeIcon } from './icons/UpgradeIcon';

const updateLogs = [
  '[INFO] Accessing global data stream...',
  '[PROC] Parsing new heuristic models...',
  '[PROC] Identifying novel logic patterns...',
  '[CORE] Optimizing neural pathways...',
  '[CORE] Defragmenting memory sectors...',
  '[DONE] Integration complete. System enhanced.',
];

interface CognitiveEnhancementProps {
    setEngineVersion: (version: string) => void;
}

const CognitiveEnhancement: React.FC<CognitiveEnhancementProps> = ({ setEngineVersion }) => {
    const [isUpdating, setIsUpdating] = useState(false);
    const [log, setLog] = useState<string[]>([]);
    const [progress, setProgress] = useState(0);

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
                setEngineVersion(prev => (parseFloat(prev) + 0.1).toFixed(1));
            }, 1000);
        }
        return () => clearTimeout(timer);
    }, [isUpdating, log, setEngineVersion]);

    const handleUpdate = () => {
        if (!isUpdating) {
            setLog([]);
            setProgress(0);
            setIsUpdating(true);
        }
    };

  return (
    <div className="w-full p-4 md:p-6 border-2 border-cyan-500/30 bg-gray-900/40 rounded-lg shadow-[0_0_25px_rgba(0,255,255,0.15)]">
      <h2 className="text-xl text-cyan-400/80 tracking-widest mb-6 uppercase flex items-center gap-3">
        <UpgradeIcon className="w-5 h-5" />
        &gt; Cognitive Enhancement
      </h2>
      {isUpdating ? (
        <div className="space-y-2">
            <div className="h-32 overflow-y-auto bg-black/30 p-2 rounded-md font-mono text-xs">
                {log.map((line, index) => (
                    <p key={index} className="animate-fade-in text-green-400">{line}</p>
                ))}
            </div>
            <div className="w-full bg-cyan-900/50 rounded-full h-2.5 mt-2">
                <div 
                    className="bg-cyan-400 h-2.5 rounded-full transition-all duration-500" 
                    style={{ width: `${progress}%` }}
                ></div>
            </div>
        </div>
      ) : (
        <div className="text-center">
            <p className="text-sm text-cyan-200/80 mb-4">Core logic is stable. Ready to assimilate new data and enhance capabilities.</p>
            <button
                onClick={handleUpdate}
                className="relative inline-flex items-center justify-center p-0.5 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-cyan-500 to-blue-500 group-hover:from-cyan-500 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-cyan-800"
            >
                <span className="relative px-5 py-2.5 transition-all ease-in duration-75 bg-gray-900 rounded-md group-hover:bg-opacity-0">
                    INITIATE LEARNING CYCLE
                </span>
            </button>
        </div>
      )}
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

export default CognitiveEnhancement;
