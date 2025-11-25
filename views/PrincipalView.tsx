import React from 'react';
import { Coordinator, ACS } from '../types';
import StatCard from '../components/StatCard';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface PrincipalViewProps {
  coordinators: Coordinator[];
  acsList: ACS[];
}

const PrincipalView: React.FC<PrincipalViewProps> = ({ coordinators, acsList }) => {
  // Logic for Top 5 Lists
  const topVotos = [...coordinators].sort((a, b) => b.votes - a.votes).slice(0, 5);
  
  // Mock logic for top ACS units (aggregating by unit)
  const unitCounts: Record<string, number> = {};
  acsList.forEach(acs => {
    unitCounts[acs.unit] = (unitCounts[acs.unit] || 0) + 1;
  });
  
  const topUnits = Object.entries(unitCounts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  const totalVotes = coordinators.reduce((acc, curr) => acc + curr.votes, 0);
  const avgAcs = Math.round(acsList.length / (Object.keys(unitCounts).length || 1));

  // Data for chart
  const chartData = coordinators.slice(0, 7).map(c => ({
    name: c.name.split('/')[0], // Shorten name
    votos: c.votes
  }));

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="bg-[#1e40af] p-4 rounded-lg flex items-center shadow-lg">
        <span className="text-zinc-300 mr-2 ml-2">Pesquisar</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Top 5 Votos List */}
        <div className="bg-[#9c27b0] rounded-xl p-6 text-white h-96 shadow-lg overflow-hidden flex flex-col">
          <h3 className="text-2xl font-bold text-center mb-1">Top 5</h3>
          <p className="text-center text-lg mb-4">Votos (U.E)</p>
          <ul className="space-y-3 overflow-y-auto flex-1 custom-scrollbar pr-2">
            {topVotos.map((c, idx) => (
              <li key={c.id} className="text-sm font-medium border-b border-white/20 pb-1">
                {idx + 1}. {c.area} <span className="float-right font-bold">{c.votes}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Top 5 ACS Units List */}
        <div className="bg-[#e91e63] rounded-xl p-6 text-white h-96 shadow-lg overflow-hidden flex flex-col">
          <h3 className="text-2xl font-bold text-center mb-1">Top 5</h3>
          <p className="text-center text-lg mb-4">ACS / Unidade</p>
          <ul className="space-y-3 overflow-y-auto flex-1 custom-scrollbar pr-2">
            {topUnits.map((u, idx) => (
              <li key={idx} className="text-sm font-medium border-b border-white/20 pb-1">
                {idx + 1}. {u.name.length > 20 ? u.name.substring(0, 20) + '...' : u.name}
                <span className="float-right font-bold">{u.count}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Total ACS Card */}
        <div className="bg-[#0055ff] rounded-xl p-6 text-white h-96 shadow-lg flex flex-col items-center justify-center">
          <h3 className="text-3xl font-bold mb-2">ACS</h3>
          <p className="mb-4 text-zinc-200">Total</p>
          <span className="text-8xl font-black">{acsList.length}</span>
        </div>

        {/* Average ACS Card */}
        <div className="bg-[#0055ff] rounded-xl p-6 text-white h-96 shadow-lg flex flex-col items-center justify-center">
          <h3 className="text-3xl font-bold mb-2">Média ACS</h3>
          <p className="mb-4 text-zinc-200">por unidade</p>
          <span className="text-8xl font-black">{avgAcs}</span>
        </div>
      </div>

      {/* Chart Section */}
      <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-xl shadow-lg mt-8">
        <h3 className="text-xl font-bold mb-6 text-zinc-300">Desempenho por Coordenador (Votos)</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <XAxis dataKey="name" stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#666" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#333', borderColor: '#444', borderRadius: '8px', color: '#fff' }}
                itemStyle={{ color: '#fff' }}
              />
              <Bar dataKey="votos" radius={[4, 4, 0, 0]}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={index % 2 === 0 ? '#00e676' : '#3b82f6'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default PrincipalView;
