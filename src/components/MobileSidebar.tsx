import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useApp } from '../contexts/AppContext';
import { Chat } from '../hooks/useChatHistory';
import { PlusIcon } from './icons/PlusIcon';
import { ChatIcon } from './icons/ChatIcon';
import { TrashIcon } from './icons/TrashIcon';
import { UserIcon } from './icons/UserIcon';
import ServerStatus from './ServerStatus';

interface MobileSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  // Props from ChatHistory
  chats: Chat[];
  activeChatId: string | null;
  onSelectChat: (id: string) => void;
  onNewChat: () => void;
  onDeleteChat: (id: string) => void;
}

const MobileSidebar: React.FC<MobileSidebarProps> = ({
  isOpen,
  onClose,
  chats,
  activeChatId,
  onSelectChat,
  onNewChat,
  onDeleteChat,
}) => {
  const { user, logout } = useAuth();
  const { setCurrentPage } = useApp();

  const handleSelectChat = (id: string) => {
    onSelectChat(id);
    onClose(); // Close sidebar on selection
  };
  
  const handleNewChat = () => {
    onNewChat();
    onClose();
  };

  const handleProfileClick = () => {
    setCurrentPage('PROFILE');
    onClose();
  };

  return (
    <>
      {/* Overlay */}
      <div 
        className={`fixed inset-0 bg-black/60 z-30 transition-opacity duration-300 lg:hidden ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
        aria-hidden="true"
      />
      
      {/* Sidebar */}
      <aside 
        className={`fixed top-0 left-0 h-full w-72 flex flex-col gap-4 p-4 border-r-2 border-cyan-500/30 bg-gray-900 z-40 transition-transform duration-300 ease-in-out lg:hidden ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="mobile-sidebar-title"
      >
        {/* User Profile Section */}
        {user && (
          <div 
            onClick={handleProfileClick}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-cyan-900/50 cursor-pointer"
          >
            <UserIcon className="w-6 h-6 text-cyan-300"/>
            <div>
              <p id="mobile-sidebar-title" className="font-bold text-white">{user.name}</p>
              <p className="text-xs text-gray-400">{user.email}</p>
            </div>
          </div>
        )}

        {/* New Chat Button */}
        <button
          onClick={handleNewChat}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 border border-cyan-500/50 text-cyan-300 rounded-md hover:bg-cyan-500/20 hover:text-cyan-100 transition-colors"
        >
          <PlusIcon className="w-5 h-5" />
          NEW CHAT
        </button>
        
        {/* Chat History */}
        <div className="flex-grow overflow-y-auto pr-2 space-y-2 border-t border-cyan-500/20 pt-4">
          <p className="text-xs text-gray-500 uppercase tracking-widest px-2 mb-2">History</p>
          {chats.map(chat => (
            <div
              key={chat.id}
              onClick={() => handleSelectChat(chat.id)}
              className={`group p-3 rounded-lg flex items-center justify-between gap-2 transition-colors cursor-pointer ${activeChatId === chat.id ? 'bg-cyan-700/60' : 'hover:bg-cyan-900/50'}`}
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
        
        {/* Footer with status and logout */}
        <div className="border-t border-cyan-500/20 pt-4 space-y-4">
            <div className="px-2">
                <ServerStatus />
            </div>
            <button
              onClick={logout}
              className="w-full px-4 py-2 border border-red-500/50 text-red-400 rounded-md hover:bg-red-500/20 hover:text-red-300 transition-colors text-sm tracking-widest"
            >
              LOGOUT
            </button>
        </div>
      </aside>
    </>
  );
};

export default MobileSidebar;