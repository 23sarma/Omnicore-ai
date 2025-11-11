import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { OmniCoreIcon } from '../components/icons/OmniCoreIcon';
import { GoogleIcon } from '../components/icons/GoogleIcon';

const LoginPage: React.FC = () => {
  const [error, setError] = useState<string | null>(null);
  const { login, isLoading } = useAuth();

  const handleGoogleLogin = async () => {
    setError(null);
    try {
      await login();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
    }
  };

  return (
    <div className="min-h-screen bg-black text-gray-200 font-mono flex flex-col items-center justify-center p-4 selection:bg-cyan-500 selection:text-black">
       <div className="w-full max-w-md p-8 border-2 border-cyan-500/30 bg-gray-900/40 rounded-lg shadow-[0_0_25px_rgba(0,255,255,0.15)]">
        <div className="text-center mb-8">
            <OmniCoreIcon className="w-16 h-16 text-cyan-400 mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-cyan-400 tracking-widest uppercase">
                OmniCore
            </h1>
            <p className="text-sm text-cyan-200/80 tracking-[0.2em] mt-2">
                CONNECT TO OMNICORE
            </p>
             <p className="text-xs text-cyan-400/60 tracking-widest mt-2 animate-pulse">
                Establishing Quantum-Encrypted Link...
            </p>
        </div>

        {error && (
            <div className="bg-red-900/50 border border-red-500 text-red-300 px-4 py-3 rounded-md relative mb-6 text-sm" role="alert">
                <strong className="font-bold">Access Denied: </strong>
                <span className="block sm:inline">{error}</span>
            </div>
        )}

        <div className="pt-4">
            <button
                type="button"
                onClick={handleGoogleLogin}
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-3 px-4 py-3 bg-gray-100 text-gray-800 rounded-md font-sans font-medium hover:bg-gray-200 transition-all duration-300 disabled:opacity-50 disabled:cursor-wait"
            >
                {isLoading ? (
                    <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-gray-700" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <span>Verifying...</span>
                    </>
                ) : (
                    <>
                        <GoogleIcon className="w-5 h-5" />
                        <span>Sign in with Google</span>
                    </>
                )}
            </button>
        </div>
       </div>
    </div>
  );
};

export default LoginPage;
