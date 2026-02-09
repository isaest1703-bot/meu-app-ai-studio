
import React, { useState } from 'react';
import { User } from '../types';
import { Settings, Shield, Lock, Trash2, Download, FileSpreadsheet, Key, Save } from 'lucide-react';
import { CODES } from '../constants';

const SettingsPage: React.FC<{ user: User }> = ({ user }) => {
  const [codes, setCodes] = useState(CODES);

  return (
    <div className="space-y-6 pb-20">
      <div>
        <h1 className="text-2xl font-bold text-blue-900">Configurações ADM</h1>
        <p className="text-slate-500 text-sm">Controle de sistema e acessos</p>
      </div>

      <div className="space-y-4">
        <section className="bg-white rounded-3xl p-6 shadow-sm border border-blue-50 space-y-4">
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center"><Key size={14} className="mr-2"/> Códigos de Acesso</h3>
          <div className="space-y-3">
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase">ADM</label>
              <input type="text" value={codes.ADM} onChange={e => setCodes({...codes, ADM: e.target.value})} className="w-full bg-blue-50 p-3 rounded-xl border-none font-bold" />
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase">Operador</label>
              <input type="text" value={codes.OPERATOR} onChange={e => setCodes({...codes, OPERATOR: e.target.value})} className="w-full bg-blue-50 p-3 rounded-xl border-none font-bold" />
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase">Auxiliar</label>
              <input type="text" value={codes.ASSISTANT} onChange={e => setCodes({...codes, ASSISTANT: e.target.value})} className="w-full bg-blue-50 p-3 rounded-xl border-none font-bold" />
            </div>
          </div>
          <button onClick={() => alert('Códigos salvos!')} className="w-full py-3 bg-blue-600 text-white rounded-xl font-bold text-xs uppercase shadow-lg shadow-blue-100 flex items-center justify-center">
            <Save size={16} className="mr-2"/> Atualizar Códigos
          </button>
        </section>

        <section className="bg-white rounded-3xl p-6 shadow-sm border border-blue-50 space-y-4">
          <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center"><FileSpreadsheet size={14} className="mr-2"/> Dados e Exportação</h3>
          <button className="w-full flex items-center justify-between p-4 bg-blue-50 rounded-2xl group">
            <span className="text-sm font-bold text-blue-900">Gerar Relatórios Consolidados</span>
            <Download size={18} className="text-blue-400"/>
          </button>
          <button className="w-full flex items-center justify-between p-4 bg-blue-50 rounded-2xl group">
            <span className="text-sm font-bold text-blue-900">Exportar Excel (Produção Mensal)</span>
            <FileSpreadsheet size={18} className="text-green-500"/>
          </button>
        </section>

        <section className="bg-red-50 rounded-3xl p-6 shadow-sm border border-red-100 space-y-4">
          <h3 className="text-xs font-black text-red-400 uppercase tracking-widest flex items-center"><Trash2 size={14} className="mr-2"/> Zona de Perigo</h3>
          <p className="text-[10px] text-red-400">Ações irreversíveis que impactam o banco de dados do sistema.</p>
          <button className="w-full p-4 bg-white border-2 border-red-100 rounded-2xl font-black text-xs text-red-500 uppercase tracking-widest shadow-sm active:bg-red-50">Limpar Histórico de Produção</button>
        </section>
      </div>
    </div>
  );
};

export default SettingsPage;
