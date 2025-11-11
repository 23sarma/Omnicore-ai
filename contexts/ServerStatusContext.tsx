import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import * as api from '../services/api';

interface ServerStatusContextType {
  isOnline: boolean;
  isLoading: boolean;
}

const ServerStatusContext = createContext<ServerStatusContextType | undefined>(undefined);

export const ServerStatusProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isOnline, setIsOnline] = useState<boolean>(true);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    let interval: number;

    const checkStatus = async () => {
      try {
        const response = await api.getStatus();
        setIsOnline(response.status === 'ok');
      } catch (error) {
        // This can happen if the token is missing or the server is truly down
        setIsOnline(false);
      } finally {
        setIsLoading(false);
      }
    };

    // Check immediately on load
    checkStatus();

    // Then check periodically
    interval = window.setInterval(checkStatus, 5000); // Poll every 5 seconds

    return () => {
      clearInterval(interval);
    };
  }, []);

  return (
    <ServerStatusContext.Provider value={{ isOnline, isLoading }}>
      {children}
    </ServerStatusContext.Provider>
  );
};

export const useServerStatus = () => {
  const context = useContext(ServerStatusContext);
  if (context === undefined) {
    throw new Error('useServerStatus must be used within a ServerStatusProvider');
  }
  return context;
};
