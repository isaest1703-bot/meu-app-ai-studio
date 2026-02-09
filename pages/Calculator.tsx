
import React, { useState, useMemo } from 'react';
import { Calculator, RefreshCw, Settings2, Zap, PackageOpen, Diff, ClipboardList } from 'lucide-react';

interface BottleConfig {
  perBundle: number;
  bundlesPerPallet: number;
  editable?: boolean;
}

const BOTTLE_CONFIGS: Record<string, BottleConfig> = {
  '200ml': { perBundle: 450, bundlesPerPallet: 14 },
  '250ml': { perBundle: 406, bundlesPerPallet: 12 },
  '350ml': { perBundle: 325, bundlesPerPallet: 12 },
  '510ml': { perBundle: 253, bundlesPerPallet: 12 },
  '2L': { perBundle: 140, bundlesPerPallet: 8 },
  '2L CP': { perBundle: 120, bundlesPerPallet: 9 },
  '5L': { perBundle: 49, bundlesPerPallet: 8 },
  'Corote': { perBundle: 171, bundlesPerPallet: 19 },
  '600ml': { perBundle: 0, bundlesPerPallet: 0, editable: true },
  '1L': { perBundle: 0, bundlesPerPallet: 0, editable: true },
};

const ProductionCalculator: React.FC = () => {
  const [bottleType, setBottleType] = useState('2L');
  const [blownCount, setBlownCount] = useState(0);
  const [pallets, setPallets] = useState(0);
  const [bundles, setBundles] = useState(0);
  const [extraBottles, setExtraBottles] = useState(0);
  const [loss, setLoss] = useState(0);
  const [stockSubtract, setStockSubtract] = useState(0);
  const [prevShiftSubtract, setPrevShiftSubtract] = useState(0);

  // Estados para valores editáveis (600ml e 1L)
  const [manualPerBundle, setManualPerBundle] = useState(0);
  const [manualBundlesPerPallet, setManualBundlesPerPallet] = useState(0);

  const config = useMemo(() => {
    const baseConfig = BOTTLE_CONFIGS[bottleType];
    if (baseConfig.editable) {
      return {
        perBundle: manualPerBundle,
        bundlesPerPallet: manualBundlesPerPallet
      };
    }
    return baseConfig;
  }, [bottleType, manualPerBundle, manualBundlesPerPallet]);

  const result = useMemo(() => {
    const perBundle = config.perBundle;
    const bundlesPerPallet = config.bundlesPerPallet;
    const totalPerPallet = perBundle * bundlesPerPallet;

    const fromPallets = pallets * totalPerPallet;
    const fromBundles = bundles * perBundle;
    
    // Produção Embalada (Físico real nos pallets/fardos/avulsas)
    const packagedTotal = fromPallets + fromBundles + extraBottles;
    
    // Total que deve bater com o contador (Embalado + Perdas)
    const accountedTotal = packagedTotal + loss;
    
    // Subtrações (o que não foi produzido por este turno)
    const subtractions = stockSubtract + prevShiftSubtract;
    
    // Total Ajustado (O que foi realmente produzido pela máquina neste turno segundo a contagem física)
    const adjustedPhysicalTotal = accountedTotal - subtractions;
    
    // Diferença entre o total físico ajustado e o contador da máquina
    const difference = adjustedPhysicalTotal - blownCount;

    let diffStatus: 'Passou' | 'Faltou' | 'Bateu' = 'Bateu';
    if (difference > 0) diffStatus = 'Passou';
    else if (difference < 0) diffStatus = 'Faltou';

    // Memorial descritivo automático
    const description = `Cálculo para garrafa ${bottleType}: 
Físico Real: (${pallets} pallets x ${totalPerPallet} un) + (${bundles} fardos x ${perBundle} un) + ${extraBottles} avulsas = ${packagedTotal.toLocaleString()} un embaladas.
Contabilidade: ${packagedTotal.toLocaleString()} (embalado) + ${loss.toLocaleString()} (perda) = ${accountedTotal.toLocaleString()} un total contabilizado.
Ajuste: ${accountedTotal.toLocaleString()} (total) - ${subtractions.toLocaleString()} (estoque/turno anterior) = ${adjustedPhysicalTotal.toLocaleString()} un produzidas hoje.
Status Final: Comparado ao contador (${blownCount.toLocaleString()}), o saldo ${diffStatus === 'Passou' ? 'Passou ' + Math.abs(difference) : diffStatus === 'Faltou' ? 'Faltou ' + Math.abs(difference) : 'Bateu'} un.`;

    return {
      fromPallets,
      fromBundles,
      packagedTotal,
      accountedTotal,
      adjustedPhysicalTotal,
      difference,
      diffStatus,
      totalPerPallet,
      perBundle,
      description
    };
  }, [pallets, bundles, extraBottles, loss, stockSubtract, prevShiftSubtract, blownCount, config, bottleType]);

  const reset = () => {
    setBlownCount(0);
    setPallets(0); setBundles(0); setExtraBottles(0); setLoss(0);
    setStockSubtract(0); setPrevShiftSubtract(0);
    setManualPerBundle(0); setManualBundlesPerPallet(0);
  };

  return (
    <div className="max-w-md mx-auto space-y-6 pb-10">
      <header className="flex items-center justify-between bg-blue-600 p-6 -mx-4 -mt-4 text-white rounded-b-[40px] shadow-lg">
        <div>
          <h1 className="text-2xl font-black flex items-center">
            <Calculator className="mr-2" /> Calculadora
          </h1>
          <p className="text-blue-100 text-[10px] font-black uppercase tracking-widest">Nexpet Industrial Precision</p>
        </div>
        <button onClick={reset} className="p-3 bg-blue-500 rounded-2xl active:scale-90 transition-transform shadow-inner">
          <RefreshCw size={20} />
        </button>
      </header>

      <section className="bg-white p-6 rounded-[32px] shadow-sm border border-blue-50 space-y-6">
        <div>
          <label className="block text-[10px] font-black text-slate-400 mb-2 uppercase tracking-widest">Selecione a Garrafa</label>
          <div className="grid grid-cols-3 gap-2">
            {Object.keys(BOTTLE_CONFIGS).map(type => (
              <button
                key={type}
                onClick={() => setBottleType(type)}
                className={`py-3 rounded-xl font-black text-[10px] uppercase transition-all ${
                  bottleType === type 
                  ? 'bg-blue-600 text-white shadow-md scale-105 z-10' 
                  : 'bg-blue-50 text-blue-400 hover:bg-blue-100'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-blue-50 p-4 rounded-3xl border border-blue-100">
          <label className="block text-[10px] font-black text-blue-900 mb-1 uppercase tracking-widest flex items-center">
            <Zap size={12} className="mr-1 text-amber-500 fill-amber-500" /> Produção Soprada (Contador)
          </label>
          <input 
            type="number" 
            value={blownCount || ''} 
            onChange={(e) => setBlownCount(Number(e.target.value))} 
            className="w-full bg-white p-4 rounded-2xl border-none outline-none focus:ring-2 focus:ring-blue-300 font-black text-2xl text-blue-900" 
            placeholder="0" 
          />
        </div>

        {BOTTLE_CONFIGS[bottleType].editable && (
          <div className="grid grid-cols-2 gap-4 p-4 bg-blue-50/50 rounded-2xl border border-blue-100 animate-slideIn">
            <div className="col-span-2 flex items-center mb-1">
              <Settings2 size={12} className="text-blue-500 mr-1" />
              <span className="text-[9px] font-black text-blue-900 uppercase">Ajustar Valores do Molde</span>
            </div>
            <div>
              <label className="block text-[8px] font-black text-slate-400 mb-1 uppercase">Garr. p/ Fardo</label>
              <input 
                type="number" 
                value={manualPerBundle || ''} 
                onChange={(e) => setManualPerBundle(Number(e.target.value))} 
                className="w-full bg-white p-3 rounded-xl border-none font-bold text-blue-600 shadow-sm"
                placeholder="Ex: 24"
              />
            </div>
            <div>
              <label className="block text-[8px] font-black text-slate-400 mb-1 uppercase">Fardos p/ Palet</label>
              <input 
                type="number" 
                value={manualBundlesPerPallet || ''} 
                onChange={(e) => setManualBundlesPerPallet(Number(e.target.value))} 
                className="w-full bg-white p-3 rounded-xl border-none font-bold text-blue-600 shadow-sm"
                placeholder="Ex: 60"
              />
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-1">
            <label className="block text-[10px] font-black text-slate-400 mb-1 uppercase">Pallets</label>
            <input 
              type="number" 
              value={pallets || ''} 
              onChange={(e) => setPallets(Number(e.target.value))} 
              className="w-full bg-blue-50 p-4 rounded-2xl border-none outline-none focus:ring-2 focus:ring-blue-200 font-black text-lg text-blue-900" 
              placeholder="0" 
            />
          </div>
          <div className="col-span-1">
            <label className="block text-[10px] font-black text-slate-400 mb-1 uppercase">Fardos Avulsos</label>
            <input 
              type="number" 
              value={bundles || ''} 
              onChange={(e) => setBundles(Number(e.target.value))} 
              className="w-full bg-blue-50 p-4 rounded-2xl border-none outline-none focus:ring-2 focus:ring-blue-200 font-black text-lg text-blue-900" 
              placeholder="0" 
            />
          </div>
          <div className="col-span-1">
            <label className="block text-[10px] font-black text-slate-400 mb-1 uppercase">Garr. Avulsas</label>
            <input 
              type="number" 
              value={extraBottles || ''} 
              onChange={(e) => setExtraBottles(Number(e.target.value))} 
              className="w-full bg-blue-50 p-4 rounded-2xl border-none outline-none focus:ring-2 focus:ring-blue-200 font-black text-lg text-blue-900" 
              placeholder="0" 
            />
          </div>
          <div className="col-span-1">
            <label className="block text-[10px] font-black text-red-400 mb-1 uppercase text-right">Perda (+)</label>
            <input 
              type="number" 
              value={loss || ''} 
              onChange={(e) => setLoss(Number(e.target.value))} 
              className="w-full bg-red-50 p-4 rounded-2xl border-none outline-none focus:ring-2 focus:ring-red-200 font-black text-lg text-red-600 text-right" 
              placeholder="0" 
            />
          </div>
          
          <div className="col-span-2 p-5 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200 space-y-4">
            <h4 className="text-[8px] font-black text-slate-400 uppercase text-center tracking-widest">Subtrações (Estoque / Turno Anterior)</h4>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[9px] font-black text-slate-500 mb-1 uppercase text-center">Do Estoque (-)</label>
                <input 
                  type="number" 
                  value={stockSubtract || ''} 
                  onChange={(e) => setStockSubtract(Number(e.target.value))} 
                  className="w-full bg-white p-3 rounded-xl border-none font-bold text-slate-600 shadow-sm text-center" 
                  placeholder="0" 
                />
              </div>
              <div>
                <label className="block text-[9px] font-black text-slate-500 mb-1 uppercase text-center">Turno Anterior (-)</label>
                <input 
                  type="number" 
                  value={prevShiftSubtract || ''} 
                  onChange={(e) => setPrevShiftSubtract(Number(e.target.value))} 
                  className="w-full bg-white p-3 rounded-xl border-none font-bold text-slate-600 shadow-sm text-center" 
                  placeholder="0" 
                />
              </div>
            </div>
            <p className="text-[7px] text-slate-400 font-black uppercase text-center italic">Estas garrafas serão removidas do físico total antes da comparação.</p>
          </div>
        </div>
      </section>

      <section className="bg-blue-900 p-6 rounded-[40px] shadow-2xl text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-800 rounded-full blur-3xl opacity-50 -mr-10 -mt-10"></div>
        <h3 className="text-blue-300 text-[10px] font-black uppercase mb-6 tracking-widest text-center border-b border-blue-800 pb-2 relative">Resumo de Produção</h3>
        
        <div className="space-y-4 font-mono text-xs relative">
          <div className="flex justify-between items-center text-blue-100">
            <div className="flex items-center">
              <Zap size={12} className="mr-2 text-amber-500" />
              <span className="opacity-70">Produção soprada</span>
            </div>
            <span className="font-black text-blue-200">{blownCount.toLocaleString()}</span>
          </div>

          <div className="flex justify-between items-center text-blue-100">
            <div className="flex items-center">
              <PackageOpen size={12} className="mr-2 text-blue-400" />
              <span className="opacity-70">Produção embalada</span>
            </div>
            <span className="font-black text-white">{result.packagedTotal.toLocaleString()}</span>
          </div>

          <div className="flex flex-col py-3 border-y border-blue-800/50 space-y-2">
            <div className="flex justify-between items-center text-blue-100 opacity-60">
              <span className="text-[10px] font-black uppercase">Físico Ajustado</span>
              <span className="font-black">{result.adjustedPhysicalTotal.toLocaleString()} un</span>
            </div>
            
            <div className="flex justify-between items-center pt-2">
              <div className="flex items-center">
                <Diff size={12} className="mr-2 text-slate-400" />
                <span className="text-[10px] font-black uppercase">Status do Saldo</span>
              </div>
              <span className={`font-black uppercase text-[10px] px-2 py-0.5 rounded ${
                result.diffStatus === 'Passou' ? 'bg-green-500/20 text-green-400' : 
                result.diffStatus === 'Faltou' ? 'bg-red-500/20 text-red-400' : 
                'bg-blue-500/20 text-blue-400'
              }`}>
                {result.diffStatus}
              </span>
            </div>
          </div>

          <div className="pt-2 space-y-2 opacity-60">
            <div className="flex justify-between items-center text-[10px]">
              <span>Perdas Registradas</span>
              <span>+{loss.toLocaleString()}</span>
            </div>
            <div className="flex justify-between items-center text-[10px]">
              <span>Total Subtraído</span>
              <span>-{ (stockSubtract + prevShiftSubtract).toLocaleString() }</span>
            </div>
          </div>
          
          <div className="border-t-2 border-dashed border-blue-700 pt-8 flex flex-col items-center">
            <span className="text-blue-400 text-[10px] font-black uppercase mb-2 tracking-[0.2em]">Diferença Final</span>
            <div className="flex flex-col items-center">
              <span className={`text-7xl font-black tracking-tighter drop-shadow-sm ${
                result.diffStatus === 'Passou' ? 'text-green-400' : 
                result.diffStatus === 'Faltou' ? 'text-red-400' : 
                'text-blue-300'
              }`}>
                {result.diffStatus === 'Bateu' ? 'OK' : Math.abs(result.difference).toLocaleString()}
              </span>
              <span className={`text-[10px] font-black uppercase mt-1 ${
                result.diffStatus === 'Passou' ? 'text-green-500' : 
                result.diffStatus === 'Faltou' ? 'text-red-500' : 
                'text-blue-400'
              }`}>
                {result.diffStatus === 'Passou' ? 'Garrafas a mais' : 
                 result.diffStatus === 'Faltou' ? 'Garrafas a menos' : 
                 'Contagem Exata'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Descrição Automática do Cálculo */}
      <section className="bg-white p-6 rounded-[32px] shadow-sm border border-blue-50 animate-slideIn">
        <div className="flex items-center mb-3 text-blue-900 border-b border-blue-50 pb-2">
          <ClipboardList size={16} className="mr-2 text-blue-400" />
          <h3 className="text-[10px] font-black uppercase tracking-widest">Memorial Descritivo do Cálculo</h3>
        </div>
        <div className="bg-blue-50/50 p-4 rounded-2xl border border-blue-100/50">
           <pre className="text-[11px] font-mono text-blue-800 whitespace-pre-wrap leading-relaxed">
             {result.description}
           </pre>
        </div>
        <p className="mt-4 text-[9px] text-slate-400 italic text-center">O memorial acima ajusta o físico real subtraindo o que já existia na linha.</p>
      </section>
      
      <div className="text-center">
        <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest">Nexpet Precise v3.9 • Refined Logic</p>
      </div>
    </div>
  );
};

export default ProductionCalculator;
