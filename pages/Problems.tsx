
import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { MessageSquareWarning, Plus, Camera, Send, X, Clock, CheckCircle2, ShieldAlert } from 'lucide-react';

const ProblemsReport: React.FC<{ user: User }> = ({ user }) => {
  const [reports, setReports] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [text, setText] = useState('');
  const [photo, setPhoto] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const isAdmin = user.role === UserRole.ADMIN;

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPhoto(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newReport = {
      id: Date.now(),
      user: user.name,
      text,
      photo,
      date: new Date().toLocaleString('pt-BR'),
      status: 'Pendente'
    };
    setReports([newReport, ...reports]);
    setText('');
    setPhoto(null);
    setShowForm(false);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="space-y-6 pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-blue-900">Relatar Problema</h1>
          <p className="text-blue-400 text-[10px] font-black uppercase tracking-widest">Canal Direto • Feedback de Fábrica</p>
        </div>
        <button 
          onClick={() => setShowForm(true)}
          className="bg-red-500 text-white p-4 rounded-2xl shadow-lg shadow-red-200 active:scale-95 transition-all"
        >
          <Plus size={24} />
        </button>
      </div>

      {submitted && (
        <div className="bg-green-500 text-white p-4 rounded-2xl flex items-center justify-center animate-bounce shadow-lg">
          <CheckCircle2 size={20} className="mr-2" />
          <span className="text-xs font-black uppercase">Relato enviado com sucesso aos administradores!</span>
        </div>
      )}

      {showForm && (
        <div className="fixed inset-0 z-50 bg-blue-900/60 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white w-full max-w-lg rounded-[40px] p-8 shadow-2xl animate-scaleIn">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center text-red-500">
                <MessageSquareWarning size={24} className="mr-3" />
                <h2 className="text-xl font-black uppercase tracking-tight">Novo Relato</h2>
              </div>
              <button onClick={() => setShowForm(false)} className="p-2 text-slate-300 hover:text-red-500"><X size={24}/></button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="bg-amber-50 p-4 rounded-2xl border border-amber-100 flex items-start mb-4">
                <ShieldAlert size={16} className="text-amber-500 mr-2 shrink-0 mt-0.5" />
                <p className="text-[10px] text-amber-700 font-bold leading-tight">
                  Este relato será enviado de forma privada para a diretoria. Use para sugestões, faltas de material ou conflitos.
                </p>
              </div>

              <textarea 
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="w-full bg-blue-50 p-5 rounded-3xl border-none h-40 resize-none font-bold text-sm text-blue-900 focus:ring-2 focus:ring-blue-100 outline-none"
                placeholder="Descreva o problema detalhadamente..."
                required
              ></textarea>
              
              {photo && (
                <div className="relative w-full h-32 bg-slate-100 rounded-3xl overflow-hidden border border-blue-50">
                  <img src={photo} alt="Preview" className="w-full h-full object-cover" />
                  <button type="button" onClick={() => setPhoto(null)} className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-xl shadow-md">
                    <X size={14} />
                  </button>
                </div>
              )}

              <div className="flex space-x-3">
                <label className="flex-1 py-4 bg-blue-50 text-blue-600 rounded-2xl font-black uppercase text-[10px] flex items-center justify-center cursor-pointer hover:bg-blue-100 transition-colors">
                  <Camera size={20} className="mr-2" /> Anexar Foto
                  <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                </label>
                <button type="submit" className="flex-2 py-4 bg-red-500 text-white rounded-2xl font-black uppercase text-[10px] flex items-center justify-center shadow-lg shadow-red-100 active:scale-95 transition-all">
                  <Send size={18} className="mr-2" /> Enviar Relato
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* LISTAGEM - APENAS PARA ADMINISTRADORES */}
      {isAdmin ? (
        <div className="space-y-4">
          <div className="flex items-center space-x-2 text-blue-400 mb-2">
            <ShieldAlert size={14} />
            <span className="text-[10px] font-black uppercase tracking-widest">Visão Restrita: Painel de Gerenciamento de Crises</span>
          </div>
          {reports.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-[40px] border border-dashed border-blue-100">
              <MessageSquareWarning size={48} className="mx-auto text-blue-50 mb-4" />
              <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">Sem relatos pendentes no momento</p>
            </div>
          ) : (
            reports.map(report => (
              <div key={report.id} className="bg-white p-6 rounded-[32px] shadow-sm border border-blue-50 space-y-4 animate-slideIn">
                <div className="flex justify-between items-start">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-red-50 text-red-500 rounded-xl flex items-center justify-center mr-3 font-black text-lg">
                      {report.user.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-black text-blue-900 uppercase tracking-tight">{report.user}</h4>
                      <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{report.date}</p>
                    </div>
                  </div>
                  <div className={`flex items-center space-x-1 px-3 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${report.status === 'Resolvido' ? 'bg-green-50 text-green-600 border border-green-100' : 'bg-amber-50 text-amber-600 border border-amber-100 animate-pulse'}`}>
                    {report.status === 'Resolvido' ? <CheckCircle2 size={12}/> : <Clock size={12}/>}
                    <span>{report.status}</span>
                  </div>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <p className="text-sm text-slate-600 italic font-medium leading-relaxed">"{report.text}"</p>
                </div>
                {report.photo && (
                  <img src={report.photo} alt="Evidência" className="w-full h-48 object-cover rounded-[28px] shadow-sm border border-blue-50" />
                )}
                {report.status !== 'Resolvido' && (
                  <button 
                    onClick={() => setReports(reports.map(r => r.id === report.id ? {...r, status: 'Resolvido'} : r))}
                    className="w-full py-3 text-[10px] font-black text-blue-600 bg-blue-50 border border-blue-100 rounded-xl uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all"
                  >
                    Marcar como resolvido
                  </button>
                )}
              </div>
            ))
          )}
        </div>
      ) : (
        <div className="bg-white p-12 rounded-[40px] border border-blue-50 text-center space-y-4 shadow-sm">
           <div className="w-20 h-20 bg-blue-50 text-blue-400 rounded-full flex items-center justify-center mx-auto">
              <MessageSquareWarning size={40} />
           </div>
           <h3 className="text-blue-900 font-black text-lg uppercase tracking-tight">Canal de Ouvidoria Privado</h3>
           <p className="text-slate-500 text-sm max-w-xs mx-auto leading-relaxed font-medium">
             Utilize o botão superior para enviar seu relato diretamente para a diretoria. 
             Sua privacidade é garantida e os relatos não são públicos.
           </p>
        </div>
      )}
      
      <div className="text-center">
        <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.4em] flex items-center justify-center">
           Nexpet Internal Ethics Compliance • Private Communication
        </p>
      </div>
    </div>
  );
};

export default ProblemsReport;
