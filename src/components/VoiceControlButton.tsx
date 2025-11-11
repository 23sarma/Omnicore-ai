import React from 'react';
import { MicrophoneIcon } from './icons/MicrophoneIcon';

interface VoiceControlButtonProps {
  isListening: boolean;
  onStart: () => void;
  onStop: () => void;
}

const VoiceControlButton: React.FC<VoiceControlButtonProps> = ({ isListening, onStart, onStop }) => {
  const handleClick = () => {
    if (isListening) {
      onStop();
    } else {
      onStart();
    }
  };

  return (
    <button
      onClick={handleClick}
      aria-label={isListening ? 'Stop Voice Command' : 'Activate Voice Command'}
      className={`fixed bottom-8 right-8 z-50 w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 ease-in-out shadow-2xl focus:outline-none focus:ring-4 focus:ring-offset-4 focus:ring-offset-black ${
        isListening
          ? 'bg-cyan-500 text-white shadow-cyan-500/50 animate-pulse'
          : 'bg-gray-800 text-cyan-300 hover:bg-cyan-700 border-2 border-cyan-500/50'
      }`}
    >
      <MicrophoneIcon className="w-8 h-8" />
    </button>
  );
};

export default VoiceControlButton;
