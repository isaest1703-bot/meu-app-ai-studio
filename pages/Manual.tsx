
import React, { useState } from 'react';
import { Info, FileText, ChevronRight, BookOpen, Plus, X, Eye, Trash2 } from 'lucide-react';
import { MACHINES } from '../constants';

const Manual: React.FC = () => {
  const [selectedMachine, setSelectedMachine] = useState<string | null>(null);
  const [manuals, setManuals] = useState<Record<string, { id: string, name: string }[]>>({});

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && selectedMachine) {
      if (file.type !== 'application/pdf') {
        alert('Por favor, anexe apenas arquivos em formato PDF.');
        return;
      }
      const newFile = { id: Math.random().toString(36).substr(2, 9), name: file.name };
      setManuals(prev => ({
        ...prev,
        [selectedMachine]: [...(prev[selectedMachine] || []), newFile]
      }));
    }
  };

  const removeFile = (machineId: string, fileId: string) => {
    if (!confirm('Deseja remover este manual?')) return;
    setManuals(prev => ({
      ...prev,
      [machineId]: prev[machineId].filter(f => f.id !== fileId)
    }));
  };

  return (
    <div className="space-y-6 pb-20">
      <div>
        <h1 className="text-2xl font-bold text-blue-900">Manual de Operação</h1>
        <p className="text-slate-500 text-sm">Procedimentos em PDF por equipamento</p>
      </div>

      {selectedMachine ? (
        <div className="space-y-4 animate-scaleIn">
          <div className="flex items-center justify-between bg-white p-6 rounded-3xl shadow-sm border border-blue-50">
            <div className="flex items-center">
              <button onClick={() => setSelectedMachine(null)} className="p-2 mr-4 bg-blue-50 text-blue-600 rounded-full"><X size={20}/></button>
              <h3 className="font-black text-blue-900">{MACHINES.find(m => m.id === selectedMachine)?.name}</h3>
            </div>
            <label className="p-3 bg-blue-600 text-white rounded-2xl shadow-lg cursor-pointer active:scale-95 transition-all">
              <Plus size={20} />
              <input type="file" accept=".pdf" className="hidden" onChange={handleFileUpload} />
            </label>
          </div>

          <div className="space-y-2">
            {(manuals[selectedMachine] || []).length === 0 ? (
              <div className="text-center py-10 bg-white/50 rounded-3xl border border-dashed border-blue-200">
                <FileText size={40} className="mx-auto text-blue-200 mb-2" />
                <p className="text-slate-400 text-xs font-bold uppercase">Nenhum PDF anexado</p>
              </div>
            ) : (
              manuals[selectedMachine].map((file) => (
                <div key={file.id} className="bg-white p-4 rounded-2xl flex items-center justify-between shadow-sm border border-blue-50">
                  <div className="flex items-center">
                    <FileText size={18} className="text-blue-500 mr-3" />
                    <span className="text-xs font-bold text-slate-700">{file.name}</span>
                  </div>
                  <div className="flex space-x-1">
                    <button className="p-2 text-blue-600 bg-blue-50 rounded-lg"><Eye size={16}/></button>
                    <button onClick={() => removeFile(selectedMachine, file.id)} className="p-2 text-red-500 bg-red-50 rounded-lg"><Trash2 size={16}/></button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {MACHINES.map(machine => (
            <button 
              key={machine.id}
              onClick={() => setSelectedMachine(machine.id)}
              className="bg-white p-6 rounded-3xl shadow-sm border border-blue-50 flex items-center justify-between text-left group active:scale-95 transition-all"
            >
              <div className="flex items-center">
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center mr-4" style={{ backgroundColor: machine.color + '20', color: machine.color }}>
                  <BookOpen size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-blue-900">{machine.name}</h4>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Manual em PDF</p>
                </div>
              </div>
              <ChevronRight size={20} className="text-blue-300 group-hover:text-blue-600 transition-colors" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default Manual;
