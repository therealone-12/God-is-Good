
import React from 'react';

const Community: React.FC = () => {
  const threads = [
    { id: 1, author: 'Mateus J.', title: 'Consegui meu visto para Portugal! (Relato)', date: 'Hoje', replies: 24, tags: ['Portugal', 'Sucesso'] },
    { id: 2, author: 'Ana Paula', title: 'Dicas de entrevista em Francês para o Canadá', date: 'Ontem', replies: 12, tags: ['Canadá', 'Entrevista'] },
    { id: 3, author: 'Carlos W.', title: 'Como validar diploma da UAN na Alemanha?', date: '2 dias atrás', replies: 8, tags: ['Alemanha', 'Diploma'] },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Comunidade AngolaJobLink</h2>
          <p className="text-slate-500">Onde os Angolanos se ajudam na conquista do mundo.</p>
        </div>
        <button className="bg-amber-500 text-slate-900 font-bold px-6 py-3 rounded-2xl shadow-lg shadow-amber-500/20">
          + Criar Novo Tópico
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 space-y-4">
          {threads.map(thread => (
            <div key={thread.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all cursor-pointer">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center font-bold text-slate-600">
                    {thread.author[0]}
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 leading-none">{thread.author}</p>
                    <p className="text-[10px] text-slate-400 mt-1 uppercase font-bold">{thread.date}</p>
                  </div>
                </div>
                <div className="flex space-x-2">
                  {thread.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-bold bg-amber-50 text-amber-600 px-2 py-1 rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <h4 className="text-lg font-bold text-slate-800 mb-4">{thread.title}</h4>
              <div className="flex items-center space-x-4 text-slate-400 text-sm">
                <span className="flex items-center space-x-1">
                  <span>💬</span>
                  <span>{thread.replies} Respostas</span>
                </span>
                <span className="flex items-center space-x-1">
                  <span>❤️</span>
                  <span>{Math.floor(Math.random() * 50)} Curtidas</span>
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <h3 className="font-bold text-lg mb-4">Grupos de Destino</h3>
            <div className="space-y-3">
              {['Portugal (CPLP)', 'Canadá Express', 'Brasil Tech', 'Alemanha STEM'].map(group => (
                <button key={group} className="w-full text-left p-3 rounded-xl hover:bg-slate-50 transition-colors flex items-center justify-between group">
                  <span className="text-sm font-medium text-slate-600 group-hover:text-slate-900">{group}</span>
                  <span className="text-xs text-slate-400">→</span>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-slate-900 rounded-3xl p-6 text-white text-center">
            <div className="text-4xl mb-4">🌍</div>
            <h4 className="font-bold mb-2">Mentorias Individuais</h4>
            <p className="text-xs text-slate-400 mb-4 leading-relaxed">Fala com Angolanos que já estão no exterior para dicas personalizadas.</p>
            <button className="w-full bg-white text-slate-900 text-xs font-bold py-3 rounded-xl">Agendar Sessão</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Community;
