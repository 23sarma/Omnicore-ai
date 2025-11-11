import React, { useState, useCallback, useRef, useEffect, useImperativeHandle, forwardRef } from 'react';
import { generateTextStream, generateSpeech } from '../services/simulationService';
import LoadingSpinner from './LoadingSpinner';
import { decode } from '../utils/audio';
import SelfHealingAnimation from './SelfHealingAnimation';

export interface AudioGeneratorRef {
  triggerGeneration: (prompt: string) => void;
}

const AudioGenerator: React.ForwardRefRenderFunction<AudioGeneratorRef, {}> = (props, ref) => {
  const [prompt, setPrompt] = useState<string>('Write a short, melancholic song about a robot watching the stars.');
  const [lyrics, setLyrics] = useState<string>('');
  const [audioData, setAudioData] = useState<string | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isHealing, setIsHealing] = useState(false);
  const [generationStep, setGenerationStep] = useState('');
  const outputRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (error) {
      setIsHealing(true);
    }
  }, [error]);

  const handleHealingComplete = () => {
    setIsHealing(false);
  };

  const handleGenerate = useCallback(async (promptToUse: string) => {
    if (!promptToUse.trim()) {
      setError('Prompt cannot be empty.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setLyrics('');
    setAudioData(null);
    setAudioUrl(null);
    let finalLyrics = '';

    try {
      // Step 1: Generate Lyrics (Simulated)
      setGenerationStep('Simulating creative lyric generation...');
      const stream = generateTextStream(promptToUse, 'Music & Song Creator');
      for await (const chunk of stream) {
        setLyrics((prev) => prev + chunk);
        finalLyrics += chunk;
      }

      // Step 2: Generate Audio from Lyrics (Simulated)
      setGenerationStep('Simulating audio synthesis...');
      if (finalLyrics) {
        const audioBase64 = await generateSpeech(finalLyrics);
        setAudioData(audioBase64);
      } else {
        throw new Error("Lyric simulation failed, cannot create audio.");
      }

    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      console.error(err);
    } finally {
      setIsLoading(false);
      setGenerationStep('');
    }
  }, []);

  useImperativeHandle(ref, () => ({
    triggerGeneration: (voicePrompt: string) => {
      setPrompt(voicePrompt);
      handleGenerate(voicePrompt);
    }
  }));

  useEffect(() => {
    if (audioData) {
        const processAudio = () => {
            try {
                const decodedBytes = decode(audioData);
                const wavBlob = new Blob([decodedBytes], { type: 'audio/wav' });
                const url = URL.createObjectURL(wavBlob);
                setAudioUrl(url);
            } catch (e) {
                console.error("Error processing audio:", e);
                setError("Failed to decode or play generated audio.");
            }
        };
        processAudio();
    }
     return () => {
      if (audioUrl) {
        URL.revokeObjectURL(audioUrl);
      }
    };
  }, [audioData]);

  useEffect(() => {
    if (outputRef.current) {
        outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [lyrics]);

  return (
    <div className="w-full h-full p-4 md:p-6 border-2 border-cyan-500/30 bg-gray-900/40 rounded-lg shadow-[0_0_25px_rgba(0,255,255,0.15)] flex flex-col gap-6">
      <h2 className="text-xl text-cyan-400/80 tracking-widest uppercase text-center">
        &gt; Music & Song Creator &lt;
      </h2>
      <div>
        <label htmlFor="audio-prompt-input" className="block text-cyan-400 text-sm mb-2 tracking-wider uppercase">
          &gt; SONG_CONCEPT:
        </label>
        <textarea
          id="audio-prompt-input"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder={'Describe the song you want to create...'}
          className="w-full h-32 p-3 bg-black/50 border border-cyan-400/50 rounded-md focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 focus:outline-none transition-all duration-300 text-gray-200 caret-cyan-400 resize-none"
          disabled={isLoading}
        />
      </div>
      
      <div className="flex justify-center items-center">
        <button
          onClick={() => handleGenerate(prompt)}
          disabled={isLoading}
          className="relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-cyan-500 to-blue-500 group-hover:from-cyan-500 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-cyan-800 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span className="relative px-8 py-3 transition-all ease-in duration-75 bg-gray-900 rounded-md group-hover:bg-opacity-0">
            {isLoading ? 'CREATING...' : 'COMPOSE SONG'}
          </span>
        </button>
      </div>

      <div 
        ref={outputRef}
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
        {lyrics && !isLoading &&(
            <div>
                 {audioUrl && (
                    <div className="mb-4">
                        <p className="text-cyan-400 tracking-wider mb-2">&gt; AUDIO_OUTPUT:</p>
                        <audio controls src={audioUrl} className="w-full"></audio>
                    </div>
                )}
                <p className="text-cyan-400 tracking-wider mb-2">&gt; LYRICS_OUTPUT:</p>
                <pre className="text-gray-300 whitespace-pre-wrap font-sans">{lyrics}</pre>
            </div>
        )}
         {!isLoading && !error && !lyrics && (
            <p className="text-cyan-200/60 tracking-widest">Music Core Standby...</p>
         )}
      </div>
    </div>
  );
};

export default forwardRef(AudioGenerator);