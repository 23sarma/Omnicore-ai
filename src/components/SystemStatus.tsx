import React from 'react';
import { ShieldIcon } from './icons/ShieldIcon';
import { WrenchIcon } from './icons/WrenchIcon';
import { HeartbeatIcon } from './icons/HeartbeatIcon';
import { BugIcon } from './icons/BugIcon';

const systems = [
  { name: 'Threat Detection', icon: ShieldIcon },
  { name: 'Auto-Repair Protocol', icon: WrenchIcon },
  { name: 'Cognitive Sync', icon: HeartbeatIcon },
  { name: 'Autonomous Maintenance', icon: BugIcon },
];

const SystemStatus: React.FC = () => {
  return (
    <div className="w-full p-4 md:p-6 border-2 border-cyan-500/30 bg-gray-900/40 rounded-lg shadow-[0_0_25px_rgba(0,255,255,0.15)]">
      <h2 className="text-xl text-cyan-400/80 tracking-widest mb-6 uppercase">
        &gt; Core Systems Status
      </h2>
      <div className="space-y-4">
        {systems.map(({ name, icon: Icon }) => (
          <div key={name} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Icon className="w-5 h-5 text-cyan-400" />
              <span className="text-sm text-cyan-200/90">{name}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="text-sm font-bold text-green-400">
                OPERATIONAL
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SystemStatus;
