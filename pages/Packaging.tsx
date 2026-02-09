
import React, { useState, useMemo } from 'react';
import { User, UserRole, BottleType } from '../types';
import { 
  PackageCheck, Search, Plus, X, Save, Camera, Trash2, 
  Info, LayoutGrid, Layers, MoveRight, Video,
  Tag, ClipboardList, PenTool, Type, Calendar, Clock, Image as ImageIcon,
  CheckCircle2, ArrowDownCircle, Sparkles, ShieldAlert, Scale, Edit3, Upload,
  Maximize2, Eye, FileText, ChevronRight, PlayCircle, Truck, BoxSelect
} from 'lucide-react';

const PackagingPage: React.FC<{ user: User }> = ({ user }) => {
  const [activeSubTab, setActiveSubTab] = useState<'catalog' | 'instructions' | 'labeling'>('catalog');
  const [bottles, setBottles] = useState<BottleType[]>([
    {
      id: '1',
      name: '2L Cristal Tradicional',
      ml: 2000,
      perRow1: 14,
      perRow2: 15,
      rowsPerBundle: 4,
      totalPerBundle: 58,
      bundlesPerPallet: 8,
      packagingLocation: 'Chapa',
      bundleNumber: 'N° 40',
    }
  ]);
  const [showForm, setShowForm] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState<BottleType | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [selectedForGuide, setSelectedForGuide] = useState<string | null>(bottles[0]?.id || null);

  const isAdmin = user.role === UserRole.ADMIN;

  const [formData, setFormData] = useState<Partial<BottleType>>({
    name: '',
    ml: 0,
    perRow1: 0,
    perRow2: 0,
    rowsPerBundle: 0,
    bundlesPerPallet: 0,
    packagingLocation: 'Mesa',
    bundleNumber: '',
  });

  const filteredBottles = useMemo(() => {
    return bottles.filter(b => b.name.toLowerCase().includes(searchQuery.toLowerCase()) || String(b.ml).includes(searchQuery));
  }, [bottles, searchQuery]);

  const activeBottleForGuide = useMemo(() => {
    return bottles.find(b => b.id === selectedForGuide);
  }, [bottles, selectedForGuide]);

  const handleVisualUpload = (field: keyof BottleType, e: React.ChangeEvent<HTMLInputElement>) => {
    if (!selectedForGuide) return;
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setBottles(prev => prev.map(b => 
          b.id === selectedForGuide ? { ...b, [field]: reader.result as string } : b
        ));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const total = ((Number(formData.perRow1) || 0) + (Number(formData.perRow2) || 0)) * (Number(formData.rowsPerBundle) || 1);
    
    const newBottleData = {
      ...formData,
      totalPerBundle: total,
    };

    if (editingId) {
      setBottles(prev => prev.map(b => b.id === editingId ? { ...b, ...newBottleData } : b));
    } else {
      const newBottle: BottleType = {
        id: Math.random().toString(36).substr(2, 9),
        ...newBottleData,
      } as BottleType;
      setBottles([...bottles, newBottle]);
      if (!selectedForGuide) setSelectedForGuide(newBottle.id);
    }
    setShowForm(false);
    setEditingId(null);
  };

  const deleteBottle = (id: string) => {
    if (confirm('Deseja excluir estas instruções de embalagem?')) {
      const newBottles = bottles.filter(b => b.id !== id);
      setBottles(newBottles);
      if (selectedForGuide === id) setSelectedForGuide(newBottles[0]?.id || null);
    }
  };

  return (
    <div className="space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-blue-900 tracking-tight uppercase">Setor de Embalagem</h1>
          <p className="text-blue-400 text-[10px] font-black uppercase tracking-widest">Processos Operacionais</p>
        </div>
        {isAdmin && (
          <button 
            onClick={() => {
              setFormData({ name: '', ml: 0, perRow1: 0, perRow2: 0, rowsPerBundle: 0, bundlesPerPallet: 0, packagingLocation: 'Mesa', bundleNumber: '' });
              setEditingId(null);
              setShowForm(true);
            }}
            className="bg-blue-500 text-white p-4 rounded-2xl shadow-lg active:scale-95 transition-all flex items-center gap-2"
          >
            <Plus size={20} />
            <span className="text-[10px] font-black uppercase hidden sm:inline">Novo Molde</span>
          </button>
        )}
      </div>

      <div className="flex bg-white p-1.5 rounded-[28px] shadow-sm border border-blue-50 gap-1 overflow-x-auto no-scrollbar">
        <button 
          onClick={() => setActiveSubTab('catalog')}
          className={`flex-1 min-w-[120px] flex items-center justify-center py-3.5 rounded-[22px] transition-all ${activeSubTab === 'catalog' ? 'bg-blue-500 text-white shadow-md' : 'text-slate-400 hover:text-blue-500 hover:bg-blue-50'}`}
        >
          <Layers size={18} className="mr-2" />
          <span className="text-[10px] font-black uppercase">Cadastros</span>
        </button>
        <button 
          onClick={() => setActiveSubTab('instructions')}
          className={`flex-1 min-w-[120px] flex items-center justify-center py-3.5 rounded-[22px] transition-all ${activeSubTab === 'instructions' ? 'bg-blue-500 text-white shadow-md' : 'text-slate-400 hover:text-blue-500 hover:bg-blue-50'}`}
        >
          <PackageCheck size={18} className="mr-2" />
          <span className="text-[10px] font-black uppercase">Como Embalar</span>
        </button>
        <button 
          onClick={() => setActiveSubTab('labeling')}
          className={`flex-1 min-w-[120px] flex items-center justify-center py-3.5 rounded-[22px] transition-all ${activeSubTab === 'labeling' ? 'bg-blue-500 text-white shadow-md' : 'text-slate-400 hover:text-blue-500 hover:bg-blue-50'}`}
        >
          <Tag size={18} className="mr-2" />
          <span className="text-[10px] font-black uppercase">Etiquetas</span>
        </button>
      </div>

      {/* ABA: CADASTROS */}
      {activeSubTab === 'catalog' && (
        <div className="space-y-6 animate-fadeIn">
          <section className="space-y-4">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="text-blue-300 group-focus-within:text-blue-500 transition-colors" size={18} />
              </div>
              <input 
                type="text" 
                placeholder="Pesquisar moldes..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-white p-4 pl-12 rounded-[25px] border border-blue-50 shadow-sm font-bold text-sm text-blue-900 focus:ring-4 focus:ring-blue-100 outline-none transition-all"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredBottles.map(bottle => (
                <div 
                  key={bottle.id} 
                  onClick={() => setSelectedForGuide(bottle.id)}
                  className={`p-5 rounded-[30px] border-2 transition-all cursor-pointer relative overflow-hidden flex flex-col ${selectedForGuide === bottle.id ? 'bg-blue-500 border-blue-500 shadow-xl' : 'bg-white border-blue-50 hover:border-blue-200 shadow-sm'}`}
                >
                  <div className="flex justify-between items-start mb-3">
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${selectedForGuide === bottle.id ? 'bg-white/20 text-white' : 'bg-blue-50 text-blue-500'}`}>
                      <FileText size={16} />
                    </div>
                    <div className="flex space-x-1">
                      <button 
                        onClick={(e) => { e.stopPropagation(); setShowDetailModal(bottle); }}
                        className={`p-1.5 rounded-lg ${selectedForGuide === bottle.id ? 'text-white hover:bg-white/10' : 'text-blue-400 hover:bg-blue-50'}`}
                      >
                        <Eye size={16} />
                      </button>
                      {isAdmin && (
                        <>
                          <button onClick={(e) => { e.stopPropagation(); setFormData(bottle); setEditingId(bottle.id); setShowForm(true); }} className={`p-1.5 rounded-lg ${selectedForGuide === bottle.id ? 'text-white hover:bg-white/10' : 'text-blue-300 hover:bg-blue-50'}`}><Edit3 size={14} /></button>
                          <button onClick={(e) => { e.stopPropagation(); deleteBottle(bottle.id); }} className={`p-1.5 rounded-lg ${selectedForGuide === bottle.id ? 'text-white hover:bg-red-400' : 'text-red-300 hover:bg-red-50'}`}><Trash2 size={14} /></button>
                        </>
                      )}
                    </div>
                  </div>
                  
                  <h3 className={`font-black uppercase tracking-tight leading-none text-sm mb-1 ${selectedForGuide === bottle.id ? 'text-white' : 'text-blue-900'}`}>{bottle.name}</h3>
                  <p className={`text-[8px] font-bold uppercase ${selectedForGuide === bottle.id ? 'text-blue-100' : 'text-slate-400'}`}>{bottle.ml}ml • {bottle.bundleNumber}</p>

                  <div className="mt-4 flex items-center justify-between pt-3 border-t border-white/10">
                    <div className="flex flex-col">
                       <span className={`text-[7px] font-black uppercase ${selectedForGuide === bottle.id ? 'text-blue-100' : 'text-slate-400'}`}>Un/Fardo</span>
                       <span className={`text-[11px] font-black ${selectedForGuide === bottle.id ? 'text-white' : 'text-blue-700'}`}>{bottle.totalPerBundle} un</span>
                    </div>
                    <div className="flex flex-col text-right">
                       <span className={`text-[7px] font-black uppercase ${selectedForGuide === bottle.id ? 'text-blue-100' : 'text-slate-400'}`}>Processo</span>
                       <span className={`text-[11px] font-black ${selectedForGuide === bottle.id ? 'text-white' : 'text-blue-700'}`}>{bottle.packagingLocation}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* ABA: COMO EMBALAR (Mural + Vídeos Completos) */}
      {activeSubTab === 'instructions' && (
        <div className="space-y-8 animate-fadeIn">
          {activeBottleForGuide ? (
            <div className="space-y-8">
              {/* Mural de Fotos de Referência */}
              <section className="bg-white rounded-[40px] p-8 md:p-10 border border-blue-100 shadow-xl space-y-10">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-blue-50 pb-8">
                  <div className="flex items-center">
                    <div className="w-14 h-14 bg-blue-50 text-blue-500 rounded-[22px] flex items-center justify-center mr-4 shadow-inner">
                      <LayoutGrid size={24} />
                    </div>
                    <div>
                      <h2 className="text-xl font-black text-blue-900 uppercase tracking-tighter">Mural de Referência Visual</h2>
                      <p className="text-[10px] text-blue-400 font-black uppercase tracking-widest">Padronização: {activeBottleForGuide.name}</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  {/* Foto MESA */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between px-2">
                      <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Montagem na MESA</h4>
                      {isAdmin && (
                        <label className="text-[9px] font-black text-blue-500 bg-blue-50 px-3 py-1.5 rounded-xl uppercase cursor-pointer hover:bg-blue-500 hover:text-white transition-all flex items-center gap-1">
                          <Camera size={12} /> {activeBottleForGuide.photoMesa ? 'Trocar' : 'Anexar'}
                          <input type="file" accept="image/*" className="hidden" onChange={(e) => handleVisualUpload('photoMesa', e)} />
                        </label>
                      )}
                    </div>
                    <div className="aspect-video bg-slate-50 rounded-[40px] overflow-hidden border-4 border-white shadow-lg flex items-center justify-center">
                      {activeBottleForGuide.photoMesa ? (
                        <img src={activeBottleForGuide.photoMesa} className="w-full h-full object-cover" />
                      ) : (
                        <div className="text-center opacity-20">
                          <ImageIcon size={56} className="mx-auto mb-3 text-blue-200" />
                          <span className="text-[10px] font-black uppercase">Sem foto</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Foto CHAPA */}
                  <div className="space-y-4">
                    <div className="flex items-center justify-between px-2">
                      <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Montagem na CHAPA</h4>
                      {isAdmin && (
                        <label className="text-[9px] font-black text-blue-500 bg-blue-50 px-3 py-1.5 rounded-xl uppercase cursor-pointer hover:bg-blue-500 hover:text-white transition-all flex items-center gap-1">
                          <Camera size={12} /> {activeBottleForGuide.photoChapa ? 'Trocar' : 'Anexar'}
                          <input type="file" accept="image/*" className="hidden" onChange={(e) => handleVisualUpload('photoChapa', e)} />
                        </label>
                      )}
                    </div>
                    <div className="aspect-video bg-slate-50 rounded-[40px] overflow-hidden border-4 border-white shadow-lg flex items-center justify-center">
                      {activeBottleForGuide.photoChapa ? (
                        <img src={activeBottleForGuide.photoChapa} className="w-full h-full object-cover" />
                      ) : (
                        <div className="text-center opacity-20">
                          <ImageIcon size={56} className="mx-auto mb-3 text-blue-200" />
                          <span className="text-[10px] font-black uppercase">Sem foto</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </section>

              {/* Guia em Vídeo - O Processo Completo */}
              <section className="bg-white rounded-[40px] p-8 md:p-10 border border-blue-100 shadow-xl space-y-12">
                <div className="flex items-center border-b border-blue-50 pb-8">
                  <div className="w-14 h-14 bg-blue-50 text-blue-500 rounded-[22px] flex items-center justify-center mr-4 shadow-inner">
                    <Video size={24} />
                  </div>
                  <div>
                    <h2 className="text-xl font-black text-blue-900 uppercase tracking-tighter">Fluxo Operacional em Vídeo</h2>
                    <p className="text-[10px] text-blue-400 font-black uppercase tracking-widest">Passo a passo do soprador ao estoque</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {/* Tutorial MESA */}
                  {[
                    { id: 'videoMesa', label: 'Montagem Mesa', icon: LayoutGrid },
                    { id: 'videoChapa', label: 'Montagem Chapa', icon: Layers },
                    { id: 'videoFecharFardo', label: 'Fechar Fardo', icon: PackageCheck },
                    { id: 'videoColocarPalet', label: 'Paletização', icon: BoxSelect },
                    { id: 'videoLevarEstoque', label: 'Transporte Estoque', icon: Truck },
                  ].map((vid) => (
                    <div key={vid.id} className="space-y-4">
                      <div className="flex items-center justify-between px-2">
                        <div className="flex items-center gap-2">
                          <vid.icon size={14} className="text-blue-400" />
                          <h4 className="text-[9px] font-black text-slate-500 uppercase tracking-wider">{vid.label}</h4>
                        </div>
                        {isAdmin && (
                          <label className="text-[8px] font-black text-blue-600 bg-blue-50 px-2 py-1 rounded-lg uppercase cursor-pointer hover:bg-blue-600 hover:text-white transition-all flex items-center gap-1">
                            <Upload size={10} /> {activeBottleForGuide[vid.id as keyof BottleType] ? 'Trocar' : 'Enviar'}
                            <input type="file" accept="video/*" className="hidden" onChange={(e) => handleVisualUpload(vid.id as keyof BottleType, e)} />
                          </label>
                        )}
                      </div>
                      <div className="aspect-video bg-blue-900/5 rounded-[30px] overflow-hidden border-2 border-dashed border-blue-100 flex items-center justify-center relative group/vid">
                        {activeBottleForGuide[vid.id as keyof BottleType] ? (
                          <video src={activeBottleForGuide[vid.id as keyof BottleType] as string} controls className="w-full h-full object-cover" />
                        ) : (
                          <div className="text-center opacity-30">
                            <PlayCircle size={40} className="mx-auto mb-2 text-blue-200" />
                            <span className="text-[8px] font-black uppercase tracking-tighter">Aguardando tutorial</span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          ) : (
            <div className="py-24 text-center bg-white rounded-[40px] border-4 border-dashed border-blue-50 flex flex-col items-center">
              <ArrowDownCircle size={48} className="text-blue-100 mb-4 animate-bounce" />
              <h3 className="text-slate-400 font-black text-sm uppercase tracking-widest">Selecione uma garrafa em "Cadastros"</h3>
            </div>
          )}
        </div>
      )}

      {/* ABA: ETIQUETAS */}
      {activeSubTab === 'labeling' && (
        <div className="space-y-8 animate-fadeIn">
          <div className="bg-white rounded-[40px] p-8 md:p-12 border border-blue-50 shadow-sm space-y-12">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-8 border-b border-blue-50 pb-10">
               <div className="flex items-center gap-6">
                  <div className="w-20 h-20 bg-blue-500 text-white rounded-[28px] flex items-center justify-center shadow-xl">
                     <Tag size={36} />
                  </div>
                  <div>
                     <h2 className="text-2xl font-black text-blue-900 uppercase tracking-tighter">Guia de Etiquetagem</h2>
                     <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest leading-relaxed">Padronização industrial obrigatória</p>
                  </div>
               </div>
            </header>

            <section className="space-y-8">
               <div className="flex items-center justify-between px-2">
                 <div className="flex items-center gap-2">
                    <PenTool size={18} className="text-blue-500" />
                    <h3 className="text-[11px] font-black text-blue-900 uppercase tracking-widest">Modelo de Escrita Industrial</h3>
                 </div>
                 <div className="flex items-center gap-2 px-4 py-1.5 bg-blue-50 rounded-full border border-blue-100">
                    <CheckCircle2 size={12} className="text-blue-500" />
                    <span className="text-[9px] font-black text-blue-500 uppercase">Padrão Nexpet</span>
                 </div>
               </div>
               
               <div className="bg-blue-50/50 p-6 md:p-12 rounded-[50px] border-4 border-dashed border-blue-100 flex items-center justify-center overflow-hidden">
                  <div className="bg-white w-full max-w-4xl rounded-[40px] p-12 md:p-24 shadow-2xl flex flex-col items-center justify-center border border-blue-50 transform hover:scale-[1.01] transition-transform duration-500">
                     <div className="flex flex-col items-center space-y-12 w-full">
                        <span className="text-blue-200 text-[11px] font-black uppercase tracking-[0.8em] opacity-80 text-center">Escrita Centralizada no Fardo</span>
                        
                        <div className="w-full text-center overflow-x-auto no-scrollbar py-4">
                           <h4 className="text-blue-900 text-4xl sm:text-5xl md:text-6xl lg:text-8xl font-black tracking-tight drop-shadow-sm whitespace-nowrap px-8" style={{ fontFamily: 'system-ui, sans-serif' }}>
                              DBG - 24.07.26 - 140 - 10h
                           </h4>
                        </div>

                        <div className="w-full flex items-center gap-8 opacity-20">
                           <div className="h-px flex-1 bg-blue-900"></div>
                           <div className="text-[10px] font-black text-blue-900 uppercase tracking-widest">Pincel Atômico Permanente</div>
                           <div className="h-px flex-1 bg-blue-900"></div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full pt-4">
                           <div className="text-center">
                              <span className="block text-[8px] font-black text-blue-300 uppercase mb-1">DADO 1</span>
                              <span className="text-[10px] font-black text-blue-900 uppercase bg-blue-50 px-3 py-1 rounded-full">Cliente</span>
                           </div>
                           <div className="text-center">
                              <span className="block text-[8px] font-black text-blue-300 uppercase mb-1">DADO 2</span>
                              <span className="text-[10px] font-black text-blue-900 uppercase bg-blue-50 px-3 py-1 rounded-full">Data</span>
                           </div>
                           <div className="text-center">
                              <span className="block text-[8px] font-black text-blue-300 uppercase mb-1">DADO 3</span>
                              <span className="text-[10px] font-black text-blue-900 uppercase bg-blue-50 px-3 py-1 rounded-full">Quantidade</span>
                           </div>
                           <div className="text-center">
                              <span className="block text-[8px] font-black text-blue-300 uppercase mb-1">DADO 4</span>
                              <span className="text-[10px] font-black text-blue-900 uppercase bg-blue-50 px-3 py-1 rounded-full">Horário</span>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>
            </section>
          </div>
        </div>
      )}

      {/* MODAL DE FICHA TÉCNICA */}
      {showDetailModal && (activeSubTab === 'catalog') && (
        <div className="fixed inset-0 z-[60] bg-blue-900/90 flex items-center justify-center p-4 backdrop-blur-md">
          <div className="bg-white w-full max-w-2xl rounded-[40px] p-8 shadow-2xl animate-scaleIn overflow-y-auto max-h-[90vh] custom-scrollbar">
            <div className="flex justify-between items-center mb-8 border-b border-blue-50 pb-6">
              <div className="flex items-center">
                <div className="w-14 h-14 bg-blue-500 text-white rounded-2xl flex items-center justify-center mr-4 shadow-lg">
                  <FileText size={28} />
                </div>
                <div>
                  <h2 className="text-2xl font-black text-blue-900 uppercase tracking-tighter">Ficha Técnica</h2>
                  <p className="text-[10px] text-blue-400 font-black uppercase tracking-widest">{showDetailModal.name}</p>
                </div>
              </div>
              <button onClick={() => setShowDetailModal(null)} className="p-3 bg-blue-50 text-blue-400 hover:text-red-500 rounded-2xl transition-colors">
                <X size={24}/>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="bg-blue-50/50 p-6 rounded-[30px] border border-blue-50">
                   <h3 className="text-[10px] font-black text-blue-900 uppercase tracking-widest mb-4">Dados Gerais</h3>
                   <div className="space-y-3">
                     <div className="flex justify-between border-b border-blue-100/50 pb-2">
                        <span className="text-[10px] font-bold text-slate-400 uppercase">Volume:</span>
                        <span className="text-xs font-black text-blue-900">{showDetailModal.ml} ml</span>
                     </div>
                     <div className="flex justify-between border-b border-blue-100/50 pb-2">
                        <span className="text-[10px] font-bold text-slate-400 uppercase">Processo:</span>
                        <span className="text-xs font-black text-blue-600 uppercase">{showDetailModal.packagingLocation}</span>
                     </div>
                     <div className="flex justify-between">
                        <span className="text-[10px] font-bold text-slate-400 uppercase">Fardo:</span>
                        <span className="text-xs font-black text-blue-900">{showDetailModal.bundleNumber || 'Pad.'}</span>
                     </div>
                   </div>
                </div>

                <div className="bg-slate-900 p-6 rounded-[30px] text-white">
                   <h3 className="text-[10px] font-black text-blue-300 uppercase tracking-widest mb-4">Configuração Física</h3>
                   <div className="grid grid-cols-2 gap-4">
                     <div className="bg-white/5 p-4 rounded-2xl">
                        <span className="text-[8px] font-black text-blue-200 uppercase block mb-1">Fileira 01</span>
                        <span className="text-lg font-black">{showDetailModal.perRow1}</span>
                     </div>
                     <div className="bg-white/5 p-4 rounded-2xl">
                        <span className="text-[8px] font-black text-blue-200 uppercase block mb-1">Fileira 02</span>
                        <span className="text-lg font-black">{showDetailModal.perRow2}</span>
                     </div>
                     <div className="bg-blue-500 p-4 rounded-2xl col-span-2 shadow-lg">
                        <span className="text-[8px] font-black text-blue-100 uppercase block mb-1">Total Fardo</span>
                        <span className="text-lg font-black">{showDetailModal.totalPerBundle} un</span>
                     </div>
                   </div>
                </div>
              </div>

              <div className="bg-amber-50 p-6 rounded-[30px] border border-amber-100 flex items-start gap-4">
                <ShieldAlert size={20} className="text-amber-500 shrink-0 mt-0.5" />
                <div>
                  <p className="text-[10px] font-black text-blue-900 uppercase mb-1">Avisos</p>
                  <p className="text-[10px] text-slate-500 font-bold leading-tight">Consulte os vídeos na aba "Como Embalar" para evitar erros técnicos.</p>
                </div>
              </div>
            </div>
            
            <button 
              onClick={() => setShowDetailModal(null)}
              className="mt-10 w-full py-5 bg-blue-500 text-white rounded-[25px] font-black uppercase text-xs shadow-xl shadow-blue-100 active:scale-95 transition-all"
            >
              Fechar Ficha
            </button>
          </div>
        </div>
      )}

      {/* MODAL DE CADASTRO */}
      {showForm && (
        <div className="fixed inset-0 z-50 bg-blue-900/60 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white w-full max-w-2xl rounded-[40px] p-8 shadow-2xl overflow-y-auto max-h-[90vh] animate-scaleIn custom-scrollbar">
            <div className="flex justify-between items-center mb-6 border-b border-blue-50 pb-4">
              <div className="flex items-center">
                <PackageCheck size={20} className="text-blue-500 mr-3" />
                <h2 className="text-xl font-black text-blue-900 uppercase tracking-tighter">{editingId ? 'Editar' : 'Novo'} Molde</h2>
              </div>
              <button onClick={() => setShowForm(false)} className="p-2 text-slate-300 hover:text-red-500 transition-colors">
                <X size={24}/>
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-8">
              <div className="bg-blue-50/30 p-8 rounded-[35px] border border-blue-50 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <label className="block text-[9px] font-black text-slate-400 mb-2 uppercase tracking-widest">Nome do Molde / Cliente</label>
                    <input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-white p-4 rounded-2xl border-none font-bold text-blue-900 shadow-sm" required />
                  </div>
                  <div>
                    <label className="block text-[9px] font-black text-slate-400 mb-2 uppercase tracking-widest">Volume (ml)</label>
                    <input type="number" value={formData.ml || ''} onChange={e => setFormData({...formData, ml: Number(e.target.value)})} className="w-full bg-white p-4 rounded-2xl border-none font-bold text-blue-900 shadow-sm" />
                  </div>
                  <div>
                    <label className="block text-[9px] font-black text-slate-400 mb-2 uppercase tracking-widest">ID Fardo</label>
                    <input type="text" value={formData.bundleNumber} onChange={e => setFormData({...formData, bundleNumber: e.target.value})} className="w-full bg-white p-4 rounded-2xl border-none font-bold text-blue-900 shadow-sm" />
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-blue-50/50">
                  <div>
                    <label className="block text-[8px] font-black text-slate-400 mb-1 uppercase text-center">Fil. 01</label>
                    <input type="number" value={formData.perRow1 || ''} onChange={e => setFormData({...formData, perRow1: Number(e.target.value)})} className="w-full bg-white p-3 rounded-xl border-none font-black text-blue-500 text-center" />
                  </div>
                  <div>
                    <label className="block text-[8px] font-black text-slate-400 mb-1 uppercase text-center">Fil. 02</label>
                    <input type="number" value={formData.perRow2 || ''} onChange={e => setFormData({...formData, perRow2: Number(e.target.value)})} className="w-full bg-white p-3 rounded-xl border-none font-black text-blue-500 text-center" />
                  </div>
                  <div>
                    <label className="block text-[8px] font-black text-slate-400 mb-1 uppercase text-center">N° Fileiras</label>
                    <input type="number" value={formData.rowsPerBundle || ''} onChange={e => setFormData({...formData, rowsPerBundle: Number(e.target.value)})} className="w-full bg-white p-3 rounded-xl border-none font-black text-blue-500 text-center" />
                  </div>
                  <div>
                    <label className="block text-[8px] font-black text-slate-400 mb-1 uppercase text-center">Palete</label>
                    <input type="number" value={formData.bundlesPerPallet || ''} onChange={e => setFormData({...formData, bundlesPerPallet: Number(e.target.value)})} className="w-full bg-white p-3 rounded-xl border-none font-black text-blue-500 text-center" />
                  </div>
                </div>

                <div>
                  <label className="block text-[9px] font-black text-slate-400 mb-3 uppercase text-center">Processamento</label>
                  <div className="flex bg-white rounded-2xl p-1 gap-1 border border-blue-50">
                    <button type="button" onClick={() => setFormData({...formData, packagingLocation: 'Mesa'})} className={`flex-1 py-3.5 rounded-xl font-black text-[10px] uppercase transition-all ${formData.packagingLocation === 'Mesa' ? 'bg-green-500 text-white shadow-md' : 'text-slate-400'}`}>Mesa</button>
                    <button type="button" onClick={() => setFormData({...formData, packagingLocation: 'Chapa'})} className={`flex-1 py-3.5 rounded-xl font-black text-[10px] uppercase transition-all ${formData.packagingLocation === 'Chapa' ? 'bg-blue-500 text-white shadow-md' : 'text-slate-400'}`}>Chapa</button>
                  </div>
                </div>
              </div>

              <button type="submit" className="w-full py-5 bg-blue-500 text-white rounded-[25px] font-black uppercase text-xs shadow-xl shadow-blue-100 flex items-center justify-center active:scale-95 transition-all">
                <Save size={18} className="mr-2" /> Salvar Cadastro
              </button>
            </form>
          </div>
        </div>
      )}

      <footer className="text-center pt-8 border-t border-blue-50">
        <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.4em] flex items-center justify-center gap-2">
           <Scale size={14} /> Nexpet Packaging Standards • Precisão Visual • {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
};

export default PackagingPage;
