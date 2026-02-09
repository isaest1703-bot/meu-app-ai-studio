
import React from 'react';
import { User, UserRole } from '../types';
import { TrendingUp, Calendar, AlertCircle, FileText, MessageSquareWarning, PackageSearch, TriangleAlert } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Dashboard: React.FC<{ user: User }> = ({ user }) => {
  const navigate = useNavigate();
  if (user.role === UserRole.ASSISTANT) return null;

  const isAdmin = user.role === UserRole.ADMIN;

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-black text-blue-900">Olá, {user.name}</h1>
        <p className="text-slate-400 text-sm font-medium">Controle Industrial Ativo</p>
      </header>

      {isAdmin && (
        <div 
          onClick={() => navigate('/stock')}
          className="bg-red-50 p-5 rounded-3xl border border-red-100 flex items-center gap-4 cursor-pointer hover:bg-red-100 transition-colors"
        >
          <div className="w-12 h-12 bg-white text-red-500 rounded-2xl flex items-center justify-center shadow-sm">
            <TriangleAlert size={24} />
          </div>
          <div>
            <h4 className="text-[11px] font-black text-red-900 uppercase">Alertas de Reposição</h4>
            <p className="text-[10px] text-red-600 font-bold">Verifique o estoque para itens em falta.</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-5 rounded-3xl shadow-sm border border-blue-50">
          <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-4 shadow-inner">
            <TrendingUp size={20} />
          </div>
          <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">Hoje</p>
          <h3 className="text-2xl font-black text-blue-900">15.240</h3>
        </div>

        <div className="bg-white p-5 rounded-3xl shadow-sm border border-blue-50">
          <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-4 shadow-inner">
            <Calendar size={20} />
          </div>
          <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">Semana</p>
          <h3 className="text-2xl font-black text-blue-900">81.040</h3>
        </div>

        <div onClick={() => navigate('/orders')} className="bg-white p-5 rounded-3xl shadow-sm border border-blue-50 cursor-pointer active:scale-95 transition-transform">
          <div className="w-10 h-10 bg-blue-50 text-blue-500 rounded-xl flex items-center justify-center mb-4 shadow-inner">
            <FileText size={20} />
          </div>
          <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">Vendas</p>
          <h3 className="text-2xl font-black text-blue-900">12</h3>
        </div>

        <div onClick={() => navigate('/stock')} className="bg-white p-5 rounded-3xl shadow-sm border border-blue-50 cursor-pointer active:scale-95 transition-transform">
          <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-4 shadow-inner">
            <PackageSearch size={20} />
          </div>
          <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1">Inventário</p>
          <h3 className="text-2xl font-black text-blue-900">Estoque</h3>
        </div>
      </div>

      <div className="bg-blue-600 p-6 rounded-3xl text-white shadow-xl shadow-blue-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500 rounded-full -mr-10 -mt-10 blur-3xl opacity-30"></div>
        <h4 className="font-black text-xs uppercase tracking-[0.2em] mb-4 opacity-80">Meta Global de Produção</h4>
        <div className="w-full bg-blue-800 h-4 rounded-full overflow-hidden border border-blue-700 shadow-inner">
          <div className="bg-green-400 h-full w-[75%] rounded-full shadow-lg"></div>
        </div>
        <div className="flex justify-between mt-3">
          <span className="text-[9px] font-black uppercase tracking-widest">75% Concluído</span>
          <span className="text-[9px] font-black uppercase tracking-widest">Meta: 20.000 un</span>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
