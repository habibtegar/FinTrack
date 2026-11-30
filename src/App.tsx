import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { FinanceProvider } from './context/FinanceContext';
import { Layout } from './components/layout/Layout';
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { LandingPage } from './pages/landing/LandingPage';
import { navigateTo, getRouteFromPath } from './utils/navigation';

const AppContent: React.FC = () => {
  const { user, isAuthenticated, isLoading, authView, setAuthView } = useAuth();
  const [currentPath, setCurrentPath] = useState<string>(() => window.location.pathname);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  if (isLoading) {
    return (
      <div className="ft-splash-loader">
        <div className="ft-splash-spinner" />
        <span className="ft-splash-text">Memuat FinTrack...</span>
      </div>
    );
  }

  const currentRoute = getRouteFromPath(currentPath);

  // Authenticated user state
  if (isAuthenticated && user) {
    // If the authenticated user explicitly browses to the landing page root
    if (currentRoute === 'landing' && (currentPath === '/' || currentPath === '')) {
      return (
        <LandingPage
          isAuthenticated={true}
          onLogin={() => navigateTo('/dashboard')}
          onRegister={() => navigateTo('/dashboard')}
          onDashboard={() => navigateTo('/dashboard')}
        />
      );
    }

    // Default to main authenticated dashboard & finance management app
    return (
      <FinanceProvider key={user.id}>
        <Layout />
      </FinanceProvider>
    );
  }

  // Unauthenticated user routing
  if (currentRoute === 'login' || authView === 'login') {
    return <LoginPage />;
  }

  if (currentRoute === 'register' || authView === 'register') {
    return <RegisterPage />;
  }

  // Default route: FinTrack Landing Page
  return (
    <LandingPage
      isAuthenticated={false}
      onLogin={() => setAuthView('login')}
      onRegister={() => setAuthView('register')}
      onDashboard={() => setAuthView('login')}
    />
  );
};

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;
