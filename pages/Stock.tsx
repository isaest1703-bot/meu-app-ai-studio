
import React, { useState, useMemo } from 'react';
import { User, UserRole, PreformBox, BottlePallet, GeneralSupply, MaintenancePart, StockMovement, SupplyStatus } from '../types';
import { 
  Box, Layers, Activity, Wrench, Plus, Minus, Search, 
  Trash2, Download, FileSpreadsheet, AlertTriangle, 
  TrendingUp, DollarSign, MapPin, Calendar, Truck,
  X, Save, History, ShoppingCart, Tag, Package, PenTool,
  ShieldAlert, Headphones, Scissors, CheckCircle2, 
  ArrowDownCircle, Scale, ClipboardList, PackagePlus,
  QrCode, Hammer, Eye, Info, ChevronRight, BarChart3,
  Archive, FileText, ArrowRight
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie, Legend } from 'recharts';
import { CLIENT_LIST, MACHINES, COLORS } from '../constants';

const StockManager: React.FC<{ user: User }> = ({ user }) => {
  const [activeTab, setActiveTab] = useState<'preforms' | 'pallets' | 'supplies' | 'parts'>('preforms');
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState<'preform' | 'pallet' | 'supply' | 'part' | null>(null);
  const [viewDetail, setViewDetail] = useState<any>(null);

  // --- ESTADOS DE DADOS ---
  const [preforms, setPreforms] = useState<PreformBox[]>([
    { 
      id: '1', quantity: 45000, lot: 'L2024-07', color: 'Cristal', client: 'BELLPAR', brand: 'Resil', supplier: 'Resil Indústria', 
      nf: '10293', boxQuantity: 15, unitPrice: 0.42, totalValue: 18900, entryDate: '2024-07-01', location: 'Setor A-1', 
      minStock: 20000, status: 'Chegou', movements: [], grammage: '32g' 
    }
  ]);

  const [pallets, setPallets] = useState<BottlePallet[]>([
    { 
      id: 'p1', palletQuantity: 12, totalBottles: 13440, ml: 2000, color: 'Cristal', client: 'ALIANÇA', 
      status: 'No chão', entryDate: '2024-07-25', location: 'Pátio Saída 2', movements: [] 
    }
  ]);

  const [supplies, setSupplies] = useState<GeneralSupply[]>([
    { 
      id: 's1', category: 'Fita', name: 'Fita Adesiva 45mm', quantity: 48, unit: 'Rolo', boxes: 4, unitsPerBox: 12, 
      minStock: 24, status: 'Tem bastante', supplier: '3M Brasil', unitPrice: 8.50, totalValue: 408, 
      location: 'Almoxarifado', entryDate: '2024-07-10', movements: [] 
    }
  ]);

  const [parts, setParts] = useState<MaintenancePart[]>([
    { 
      id: 'm1', name: 'Válvula Solenoide ESA', quantity: 3, minStock: 2, machineId: '1', 
      unitPrice: 350.00, totalValue: 1050.00, supplier: 'Festo', location: 'Gaveta Técnica', 
      category: 'Peça', status: 'Em Estoque', movements: [] 
    }
  ]);

  const isAdmin = user.role === UserRole.ADMIN;

  // --- INTELIGÊNCIA DE ESTOQUE ---
  const alerts = useMemo(() => {
    const depleted = [...preforms, ...supplies, ...parts].filter(i => i.quantity === 0);
    const critical = [...preforms, ...supplies, ...parts].filter(i => i.quantity <= i.minStock && i.quantity > 0);
    return { depleted, critical };
  }, [preforms, supplies, parts]);

  const stockStats = useMemo(() => {
    const preformsVal = preforms.reduce((acc, p) => acc + p.totalValue, 0);
    const suppliesVal = supplies.reduce((acc, s) => acc + s.totalValue, 0);
    const partsVal = parts.reduce((acc, p) => acc + p.totalValue, 0);
    
    return {
      totalValue: preformsVal + suppliesVal + partsVal,
      chartData: [
        { name: 'Pré-formas', value: preformsVal },
        { name: 'Insumos', value: suppliesVal },
        { name: 'Peças', value: partsVal }
      ]
    };
  }, [preforms, supplies, parts]);

  const getStatusInfo = (qty: number, min: number): { label: SupplyStatus; color: string; bgColor: string } => {
    if (qty === 0) return { label: 'Acabou', color: 'text-red-600', bgColor: 'bg-red-50' };
    if (qty <= min) return { label: 'Está acabando', color: 'text-amber-600', bgColor: 'bg-amber-50' };
    return { label: 'Tem bastante', color: 'text-green-600', bgColor: 'bg-green-50' };
  };

  // --- HANDLERS DE CADASTRO ---
  
  const handleAddPreform = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as any;
    const qty = Number(form.quantity.value);
    const price = Number(form.unitPrice.value);
    
    const newItem: PreformBox = {
      id: Math.random().toString(36).substr(2, 9),
      quantity: qty,
      lot: form.lot.value,
      color: form.color.value,
      client: form.client.value,
      brand: form.brand.value,
      supplier: form.supplier.value,
      nf: form.nf.value,
      boxQuantity: Number(form.boxQuantity.value),
      unitPrice: price,
      totalValue: qty * price,
      entryDate: new Date().toISOString().split('T')[0],
      location: form.location.value,
      minStock: Number(form.minStock.value),
      status: 'Chegou',
      movements: [],
      grammage: form.grammage.value
    };
    setPreforms([newItem, ...preforms]);
    setShowForm(null);
  };

  const handleAddPallet = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as any;
    const palletsQty = Number(form.palletQuantity.value);
    const bottlesPerPallet = Number(form.bottlesPerPallet.value);

    const newItem: BottlePallet = {
      id: Math.random().toString(36).substr(2, 9),
      palletQuantity: palletsQty,
      totalBottles: palletsQty * bottlesPerPallet,
      ml: Number(form.ml.value),
      color: form.color.value,
      client: form.client.value,
      status: 'No chão',
      entryDate: new Date().toISOString().split('T')[0],
      location: form.location.value,
      movements: []
    };
    setPallets([newItem, ...pallets]);
    setShowForm(null);
  };

  const handleAddSupply = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as any;
    const qty = Number(form.quantity.value);
    const price = Number(form.unitPrice.value);
    const min = Number(form.minStock.value);

    const newItem: GeneralSupply = {
      id: Math.random().toString(36).substr(2, 9),
      category: form.category.value,
      name: form.name.value,
      quantity: qty,
      unit: form.unit.value,
      minStock: min,
      status: getStatusInfo(qty, min).label,
      supplier: form.supplier.value,
      unitPrice: price,
      totalValue: qty * price,
      location: form.location.value,
      entryDate: new Date().toISOString().split('T')[0],
      movements: []
    };
    setSupplies([newItem, ...supplies]);
    setShowForm(null);
  };

  const handleAddPart = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as any;
    const qty = Number(form.quantity.value);
    const price = Number(form.unitPrice.value);
    const min = Number(form.minStock.value);

    const newItem: MaintenancePart = {
      id: Math.random().toString(36).substr(2, 9),
      name: form.name.value,
      quantity: qty,
      minStock: min,
      machineId: form.machineId.value,
      unitPrice: price,
      totalValue: qty * price,
      location: form.location.value,
      category: 'Peça',
      status: qty <= min ? 'Crítico' : 'Em Estoque',
      supplier: form.supplier.value,
      movements: []
    };
    setParts([newItem, ...parts]);
    setShowForm(null);
  };

  const handlePalletExit = (id: string) => {
    if (confirm('Deseja registrar o carregamento deste lote de paletes?')) {
      setPallets(prev => prev.map(p => p.id === id ? { ...p, status: 'Carregado', exitDate: new Date().toLocaleDateString() } : p));
      setViewDetail(null);
    }
  };

  const deleteItem = (tab: string, id: string) => {
    if (!confirm('Deseja excluir este item permanentemente do estoque?')) return;
    if (tab === 'preforms') setPreforms(preforms.filter(i => i.id !== id));
    if (tab === 'pallets') setPallets(pallets.filter(i => i.id !== id));
    if (tab === 'supplies') setSupplies(supplies.filter(i => i.id !== id));
    if (tab === 'parts') setParts(parts.filter(i => i.id !== id));
    setViewDetail(null);
  };

  const COLORS_CHART = ['#3b82f6', '#10b981', '#f59e0b'];

  return (
    <div className="space-y-6 pb-20 animate-fadeIn">
      {/* HEADER INDUSTRIAL COM TONS CLAROS */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-black text-blue-900 tracking-tighter uppercase leading-none">Estoque Inteligente</h1>
          <p className="text-blue-400 text-[10px] font-black uppercase tracking-[0.3em] mt-2">Nexpet Assets & Inventory</p>
        </div>
        <div className="flex gap-3">
           <div className="bg-white px-6 py-3 rounded-[25px] border border-blue-50 shadow-sm flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                 <DollarSign size={20} />
              </div>
              <div>
                 <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest">Patrimônio Ativo</p>
                 <h3 className="text-lg font-black text-blue-900">R$ {stockStats.totalValue.toLocaleString()}</h3>
              </div>
           </div>
           {isAdmin && (
             <button 
               onClick={() => setShowForm(activeTab === 'preforms' ? 'preform' : activeTab === 'pallets' ? 'pallet' : activeTab === 'parts' ? 'part' : 'supply')}
               className="bg-blue-600 text-white p-4 rounded-[25px] shadow-lg shadow-blue-100 active:scale-95 transition-all flex items-center gap-2"
             >
               <PackagePlus size={24} />
               <span className="text-[10px] font-black uppercase hidden sm:inline">Novo Cadastro</span>
             </button>
           )}
        </div>
      </div>

      {/* ALERTAS CRÍTICOS */}
      {isAdmin && (alerts.depleted.length > 0 || alerts.critical.length > 0) && (
        <div className="bg-red-50 border-2 border-red-100 p-6 rounded-[35px] flex items-center gap-6 animate-pulse">
          <div className="w-16 h-16 bg-white text-red-500 rounded-2xl flex items-center justify-center shadow-sm">
             <AlertTriangle size={32} />
          </div>
          <div className="flex-1">
            <h2 className="text-red-900 font-black uppercase text-sm">Atenção Gerencial</h2>
            <p className="text-red-600 text-xs font-bold mt-1">
              Existem {alerts.depleted.length + alerts.critical.length} itens precisando de reposição imediata.
            </p>
          </div>
        </div>
      )}

      {/* NAVEGAÇÃO POR ABAS ORGANIZADA */}
      <div className="flex bg-white p-1.5 rounded-[30px] shadow-sm border border-blue-50 gap-1 overflow-x-auto no-scrollbar">
        {[
          { id: 'preforms', label: 'Pré-formas', icon: Box },
          { id: 'pallets', label: 'Paletes Soprados', icon: Layers },
          { id: 'supplies', label: 'Insumos & EPIs', icon: ClipboardList },
          { id: 'parts', label: 'Peças de Fábrica', icon: Hammer }
        ].map((tab) => (
          <button 
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex-1 min-w-[150px] flex items-center justify-center py-4 rounded-[24px] transition-all ${activeTab === tab.id ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-blue-600 hover:bg-blue-50'}`}
          >
            <tab.icon size={18} className="mr-2" />
            <span className="text-[10px] font-black uppercase">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* BUSCA PRÁTICA */}
      <div className="relative group">
        <div className="absolute inset-y-0 left-4 flex items-center text-blue-300 group-focus-within:text-blue-600 transition-colors">
          <Search size={20} />
        </div>
        <input 
          type="text" 
          placeholder={`Pesquisar em ${activeTab}...`} 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-white p-4.5 pl-12 rounded-[25px] border border-blue-50 shadow-sm font-bold text-sm text-blue-900 focus:ring-4 focus:ring-blue-100 outline-none transition-all"
        />
      </div>

      {/* LISTAGEM EM CARDS INTERATIVOS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* TAB: PRÉ-FORMAS */}
        {activeTab === 'preforms' && preforms.map(p => (
          <div key={p.id} onClick={() => setViewDetail(p)} className="bg-white p-7 rounded-[40px] border border-blue-50 shadow-sm relative overflow-hidden group hover:border-blue-300 transition-all cursor-pointer active:scale-[0.98]">
            <div className="flex justify-between items-start mb-6">
               <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-[22px] flex items-center justify-center shadow-inner">
                     <Box size={28} />
                  </div>
                  <div>
                     <h4 className="font-black text-blue-900 uppercase tracking-tighter text-lg leading-none">{p.brand}</h4>
                     <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest mt-1">{p.color} • {p.client}</p>
                  </div>
               </div>
               <div className="p-2 bg-blue-50 text-blue-600 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity">
                  <Eye size={18}/>
               </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
               <div className="bg-slate-50 p-4 rounded-[25px] border border-slate-100">
                  <span className="text-[8px] font-black text-slate-400 uppercase block mb-1">Disponível</span>
                  <span className={`text-xl font-black ${p.quantity <= p.minStock ? 'text-red-600' : 'text-blue-900'}`}>{p.quantity.toLocaleString()}</span>
               </div>
               <div className="bg-slate-50 p-4 rounded-[25px] border border-slate-100">
                  <span className="text-[8px] font-black text-slate-400 uppercase block mb-1">Valor em Ativo</span>
                  <span className="text-xl font-black text-green-600">R$ {p.totalValue.toLocaleString()}</span>
               </div>
            </div>
          </div>
        ))}

        {/* TAB: PALETES */}
        {activeTab === 'pallets' && pallets.map(p => (
          <div key={p.id} onClick={() => setViewDetail(p)} className="bg-white p-7 rounded-[40px] border border-blue-50 shadow-sm relative overflow-hidden group hover:border-blue-300 transition-all cursor-pointer active:scale-[0.98]">
            <div className="flex justify-between items-start mb-6">
               <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-green-50 text-green-600 rounded-[22px] flex items-center justify-center shadow-inner">
                     <Layers size={28} />
                  </div>
                  <div>
                     <h4 className="font-black text-blue-900 uppercase tracking-tighter text-lg leading-none">{p.client}</h4>
                     <p className="text-[9px] text-slate-400 font-black uppercase tracking-widest mt-1">{p.ml}ml • {p.color}</p>
                  </div>
               </div>
               <span className={`px-4 py-1.5 rounded-full text-[8px] font-black uppercase tracking-widest ${p.status === 'Carregado' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                  {p.status}
               </span>
            </div>
            <div className="grid grid-cols-2 gap-4">
               <div className="bg-slate-50 p-4 rounded-[25px] border border-slate-100">
                  <span className="text-[8px] font-black text-slate-400 uppercase block mb-1">Paletes</span>
                  <span className="text-2xl font-black text-blue-900">{p.palletQuantity}</span>
               </div>
               <div className="bg-slate-50 p-4 rounded-[25px] border border-slate-100">
                  <span className="text-[8px] font-black text-slate-400 uppercase block mb-1">Garrafas</span>
                  <span className="text-2xl font-black text-blue-900">{p.totalBottles.toLocaleString()}</span>
               </div>
            </div>
          </div>
        ))}

        {/* TAB: INSUMOS */}
        {activeTab === 'supplies' && supplies.map(s => {
          const status = getStatusInfo(s.quantity, s.minStock);
          return (
            <div key={s.id} onClick={() => setViewDetail(s)} className="bg-white p-7 rounded-[40px] border border-blue-50 shadow-sm relative overflow-hidden group hover:border-blue-300 transition-all cursor-pointer active:scale-[0.98]">
              <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-4">
                   <div className={`w-14 h-14 rounded-[22px] flex items-center justify-center shadow-inner ${
                     s.category === 'Fita' ? 'bg-amber-50 text-amber-600' : 'bg-blue-50 text-blue-500'
                   }`}>
                      {s.category === 'Fita' ? <Tag size={28}/> : <Headphones size={28}/>}
                   </div>
                   <div>
                      <h4 className="font-black text-blue-900 uppercase tracking-tighter text-sm leading-none">{s.name}</h4>
                      <p className="text-[8px] text-slate-400 font-black uppercase tracking-widest mt-1">{s.category}</p>
                   </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest ${status.bgColor} ${status.color}`}>
                   {status.label}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                 <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                    <span className="text-[8px] font-black text-slate-400 uppercase block mb-1">Estoque</span>
                    <span className={`text-xl font-black ${s.quantity <= s.minStock ? 'text-red-600' : 'text-blue-900'}`}>{s.quantity} {s.unit}</span>
                 </div>
                 <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                    <span className="text-[8px] font-black text-slate-400 uppercase block mb-1">Custo Total</span>
                    <span className="text-xl font-black text-green-600">R$ {s.totalValue.toLocaleString()}</span>
                 </div>
              </div>
            </div>
          );
        })}

        {/* TAB: PEÇAS */}
        {activeTab === 'parts' && parts.map(p => (
          <div key={p.id} onClick={() => setViewDetail(p)} className="bg-white p-7 rounded-[40px] border border-blue-50 shadow-sm relative overflow-hidden group hover:border-blue-300 transition-all cursor-pointer active:scale-[0.98]">
            <div className="flex justify-between items-start mb-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-purple-50 text-purple-600 rounded-[22px] flex items-center justify-center shadow-inner">
                  <Hammer size={28} />
                </div>
                <div>
                  <h4 className="font-black text-blue-900 uppercase tracking-tighter text-sm leading-none">{p.name}</h4>
                  <p className="text-[8px] text-slate-400 font-black uppercase tracking-widest mt-1">Máquina: {MACHINES.find(m => m.id === p.machineId)?.name || 'Geral'}</p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
               <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <span className="text-[8px] font-black text-slate-400 uppercase block mb-1">Estoque</span>
                  <span className={`text-xl font-black ${p.quantity <= p.minStock ? 'text-red-600' : 'text-blue-900'}`}>{p.quantity} un</span>
               </div>
               <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <span className="text-[8px] font-black text-slate-400 uppercase block mb-1">Valor Unitário</span>
                  <span className="text-xl font-black text-blue-900">R$ {p.unitPrice.toLocaleString()}</span>
               </div>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL DE VISUALIZAÇÃO DETALHADA (AO TOCAR) */}
      {viewDetail && (
        <div className="fixed inset-0 z-[110] bg-blue-900/80 flex items-center justify-center p-4 backdrop-blur-md">
          <div className="bg-white w-full max-w-2xl rounded-[45px] p-10 shadow-2xl animate-scaleIn overflow-y-auto max-h-[90vh] custom-scrollbar">
            <div className="flex justify-between items-center mb-8 border-b border-blue-50 pb-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-[22px] flex items-center justify-center shadow-lg">
                   {activeTab === 'preforms' ? <Box size={32}/> : activeTab === 'pallets' ? <Layers size={32}/> : activeTab === 'parts' ? <Hammer size={32}/> : <ClipboardList size={32}/>}
                </div>
                <div>
                  <h2 className="text-2xl font-black text-blue-900 uppercase tracking-tighter">Detalhes do Ativo</h2>
                  <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest">Nexpet Stock ID: {viewDetail.id}</p>
                </div>
              </div>
              <button onClick={() => setViewDetail(null)} className="p-3 bg-blue-50 text-blue-400 hover:text-red-500 rounded-2xl transition-all">
                <X size={24}/>
              </button>
            </div>

            <div className="space-y-8">
              {/* SEÇÃO 1: DADOS BÁSICOS */}
              <section className="bg-blue-50/50 p-8 rounded-[35px] border border-blue-50">
                 <h3 className="text-[11px] font-black text-blue-900 uppercase tracking-widest mb-6 flex items-center gap-2">
                    <Info size={16} className="text-blue-500"/> Identificação Técnica
                 </h3>
                 <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                    <div>
                       <span className="text-[8px] font-black text-slate-400 uppercase block">Nome/Modelo</span>
                       <span className="text-sm font-bold text-blue-900">{viewDetail.brand || viewDetail.name || 'N/A'}</span>
                    </div>
                    <div>
                       <span className="text-[8px] font-black text-slate-400 uppercase block">Destino/Cliente</span>
                       <span className="text-sm font-bold text-blue-900">{viewDetail.client || 'Uso Geral'}</span>
                    </div>
                    <div>
                       <span className="text-[8px] font-black text-slate-400 uppercase block">Especificação</span>
                       <span className="text-sm font-bold text-blue-900">{viewDetail.color || viewDetail.category || 'Padrão'}</span>
                    </div>
                    {viewDetail.ml && (
                       <div>
                          <span className="text-[8px] font-black text-slate-400 uppercase block">Volume</span>
                          <span className="text-sm font-bold text-blue-900">{viewDetail.ml} ML</span>
                       </div>
                    )}
                    {viewDetail.grammage && (
                       <div>
                          <span className="text-[8px] font-black text-slate-400 uppercase block">Gramatura</span>
                          <span className="text-sm font-bold text-blue-900">{viewDetail.grammage}</span>
                       </div>
                    )}
                    {viewDetail.machineId && (
                       <div>
                          <span className="text-[8px] font-black text-slate-400 uppercase block">Vinculado à</span>
                          <span className="text-sm font-bold text-blue-900">{MACHINES.find(m => m.id === viewDetail.machineId)?.name}</span>
                       </div>
                    )}
                 </div>
              </section>

              {/* SEÇÃO 2: QUANTIDADES E FINANCEIRO */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="bg-slate-900 p-8 rounded-[35px] text-white shadow-xl">
                    <h3 className="text-[10px] font-black text-blue-300 uppercase tracking-widest mb-6 flex items-center gap-2">
                       <Scale size={16}/> Controle de Volume
                    </h3>
                    <div className="space-y-4">
                       <div className="flex justify-between items-center border-b border-white/10 pb-3">
                          <span className="text-[10px] font-bold opacity-60 uppercase">Estoque Atual:</span>
                          <span className="text-xl font-black">{viewDetail.quantity?.toLocaleString() || viewDetail.totalBottles?.toLocaleString()} {viewDetail.unit || 'un'}</span>
                       </div>
                       {viewDetail.minStock && (
                        <div className="flex justify-between items-center border-b border-white/10 pb-3">
                            <span className="text-[10px] font-bold opacity-60 uppercase">Segurança (Min):</span>
                            <span className="text-sm font-black text-amber-400">{viewDetail.minStock}</span>
                        </div>
                       )}
                       {viewDetail.palletQuantity && (
                          <div className="flex justify-between items-center">
                             <span className="text-[10px] font-bold opacity-60 uppercase">N° de Paletes:</span>
                             <span className="text-sm font-black">{viewDetail.palletQuantity}</span>
                          </div>
                       )}
                    </div>
                 </div>

                 <div className="bg-white p-8 rounded-[35px] border-2 border-green-50 shadow-sm">
                    <h3 className="text-[10px] font-black text-green-600 uppercase tracking-widest mb-6 flex items-center gap-2">
                       <DollarSign size={16}/> Gestão Financeira
                    </h3>
                    <div className="space-y-4">
                       <div className="flex justify-between items-center border-b border-slate-50 pb-3">
                          <span className="text-[10px] font-bold text-slate-400 uppercase">Preço Unitário:</span>
                          <span className="text-sm font-bold text-blue-900">R$ {viewDetail.unitPrice?.toFixed(3) || '0.00'}</span>
                       </div>
                       <div className="flex justify-between items-center">
                          <span className="text-[10px] font-bold text-slate-400 uppercase">Total Valor:</span>
                          <span className="text-xl font-black text-green-600">R$ {viewDetail.totalValue?.toLocaleString() || '0.00'}</span>
                       </div>
                    </div>
                 </div>
              </div>

              {/* SEÇÃO 3: LOGÍSTICA E ORIGEM */}
              <section className="bg-white p-8 rounded-[35px] border border-blue-50 space-y-6">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                       <h4 className="text-[9px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                          <Truck size={14} className="text-blue-400"/> Pátio e Logística
                       </h4>
                       <div className="space-y-2">
                          <div className="flex justify-between">
                             <span className="text-[10px] font-bold text-slate-500 uppercase">Local:</span>
                             <span className="text-[10px] font-black text-blue-900 uppercase">{viewDetail.location || 'Não definida'}</span>
                          </div>
                          <div className="flex justify-between">
                             <span className="text-[10px] font-bold text-slate-500 uppercase">Entrada:</span>
                             <span className="text-[10px] font-black text-blue-900">{viewDetail.entryDate || '--'}</span>
                          </div>
                       </div>
                    </div>
                    <div className="space-y-4">
                       <h4 className="text-[9px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                          <ShoppingCart size={14} className="text-blue-400"/> Fornecimento
                       </h4>
                       <div className="space-y-2">
                          <div className="flex justify-between">
                             <span className="text-[10px] font-bold text-slate-500 uppercase">Fornecedor:</span>
                             <span className="text-[10px] font-black text-blue-900 uppercase truncate max-w-[120px]">{viewDetail.supplier || 'N/A'}</span>
                          </div>
                          {viewDetail.nf && (
                             <div className="flex justify-between">
                                <span className="text-[10px] font-bold text-slate-500 uppercase">Nota Fiscal:</span>
                                <span className="text-[10px] font-black text-blue-900">{viewDetail.nf}</span>
                             </div>
                          )}
                       </div>
                    </div>
                 </div>
              </section>

              {/* AÇÕES OPERACIONAIS */}
              <div className="pt-6 flex flex-col sm:flex-row gap-3 border-t border-blue-50">
                 {activeTab === 'pallets' && viewDetail.status === 'No chão' && (
                    <button 
                       onClick={() => handlePalletExit(viewDetail.id)}
                       className="flex-1 py-4 bg-green-600 text-white rounded-[22px] font-black uppercase text-[10px] shadow-lg shadow-green-100 flex items-center justify-center gap-2 active:scale-95 transition-all"
                    >
                       <Truck size={16}/> Registrar Saída (Expedição)
                    </button>
                 )}
                 <button 
                    onClick={() => deleteItem(activeTab, viewDetail.id)}
                    className="flex-1 py-4 bg-red-50 text-red-500 rounded-[22px] font-black uppercase text-[10px] flex items-center justify-center gap-2 hover:bg-red-500 hover:text-white transition-all active:scale-95"
                 >
                    <Trash2 size={16}/> Remover do Sistema
                 </button>
                 <button 
                    className="flex-1 py-4 bg-blue-50 text-blue-600 rounded-[22px] font-black uppercase text-[10px] flex items-center justify-center gap-2 hover:bg-blue-600 hover:text-white transition-all active:scale-95"
                 >
                    <QrCode size={16}/> Gerar Etiqueta QR
                 </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FORMULÁRIO DE CADASTRO (MODAL) */}
      {showForm && (
        <div className="fixed inset-0 z-[100] bg-blue-900/60 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white w-full max-w-2xl rounded-[45px] p-10 shadow-2xl animate-scaleIn overflow-y-auto max-h-[90vh] custom-scrollbar">
            <div className="flex justify-between items-center mb-8 border-b border-blue-50 pb-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-blue-500 text-white rounded-[22px] flex items-center justify-center shadow-lg">
                  {showForm === 'preform' ? <Box size={28} /> : showForm === 'pallet' ? <Layers size={28} /> : showForm === 'part' ? <Hammer size={28} /> : <ClipboardList size={28} />}
                </div>
                <div>
                  <h2 className="text-2xl font-black text-blue-900 uppercase tracking-tighter">
                    Cadastro: {showForm === 'preform' ? 'Pré-forma' : showForm === 'pallet' ? 'Palete' : showForm === 'part' ? 'Peça Técnica' : 'Insumo'}
                  </h2>
                </div>
              </div>
              <button onClick={() => setShowForm(null)} className="p-3 bg-slate-50 text-slate-400 hover:text-red-500 rounded-2xl transition-all">
                <X size={24}/>
              </button>
            </div>

            {/* FORM: PRÉ-FORMA */}
            {showForm === 'preform' && (
              <form onSubmit={handleAddPreform} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">Cliente Destino</label>
                  <select name="client" className="w-full bg-blue-50 p-4 rounded-2xl border-none font-bold text-blue-900 shadow-inner outline-none">
                    {CLIENT_LIST.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">Marca / Fabricante</label>
                  <input name="brand" type="text" className="w-full bg-blue-50 p-4 rounded-2xl border-none font-bold text-blue-900 shadow-inner outline-none" required />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">Gramatura (Ex: 32g)</label>
                  <input name="grammage" type="text" className="w-full bg-blue-50 p-4 rounded-2xl border-none font-bold text-blue-900 shadow-inner outline-none" required />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">Cor</label>
                  <select name="color" className="w-full bg-blue-50 p-4 rounded-2xl border-none font-bold text-blue-900 shadow-inner outline-none">
                    {COLORS.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">Fornecedor</label>
                  <input name="supplier" type="text" className="w-full bg-blue-50 p-4 rounded-2xl border-none font-bold text-blue-900 shadow-inner outline-none" required />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">Localização Pátio</label>
                  <input name="location" type="text" className="w-full bg-blue-50 p-4 rounded-2xl border-none font-bold text-blue-900 shadow-inner outline-none" placeholder="Ex: Setor A1" />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">Nota Fiscal</label>
                  <input name="nf" type="text" className="w-full bg-blue-50 p-4 rounded-2xl border-none font-bold text-blue-900 shadow-inner outline-none" required />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">Qtd Total Unidades</label>
                  <input name="quantity" type="number" className="w-full bg-blue-50 p-4 rounded-2xl border-none font-bold text-blue-900 shadow-inner outline-none" required />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">Qtd de Caixas</label>
                  <input name="boxQuantity" type="number" className="w-full bg-blue-50 p-4 rounded-2xl border-none font-bold text-blue-900 shadow-inner outline-none" required />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">Preço Unitário (R$)</label>
                  <input name="unitPrice" type="number" step="0.001" className="w-full bg-blue-50 p-4 rounded-2xl border-none font-bold text-blue-900 shadow-inner outline-none" required />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">Nível de Alerta (Min)</label>
                  <input name="minStock" type="number" className="w-full bg-blue-50 p-4 rounded-2xl border-none font-bold text-blue-900 shadow-inner outline-none" required />
                </div>
                <div className="md:col-span-2">
                   <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">Lote Fabricante</label>
                   <input name="lot" type="text" className="w-full bg-blue-50 p-4 rounded-2xl border-none font-bold text-blue-900 shadow-inner outline-none" required />
                </div>
                <button type="submit" className="md:col-span-2 w-full py-6 bg-blue-600 text-white rounded-[25px] font-black uppercase text-xs shadow-xl flex items-center justify-center gap-3">
                  <Save size={18} /> Registrar Lote
                </button>
              </form>
            )}

            {/* FORM: PALETE */}
            {showForm === 'pallet' && (
              <form onSubmit={handleAddPallet} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">Cliente</label>
                  <select name="client" className="w-full bg-blue-50 p-4 rounded-2xl border-none font-bold text-blue-900 shadow-inner outline-none">
                    {CLIENT_LIST.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">Volume (ML)</label>
                  <input name="ml" type="number" className="w-full bg-blue-50 p-4 rounded-2xl border-none font-bold text-blue-900 shadow-inner outline-none" required />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">Cor</label>
                  <select name="color" className="w-full bg-blue-50 p-4 rounded-2xl border-none font-bold text-blue-900 shadow-inner outline-none">
                    {COLORS.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">Quantidade de Paletes</label>
                  <input name="palletQuantity" type="number" className="w-full bg-blue-50 p-4 rounded-2xl border-none font-bold text-blue-900 shadow-inner outline-none" required />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">Garrafas por Palete</label>
                  <input name="bottlesPerPallet" type="number" className="w-full bg-blue-50 p-4 rounded-2xl border-none font-bold text-blue-900 shadow-inner outline-none" required />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">Localização no Pátio</label>
                  <input name="location" type="text" className="w-full bg-blue-50 p-4 rounded-2xl border-none font-bold text-blue-900 shadow-inner outline-none" placeholder="Ex: Pátio Sul" />
                </div>
                <button type="submit" className="md:col-span-2 w-full py-6 bg-blue-600 text-white rounded-[25px] font-black uppercase text-xs shadow-xl flex items-center justify-center gap-3">
                  <Save size={18} /> Salvar Lote de Paletes
                </button>
              </form>
            )}

            {/* FORM: INSUMO */}
            {showForm === 'supply' && (
              <form onSubmit={handleAddSupply} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">Categoria</label>
                  <select name="category" className="w-full bg-blue-50 p-4 rounded-2xl border-none font-bold text-blue-900 shadow-inner outline-none">
                    <option value="Fita">Fita Adesiva</option>
                    <option value="Canetão">Canetão</option>
                    <option value="Fardo">Fardo / Sacaria</option>
                    <option value="EPI">EPI</option>
                    <option value="Ferramenta">Ferramenta / Estilete</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">Nome do Item</label>
                  <input name="name" type="text" className="w-full bg-blue-50 p-4 rounded-2xl border-none font-bold text-blue-900 shadow-inner outline-none" required />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">Unidade</label>
                  <select name="unit" className="w-full bg-blue-50 p-4 rounded-2xl border-none font-bold text-blue-900 shadow-inner outline-none">
                    <option value="Rolo">Rolo</option>
                    <option value="Unidade">Unidade</option>
                    <option value="Caixa">Caixa</option>
                    <option value="Saco">Saco</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">Qtd Atual</label>
                  <input name="quantity" type="number" className="w-full bg-blue-50 p-4 rounded-2xl border-none font-bold text-blue-900 shadow-inner outline-none" required />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">Preço Unitário (R$)</label>
                  <input name="unitPrice" type="number" step="0.01" className="w-full bg-blue-50 p-4 rounded-2xl border-none font-bold text-blue-900 shadow-inner outline-none" required />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">Mínimo (Alerta)</label>
                  <input name="minStock" type="number" className="w-full bg-blue-50 p-4 rounded-2xl border-none font-bold text-blue-900 shadow-inner outline-none" required />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">Fornecedor Habitual</label>
                  <input name="supplier" type="text" className="w-full bg-blue-50 p-4 rounded-2xl border-none font-bold text-blue-900 shadow-inner outline-none" />
                </div>
                <button type="submit" className="md:col-span-2 w-full py-6 bg-blue-600 text-white rounded-[25px] font-black uppercase text-xs shadow-xl flex items-center justify-center gap-3">
                  <Save size={18} /> Salvar Insumo
                </button>
              </form>
            )}

            {/* FORM: PEÇA */}
            {showForm === 'part' && (
              <form onSubmit={handleAddPart} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">Nome da Peça / Código</label>
                  <input name="name" type="text" className="w-full bg-blue-50 p-4 rounded-2xl border-none font-bold text-blue-900 shadow-inner outline-none" required />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">Máquina Alvo</label>
                  <select name="machineId" className="w-full bg-blue-50 p-4 rounded-2xl border-none font-bold text-blue-900 shadow-inner outline-none">
                    {MACHINES.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">Qtd em Estoque</label>
                  <input name="quantity" type="number" className="w-full bg-blue-50 p-4 rounded-2xl border-none font-bold text-blue-900 shadow-inner outline-none" required />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">Preço Unitário (R$)</label>
                  <input name="unitPrice" type="number" step="0.01" className="w-full bg-blue-50 p-4 rounded-2xl border-none font-bold text-blue-900 shadow-inner outline-none" required />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">Nível Crítico (Min)</label>
                  <input name="minStock" type="number" className="w-full bg-blue-50 p-4 rounded-2xl border-none font-bold text-blue-900 shadow-inner outline-none" required />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">Localização (Gaveta/Setor)</label>
                  <input name="location" type="text" className="w-full bg-blue-50 p-4 rounded-2xl border-none font-bold text-blue-900 shadow-inner outline-none" placeholder="Ex: Almoxarifado Técnico" />
                </div>
                <button type="submit" className="md:col-span-2 w-full py-6 bg-blue-600 text-white rounded-[25px] font-black uppercase text-xs shadow-xl flex items-center justify-center gap-3">
                  <Save size={18} /> Salvar Peça Técnica
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="text-center pt-8 border-t border-blue-50">
        <p className="text-[10px] font-black text-slate-300 uppercase tracking-[0.4em] flex items-center justify-center gap-2">
           <Scale size={14} /> Nexpet Stock Intelligence • Industrial Precision • {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  );
};

export default StockManager;
