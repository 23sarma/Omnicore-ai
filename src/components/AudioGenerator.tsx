import React, { useState, useCallback, useRef, useEffect, useImperativeHandle, forwardRef } from 'react';
import { generateSpeech } from '../services/geminiService';
import LoadingSpinner from './LoadingSpinner';
import { decode, decodeAudioData } from '../utils/audio';
import SelfHealingAnimation from './SelfHealingAnimation';

export interface AudioGeneratorRef {
  triggerGeneration: (prompt: string) => void;
}

const AudioGenerator: React.ForwardRefRenderFunction<AudioGeneratorRef, {}> = (props, ref) => {
  const [lyrics, setLyrics] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isHealing, setIsHealing] = useState(false);
  const [generationStep, setGenerationStep] = useState('');
  const [synthesizedLyrics, setSynthesizedLyrics] = useState<string>('');

  useEffect(() => {
    if (error) {
      setIsHealing(true);
    }
  }, [error]);

  const handleHealingComplete = () => {
    setIsHealing(false);
  };

  const handleGenerate = useCallback(async (lyricsToSynthesize: string) => {
    if (!lyricsToSynthesize.trim()) {
      setError('Lyrics cannot be empty. Please generate lyrics using a text tool first.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setSynthesizedLyrics('');

    try {
      setGenerationStep('Synthesizing audio from lyrics...');
      const audioBase64 = await generateSpeech(lyricsToSynthesize);
      
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      const audioBuffer = await decodeAudioData(decode(audioBase64), audioContext, 24000, 1);
      const source = audioContext.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(audioContext.destination);
      source.start(0);
      setSynthesizedLyrics(lyricsToSynthesize); // Show the lyrics that were used for synthesis
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred during audio synthesis.');
      console.error(err);
    } finally {
      setIsLoading(false);
      setGenerationStep('');
    }
  }, []);

  useImperativeHandle(ref, () => ({
    triggerGeneration: (voicePrompt: string) => {
      // This tool doesn't use prompts directly, but we can accept lyrics this way.
      setLyrics(voicePrompt);
      handleGenerate(voicePrompt);
    }
  }));

  return (
    <div className="w-full h-full p-4 md:p-6 border-2 border-cyan-500/30 bg-gray-900/40 rounded-lg shadow-[0_0_25px_rgba(0,255,255,0.15)] flex flex-col gap-6">
      <h2 className="text-xl text-cyan-400/80 tracking-widest uppercase text-center">
        &gt; Music & Song Creator &lt;
      </h2>
      <div>
        <label htmlFor="audio-prompt-input" className="block text-cyan-400 text-sm mb-2 tracking-wider uppercase">
          &gt; LYRICS INPUT (Generate with a text tool first):
        </label>
        <textarea
          id="audio-prompt-input"
          value={lyrics}
          onChange={(e) => setLyrics(e.target.value)}
          placeholder={'Paste lyrics here to synthesize audio...'}
          className="w-full h-32 p-3 bg-black/50 border border-cyan-400/50 rounded-md focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 focus:outline-none transition-all duration-300 text-gray-200 caret-cyan-400 resize-none"
          disabled={isLoading}
        />
      </div>
      
      <div className="flex justify-center items-center">
        <button
          onClick={() => handleGenerate(lyrics)}
          disabled={isLoading}
          className="relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-cyan-500 to-blue-500 group-hover:from-cyan-500 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-cyan-800 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span className="relative px-8 py-3 transition-all ease-in duration-75 bg-gray-900 rounded-md group-hover:bg-opacity-0">
            {isLoading ? 'SYNTHESIZING...' : 'SYNTHESIZE AUDIO'}
          </span>
        </button>
      </div>

      <div 
        className="min-h-[320px] w-full p-4 border border-dashed border-cyan-500/20 bg-black/30 rounded-lg mt-4 overflow-y-auto"
      >
        {isLoading && (
            <div className="flex flex-col items-center gap-4 text-cyan-300">
                <LoadingSpinner />
                <p className="tracking-widest animate-pulse">{generationStep}</p>
            </div>
        )}
        {error && isHealing && (
          <SelfHealingAnimation error={error} onComplete={handleHealingComplete} />
        )}
        {error && !isHealing && (
             <div className="text-red-400 text-center p-4 bg-red-900/30 rounded-md border border-red-500/50">
                <p className="font-bold">GENERATION FAILED</p>
                <p>{error}</p>
                <button onClick={() => setError(null)} className="mt-2 text-xs text-cyan-300 underline">Dismiss</button>
            </div>
        )}
        {synthesizedLyrics && !isLoading && !error &&(
            <div>
                <p className="text-green-400 tracking-wider mb-4">&gt; AUDIO_SYNTHESIZED_AND_PLAYED_SUCCESSFULLY</p>
                <p className="text-cyan-400 tracking-wider mb-2">&gt; SYNTHESIZED_LYRICS:</p>
                <pre className="text-gray-300 whitespace-pre-wrap font-sans">{synthesizedLyrics}</pre>
            </div>
        )}
         {!isLoading && !error && !synthesizedLyrics && (
            <p className="text-cyan-200/60 tracking-widest">Music Core Standby...</p>
         )}
      </div>
    </div>
  );
};

export default forwardRef(AudioGenerator);