import React, { useState, useEffect, useMemo } from 'react';
import LoadingSpinner from './LoadingSpinner';
import SelfHealingAnimation from './SelfHealingAnimation';
import { useServerStatus } from '../contexts/ServerStatusContext';
import { useToast } from '../contexts/ToastContext';

interface ImageGeneratorProps {
  toolType: 'Logo' | 'Photo';
  prompt: string;
  setPrompt: (prompt: string) => void;
  handleGenerate: () => void;
  isLoading: boolean;
  generatedImage: string | null;
  error: string | null;
  setError: (error: string | null) => void;
}

const ImageGenerator: React.FC<ImageGeneratorProps> = ({
  toolType,
  prompt,
  setPrompt,
  handleGenerate,
  isLoading,
  generatedImage,
  error,
  setError,
}) => {
  const [svgDataUrl, setSvgDataUrl] = useState<string | null>(null);
  const [isHealing, setIsHealing] = useState(false);
  const { isOnline } = useServerStatus();
  const { showToast } = useToast();
  
  const uiStrings = useMemo(() => ({
    title: toolType === 'Logo' ? 'Logo Creator' : 'Photo Generator',
    inputLabel: toolType === 'Logo' ? 'LOGO_PROMPT_INPUT' : 'PHOTO_PROMPT_INPUT',
    placeholder: toolType === 'Logo' ? 'Enter your logo design prompt...' : 'Describe the photo you want to create...',
  }), [toolType]);

  const fullImageUrl = useMemo(() => {
    return generatedImage ? `data:image/png;base64,${generatedImage}` : null;
  }, [generatedImage]);

  useEffect(() => {
    if (error) {
      setIsHealing(true);
    }
  }, [error]);

  useEffect(() => {
    if (fullImageUrl) {
      const img = new Image();
      img.onload = () => {
        const svgContent = `
          <svg xmlns="http://www.w3.org/2000/svg" width="${img.width}" height="${img.height}" viewBox="0 0 ${img.width} ${img.height}">
            <image href="${fullImageUrl}" width="${img.width}" height="${img.height}" />
          </svg>
        `.trim();
        const encodedSvg = encodeURIComponent(svgContent);
        setSvgDataUrl(`data:image/svg+xml;charset=utf-8,${encodedSvg}`);
      };
      img.onerror = () => {
        console.error("Failed to load image for SVG conversion.");
        setError("A client-side error occurred while processing the generated image.");
        setSvgDataUrl(null);
      };
      img.src = fullImageUrl;
    } else {
      setSvgDataUrl(null);
    }
  }, [fullImageUrl, setError]);
  
  const handleHealingComplete = () => {
    setIsHealing(false);
  };

  const onGenerateClick = () => {
    if (!isOnline) {
      showToast('Cannot initiate generation. Server is offline.', 'error');
      return;
    }
    handleGenerate();
  }

  return (
    <div className="w-full h-full p-4 md:p-6 border-2 border-cyan-500/30 bg-gray-900/40 rounded-lg shadow-[0_0_25px_rgba(0,255,255,0.15)] flex flex-col gap-6">
       <h2 className="text-xl text-cyan-400/80 tracking-widest uppercase text-center">
        &gt; {uiStrings.title} &lt;
      </h2>
      <div>
        <label htmlFor="prompt-input" className="block text-cyan-400 text-sm mb-2 tracking-wider">
          &gt; {uiStrings.inputLabel}:
        </label>
        <div className="relative">
          <textarea
            id="prompt-input"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder={uiStrings.placeholder}
            className="w-full h-32 p-3 bg-black/50 border border-cyan-400/50 rounded-md focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 focus:outline-none transition-all duration-300 text-gray-200 caret-cyan-400 resize-none"
            disabled={isLoading}
          />
        </div>
      </div>
      
      <div className="flex justify-center items-center gap-4">
        <button
          onClick={onGenerateClick}
          disabled={isLoading || !isOnline}
          className="relative inline-flex items-center justify-center p-0.5 mb-2 me-2 overflow-hidden text-sm font-medium text-gray-900 rounded-lg group bg-gradient-to-br from-cyan-500 to-blue-500 group-hover:from-cyan-500 group-hover:to-blue-500 hover:text-white dark:text-white focus:ring-4 focus:outline-none focus:ring-cyan-800 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span className="relative px-8 py-3 transition-all ease-in duration-75 bg-gray-900 rounded-md group-hover:bg-opacity-0">
            {isLoading ? 'GENERATING...' : 'INITIATE GENERATION'}
          </span>
        </button>
      </div>

      <div className="min-h-[320px] w-full flex items-center justify-center p-4 border border-dashed border-cyan-500/20 bg-black/30 rounded-lg mt-4">
        {isLoading && (
            <div className="flex flex-col items-center gap-4 text-cyan-300">
                <LoadingSpinner />
                <p className="tracking-widest">DECONSTRUCTING PROMPT...</p>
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
        {fullImageUrl && !isLoading && !error && (
            <div className="flex flex-col items-center gap-4">
                <p className="text-cyan-400 tracking-wider mb-2">&gt; RENDERED_OUTPUT:</p>
                <img 
                    src={fullImageUrl} 
                    alt="Generated Image" 
                    className="max-w-full h-auto max-h-72 rounded-lg shadow-2xl shadow-cyan-500/20"
                />
                <div className="flex flex-wrap items-center justify-center gap-4 mt-4">
                  <a 
                      href={fullImageUrl} 
                      download={`omnicore-${toolType.toLowerCase()}.png`}
                      className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-md transition-colors duration-300"
                  >
                      Download PNG
                  </a>
                  {svgDataUrl && toolType === 'Logo' && (
                    <a
                      href={svgDataUrl}
                      download="omnicore-logo.svg"
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-md transition-colors duration-300"
                    >
                      Download SVG
                    </a>
                  )}
                </div>
            </div>
        )}
         {!isLoading && !error && !fullImageUrl && (
            <p className="text-cyan-200/60 tracking-widest">Awaiting Command...</p>
         )}
      </div>
    </div>
  );
};

export default ImageGenerator;
