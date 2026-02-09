
import React, { useState, useMemo } from 'react';
import { User, Recipe } from '../types';
import { MACHINES, CLIENT_LIST, COLORS, OPERATORS } from '../constants';
import { 
  Plus, X, Save, Trash2, FileText, FlaskConical, 
  Thermometer, Clock, Activity, Search, Eye, 
  ClipboardCheck, Info, User as UserIcon, Calendar, Gauge, Package
} from 'lucide-react';

const RecipesPage: React.FC<{ user: User }> = ({ user }) => {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [viewRecipe, setViewRecipe] = useState<Recipe | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMachineId, setSelectedMachineId] = useState<string>(MACHINES[0].id);

  const initialRecipeData = (): Partial<Recipe> => ({
    date: new Date().toISOString().split('T')[0],
    operator: user.name,
    client: CLIENT_LIST[0],
    ml: '',
    color: COLORS[0],
    preformGrammage: '',
    preformBrand: '',
    productionSpeed: '',
    inverterSpeed: '',
    ambientTemp: '',
    temperatures: { 1: '', 2: '', 3: '', 4: '', 5: '', 6: '', 7: '', 8: '' },
    blowTimes: {},
    diverseTimes: {},
    observations: ''
  });

  const [formData, setFormData] = useState<Partial<Recipe>>(initialRecipeData());

  const filteredRecipes = useMemo(() => {
    return recipes.filter(r => {
      const machine = MACHINES.find(m => m.id === r.machineId);
      const searchStr = `${r.client} ${machine?.name} ${r.ml} ${r.color} ${r.preformBrand}`.toLowerCase();
      return searchStr.includes(searchQuery.toLowerCase());
    });
  }, [recipes, searchQuery]);

  const currentMachine = useMemo(() => 
    MACHINES.find(m => m.id === selectedMachineId), 
  [selectedMachineId]);

  const getFieldsByMachine = (machineId?: string) => {
    const machine = machineId ? MACHINES.find(m => m.id === machineId) : currentMachine;
    const type = machine?.type;
    switch (type) {
      case 'ESA 3000/2':
        return {
          blow: ['Início Pré - sopro 1', 'Início Pré - sopro 2', 'Pré - Sopro', 'Sopro', 'Residência de sopro', 'Descarga sopro', 'Descarga pleno'],
          diverse: ['Libera preforma', 'Falta de Preforma na rampa', 'Fechamento das pinças', 'Avanço do separador', 'Movimento do forno', 'Atraso expulsa garrafa', 'Expulsa garrafa']
        };
      case 'ESA 3000/3':
        return {
          blow: ['Início Pré - Sopro', 'Pré - Sopro', 'Sopro', 'Alivio do sopro', 'Alívio do pleno'],
          diverse: ['Liberação de preforma', 'Queda da preforma', 'Fechamento das pinças', 'Avanço do separador', 'Movimento do forno', 'Expulsão garrafa']
        };
      case 'ESA 4000':
        return {
          blow: ['Início Pré - sopro 1', 'Início Pré - sopro 2', 'Início Pré - sopro 3', 'Pré - Sopro', 'Sopro', 'Alívio sopro', 'Alívio pleno'],
          diverse: ['Libera preforma', 'Queda preforma', 'Fechamento pinça', 'Movimento do forno', 'Avanço do separador', 'Expulsa garrafa']
        };
      case 'MP 2000':
        return {
          blow: ['Início Pré - sopro', 'Pré - Sopro', 'Sopro', 'Residência de sopro', 'Alívio'],
          diverse: []
        };
      default:
        return { blow: [], diverse: [] };
    }
  };

  const fields = getFieldsByMachine();

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const newRecipe: Recipe = {
      id: Math.random().toString(36).substr(2, 9),
      machineId: selectedMachineId,
      ...(formData as Recipe)
    };
    setRecipes([newRecipe, ...recipes]);
    setShowForm(false);
    setFormData(initialRecipeData());
  };

  const deleteRecipe = (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Previne abrir o detalhe ao clicar no excluir
    if (confirm('Atenção: Deseja excluir esta receita técnica permanentemente? Esta ação não pode ser desfeita.')) {
      setRecipes(recipes.filter(r => r.id !== id));
    }
  };

  return (
    <div className="space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-blue-900">Receitas Técnicas</h1>
          <p className="text-blue-400 text-[10px] font-black uppercase tracking-widest">Parâmetros de Produção • Ficha Técnica</p>
        </div>
        <button 
          onClick={() => {
            setFormData(initialRecipeData());
            setShowForm(true);
          }}
          className="bg-blue-600 text-white p-4 rounded-2xl shadow-lg active:scale-95 transition-all"
        >
          <Plus size={24} />
        </button>
      </div>

      <div className="relative group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="text-blue-300 group-focus-within:text-blue-500 transition-colors" size={20} />
        </div>
        <input 
          type="text" 
          placeholder="Pesquisar por cliente, máquina, volume ou cor..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-white p-4 pl-12 rounded-3xl border border-blue-50 shadow-sm font-bold text-sm text-blue-900 focus:ring-4 focus:ring-blue-100 outline-none transition-all"
        />
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 bg-blue-900/60 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white w-full max-w-2xl rounded-[40px] p-8 shadow-2xl overflow-y-auto max-h-[90vh] animate-scaleIn custom-scrollbar">
            <div className="flex justify-between items-center mb-6 border-b border-blue-50 pb-4">
              <div className="flex items-center">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mr-3" style={{ backgroundColor: currentMachine?.color + '20', color: currentMachine?.color }}>
                  <FlaskConical size={20} />
                </div>
                <div>
                  <h2 className="text-xl font-black text-blue-900 uppercase">Nova Receita</h2>
                  <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Entrada de Parâmetros Técnicos</p>
                </div>
              </div>
              <button onClick={() => setShowForm(false)} className="p-2 text-slate-300 hover:text-red-500 transition-colors">
                <X size={24}/>
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-8">
              <div className="grid grid-cols-2 gap-4 bg-blue-50/30 p-6 rounded-3xl border border-blue-50">
                <div className="col-span-2">
                  <label className="block text-[9px] font-black text-slate-400 mb-1 uppercase tracking-widest">Selecione a Máquina</label>
                  <select 
                    value={selectedMachineId}
                    onChange={(e) => {
                      setSelectedMachineId(e.target.value);
                      setFormData(initialRecipeData());
                    }}
                    className="w-full bg-white p-3 rounded-xl border-none font-bold text-blue-900 shadow-sm"
                  >
                    {MACHINES.filter(m => m.name !== 'Rotuladora').map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-[9px] font-black text-slate-400 mb-1 uppercase tracking-widest">Data do Registro</label>
                  <input type="date" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} className="w-full bg-white p-3 rounded-xl border-none font-bold text-blue-900 shadow-sm" />
                </div>
                <div>
                  <label className="block text-[9px] font-black text-slate-400 mb-1 uppercase tracking-widest">Operador Técnico</label>
                  <select value={formData.operator} onChange={e => setFormData({...formData, operator: e.target.value})} className="w-full bg-white p-3 rounded-xl border-none font-bold text-blue-900 shadow-sm">
                    {OPERATORS.map(op => <option key={op} value={op}>{op}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-[9px] font-black text-slate-400 mb-1 uppercase tracking-widest">Cliente</label>
                  <select value={formData.client} onChange={e => setFormData({...formData, client: e.target.value})} className="w-full bg-white p-3 rounded-xl border-none font-bold text-blue-900 shadow-sm">
                    {CLIENT_LIST.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-[9px] font-black text-slate-400 mb-1 uppercase tracking-widest">Volume (ML)</label>
                  <input type="text" value={formData.ml} onChange={e => setFormData({...formData, ml: e.target.value})} placeholder="Ex: 510ml" className="w-full bg-white p-3 rounded-xl border-none font-bold text-blue-900 shadow-sm" />
                </div>
                <div>
                  <label className="block text-[9px] font-black text-slate-400 mb-1 uppercase tracking-widest">Cor</label>
                  <select value={formData.color} onChange={e => setFormData({...formData, color: e.target.value})} className="w-full bg-white p-3 rounded-xl border-none font-bold text-blue-900 shadow-sm">
                    {COLORS.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-[9px] font-black text-slate-400 mb-1 uppercase tracking-widest">Gramatura Preforma</label>
                  <input type="text" value={formData.preformGrammage} onChange={e => setFormData({...formData, preformGrammage: e.target.value})} placeholder="Ex: 32g" className="w-full bg-white p-3 rounded-xl border-none font-bold text-blue-900 shadow-sm" />
                </div>
                <div>
                  <label className="block text-[9px] font-black text-slate-400 mb-1 uppercase tracking-widest">Marca Preforma</label>
                  <input type="text" value={formData.preformBrand} onChange={e => setFormData({...formData, preformBrand: e.target.value})} placeholder="Ex: Resil" className="w-full bg-white p-3 rounded-xl border-none font-bold text-blue-900 shadow-sm" />
                </div>
                <div>
                  <label className="block text-[9px] font-black text-slate-400 mb-1 uppercase tracking-widest">Produção por Hora</label>
                  <input type="text" value={formData.productionSpeed} onChange={e => setFormData({...formData, productionSpeed: e.target.value})} placeholder="Ex: 3000/h" className="w-full bg-white p-3 rounded-xl border-none font-bold text-blue-900 shadow-sm" />
                </div>
              </div>

              <div className="bg-white rounded-3xl p-6 border border-blue-50 shadow-sm">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-[10px] font-black text-blue-900 uppercase tracking-widest flex items-center">
                    <Thermometer size={14} className="mr-2 text-red-500" /> Ajuste Térmico do Forno (°C)
                  </h3>
                  <div className="flex items-center space-x-2">
                    <span className="text-[8px] font-bold text-slate-400 uppercase">Ambiente:</span>
                    <input type="text" value={formData.ambientTemp} onChange={e => setFormData({...formData, ambientTemp: e.target.value})} className="w-12 bg-blue-50 p-2 rounded-lg text-center font-bold text-xs" placeholder="25"/>
                  </div>
                </div>
                <div className="flex flex-col-reverse space-y-reverse space-y-2">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(zone => (
                    <div key={zone} className="flex items-center bg-blue-50/50 p-2 rounded-xl group hover:bg-red-50 transition-colors">
                      <div className="w-6 h-6 rounded-full bg-red-500 text-[8px] text-white flex items-center justify-center font-black mr-4 shadow-sm">{zone}</div>
                      <input 
                        type="text" 
                        placeholder="Valor da Zona"
                        value={formData.temperatures?.[zone] || ''}
                        onChange={e => setFormData({
                          ...formData, 
                          temperatures: { ...formData.temperatures, [zone]: e.target.value }
                        })}
                        className="flex-1 bg-transparent border-none text-xs font-black text-blue-900 outline-none"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-[9px] font-black text-blue-600 mb-3 uppercase tracking-widest border-l-4 border-blue-600 pl-2">Tempos de Sopro</h4>
                  <div className="space-y-2">
                    {fields.blow.map(f => (
                      <div key={f} className="flex items-center justify-between">
                        <span className="text-[10px] font-bold text-slate-500">{f}:</span>
                        <input type="text" value={formData.blowTimes?.[f] || ''} onChange={e => setFormData({...formData, blowTimes: {...formData.blowTimes, [f]: e.target.value}})} className="w-20 bg-blue-50 p-2 rounded-xl text-center font-black text-xs text-blue-900"/>
                      </div>
                    ))}
                  </div>
                </div>
                {fields.diverse.length > 0 && (
                  <div>
                    <h4 className="text-[9px] font-black text-purple-600 mb-3 uppercase tracking-widest border-l-4 border-purple-600 pl-2">Tempos Diversos</h4>
                    <div className="space-y-2">
                      {fields.diverse.map(f => (
                        <div key={f} className="flex items-center justify-between">
                          <span className="text-[10px] font-bold text-slate-500">{f}:</span>
                          <input type="text" value={formData.diverseTimes?.[f] || ''} onChange={e => setFormData({...formData, diverseTimes: {...formData.diverseTimes, [f]: e.target.value}})} className="w-20 bg-purple-50 p-2 rounded-xl text-center font-black text-xs text-purple-900"/>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="flex space-x-3 pt-6 border-t border-blue-50">
                <button type="button" onClick={() => setShowForm(false)} className="flex-1 py-4 bg-slate-100 text-slate-400 rounded-2xl font-black uppercase text-xs">Cancelar</button>
                <button type="submit" className="flex-2 py-4 bg-blue-600 text-white rounded-2xl font-black uppercase text-xs shadow-lg shadow-blue-100 flex items-center justify-center active:scale-95 transition-all">
                  <Save size={16} className="mr-2" /> Cadastrar Receita
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {viewRecipe && (
        <div className="fixed inset-0 z-50 bg-blue-900/90 flex items-center justify-center p-4 backdrop-blur-md">
          <div className="bg-white w-full max-w-3xl rounded-[40px] shadow-2xl overflow-hidden animate-scaleIn flex flex-col max-h-[92vh]">
            <header className="p-8 bg-blue-700 text-white flex justify-between items-center shrink-0">
              <div className="flex items-center">
                <div className="p-4 bg-white/20 rounded-2xl mr-5">
                  <FlaskConical size={32} />
                </div>
                <div>
                  <h2 className="text-3xl font-black leading-tight tracking-tighter">{viewRecipe.client}</h2>
                  <div className="flex items-center space-x-3 mt-1 opacity-90">
                    <span className="bg-white/20 px-3 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest">
                      {MACHINES.find(m => m.id === viewRecipe.machineId)?.name}
                    </span>
                    <span className="text-xs font-bold border-l border-white/30 pl-3">{viewRecipe.ml} • {viewRecipe.color}</span>
                  </div>
                </div>
              </div>
              <button onClick={() => setViewRecipe(null)} className="p-4 bg-white/10 hover:bg-red-500 rounded-3xl transition-all">
                <X size={28} />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto p-8 space-y-10 custom-scrollbar bg-slate-50/50">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white p-4 rounded-3xl border border-blue-100 shadow-sm">
                  <div className="flex items-center text-blue-400 mb-1">
                    <Calendar size={12} className="mr-1" />
                    <span className="text-[8px] font-black uppercase tracking-widest">Data</span>
                  </div>
                  <p className="text-sm font-black text-blue-900">{viewRecipe.date}</p>
                </div>
                <div className="bg-white p-4 rounded-3xl border border-blue-100 shadow-sm">
                  <div className="flex items-center text-blue-400 mb-1">
                    <UserIcon size={12} className="mr-1" />
                    <span className="text-[8px] font-black uppercase tracking-widest">Operador</span>
                  </div>
                  <p className="text-sm font-black text-blue-900">{viewRecipe.operator}</p>
                </div>
                <div className="bg-white p-4 rounded-3xl border border-blue-100 shadow-sm">
                  <div className="flex items-center text-blue-400 mb-1">
                    <Package size={12} className="mr-1" />
                    <span className="text-[8px] font-black uppercase tracking-widest">Preforma</span>
                  </div>
                  <p className="text-sm font-black text-blue-900 truncate">{viewRecipe.preformBrand} ({viewRecipe.preformGrammage})</p>
                </div>
                <div className="bg-white p-4 rounded-3xl border border-blue-100 shadow-sm">
                  <div className="flex items-center text-blue-400 mb-1">
                    <Gauge size={12} className="mr-1" />
                    <span className="text-[8px] font-black uppercase tracking-widest">Cadência</span>
                  </div>
                  <p className="text-sm font-black text-blue-900">{viewRecipe.productionSpeed}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-white rounded-[40px] p-8 border border-blue-100 shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-5">
                    <Thermometer size={120} />
                  </div>
                  <div className="flex items-center justify-between mb-8 border-b border-slate-50 pb-4">
                    <h3 className="text-[12px] font-black text-blue-900 uppercase tracking-widest flex items-center">
                      <Thermometer size={16} className="mr-2 text-red-500" /> Perfil Térmico do Forno
                    </h3>
                    <div className="bg-red-50 px-4 py-1 rounded-2xl flex items-center">
                       <span className="text-[10px] font-black text-red-500 mr-2 uppercase">Amb:</span>
                       <span className="text-sm font-black text-red-600">{viewRecipe.ambientTemp || '--'}°C</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-12">
                    <div className="relative w-20 h-64 bg-slate-100 rounded-full border-4 border-white shadow-inner flex flex-col justify-between py-6 items-center">
                       <div className="absolute top-0 w-full h-8 bg-slate-200/50 rounded-t-full"></div>
                       {[8, 7, 6, 5, 4, 3, 2, 1].map(z => (
                         <div key={z} className="w-12 h-0.5 bg-red-400/20 rounded-full"></div>
                       ))}
                       <div className="absolute -bottom-2 w-14 h-6 bg-slate-300 rounded-b-xl border border-slate-400/20"></div>
                    </div>

                    <div className="flex-1 space-y-2">
                      {[8, 7, 6, 5, 4, 3, 2, 1].map(zone => (
                        <div key={zone} className="flex items-center justify-between bg-slate-50 p-3 rounded-2xl border border-slate-100">
                          <span className="text-[10px] font-black text-slate-400">ZONA {zone}</span>
                          <span className="text-base font-black text-blue-900">{viewRecipe.temperatures[zone] || '---'} <span className="text-[10px] text-red-500">°C</span></span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-8">
                  <div>
                    <h3 className="text-[12px] font-black text-blue-900 uppercase tracking-widest flex items-center border-b-2 border-blue-100 pb-3 mb-5">
                      <Clock size={16} className="mr-2 text-blue-500" /> Configuração de Sopro
                    </h3>
                    <div className="space-y-3">
                      {getFieldsByMachine(viewRecipe.machineId).blow.map(label => (
                        <div key={label} className="flex justify-between items-center group">
                          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-tight">{label}</span>
                          <div className="flex-1 mx-4 border-b border-dashed border-slate-200"></div>
                          <span className="text-sm font-black text-blue-900 bg-blue-50/50 px-3 py-1 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-all">
                            {viewRecipe.blowTimes[label] || '--'}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {getFieldsByMachine(viewRecipe.machineId).diverse.length > 0 && (
                    <div>
                      <h3 className="text-[12px] font-black text-purple-900 uppercase tracking-widest flex items-center border-b-2 border-purple-100 pb-3 mb-5">
                        <Activity size={16} className="mr-2 text-purple-500" /> Tempos Diversos
                      </h3>
                      <div className="space-y-3">
                        {getFieldsByMachine(viewRecipe.machineId).diverse.map(label => (
                          <div key={label} className="flex justify-between items-center group">
                            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-tight">{label}</span>
                            <div className="flex-1 mx-4 border-b border-dashed border-slate-200"></div>
                            <span className="text-sm font-black text-purple-900 bg-purple-50/50 px-3 py-1 rounded-xl group-hover:bg-purple-600 group-hover:text-white transition-all">
                              {viewRecipe.diverseTimes[label] || '--'}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {viewRecipe.observations && (
                <div className="bg-amber-50 p-8 rounded-[32px] border border-amber-100 relative">
                  <div className="absolute top-0 right-0 p-4 text-amber-200"><Info size={40} /></div>
                  <h3 className="text-[10px] font-black text-amber-600 uppercase tracking-widest mb-3 flex items-center">
                    Observações e Notas Técnicas
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed font-medium italic">
                    "{viewRecipe.observations}"
                  </p>
                </div>
              )}
            </div>

            <footer className="p-8 bg-slate-100 border-t border-slate-200 flex justify-center shrink-0">
               <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">
                 Nexpet Industrial Intelligence System • {new Date().getFullYear()}
               </p>
            </footer>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredRecipes.length === 0 ? (
          <div className="col-span-full py-32 text-center bg-white rounded-[40px] border-4 border-dashed border-blue-50 flex flex-col items-center">
            <FlaskConical size={64} className="text-blue-50 mb-6" />
            <h3 className="text-slate-400 font-black text-lg">Nenhum registro encontrado</h3>
            <p className="text-slate-300 text-xs font-bold uppercase tracking-widest mt-2">
              {searchQuery ? 'Tente outros termos na busca' : 'Inicie cadastrando uma nova receita'}
            </p>
          </div>
        ) : (
          filteredRecipes.map(recipe => {
            const machine = MACHINES.find(m => m.id === recipe.machineId);
            return (
              <div 
                key={recipe.id} 
                onClick={() => setViewRecipe(recipe)}
                className="bg-white p-7 rounded-[40px] shadow-sm border border-blue-50 relative group hover:shadow-2xl hover:border-blue-300 hover:-translate-y-1 transition-all cursor-pointer overflow-hidden animate-slideIn"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center mr-4 shadow-inner" style={{ backgroundColor: machine?.color + '20', color: machine?.color }}>
                      <FlaskConical size={28} />
                    </div>
                    <div>
                      <h4 className="font-black text-blue-900 text-lg leading-tight group-hover:text-blue-600 transition-colors truncate max-w-[150px]">{recipe.client}</h4>
                      <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mt-0.5">{machine?.name} • {recipe.ml}</p>
                    </div>
                  </div>
                  <button 
                    onClick={(e) => deleteRecipe(recipe.id, e)}
                    className="p-3 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-2xl transition-all z-10"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-2 py-4 border-y border-slate-50 my-2">
                  <div className="text-center">
                    <p className="text-[9px] text-slate-400 font-black uppercase mb-1">Cor</p>
                    <p className="text-[11px] font-black text-blue-700">{recipe.color}</p>
                  </div>
                  <div className="text-center border-x border-slate-50">
                    <p className="text-[9px] text-slate-400 font-black uppercase mb-1">Preforma</p>
                    <p className="text-[11px] font-black text-blue-700">{recipe.preformGrammage}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-[9px] text-slate-400 font-black uppercase mb-1">Ciclo/h</p>
                    <p className="text-[11px] font-black text-blue-700">{recipe.productionSpeed}</p>
                  </div>
                </div>

                <div className="flex justify-between items-center mt-5">
                  <div className="flex items-center text-[10px] text-slate-400 font-bold uppercase">
                    <div className="w-6 h-6 rounded-full bg-blue-50 flex items-center justify-center mr-2 text-blue-400">
                      <UserIcon size={12} />
                    </div>
                    {recipe.operator.split(' ')[0]}
                  </div>
                  <div className="flex items-center text-blue-600 font-black text-[10px] uppercase tracking-widest bg-blue-50 px-4 py-1.5 rounded-2xl group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    Ficha Completa <Eye size={12} className="ml-2" />
                  </div>
                </div>
                
                <div className="absolute top-0 right-0 w-1.5 h-full bg-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
            );
          })
        )}
      </div>
      
      <div className="text-center mt-12">
        <p className="text-[11px] font-black text-slate-300 uppercase tracking-[0.4em] flex items-center justify-center">
          <ClipboardCheck size={14} className="mr-2" /> Nexpet Engine • Core technical repository
        </p>
      </div>
    </div>
  );
};

export default RecipesPage;
