
import React, { useState, useMemo } from 'react';
import { User, UserRole, MaintenanceTask, MachineStatus, Machine } from '../types';
import { MACHINES } from '../constants';
import { 
  Hammer, Plus, Clock, CheckCircle2, AlertTriangle, 
  Settings, Calendar, Search, Trash2, X, Save, 
  Info, ShieldCheck, Box, TrendingUp, Cpu, 
  Briefcase, Activity, Wrench
} from 'lucide-react';

const Maintenance: React.FC<{ user: User }> = ({ user }) => {
  const [machines, setMachines] = useState<Machine[]>(MACHINES);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'schedule' | 'history'>('dashboard');
  const [showForm, setShowForm] = useState(false);
  const [tasks, setTasks] = useState<MaintenanceTask[]>([
    {
      id: '1',
      machineId: '3',
      title: 'Lubrificação de Guias',
      description: 'Realizar lubrificação completa das guias lineares e rolamentos do forno.',
      date: '2024-12-30',
      type: 'Preventiva',
      status: 'Pendente',
      technician: 'Henrique',
      checklist: [{ task: 'Limpar excesso', done: false }, { task: 'Aplicar graxa HT', done: false }],
      partsUsed: []
    }
  ]);

  const isAdmin = user.role === UserRole.ADMIN;

  const [formData, setFormData] = useState<Partial<MaintenanceTask>>({
    machineId: machines[0].id,
    title: '',
    description: '',
    date: new Date().toISOString().split('T')[0],
    type: 'Preventiva',
    status: 'Pendente',
    checklist: [],
    partsUsed: []
  });

  const stats = useMemo(() => {
    const maintenance = machines.filter(m => m.status === MachineStatus.MAINTENANCE).length;
    const active = machines.filter(m => m.status === MachineStatus.ACTIVE).length;
    const pending = tasks.filter(t => t.status === 'Pendente').length;
    return { maintenance, active, pending };
  }, [machines, tasks]);

  const updateMachineStatus = (machineId: string, status: MachineStatus) => {
    if (!isAdmin) return;
    setMachines(prev => prev.map(m => m.id === machineId ? { ...m, status } : m));
  };

  const handleSaveTask = (e: React.FormEvent) => {
    e.preventDefault();
    const newTask: MaintenanceTask = {
      id: Math.random().toString(36).substr(2, 9),
      technician: user.name,
      ...(formData as MaintenanceTask)
    };
    setTasks([newTask, ...tasks]);
    setShowForm(false);
    setFormData({ machineId: machines[0].id, title: '', description: '', date: new Date().toISOString().split('T')[0], type: 'Preventiva', status: 'Pendente', checklist: [], partsUsed: [] });
  };

  const toggleTaskStatus = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status: t.status === 'Pendente' ? 'Concluída' : 'Pendente' } : t));
  };

  return (
    <div className="space-y-6 pb-20 animate-fadeIn">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-blue-900 tracking-tighter uppercase leading-none">Manutenção Preventiva</h1>
          <p className="text-blue-400 text-[10px] font-black uppercase tracking-[0.3em] mt-2">Nexpet Reliability Engineering</p>
        </div>
        {isAdmin && (
          <button 
            onClick={() => setShowForm(true)}
            className="bg-blue-600 text-white p-4 rounded-2xl shadow-lg shadow-blue-100 active:scale-95 transition-all flex items-center gap-2"
          >
            <Plus size={20} />
            <span className="text-[10px] font-black uppercase">Agendar Serviço</span>
          </button>
        )}
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-[35px] border border-blue-50 flex items-center gap-4">
           <div className="w-14 h-14 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center">
              <CheckCircle2 size={28} />
           </div>
           <div>
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Ativas</p>
              <h3 className="text-2xl font-black text-blue-900">{stats.active} / {machines.length}</h3>
           </div>
        </div>
        <div className="bg-white p-6 rounded-[35px] border border-blue-50 flex items-center gap-4">
           <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center">
              <Settings size={28} />
           </div>
           <div>
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Em Manutenção</p>
              <h3 className="text-2xl font-black text-blue-900">{stats.maintenance}</h3>
           </div>
        </div>
        <div className="bg-white p-6 rounded-[35px] border border-blue-50 flex items-center gap-4">
           <div className="w-14 h-14 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center">
              <AlertTriangle size={28} />
           </div>
           <div>
              <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Tarefas Pendentes</p>
              <h3 className="text-2xl font-black text-blue-900">{stats.pending}</h3>
           </div>
        </div>
      </div>

      <div className="flex bg-white p-1.5 rounded-[30px] shadow-sm border border-blue-50 gap-1 overflow-x-auto no-scrollbar">
        <button onClick={() => setActiveTab('dashboard')} className={`flex-1 py-4 rounded-[24px] text-[10px] font-black uppercase transition-all ${activeTab === 'dashboard' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:bg-blue-50'}`}>Monitoramento</button>
        <button onClick={() => setActiveTab('schedule')} className={`flex-1 py-4 rounded-[24px] text-[10px] font-black uppercase transition-all ${activeTab === 'schedule' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:bg-blue-50'}`}>Calendário</button>
        <button onClick={() => setActiveTab('history')} className={`flex-1 py-4 rounded-[24px] text-[10px] font-black uppercase transition-all ${activeTab === 'history' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:bg-blue-50'}`}>Histórico</button>
      </div>

      {activeTab === 'dashboard' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fadeIn">
          {machines.map(m => (
            <div key={m.id} className="bg-white p-6 rounded-[40px] border border-blue-50 shadow-sm space-y-4 group hover:shadow-md transition-all">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center shadow-inner" style={{ backgroundColor: m.color + '20', color: m.color }}>
                    <Cpu size={24} />
                  </div>
                  <div>
                    <h3 className="font-black text-blue-900 uppercase tracking-tight">{m.name}</h3>
                    <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">{m.type}</p>
                  </div>
                </div>
                <div className={`px-3 py-1.5 rounded-full text-[8px] font-black uppercase tracking-widest ${
                  m.status === MachineStatus.ACTIVE ? 'bg-green-50 text-green-600 border border-green-100' :
                  m.status === MachineStatus.MAINTENANCE ? 'bg-amber-50 text-amber-600 border border-amber-100' :
                  'bg-red-50 text-red-600 border border-red-100'
                }`}>
                  {m.status}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-1 pt-2">
                {(Object.values(MachineStatus)).map(s => (
                  <button 
                    key={s} 
                    onClick={() => updateMachineStatus(m.id, s)}
                    className={`py-2 text-[7px] font-black uppercase rounded-lg border transition-all ${m.status === s ? 'bg-blue-600 text-white border-blue-600 shadow-sm' : 'bg-slate-50 text-slate-400 border-slate-100 hover:bg-blue-50'}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
              
              <div className="pt-4 border-t border-blue-50 flex items-center justify-between">
                <div className="flex -space-x-2">
                   {/* Colaboradores Mock */}
                   <div className="w-6 h-6 rounded-full bg-blue-100 border-2 border-white flex items-center justify-center text-[7px] font-black">HT</div>
                   <div className="w-6 h-6 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-[7px] font-black">VK</div>
                </div>
                <button className="text-[9px] font-black text-blue-500 uppercase tracking-widest">Abrir Checklist</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'schedule' && (
        <div className="space-y-4 animate-fadeIn">
          {tasks.filter(t => t.status === 'Pendente').map(task => (
            <div key={task.id} className="bg-white p-6 rounded-[35px] border border-blue-50 shadow-sm flex items-center justify-between group">
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-2xl flex items-center justify-center shadow-inner group-hover:bg-amber-100 transition-colors">
                  <Calendar size={28} />
                </div>
                <div>
                  <h4 className="font-black text-blue-900 uppercase tracking-tight">{task.title}</h4>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-[9px] font-black text-blue-500 uppercase tracking-widest">{machines.find(m => m.id === task.machineId)?.name}</span>
                    <span className="w-1 h-1 rounded-full bg-slate-200"></span>
                    <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{task.date}</span>
                    <span className="bg-blue-50 text-blue-600 text-[8px] px-2 py-0.5 rounded font-black uppercase">{task.type}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                 <button onClick={() => toggleTaskStatus(task.id)} className="px-6 py-3 bg-green-500 text-white rounded-xl text-[10px] font-black uppercase shadow-lg shadow-green-100 active:scale-95 transition-all">
                    Concluir
                 </button>
                 <button className="p-3 text-slate-300 hover:text-red-500 rounded-xl transition-colors"><Trash2 size={18}/></button>
              </div>
            </div>
          ))}
          {tasks.filter(t => t.status === 'Pendente').length === 0 && (
            <div className="py-20 text-center bg-white rounded-[40px] border-4 border-dashed border-blue-50 flex flex-col items-center">
               <CheckCircle2 size={48} className="text-blue-100 mb-4" />
               <p className="text-slate-400 font-black text-xs uppercase tracking-widest">Nenhuma preventiva agendada</p>
            </div>
          )}
        </div>
      )}

      {activeTab === 'history' && (
        <div className="space-y-4 animate-fadeIn">
          {tasks.filter(t => t.status === 'Concluída').map(task => (
            <div key={task.id} className="bg-white p-6 rounded-[35px] border border-blue-50 shadow-sm opacity-80">
               <div className="flex justify-between items-start">
                  <div className="flex items-center gap-4">
                     <div className="w-10 h-10 bg-green-50 text-green-600 rounded-xl flex items-center justify-center">
                        <CheckCircle2 size={20} />
                     </div>
                     <div>
                        <h4 className="font-black text-blue-900 uppercase text-sm">{task.title}</h4>
                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Realizado por {task.technician} em {task.date}</p>
                     </div>
                  </div>
                  <span className="text-[10px] font-black text-blue-900 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-widest">
                    {machines.find(m => m.id === task.machineId)?.name}
                  </span>
               </div>
            </div>
          ))}
        </div>
      )}

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-[100] bg-blue-900/60 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white w-full max-w-xl rounded-[45px] p-8 shadow-2xl animate-scaleIn">
            <div className="flex justify-between items-center mb-6 border-b border-blue-50 pb-4">
              <h2 className="text-xl font-black text-blue-900 uppercase">Novo Agendamento</h2>
              <button onClick={() => setShowForm(false)} className="p-2 text-slate-300 hover:text-red-500"><X size={24}/></button>
            </div>
            <form onSubmit={handleSaveTask} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-[9px] font-black text-slate-400 mb-1 uppercase">Equipamento</label>
                  <select 
                    value={formData.machineId}
                    onChange={e => setFormData({...formData, machineId: e.target.value})}
                    className="w-full bg-blue-50 p-4 rounded-2xl border-none font-bold text-blue-900 outline-none"
                  >
                    {machines.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-[9px] font-black text-slate-400 mb-1 uppercase">Título da Tarefa</label>
                  <input type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full bg-blue-50 p-4 rounded-2xl border-none font-bold text-blue-900 outline-none" placeholder="Ex: Troca de filtros de óleo" required />
                </div>
                <div>
                   <label className="block text-[9px] font-black text-slate-400 mb-1 uppercase">Data Programada</label>
                   <input type="date" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} className="w-full bg-blue-50 p-4 rounded-2xl border-none font-bold text-blue-900 outline-none" required />
                </div>
                <div>
                   <label className="block text-[9px] font-black text-slate-400 mb-1 uppercase">Tipo</label>
                   <select value={formData.type} onChange={e => setFormData({...formData, type: e.target.value as any})} className="w-full bg-blue-50 p-4 rounded-2xl border-none font-bold text-blue-900 outline-none">
                      <option value="Preventiva">Preventiva</option>
                      <option value="Corretiva">Corretiva</option>
                   </select>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-[9px] font-black text-slate-400 mb-1 uppercase">Descrição detalhada</label>
                  <textarea value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full bg-blue-50 p-4 rounded-2xl border-none font-medium text-sm text-blue-900 h-24 outline-none resize-none" placeholder="O que deve ser feito?"></textarea>
                </div>
              </div>
              <button type="submit" className="w-full py-5 bg-blue-600 text-white rounded-[25px] font-black uppercase text-xs shadow-xl shadow-blue-100 flex items-center justify-center active:scale-95 transition-all">
                <Save size={18} className="mr-2" /> Salvar Agendamento
              </button>
            </form>
          </div>
        </div>
      )}

      <footer className="text-center pt-12 border-t border-blue-50">
        <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.4em] flex items-center justify-center gap-2">
           <Hammer size={14} /> Nexpet Reliability Management • Precision Maintenance • {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
};

export default Maintenance;
