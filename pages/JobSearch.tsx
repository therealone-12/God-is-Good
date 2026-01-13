
import React, { useState } from 'react';
import { MOCK_JOBS } from '../constants';
import { Job } from '../types';

const JobSearch: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('Todos');

  const filteredJobs = MOCK_JOBS.filter(job => 
    (selectedCountry === 'Todos' || job.country === selectedCountry) &&
    (job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
     job.company.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-3xl font-bold mb-2">Busca Inteligente de Vagas</h2>
          <p className="text-slate-300 max-w-xl">
            Filtradas por facilidade de visto para Angolanos e acordos CPLP.
          </p>
          <div className="mt-8 flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">🔍</span>
              <input 
                type="text" 
                placeholder="Ex: Engenheiro, TI, Design..."
                className="w-full bg-white/10 border border-white/20 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-amber-500 transition-all"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <select 
              className="bg-white/10 border border-white/20 rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
              value={selectedCountry}
              onChange={(e) => setSelectedCountry(e.target.value)}
            >
              <option className="text-slate-900" value="Todos">Todos os Países</option>
              <option className="text-slate-900" value="Portugal">Portugal</option>
              <option className="text-slate-900" value="Brasil">Brasil</option>
              <option className="text-slate-900" value="Canadá">Canadá</option>
              <option className="text-slate-900" value="EUA">EUA</option>
            </select>
          </div>
        </div>
        {/* Abstract shapes for background decoration */}
        <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-amber-500/20 rounded-full blur-3xl"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredJobs.map(job => (
          <div key={job.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:border-amber-200 transition-all flex flex-col">
            <div className="flex justify-between items-start mb-4">
              <div className="bg-slate-50 p-3 rounded-xl">💼</div>
              <span className="text-xs font-bold text-amber-600 bg-amber-50 px-2 py-1 rounded-full uppercase tracking-tighter">
                {job.postedAt}
              </span>
            </div>
            <h3 className="font-bold text-xl mb-1 text-slate-900">{job.title}</h3>
            <p className="text-slate-500 text-sm mb-4">{job.company} • {job.location}</p>
            
            <div className="flex flex-wrap gap-2 mb-6">
              {job.tags.map(tag => (
                <span key={tag} className="text-[10px] font-bold bg-slate-100 text-slate-600 px-2 py-1 rounded-md">
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-auto pt-4 border-t border-slate-50 flex items-center justify-between">
              <p className="font-bold text-slate-900">{job.salary}</p>
              <button className="bg-slate-900 text-white text-sm font-bold px-4 py-2 rounded-xl hover:bg-slate-800 transition-colors">
                Ver no LinkedIn
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default JobSearch;
