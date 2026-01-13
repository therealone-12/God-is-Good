
import React, { useState, useEffect } from 'react';
import { generateCoverLetter, optimizeCV } from '../services/geminiService';
import { UserProfile } from '../types';

interface AIToolsProps {
  profile: UserProfile | null;
}

const AITools: React.FC<AIToolsProps> = ({ profile }) => {
  const [mode, setMode] = useState<'cover' | 'cv'>('cover');
  const [input1, setInput1] = useState(''); // Job Title or CV Text
  const [input2, setInput2] = useState(''); // Job Description or Target Country
  const [input3, setInput3] = useState(''); // User Exp
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  // Auto-fill experience if profile is connected
  useEffect(() => {
    if (profile && mode === 'cover') {
      setInput3(profile.experience + "\n\nEducação: " + profile.education);
    }
    if (profile && mode === 'cv') {
      setInput1(`Nome: ${profile.name}\nResumo: ${profile.experience}\nEducação: ${profile.education}\nSkills: ${profile.skills.join(', ')}`);
    }
  }, [profile, mode]);

  const handleGenerate = async () => {
    setLoading(true);
    let output = '';
    if (mode === 'cover') {
      output = await generateCoverLetter(input1, input2, input3) || '';
    } else {
      output = await optimizeCV(input1, input2) || '';
    }
    setResult(output);
    setLoading(false);
  };

  return (
    <div className="space-y-8">
      <div className="max-w-3xl flex justify-between items-start">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Assistente de Carreira IA</h2>
          <p className="text-slate-500 mt-2">
            Usa o poder da Inteligência Artificial para adaptar o teu perfil angolano às exigências internacionais.
          </p>
        </div>
        {profile && (
          <div className="bg-blue-50 text-blue-700 px-4 py-2 rounded-xl border border-blue-100 flex items-center space-x-2 text-xs font-bold">
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
            <span>Dados do LinkedIn Integrados</span>
          </div>
        )}
      </div>

      <div className="flex bg-white p-1 rounded-2xl shadow-sm border border-slate-100 w-fit">
        <button 
          onClick={() => { setMode('cover'); setResult(''); }}
          className={`px-6 py-2 rounded-xl font-bold transition-all ${mode === 'cover' ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-400 hover:text-slate-600'}`}
        >
          Carta de Motivação
        </button>
        <button 
          onClick={() => { setMode('cv'); setResult(''); }}
          className={`px-6 py-2 rounded-xl font-bold transition-all ${mode === 'cv' ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-400 hover:text-slate-600'}`}
        >
          Otimização de CV
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 space-y-6">
          {mode === 'cover' ? (
            <>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Título da Vaga</label>
                <input 
                  type="text" 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 focus:ring-2 focus:ring-amber-500 outline-none" 
                  placeholder="Ex: Desenvolvedor Java"
                  value={input1}
                  onChange={(e) => setInput1(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Descrição da Vaga</label>
                <textarea 
                  rows={4}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 focus:ring-2 focus:ring-amber-500 outline-none" 
                  placeholder="Cola aqui a descrição que viste no LinkedIn..."
                  value={input2}
                  onChange={(e) => setInput2(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Resumo da tua Experiência</label>
                <textarea 
                  rows={4}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 focus:ring-2 focus:ring-amber-500 outline-none" 
                  placeholder="Ex: Trabalhei 3 anos na Unitel como supervisor de rede..."
                  value={input3}
                  onChange={(e) => setInput3(e.target.value)}
                />
                {profile && <p className="text-[10px] text-blue-600 font-bold mt-1 uppercase">Preenchido via LinkedIn ✨</p>}
              </div>
            </>
          ) : (
            <>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Teu Currículo Atual</label>
                <textarea 
                  rows={10}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 focus:ring-2 focus:ring-amber-500 outline-none" 
                  placeholder="Cola o texto do teu CV aqui..."
                  value={input1}
                  onChange={(e) => setInput1(e.target.value)}
                />
                {profile && <p className="text-[10px] text-blue-600 font-bold mt-1 uppercase">Importado via LinkedIn ✨</p>}
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">País de Destino</label>
                <select 
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 focus:ring-2 focus:ring-amber-500 outline-none"
                  value={input2}
                  onChange={(e) => setInput2(e.target.value)}
                >
                  <option value="">Seleciona...</option>
                  <option value="Portugal">Portugal</option>
                  <option value="Brasil">Brasil</option>
                  <option value="Canadá">Canadá</option>
                  <option value="Alemanha">Alemanha</option>
                </select>
              </div>
            </>
          )}

          <button 
            onClick={handleGenerate}
            disabled={loading}
            className="w-full bg-amber-500 hover:bg-amber-600 text-slate-900 font-bold py-4 rounded-2xl transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            {loading ? (
              <span>Processando...</span>
            ) : (
              <>
                <span>✨</span>
                <span>Gerar agora com IA</span>
              </>
            )}
          </button>
        </div>

        <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-xl relative overflow-y-auto max-h-[700px]">
          <h3 className="text-lg font-bold mb-6 flex items-center space-x-2">
            <span className="bg-amber-500 text-slate-900 p-1 rounded">📝</span>
            <span>Resultado Sugerido</span>
          </h3>
          
          {result ? (
            <div className="whitespace-pre-wrap text-slate-300 leading-relaxed text-sm font-mono bg-white/5 p-6 rounded-2xl border border-white/10">
              {result}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center space-y-4 py-20">
              <div className="text-6xl">✨</div>
              <p className="text-slate-500 italic">O teu documento otimizado aparecerá aqui em segundos.</p>
            </div>
          )}

          {result && (
            <button 
              onClick={() => navigator.clipboard.writeText(result)}
              className="mt-6 flex items-center space-x-2 text-xs font-bold text-amber-500 hover:text-amber-400 transition-colors"
            >
              <span>📋</span>
              <span>Copiar para a área de transferência</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default AITools;
