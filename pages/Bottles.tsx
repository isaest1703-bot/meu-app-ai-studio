
import React, { useState } from 'react';
import { User, UserRole, BottleType } from '../types';
import { Package, Plus, Camera, Search, Trash2, Edit2, X, Save } from 'lucide-react';

const BottleCatalog: React.FC<{ user: User }> = ({ user }) => {
  const [bottles, setBottles] = useState<BottleType[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const isAdmin = user.role === UserRole.ADMIN;

  const [formData, setFormData] = useState<Partial<BottleType>>({
    name: '',
    ml: 2000,
    perBundle: 140,
    perRow1: 14,
    perRow2: 14,
    totalRows: 10,
    bundlesPerPallet: 8,
    packagingLocation: 'Chapa',
    bundleNumber: '',
    photo: undefined
  });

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
    if (editingId) {
      setBottles(bottles.map(b => b.id === editingId ? { ...b, ...formData } as BottleType : b));
    } else {
      const newBottle: BottleType = {
        id: Math.random().toString(36).substr(2, 9),
        ...(formData as BottleType)
      };
      setBottles([...bottles, newBottle]);
    }
    setShowForm(false);
    setEditingId(null);
  };

  const editBottle = (bottle: BottleType) => {
    setFormData(bottle);
    setEditingId(bottle.id);
    setShowForm(true);
  };

  const deleteBottle = (id: string) => {
    if (confirm('Deseja excluir este molde de garrafa do catálogo?')) {
      setBottles(bottles.filter(b => b.id !== id));
    }
  };

  return (
    <div className="space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-blue-900">Garrafas</h1>
          <p className="text-slate-500 text-sm">Catálogo técnico de moldes</p>
        </div>
        {isAdmin && (
          <button 
            onClick={() => {
              setFormData({ name: '', ml: 2000, perBundle: 140, perRow1: 14, perRow2: 14, totalRows: 10, bundlesPerPallet: 8, packagingLocation: 'Chapa', bundleNumber: '' });
              setEditingId(null);
              setShowForm(true);
            }}
            className="bg-blue-600 text-white p-4 rounded-2xl shadow-lg active:scale-95 transition-all"
          >
            <Plus size={24} />
          </button>
        )}
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 bg-blue-900/60 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white w-full max-w-lg rounded-3xl p-6 shadow-2xl overflow-y-auto max-h-[90vh] animate-scaleIn">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-blue-900">{editingId ? 'Editar' : 'Cadastrar'} Garrafa</h2>
              <button onClick={() => setShowForm(false)} className="p-2 text-slate-400"><X size={24}/></button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <label className="w-full aspect-video bg-blue-50 rounded-2xl border-2 border-dashed border-blue-200 flex flex-col items-center justify-center text-blue-400 hover:text-blue-600 hover:border-blue-400 transition-all cursor-pointer overflow-hidden">
                {formData.photo ? (
                  <img src={formData.photo} alt="Garrafa" className="w-full h-full object-cover" />
                ) : (
                  <>
                    <Camera size={40} className="mb-2" />
                    <span className="text-xs font-bold uppercase">Anexar Foto</span>
                  </>
                )}
                <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
              </label>

              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Nome da Garrafa</label>
                  <input type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full bg-blue-50 p-3 rounded-xl border-none" required />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Volume (ml)</label>
                  <input type="number" value={formData.ml} onChange={(e) => setFormData({...formData, ml: Number(e.target.value)})} className="w-full bg-blue-50 p-3 rounded-xl border-none" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Garr. p/ Fardo</label>
                  <input type="number" value={formData.perBundle} onChange={(e) => setFormData({...formData, perBundle: Number(e.target.value)})} className="w-full bg-blue-50 p-3 rounded-xl border-none" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Garr. Fileira 1</label>
                  <input type="number" value={formData.perRow1} onChange={(e) => setFormData({...formData, perRow1: Number(e.target.value)})} className="w-full bg-blue-50 p-3 rounded-xl border-none" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Garr. Fileira 2</label>
                  <input type="number" value={formData.perRow2} onChange={(e) => setFormData({...formData, perRow2: Number(e.target.value)})} className="w-full bg-blue-50 p-3 rounded-xl border-none" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Fileiras Totais</label>
                  <input type="number" value={formData.totalRows} onChange={(e) => setFormData({...formData, totalRows: Number(e.target.value)})} className="w-full bg-blue-50 p-3 rounded-xl border-none" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Fardos p/ Palete</label>
                  <input type="number" value={formData.bundlesPerPallet} onChange={(e) => setFormData({...formData, bundlesPerPallet: Number(e.target.value)})} className="w-full bg-blue-50 p-3 rounded-xl border-none" />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-bold text-slate-500 mb-1 uppercase">Local Embalagem</label>
                  <select value={formData.packagingLocation} onChange={(e) => setFormData({...formData, packagingLocation: e.target.value as any})} className="w-full bg-blue-50 p-3 rounded-xl border-none">
                    <option value="Chapa">Chapa</option>
                    <option value="Mesa">Mesa</option>
                  </select>
                </div>
              </div>

              <button type="submit" className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-lg mt-4">
                <Save size={18} className="inline mr-2"/> {editingId ? 'Atualizar' : 'Salvar'}
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4">
        {bottles.map(bottle => (
          <div key={bottle.id} className="bg-white rounded-3xl p-5 shadow-sm border border-blue-50 flex space-x-4">
            <div className="w-24 h-24 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-200 shrink-0 overflow-hidden">
              {bottle.photo ? <img src={bottle.photo} className="w-full h-full object-cover" /> : <Package size={32} />}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-start">
                <h4 className="font-bold text-blue-900 truncate pr-4">{bottle.name}</h4>
                <div className="flex space-x-1 shrink-0">
                  <button onClick={() => editBottle(bottle)} className="p-1 text-blue-400 hover:text-blue-600"><Edit2 size={16}/></button>
                  <button onClick={() => deleteBottle(bottle.id)} className="p-1 text-red-400 hover:text-red-600"><Trash2 size={16}/></button>
                </div>
              </div>
              <p className="text-[10px] text-slate-400 font-black uppercase mb-2">{bottle.ml}ml • {bottle.packagingLocation}</p>
              
              <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[8px] text-slate-500 font-bold uppercase">
                <div className="flex justify-between"><span>P/ Fardo:</span> <span className="text-blue-600">{bottle.perBundle}</span></div>
                <div className="flex justify-between"><span>Fil 1:</span> <span className="text-blue-600">{bottle.perRow1}</span></div>
                <div className="flex justify-between"><span>Fil 2:</span> <span className="text-blue-600">{bottle.perRow2}</span></div>
                <div className="flex justify-between"><span>Fileiras:</span> <span className="text-blue-600">{bottle.totalRows}</span></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BottleCatalog;
