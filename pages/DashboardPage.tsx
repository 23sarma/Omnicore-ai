import React, { useState, useCallback, useRef, useEffect } from 'react';
import Header from '../components/Header';
import ImageGenerator from '../components/LogoGenerator';
import * as geminiService from '../services/geminiService';
import TextGenerator from '../components/TextGenerator';
import VoiceControlButton from '../components/VoiceControlButton';
import { useSpeechRecognition } from '../hooks/useSpeechRecognition';
import { useToast } from '../contexts/ToastContext';
import VideoGenerator, { VideoGeneratorRef } from '../components/VideoGenerator';
import AudioGenerator, { AudioGeneratorRef } from '../components/AudioGenerator';
import { useServerStatus } from '../contexts/ServerStatusContext';
import ModuleLibrary, { allTools, Tool } from '../components/ModuleLibrary';
import Footer from '../components/Footer';
import WelcomeOverlay from '../components/WelcomeOverlay';
import AutonomousCore from '../components/AutonomousCore';
import { useChatHistory, Message } from '../hooks/useChatHistory';
import ChatHistorySidebar from '../components/ChatHistorySidebar';

const DashboardPage: React.FC = () => {
  const { showToast } = useToast();
  const { isOnline } = useServerStatus();
  
  const {
    chats,
    activeChatId,
    setActiveChatId,
    createNewChat,
    deleteChat,
    updateChat,
    getActiveChat,
  } = useChatHistory();
  
  const activeChat = getActiveChat();
  const [activeTool, setActiveTool] = useState<Tool>(activeChat?.tool || allTools[0]);

  const [imagePrompt, setImagePrompt] = useState<string>('');
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isImageLoading, setIsImageLoading] = useState<boolean>(false);
  const [imageError, setImageError] = useState<string | null>(null);

  const videoGeneratorRef = useRef<VideoGeneratorRef>(null);
  const audioGeneratorRef = useRef<AudioGeneratorRef>(null);

  const { transcript, isListening, startListening, stopListening } = useSpeechRecognition();

  useEffect(() => {
    // When the active chat changes, update the active tool
    if (activeChat) {
      setActiveTool(activeChat.tool);
    } else {
      // Default to the first tool if no chats exist
      setActiveTool(allTools[0]);
    }
  }, [activeChatId, activeChat]);


  const handleGenerateImage = useCallback(async (promptToUse: string) => {
    if (!isOnline) {
      showToast('Cannot initiate generation. Server is offline.', 'error');
      return;
    }
    if (!promptToUse.trim()) {
      setImageError('Prompt cannot be empty.');
      return;
    }
    setIsImageLoading(true);
    setImageError(null);
    setGeneratedImage(null);
    try {
      const imageUrl = await geminiService.generateImage(promptToUse);
      setGeneratedImage(imageUrl);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      setImageError(`Image generation failed: ${errorMessage}`);
      console.error(err);
    } finally {
      setIsImageLoading(false);
    }
  }, [isOnline, showToast]);

  const handleSendMessage = async (message: string) => {
    if (!activeChatId) {
        showToast('Please select or create a new chat first.', 'error');
        return;
    }

    const userMessage: Message = { role: 'user', text: message };
    const currentHistory = activeChat?.messages || [];
    updateChat(activeChatId, { messages: [...currentHistory, userMessage] });

    const apiHistory = currentHistory.map(msg => ({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.text }],
    }));

    try {
        const stream = geminiService.generateChatTextStream(apiHistory, message, activeTool.name);
        let fullResponse = '';
        
        const modelMessage: Message = { role: 'model', text: '' };
        updateChat(activeChatId, { messages: [...currentHistory, userMessage, modelMessage] });

        for await (const chunk of stream) {
            fullResponse += chunk;
            const updatedMessages = [...currentHistory, userMessage, { role: 'model', text: fullResponse }];
            updateChat(activeChatId, { messages: updatedMessages }, true); // Silent update
        }
    } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
        const modelErrorMessage: Message = { role: 'model', text: `Error: ${errorMessage}` };
        updateChat(activeChatId, { messages: [...currentHistory, userMessage, modelErrorMessage] });
    }
  };


  const handleToolSelect = (tool: Tool) => {
    setActiveTool(tool);
    if (tool.type === 'Image') {
      setImagePrompt(tool.defaultPrompt || '');
      setGeneratedImage(null);
      setImageError(null);
    }
    // For text tools, associate the tool with the current chat
    if (tool.type === 'Text' && activeChatId) {
        updateChat(activeChatId, { tool: tool });
    }
  };

  const processVoiceCommand = (command: string) => {
    // This function can be expanded, but for now we simplify it
    showToast(`Voice command not implemented for chat view yet.`, 'info');
  };

  useEffect(() => {
    if (!isListening && transcript) {
      processVoiceCommand(transcript);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isListening, transcript]);

  const renderActiveTool = () => {
    const isTextTool = activeTool.type === 'Text' || activeTool.type === 'Knowledge' || activeTool.type === 'System' || activeTool.type === 'Business' || activeTool.type === 'Productivity' || activeTool.type === 'Lifestyle';

    if (isTextTool) {
      return (
        <TextGenerator 
          key={activeChatId} // Re-mount when chat changes
          activeTool={activeTool.name} 
          conversation={activeChat?.messages || []}
          onSendMessage={handleSendMessage}
        />
      );
    }

    switch (activeTool.type) {
      case 'Image':
        return (
          <ImageGenerator
            toolType={activeTool.name as 'Logo' | 'Photo'}
            prompt={imagePrompt}
            setPrompt={setImagePrompt}
            handleGenerate={() => handleGenerateImage(imagePrompt)}
            isLoading={isImageLoading}
            generatedImage={generatedImage}
            error={imageError}
            setError={setImageError}
          />
        );
      case 'Video':
        return <VideoGenerator ref={videoGeneratorRef} />;
      case 'Audio':
        return <AudioGenerator ref={audioGeneratorRef} />;
      default:
        return (
            <div className="w-full h-full p-4 md:p-6 border-2 border-cyan-500/30 bg-gray-900/40 rounded-lg shadow-[0_0_25px_rgba(0,255,255,0.15)] flex flex-col items-center justify-center">
                <p className="text-cyan-200/60 tracking-widest">Select a tool to begin.</p>
            </div>
        );
    }
  };
  
  return (
    <div className="min-h-screen bg-black text-gray-200 font-mono flex flex-col items-center p-4 sm:p-8 selection:bg-cyan-500 selection:text-black">
       <div 
        className="fixed inset-0 z-[-1] bg-black"
        style={{
          backgroundImage: 'radial-gradient(circle at 25% 25%, rgba(0, 255, 255, 0.1) 0%, rgba(0, 255, 255, 0) 25%), radial-gradient(circle at 75% 75%, rgba(0, 100, 255, 0.1) 0%, rgba(0, 100, 255, 0) 25%)',
        }}
      />
       <div 
        className="fixed inset-0 z-[-1] opacity-20"
        style={{
          backgroundImage: 'linear-gradient(rgba(0,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,255,0.2) 1px, transparent 1px)',
          backgroundSize: '2rem 2rem',
          animation: 'pan 60s linear infinite',
        }}
      />
      <style>{`
        @keyframes pan {
          0% { background-position: 0 0; }
          100% { background-position: 100rem 100rem; }
        }
      `}</style>
      
      <WelcomeOverlay />

      <div className="w-full max-w-[100rem] flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow my-8 w-full flex gap-8">
            <ChatHistorySidebar 
                chats={chats}
                activeChatId={activeChatId}
                onSelectChat={setActiveChatId}
                onNewChat={createNewChat}
                onDeleteChat={deleteChat}
            />
          <div className="flex-grow grid grid-cols-1 lg:grid-cols-5 gap-8">
            <div className="lg:col-span-3">
              {renderActiveTool()}
            </div>
            <div className="lg:col-span-2 flex flex-col gap-8">
                <AutonomousCore />
                <ModuleLibrary onSelectTool={handleToolSelect} activeToolName={activeTool.name} />
            </div>
          </div>
        </main>
        <Footer />
        <VoiceControlButton 
            isListening={isListening} 
            onStart={startListening} 
            onStop={stopListening} 
        />
      </div>
    </div>
  );
};

export default DashboardPage;