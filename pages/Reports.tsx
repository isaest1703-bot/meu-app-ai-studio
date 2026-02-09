
import React, { useState, useMemo } from 'react';
import { User, UserRole } from '../types';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, Cell, LineChart, Line, PieChart, Pie, Legend,
  AreaChart, Area
} from 'recharts';
import { 
  FileText, Download, TrendingUp, CheckCircle2, 
  Activity, Users, FileSpreadsheet, Calendar,
  ArrowUpRight, ArrowDownRight, Package, Scale, Cpu
} from 'lucide-react';

const Reports: React.FC<{ user: User }> = ({ user }) => {
  const [dateRange, setDateRange] = useState('month');

  // Mock Data para Gráficos
  const productionData = [
    { day: '01', total: 45000 }, { day: '05', total: 52000 }, { day: '10', total: 48000 },
    { day: '15', total: 61000 }, { day: '20', total: 55000 }, { day: '25', total: 59000 },
    { day: '30', total: 63000 }
  ];

  const qualityData = [
    { name: 'Fundo Estufado', value: 45 },
    { name: 'Gate Torto', value: 30 },
    { name: 'Bocal Estourado', value: 15 },
    { name: 'Ok', value: 850 }
  ];

  const machineUptime = [
    { name: 'ESA 4000', uptime: 95 },
    { name: 'ESA 3000/2', uptime: 88 },
    { name: 'ESA 3000/3', uptime: 45 },
    { name: 'MP 2000', uptime: 92 }
  ];

  const orderStatusData = [
    { name: 'No chão', value: 12 },
    { name: 'Em produção', value: 8 },
    { name: 'Carregado', value: 25 }
  ];

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  const handleExport = (format: 'pdf' | 'excel') => {
    alert(`Preparando exportação em ${format.toUpperCase()}...`);
  };

  return (
    <div className="space-y-6 pb-20 animate-fadeIn">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-blue-900 tracking-tighter uppercase leading-none">Inteligência de Dados</h1>
          <p className="text-blue-400 text-[10px] font-black uppercase tracking-[0.3em] mt-2">Nexpet Analytics & Reports</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => handleExport('pdf')} className="bg-white text-red-500 p-3.5 rounded-2xl border border-blue-50 shadow-sm hover:shadow-md transition-all">
            <Download size={20} />
          </button>
          <button onClick={() => handleExport('excel')} className="bg-white text-green-600 p-3.5 rounded-2xl border border-blue-50 shadow-sm hover:shadow-md transition-all">
            <FileSpreadsheet size={20} />
          </button>
        </div>
      </div>

      {/* Filtros e Resumo */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-[35px] border border-blue-50 shadow-sm">
          <div className="flex items-center gap-3 text-blue-400 mb-2">
            <TrendingUp size={16} />
            <span className="text-[10px] font-black uppercase tracking-widest">Produção Mensal</span>
          </div>
          <h3 className="text-2xl font-black text-blue-900">1.250.400</h3>
          <div className="flex items-center text-green-500 text-[10px] font-bold mt-1">
            <ArrowUpRight size={12} className="mr-1" /> +12% vs mês anterior
          </div>
        </div>
        <div className="bg-white p-6 rounded-[35px] border border-blue-50 shadow-sm">
          <div className="flex items-center gap-3 text-red-400 mb-2">
            <Activity size={16} />
            <span className="text-[10px] font-black uppercase tracking-widest">Taxa de Perda</span>
          </div>
          <h3 className="text-2xl font-black text-blue-900">2.4%</h3>
          <div className="flex items-center text-red-500 text-[10px] font-bold mt-1">
            <ArrowDownRight size={12} className="mr-1" /> +0.5% vs meta
          </div>
        </div>
        <div className="bg-white p-6 rounded-[35px] border border-blue-50 shadow-sm">
          <div className="flex items-center gap-3 text-green-500 mb-2">
            <Cpu size={16} />
            <span className="text-[10px] font-black uppercase tracking-widest">Eficiência Geral (OEE)</span>
          </div>
          <h3 className="text-2xl font-black text-blue-900">82%</h3>
          <div className="flex items-center text-blue-400 text-[10px] font-bold mt-1">
            Estável na média
          </div>
        </div>
        <div className="bg-white p-6 rounded-[35px] border border-blue-50 shadow-sm">
          <div className="flex items-center gap-3 text-blue-400 mb-2">
            <Users size={16} />
            <span className="text-[10px] font-black uppercase tracking-widest">Quadro Ativo</span>
          </div>
          <h3 className="text-2xl font-black text-blue-900">16</h3>
          <div className="flex items-center text-slate-400 text-[10px] font-bold mt-1">
            Colaboradores
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Gráfico de Produção */}
        <section className="bg-white p-8 rounded-[45px] border border-blue-50 shadow-sm">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-[12px] font-black text-blue-900 uppercase tracking-widest">Evolução de Produção</h3>
            <select value={dateRange} onChange={e => setDateRange(e.target.value)} className="bg-blue-50 p-2 rounded-xl text-[10px] font-black border-none outline-none">
              <option value="week">Última Semana</option>
              <option value="month">Último Mês</option>
            </select>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={productionData}>
                <defs>
                  <linearGradient id="colorProd" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#64748b'}} />
                <YAxis hide />
                <Tooltip contentStyle={{borderRadius: '20px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)'}} />
                <Area type="monotone" dataKey="total" stroke="#3b82f6" strokeWidth={4} fillOpacity={1} fill="url(#colorProd)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Distribuição de Qualidade */}
        <section className="bg-white p-8 rounded-[45px] border border-blue-50 shadow-sm">
          <h3 className="text-[12px] font-black text-blue-900 uppercase tracking-widest mb-8">Indicadores de Qualidade</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={qualityData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {qualityData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{borderRadius: '20px', border: 'none'}} />
                <Legend iconType="circle" wrapperStyle={{paddingTop: '20px', fontSize: '10px', fontWeight: 'bold'}} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Uptime de Máquinas */}
        <section className="bg-white p-8 rounded-[45px] border border-blue-50 shadow-sm">
          <h3 className="text-[12px] font-black text-blue-900 uppercase tracking-widest mb-8">Disponibilidade de Equipamentos (%)</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={machineUptime} layout="vertical">
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fontSize: 9, fontWeight: 'black', fill: '#1e3a8a'}} width={80} />
                <Tooltip contentStyle={{borderRadius: '20px'}} />
                <Bar dataKey="uptime" radius={[0, 10, 10, 0]} barSize={20}>
                  {machineUptime.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.uptime < 60 ? '#ef4444' : entry.uptime < 90 ? '#f59e0b' : '#22c55e'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Status de Pedidos */}
        <section className="bg-white p-8 rounded-[45px] border border-blue-50 shadow-sm">
          <h3 className="text-[12px] font-black text-blue-900 uppercase tracking-widest mb-8">Status do Funil de Vendas</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={orderStatusData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#64748b'}} />
                <YAxis axisLine={false} tickLine={false} hide />
                <Tooltip cursor={{fill: '#f8fafc'}} />
                <Bar dataKey="value" radius={[10, 10, 0, 0]} barSize={40} fill="#3b82f6">
                  {orderStatusData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      <footer className="text-center pt-12 border-t border-blue-50">
        <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.4em] flex items-center justify-center gap-2">
           <Scale size={14} /> Nexpet Business Intelligence • Accurate Data Control • {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
};

export default Reports;
