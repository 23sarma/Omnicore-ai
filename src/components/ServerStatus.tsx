import React from 'react';
import { useServerStatus } from '../contexts/ServerStatusContext';

const ServerStatus: React.FC = () => {
  const { isOnline, isLoading } = useServerStatus();

  const statusText = isLoading ? 'CONNECTING...' : isOnline ? 'ONLINE' : 'OFFLINE';
  const colorClass = isLoading ? 'text-yellow-400' : isOnline ? 'text-green-400' : 'text-red-400';
  const pulseClass = isLoading || !isOnline ? 'animate-pulse' : '';

  return (
    <div className="flex items-center gap-2 text-xs tracking-widest">
      <span>SERVER STATUS:</span>
      <span className={`font-bold ${colorClass} ${pulseClass}`}>{statusText}</span>
    </div>
  );
};

export default ServerStatus;
