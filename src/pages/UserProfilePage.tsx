import React from 'react';
import { useApp } from '../contexts/AppContext';

interface User {
  name: string;
  email: string;
  operatorId: string;
}

interface UserProfilePageProps {
  user: User | null;
}

const UserProfilePage: React.FC<UserProfilePageProps> = ({ user }) => {
  const { setCurrentPage } = useApp();

  return (
    <div className="min-h-screen bg-black text-gray-200 font-mono flex flex-col items-center justify-center p-4 selection:bg-cyan-500 selection:text-black">
      <div className="w-full max-w-2xl p-8 border-2 border-cyan-500/30 bg-gray-900/40 rounded-lg shadow-[0_0_25px_rgba(0,255,255,0.15)]">
        <h1 className="text-3xl font-bold text-cyan-400 tracking-widest uppercase text-center mb-8">
          Operator Profile
        </h1>
        
        {user ? (
          <div className="space-y-6">
            <div className="p-4 bg-black/30 border border-cyan-500/20 rounded-lg">
              <p className="text-sm text-cyan-400/70 tracking-widest">OPERATOR ID</p>
              <p className="text-lg text-cyan-200">{user.operatorId}</p>
            </div>
            <div className="p-4 bg-black/30 border border-cyan-500/20 rounded-lg">
              <p className="text-sm text-cyan-400/70 tracking-widest">DESIGNATION</p>
              <p className="text-lg text-cyan-200">{user.name}</p>
            </div>
             <div className="p-4 bg-black/30 border border-cyan-500/20 rounded-lg">
              <p className="text-sm text-cyan-400/70 tracking-widest">SECURE EMAIL</p>
              <p className="text-lg text-cyan-200">{user.email}</p>
            </div>
            <div className="p-4 bg-black/30 border border-cyan-500/20 rounded-lg">
                <p className="text-sm text-cyan-400/70 tracking-widest mb-2">USAGE STATISTICS</p>
                <div className="flex justify-between text-cyan-200">
                    <span>Tasks Executed:</span>
                    <span>1,337</span>
                </div>
                 <div className="flex justify-between text-cyan-200">
                    <span>Modules Utilized:</span>
                    <span>42</span>
                </div>
            </div>
          </div>
        ) : (
          <p className="text-center text-red-400">Could not load user data.</p>
        )}

        <div className="text-center mt-8">
          <button
            onClick={() => setCurrentPage('DASHBOARD')}
            className="px-6 py-2 border border-cyan-500/50 text-cyan-300 rounded-md hover:bg-cyan-500/20 hover:text-cyan-100 transition-all duration-300 text-sm tracking-widest"
          >
            RETURN TO DASHBOARD
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserProfilePage;
