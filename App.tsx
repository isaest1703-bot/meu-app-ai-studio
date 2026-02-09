
import React, { useState, useEffect, useMemo } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, Calculator, Activity, CheckSquare, 
  Package, RefreshCw, Cpu, Users, FileText, Info, 
  Settings, LogOut, Menu, X, Plus, Search, Bell, User as UserIcon, Calendar, MessageSquareWarning, ArrowRight, Trash2, Camera, Download, FileSpreadsheet, Megaphone, FlaskConical, PackageCheck, Dna, Hammer, BarChart3
} from 'lucide-react';

import { User, UserRole } from './types';
import { INITIAL_USERS } from './constants';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Production from './pages/Production';
import ProductionCalculator from './pages/Calculator';
import QualityControl from './pages/Quality';
import MachineOccurrences from './pages/Occurrences';
import StockManager from './pages/Stock';
import BottleCatalog from './pages/Bottles';
import Repasses from './pages/Repasses';
import MachinesList from './pages/Machines';
import ClientsList from './pages/Clients';
import OrdersList from './pages/Orders';
import Manual from './pages/Manual';
import SecurityInfo from './pages/Security';
import WorkingDays from './pages/WorkingDays';
import EmployeesList from './pages/Employees';
import SettingsPage from './pages/Settings';
import ProfilePage from './pages/Profile';
import NotificationCenter from './pages/Notifications';
import ProblemsReport from './pages/Problems';
import RecipesPage from './pages/Recipes';
import PackagingPage from './pages/Packaging';
import MoldsPage from './pages/Molds';
import Reports from './pages/Reports';
import Maintenance from './pages/Maintenance';

// Layout Component
const AppLayout: React.FC<{ 
  user: User; 
  onLogout: () => void;
  children: React.ReactNode;
}> = ({ user, onLogout, children }) => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const navigate = useNavigate();

  const menuSections = useMemo(() => {
    const isAdmin = user.role === UserRole.ADMIN;
    
    return [
      {
        title: "Principal",
        items: [
          { id: 'dashboard', label: 'Painel Inicial', icon: LayoutDashboard, roles: [UserRole.ADMIN, UserRole.OPERATOR] },
          { id: 'reports', label: 'Relatórios & BI', icon: BarChart3, roles: [UserRole.ADMIN] },
        ].filter(item => item.roles.includes(user.role))
      },
      {
        title: "Produção",
        items: [
          { id: 'production', label: 'Produção diária', icon: Plus, roles: [UserRole.ADMIN, UserRole.OPERATOR] },
          { id: 'calculator', label: 'Calculadora', icon: Calculator, roles: [UserRole.ADMIN, UserRole.OPERATOR] },
          { id: 'recipes', label: 'Receitas Técnicas', icon: FlaskConical, roles: [UserRole.ADMIN, UserRole.OPERATOR] },
          { id: 'packaging', label: 'Embalagem', icon: PackageCheck, roles: [UserRole.ADMIN, UserRole.OPERATOR, UserRole.ASSISTANT] },
          { id: 'molds', label: 'Moldes', icon: Dna, roles: [UserRole.ADMIN, UserRole.OPERATOR] },
          { id: 'maintenance', label: 'Manutenção Preventiva', icon: Hammer, roles: [UserRole.ADMIN, UserRole.OPERATOR] },
          { id: 'occurrences', label: 'Ocorrências da máquina', icon: Activity, roles: [UserRole.ADMIN, UserRole.OPERATOR] },
          { id: 'quality', label: 'Qualidade da garrafa', icon: CheckSquare, roles: [UserRole.ADMIN, UserRole.OPERATOR] },
          { id: 'repasses', label: 'Repasses de pré-formas', icon: RefreshCw, roles: [UserRole.ADMIN, UserRole.OPERATOR] },
          { id: 'working-days', label: 'Dias trabalhados', icon: Calendar, roles: [UserRole.ADMIN, UserRole.OPERATOR, UserRole.ASSISTANT] },
        ].filter(item => item.roles.includes(user.role))
      },
      {
        title: "Gestão de recursos",
        items: [
          { id: 'stock', label: 'Estoque', icon: Package, roles: [UserRole.ADMIN] },
          { id: 'machines', label: 'Maquinas', icon: Cpu, roles: [UserRole.ADMIN] },
          { id: 'employees', label: 'Funcionários', icon: Users, roles: [UserRole.ADMIN] },
        ].filter(item => item.roles.includes(user.role))
      },
      {
        title: "Comercial",
        items: [
          { id: 'clients', label: 'Clientes', icon: Users, roles: [UserRole.ADMIN] },
          { id: 'orders', label: 'Pedidos', icon: FileText, roles: [UserRole.ADMIN] },
        ].filter(item => item.roles.includes(user.role))
      },
      {
        title: "Suporte e comunicação",
        items: [
          { id: 'problems', label: 'Reportar problemas', icon: MessageSquareWarning, roles: [UserRole.ADMIN, UserRole.OPERATOR, UserRole.ASSISTANT] },
          { id: 'notifications', label: 'Area de avisos', icon: Megaphone, roles: [UserRole.ADMIN, UserRole.OPERATOR, UserRole.ASSISTANT] },
          { id: 'manual', label: 'Manual de operação', icon: Info, roles: [UserRole.ADMIN, UserRole.OPERATOR] },
        ].filter(item => item.roles.includes(user.role))
      },
      {
        title: "Usuários",
        items: [
          { id: 'profile', label: 'Perfil', icon: UserIcon, roles: [UserRole.ADMIN, UserRole.OPERATOR, UserRole.ASSISTANT] },
        ].filter(item => item.roles.includes(user.role))
      }
    ].filter(section => section.items.length > 0);
  }, [user]);

  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
    if (val.trim()) {
      const allItems = menuSections.flatMap(s => s.items);
      const filtered = allItems.filter(item => item.label.toLowerCase().includes(val.toLowerCase()));
      setSearchResults(filtered);
    } else {
      setSearchResults([]);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchResults.length > 0) {
      navigate(`/${searchResults[0].id}`);
      setSearchResults([]);
      setSearchQuery('');
    }
  };

  return (
    <div className="flex h-screen bg-blue-50 overflow-hidden">
      {/* Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-blue-900/40 z-40 transition-opacity" 
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed top-0 left-0 z-50 h-full w-72 bg-white shadow-xl transition-transform duration-300 transform flex flex-col
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-6 flex items-center justify-between border-b border-blue-50 shrink-0">
          <h1 className="text-2xl font-black text-blue-600 tracking-tighter cursor-pointer" onClick={() => navigate('/dashboard')}>Nexpet</h1>
          <button onClick={() => setSidebarOpen(false)} className="p-2 text-blue-400 hover:text-blue-600">
            <X size={24} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-4 custom-scrollbar">
          {menuSections.map((section, sIdx) => (
            <div key={section.title} className={sIdx > 0 ? "mt-6" : ""}>
              <h3 className="px-3 mb-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                {section.title}
              </h3>
              <div className="space-y-1">
                {section.items.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => { navigate(`/${item.id}`); setSidebarOpen(false); }}
                    className="flex items-center w-full p-3 text-slate-600 hover:bg-blue-50 hover:text-blue-600 rounded-xl transition-all group"
                  >
                    <item.icon size={18} className="mr-3 group-hover:scale-110 transition-transform text-blue-400" />
                    <span className="font-bold text-sm">{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
          
          <div className="mt-8 pt-6 border-t border-blue-50">
            <button
              onClick={onLogout}
              className="flex items-center w-full p-3 text-red-500 hover:bg-red-50 rounded-xl transition-colors group"
            >
              <LogOut size={18} className="mr-3 group-hover:-translate-x-1 transition-transform" />
              <span className="font-bold text-sm">Sair do Sistema</span>
            </button>
          </div>
        </nav>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-blue-100 h-16 flex items-center justify-between px-4 sticky top-0 z-30 shrink-0">
          <div className="flex items-center">
            <button onClick={() => setSidebarOpen(true)} className="p-2 -ml-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
              <Menu size={24} />
            </button>
            <h2 className="ml-3 font-black text-blue-900 text-lg tracking-tighter">Nexpet</h2>
          </div>

          <div className="flex-1 max-w-xs mx-4 relative hidden sm:block">
            <form onSubmit={handleSearchSubmit}>
              <input
                type="text"
                placeholder="O que você procura?"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="w-full bg-blue-50 border-none rounded-2xl py-2 pl-10 pr-4 text-xs font-bold focus:ring-2 focus:ring-blue-300 transition-all"
              />
              <Search className="absolute left-3 top-2.5 text-blue-300" size={14} />
            </form>
            {searchResults.length > 0 && (
              <div className="absolute top-full left-0 w-full mt-2 bg-white rounded-2xl shadow-2xl border border-blue-100 overflow-hidden z-50">
                {searchResults.map(res => (
                  <button 
                    key={res.id} 
                    onClick={() => { navigate(`/${res.id}`); setSearchQuery(''); setSearchResults([]); }}
                    className="w-full p-4 text-left hover:bg-blue-50 flex items-center text-xs font-bold text-blue-900 border-b border-blue-50 last:border-0"
                  >
                    <res.icon size={14} className="mr-3 text-blue-400"/> {res.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center space-x-2">
            <button onClick={() => navigate('/notifications')} className="p-2 text-blue-400 hover:bg-blue-50 rounded-lg relative transition-colors">
              <Bell size={20} />
              <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <button onClick={() => navigate('/profile')} className="w-10 h-10 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 border border-blue-100 overflow-hidden hover:scale-105 transition-transform active:scale-95">
              {user.photo ? <img src={user.photo} className="w-full h-full object-cover" /> : <UserIcon size={20} />}
            </button>
          </div>
        </header>

        {/* Dynamic Body */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 pb-20 custom-scrollbar">
          <div className="max-w-6xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default function App() {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('nexpet_user');
    if (saved) setUser(JSON.parse(saved));
  }, []);

  const handleLogin = (u: User) => {
    setUser(u);
    localStorage.setItem('nexpet_user', JSON.stringify(u));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('nexpet_user');
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <Router>
      <AppLayout user={user} onLogout={handleLogout}>
        <Routes>
          <Route path="/dashboard" element={<Dashboard user={user} />} />
          <Route path="/reports" element={<Reports user={user} />} />
          <Route path="/production" element={<Production user={user} />} />
          <Route path="/calculator" element={<ProductionCalculator />} />
          <Route path="/recipes" element={<RecipesPage user={user} />} />
          <Route path="/packaging" element={<PackagingPage user={user} />} />
          <Route path="/molds" element={<MoldsPage user={user} />} />
          <Route path="/maintenance" element={<Maintenance user={user} />} />
          <Route path="/quality" element={<QualityControl user={user} />} />
          <Route path="/occurrences" element={<MachineOccurrences user={user} />} />
          <Route path="/stock" element={<StockManager user={user} />} />
          <Route path="/bottles" element={<BottleCatalog user={user} />} />
          <Route path="/repasses" element={<Repasses user={user} />} />
          <Route path="/machines" element={<MachinesList />} />
          <Route path="/clients" element={<ClientsList />} />
          <Route path="/orders" element={<OrdersList />} />
          <Route path="/manual" element={<Manual />} />
          <Route path="/security" element={<SecurityInfo />} />
          <Route path="/working-days" element={<WorkingDays user={user} />} />
          <Route path="/employees" element={<EmployeesList />} />
          <Route path="/problems" element={<ProblemsReport user={user} />} />
          <Route path="/notifications" element={<NotificationCenter user={user} />} />
          <Route path="/settings" element={<SettingsPage user={user} />} />
          <Route path="/profile" element={<ProfilePage user={user} onUpdate={setUser} />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </AppLayout>
    </Router>
  );
}
