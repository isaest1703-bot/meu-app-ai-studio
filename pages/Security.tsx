
import React from 'react';
import { ShieldCheck, AlertTriangle, CheckCircle, Info } from 'lucide-react';

const SecurityInfo: React.FC = () => {
  const measures = [
    { title: 'EPIs Obrigatórios', desc: 'Uso de óculos, protetor auricular e calçado de segurança.', icon: ShieldCheck, color: 'text-blue-500' },
    { title: 'Bloqueio de Máquinas', desc: 'Nunca realize manutenção sem o bloqueio LOTO.', icon: AlertTriangle, color: 'text-amber-500' },
    { title: 'Higiene e Organização', desc: 'Mantenha sua área de trabalho limpa e livre de obstruções.', icon: CheckCircle, color: 'text-green-500' },
  ];

  return (
    <div className="space-y-6 pb-20">
      <header>
        <h1 className="text-2xl font-bold text-blue-900">Segurança</h1>
        <p className="text-slate-500 text-sm">Protocolos e medidas preventivas</p>
      </header>

      <div className="space-y-4">
        {measures.map((m, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-blue-50 flex items-start">
            <div className={`w-12 h-12 rounded-2xl bg-slate-50 ${m.color} flex items-center justify-center mr-4 shrink-0`}>
              <m.icon size={24} />
            </div>
            <div>
              <h4 className="font-black text-blue-900 mb-1">{m.title}</h4>
              <p className="text-sm text-slate-600 leading-relaxed">{m.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-blue-600 p-8 rounded-3xl text-white shadow-xl shadow-blue-200 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-20"><Info size={80}/></div>
        <h3 className="text-xl font-black mb-2 relative z-10">Canal Direto</h3>
        <p className="text-blue-100 text-sm relative z-10">Qualquer irregularidade de segurança deve ser reportada imediatamente ao supervisor via aba "Relatar Problema".</p>
        <button className="mt-6 bg-white text-blue-600 px-6 py-2 rounded-xl font-bold text-sm">Emergência: Ligue 192</button>
      </div>
    </div>
  );
};

export default SecurityInfo;
