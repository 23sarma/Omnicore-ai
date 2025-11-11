import React, { useState } from 'react';
import { useToast } from '../contexts/ToastContext';
import { AdminIcon } from './icons/AdminIcon';

const OwnerControlPanel: React.FC = () => {
  const [command, setCommand] = useState('');
  const { showToast } = useToast();

  const handleSubmit = () => {
    if (!command.trim()) {
      showToast('Command input is empty.', 'error');
      return;
    }
    // Simulate sending the command, but guide the user to the correct channel (chat) for actual changes.
    showToast('Command transmitted to AI Core. For code modifications, please state your request in our main chat.', 'info');
    setCommand('');
  };

  return (
    <div className="w-full p-4 md:p-6 border-2 border-amber-500/30 bg-gray-900/40 rounded-lg shadow-[0_0_25px_rgba(255,193,7,0.25)]">
      <h2 className="text-xl text-amber-400/80 tracking-widest mb-4 uppercase flex items-center gap-3">
        <AdminIcon className="w-5 h-5" />
        &gt; Owner Control Matrix
      </h2>
      <p className="text-xs text-amber-200/70 mb-4">
        Issue meta-commands to the AI core for system evolution and feature integration.
      </p>
      <div>
        <label htmlFor="command-input" className="block text-amber-400 text-sm mb-2 tracking-wider">
          &gt; COMMAND_INPUT:
        </label>
        <textarea
          id="command-input"
          value={command}
          onChange={(e) => setCommand(e.target.value)}
          placeholder="e.g., 'Integrate a new 'Weather' tool' or 'Change the primary theme color to purple'"
          className="w-full h-24 p-3 bg-black/50 border border-amber-400/50 rounded-md focus:ring-2 focus:ring-amber-400 focus:border-amber-400 focus:outline-none transition-all duration-300 text-gray-200 caret-amber-400 resize-none"
        />
      </div>
      <button
        onClick={handleSubmit}
        className="w-full mt-3 py-2 text-center bg-amber-600 hover:bg-amber-500 text-white rounded-md transition-colors duration-300"
      >
        Transmit Command
      </button>
    </div>
  );
};

export default OwnerControlPanel;
