
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { UserProfile } from '../types';

const data = [
  { name: 'Seg', apps: 4 },
  { name: 'Ter', apps: 7 },
  { name: 'Qua', apps: 12 },
  { name: 'Qui', apps: 8 },
  { name: 'Sex', apps: 15 },
  { name: 'Sáb', apps: 3 },
  { name: 'Dom', apps: 1 },
];

interface DashboardProps {
  isConnected: boolean;
  onConnect: () => void;
  isConnecting: boolean;
  profile: UserProfile | null;
}

const Dashboard: React.FC<DashboardProps> = ({ isConnected, onConnect, isConnecting, profile }) => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Olá, {isConnected ? profile?.name : 'Candidato'}! 👋</h2>
          <p className="text-slate-500">Acompanha o teu progresso rumo à tua carreira internacional.</p>
        </div>
        <div className="flex space-x-3">
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex items-center space-x-4">
            <div className="bg-green-100 text-green-600 p-3 rounded-full">🇦🇴</div>
            <div>
              <p className="text-xs text-slate-400 font-bold uppercase">Status Local</p>
              <p className="font-bold text-slate-900">Luanda, Angola</p>
            </div>
          </div>
        </div>
      </div>

      {!isConnected && (
        <div className="bg-gradient-to-r from-[#0077B5] to-[#00a0dc] p-8 rounded-3xl text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <h3 className="text-2xl font-bold">Importa o teu perfil do LinkedIn</h3>
            <p className="text-white/80 max-w-md">Poupa tempo! Conecta a tua conta para preencher automaticamente as tuas ferramentas de IA e receber sugestões de vagas personalizadas.</p>
          </div>
          <button 
            onClick={onConnect}
            disabled={isConnecting}
            className="bg-white text-[#0077B5] px-8 py-4 rounded-2xl font-bold shadow-lg hover:bg-slate-50 transition-all flex items-center space-x-3 disabled:opacity-50"
          >
            {isConnecting ? (
              <span>A conectar...</span>
            ) : (
              <>
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                <span>Conectar agora</span>
              </>
            )}
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <p className="text-slate-400 text-sm font-medium">Candidaturas Enviadas</p>
          <p className="text-4xl font-bold text-slate-900 mt-2">142</p>
          <p className="text-green-500 text-xs font-bold mt-2">↑ 12% desde a semana passada</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <p className="text-slate-400 text-sm font-medium">Respostas Recebidas</p>
          <p className="text-4xl font-bold text-slate-900 mt-2">18</p>
          <p className="text-blue-500 text-xs font-bold mt-2">12.6% Taxa de Sucesso</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <p className="text-slate-400 text-sm font-medium">Tempo Médio p/ Visto</p>
          <p className="text-4xl font-bold text-slate-900 mt-2">45d</p>
          <p className="text-slate-500 text-xs font-bold mt-2">Baseado em dados de Portugal</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold mb-6">Atividade Semanal de Candidaturas</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                />
                <Line type="monotone" dataKey="apps" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4, fill: '#f59e0b' }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold mb-6">Países Favoritos</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[
                { name: 'Portugal', val: 45 },
                { name: 'Brasil', val: 30 },
                { name: 'Canadá', val: 20 },
                { name: 'Alemanha', val: 15 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />
                <Bar dataKey="val" fill="#334155" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
