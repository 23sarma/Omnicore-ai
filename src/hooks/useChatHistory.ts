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

const createNewChatObject = (): Chat => ({
  id: `chat-${Date.now()}`,
  title: 'New Conversation',
  messages: [],
  tool: allTools.find(t => t.type === 'Text') || allTools[0],
  createdAt: Date.now(),
});

export const useChatHistory = () => {
  const [chats, setChats] = useState<Chat[]>([]);
  const [activeChatId, setActiveChatId] = useState<string | null>(null);

  useEffect(() => {
    try {
      const savedChatsRaw = localStorage.getItem(CHAT_HISTORY_KEY);
      if (savedChatsRaw) {
        const savedChats: Chat[] = JSON.parse(savedChatsRaw);
        if (savedChats.length > 0) {
          setChats(savedChats);
          setActiveChatId(savedChats[0].id);
          return;
        }
      }
      // If storage is empty, invalid, or has an empty array.
      const newChat = createNewChatObject();
      setChats([newChat]);
      setActiveChatId(newChat.id);
      localStorage.setItem(CHAT_HISTORY_KEY, JSON.stringify([newChat]));
    } catch (error) {
      console.error("Failed to load or initialize chat history", error);
      const newChat = createNewChatObject();
      setChats([newChat]);
      setActiveChatId(newChat.id);
    }
  }, []);

  const saveChats = useCallback((updatedChats: Chat[]) => {
    try {
      updatedChats.sort((a, b) => b.createdAt - a.createdAt);
      setChats(updatedChats);
      localStorage.setItem(CHAT_HISTORY_KEY, JSON.stringify(updatedChats));
    } catch (error) {
      console.error("Failed to save chat history to localStorage", error);
    }
  }, []);

  const createNewChat = useCallback(() => {
    const newChat = createNewChatObject();
    const updatedChats = [newChat, ...chats];
    saveChats(updatedChats);
    setActiveChatId(newChat.id);
    return newChat;
  }, [chats, saveChats]);

  const deleteChat = useCallback((chatId: string) => {
    let updatedChats = chats.filter(chat => chat.id !== chatId);
    if (updatedChats.length === 0) {
        const newChat = createNewChatObject();
        updatedChats = [newChat];
    }
    saveChats(updatedChats);
    if (activeChatId === chatId) {
      setActiveChatId(updatedChats[0].id);
    }
  }, [chats, activeChatId, saveChats]);

  const updateChat = useCallback((chatId: string, updates: Partial<Chat>, silent = false) => {
    const updatedChats = chats.map(chat => {
      if (chat.id === chatId) {
        const isNewChat = chat.messages.length === 0 && updates.messages && updates.messages.length > 0;
        const newTitle = isNewChat 
          ? updates.messages![0].text.substring(0, 30) + (updates.messages![0].text.length > 30 ? '...' : '')
          : chat.title;

        return { ...chat, ...updates, title: newTitle, createdAt: Date.now() };
      }
      return chat;
    });

    if (silent) {
        setChats(prev => updatedChats.sort((a, b) => b.createdAt - a.createdAt));
        localStorage.setItem(CHAT_HISTORY_KEY, JSON.stringify(updatedChats));
    } else {
        saveChats(updatedChats);
    }
  }, [chats, saveChats]);

  const getActiveChat = useCallback(() => {
    return chats.find(chat => chat.id === activeChatId) || (chats.length > 0 ? chats[0] : null);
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