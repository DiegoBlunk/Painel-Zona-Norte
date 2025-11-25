import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { FormType } from '../types';

interface CadastroViewProps {
  onAddCoordinator: (data: any) => void;
  onAddAcs: (data: any) => void;
  onAddUnit: (data: any) => void;
}

const CadastroView: React.FC<CadastroViewProps> = ({ onAddCoordinator, onAddAcs, onAddUnit }) => {
  const [formType, setFormType] = useState<FormType>('COORDENADOR');
  
  // Generic form state
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    area: '',
    votes: '',
    meta: '',
    local: '',
    unit: '',
    observation: ''
  });

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Dados enviados com sucesso! (Simulação)");
    // Here we would call the appropriate onAdd function
    setFormData({
      name: '', phone: '', area: '', votes: '', meta: '', local: '', unit: '', observation: ''
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in duration-500">
      
      {/* Left Column: Controls */}
      <div className="space-y-6">
        <div className="bg-[#0055ff] p-4 rounded-lg flex items-center shadow-lg">
          <Search className="text-white mr-2" />
          <input 
            type="text" 
            placeholder="Pesquisar" 
            className="bg-transparent text-white placeholder-blue-300 w-full focus:outline-none" 
          />
        </div>

        <div className="space-y-4">
          <button 
            onClick={() => setFormType('COORDENADOR')}
            className={`w-full py-4 rounded-lg font-bold text-xl transition-all ${
              formType === 'COORDENADOR' 
                ? 'bg-white text-blue-700 shadow-lg' 
                : 'bg-[#0055ff] text-white opacity-80 hover:opacity-100'
            }`}
          >
            Coordenador
          </button>

          <button 
            onClick={() => setFormType('ACS')}
            className={`w-full py-4 rounded-lg font-bold text-xl transition-all ${
              formType === 'ACS' 
                ? 'bg-white text-blue-700 shadow-lg' 
                : 'bg-[#0055ff] text-white opacity-80 hover:opacity-100'
            }`}
          >
            ACS
          </button>

          <button 
            onClick={() => setFormType('CF_POSTO')}
            className={`w-full py-4 rounded-lg font-bold text-xl transition-all ${
              formType === 'CF_POSTO' 
                ? 'bg-white text-blue-700 shadow-lg' 
                : 'bg-white text-blue-600 opacity-90 hover:opacity-100'
            }`}
          >
            CF / Posto
          </button>
        </div>
      </div>

      {/* Right Column: Dynamic Form */}
      <div className="bg-[#1a1a1a] border border-zinc-800 p-8 rounded-xl shadow-2xl relative">
        <form onSubmit={handleSubmit} className="space-y-6">
          
          {/* Common Fields */}
          <div>
            <label className="block text-white mb-2 font-medium">
              {formType === 'CF_POSTO' ? 'Nome da Unidade:' : 'Nome:'}
            </label>
            <input 
              required
              type="text" 
              className="w-full bg-white text-black p-3 rounded focus:outline-none focus:ring-4 focus:ring-blue-500/50"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
            />
          </div>

          {formType !== 'CF_POSTO' && (
             <div>
              <label className="block text-white mb-2 font-medium">Telefone:</label>
              <input 
                type="text" 
                className="w-full bg-white text-black p-3 rounded focus:outline-none focus:ring-4 focus:ring-blue-500/50"
                value={formData.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
              />
            </div>
          )}

          {/* Conditional Fields */}
          {formType === 'COORDENADOR' && (
            <>
              <div>
                <label className="block text-white mb-2 font-medium">Area designada:</label>
                <input 
                  type="text" 
                  className="w-full bg-white text-black p-3 rounded focus:outline-none focus:ring-4 focus:ring-blue-500/50"
                  value={formData.area}
                  onChange={(e) => handleChange('area', e.target.value)}
                />
              </div>
              <div>
                <label className="block text-white mb-2 font-medium">Votos da Ultima Eleição:</label>
                <input 
                  type="number" 
                  className="w-full bg-white text-black p-3 rounded focus:outline-none focus:ring-4 focus:ring-blue-500/50"
                  value={formData.votes}
                  onChange={(e) => handleChange('votes', e.target.value)}
                />
              </div>
              <div>
                <label className="block text-white mb-2 font-medium">Meta: (x2), (x3), (x4) ou (x5)</label>
                <input 
                  type="text" 
                  className="w-full bg-white text-black p-3 rounded focus:outline-none focus:ring-4 focus:ring-blue-500/50"
                  value={formData.meta}
                  onChange={(e) => handleChange('meta', e.target.value)}
                />
              </div>
              <div>
                <label className="block text-white mb-2 font-medium">Local / Bairro onde Trabalha:</label>
                <input 
                  type="text" 
                  className="w-full bg-white text-black p-3 rounded focus:outline-none focus:ring-4 focus:ring-blue-500/50"
                  value={formData.local}
                  onChange={(e) => handleChange('local', e.target.value)}
                />
              </div>
            </>
          )}

          {formType === 'ACS' && (
            <>
              <div>
                <label className="block text-white mb-2 font-medium">Unidade de trabalho:</label>
                <input 
                  type="text" 
                  className="w-full bg-white text-black p-3 rounded focus:outline-none focus:ring-4 focus:ring-blue-500/50"
                  value={formData.unit}
                  onChange={(e) => handleChange('unit', e.target.value)}
                />
              </div>
              <div>
                <label className="block text-white mb-2 font-medium">Local / Bairro onde Trabalha:</label>
                <input 
                  type="text" 
                  className="w-full bg-white text-black p-3 rounded focus:outline-none focus:ring-4 focus:ring-blue-500/50"
                  value={formData.local}
                  onChange={(e) => handleChange('local', e.target.value)}
                />
              </div>
              <div>
                <label className="block text-white mb-2 font-medium">Observação:</label>
                <textarea 
                  className="w-full bg-white text-black p-3 rounded focus:outline-none focus:ring-4 focus:ring-blue-500/50 h-24"
                  value={formData.observation}
                  onChange={(e) => handleChange('observation', e.target.value)}
                />
              </div>
            </>
          )}

          {formType === 'CF_POSTO' && (
             <>
               <div>
                <label className="block text-white mb-2 font-medium">Endereço:</label>
                <input 
                  type="text" 
                  className="w-full bg-white text-black p-3 rounded focus:outline-none focus:ring-4 focus:ring-blue-500/50"
                  value={formData.local}
                  onChange={(e) => handleChange('local', e.target.value)}
                />
              </div>
              <div>
                <label className="block text-white mb-2 font-medium">Bairro:</label>
                <input 
                  type="text" 
                  className="w-full bg-white text-black p-3 rounded focus:outline-none focus:ring-4 focus:ring-blue-500/50"
                />
              </div>
              <div>
                <label className="block text-white mb-2 font-medium">Gerente:</label>
                <input 
                  type="text" 
                  className="w-full bg-white text-black p-3 rounded focus:outline-none focus:ring-4 focus:ring-blue-500/50"
                />
              </div>
               <div>
                <label className="block text-white mb-2 font-medium">Telefone:</label>
                <input 
                  type="text" 
                  className="w-full bg-white text-black p-3 rounded focus:outline-none focus:ring-4 focus:ring-blue-500/50"
                  value={formData.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                />
              </div>
              <div>
                <label className="block text-white mb-2 font-medium">Quantitativo de ACS:</label>
                <input 
                  type="number" 
                  className="w-full bg-white text-black p-3 rounded focus:outline-none focus:ring-4 focus:ring-blue-500/50"
                />
              </div>
             </>
          )}

          <div className="pt-4 flex justify-end">
            <button 
              type="submit" 
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded text-lg uppercase shadow-lg transition-transform active:scale-95"
            >
              Enviar
            </button>
          </div>
        </form>
      </div>

    </div>
  );
};

export default CadastroView;
