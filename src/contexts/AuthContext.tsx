import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import * as api from '../services/api';

const TOKEN_KEY = 'omnicore_auth_token';

interface User {
  name: string;
  email: string;
  operatorId: string;
}

interface AuthContextType {
  isAuthenticated: boolean;
  isLoading: boolean;
  user: User | null;
  login: () => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    try {
      const token = localStorage.getItem(TOKEN_KEY);
      if (token) {
        setIsAuthenticated(true);
        // In a real app, you'd fetch user data from an API using the token
        setUser({
          name: 'Operator',
          email: 'operator@omnicore.ai',
          operatorId: `OC-SEC-778${token.slice(-4)}`,
        });
      }
    } catch (error) {
      console.error("Failed to check session from localStorage", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = async () => {
    setIsLoading(true);
    try {
      const { token } = await api.login();
      localStorage.setItem(TOKEN_KEY, token);
      setIsAuthenticated(true);
      setUser({
        name: 'Operator',
        email: 'operator@omnicore.ai',
        operatorId: `OC-SEC-778${token.slice(-4)}`,
      });
    } catch (error) {
      setIsAuthenticated(false);
      setUser(null);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    api.logout();
    localStorage.removeItem(TOKEN_KEY);
    setIsAuthenticated(false);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, isLoading, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
