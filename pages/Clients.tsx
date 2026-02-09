
import React, { useState } from 'react';
import { User, Client } from '../types';
import { Users, Plus, Trash2, Edit2, Phone, Package, X, Save } from 'lucide-react';
import { CLIENT_LIST } from '../constants';

const ClientsList: React.FC = () => {
  const [clients, setClients] = useState<Client[]>(
    CLIENT_LIST.map((name, i) => ({
      id: String(i),
      name,
      bottlesRequested: ['2L Cristal'],
      preformName: 'Resil 32g',
      contact: '(19) 9999-9999'
    }))
  );
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Partial<Client>>({
    name: '',
    preformName: '',
    contact: '',
    bottlesRequested: []
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      setClients(clients.map(c => c.id === editingId ? { ...c, ...formData } as Client : c));
    } else {
      const newClient: Client = {
        id: Math.random().toString(36).substr(2, 9),
        bottlesRequested: [],
        ...(formData as Client)
      };
      setClients([...clients, newClient]);
    }
    setShowForm(false);
    setEditingId(null);
  };

  const editClient = (client: Client) => {
    setFormData(client);
    setEditingId(client.id);
    setShowForm(true);
  };

  const deleteClient = (id: string) => {
    if (confirm('Deseja excluir este cliente?')) {
      setClients(clients.filter(c => c.id !== id));
    }
  };

  return (
    <div className="space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-blue-900">Clientes</h1>
          <p className="text-slate-500 text-sm">Gestão da carteira de pedidos</p>
        </div>
        <button 
          onClick={() => {
            setFormData({ name: '', preformName: '', contact: '', bottlesRequested: [] });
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
          <div className="bg-white w-full max-w-lg rounded-3xl p-6 shadow-2xl animate-scaleIn">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-blue-900">{editingId ? 'Editar' : 'Novo'} Cliente</h2>
              <button onClick={() => setShowForm(false)} className="p-2 text-slate-400"><X size={24}/></button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Nome da Empresa</label>
                <input type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full bg-blue-50 p-3 rounded-xl border-none" required />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Preforma Utilizada</label>
                <input type="text" value={formData.preformName} onChange={(e) => setFormData({...formData, preformName: e.target.value})} className="w-full bg-blue-50 p-3 rounded-xl border-none" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Garrafas que solicita soprar</label>
                <input 
                  type="text" 
                  placeholder="Ex: 2L Cristal, 510ml Azul"
                  value={formData.bottlesRequested?.join(', ')} 
                  onChange={(e) => setFormData({...formData, bottlesRequested: e.target.value.split(',').map(s => s.trim())})} 
                  className="w-full bg-blue-50 p-3 rounded-xl border-none" 
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase">Contato (WhatsApp)</label>
                <input type="text" value={formData.contact} onChange={(e) => setFormData({...formData, contact: e.target.value})} className="w-full bg-blue-50 p-3 rounded-xl border-none" />
              </div>
              <button type="submit" className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-lg mt-4">
                <Save size={18} className="inline mr-2"/> {editingId ? 'Atualizar' : 'Salvar'}
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {clients.map(client => (
          <div key={client.id} className="bg-white p-5 rounded-3xl shadow-sm border border-blue-50 flex flex-col space-y-4">
            <div className="flex justify-between items-start">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mr-3 font-black">
                  {client.name.charAt(0)}
                </div>
                <h4 className="font-bold text-blue-900 text-lg">{client.name}</h4>
              </div>
              <div className="flex space-x-1">
                <button onClick={() => editClient(client)} className="p-2 text-blue-400 bg-blue-50 rounded-lg"><Edit2 size={16}/></button>
                <button onClick={() => deleteClient(client.id)} className="p-2 text-red-400 bg-red-50 rounded-lg"><Trash2 size={16}/></button>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center text-slate-500 text-xs font-bold">
                <Package size={14} className="mr-1 text-blue-400" /> {client.preformName}
              </div>
              <div className="flex items-center text-slate-500 text-xs font-bold">
                <Phone size={14} className="mr-1 text-green-400" /> {client.contact}
              </div>
              <div className="flex flex-wrap gap-1 pt-2">
                {client.bottlesRequested.map(b => (
                  <span key={b} className="text-[8px] px-2 py-0.5 bg-blue-50 text-blue-600 rounded-full font-black uppercase border border-blue-100">{b}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ClientsList;
