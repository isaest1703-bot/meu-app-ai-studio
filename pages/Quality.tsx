
import React, { useState, useMemo } from 'react';
import { User, UserRole, QualityCheck } from '../types';
import { MACHINES, QUALITY_DEFECTS, SHIFTS, SHIFT_HOURS } from '../constants';
import { 
  SquareCheck, Camera, Plus, Trash2, Info, ChevronRight, X, 
  Pencil, Save, Image as ImageIcon, Clock, ChartBarBig, 
  ChevronDown, ChevronUp, CirclePlus
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const QualityControl: React.FC<{ user: User }> = ({ user }) => {
  const [checks, setChecks] = useState<QualityCheck[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [showAddDefectModal, setShowAddDefectModal] = useState(false);
  const [muralExpanded, setMuralExpanded] = useState(true);
  const [newDefectName, setNewDefectName] = useState('');
  
  // Lista de defeitos dinâmica inicializada com os constantes
  const [defectsList, setDefectsList] = useState<string[]>(QUALITY_DEFECTS);
  
  // Mural de guias visuais
  const [visualGuides, setVisualGuides] = useState<Record<string, string>>({
    'Fundo estufado': 'https://images.unsplash.com/photo-1621466561450-234def10df9e?auto=format&fit=crop&q=80&w=200',
    'Gate torto': 'https://images.unsplash.com/photo-1584285418504-0055d4872f2e?auto=format&fit=crop&q=80&w=200'
  });

  const [formData, setFormData] = useState({
    machineId: MACHINES[0].id,
    hour: SHIFT_HOURS['Manhã'][0],
    shift: SHIFTS[0].value,
    defects: [] as string[],
    status: 'OK' as 'OK' | 'Rejeitado',
    photo: null as string | null
  });

  const isAdmin = user.role === UserRole.ADMIN;

  // Estatísticas para o gráfico
  const chartData = useMemo(() => {
    const counts: Record<string, number> = {};
    defectsList.filter(d => d !== 'Ok').forEach(d => counts[d] = 0);
    
    checks.forEach(check => {
      check.defects.forEach(defect => {
        if (defect !== 'Ok' && counts[defect] !== undefined) {
          counts[defect]++;
        }
      });
    });

    return Object.entries(counts)
      .map(([name, total]) => ({ name, total }))
      .filter(item => item.total > 0 || defectsList.length < 15) // Mostrar mesmo com 0 se a lista for pequena
      .sort((a, b) => b.total - a.total)
      .slice(0, 8); // Top 8 defeitos
  }, [checks, defectsList]);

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

  const handleGuideUpload = (defect: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setVisualGuides(prev => ({ ...prev, [defect]: reader.result as string }));
      reader.readAsDataURL(file);
    }
  };

  const toggleDefect = (defect: string) => {
    setFormData(prev => {
      const newDefects = prev.defects.includes(defect) 
        ? prev.defects.filter(d => d !== defect)
        : [...prev.defects, defect];
      
      const hasIssues = newDefects.some(d => d !== 'Ok');
      
      return {
        ...prev,
        defects: newDefects,
        status: hasIssues ? 'Rejeitado' : 'OK'
      };
    });
  };

  const handleAddDefect = (e: React.FormEvent) => {
    e.preventDefault();
    if (newDefectName.trim()) {
      const formattedName = newDefectName.trim();
      if (!defectsList.includes(formattedName)) {
        setDefectsList([...defectsList, formattedName]);
      }
      setNewDefectName('');
      setShowAddDefectModal(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.defects.length === 0) {
      alert("Selecione 'Ok' ou algum defeito.");
      return;
    }
    const newCheck: QualityCheck = {
      id: Math.random().toString(36).substr(2, 9),
      operator: user.name,
      ...formData,
      photo: formData.photo || undefined
    };
    setChecks([newCheck, ...checks]);
    setShowForm(false);
    setFormData({ 
      machineId: formData.machineId, 
      hour: formData.hour, 
      shift: formData.shift,
      defects: [], 
      status: 'OK', 
      photo: null 
    });
  };

  const deleteCheck = (id: string) => {
    if (confirm('Deseja excluir este registro de inspeção?')) {
      setChecks(checks.filter(c => c.id !== id));
    }
  };

  return (
    <div className="space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-blue-900">Qualidade</h1>
          <p className="text-blue-400 text-[10px] font-black uppercase tracking-widest">Controle de Defeitos • Inspeção</p>
        </div>
        <button 
          onClick={() => setShowForm(true)}
          className="bg-blue-600 text-white p-4 rounded-2xl shadow-lg active:scale-95 transition-all"
        >
          <Plus size={24} />
        </button>
      </div>

      {/* Mural de Defeitos Visuais */}
      <section className="bg-white rounded-[32px] shadow-sm border border-blue-50 overflow-hidden">
        <button 
          onClick={() => setMuralExpanded(!muralExpanded)}
          className="w-full flex items-center justify-between p-6 bg-blue-50/30 hover:bg-blue-50 transition-colors"
        >
          <div className="flex items-center text-blue-900">
            <ImageIcon size={20} className="mr-3 text-blue-600" />
            <h2 className="font-black text-xs uppercase tracking-widest">Mural de Referência Visual</h2>
          </div>
          {muralExpanded ? <ChevronUp size={20} className="text-blue-300"/> : <ChevronDown size={20} className="text-blue-300"/>}
        </button>
        
        {muralExpanded && (
          <div className="p-6 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-4 animate-slideDown">
            {defectsList.filter(d => d !== 'Ok').map(defect => (
              <div key={defect} className="bg-slate-50 rounded-3xl p-3 border border-slate-100 relative group flex flex-col h-full">
                <div className="aspect-square bg-white rounded-2xl mb-3 flex items-center justify-center overflow-hidden shadow-inner border border-slate-100">
                  {visualGuides[defect] ? (
                    <img src={visualGuides[defect]} alt={defect} className="w-full h-full object-cover" />
                  ) : (
                    <div className="flex flex-col items-center opacity-30">
                       <ImageIcon size={32} className="text-slate-400 mb-2" />
                       <span className="text-[8px] font-black uppercase">Sem Guia</span>
                    </div>
                  )}
                </div>
                <p className="text-[10px] font-black text-blue-900 text-center uppercase leading-tight mb-2 flex-grow">{defect}</p>
                
                {isAdmin && (
                  <label className="absolute top-4 right-4 p-2 bg-white/95 rounded-xl text-blue-600 cursor-pointer shadow-md border border-blue-50 opacity-0 group-hover:opacity-100 transition-all hover:scale-110">
                    <Pencil size={12} />
                    <input type="file" accept="image/*" onChange={(e) => handleGuideUpload(defect, e)} className="hidden" />
                  </label>
                )}
              </div>
            ))}
            
            {/* Botão de Adicionar Novo Defeito no Mural */}
            <button 
              onClick={() => setShowAddDefectModal(true)}
              className="bg-white rounded-3xl p-3 border-4 border-dashed border-blue-50 hover:border-blue-200 hover:bg-blue-50/30 transition-all flex flex-col items-center justify-center aspect-square group"
            >
              <CirclePlus size={32} className="text-blue-200 group-hover:text-blue-400 transition-colors mb-2" />
              <span className="text-[10px] font-black text-blue-300 group-hover:text-blue-500 uppercase tracking-widest">Novo Defeito</span>
            </button>
          </div>
        )}
      </section>

      {/* Gráfico de Defeitos */}
      {checks.length > 0 && (
        <section className="bg-white p-8 rounded-[40px] shadow-sm border border-blue-50 animate-slideIn">
          <div className="flex items-center text-blue-900 mb-8 border-b border-blue-50 pb-4">
            <ChartBarBig size={20} className="mr-3 text-red-500" />
            <h2 className="font-black text-xs uppercase tracking-widest">Análise de Recorrência</h2>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 9, fontWeight: 'bold', fill: '#64748b' }} 
                  angle={-15}
                  textAnchor="end"
                  interval={0}
                />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', padding: '12px' }}
                  labelStyle={{ fontWeight: 'black', color: '#1e3a8a', fontSize: '12px', marginBottom: '4px', textTransform: 'uppercase' }}
                  itemStyle={{ fontWeight: 'bold', color: '#ef4444', fontSize: '11px' }}
                />
                <Bar dataKey="total" radius={[8, 8, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 0 ? '#ef4444' : index === 1 ? '#f59e0b' : '#3b82f6'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      )}

      {/* Modal para Adicionar Novo Defeito */}
      {showAddDefectModal && (
        <div className="fixed inset-0 z-[60] bg-blue-900/60 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white w-full max-sm rounded-[40px] p-8 shadow-2xl animate-scaleIn">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center">
                <CirclePlus size={20} className="text-blue-600 mr-2" />
                <h2 className="text-lg font-black text-blue-900 uppercase">Novo Defeito</h2>
              </div>
              <button onClick={() => setShowAddDefectModal(false)} className="p-2 text-slate-300 hover:text-red-500"><X size={24}/></button>
            </div>
            <form onSubmit={handleAddDefect} className="space-y-6">
              <div>
                <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">Nome do Defeito</label>
                <input 
                  type="text" 
                  autoFocus
                  placeholder="Ex: Gate Curvo"
                  value={newDefectName}
                  onChange={(e) => setNewDefectName(e.target.value)}
                  className="w-full bg-blue-50 p-4 rounded-2xl border-none font-bold text-blue-900 shadow-inner focus:ring-2 focus:ring-blue-200 outline-none"
                />
              </div>
              <button 
                type="submit" 
                className="w-full py-4 bg-blue-600 text-white rounded-2xl font-black uppercase text-xs shadow-lg shadow-blue-100 flex items-center justify-center active:scale-95 transition-all"
              >
                Cadastrar no Mural
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Formulário de Inspeção */}
      {showForm && (
        <div className="fixed inset-0 z-50 bg-blue-900/60 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white w-full max-w-lg rounded-[40px] p-8 shadow-2xl overflow-y-auto max-h-[90vh] animate-scaleIn custom-scrollbar">
            <div className="flex justify-between items-center mb-6 border-b border-blue-50 pb-4">
              <div className="flex items-center">
                <SquareCheck size={20} className="text-blue-600 mr-3" />
                <h2 className="text-xl font-black text-blue-900 uppercase">Nova Inspeção</h2>
              </div>
              <button onClick={() => setShowForm(false)} className="p-2 text-slate-300 hover:text-red-500"><X size={24}/></button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-[9px] font-black text-slate-400 mb-1 uppercase tracking-widest">Máquina Sopradora</label>
                  <select 
                    value={formData.machineId}
                    onChange={(e) => setFormData({...formData, machineId: e.target.value})}
                    className="w-full bg-blue-50/50 p-4 rounded-2xl border-none font-bold text-blue-900"
                  >
                    {MACHINES.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-[9px] font-black text-slate-400 mb-1 uppercase tracking-widest">Turno</label>
                  <select 
                    value={formData.shift}
                    onChange={(e) => handleShiftChange(e.target.value)}
                    className="w-full bg-blue-50/50 p-4 rounded-2xl border-none font-bold text-blue-900"
                  >
                    {SHIFTS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-[9px] font-black text-slate-400 mb-1 uppercase tracking-widest">Horário</label>
                  <select 
                    value={formData.hour}
                    onChange={(e) => setFormData({...formData, hour: e.target.value})}
                    className="w-full bg-blue-50/50 p-4 rounded-2xl border-none font-bold text-blue-900"
                  >
                    {SHIFT_HOURS[formData.shift].map(h => <option key={h} value={h}>{h}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[9px] font-black text-slate-400 mb-2 uppercase tracking-widest">Defeitos / Conformidade</label>
                <div className="grid grid-cols-2 gap-2 p-3 bg-blue-50/30 rounded-3xl max-h-56 overflow-y-auto border border-blue-50 shadow-inner custom-scrollbar">
                  {defectsList.map(defect => (
                    <button
                      key={defect}
                      type="button"
                      onClick={() => toggleDefect(defect)}
                      className={`p-3 text-[10px] text-left rounded-xl border font-black uppercase transition-all ${
                        formData.defects.includes(defect)
                        ? 'bg-blue-600 text-white border-blue-600 shadow-md scale-95'
                        : 'bg-white text-slate-400 border-slate-100 hover:border-blue-200'
                      }`}
                    >
                      {defect}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex space-x-3 pt-4">
                <label className="flex-1 py-4 bg-blue-50 text-blue-600 rounded-2xl font-black uppercase text-xs flex items-center justify-center cursor-pointer active:scale-95 transition-all shadow-sm">
                  <Camera size={20} className="mr-2" /> {formData.photo ? 'Foto OK' : 'Anexar Foto'}
                  <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                </label>
                <button 
                  type="submit" 
                  className={`flex-2 py-4 rounded-2xl font-black uppercase text-xs shadow-lg transition-all active:scale-95 flex items-center justify-center text-white ${formData.status === 'OK' ? 'bg-green-500 shadow-green-100' : 'bg-red-500 shadow-red-100'}`}
                >
                  Finalizar ({formData.status})
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Listagem de Inspeções Realizadas */}
      <div className="space-y-4">
        {checks.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-[40px] border border-dashed border-blue-100">
            <SquareCheck size={48} className="mx-auto text-blue-50 mb-4" />
            <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">Nenhuma inspeção registrada</p>
          </div>
        ) : (
          checks.map(check => (
            <div key={check.id} className="bg-white p-6 rounded-[32px] shadow-sm border border-blue-50 flex flex-col space-y-4 animate-slideIn group">
              <div className="flex justify-between items-center">
                <div className="flex items-center">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mr-4 font-black shadow-inner ${check.status === 'OK' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
                    {check.hour}
                  </div>
                  <div>
                    <h4 className="font-black text-blue-900 uppercase tracking-tight">{MACHINES.find(m => m.id === check.machineId)?.name}</h4>
                    <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{check.operator} • Turno {check.shift}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <div className={`px-5 py-2 rounded-full text-[10px] font-black uppercase shadow-sm ${check.status === 'OK' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {check.status}
                  </div>
                  <button 
                    onClick={() => deleteCheck(check.id)}
                    className="p-2 text-slate-200 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 bg-slate-50/50 p-3 rounded-2xl border border-slate-50">
                {check.defects.map(d => (
                  <span key={d} className={`text-[9px] px-3 py-1 rounded-lg font-black uppercase tracking-tighter ${d === 'Ok' ? 'bg-green-500 text-white' : 'bg-white text-slate-500 border border-slate-100'}`}>{d}</span>
                ))}
              </div>

              {check.photo && (
                <div className="relative rounded-[28px] overflow-hidden group/img">
                  <img src={check.photo} alt="Inspeção" className="w-full h-48 object-cover shadow-sm transition-transform duration-500 group-hover/img:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/40 to-transparent opacity-0 group-hover/img:opacity-100 transition-opacity"></div>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      <div className="text-center">
        <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.4em] flex items-center justify-center">
           Nexpet Quality Assurance • Intelligent Monitoring
        </p>
      </div>
    </div>
  );
};

export default QualityControl;
