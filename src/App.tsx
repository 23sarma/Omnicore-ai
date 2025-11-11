import React from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import { ToastProvider } from './contexts/ToastContext';
import ToastContainer from './components/ToastContainer';
import { ServerStatusProvider } from './contexts/ServerStatusContext';
import { AppContextProvider, useApp } from './contexts/AppContext';
import UserProfilePage from './pages/UserProfilePage';

const AppContent: React.FC = () => {
  const { isAuthenticated, isLoading, user } = useAuth();
  const { currentPage } = useApp();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        {/* Full-screen loader for session verification */}
      </div>
    );
  }

  if (!isAuthenticated) {
    return <LoginPage />;
  }
  
  // If authenticated, show the correct page based on app context
  switch (currentPage) {
    case 'DASHBOARD':
      return <DashboardPage />;
    case 'PROFILE':
      return <UserProfilePage user={user} />;
    default:
      return <DashboardPage />;
  }
};

const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppContextProvider>
        <ToastProvider>
          <ServerStatusProvider>
            <div className="relative">
              <AppContent />
              <ToastContainer />
            </div>
          </ServerStatusProvider>
        </ToastProvider>
      </AppContextProvider>
    </AuthProvider>
  );
};

export default App;
