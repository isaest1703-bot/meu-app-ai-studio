
import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { INITIAL_USERS, CODES } from '../constants';
import { ShieldCheck, User as UserIcon, Lock } from 'lucide-react';

interface LoginProps {
  onLogin: (user: User) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Procura o usuário na lista ou valida pelo código universal
    const userInList = INITIAL_USERS.find(u => u.name.toLowerCase() === name.toLowerCase());
    
    let role: UserRole | null = null;
    if (code === CODES.ADM) role = UserRole.ADMIN;
    else if (code === CODES.OPERATOR) role = UserRole.OPERATOR;
    else if (code === CODES.ASSISTANT) role = UserRole.ASSISTANT;

    if (role) {
      const finalUser: User = userInList || {
        id: Math.random().toString(36).substr(2, 9),
        name: name,
        role: role,
        code: code,
        position: role === UserRole.ADMIN ? 'ADM' : role === UserRole.OPERATOR ? 'Operador' : 'Auxiliar'
      };
      onLogin(finalUser);
    } else {
      setError('Código de acesso inválido para este colaborador.');
    }
  };

  return (
    <div className="min-h-screen bg-blue-600 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8 space-y-8">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl mb-4">
            <ShieldCheck size={40} />
          </div>
          <h1 className="text-3xl font-black text-blue-900 tracking-tighter">Nexpet</h1>
          <p className="text-blue-400 text-xs font-bold uppercase tracking-widest mt-1">Industrial Manager</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Colaborador</label>
            <div className="relative">
              <input
                type="text"
                placeholder="Nome Completo"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-4 bg-blue-50 border-none rounded-2xl text-blue-900 focus:ring-2 focus:ring-blue-200 outline-none pl-12 font-bold"
                required
              />
              <UserIcon className="absolute left-4 top-4 text-blue-300" size={20} />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase ml-1">Código de Acesso</label>
            <div className="relative">
              <input
                type="password"
                placeholder="CÓDIGO"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="w-full px-4 py-4 bg-blue-50 border-none rounded-2xl text-blue-900 focus:ring-2 focus:ring-blue-200 outline-none pl-12 font-black tracking-widest"
                required
              />
              <Lock className="absolute left-4 top-4 text-blue-300" size={20} />
            </div>
          </div>

          {error && <p className="text-red-500 text-[10px] font-black text-center uppercase tracking-tighter">{error}</p>}

          <button
            type="submit"
            className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-lg shadow-blue-100 transition-all active:scale-95"
          >
            Entrar no Sistema
          </button>
        </form>
      </div>
      
      <p className="mt-8 text-blue-200 text-[10px] font-bold opacity-60">NEXPET V3.0 • 2024</p>
    </div>
  );
};

export default Login;
