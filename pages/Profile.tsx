
import React, { useState } from 'react';
import { User } from '../types';
import { Camera, User as UserIcon, Calendar, Briefcase, FileText, Save } from 'lucide-react';

const ProfilePage: React.FC<{ user: User, onUpdate: (u: User) => void }> = ({ user, onUpdate }) => {
  const [photo, setPhoto] = useState(user.photo);
  const [formData, setFormData] = useState({
    birthday: user.birthday || '',
    startDate: user.startDate || '',
  });

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setPhoto(base64);
        onUpdate({ ...user, photo: base64 });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    onUpdate({ ...user, ...formData, photo });
    alert('Perfil atualizado com sucesso!');
  };

  return (
    <div className="max-w-md mx-auto space-y-6 pb-20">
      <header className="bg-blue-600 -mx-4 -mt-4 p-8 text-center text-white rounded-b-3xl shadow-lg">
        <div className="relative inline-block">
          <div className="w-32 h-32 bg-white rounded-full mx-auto border-4 border-blue-400 overflow-hidden flex items-center justify-center text-blue-200">
            {photo ? <img src={photo} className="w-full h-full object-cover" /> : <UserIcon size={64} />}
          </div>
          <label className="absolute bottom-0 right-0 p-3 bg-blue-500 rounded-full border-4 border-blue-600 text-white cursor-pointer active:scale-90 transition-transform">
            <Camera size={20} />
            <input type="file" className="hidden" accept="image/*" onChange={handlePhotoChange} />
          </label>
        </div>
        <h2 className="mt-4 text-2xl font-black">{user.name}</h2>
        <span className="bg-blue-800/40 px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">{user.role}</span>
      </header>

      <section className="bg-white rounded-3xl shadow-sm border border-blue-50 p-6 space-y-6">
        <div className="flex items-center space-x-4">
          <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
            <Briefcase size={20} />
          </div>
          <div className="flex-1">
            <p className="text-[10px] text-slate-400 font-bold uppercase">Cargo</p>
            <p className="font-bold text-slate-700">{user.position || 'Operador Industrial'}</p>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
            <Calendar size={20} />
          </div>
          <div className="flex-1">
            <p className="text-[10px] text-slate-400 font-bold uppercase">Aniversário</p>
            <input 
              type="date" 
              value={formData.birthday} 
              onChange={e => setFormData({...formData, birthday: e.target.value})} 
              className="w-full bg-blue-50 p-2 rounded-lg border-none text-sm font-bold" 
            />
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
            <Calendar size={20} />
          </div>
          <div className="flex-1">
            <p className="text-[10px] text-slate-400 font-bold uppercase">Data de Início</p>
            <input 
              type="date" 
              value={formData.startDate} 
              onChange={e => setFormData({...formData, startDate: e.target.value})} 
              className="w-full bg-blue-50 p-2 rounded-lg border-none text-sm font-bold" 
            />
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
            <FileText size={20} />
          </div>
          <div className="flex-1">
            <p className="text-[10px] text-slate-400 font-bold uppercase">Currículo / Documentos</p>
            <label className="text-xs font-black text-blue-600 underline cursor-pointer">
              {user.curriculum ? 'SUBSTITUIR ARQUIVO' : 'ANEXAR ARQUIVO'}
              <input type="file" className="hidden" />
            </label>
          </div>
        </div>
      </section>

      <button onClick={handleSave} className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-lg shadow-blue-100 active:scale-[0.98] transition-all flex items-center justify-center">
        <Save size={18} className="mr-2"/> Salvar Alterações
      </button>
    </div>
  );
};

export default ProfilePage;
