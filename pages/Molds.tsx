
import React, { useState, useMemo } from 'react';
import { User, UserRole, Mold } from '../types';
import { 
  Dna, Search, Plus, X, Save, Camera, Trash2, 
  FileText, PlayCircle, Eye, Upload, 
  ChevronRight, Users, FlaskConical, 
  Info, ShieldAlert, Scale, Video, FileWarning
} from 'lucide-react';
import { CLIENT_LIST } from '../constants';

const MoldsPage: React.FC<{ user: User }> = ({ user }) => {
  const [activeTab, setActiveTab] = useState<'catalog' | 'setup'>('catalog');
  const [molds, setMolds] = useState<Mold[]>([
    {
      id: '1',
      name: 'Molde 2L CSD',
      ml: 2000,
      clients: ['BELLPAR', 'PIC NIC'],
      photo: 'https://images.unsplash.com/photo-1621466561450-234def10df9e?auto=format&fit=crop&q=80&w=200'
    }
  ]);
  const [showForm, setShowForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [selectedForSetup, setSelectedForSetup] = useState<string | null>(molds[0]?.id || null);

  const isAdmin = user.role === UserRole.ADMIN;

  const [formData, setFormData] = useState<Partial<Mold>>({
    name: '',
    ml: 0,
    clients: [],
  });

  const filteredMolds = useMemo(() => {
    return molds.filter(m => 
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      m.clients.some(c => c.toLowerCase().includes(searchQuery.toLowerCase()))
    );
  }, [molds, searchQuery]);

  const activeMoldForSetup = useMemo(() => {
    return molds.find(m => m.id === selectedForSetup);
  }, [molds, selectedForSetup]);

  const handleFileUpload = (field: keyof Mold, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setMolds(prev => prev.map(m => 
          m.id === selectedForSetup ? { ...m, [field]: reader.result as string } : m
        ));
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setFormData(prev => ({ ...prev, photo: reader.result as string }));
      reader.readAsDataURL(file);
    }
  };

  const toggleClient = (client: string) => {
    setFormData(prev => {
      const current = prev.clients || [];
      const next = current.includes(client) 
        ? current.filter(c => c !== client) 
        : [...current, client];
      return { ...prev, clients: next };
    });
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      setMolds(prev => prev.map(m => m.id === editingId ? { ...m, ...formData } as Mold : m));
    } else {
      const newMold: Mold = {
        id: Math.random().toString(36).substr(2, 9),
        ...formData,
      } as Mold;
      setMolds([newMold, ...molds]);
      if (!selectedForSetup) setSelectedForSetup(newMold.id);
    }
    setShowForm(false);
    setEditingId(null);
  };

  const deleteMold = (id: string) => {
    if (confirm('Deseja excluir este molde permanentemente?')) {
      const updated = molds.filter(m => m.id !== id);
      setMolds(updated);
      if (selectedForSetup === id) setSelectedForSetup(updated[0]?.id || null);
    }
  };

  return (
    <div className="space-y-6 pb-20 animate-fadeIn">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black text-blue-900 tracking-tighter uppercase leading-none">Gestão de Moldes</h1>
          <p className="text-blue-400 text-[10px] font-black uppercase tracking-[0.3em] mt-2">Inventário Técnico de Ativos</p>
        </div>
        {isAdmin && (
          <button 
            onClick={() => {
              setFormData({ name: '', ml: 0, clients: [] });
              setEditingId(null);
              setShowForm(true);
            }}
            className="bg-blue-600 text-white p-4 rounded-2xl shadow-lg shadow-blue-100 active:scale-95 transition-all flex items-center gap-2"
          >
            <Plus size={20} />
            <span className="text-[10px] font-black uppercase hidden sm:inline">Novo Molde</span>
          </button>
        )}
      </div>

      <div className="flex bg-white p-1.5 rounded-[30px] shadow-sm border border-blue-50 gap-1 overflow-x-auto no-scrollbar">
        <button 
          onClick={() => setActiveTab('catalog')}
          className={`flex-1 min-w-[140px] flex items-center justify-center py-4 rounded-[24px] transition-all ${activeTab === 'catalog' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-blue-600 hover:bg-blue-50'}`}
        >
          <Dna size={18} className="mr-2" />
          <span className="text-[10px] font-black uppercase">Catálogo</span>
        </button>
        <button 
          onClick={() => setActiveTab('setup')}
          className={`flex-1 min-w-[140px] flex items-center justify-center py-4 rounded-[24px] transition-all ${activeTab === 'setup' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-blue-600 hover:bg-blue-50'}`}
        >
          <Video size={18} className="mr-2" />
          <span className="text-[10px] font-black uppercase">Troca de Molde</span>
        </button>
      </div>

      {activeTab === 'catalog' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
              <Search className="text-blue-300 group-focus-within:text-blue-600 transition-colors" size={20} />
            </div>
            <input 
              type="text" 
              placeholder="Pesquisar por nome ou cliente..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white p-5 pl-14 rounded-[30px] border border-blue-50 shadow-sm font-bold text-sm text-blue-900 focus:ring-4 focus:ring-blue-100 outline-none transition-all"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMolds.map(mold => (
              <div 
                key={mold.id} 
                onClick={() => setSelectedForSetup(mold.id)}
                className={`p-6 rounded-[40px] border-2 transition-all cursor-pointer relative overflow-hidden flex flex-col group ${selectedForSetup === mold.id ? 'bg-blue-600 border-blue-600 shadow-xl scale-[1.02]' : 'bg-white border-blue-50 hover:border-blue-200 shadow-sm'}`}
              >
                <div className="flex justify-between items-start mb-6">
                  <div className={`w-14 h-14 rounded-[22px] overflow-hidden flex items-center justify-center border-2 ${selectedForSetup === mold.id ? 'border-white/20' : 'border-blue-50 bg-blue-50'}`}>
                    {mold.photo ? (
                      <img src={mold.photo} className="w-full h-full object-cover" />
                    ) : (
                      <FlaskConical size={24} className={selectedForSetup === mold.id ? 'text-white' : 'text-blue-300'} />
                    )}
                  </div>
                  <div className="flex space-x-1">
                    {isAdmin && (
                      <>
                        <button onClick={(e) => { e.stopPropagation(); setFormData(mold); setEditingId(mold.id); setShowForm(true); }} className={`p-2 rounded-xl transition-all ${selectedForSetup === mold.id ? 'text-white hover:bg-white/10' : 'text-blue-300 hover:bg-blue-50'}`}><Eye size={18} /></button>
                        <button onClick={(e) => { e.stopPropagation(); deleteMold(mold.id); }} className={`p-2 rounded-xl transition-all ${selectedForSetup === mold.id ? 'text-white hover:bg-red-400' : 'text-red-300 hover:bg-red-50'}`}><Trash2 size={18} /></button>
                      </>
                    )}
                  </div>
                </div>
                
                <h3 className={`font-black uppercase tracking-tight text-lg mb-1 leading-none ${selectedForSetup === mold.id ? 'text-white' : 'text-blue-900'}`}>{mold.name}</h3>
                <p className={`text-[10px] font-black uppercase tracking-widest ${selectedForSetup === mold.id ? 'text-blue-100' : 'text-blue-400'}`}>{mold.ml} ML</p>

                <div className="mt-6 pt-5 border-t border-white/10 flex flex-col gap-3">
                  <div className="flex items-center gap-2">
                    <Users size={12} className={selectedForSetup === mold.id ? 'text-blue-200' : 'text-slate-400'} />
                    <span className={`text-[9px] font-black uppercase tracking-widest ${selectedForSetup === mold.id ? 'text-blue-100' : 'text-slate-400'}`}>Clientes Atendidos</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {mold.clients.map(client => (
                      <span key={client} className={`text-[8px] font-black uppercase px-2.5 py-1 rounded-lg ${selectedForSetup === mold.id ? 'bg-white/20 text-white' : 'bg-blue-50 text-blue-600'}`}>
                        {client}
                      </span>
                    ))}
                    {mold.clients.length === 0 && (
                      <span className="text-[8px] font-bold text-slate-300 uppercase italic">Nenhum cliente associado</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'setup' && (
        <div className="space-y-8 animate-fadeIn">
          {activeMoldForSetup ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Espaço para PDF */}
              <section className="bg-white rounded-[45px] p-10 border border-blue-50 shadow-sm space-y-8 flex flex-col">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-red-50 text-red-500 rounded-[24px] flex items-center justify-center shadow-inner">
                      <FileText size={28} />
                    </div>
                    <div>
                      <h2 className="text-xl font-black text-blue-900 uppercase tracking-tighter">Guia de Troca (PDF)</h2>
                      <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-0.5">Procedimento Operacional Padrão</p>
                    </div>
                  </div>
                  {isAdmin && (
                    <label className="p-3 bg-blue-50 text-blue-600 rounded-2xl cursor-pointer hover:bg-blue-600 hover:text-white transition-all shadow-sm">
                      <Upload size={20} />
                      <input type="file" accept="application/pdf" className="hidden" onChange={(e) => handleFileUpload('setupGuidePdf', e)} />
                    </label>
                  )}
                </div>

                <div className="flex-1 min-h-[300px] bg-slate-50 rounded-[40px] border-4 border-dashed border-blue-50 flex items-center justify-center relative overflow-hidden group">
                  {activeMoldForSetup.setupGuidePdf ? (
                    <div className="text-center">
                       <div className="w-20 h-20 bg-red-500 text-white rounded-[28px] flex items-center justify-center mx-auto mb-4 shadow-xl">
                          <FileText size={40} />
                       </div>
                       <p className="text-[10px] font-black text-blue-900 uppercase mb-4 tracking-widest">Procedimento Carregado</p>
                       <button className="px-8 py-3.5 bg-blue-600 text-white rounded-[20px] text-[10px] font-black uppercase shadow-lg shadow-blue-100 hover:scale-105 active:scale-95 transition-all">
                          Visualizar PDF
                       </button>
                    </div>
                  ) : (
                    <div className="text-center opacity-30 group-hover:opacity-50 transition-opacity">
                       <FileWarning size={64} className="mx-auto text-blue-200 mb-4" />
                       <p className="text-sm font-black text-blue-900 uppercase tracking-widest">Manual não disponível</p>
                       <p className="text-[9px] font-bold text-slate-400 uppercase mt-1">Anexe o arquivo de instrução técnica</p>
                    </div>
                  )}
                </div>
              </section>

              {/* Espaço para Vídeo */}
              <section className="bg-white rounded-[45px] p-10 border border-blue-50 shadow-sm space-y-8 flex flex-col">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-[24px] flex items-center justify-center shadow-inner">
                      <Video size={28} />
                    </div>
                    <div>
                      <h2 className="text-xl font-black text-blue-900 uppercase tracking-tighter">Tutorial em Vídeo</h2>
                      <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-0.5">Demonstração Prática de Troca</p>
                    </div>
                  </div>
                  {isAdmin && (
                    <label className="p-3 bg-blue-50 text-blue-600 rounded-2xl cursor-pointer hover:bg-blue-600 hover:text-white transition-all shadow-sm">
                      <Upload size={20} />
                      <input type="file" accept="video/*" className="hidden" onChange={(e) => handleFileUpload('setupGuideVideo', e)} />
                    </label>
                  )}
                </div>

                <div className="flex-1 min-h-[300px] bg-slate-900 rounded-[40px] border-4 border-white shadow-xl flex items-center justify-center relative overflow-hidden group">
                  {activeMoldForSetup.setupGuideVideo ? (
                    <video 
                      src={activeMoldForSetup.setupGuideVideo} 
                      className="w-full h-full object-cover" 
                      controls
                    />
                  ) : (
                    <div className="text-center opacity-30 group-hover:opacity-50 transition-opacity">
                       <PlayCircle size={64} className="mx-auto text-blue-400 mb-4" />
                       <p className="text-sm font-black text-white uppercase tracking-widest">Vídeo Indisponível</p>
                       <p className="text-[9px] font-bold text-blue-300 uppercase mt-1">Grave ou faça upload do tutorial</p>
                    </div>
                  )}
                </div>
              </section>

              <div className="lg:col-span-2 bg-amber-50 p-8 rounded-[40px] border border-amber-100 flex items-start gap-5">
                 <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-amber-500 shadow-sm shrink-0">
                    <ShieldAlert size={24} />
                 </div>
                 <div>
                    <h4 className="text-[11px] font-black text-blue-900 uppercase tracking-widest mb-1">Aviso de Segurança</h4>
                    <p className="text-[11px] text-slate-600 font-medium leading-relaxed">
                       A troca de moldes é um procedimento crítico que exige o desligamento total do sistema pneumático e o uso obrigatório de luvas térmicas e calçados de segurança. Siga o guia em PDF e o tutorial em vídeo à risca para evitar danos ao equipamento ou acidentes.
                    </p>
                 </div>
              </div>
            </div>
          ) : (
            <div className="py-32 text-center bg-white rounded-[50px] border-4 border-dashed border-blue-50 flex flex-col items-center">
              <div className="w-24 h-24 bg-blue-50 text-blue-200 rounded-full flex items-center justify-center mb-6 animate-bounce">
                 <Dna size={40} />
              </div>
              <h3 className="text-slate-400 font-black text-xl uppercase tracking-widest">Selecione um Molde no Catálogo</h3>
              <p className="text-[10px] font-black text-blue-300 uppercase mt-2 tracking-[0.2em]">Instruções vinculadas ao ativo selecionado</p>
            </div>
          )}
        </div>
      )}

      {/* FORMULÁRIO DE CADASTRO/EDIÇÃO */}
      {showForm && (
        <div className="fixed inset-0 z-[100] bg-blue-900/60 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white w-full max-w-2xl rounded-[45px] p-10 shadow-2xl animate-scaleIn overflow-y-auto max-h-[90vh] custom-scrollbar">
            <div className="flex justify-between items-center mb-8 border-b border-blue-50 pb-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-blue-500 text-white rounded-[24px] flex items-center justify-center shadow-lg">
                  <Dna size={28} />
                </div>
                <div>
                  <h2 className="text-2xl font-black text-blue-900 uppercase tracking-tighter">{editingId ? 'Editar' : 'Novo'} Molde</h2>
                  <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest mt-0.5">Cadastro Técnico</p>
                </div>
              </div>
              <button onClick={() => setShowForm(false)} className="p-3 bg-slate-50 text-slate-400 hover:text-red-500 rounded-2xl transition-all">
                <X size={24}/>
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">Nome do Molde</label>
                    <input 
                      type="text" 
                      value={formData.name} 
                      onChange={e => setFormData({...formData, name: e.target.value})} 
                      className="w-full bg-blue-50 p-5 rounded-2xl border-none font-bold text-blue-900 shadow-inner outline-none focus:ring-2 focus:ring-blue-100 transition-all" 
                      placeholder="Ex: Molde 5L Tradicional"
                      required 
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">Volume Nominal (ML)</label>
                    <input 
                      type="number" 
                      value={formData.ml || ''} 
                      onChange={e => setFormData({...formData, ml: Number(e.target.value)})} 
                      className="w-full bg-blue-50 p-5 rounded-2xl border-none font-bold text-blue-900 shadow-inner outline-none focus:ring-2 focus:ring-blue-100 transition-all" 
                      placeholder="5000"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Foto do Molde</label>
                  <label className="w-full aspect-square bg-blue-50 rounded-[35px] border-4 border-dashed border-blue-100 flex flex-col items-center justify-center text-blue-300 cursor-pointer overflow-hidden transition-all hover:border-blue-400 hover:bg-blue-50 shadow-inner group">
                    {formData.photo ? (
                      <img src={formData.photo} alt="Molde" className="w-full h-full object-cover" />
                    ) : (
                      <>
                        <Camera size={48} className="mb-4 group-hover:scale-110 transition-transform" />
                        <span className="text-[10px] font-black uppercase tracking-widest">Anexar Registro</span>
                      </>
                    )}
                    <input type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
                  </label>
                </div>
              </div>

              <div className="space-y-4">
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">Clientes que utilizam este molde</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-6 bg-blue-50/30 rounded-[35px] border border-blue-50 shadow-inner max-h-48 overflow-y-auto custom-scrollbar">
                  {CLIENT_LIST.map(client => (
                    <button
                      key={client}
                      type="button"
                      onClick={() => toggleClient(client)}
                      className={`py-3.5 px-4 rounded-xl text-[9px] font-black uppercase transition-all flex items-center justify-center border-2 ${formData.clients?.includes(client) ? 'bg-blue-600 text-white border-blue-600 shadow-md' : 'bg-white text-slate-400 border-slate-100 hover:border-blue-200'}`}
                    >
                      {client}
                    </button>
                  ))}
                </div>
              </div>

              <button type="submit" className="w-full py-6 bg-blue-600 text-white rounded-[25px] font-black uppercase text-xs shadow-xl shadow-blue-100 flex items-center justify-center active:scale-95 transition-all">
                <Save size={18} className="mr-3" /> {editingId ? 'Atualizar' : 'Salvar'} Cadastro Técnico
              </button>
            </form>
          </div>
        </div>
      )}

      <footer className="text-center pt-12 border-t border-blue-50">
        <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.4em] flex items-center justify-center gap-2">
           <Scale size={14} /> Nexpet Assets Management • Molde Precision • {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
};

export default MoldsPage;
