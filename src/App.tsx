import React, { useState } from 'react';
import { AppProvider, useApp } from './store/AppContext';
import AppLayout from './components/AppLayout';

// Pages
import Landing from './pages/Landing';
import Onboarding from './pages/Onboarding';
import Dashboard from './pages/Dashboard';
import Jobs from './pages/Jobs';
import ResumeBuilder from './pages/ResumeBuilder';
import CoverLetters from './pages/CoverLetters';
import Applications from './pages/Applications';
import InterviewPrep from './pages/InterviewPrep';
import Blog from './pages/Blog';
import Profile from './pages/Profile';
import Admin from './pages/Admin';
import PrivacyTerms from './pages/PrivacyTerms';
import Community from './pages/Community';
import FaithlyGames from './pages/FaithlyGames';
import SpaceDodgerGame from './pages/SpaceDodgerGame';

function AppContent() {
  const { user } = useApp();
  const [currentPath, setCurrentPath] = useState('/');

  // High-performance Router swapping
  const renderActivePage = () => {
    // Public non-authenticated pages
    if (currentPath === '/') {
      return <Landing onNavigate={setCurrentPath} />;
    }
    if (currentPath === '/privacy' || currentPath === '/terms') {
      return <PrivacyTerms onNavigate={setCurrentPath} />;
    }

    // Authenticated Onboarding Flow
    if (currentPath === '/onboarding') {
      return <Onboarding onNavigate={setCurrentPath} />;
    }

    // Standard Workspace pages with Sidebar Layout
    return (
      <AppLayout activePath={currentPath} onNavigate={setCurrentPath}>
        {(() => {
          switch (currentPath) {
            case '/dashboard':
              return <Dashboard onNavigate={setCurrentPath} />;
            case '/jobs':
              return <Jobs />;
            case '/resume-builder':
              return <ResumeBuilder />;
            case '/cover-letter':
              return <CoverLetters />;
            case '/applications':
              return <Applications />;
            case '/interview-prep':
              return <InterviewPrep />;
            case '/faithly-games':
              return <FaithlyGames />;
            case '/space-dodger':
              return <SpaceDodgerGame />;
            case '/community':
              return <Community />;
            case '/blog':
              return <Blog />;
            case '/profile':
              return <Profile />;
            case '/admin':
              return <Admin />;
            default:
              return <Dashboard onNavigate={setCurrentPath} />;
          }
        })()}
      </AppLayout>
    );
  };

  const themeClass = user?.theme === 'light' ? 'light-mode bg-neutral-50 text-neutral-900' : 'bg-neutral-950 text-neutral-100';

  return (
    <div className={`min-h-screen transition-colors duration-200 ${themeClass}`}>
      {renderActivePage()}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
