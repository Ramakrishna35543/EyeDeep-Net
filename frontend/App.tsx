import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { LoginPage } from './components/LoginPage';
import { HomePage } from './components/HomePage';
import { AnalysisDashboard } from './components/AnalysisDashboard';
import { HeatmapPage } from './components/HeatmapPage';
import { HistoryPage } from './components/HistoryPage';
import { ContactPage } from './components/ContactPage';
import { AboutPage } from './components/AboutPage';
import { ProfilePage } from './components/ProfilePage';
import { StatsDashboard } from './components/StatsDashboard';
import { PageType, HistoryItem, ThemeType } from './types';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [userEmail, setUserEmail] = useState('');
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [theme, setTheme] = useState<ThemeType>('midnight');

  // Apply theme to body
  useEffect(() => {
    document.body.className = `antialiased transition-colors duration-300 ${
      theme === 'clinical' ? 'theme-clinical' : 
      theme === 'forest' ? 'theme-forest' : ''
    }`;
    // We also set the background color manually to avoid white flashes
    if (theme === 'clinical') document.body.style.backgroundColor = '#f8fafc';
    else if (theme === 'forest') document.body.style.backgroundColor = '#022c22';
    else document.body.style.backgroundColor = '#0f172a';
  }, [theme]);

  const handleLogin = (email: string) => {
    setUserEmail(email);
    setIsLoggedIn(true);
    setCurrentPage('home');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserEmail('');
    setCurrentPage('login');
  };

  const handleAnalyzeComplete = (item: HistoryItem) => {
    setHistory(prev => [item, ...prev]);
  };

  if (!isLoggedIn) {
    return <LoginPage onLogin={handleLogin} />;
  }

  const renderContent = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={setCurrentPage} />;
      case 'prediction':
        return <AnalysisDashboard onAnalyzeComplete={handleAnalyzeComplete} />;
      case 'heatmap':
        return <HeatmapPage />;
      case 'history':
        return <HistoryPage history={history} onClear={() => setHistory([])} />;
      case 'contact':
        return <ContactPage />;
      case 'about':
        return <AboutPage />;
      case 'profile':
        return <ProfilePage />;
      case 'dashboard':
        return <StatsDashboard />;
      default:
        return <HomePage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="flex h-screen bg-app-bg text-app-text font-sans transition-colors duration-300">
      <Sidebar 
        currentPage={currentPage} 
        onNavigate={setCurrentPage} 
        onLogout={handleLogout}
        userEmail={userEmail}
        currentTheme={theme}
        onThemeChange={setTheme}
      />
      <div className="flex-1 ml-64 overflow-y-auto bg-app-bg">
        {renderContent()}
      </div>
    </div>
  );
};

export default App;