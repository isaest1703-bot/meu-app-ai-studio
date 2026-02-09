
import React, { useState } from 'react';
import { Order } from '../types';
import { FileText, Plus, Trash2, CheckCircle, Clock, MapPin, X, Save, Edit2 } from 'lucide-react';
import { CLIENT_LIST } from '../constants';

const OrdersList: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const [formData, setFormData] = useState<Partial<Order>>({
    client: CLIENT_LIST[0],
    bottleType: '2L Cristal',
    quantityPallets: 1,
    loads: 1,
    totalBottles: 1120,
    status: 'No chão',
    location: 'No chão'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      setOrders(orders.map(o => o.id === editingId ? { ...o, ...formData } as Order : o));
    } else {
      const newOrder: Order = {
        id: Math.random().toString(36).substr(2, 9),
        ...(formData as Order)
      };
      setOrders([newOrder, ...orders]);
    }
    setShowForm(false);
    setEditingId(null);
  };

  const deleteOrder = (id: string) => {
    if (confirm('Deseja excluir este pedido?')) {
      setOrders(orders.filter(o => o.id !== id));
    }
  };

  return (
    <div className="space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-blue-900">Pedidos</h1>
          <p className="text-slate-500 text-sm">Acompanhamento de entregas</p>
        </div>
        <button 
          onClick={() => {
            setFormData({ client: CLIENT_LIST[0], bottleType: '2L Cristal', quantityPallets: 1, loads: 1, totalBottles: 1120, status: 'No chão', location: 'No chão' });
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
          <div className="bg-white w-full max-w-lg rounded-3xl p-6 shadow-2xl animate-scaleIn overflow-y-auto max-h-[90vh]">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-blue-900">{editingId ? 'Editar' : 'Novo'} Pedido</h2>
              <button onClick={() => setShowForm(false)} className="p-2 text-slate-400"><X size={24}/></button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Cliente</label>
                <select 
                  value={formData.client}
                  onChange={(e) => setFormData({...formData, client: e.target.value})}
                  className="w-full bg-blue-50 p-3 rounded-xl border-none"
                >
                  {CLIENT_LIST.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase">Garrafa</label>
                  <input type="text" value={formData.bottleType} onChange={(e) => setFormData({...formData, bottleType: e.target.value})} className="w-full bg-blue-50 p-3 rounded-xl border-none" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase">Qtd Pallets</label>
                  <input type="number" value={formData.quantityPallets} onChange={(e) => setFormData({...formData, quantityPallets: Number(e.target.value)})} className="w-full bg-blue-50 p-3 rounded-xl border-none" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase">Cargas</label>
                  <input type="number" value={formData.loads} onChange={(e) => setFormData({...formData, loads: Number(e.target.value)})} className="w-full bg-blue-50 p-3 rounded-xl border-none" />
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase">Total Garrafas</label>
                  <input type="number" value={formData.totalBottles} onChange={(e) => setFormData({...formData, totalBottles: Number(e.target.value)})} className="w-full bg-blue-50 p-3 rounded-xl border-none" />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Status</label>
                <select value={formData.status} onChange={(e) => setFormData({...formData, status: e.target.value as any})} className="w-full bg-blue-50 p-3 rounded-xl border-none">
                  <option value="No chão">No chão</option>
                  <option value="Em produção">Em produção</option>
                  <option value="Carregado">Carregado</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Localização</label>
                <input type="text" value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})} className="w-full bg-blue-50 p-3 rounded-xl border-none" placeholder="Ex: No chão" />
              </div>
              <button type="submit" className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-lg mt-4">
                <Save size={18} className="inline mr-2"/> {editingId ? 'Atualizar' : 'Salvar'}
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {orders.map(order => (
          <div key={order.id} className="bg-white p-5 rounded-3xl shadow-sm border border-blue-50 space-y-3">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-bold text-blue-900">{order.client}</h4>
                <p className="text-xs text-slate-500">{order.bottleType}</p>
              </div>
              <div className={`px-3 py-1 rounded-full text-[8px] font-black uppercase flex items-center ${order.status === 'Carregado' ? 'bg-green-50 text-green-600' : order.status === 'Em produção' ? 'bg-blue-50 text-blue-600' : 'bg-slate-50 text-slate-600'}`}>
                {order.status === 'Carregado' ? <CheckCircle size={10} className="mr-1"/> : <Clock size={10} className="mr-1"/>}
                {order.status}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-500 font-bold uppercase">
              <div className="flex items-center"><FileText size={12} className="mr-1 text-blue-300"/> {order.quantityPallets} Pallets</div>
              <div className="flex items-center"><FileText size={12} className="mr-1 text-blue-300"/> {order.loads} Cargas</div>
              <div className="flex items-center"><FileText size={12} className="mr-1 text-blue-300"/> {order.totalBottles} Garr.</div>
              <div className="flex items-center"><MapPin size={12} className="mr-1 text-blue-300"/> {order.location}</div>
            </div>
            <div className="flex justify-end space-x-2 pt-2 border-t border-blue-50">
               <button onClick={() => { setFormData(order); setEditingId(order.id); setShowForm(true); }} className="p-2 bg-blue-50 text-blue-600 rounded-lg"><Edit2 size={14}/></button>
               <button onClick={() => deleteOrder(order.id)} className="p-2 bg-red-50 text-red-500 rounded-lg"><Trash2 size={14}/></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrdersList;
