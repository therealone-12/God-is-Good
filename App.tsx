
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import JobSearch from './pages/JobSearch';
import AITools from './pages/AITools';
import VisaGuide from './pages/VisaGuide';
import Community from './pages/Community';
import { UserProfile } from './types';
import { simulateLinkedInAuth } from './services/linkedinService';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isLinkedInConnected, setIsLinkedInConnected] = useState(false);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);

  const handleConnectLinkedIn = async () => {
    setIsConnecting(true);
    try {
      const profile = await simulateLinkedInAuth();
      setUserProfile(profile);
      setIsLinkedInConnected(true);
    } catch (error) {
      console.error("Erro ao conectar LinkedIn:", error);
    } finally {
      setIsConnecting(false);
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <Dashboard 
            isConnected={isLinkedInConnected} 
            onConnect={handleConnectLinkedIn} 
            isConnecting={isConnecting}
            profile={userProfile}
          />
        );
      case 'jobs':
        return <JobSearch />;
      case 'ai-tools':
        return <AITools profile={userProfile} />;
      case 'visa':
        return <VisaGuide />;
      case 'community':
        return <Community />;
      default:
        return <Dashboard 
          isConnected={isLinkedInConnected} 
          onConnect={handleConnectLinkedIn} 
          isConnecting={isConnecting}
          profile={userProfile}
        />;
    }
  };

  return (
    <Layout 
      activeTab={activeTab} 
      setActiveTab={setActiveTab}
      isConnected={isLinkedInConnected}
      onConnect={handleConnectLinkedIn}
      isConnecting={isConnecting}
      profile={userProfile}
    >
      <div className="animate-in fade-in duration-500">
        {renderContent()}
      </div>
    </Layout>
  );
};

export default App;
