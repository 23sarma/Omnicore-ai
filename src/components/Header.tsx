import React from 'react';
import { OmniCoreIcon } from './icons/OmniCoreIcon';
import { useAuth } from '../contexts/AuthContext';
import ServerStatus from './ServerStatus';
import { useApp } from '../contexts/AppContext';
import { UserIcon } from './icons/UserIcon';

const Header: React.FC = () => {
  const { isAuthenticated, logout } = useAuth();
  const { setCurrentPage } = useApp();

  return (
    <header className="w-full text-center p-4 border-b-2 border-cyan-500/30 shadow-[0_0_15px_rgba(0,255,255,0.2)] flex items-center justify-between relative z-10">
      <div className="flex-1 flex justify-start items-center gap-4">
        <ServerStatus />
      </div>
      <div 
        className="flex-1 flex items-center justify-center gap-4 cursor-pointer"
        onClick={() => setCurrentPage('DASHBOARD')}
        aria-label="Go to Dashboard"
      >
        <OmniCoreIcon className="w-12 h-12 text-cyan-400" />
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-cyan-400 tracking-widest uppercase">
            OmniCore AI
          </h1>
        </div>
      </div>
      <div className="flex-1 flex justify-end items-center gap-4">
        {isAuthenticated && (
          <>
            <button
                onClick={() => setCurrentPage('PROFILE')}
                className="p-2 rounded-full text-cyan-300 hover:bg-cyan-500/20 hover:text-cyan-100 transition-colors"
                aria-label="View User Profile"
            >
                <UserIcon className="w-6 h-6" />
            </button>
            <button
              onClick={logout}
              className="px-4 py-2 border border-red-500/50 text-red-400 rounded-md hover:bg-red-500/20 hover:text-red-300 transition-all duration-300 text-sm tracking-widest"
            >
              LOGOUT
            </button>
          </>
        )}
      </div>
    </header>
  );
};

export default Header;