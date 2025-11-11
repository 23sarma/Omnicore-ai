import React, { useState, useEffect, useCallback, useRef, useImperativeHandle, forwardRef } from 'react';
// Fix: Changed import to simulationService to match component's purpose.
import { generateVideo } from '../services/simulationService';
import LoadingSpinner from './LoadingSpinner';
import { useToast } from '../contexts/ToastContext';
import SelfHealingAnimation from './SelfHealingAnimation';

const progressMessages = [
    'Initializing quantum video core...',
    'Rendering photonic sequences...',
    'Compressing temporal data stream...',
    'Assembling final visual output...',
    'Finalizing video synchronization...',
    'Almost there...',
];

export interface VideoGeneratorRef {
    triggerGeneration: (prompt: string) => void;
}

const VideoGenerator = forwardRef<VideoGeneratorRef, {}>((props, ref) => {
    const [prompt, setPrompt] = useState<string>('A neon hologram of a cat driving a futuristic car at top speed.');
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [isHealing, setIsHealing] = useState(false);
    const [videoUrl, setVideoUrl] = useState<string | null>(null);
    const [progressMessage, setProgressMessage] = useState<string>('');
    const { showToast } = useToast();

    useEffect(() => {
        if (error) {
          setIsHealing(true);
        }
    }, [error]);

    const handleHealingComplete = () => {
        setIsHealing(false);
    };

    useEffect(() => {
        let interval: number;
        if (isLoading && !videoUrl) {
            setProgressMessage(progressMessages[0]);
            interval = window.setInterval(() => {
                setProgressMessage(prev => {
                    const currentIndex = progressMessages.indexOf(prev);
                    const nextIndex = (currentIndex + 1) % progressMessages.length;
                    return progressMessages[nextIndex];
                });
            }, 1000); // Faster progress for simulation
        }
        return () => clearInterval(interval);
    }, [isLoading, videoUrl]);

    const handleGenerate = useCallback(async (promptToUse: string) => {
        if (!promptToUse.trim()) {
            setError('Prompt cannot be empty.');
            return;
        }

        setIsLoading(true);
        setError(null);
        setVideoUrl(null);

        try {
            showToast("Video generation simulation initiated.", "info");
            const url = await generateVideo(promptToUse);
            setVideoUrl(url);
        } catch (err) {
            console.error("Video Generation Error:", err);
            setError(err instanceof Error ? err.message : "An unknown error occurred during simulation.");
        } finally {
            setIsLoading(false);
        }
    }, [showToast]);
    
    useImperativeHandle(ref, () => ({
        triggerGeneration: (voicePrompt: string) => {
            setPrompt(voicePrompt);
            handleGenerate(voicePrompt);
        }
    }));
    
    useEffect(() => {
        // Cleanup for blob URLs if they were used
        return () => {
            if (videoUrl && videoUrl.startsWith('blob:')) {
                URL.revokeObjectURL(videoUrl);
            }
        };
    }, [videoUrl]);

    return (
        <div className="w-full h-full p-4 md:p-6 border-2 border-cyan-500/30 bg-gray-900/40 rounded-lg shadow-[0_0_25px_rgba(0,255,255,0.15)] flex flex-col gap-6">
            <h2 className="text-xl text-cyan-400/80 tracking-widest uppercase text-center">
                &gt; Video Generator &lt;
            </h2>
            <div>
                <label htmlFor="video-prompt-input" className="block text-cyan-400 text-sm mb-2 tracking-wider">
                    &gt; VIDEO_PROMPT_INPUT:
                </label>
                <textarea
                    id="video-prompt-input"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Describe the video you want to create..."
                    className="w-full h-32 p-3 bg-black/50 border border-cyan-400/50 rounded-md focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 focus:outline-none transition-all duration-300 text-gray-200 caret-cyan-400 resize-none"
                    disabled={isLoading}
                />
            </div>

            <div className="flex justify-center">
                <button
                    onClick={() => handleGenerate(prompt)}
                    disabled={isLoading}
                    className="relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-cyan-500 to-blue-500 group-hover:from-cyan-500 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-cyan-800 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <span className="relative px-8 py-3 transition-all ease-in duration-75 bg-gray-900 rounded-md group-hover:bg-opacity-0">
                        {isLoading ? 'GENERATING...' : 'GENERATE VIDEO'}
                    </span>
                </button>
            </div>

            <div className="min-h-[320px] w-full flex items-center justify-center p-4 border border-dashed border-cyan-500/20 bg-black/30 rounded-lg mt-4">
                {isLoading && (
                    <div className="flex flex-col items-center gap-4 text-cyan-300 text-center">
                        <LoadingSpinner />
                        <p className="tracking-widest font-bold">SIMULATION IN PROGRESS</p>
                        <p className="mt-4 text-sm animate-pulse">{progressMessage}</p>
                    </div>
                )}
                {error && isHealing && (
                    <SelfHealingAnimation error={error} onComplete={handleHealingComplete} />
                )}
                {error && !isHealing && (
                    <div className="text-red-400 text-center p-4 bg-red-900/30 rounded-md border border-red-500/50">
                        <p className="font-bold">SYSTEM ERROR</p>
                        <p>{error}</p>
                        <button onClick={() => setError(null)} className="mt-2 text-xs text-cyan-300 underline">Dismiss</button>
                    </div>
                )}
                {videoUrl && !isLoading && !error && (
                    <div className="flex flex-col items-center gap-4 w-full">
                        <p className="text-cyan-400 tracking-wider mb-2">&gt; RENDERED_VIDEO_OUTPUT:</p>
                        <video
                            src={videoUrl}
                            controls
                            autoPlay
                            loop
                            className="max-w-full h-auto max-h-72 rounded-lg shadow-2xl shadow-cyan-500/20"
                        />
                         <a 
                            href={videoUrl} 
                            download="omnicore-video.mp4"
                            className="mt-4 px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-md transition-colors duration-300"
                        >
                            Download Video
                        </a>
                    </div>
                )}
                {!isLoading && !error && !videoUrl && (
                    <p className="text-cyan-200/60 tracking-widest">Video Core Standby...</p>
                )}
            </div>
        </div>
    );
});
VideoGenerator.displayName = "VideoGenerator";

export default VideoGenerator;