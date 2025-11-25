import React from 'react';
import { LayoutDashboard, Users, UserCircle, PlusCircle, Search, Menu } from 'lucide-react';
import { ViewState } from '../types';

interface LayoutProps {
  currentView: ViewState;
  onChangeView: (view: ViewState) => void;
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ currentView, onChangeView, children }) => {
  return (
    <div className="flex h-screen w-full bg-[#121212] overflow-hidden font-sans text-white">
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0 flex flex-col bg-[#0a0a0a] border-r border-zinc-800">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded flex items-center justify-center font-bold text-2xl skew-x-[-10deg]">
            N
          </div>
          <h1 className="text-xl font-bold tracking-tight">Dashboard</h1>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-4">
          <SidebarButton 
            active={currentView === 'PRINCIPAL'} 
            onClick={() => onChangeView('PRINCIPAL')}
            label="Principal"
          />
          <SidebarButton 
            active={currentView === 'COORDENADORES'} 
            onClick={() => onChangeView('COORDENADORES')}
            label="Coordenadores"
          />
          <SidebarButton 
            active={currentView === 'ACS'} 
            onClick={() => onChangeView('ACS')}
            label="ACS"
          />
        </nav>

        <div className="p-4">
          <button
            onClick={() => onChangeView('CADASTRAR')}
            className={`w-full py-3 px-4 rounded font-bold uppercase tracking-wide transition-colors ${
              currentView === 'CADASTRAR' 
                ? 'bg-[#00e676] text-black hover:bg-[#00c853]' 
                : 'bg-[#00e676] text-black hover:bg-[#00c853]'
            }`}
          >
            Cadastrar
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        {/* Header Overlay - Absolute to match screenshot layering feeling */}
        <div className="absolute top-0 right-0 p-8 z-10 pointer-events-none">
          <div className="bg-[#00e676] text-white p-4 rounded-xl shadow-lg w-48 text-center pointer-events-auto animate-pulse-slow">
            <div className="text-sm font-semibold mb-0">Faltam</div>
            <div className="text-6xl font-black leading-none my-1">313</div>
            <div className="text-sm font-semibold">dias</div>
          </div>
        </div>

        {/* Scrollable Area */}
        <div className="flex-1 overflow-y-auto p-8 pt-12">
           <div className="max-w-6xl mx-auto w-full">
              <h2 className="text-4xl font-black mb-8 uppercase text-white tracking-wide">
                Painel Zona Norte
              </h2>
              {children}
           </div>
        </div>
      </main>
    </div>
  );
};

interface SidebarButtonProps {
  active: boolean;
  label: string;
  onClick: () => void;
}

const SidebarButton: React.FC<SidebarButtonProps> = ({ active, label, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left py-3 px-6 rounded-md font-medium transition-all duration-200 ${
        active 
          ? 'bg-blue-600 text-white shadow-[0_0_15px_rgba(37,99,235,0.5)]' 
          : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
      }`}
    >
      {label}
    </button>
  );
};

export default Layout;
