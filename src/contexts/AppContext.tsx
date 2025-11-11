import React, { createContext, useState, useContext, ReactNode, Dispatch, SetStateAction } from 'react';

type Page = 'DASHBOARD' | 'PROFILE';

interface AppContextType {
  currentPage: Page;
  setCurrentPage: Dispatch<SetStateAction<Page>>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentPage, setCurrentPage] = useState<Page>('DASHBOARD');

  return (
    <AppContext.Provider value={{ currentPage, setCurrentPage }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppContextProvider');
  }
  return context;
};
