
import React, { useState, useMemo } from 'react';
import { User, Repasse } from '../types';
import { RefreshCw, Plus, Trash2, X, Search, Package, Save, CheckCircle2, AlertCircle, Inbox } from 'lucide-react';
import { CLIENT_LIST, COLORS } from '../constants';

const Repasses: React.FC<{ user: User }> = ({ user }) => {
  const [repasses, setRepasses] = useState<Repasse[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [formData, setFormData] = useState<Partial<Repasse>>({
    brand: '',
    grammage: '',
    color: 'Cristal',
    client: CLIENT_LIST[0],
    quantity: 0,
    isEmpty: false
  });

  const filteredRepasses = useMemo(() => {
    return repasses.filter(r => {
      const searchStr = `${r.brand} ${r.client} ${r.grammage} ${r.color}`.toLowerCase();
      return searchStr.includes(searchQuery.toLowerCase());
    });
  }, [repasses, searchQuery]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newRep: Repasse = {
      id: Math.random().toString(36).substr(2, 9),
      ...(formData as Repasse)
    };
    setRepasses([...repasses, newRep]);
    setShowForm(false);
    setFormData({
      brand: '',
      grammage: '',
      color: 'Cristal',
      client: CLIENT_LIST[0],
      quantity: 0,
      isEmpty: false
    });
  };

  const deleteRepasse = (id: string) => {
    if (confirm('Atenção: Deseja excluir este registro de repasse?')) {
      setRepasses(repasses.filter(r => r.id !== id));
    }
  };

  return (
    <div className="space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-blue-900">Repasses</h1>
          <p className="text-blue-400 text-[10px] font-black uppercase tracking-widest">Segunda Passagem • Inventário de Sobras</p>
        </div>
        <button 
          onClick={() => setShowForm(true)}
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
          placeholder="Filtrar por marca, cliente ou gramatura..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-white p-4 pl-12 rounded-3xl border border-blue-50 shadow-sm font-bold text-sm text-blue-900 focus:ring-4 focus:ring-blue-100 outline-none transition-all"
        />
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 bg-blue-900/60 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white w-full max-w-lg rounded-[40px] p-8 shadow-2xl animate-scaleIn">
            <div className="flex justify-between items-center mb-6 border-b border-blue-50 pb-4">
              <div className="flex items-center">
                <RefreshCw size={20} className="text-blue-600 mr-3" />
                <h2 className="text-xl font-black text-blue-900 uppercase">Novo Registro</h2>
              </div>
              <button onClick={() => setShowForm(false)} className="p-2 text-slate-300 hover:text-red-500 transition-colors">
                <X size={24}/>
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-[9px] font-black text-slate-400 mb-1 uppercase tracking-widest">Marca da Preforma</label>
                  <input 
                    type="text" 
                    value={formData.brand}
                    onChange={(e) => setFormData({...formData, brand: e.target.value})}
                    placeholder="Ex: Resil, Plastipak"
                    className="w-full bg-blue-50 p-4 rounded-2xl border-none font-bold text-blue-900"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-black text-slate-400 mb-1 uppercase tracking-widest">Gramatura (g)</label>
                  <input 
                    type="text" 
                    value={formData.grammage}
                    onChange={(e) => setFormData({...formData, grammage: e.target.value})}
                    placeholder="Ex: 32g"
                    className="w-full bg-blue-50 p-4 rounded-2xl border-none font-bold text-blue-900"
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-black text-slate-400 mb-1 uppercase tracking-widest">Cor</label>
                  <select 
                    value={formData.color}
                    onChange={(e) => setFormData({...formData, color: e.target.value})}
                    className="w-full bg-blue-50 p-4 rounded-2xl border-none font-bold text-blue-900"
                  >
                    {COLORS.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="block text-[9px] font-black text-slate-400 mb-1 uppercase tracking-widest">Cliente Associado</label>
                  <select 
                    value={formData.client}
                    onChange={(e) => setFormData({...formData, client: e.target.value})}
                    className="w-full bg-blue-50 p-4 rounded-2xl border-none font-bold text-blue-900"
                  >
                    {CLIENT_LIST.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-[9px] font-black text-slate-400 mb-1 uppercase tracking-widest">Quantidade</label>
                  <input 
                    type="number" 
                    value={formData.quantity || ''}
                    onChange={(e) => setFormData({...formData, quantity: Number(e.target.value)})}
                    className="w-full bg-blue-50 p-4 rounded-2xl border-none font-bold text-blue-900"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-[9px] font-black text-slate-400 mb-1 uppercase tracking-widest">Estado do Recipiente</label>
                  <div className="flex h-12 bg-blue-50 rounded-2xl p-1">
                    <button 
                      type="button"
                      onClick={() => setFormData({...formData, isEmpty: true, quantity: 0})}
                      className={`flex-1 rounded-xl text-[9px] font-black uppercase transition-all ${formData.isEmpty ? 'bg-red-500 text-white shadow-md' : 'text-slate-400'}`}
                    >Vazia</button>
                    <button 
                      type="button"
                      onClick={() => setFormData({...formData, isEmpty: false})}
                      className={`flex-1 rounded-xl text-[9px] font-black uppercase transition-all ${!formData.isEmpty ? 'bg-green-500 text-white shadow-md' : 'text-slate-400'}`}
                    >Com Carga</button>
                  </div>
                </div>
              </div>

              <button type="submit" className="w-full py-4 bg-blue-600 text-white rounded-2xl font-black uppercase text-xs shadow-lg shadow-blue-100 flex items-center justify-center active:scale-95 transition-all">
                <Save size={18} className="mr-2"/> Registrar no Inventário
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="bg-white rounded-[32px] shadow-sm border border-blue-50 overflow-hidden animate-slideIn">
        <div className="p-6 bg-blue-50/30 border-b border-blue-50 flex items-center justify-between">
           <div className="flex items-center text-blue-900">
             <Inbox size={20} className="mr-3 text-blue-600" />
             <h2 className="font-black text-xs uppercase tracking-widest">Inventário Consolidado</h2>
           </div>
           <div className="flex space-x-4">
             <div className="flex items-center text-[9px] font-black text-slate-400 uppercase tracking-tighter">
                <div className="w-2 h-2 rounded-full bg-green-500 mr-1"></div> Em Estoque
             </div>
             <div className="flex items-center text-[9px] font-black text-slate-400 uppercase tracking-tighter">
                <div className="w-2 h-2 rounded-full bg-red-500 mr-1"></div> Caixa Vazia
             </div>
           </div>
        </div>

        <div className="overflow-x-auto">
          {filteredRepasses.length === 0 ? (
            <div className="text-center py-24">
              <RefreshCw size={48} className="mx-auto text-blue-50 mb-4 animate-spin-slow" />
              <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">Nenhum repasse registrado</p>
            </div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50">
                  <th className="py-4 px-6 text-[9px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                  <th className="py-4 px-6 text-[9px] font-black text-slate-400 uppercase tracking-widest">Preforma / Marca</th>
                  <th className="py-4 px-6 text-[9px] font-black text-slate-400 uppercase tracking-widest">Cliente</th>
                  <th className="py-4 px-6 text-[9px] font-black text-slate-400 uppercase tracking-widest">Especificações</th>
                  <th className="py-4 px-6 text-[9px] font-black text-slate-400 uppercase tracking-widest text-right">Qtd</th>
                  <th className="py-4 px-6 text-[9px] font-black text-slate-400 uppercase tracking-widest text-center">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-blue-50">
                {filteredRepasses.map((rep) => (
                  <tr key={rep.id} className="hover:bg-blue-50/30 transition-colors group">
                    <td className="py-4 px-6">
                      <div className={`inline-flex items-center px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest ${rep.isEmpty ? 'bg-red-50 text-red-500 border border-red-100' : 'bg-green-50 text-green-600 border border-green-100'}`}>
                        {rep.isEmpty ? (
                          <><AlertCircle size={10} className="mr-1.5" /> Vazia</>
                        ) : (
                          <><CheckCircle2 size={10} className="mr-1.5" /> Em Estoque</>
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      <p className="text-sm font-black text-blue-900 uppercase tracking-tighter">{rep.brand}</p>
                      <p className="text-[9px] text-slate-400 font-bold uppercase">{rep.grammage}g</p>
                    </td>
                    <td className="py-4 px-6">
                      <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest bg-slate-100 px-3 py-1 rounded-lg">
                        {rep.client}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center space-x-2">
                        <span className="w-3 h-3 rounded-full border border-slate-200" style={{ backgroundColor: rep.color === 'Cristal' ? '#fff' : rep.color === 'Verde' ? '#22c55e' : rep.color === 'Azul' ? '#3b82f6' : '#92400e' }}></span>
                        <span className="text-[10px] font-bold text-slate-600 uppercase">{rep.color}</span>
                      </div>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <span className={`text-sm font-black ${rep.isEmpty ? 'text-slate-300' : 'text-blue-600'}`}>
                        {rep.isEmpty ? '--' : rep.quantity.toLocaleString()}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-center">
                      <button 
                        onClick={() => deleteRepasse(rep.id)}
                        className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      <div className="text-center mt-8">
        <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.4em] flex items-center justify-center">
           Nexpet Inventory System • Logistics Module
        </p>
      </div>
    </div>
  );
};

export default Repasses;
