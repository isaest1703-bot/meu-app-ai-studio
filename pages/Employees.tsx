
import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { Users, Plus, Trash2, Edit2, X, FileText, Save, Briefcase, ShieldCheck, Key, Calendar, Camera, User as UserIcon, Upload } from 'lucide-react';
import { INITIAL_USERS } from '../constants';

const EmployeesList: React.FC = () => {
  const [employees, setEmployees] = useState(INITIAL_USERS);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const [formData, setFormData] = useState<Partial<User>>({
    name: '',
    role: UserRole.OPERATOR,
    position: '',
    code: '',
    startDate: '',
    birthday: '',
    photo: '',
    curriculum: undefined
  });

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setFormData(prev => ({ ...prev, photo: reader.result as string }));
      reader.readAsDataURL(file);
    }
  };

  const handleCurriculumUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData(prev => ({ ...prev, curriculum: file.name }));
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const newUser = { ...(formData as User) };
    
    if (editingId) {
      // Usa ID para encontrar o registro exato e atualizar APENAS ele
      setEmployees(employees.map(emp => emp.id === editingId ? newUser : emp));
    } else {
      // Gera ID único para o novo funcionário
      newUser.id = Math.random().toString(36).substr(2, 9);
      // O código de acesso pode ser o mesmo (ex: todos ADMs usam 1703), mas o ID é único
      setEmployees([...employees, newUser]);
    }
    setShowForm(false);
    setEditingId(null);
  };

  const deleteEmployee = (id: string) => {
    if (confirm('Deseja excluir este colaborador do sistema? Todas as permissões serão revogadas.')) {
      setEmployees(employees.filter(e => e.id !== id));
    }
  };

  const editEmployee = (emp: User) => {
    setFormData(emp);
    setEditingId(emp.id);
    setShowForm(true);
  };

  return (
    <div className="space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-blue-900">Funcionários</h1>
          <p className="text-blue-400 text-[10px] font-black uppercase tracking-widest">Gestão de Pessoal • RH Industrial</p>
        </div>
        <button 
          onClick={() => {
            setFormData({ name: '', role: UserRole.OPERATOR, position: '', code: '', startDate: '', birthday: '', photo: '' });
            setEditingId(null);
            setShowForm(true);
          }}
          className="bg-blue-600 text-white p-4 rounded-2xl shadow-lg active:scale-95 transition-all"
        >
          <Plus size={24} />
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 bg-blue-900/60 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white w-full max-w-lg rounded-[40px] p-8 shadow-2xl overflow-y-auto max-h-[90vh] animate-scaleIn custom-scrollbar">
            <div className="flex justify-between items-center mb-6 border-b border-blue-50 pb-4">
              <div className="flex items-center">
                <Users size={20} className="text-blue-600 mr-3" />
                <h2 className="text-xl font-black text-blue-900 uppercase">{editingId ? 'Editar' : 'Novo'} Colaborador</h2>
              </div>
              <button onClick={() => setShowForm(false)} className="p-2 text-slate-300 hover:text-red-500 transition-colors">
                <X size={24}/>
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-6">
              {/* Foto e Nome */}
              <div className="flex flex-col items-center space-y-4">
                <label className="relative group cursor-pointer">
                  <div className="w-24 h-24 bg-blue-50 rounded-3xl border-2 border-dashed border-blue-200 flex items-center justify-center text-blue-300 overflow-hidden group-hover:border-blue-400 transition-all">
                    {formData.photo ? (
                      <img src={formData.photo} alt="Foto" className="w-full h-full object-cover" />
                    ) : (
                      <UserIcon size={32} />
                    )}
                  </div>
                  <div className="absolute -bottom-2 -right-2 p-2 bg-blue-600 text-white rounded-xl shadow-lg group-hover:scale-110 transition-transform">
                    <Camera size={14} />
                  </div>
                  <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                </label>
                <div className="w-full">
                  <label className="block text-[9px] font-black text-slate-400 mb-1 uppercase tracking-widest">Nome Completo</label>
                  <input 
                    type="text" 
                    value={formData.name} 
                    onChange={e => setFormData({...formData, name: e.target.value})} 
                    className="w-full bg-blue-50 p-4 rounded-2xl border-none font-bold text-blue-900 focus:ring-2 focus:ring-blue-100 outline-none" 
                    placeholder="Nome do funcionário"
                    required 
                  />
                </div>
              </div>

              {/* Área e Cargo */}
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-[9px] font-black text-slate-400 mb-1 uppercase tracking-widest flex items-center">
                    <ShieldCheck size={10} className="mr-1"/> Nível de Acesso (Área)
                  </label>
                  <select 
                    value={formData.role} 
                    onChange={e => setFormData({...formData, role: e.target.value as UserRole})} 
                    className="w-full bg-blue-50 p-4 rounded-2xl border-none font-bold text-blue-900 focus:ring-2 focus:ring-blue-100 outline-none"
                  >
                    <option value={UserRole.ADMIN}>Administrador (Acesso Total)</option>
                    <option value={UserRole.OPERATOR}>Operador (Produção/Qualidade)</option>
                    <option value={UserRole.ASSISTANT}>Auxiliar (Visualização)</option>
                  </select>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-[9px] font-black text-slate-400 mb-1 uppercase tracking-widest flex items-center">
                    <Briefcase size={10} className="mr-1"/> Cargo Exercido
                  </label>
                  <input 
                    type="text" 
                    value={formData.position} 
                    onChange={e => setFormData({...formData, position: e.target.value})} 
                    className="w-full bg-blue-50 p-4 rounded-2xl border-none font-bold text-blue-900 focus:ring-2 focus:ring-blue-100 outline-none" 
                    placeholder="Ex: Operador de Máquina"
                  />
                </div>
              </div>

              {/* Código de Segurança */}
              <div>
                <label className="block text-[9px] font-black text-slate-400 mb-1 uppercase tracking-widest flex items-center">
                  <Key size={10} className="mr-1"/> Código de Acesso Único
                </label>
                <input 
                  type="text" 
                  value={formData.code} 
                  onChange={e => setFormData({...formData, code: e.target.value})} 
                  className="w-full bg-blue-50 p-4 rounded-2xl border-none font-black text-blue-900 tracking-widest focus:ring-2 focus:ring-blue-100 outline-none" 
                  placeholder="EX: 123456"
                  required 
                />
              </div>

              {/* Datas Importantes */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[9px] font-black text-slate-400 mb-1 uppercase tracking-widest flex items-center">
                    <Calendar size={10} className="mr-1"/> Data de Início
                  </label>
                  <input 
                    type="date" 
                    value={formData.startDate} 
                    onChange={e => setFormData({...formData, startDate: e.target.value})} 
                    className="w-full bg-blue-50 p-3 rounded-xl border-none font-bold text-blue-900 text-xs" 
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-black text-slate-400 mb-1 uppercase tracking-widest flex items-center">
                    <Calendar size={10} className="mr-1"/> Aniversário
                  </label>
                  <input 
                    type="date" 
                    value={formData.birthday} 
                    onChange={e => setFormData({...formData, birthday: e.target.value})} 
                    className="w-full bg-blue-50 p-3 rounded-xl border-none font-bold text-blue-900 text-xs" 
                  />
                </div>
              </div>

              {/* Currículo */}
              <div>
                <label className="block text-[9px] font-black text-slate-400 mb-2 uppercase tracking-widest flex items-center">
                  <FileText size={10} className="mr-1"/> Currículo / Documentação (PDF/Doc)
                </label>
                <label className="w-full p-4 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 flex items-center justify-center text-slate-400 hover:bg-blue-50 hover:border-blue-200 transition-all cursor-pointer">
                  <Upload size={18} className="mr-2" />
                  <span className="text-[10px] font-black uppercase tracking-widest">
                    {formData.curriculum ? formData.curriculum : 'Clique para anexar arquivo'}
                  </span>
                  <input type="file" onChange={handleCurriculumUpload} className="hidden" />
                </label>
              </div>

              <button type="submit" className="w-full py-5 bg-blue-600 text-white rounded-2xl font-black uppercase text-xs shadow-xl shadow-blue-100 flex items-center justify-center active:scale-95 transition-all">
                <Save size={18} className="mr-2" /> {editingId ? 'Atualizar' : 'Cadastrar'} Colaborador
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {employees.map(emp => (
          <div key={emp.id} className="bg-white p-6 rounded-[32px] shadow-sm border border-blue-50 hover:shadow-md transition-shadow group">
            <div className="flex items-start justify-between">
              <div className="flex items-center">
                <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-400 flex items-center justify-center mr-4 border border-blue-100 overflow-hidden shadow-inner">
                  {emp.photo ? (
                    <img src={emp.photo} alt={emp.name} className="w-full h-full object-cover" />
                  ) : (
                    <UserIcon size={32} />
                  )}
                </div>
                <div>
                  <h4 className="font-black text-blue-900 text-lg leading-tight">{emp.name}</h4>
                  <p className="text-[10px] text-blue-600 font-black uppercase tracking-widest mt-1">
                    {emp.position || 'Colaborador'}
                  </p>
                  <div className="flex items-center mt-1 space-x-3">
                    <span className={`text-[8px] px-2 py-0.5 rounded-full font-black uppercase tracking-tighter ${
                      emp.role === UserRole.ADMIN ? 'bg-red-50 text-red-500' : 
                      emp.role === UserRole.OPERATOR ? 'bg-blue-50 text-blue-500' : 
                      'bg-slate-50 text-slate-500'
                    }`}>
                      {emp.role}
                    </span>
                    <span className="text-[8px] font-bold text-slate-300 uppercase tracking-widest">Cód: {emp.code}</span>
                  </div>
                </div>
              </div>
              <div className="flex flex-col space-y-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                  onClick={() => editEmployee(emp)}
                  className="p-2 text-blue-400 hover:bg-blue-50 rounded-xl transition-all"
                >
                  <Edit2 size={16}/>
                </button>
                <button 
                  onClick={() => deleteEmployee(emp.id)}
                  className="p-2 text-red-300 hover:bg-red-50 rounded-xl transition-all"
                >
                  <Trash2 size={16}/>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 mt-6 pt-4 border-t border-blue-50">
              <div className="flex items-center space-x-2">
                <Calendar size={12} className="text-slate-300" />
                <div className="flex flex-col">
                  <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Admissão</span>
                  <span className="text-[10px] font-bold text-slate-700">{emp.startDate || '--'}</span>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar size={12} className="text-slate-300" />
                <div className="flex flex-col">
                  <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Nascimento</span>
                  <span className="text-[10px] font-bold text-slate-700">{emp.birthday || '--'}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-12">
        <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.4em] flex items-center justify-center">
           Nexpet Personnel Registry • Smart HR Management
        </p>
      </div>
    </div>
  );
};

export default EmployeesList;
