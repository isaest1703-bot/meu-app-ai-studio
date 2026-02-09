
import React, { useState, useMemo } from 'react';
import { User, Occurrence } from '../types';
import { MACHINES, MACHINE_ISSUES, SHIFTS, SHIFT_HOURS } from '../constants';
import { Activity, Plus, Camera, Trash2, CheckCircle2, AlertTriangle, Hammer, Clock, X, Save, BarChart3, ChevronDown, ChevronUp } from 'lucide-react';

const MachineOccurrences: React.FC<{ user: User }> = ({ user }) => {
  const [showForm, setShowForm] = useState(false);
  const [showSummary, setShowSummary] = useState(true);
  const [occurrences, setOccurrences] = useState<Occurrence[]>([]);
  
  const [formData, setFormData] = useState({
    machineId: MACHINES[0].id,
    hour: SHIFT_HOURS['Manhã'][0],
    shift: SHIFTS[0].value,
    problems: [] as string[],
    description: '',
    status: 'Para concertar' as Occurrence['status'],
    photo: null as string | null
  });

  const problemStats = useMemo(() => {
    const stats: Record<string, { total: number, fixed: number, pending: number }> = {};
    
    MACHINE_ISSUES.forEach(issue => {
      stats[issue] = { total: 0, fixed: 0, pending: 0 };
    });

    occurrences.forEach(occ => {
      occ.problems.forEach(prob => {
        if (stats[prob]) {
          stats[prob].total += 1;
          if (occ.status === 'Concertado') {
            stats[prob].fixed += 1;
          } else {
            stats[prob].pending += 1;
          }
        }
      });
    });

    return Object.entries(stats)
      .map(([name, data]) => ({ name, ...data }))
      .filter(item => item.total > 0)
      .sort((a, b) => b.total - a.total);
  }, [occurrences]);

  const toggleProblem = (problem: string) => {
    setFormData(prev => ({
      ...prev,
      problems: prev.problems.includes(problem) 
        ? prev.problems.filter(p => p !== problem)
        : [...prev.problems, problem]
    }));
  };

  const handleShiftChange = (shift: string) => {
    setFormData({
      ...formData,
      shift,
      hour: SHIFT_HOURS[shift][0]
    });
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setFormData(prev => ({ ...prev, photo: reader.result as string }));
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.problems.length === 0) {
      alert("Selecione ao menos um problema.");
      return;
    }
    const newOcc: Occurrence = {
      id: Math.random().toString(36).substr(2, 9),
      operator: user.name,
      ...formData
    };
    setOccurrences([newOcc, ...occurrences]);
    setShowForm(false);
    setFormData({ 
      machineId: MACHINES[0].id,
      description: '', 
      hour: SHIFT_HOURS[formData.shift][0],
      shift: formData.shift,
      problems: [],
      status: 'Para concertar',
      photo: null
    });
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Concertado': return <CheckCircle2 className="text-green-500" size={18} />;
      case 'Para concertar': return <AlertTriangle className="text-amber-500" size={18} />;
      case 'Em manutenção': return <Hammer className="text-blue-500" size={18} />;
      default: return null;
    }
  };

  const deleteOcc = (id: string) => {
    if (confirm('Atenção: Deseja excluir esta ocorrência permanentemente?')) {
      setOccurrences(occurrences.filter(o => o.id !== id));
    }
  };

  const updateStatus = (id: string, newStatus: Occurrence['status']) => {
    setOccurrences(prev => prev.map(o => o.id === id ? { ...o, status: newStatus } : o));
  };

  return (
    <div className="space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-blue-900">Ocorrências</h1>
          <p className="text-blue-400 text-[10px] font-black uppercase tracking-widest">Manutenção Industrial • Downtime</p>
        </div>
        <button 
          onClick={() => setShowForm(true)}
          className="bg-blue-600 text-white p-4 rounded-2xl shadow-lg active:scale-95 transition-all"
        >
          <Plus size={24} />
        </button>
      </div>

      <section className="bg-white rounded-[32px] shadow-sm border border-blue-50 overflow-hidden transition-all">
        <button 
          onClick={() => setShowSummary(!showSummary)}
          className="w-full flex items-center justify-between p-6 bg-blue-50/30 hover:bg-blue-50 transition-colors"
        >
          <div className="flex items-center text-blue-900">
            <BarChart3 size={20} className="mr-3 text-blue-600" />
            <h2 className="font-black text-xs uppercase tracking-widest">Resumo de Falhas Recorrentes</h2>
          </div>
          {showSummary ? <ChevronUp size={20} className="text-blue-300"/> : <ChevronDown size={20} className="text-blue-300"/>}
        </button>
        
        {showSummary && (
          <div className="p-6 animate-slideDown overflow-x-auto">
            {problemStats.length === 0 ? (
              <p className="text-center py-4 text-slate-400 text-[10px] font-black uppercase italic">Nenhum problema registrado no banco de dados</p>
            ) : (
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-blue-50">
                    <th className="py-3 text-[9px] font-black text-slate-400 uppercase tracking-widest">Falha Identificada</th>
                    <th className="py-3 px-4 text-[9px] font-black text-slate-400 uppercase tracking-widest text-center">Frequência</th>
                    <th className="py-3 px-4 text-[9px] font-black text-slate-400 uppercase tracking-widest text-center">Concertados</th>
                    <th className="py-3 px-4 text-[9px] font-black text-slate-400 uppercase tracking-widest text-center">Pendentes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-blue-50">
                  {problemStats.map((item, idx) => (
                    <tr key={item.name} className="hover:bg-blue-50/30 transition-colors group">
                      <td className="py-4">
                        <div className="flex items-center">
                          <span className={`w-1.5 h-1.5 rounded-full mr-3 ${idx < 2 ? 'bg-red-500 animate-pulse' : 'bg-blue-400'}`}></span>
                          <span className="text-[11px] font-black text-blue-900 uppercase tracking-tighter">{item.name}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-center">
                        <span className="bg-blue-100 text-blue-700 text-[10px] font-black px-3 py-1 rounded-full">{item.total}</span>
                      </td>
                      <td className="py-4 px-4 text-center">
                        <span className="bg-green-100 text-green-700 text-[10px] font-black px-3 py-1 rounded-full">{item.fixed}</span>
                      </td>
                      <td className="py-4 px-4 text-center">
                        <span className={`text-[10px] font-black px-3 py-1 rounded-full ${item.pending > 0 ? 'bg-amber-100 text-amber-700' : 'bg-slate-50 text-slate-300'}`}>
                          {item.pending}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            <div className="mt-4 flex justify-end space-x-6 text-[8px] font-black uppercase text-slate-400 tracking-widest">
               <span className="flex items-center"><div className="w-2 h-2 rounded-full bg-green-500 mr-1"></div> Concertados</span>
               <span className="flex items-center"><div className="w-2 h-2 rounded-full bg-amber-500 mr-1"></div> Em Manutenção / Para Concertar</span>
            </div>
          </div>
        )}
      </section>

      {showForm && (
        <div className="fixed inset-0 z-50 bg-blue-900/60 flex items-end sm:items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white w-full max-w-lg rounded-t-[40px] sm:rounded-[40px] p-8 space-y-4 animate-slideUp overflow-y-auto max-h-[90vh] custom-scrollbar shadow-2xl">
            <div className="flex justify-between items-center mb-2 border-b border-blue-50 pb-4">
              <h2 className="text-xl font-black text-blue-900 uppercase">Relatar Falha Técnica</h2>
              <button onClick={() => setShowForm(false)} className="p-2 text-slate-300 hover:text-red-500"><X size={24}/></button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-[9px] font-black text-slate-400 mb-1 uppercase tracking-widest">Máquina Alvo</label>
                  <select 
                    value={formData.machineId}
                    onChange={(e) => setFormData({...formData, machineId: e.target.value})}
                    className="w-full bg-blue-50/50 p-4 rounded-2xl border-none font-bold text-blue-900 shadow-inner"
                  >
                    {MACHINES.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-[9px] font-black text-slate-400 mb-1 uppercase tracking-widest">Turno</label>
                  <select 
                    value={formData.shift}
                    onChange={(e) => handleShiftChange(e.target.value)}
                    className="w-full bg-blue-50/50 p-4 rounded-2xl border-none font-bold text-blue-900 shadow-inner"
                  >
                    {SHIFTS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-[9px] font-black text-slate-400 mb-1 uppercase tracking-widest">Horário</label>
                  <select 
                    value={formData.hour}
                    onChange={(e) => setFormData({...formData, hour: e.target.value})}
                    className="w-full bg-blue-50/50 p-4 rounded-2xl border-none font-bold text-blue-900 shadow-inner"
                  >
                    {SHIFT_HOURS[formData.shift].map(h => <option key={h} value={h}>{h}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[9px] font-black text-slate-400 mb-2 uppercase tracking-widest">Problemas Identificados</label>
                <div className="grid grid-cols-2 gap-2 max-h-40 overflow-y-auto p-3 bg-blue-50/30 rounded-2xl shadow-inner custom-scrollbar border border-blue-50">
                  {MACHINE_ISSUES.map(issue => (
                    <button
                      key={issue}
                      type="button"
                      onClick={() => toggleProblem(issue)}
                      className={`p-3 text-[9px] text-left rounded-xl border font-black uppercase transition-all ${formData.problems.includes(issue) ? 'bg-blue-600 text-white border-blue-600 shadow-md' : 'bg-white text-slate-400 border-slate-100 hover:border-blue-200'}`}
                    >
                      {issue}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[9px] font-black text-slate-400 mb-2 uppercase tracking-widest">Status Inicial</label>
                <div className="flex space-x-2">
                  {(['Para concertar', 'Em manutenção', 'Concertado'] as const).map(s => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setFormData({...formData, status: s})}
                      className={`flex-1 py-3 text-[9px] font-black rounded-xl border-2 transition-all uppercase ${
                        formData.status === s 
                        ? 'border-blue-600 bg-blue-50 text-blue-600 shadow-sm' 
                        : 'border-slate-50 bg-white text-slate-300'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[9px] font-black text-slate-400 mb-1 uppercase tracking-widest">Descrição Técnica</label>
                <textarea 
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  className="w-full bg-blue-50/50 p-4 rounded-2xl border-none h-24 resize-none focus:ring-2 focus:ring-blue-100 font-medium text-sm outline-none shadow-inner"
                  placeholder="Detalhes sobre a falha ou peças trocadas..."
                ></textarea>
              </div>

              <div className="flex space-x-3 pt-2">
                <label className="flex-1 py-4 bg-blue-50 text-blue-600 rounded-2xl font-black uppercase text-xs flex items-center justify-center cursor-pointer active:scale-95 transition-all shadow-sm">
                  <Camera size={18} className="mr-2" /> {formData.photo ? 'FOTO OK' : 'ANEXAR'}
                  <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                </label>
                <button type="submit" className="flex-2 py-4 bg-blue-600 text-white rounded-2xl font-black uppercase text-xs shadow-lg shadow-blue-100 active:scale-95 transition-all flex items-center justify-center">
                  <Save size={18} className="mr-2"/> Salvar Ocorrência
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {occurrences.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-[40px] border border-dashed border-blue-100">
            <Activity size={48} className="mx-auto text-blue-50 mb-4" />
            <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">Nenhuma ocorrência registrada hoje</p>
          </div>
        ) : (
          occurrences.map(occ => (
            <div key={occ.id} className="bg-white p-6 rounded-[32px] shadow-sm border border-blue-50 space-y-4 relative group animate-slideIn">
              <div className="flex justify-between items-start">
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mr-4 shadow-inner">
                    <Activity size={20} />
                  </div>
                  <div>
                    <h4 className="font-black text-blue-900 uppercase tracking-tight">{MACHINES.find(m => m.id === occ.machineId)?.name}</h4>
                    <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{occ.hour} ({occ.shift}) • {occ.operator}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="flex items-center bg-blue-50 px-3 py-1.5 rounded-full space-x-2 border border-blue-100 shadow-sm">
                    {getStatusIcon(occ.status)}
                    <span className="text-[10px] font-black text-blue-700 uppercase tracking-widest">{occ.status}</span>
                  </div>
                  <button onClick={() => deleteOcc(occ.id)} className="text-red-400 p-2 hover:bg-red-50 hover:text-red-600 rounded-xl transition-all">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>

              <div className="bg-slate-50/50 p-4 rounded-2xl border border-slate-100 shadow-inner">
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {occ.problems.map(p => (
                    <span key={p} className="text-[8px] px-2.5 py-1 bg-blue-600 text-white rounded-lg font-black uppercase shadow-sm tracking-tighter">{p}</span>
                  ))}
                </div>
                {occ.description && <p className="text-xs text-slate-500 font-medium leading-relaxed">"{occ.description}"</p>}
              </div>

              {occ.photo && (
                <div className="relative group/photo rounded-[24px] overflow-hidden">
                  <img src={occ.photo} alt="Ocorrência" className="w-full h-48 object-cover shadow-sm transition-transform duration-500 group-hover/photo:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 to-transparent opacity-0 group-hover/photo:opacity-100 transition-opacity"></div>
                </div>
              )}

              <div className="flex justify-between items-center pt-2 border-t border-blue-50">
                <div className="flex space-x-3">
                  <button 
                    onClick={() => updateStatus(occ.id, 'Concertado')}
                    className="text-[9px] font-black text-green-600 hover:bg-green-50 px-3 py-1 rounded-lg transition-colors uppercase tracking-widest"
                  >
                    Resolvido
                  </button>
                  <button 
                    onClick={() => updateStatus(occ.id, 'Em manutenção')}
                    className="text-[9px] font-black text-blue-600 hover:bg-blue-50 px-3 py-1 rounded-lg transition-colors uppercase tracking-widest"
                  >
                    Manutenção
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
      
      <div className="text-center">
         <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.4em] flex items-center justify-center">
            Nexpet Industrial Intelligence
         </p>
      </div>
    </div>
  );
};

export default MachineOccurrences;
