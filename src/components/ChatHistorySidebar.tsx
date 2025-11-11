import React from 'react';
import { Chat } from '../hooks/useChatHistory';
import { PlusIcon } from './icons/PlusIcon';
import { ChatIcon } from './icons/ChatIcon';
import { TrashIcon } from './icons/TrashIcon';

interface ChatHistorySidebarProps {
  chats: Chat[];
  activeChatId: string | null;
  onSelectChat: (id: string) => void;
  onNewChat: () => void;
  onDeleteChat: (id: string) => void;
}

const ChatHistorySidebar: React.FC<ChatHistorySidebarProps> = ({
  chats,
  activeChatId,
  onSelectChat,
  onNewChat,
  onDeleteChat,
}) => {
  return (
    <div className="hidden lg:flex w-64 flex-shrink-0 flex-col gap-4 p-4 border-2 border-cyan-500/30 bg-gray-900/40 rounded-lg shadow-[0_0_25px_rgba(0,255,255,0.15)]">
      <button
        onClick={onNewChat}
        className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-cyan-500/50 text-cyan-300 rounded-md hover:bg-cyan-500/20 hover:text-cyan-100 transition-all duration-300 text-sm tracking-widest"
      >
        <PlusIcon className="w-5 h-5" />
        NEW CHAT
      </button>
      <div className="flex-grow overflow-y-auto pr-2 space-y-2">
        {chats.map(chat => (
          <div
            key={chat.id}
            onClick={() => onSelectChat(chat.id)}
            className={`
              group p-3 rounded-lg flex items-center justify-between gap-2 transition-colors duration-200 cursor-pointer
              ${activeChatId === chat.id ? 'bg-cyan-700/60' : 'hover:bg-cyan-900/50'}
            `}
          >
            <div className="flex items-center gap-3 overflow-hidden">
                <ChatIcon className="w-5 h-5 flex-shrink-0 text-cyan-400" />
                <p className="text-sm text-gray-200 truncate">{chat.title}</p>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDeleteChat(chat.id);
              }}
              className="p-1 rounded-full text-gray-400 opacity-0 group-hover:opacity-100 hover:bg-red-500/20 hover:text-red-300 transition-opacity"
              aria-label="Delete chat"
            >
              <TrashIcon className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChatHistorySidebar;