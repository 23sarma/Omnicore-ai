import { useState, useEffect, useCallback } from 'react';
import { Tool, allTools } from '../components/ModuleLibrary';

export interface Message {
  role: 'user' | 'model';
  text: string;
}

export interface Chat {
  id: string;
  title: string;
  messages: Message[];
  tool: Tool;
  createdAt: number;
}

const CHAT_HISTORY_KEY = 'omnicore_chat_history';

export const useChatHistory = () => {
  const [chats, setChats] = useState<Chat[]>([]);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);

  useEffect(() => {
    try {
      const savedChatsRaw = localStorage.getItem(CHAT_HISTORY_KEY);
      if (savedChatsRaw) {
        const savedChats: Chat[] = JSON.parse(savedChatsRaw);
        setChats(savedChats);
        if (savedChats.length > 0) {
          // Set the most recent chat as active on load
          setActiveChatId(savedChats[0].id);
        }
      }
    } catch (error) {
      console.error("Failed to load chat history from localStorage", error);
    }
  }, []);

  const saveChats = useCallback((updatedChats: Chat[]) => {
    try {
      // Sort by most recent before saving
      updatedChats.sort((a, b) => b.createdAt - a.createdAt);
      setChats(updatedChats);
      localStorage.setItem(CHAT_HISTORY_KEY, JSON.stringify(updatedChats));
    } catch (error) {
      console.error("Failed to save chat history to localStorage", error);
    }
  }, []);

  const createNewChat = useCallback(() => {
    const newChat: Chat = {
      id: `chat-${Date.now()}`,
      title: 'New Conversation',
      messages: [],
      tool: allTools.find(t => t.type === 'Text') || allTools[0], // Default to first text tool
      createdAt: Date.now(),
    };
    const updatedChats = [newChat, ...chats];
    saveChats(updatedChats);
    setActiveChatId(newChat.id);
  }, [chats, saveChats]);

  const deleteChat = useCallback((chatId: string) => {
    const updatedChats = chats.filter(chat => chat.id !== chatId);
    saveChats(updatedChats);
    if (activeChatId === chatId) {
      setActiveChatId(updatedChats.length > 0 ? updatedChats[0].id : null);
    }
  }, [chats, activeChatId, saveChats]);

  const updateChat = useCallback((chatId: string, updates: Partial<Chat>, silent = false) => {
    const updatedChats = chats.map(chat => {
      if (chat.id === chatId) {
        // Create a new title from the first user message if it's a new chat
        const isNewChat = chat.messages.length === 0 && updates.messages && updates.messages.length > 0;
        const newTitle = isNewChat 
          ? updates.messages![0].text.substring(0, 30) + (updates.messages![0].text.length > 30 ? '...' : '')
          : chat.title;

        return { ...chat, ...updates, title: newTitle, createdAt: Date.now() };
      }
      return chat;
    });

    if (silent) {
        // Silently update state without re-saving immediately for performance during streaming
        setChats(prev => {
            const sorted = updatedChats.sort((a, b) => b.createdAt - a.createdAt);
            return sorted;
        });
        // Debounce saving? For now, we save on every chunk which is not ideal but works.
        localStorage.setItem(CHAT_HISTORY_KEY, JSON.stringify(updatedChats));
    } else {
        saveChats(updatedChats);
    }
  }, [chats, saveChats]);

  const getActiveChat = useCallback(() => {
    return chats.find(chat => chat.id === activeChatId) || null;
  }, [chats, activeChatId]);

  return {
    chats,
    activeChatId,
    setActiveChatId,
    createNewChat,
    deleteChat,
    updateChat,
    getActiveChat,
  };
};