
import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { Bell, Plus, X, Send, Megaphone, Clock } from 'lucide-react';

const NotificationCenter: React.FC<{ user: User }> = ({ user }) => {
  const [notifs, setNotifs] = useState<any[]>([
    { id: 1, title: 'Reunião Geral', body: 'Reunião de segurança amanhã às 08h.', date: 'Há 2 horas', priority: 'high' }
  ]);
  const [showForm, setShowForm] = useState(false);
  const [newNotif, setNewNotif] = useState({ title: '', body: '' });

  const isAdmin = user.role === UserRole.ADMIN;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setNotifs([{ id: Date.now(), ...newNotif, date: 'Agora', priority: 'normal' }, ...notifs]);
    setNewNotif({ title: '', body: '' });
    setShowForm(false);
  };

  return (
    <div className="space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-blue-900">Mural de Avisos</h1>
          <p className="text-slate-500 text-sm">Notificações da fábrica</p>
        </div>
        {isAdmin && (
          <button 
            onClick={() => setShowForm(true)}
            className="bg-blue-600 text-white p-4 rounded-2xl shadow-lg active:scale-95 transition-all"
          >
            <Plus size={24} />
          </button>
        )}
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 bg-blue-900/60 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white w-full max-w-lg rounded-3xl p-6 shadow-2xl animate-scaleIn">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-blue-900">Novo Aviso</h2>
              <button onClick={() => setShowForm(false)} className="p-2 text-slate-400"><X size={24}/></button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <input 
                type="text" 
                value={newNotif.title}
                onChange={(e) => setNewNotif({...newNotif, title: e.target.value})}
                placeholder="Título"
                className="w-full bg-blue-50 p-3 rounded-xl border-none font-bold"
                required
              />
              <textarea 
                value={newNotif.body}
                onChange={(e) => setNewNotif({...newNotif, body: e.target.value})}
                className="w-full bg-blue-50 p-4 rounded-2xl border-none h-32 resize-none"
                placeholder="Conteúdo da notificação..."
                required
              ></textarea>
              <button type="submit" className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold flex items-center justify-center">
                <Send size={18} className="mr-2" /> Disparar Aviso
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {notifs.map(n => (
          <div key={n.id} className={`bg-white p-6 rounded-3xl shadow-sm border-l-8 ${n.priority === 'high' ? 'border-red-500' : 'border-blue-500'}`}>
            <div className="flex justify-between items-start mb-2">
              <div className="flex items-center text-blue-600 bg-blue-50 px-3 py-1 rounded-full space-x-2">
                <Megaphone size={14} />
                <span className="text-[10px] font-black uppercase tracking-widest">Informativo</span>
              </div>
              <div className="flex items-center text-slate-400 space-x-1">
                <Clock size={12} />
                <span className="text-[10px] font-bold">{n.date}</span>
              </div>
            </div>
            <h4 className="text-lg font-black text-blue-900 mb-1">{n.title}</h4>
            <p className="text-sm text-slate-600 leading-relaxed">{n.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NotificationCenter;
