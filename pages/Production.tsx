
import React, { useState } from 'react';
import { User, UserRole, ProductionLog } from '../types';
import { Plus, Trash2, Save, Users, Package, AlertCircle, FileText, ChevronDown, CheckCircle, Clock, Scale } from 'lucide-react';
import { CLIENT_LIST, OPERATORS, COLORS, SHIFTS } from '../constants';

const Production: React.FC<{ user: User }> = ({ user }) => {
  const [logs, setLogs] = useState<ProductionLog[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [formData, setFormData] = useState<Partial<ProductionLog>>({
    date: new Date().toISOString().split('T')[0],
    shift: SHIFTS[0].value,
    operator: user.role === UserRole.OPERATOR ? user.name : OPERATORS[0],
    client: CLIENT_LIST[0],
    bottleType: '',
    color: COLORS[0],
    preformGrammage: '',
    totalProduced: 0,
    bottleLoss: 0,
    preformLoss: 0,
    preformNF: '',
    finished: false
  });

  const isAdmin = user.role === UserRole.ADMIN;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      setLogs(logs.map(l => l.id === editingId ? { ...l, ...formData } as ProductionLog : l));
    } else {
      const newLog: ProductionLog = {
        id: Math.random().toString(36).substr(2, 9),
        ...(formData as ProductionLog)
      };
      setLogs([newLog, ...logs]);
    }
    setShowForm(false);
    setEditingId(null);
    // Reset form to default
    setFormData({
      date: new Date().toISOString().split('T')[0],
      shift: SHIFTS[0].value,
      operator: user.role === UserRole.OPERATOR ? user.name : OPERATORS[0],
      client: CLIENT_LIST[0],
      bottleType: '',
      color: COLORS[0],
      preformGrammage: '',
      totalProduced: 0,
      bottleLoss: 0,
      preformLoss: 0,
      preformNF: '',
      finished: false
    });
  };

  const finalizeLog = (id: string) => {
    setLogs(logs.map(l => l.id === id ? { ...l, finished: true } : l));
  };

  const deleteLog = (id: string) => {
    if (confirm('Deseja excluir este lançamento de produção permanentemente?')) {
      setLogs(logs.filter(l => l.id !== id));
    }
  };

  const editLog = (log: ProductionLog) => {
    setFormData(log);
    setEditingId(log.id);
    setShowForm(true);
  };

  const dailyTotals = logs.reduce((acc, log) => {
    const key = `${log.date}-${log.operator}-${log.shift}`;
    acc[key] = (acc[key] || 0) + log.totalProduced;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-blue-900">Produção</h1>
          <p className="text-blue-400 text-[10px] font-black uppercase tracking-widest">Lançamento Diário • Fábrica</p>
        </div>
        <button 
          onClick={() => { 
            setEditingId(null);
            setFormData({
              ...formData,
              finished: false,
              date: new Date().toISOString().split('T')[0]
            });
            setShowForm(true); 
          }}
          className="bg-blue-600 text-white p-4 rounded-2xl shadow-lg active:scale-95 transition-all"
        >
          <Plus size={24} />
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 bg-blue-900/60 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white w-full max-w-lg rounded-[40px] p-8 shadow-2xl overflow-y-auto max-h-[90vh] animate-scaleIn">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-black text-blue-900">
                {editingId ? 'Editar Produção' : 'Novo Lançamento'}
              </h2>
              <button onClick={() => setShowForm(false)} className="p-2 text-slate-300 hover:text-red-500">
                <Plus className="rotate-45" size={24}/>
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-[10px] font-black text-slate-400 mb-1 uppercase">Operador Responsável</label>
                  <select 
                    value={formData.operator}
                    onChange={(e) => setFormData({...formData, operator: e.target.value})}
                    className="w-full bg-blue-50/50 p-4 rounded-2xl border-none font-bold text-blue-900"
                    disabled={!isAdmin && user.role === UserRole.OPERATOR}
                  >
                    {OPERATORS.map(op => <option key={op} value={op}>{op}</option>)}
                  </select>
                </div>

                <div className="col-span-2">
                  <label className="block text-[10px] font-black text-slate-400 mb-1 uppercase">Turno de Trabalho</label>
                  <select 
                    value={formData.shift}
                    onChange={(e) => setFormData({...formData, shift: e.target.value})}
                    className="w-full bg-blue-50/50 p-4 rounded-2xl border-none font-bold text-blue-900"
                  >
                    {SHIFTS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-black text-slate-400 mb-1 uppercase">Cliente</label>
                  <select 
                    value={formData.client}
                    onChange={(e) => setFormData({...formData, client: e.target.value})}
                    className="w-full bg-blue-50/50 p-4 rounded-2xl border-none font-bold text-blue-900"
                  >
                    {CLIENT_LIST.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-black text-slate-400 mb-1 uppercase">Cor da Garrafa</label>
                  <select 
                    value={formData.color}
                    onChange={(e) => setFormData({...formData, color: e.target.value})}
                    className="w-full bg-blue-50/50 p-4 rounded-2xl border-none font-bold text-blue-900"
                  >
                    {COLORS.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>

                <div className="col-span-2">
                  <label className="block text-[10px] font-black text-slate-400 mb-1 uppercase">Tipo da Garrafa</label>
                  <input 
                    type="text" 
                    value={formData.bottleType} 
                    onChange={(e) => setFormData({...formData, bottleType: e.target.value})} 
                    placeholder="Ex: 2L Cristal, 510ml" 
                    className="w-full bg-blue-50/50 p-4 rounded-2xl border-none font-bold text-blue-900" 
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-[10px] font-black text-slate-400 mb-1 uppercase">Gramatura da Preforma</label>
                  <input 
                    type="text" 
                    value={formData.preformGrammage} 
                    onChange={(e) => setFormData({...formData, preformGrammage: e.target.value})} 
                    placeholder="Ex: 32g, 48g" 
                    className="w-full bg-blue-50/50 p-4 rounded-2xl border-none font-bold text-blue-900" 
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-[10px] font-black text-slate-400 mb-1 uppercase">Produção Total (unidades)</label>
                  <input 
                    type="number" 
                    value={formData.totalProduced || ''} 
                    onChange={(e) => setFormData({...formData, totalProduced: Number(e.target.value)})} 
                    className="w-full bg-blue-50 p-5 rounded-2xl border-none font-black text-2xl text-blue-600 focus:ring-2 focus:ring-blue-200 outline-none" 
                    required 
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-black text-red-500 mb-1 uppercase">Perda Garrafa</label>
                  <input 
                    type="number" 
                    value={formData.bottleLoss || ''} 
                    onChange={(e) => setFormData({...formData, bottleLoss: Number(e.target.value)})} 
                    className="w-full bg-red-50/50 p-4 rounded-2xl border-none font-bold text-red-600" 
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-black text-red-500 mb-1 uppercase">Perda Preforma</label>
                  <input 
                    type="number" 
                    value={formData.preformLoss || ''} 
                    onChange={(e) => setFormData({...formData, preformLoss: Number(e.target.value)})} 
                    className="w-full bg-red-50/50 p-4 rounded-2xl border-none font-bold text-red-600" 
                  />
                </div>

                <div className="col-span-2">
                  <label className="block text-[10px] font-black text-slate-400 mb-1 uppercase">Nota Fiscal Preforma</label>
                  <input 
                    type="text" 
                    value={formData.preformNF} 
                    onChange={(e) => setFormData({...formData, preformNF: e.target.value})} 
                    placeholder="Ex: 12345, 12346" 
                    className="w-full bg-blue-50/50 p-4 rounded-2xl border-none font-bold text-blue-900" 
                  />
                </div>
              </div>

              <div className="flex space-x-3 pt-6">
                <button type="button" onClick={() => setShowForm(false)} className="flex-1 py-4 bg-slate-100 text-slate-400 rounded-2xl font-black uppercase text-xs">Cancelar</button>
                <button type="submit" className="flex-2 py-4 bg-blue-600 text-white rounded-2xl font-black uppercase text-xs shadow-lg shadow-blue-100 flex items-center justify-center active:scale-95 transition-all">
                  <Save size={16} className="mr-2" /> Salvar Lote
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {logs.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-[40px] border border-dashed border-blue-100">
            <Package size={48} className="mx-auto text-blue-100 mb-4" />
            <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">Nenhum lançamento hoje</p>
          </div>
        ) : (
          logs.map(log => (
            <div key={log.id} className={`bg-white p-6 rounded-[32px] shadow-sm border border-blue-50 relative group transition-all animate-slideIn ${log.finished ? 'opacity-80' : ''}`}>
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mr-3 font-black text-xl">
                    {log.operator.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-black text-blue-900 leading-tight">{log.operator}</h4>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">
                      {log.client} • {log.bottleType} ({log.color})
                    </p>
                    <div className="flex space-x-2 mt-1">
                      <span className="text-[9px] text-blue-500 font-black uppercase flex items-center">
                        <Clock size={10} className="mr-1"/> {log.shift}
                      </span>
                      {log.preformGrammage && (
                        <span className="text-[9px] text-slate-400 font-black uppercase flex items-center">
                          <Scale size={10} className="mr-1"/> {log.preformGrammage}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-3xl font-black text-blue-600 tracking-tighter leading-none">{log.totalProduced.toLocaleString()}</span>
                  <p className="text-[8px] text-slate-400 font-black uppercase">Unidades</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 py-4 border-t border-blue-50 mt-4">
                <div className="text-center">
                  <p className="text-[8px] text-slate-400 font-black uppercase">Perda Gar.</p>
                  <p className="text-sm font-black text-red-500">{log.bottleLoss}</p>
                </div>
                <div className="text-center">
                  <p className="text-[8px] text-slate-400 font-black uppercase">Perda Pref.</p>
                  <p className="text-sm font-black text-red-500">{log.preformLoss}</p>
                </div>
                <div className="text-center">
                  <p className="text-[8px] text-slate-400 font-black uppercase">NF Preforma</p>
                  <p className="text-[10px] font-black text-slate-700 truncate">{log.preformNF || '-'}</p>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-blue-50 flex justify-between items-center">
                <span className="text-[9px] text-blue-400 font-black uppercase">Total Turno Hoje:</span>
                <span className="text-sm font-black text-blue-900">{(dailyTotals[`${log.date}-${log.operator}-${log.shift}`] || 0).toLocaleString()} un</span>
              </div>

              <div className="flex space-x-2 mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                {!log.finished && (
                  <>
                    <button 
                      onClick={() => finalizeLog(log.id)}
                      className="flex-1 py-3 bg-green-500 text-white rounded-xl font-black text-[10px] uppercase flex items-center justify-center active:scale-95 transition-all"
                    >
                      <CheckCircle size={14} className="mr-1"/> Finalizar
                    </button>
                    <button 
                      onClick={() => editLog(log)}
                      className="p-3 bg-blue-50 text-blue-600 rounded-xl"
                    >
                      <FileText size={18} />
                    </button>
                  </>
                )}
                <button 
                  onClick={() => deleteLog(log.id)} 
                  className="p-3 bg-red-50 text-red-500 rounded-xl hover:bg-red-100 transition-colors"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Production;
