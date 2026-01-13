
import React, { useState } from 'react';
import { VISA_GUIDES } from '../constants';

const VisaGuide: React.FC = () => {
  const [selectedCountry, setSelectedCountry] = useState(VISA_GUIDES[0]);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-slate-900">Caminhos para Imigração</h2>
        <p className="text-slate-500">Guias passo-a-passo baseados na realidade de cidadãos Angolanos.</p>
      </div>

      <div className="flex flex-wrap gap-4">
        {VISA_GUIDES.map(guide => (
          <button
            key={guide.country}
            onClick={() => setSelectedCountry(guide)}
            className={`px-6 py-3 rounded-2xl font-bold transition-all border-2 ${
              selectedCountry.country === guide.country 
              ? 'border-amber-500 bg-amber-50 text-amber-900' 
              : 'border-white bg-white text-slate-500 shadow-sm'
            }`}
          >
            {guide.country}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-2xl font-bold text-slate-900">{selectedCountry.type}</h3>
                <p className="text-slate-500">Processo principal recomendado</p>
              </div>
              <span className={`px-4 py-2 rounded-xl text-sm font-bold ${
                selectedCountry.eligibility === 'High' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
              }`}>
                Chance de Elegibilidade: {selectedCountry.eligibility}
              </span>
            </div>

            <div className="space-y-6">
              <h4 className="font-bold text-slate-800 flex items-center space-x-2">
                <span>📋</span>
                <span>Checklist de Documentos Necessários</span>
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {selectedCountry.requirements.map((req, idx) => (
                  <div key={idx} className="flex items-start space-x-3 bg-slate-50 p-4 rounded-2xl">
                    <span className="text-amber-500 font-bold">✓</span>
                    <span className="text-sm text-slate-700">{req}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10 p-6 bg-slate-900 rounded-2xl text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-bold text-lg">Pronto para começar?</p>
                  <p className="text-slate-400 text-sm">Clica para ir ao site oficial do consulado.</p>
                </div>
                <a 
                  href={selectedCountry.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-amber-500 text-slate-900 font-bold px-6 py-3 rounded-xl hover:bg-amber-400 transition-all"
                >
                  Ir para Site Oficial
                </a>
              </div>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 p-6 rounded-3xl">
            <h4 className="font-bold text-amber-900 mb-2 flex items-center space-x-2">
              <span>💡</span>
              <span>Dica Angolana JobLink</span>
            </h4>
            <p className="text-amber-800 text-sm leading-relaxed">
              Sabias que através do acordo de mobilidade da CPLP, Angolanos têm isenção de vistos em certas categorias para Portugal e Brasil? Isso facilita imenso o processo de procura de trabalho no local. Certifica-te que o teu passaporte tem pelo menos 1 ano de validade antes de iniciares.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <h3 className="font-bold text-lg mb-4">Simulador de Pontos</h3>
            <p className="text-sm text-slate-500 mb-6">Verifica se tens os requisitos mínimos para o Express Entry (Canadá).</p>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase">Idade</label>
                <input type="number" placeholder="25" className="w-full bg-slate-50 p-3 rounded-xl outline-none" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase">Nível Académico</label>
                <select className="w-full bg-slate-50 p-3 rounded-xl outline-none">
                  <option>Licenciatura (UAN / Independente)</option>
                  <option>Mestrado</option>
                  <option>Ensino Médio</option>
                </select>
              </div>
              <button className="w-full bg-slate-900 text-white font-bold py-3 rounded-xl mt-4">Calcular Elegibilidade</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VisaGuide;
