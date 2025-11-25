import React, { useState } from 'react';
import { Coordinator } from '../types';
import { Search } from 'lucide-react';

interface CoordenadoresViewProps {
  coordinators: Coordinator[];
}

const CoordenadoresView: React.FC<CoordenadoresViewProps> = ({ coordinators }) => {
  const [selectedId, setSelectedId] = useState<number>(coordinators[0]?.id || 0);
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = coordinators.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.area.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const activeCoordinator = coordinators.find(c => c.id === selectedId) || coordinators[0];

  if (!activeCoordinator) return <div>Carregando...</div>;

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      
      {/* Search and Select Bar */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="relative">
          <select 
            className="w-full h-14 pl-4 pr-10 rounded-md bg-[#00e676] text-black font-bold text-xl appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-white"
            value={selectedId}
            onChange={(e) => setSelectedId(Number(e.target.value))}
          >
            {filtered.map(c => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none border-t-[8px] border-t-black border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent"></div>
        </div>

        <div className="relative">
          <input 
            type="text" 
            placeholder="Pesquisar" 
            className="w-full h-14 pl-4 pr-12 rounded-md bg-blue-700 text-white placeholder-blue-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-white" />
        </div>
      </div>

      {/* Info Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Area Card */}
        <div className="bg-[#e91e63] rounded-xl p-8 flex flex-col items-center justify-center text-center shadow-lg min-h-[220px]">
          <h3 className="text-2xl font-bold text-white mb-2">Area</h3>
          <p className="text-white text-sm opacity-90 mb-2">Designada</p>
          <div className="text-4xl font-extrabold text-white leading-tight">
            {activeCoordinator.area}
          </div>
        </div>

        {/* Colaboração (Placeholder based on layout) */}
        <div className="bg-[#0055ff] rounded-xl p-8 flex flex-col items-center justify-center text-center shadow-lg min-h-[220px]">
          <h3 className="text-2xl font-bold text-white mb-2">Colaboração</h3>
          <p className="text-white text-sm opacity-90 mb-2">A contratar</p>
          <div className="text-7xl font-black text-white">6</div>
        </div>

        {/* Trabalho (Placeholder) */}
        <div className="bg-[#0055ff] rounded-xl p-8 flex flex-col items-center justify-center text-center shadow-lg min-h-[220px]">
          <h3 className="text-2xl font-bold text-white mb-2">Trabalho</h3>
          <p className="text-white text-sm opacity-90 mb-2">Local / Bairro</p>
          <div className="text-5xl font-extrabold text-white">Piedade</div>
        </div>

        {/* Votos */}
        <div className="bg-[#0055ff] rounded-xl p-8 flex flex-col items-center justify-center text-center shadow-lg min-h-[220px]">
          <h3 className="text-2xl font-bold text-white mb-2">Votos (U.E)</h3>
          <p className="text-white text-sm opacity-90 mb-2">Ultima Eleição</p>
          <div className="text-7xl font-black text-white">{activeCoordinator.votes.toLocaleString('pt-BR')}</div>
        </div>

        {/* Meta */}
        <div className="bg-[#0055ff] rounded-xl p-8 flex flex-col items-center justify-center text-center shadow-lg min-h-[220px]">
          <h3 className="text-2xl font-bold text-white mb-2">Meta</h3>
          <p className="text-white text-sm opacity-90 mb-2">2026</p>
          <div className="text-7xl font-black text-white">{activeCoordinator.meta2026.toLocaleString('pt-BR')}</div>
        </div>

        {/* Telefone */}
        <div className="bg-[#0055ff] rounded-xl p-8 flex flex-col items-center justify-center text-center shadow-lg min-h-[220px]">
          <h3 className="text-2xl font-bold text-white mb-2">Telefone</h3>
          <div className="text-3xl font-bold text-white mt-4">
             {activeCoordinator.phone || '21 97963-3359'}
          </div>
        </div>

      </div>
    </div>
  );
};

export default CoordenadoresView;
