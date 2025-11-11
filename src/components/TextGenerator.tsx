import React, { useState, useCallback, useRef, useEffect } from 'react';
import { generateSpeech } from '../services/geminiService';
import LoadingSpinner from './LoadingSpinner';
import { useServerStatus } from '../contexts/ServerStatusContext';
import { useToast } from '../contexts/ToastContext';
import SelfHealingAnimation from './SelfHealingAnimation';
import { decode, decodeAudioData } from '../utils/audio';
import { PlayIcon } from './icons/PlayIcon';
import { StopIcon } from './icons/StopIcon';
import { BoldIcon, ItalicIcon, ListIcon } from './icons/FormatIcons';
import { OmniCoreIcon } from './icons/OmniCoreIcon';
import { UserIcon } from './icons/UserIcon';
import { Message } from '../hooks/useChatHistory';

const MarkdownRenderer: React.FC<{ content: string }> = ({ content }) => {
    const formattedContent = content
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/```([\s\S]*?)```/g, '<pre class="bg-black/50 p-2 my-2 rounded-md whitespace-pre-wrap font-sans text-sm"><code>$1</code></pre>')
        .replace(/`(.*?)`/g, '<code class="bg-black/50 px-1 rounded">$1</code>')
        .replace(/^(# .*?$)/gm, '<h2>$1</h2>')
        .replace(/^(## .*?$)/gm, '<h3>$1</h3>')
        .replace(/^(### .*?$)/gm, '<h4>$1</h4>')
        .replace(/^- (.*?$)/gm, '<ul class="list-disc list-inside ml-4"><li>$1</li></ul>')
        .replace(/\n/g, '<br />');
    return <div className="prose prose-invert text-gray-300" dangerouslySetInnerHTML={{ __html: formattedContent }} />;
};

interface TextGeneratorProps {
  activeTool: string;
  conversation: Message[];
  onSendMessage: (message: string) => Promise<void>;
}

const TextGenerator: React.FC<TextGeneratorProps> = ({ activeTool, conversation, onSendMessage }) => {
  const [prompt, setPrompt] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isHealing, setIsHealing] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const outputRef = useRef<HTMLDivElement>(null);
  const promptInputRef = useRef<HTMLTextAreaElement>(null);
  const { isOnline } = useServerStatus();
  const { showToast } = useToast();
  
  const lastMessage = conversation[conversation.length - 1];
  const isAiThinking = isLoading || (conversation.length > 0 && lastMessage?.role === 'user');


  const handleHealingComplete = () => setIsHealing(false);

  useEffect(() => {
    if (error) setIsHealing(true);
  }, [error]);

  const handleGenerate = useCallback(async (promptToUse: string) => {
    if (!isOnline) {
      setError('Server is offline. Please check your connection and try again.');
      return;
    }
    if (!promptToUse.trim()) {
      setError('Prompt cannot be empty.');
      return;
    }

    setIsLoading(true);
    setError(null);
    try {
        await onSendMessage(promptToUse);
    } catch (err) {
      let friendlyError = 'An unknown error occurred during generation.';
       if (err instanceof Error) {
        if (err.message.includes('400')) {
          friendlyError = 'The request was malformed. Please check your prompt for any unusual content.';
        } else if (err.message.includes('503')) {
          friendlyError = 'The AI service is temporarily unavailable. Please try again later.';
        } else {
           friendlyError = err.message;
        }
      }
      setError(`Generation failed: ${friendlyError}`);
    } finally {
        setIsLoading(false);
        setPrompt('');
    }
  }, [isOnline, onSendMessage]);

  const handleReadAloud = async (text: string) => {
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }
    if (!isOnline) {
      showToast('Cannot read aloud. Server is offline.', 'error');
      return;
    }
    try {
      setIsSpeaking(true);
      const audioBase64 = await generateSpeech(text);
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      const audioBuffer = await decodeAudioData(decode(audioBase64), audioContext, 24000, 1);
      const source = audioContext.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(audioContext.destination);
      source.start(0);
      source.onended = () => setIsSpeaking(false);
    } catch (e) {
      setError("Text-to-speech generation failed.");
      setIsSpeaking(false);
    }
  };

  const applyFormat = (format: 'bold' | 'italic' | 'list') => {
    const textarea = promptInputRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = prompt.substring(start, end);

    let newText;
    switch (format) {
      case 'bold':
        newText = `**${selectedText}**`;
        break;
      case 'italic':
        newText = `*${selectedText}*`;
        break;
      case 'list':
        newText = `\n- ${selectedText.replace(/\n/g, '\n- ')}`;
        break;
    }
    setPrompt(prompt.substring(0, start) + newText + prompt.substring(end));
    textarea.focus();
  };


  useEffect(() => {
    outputRef.current?.scrollTo({ top: outputRef.current.scrollHeight, behavior: 'smooth' });
  }, [conversation]);

  return (
    <div className="w-full h-full p-4 md:p-6 border-2 border-cyan-500/30 bg-gray-900/40 rounded-lg shadow-[0_0_25px_rgba(0,255,255,0.15)] flex flex-col gap-4">
      <h2 className="text-xl text-cyan-400/80 tracking-widest uppercase text-center">
        &gt; {activeTool} &lt;
      </h2>
      <div 
        ref={outputRef}
        className="flex-grow min-h-[400px] w-full p-4 border border-dashed border-cyan-500/20 bg-black/30 rounded-lg overflow-y-auto space-y-6"
      >
        {conversation.length === 0 && !isAiThinking && !error && (
            <p className="text-cyan-200/60 tracking-widest text-center h-full flex items-center justify-center">CORE STANDBY // AWAITING DIRECTIVE</p>
        )}
        {conversation.map((msg, index) => (
          <div key={index} className={`flex items-start gap-4 ${msg.role === 'user' ? 'justify-end' : ''}`}>
            {msg.role === 'model' && <OmniCoreIcon className="w-8 h-8 text-cyan-400 flex-shrink-0 mt-1" />}
            <div className={`p-4 rounded-lg max-w-xl ${msg.role === 'user' ? 'bg-cyan-900/60' : 'bg-gray-800/60'}`}>
              <MarkdownRenderer content={msg.text} />
              {msg.role === 'model' && msg.text && !msg.text.startsWith("Error:") && (
                 <button onClick={() => handleReadAloud(msg.text)} className="mt-2 text-cyan-400 hover:text-cyan-200" aria-label={isSpeaking ? "Stop Reading" : "Read Aloud"}>
                    {isSpeaking ? <StopIcon className="w-5 h-5" /> : <PlayIcon className="w-5 h-5" />}
                 </button>
              )}
            </div>
             {msg.role === 'user' && <UserIcon className="w-8 h-8 text-cyan-200/80 flex-shrink-0 mt-1" />}
          </div>
        ))}
        {isAiThinking && (
            <div className="flex items-start gap-4">
                <OmniCoreIcon className="w-8 h-8 text-cyan-400 flex-shrink-0 mt-1 animate-pulse" />
                <div className="p-4 rounded-lg bg-gray-800/60">
                    <LoadingSpinner />
                </div>
            </div>
        )}
         {error && isHealing && (
          <div className="w-full flex justify-center">
            <SelfHealingAnimation error={error} onComplete={handleHealingComplete} />
          </div>
        )}
        {error && !isHealing && (
             <div className="text-red-400 text-center p-4 bg-red-900/30 rounded-md border border-red-500/50">
                <p className="font-bold">SYSTEM ERROR</p>
                <p>{error}</p>
                <button onClick={() => setError(null)} className="mt-2 text-xs text-cyan-300 underline">Dismiss</button>
            </div>
        )}
      </div>

      <div>
        <div className="bg-black/50 border border-cyan-400/50 rounded-t-md p-2 flex items-center gap-2">
            <button onClick={() => applyFormat('bold')} className="p-1 hover:bg-cyan-500/20 rounded"><BoldIcon className="w-5 h-5 text-cyan-300" /></button>
            <button onClick={() => applyFormat('italic')} className="p-1 hover:bg-cyan-500/20 rounded"><ItalicIcon className="w-5 h-5 text-cyan-300" /></button>
            <button onClick={() => applyFormat('list')} className="p-1 hover:bg-cyan-500/20 rounded"><ListIcon className="w-5 h-5 text-cyan-300" /></button>
        </div>
        <textarea
          ref={promptInputRef}
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleGenerate(prompt);
            }
          }}
          placeholder={`Send a message to ${activeTool}...`}
          className="w-full h-24 p-3 bg-black/50 border border-t-0 border-cyan-400/50 rounded-b-md focus:ring-2 focus:ring-cyan-400 focus:outline-none transition-all duration-300 text-gray-200 caret-cyan-400 resize-none"
          disabled={isLoading}
        />
        <button
          onClick={() => handleGenerate(prompt)}
          disabled={isLoading || !isOnline}
          className="w-full mt-2 py-2 text-center bg-cyan-600 hover:bg-cyan-500 text-white rounded-md transition-colors duration-300 disabled:opacity-50"
        >
          {isLoading ? 'Processing...' : 'Send Message'}
        </button>
      </div>
    </div>
  );
};

export default TextGenerator;
