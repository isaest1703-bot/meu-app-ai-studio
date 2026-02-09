
import React, { useState } from 'react';
import { Cpu, Plus, Edit2, Trash2, X } from 'lucide-react';
import { MACHINES as INITIAL_MACHINES } from '../constants';

const MachinesList: React.FC = () => {
  const [machines, setMachines] = useState(INITIAL_MACHINES);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', color: '#3b82f6' });

  const addMachine = (e: React.FormEvent) => {
    e.preventDefault();
    const newMachine = {
      id: Date.now().toString(),
      name: formData.name,
      color: formData.color,
      type: formData.name
    };
    setMachines([...machines, newMachine]);
    setShowForm(false);
    setFormData({ name: '', color: '#3b82f6' });
  };

  const deleteMachine = (id: string) => {
    if (confirm('Deseja excluir esta máquina permanentemente do sistema?')) {
      setMachines(machines.filter(m => m.id !== id));
    }
  };

  return (
    <div className="space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-blue-900">Máquinas</h1>
          <p className="text-slate-500 text-sm">Gerenciamento de ativos fabris</p>
        </div>
        <button 
          onClick={() => setShowForm(true)}
          className="bg-blue-600 text-white p-4 rounded-2xl shadow-lg active:scale-95 transition-all"
        >
          <Plus size={24} />
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 bg-blue-900/60 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white w-full max-w-lg rounded-3xl p-6 shadow-2xl animate-scaleIn">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-blue-900">Nova Máquina</h2>
              <button onClick={() => setShowForm(false)} className="p-2 text-slate-400"><X size={24}/></button>
            </div>
            <form onSubmit={addMachine} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Nome da Máquina</label>
                <input type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full bg-blue-50 p-3 rounded-xl border-none" required />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Cor de Identificação</label>
                <input type="color" value={formData.color} onChange={(e) => setFormData({...formData, color: e.target.value})} className="w-full h-12 bg-blue-50 p-1 rounded-xl border-none" />
              </div>
              <button type="submit" className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-lg mt-4">Salvar Máquina</button>
            </form>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4">
        {machines.map(m => (
          <div key={m.id} className="bg-white p-6 rounded-3xl shadow-sm border border-blue-50 flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center mr-4" style={{ backgroundColor: m.color + '20', color: m.color }}>
                <Cpu size={24} />
              </div>
              <h4 className="font-black text-blue-900">{m.name}</h4>
            </div>
            <div className="flex space-x-2">
              <button className="p-2 text-blue-400 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"><Edit2 size={16}/></button>
              <button 
                onClick={() => deleteMachine(m.id)}
                className="p-2 text-red-400 bg-red-50 rounded-lg hover:bg-red-100 transition-colors"
              >
                <Trash2 size={16}/>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MachinesList;
