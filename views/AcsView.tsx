import React, { useState } from 'react';
import { ACS } from '../types';
import { Search } from 'lucide-react';

interface AcsViewProps {
  acsList: ACS[];
}

const AcsView: React.FC<AcsViewProps> = ({ acsList }) => {
  const [selectedId, setSelectedId] = useState<number>(acsList[0]?.id || 0);
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = acsList.filter(a => 
    a.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.unit.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const activeAcs = acsList.find(a => a.id === selectedId) || acsList[0];

  if (!activeAcs) return <div>Carregando...</div>;

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      
       <div className="mb-2">
        <label className="text-purple-500 font-bold uppercase tracking-wider mb-2 block">ACS</label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <select 
              className="w-full h-14 pl-4 pr-10 rounded-md bg-[#9c27b0] text-white font-bold text-lg appearance-none cursor-pointer focus:outline-none"
              value={selectedId}
              onChange={(e) => setSelectedId(Number(e.target.value))}
            >
              {filtered.map(a => (
                <option key={a.id} value={a.id}>{a.name}</option>
              ))}
            </select>
             <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none border-t-[8px] border-t-white border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent"></div>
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
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Unidade */}
        <div className="bg-[#9c27b0] rounded-xl p-8 flex flex-col items-center justify-center text-center shadow-lg min-h-[200px]">
          <h3 className="text-3xl font-bold text-white mb-4">Unidade</h3>
          <div className="text-lg font-bold text-white leading-snug uppercase">
            {activeAcs.unit}
          </div>
        </div>

        {/* Endereço */}
        <div className="bg-[#0055ff] rounded-xl p-8 flex flex-col items-center justify-center text-center shadow-lg min-h-[200px]">
          <h3 className="text-3xl font-bold text-white mb-2">Endereço</h3>
          <p className="text-white text-sm opacity-90 mb-4">Bairro</p>
          <div className="text-xl font-medium text-white mb-2">{activeAcs.address || "Endereço não cadastrado"}</div>
          <div className="text-3xl font-bold text-[#00e676] uppercase">{activeAcs.local || "N/A"}</div>
        </div>

        {/* ACS Count (Mock) */}
        <div className="bg-[#0055ff] rounded-xl p-8 flex flex-col items-center justify-center text-center shadow-lg min-h-[200px]">
          <h3 className="text-3xl font-bold text-white mb-2">ACS</h3>
          <p className="text-white text-sm opacity-90 mb-2">Total da Unidade</p>
          <div className="text-8xl font-black text-white">29</div>
        </div>

        {/* Gerente */}
        <div className="bg-[#9c27b0] rounded-xl p-8 flex flex-col items-center justify-center text-center shadow-lg min-h-[200px]">
          <h3 className="text-3xl font-bold text-white mb-2">Gerente</h3>
          <p className="text-white text-sm opacity-90 mb-4">Ultima Eleição</p>
          <div className="text-3xl font-bold text-white">{activeAcs.manager}</div>
        </div>

        {/* Telefone Gerente */}
        <div className="bg-[#9c27b0] rounded-xl p-8 flex flex-col items-center justify-center text-center shadow-lg min-h-[200px]">
          <h3 className="text-2xl font-bold text-white mb-4">Telefone Gerente</h3>
          <div className="text-3xl font-bold text-white">{activeAcs.managerPhone || "(21) 0000-0000"}</div>
        </div>

        {/* Telefone ACS */}
        <div className="bg-[#0055ff] rounded-xl p-8 flex flex-col items-center justify-center text-center shadow-lg min-h-[200px]">
          <h3 className="text-2xl font-bold text-[#00e676] mb-4">Telefone ACS</h3>
          <div className="text-3xl font-bold text-white">{activeAcs.phone}</div>
        </div>

      </div>
    </div>
  );
};

export default AcsView;
