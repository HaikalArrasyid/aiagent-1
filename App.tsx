import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import AuthPage from './components/AuthPage';
import Dashboard from './components/Dashboard';
import ChatWidget from './components/ChatWidget';
import { ViewState } from './types';

const App: React.FC = () => {
  const [viewState, setViewState] = useState<ViewState>(ViewState.LANDING);

  // Global Background
  const Background = () => (
    <div className="fixed inset-0 z-[-1] bg-[#0f172a] overflow-hidden">
      {/* Pink Top Left */}
      <div className="absolute -top-[20%] -left-[10%] w-[70vw] h-[70vw] bg-pink-600/20 rounded-full blur-[120px] mix-blend-screen animate-pulse" style={{ animationDuration: '10s' }} />
      {/* Purple Center */}
      <div className="absolute top-[20%] left-[20%] w-[60vw] h-[60vw] bg-violet-700/20 rounded-full blur-[100px] mix-blend-screen" />
      {/* Blue Bottom Right */}
      <div className="absolute -bottom-[20%] -right-[10%] w-[80vw] h-[80vw] bg-blue-600/20 rounded-full blur-[130px] mix-blend-screen" />
    </div>
  );

  return (
    <>
      <Background />
      <div className="min-h-screen text-white font-inter">
        {viewState === ViewState.LANDING && (
          <LandingPage 
            onLogin={() => setViewState(ViewState.LOGIN)}
            onSignup={() => setViewState(ViewState.SIGNUP)}
          />
        )}
        {(viewState === ViewState.LOGIN || viewState === ViewState.SIGNUP) && (
          <AuthPage 
            view={viewState} 
            onSwitch={() => setViewState(viewState === ViewState.LOGIN ? ViewState.SIGNUP : ViewState.LOGIN)}
            onSuccess={() => setViewState(ViewState.DASHBOARD)}
          />
        )}
        {viewState === ViewState.DASHBOARD && (
          <Dashboard onLogout={() => setViewState(ViewState.LANDING)} />
        )}
        
        {/* Global Chat Assistant */}
        <ChatWidget />
      </div>
    </>
  );
};

export default App;