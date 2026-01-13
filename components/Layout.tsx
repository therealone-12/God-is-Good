
import React, { useState } from 'react';
import { UserProfile } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isConnected: boolean;
  onConnect: () => void;
  isConnecting: boolean;
  profile: UserProfile | null;
}

const Layout: React.FC<LayoutProps> = ({ 
  children, 
  activeTab, 
  setActiveTab, 
  isConnected, 
  onConnect, 
  isConnecting,
  profile 
}) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Painel', icon: '📊' },
    { id: 'jobs', label: 'Vagas', icon: '💼' },
    { id: 'ai-tools', label: 'Ferramentas IA', icon: '🤖' },
    { id: 'visa', label: 'Guia de Vistos', icon: '🛂' },
    { id: 'community', label: 'Comunidade', icon: '🤝' },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-slate-50">
      {/* Mobile Header */}
      <header className="md:hidden bg-slate-900 text-white p-4 flex justify-between items-center sticky top-0 z-50">
        <h1 className="text-xl font-bold tracking-tight">AngolaJobLink</h1>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="text-2xl">
          {isSidebarOpen ? '✕' : '☰'}
        </button>
      </header>

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        md:relative md:translate-x-0 transition duration-200 ease-in-out
        bg-slate-900 text-white w-64 p-6 z-40 flex flex-col
      `}>
        <div className="hidden md:block mb-8">
          <h1 className="text-2xl font-bold tracking-tight text-amber-500">AngolaJobLink</h1>
          <p className="text-xs text-slate-400 mt-1 uppercase tracking-widest font-semibold">O Teu Passaporte Global</p>
        </div>

        {/* LinkedIn Connection Status */}
        <div className="mb-8">
          {isConnected && profile ? (
            <div className="bg-slate-800/50 p-4 rounded-2xl border border-slate-700 flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center font-bold border-2 border-white/20">
                {profile.name[0]}
              </div>
              <div className="overflow-hidden">
                <p className="text-sm font-bold truncate">{profile.name}</p>
                <div className="flex items-center space-x-1">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">LinkedIn Conectado</span>
                </div>
              </div>
            </div>
          ) : (
            <button 
              onClick={onConnect}
              disabled={isConnecting}
              className="w-full bg-[#0077B5] hover:bg-[#006699] text-white py-3 px-4 rounded-xl flex items-center justify-center space-x-2 transition-all disabled:opacity-50"
            >
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
              <span className="font-bold text-sm">{isConnecting ? 'A conectar...' : 'Conectar LinkedIn'}</span>
            </button>
          )}
        </div>

        <nav className="flex-1 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setIsSidebarOpen(false);
              }}
              className={`
                w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all
                ${activeTab === item.id ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/20' : 'text-slate-300 hover:bg-slate-800'}
              `}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="mt-auto pt-6 border-t border-slate-800">
          <div className="bg-slate-800 p-4 rounded-xl">
            <p className="text-sm font-semibold mb-2">Plano Gratuito</p>
            <button className="w-full bg-amber-500 text-slate-900 text-xs font-bold py-2 rounded-lg hover:bg-amber-400 transition-colors">
              UPGRADE PRO (5.000 AOA)
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        <div className="max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
