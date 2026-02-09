
import React, { useState, useMemo } from 'react';
import { User, UserRole } from '../types';
import { 
  Calendar as CalendarIcon, ChevronLeft, ChevronRight, 
  Printer, Info, Clock, CheckCircle2, 
  Scale, Lock, AlertCircle, Users, 
  Coffee, Sun, Moon, StickyNote, Search,
  TrendingUp, CalendarCheck, Landmark
} from 'lucide-react';
import { HOLIDAYS, INITIAL_USERS } from '../constants';

type DayStatus = 'FOLGA' | 'FÉRIAS' | 'FERIADO' | 'MANHÃ' | 'TARDE' | 'NOITE';

interface DayDetail {
  status: DayStatus;
  note?: string;
}

const WorkingDays: React.FC<{ user: User }> = ({ user }) => {
  const isAdmin = user.role === UserRole.ADMIN;
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedEmployeeId, setSelectedEmployeeId] = useState<string>(user.id);
  
  // Escala persistida por ID de funcionário e Data
  const [schedules, setSchedules] = useState<Record<string, Record<string, DayDetail>>>({});

  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const monthName = currentDate.toLocaleString('pt-BR', { month: 'long', year: 'numeric' });

  const currentEmployee = useMemo(() => {
    return INITIAL_USERS.find(u => u.id === selectedEmployeeId) || user;
  }, [selectedEmployeeId, user]);

  const getDayDetail = (dateKey: string, dayOfWeek: number): DayDetail => {
    if (HOLIDAYS.includes(dateKey)) return { status: 'FERIADO' };

    const empSchedule = schedules[selectedEmployeeId] || {};
    if (empSchedule[dateKey]) return empSchedule[dateKey];
    
    if (dayOfWeek === 0) return { status: 'FOLGA' };
    
    return { status: 'MANHÃ' };
  };

  const stats = useMemo(() => {
    let worked = 0;
    let off = 0;
    let vacation = 0;
    let holidays = 0;

    for (let i = 1; i <= daysInMonth; i++) {
      const dateObj = new Date(currentDate.getFullYear(), currentDate.getMonth(), i);
      const year = currentDate.getFullYear();
      const month = (currentDate.getMonth() + 1).toString().padStart(2, '0');
      const dayStr = i.toString().padStart(2, '0');
      const key = `${year}-${month}-${dayStr}`;
      
      const detail = getDayDetail(key, dateObj.getDay());
      if (['MANHÃ', 'TARDE', 'NOITE'].includes(detail.status)) worked++;
      else if (detail.status === 'FOLGA') off++;
      else if (detail.status === 'FÉRIAS') vacation++;
      else if (detail.status === 'FERIADO') holidays++;
    }

    return { worked, off, vacation, holidays, hours: worked * 8 };
  }, [currentDate, schedules, selectedEmployeeId]);

  const toggleDay = (day: number) => {
    // REGRAS DE ACESSO: Apenas Administradores podem editar escalas
    if (!isAdmin) return; 
    
    const year = currentDate.getFullYear();
    const month = (currentDate.getMonth() + 1).toString().padStart(2, '0');
    const dayStr = day.toString().padStart(2, '0');
    const key = `${year}-${month}-${dayStr}`;
    
    if (HOLIDAYS.includes(key)) return;
    
    const dateObj = new Date(year, currentDate.getMonth(), day);
    const detail = getDayDetail(key, dateObj.getDay());
    
    const states: DayStatus[] = ['MANHÃ', 'TARDE', 'NOITE', 'FOLGA', 'FÉRIAS'];
    const nextIndex = (states.indexOf(detail.status as any) + 1) % states.length;
    const nextStatus = states[nextIndex];
    
    setSchedules(prev => ({
      ...prev,
      [selectedEmployeeId]: {
        ...(prev[selectedEmployeeId] || {}),
        [key]: { ...detail, status: nextStatus }
      }
    }));
  };

  const handleAddNote = (day: number) => {
    // REGRAS DE ACESSO: Apenas Administradores podem adicionar notas
    if (!isAdmin) return;

    const note = prompt("Adicionar observação oficial para este dia:");
    if (note === null) return;

    const year = currentDate.getFullYear();
    const month = (currentDate.getMonth() + 1).toString().padStart(2, '0');
    const dayStr = day.toString().padStart(2, '0');
    const key = `${year}-${month}-${dayStr}`;

    setSchedules(prev => ({
      ...prev,
      [selectedEmployeeId]: {
        ...(prev[selectedEmployeeId] || {}),
        [key]: { ...getDayDetail(key, new Date(year, currentDate.getMonth(), day).getDay()), note }
      }
    }));
  };

  const getStatusStyle = (status: DayStatus) => {
    switch (status) {
      case 'FOLGA': return 'bg-amber-50 text-amber-600 border-amber-100';
      case 'FÉRIAS': return 'bg-blue-600 text-white border-blue-600';
      case 'FERIADO': return 'bg-red-50 text-red-600 border-red-100';
      case 'MANHÃ': return 'bg-green-50 text-green-600 border-green-100';
      case 'TARDE': return 'bg-orange-50 text-orange-600 border-orange-100';
      case 'NOITE': return 'bg-indigo-50 text-indigo-600 border-indigo-100';
      default: return 'bg-white text-blue-900 border-blue-50';
    }
  };

  const getStatusIcon = (status: DayStatus) => {
    switch (status) {
      case 'MANHÃ': return <Sun size={10} />;
      case 'TARDE': return <Coffee size={10} />;
      case 'NOITE': return <Moon size={10} />;
      case 'FERIADO': return <Landmark size={10} />;
      default: return null;
    }
  };

  const weekDays = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'];

  return (
    <div className="space-y-6 pb-20 animate-fadeIn max-w-6xl mx-auto">
      {/* Header e Seleção de Colaborador */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-blue-900 uppercase tracking-tighter leading-none">Gestão de Escalas</h1>
          <p className="text-blue-400 text-[10px] font-black uppercase tracking-[0.3em] mt-2">Nexpet Workforce Optimization</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative">
            <Users className="absolute left-4 top-3.5 text-blue-300" size={18} />
            <select 
              value={selectedEmployeeId}
              onChange={(e) => setSelectedEmployeeId(e.target.value)}
              className="pl-12 pr-10 py-3.5 bg-white border border-blue-100 rounded-2xl font-bold text-sm text-blue-900 shadow-sm focus:ring-4 focus:ring-blue-50 outline-none appearance-none min-w-[240px]"
            >
              {INITIAL_USERS.map(u => (
                <option key={u.id} value={u.id}>{u.name} ({u.role})</option>
              ))}
            </select>
          </div>
          <button className="flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-3.5 rounded-2xl font-black text-[10px] uppercase shadow-lg shadow-blue-100 hover:scale-105 active:scale-95 transition-all">
            <Printer size={16} /> Exportar Escala
          </button>
        </div>
      </div>

      {/* Grid Principal */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Painel de Estatísticas Lateral */}
        <div className="lg:col-span-1 space-y-4 order-2 lg:order-1">
          <section className="bg-white p-6 rounded-[35px] border border-blue-50 shadow-sm space-y-6">
            <div className="flex items-center gap-3 border-b border-blue-50 pb-4">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shadow-inner">
                <TrendingUp size={20} />
              </div>
              <h3 className="text-xs font-black text-blue-900 uppercase tracking-widest">Resumo Mensal</h3>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-green-50 p-4 rounded-2xl border border-green-100">
                <p className="text-[8px] font-black text-green-600 uppercase mb-1">Dias Úteis</p>
                <h4 className="text-xl font-black text-green-700">{stats.worked}</h4>
              </div>
              <div className="bg-amber-50 p-4 rounded-2xl border border-amber-100">
                <p className="text-[8px] font-black text-amber-600 uppercase mb-1">Folgas</p>
                <h4 className="text-xl font-black text-amber-700">{stats.off}</h4>
              </div>
              <div className="bg-blue-50 p-4 rounded-2xl border border-blue-100">
                <p className="text-[8px] font-black text-blue-600 uppercase mb-1">Férias</p>
                <h4 className="text-xl font-black text-blue-700">{stats.vacation}</h4>
              </div>
              <div className="bg-red-50 p-4 rounded-2xl border border-red-100">
                <p className="text-[8px] font-black text-red-600 uppercase mb-1">Feriados</p>
                <h4 className="text-xl font-black text-red-700">{stats.holidays}</h4>
              </div>
            </div>

            <div className="pt-4 border-t border-blue-50 flex items-center justify-between">
              <div>
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Carga Total Estimada</p>
                <h4 className="text-2xl font-black text-blue-900">{stats.hours}h</h4>
              </div>
              <CalendarCheck size={32} className="text-blue-100" />
            </div>
          </section>

          <section className="bg-blue-900 p-6 rounded-[35px] text-white shadow-xl shadow-blue-100 relative overflow-hidden">
            <div className="relative z-10 space-y-4">
              <div className="flex items-center gap-2">
                <Info size={16} className="text-blue-300" />
                <h4 className="text-[10px] font-black uppercase tracking-widest">Legenda Operacional</h4>
              </div>
              <div className="space-y-2.5">
                {[
                  { s: 'MANHÃ', c: 'bg-green-500' },
                  { s: 'TARDE', c: 'bg-orange-500' },
                  { s: 'NOITE', c: 'bg-indigo-500' },
                  { s: 'FOLGA', c: 'bg-amber-500' },
                  { s: 'FERIADO', c: 'bg-red-500' }
                ].map(item => (
                  <div key={item.s} className="flex items-center gap-3">
                    <div className={`w-2.5 h-2.5 rounded-full ${item.c}`}></div>
                    <span className="text-[9px] font-bold uppercase opacity-80">{item.s}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* Calendário Central */}
        <section className="lg:col-span-3 bg-white rounded-[45px] shadow-sm border border-blue-50 overflow-hidden order-1 lg:order-2">
          <header className="p-8 bg-blue-50/40 border-b border-blue-50 flex items-center justify-between">
            <button 
              onClick={() => setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() - 1)))}
              className="p-3 bg-white text-blue-600 rounded-2xl shadow-sm hover:shadow-md active:scale-90 transition-all border border-blue-50"
            >
              <ChevronLeft size={20} />
            </button>
            
            <div className="text-center">
              <h3 className="text-2xl font-black text-blue-900 capitalize tracking-tighter">{monthName}</h3>
              <div className="flex items-center justify-center gap-2 mt-1">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-400"></div>
                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Escala: {currentEmployee.name}</p>
              </div>
            </div>

            <button 
              onClick={() => setCurrentDate(new Date(currentDate.setMonth(currentDate.getMonth() + 1)))}
              className="p-3 bg-white text-blue-600 rounded-2xl shadow-sm hover:shadow-md active:scale-90 transition-all border border-blue-50"
            >
              <ChevronRight size={20} />
            </button>
          </header>

          <div className="p-4 sm:p-10">
            <div className="grid grid-cols-7 mb-6">
              {weekDays.map(d => (
                <div key={d} className="text-center py-2">
                  <span className={`text-[10px] font-black tracking-widest ${d === 'DOM' ? 'text-red-400' : 'text-slate-300'}`}>{d}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-2 sm:gap-4">
              {Array.from({ length: new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay() }).map((_, i) => (
                <div key={`empty-${i}`} className="aspect-square"></div>
              ))}

              {Array.from({ length: daysInMonth }).map((_, i) => {
                const day = i + 1;
                const dateObj = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
                const dayOfWeek = dateObj.getDay();
                const year = currentDate.getFullYear();
                const month = (currentDate.getMonth() + 1).toString().padStart(2, '0');
                const dayStr = day.toString().padStart(2, '0');
                const key = `${year}-${month}-${dayStr}`;
                
                const detail = getDayDetail(key, dayOfWeek);
                const holiday = HOLIDAYS.includes(key);
                
                return (
                  <div key={day} className="relative group">
                    <button
                      disabled={holiday || !isAdmin}
                      onClick={() => toggleDay(day)}
                      onContextMenu={(e) => { e.preventDefault(); handleAddNote(day); }}
                      className={`w-full aspect-square flex flex-col items-center justify-center rounded-[28px] border-2 transition-all ${getStatusStyle(detail.status)} ${isAdmin && !holiday ? 'cursor-pointer active:scale-95 hover:shadow-lg' : 'cursor-default shadow-sm'}`}
                    >
                      <span className="text-sm sm:text-xl font-black">{day}</span>
                      <div className="flex items-center gap-1 mt-1">
                        {getStatusIcon(detail.status)}
                        <span className="hidden sm:block text-[7px] font-black uppercase tracking-tighter opacity-70">
                          {detail.status}
                        </span>
                      </div>
                      
                      {holiday && <Lock size={10} className="absolute top-2 right-2 text-red-300" />}
                      {detail.note && <div className="absolute bottom-2 w-1.5 h-1.5 rounded-full bg-blue-400 shadow-sm"></div>}
                    </button>
                    
                    {detail.note && (
                      <div className="absolute z-20 bottom-full left-1/2 -translate-x-1/2 mb-2 w-32 bg-slate-900 text-white text-[8px] p-2 rounded-xl opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity shadow-xl">
                        <p className="font-bold uppercase mb-1 border-b border-white/10 pb-1">Observação:</p>
                        {detail.note}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <footer className="p-8 bg-slate-50/50 border-t border-blue-50">
             <div className="flex items-start gap-4 max-w-2xl mx-auto">
               <AlertCircle size={20} className="text-blue-400 shrink-0 mt-0.5" />
               <p className="text-[10px] text-slate-500 font-medium leading-relaxed italic">
                 {isAdmin 
                   ? "Dica de Gestor: Clique nos dias para alternar turnos. Clique com o botão direito para adicionar observações oficiais." 
                   : "Visualização Somente Leitura: Apenas administradores podem realizar alterações na escala de revezamento."
                 }
               </p>
             </div>
          </footer>
        </section>
      </div>

      <footer className="text-center pt-10 border-t border-blue-50">
        <p className="text-[9px] font-black text-slate-300 uppercase tracking-[0.4em] flex items-center justify-center gap-2">
           <Scale size={12} /> Nexpet Workforce Management • Unified Scale Control • {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
};

export default WorkingDays;
