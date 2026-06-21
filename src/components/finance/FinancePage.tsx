import React, { useState } from 'react';
import { DollarSign, TrendingUp, TrendingDown, Receipt, CreditCard, Wallet, PieChart, Filter } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { mockFinancialRecords, mockPatients } from '../../data/mockData';

const FinancePage: React.FC = () => {
  const { darkMode } = useApp();
  const [activeTab, setActiveTab] = useState<'overview' | 'payments' | 'budgets' | 'reports'>('overview');

  const cardBase = darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200';

  const stats = [
    { label: 'Receita Mensal', value: 'R$ 45.230,00', icon: <TrendingUp size={20} />, change: '+12%', positive: true },
    { label: 'Pendências', value: 'R$ 8.500,00', icon: <Clock size={20} />, change: '-5%', positive: false },
    { label: 'Pagamentos Hoje', value: 'R$ 2.340,00', icon: <CreditCard size={20} />, change: '+8%', positive: true },
    { label: 'Orçamentos Ativos', value: '12', icon: <Receipt size={20} />, change: '+3', positive: true },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>Financeiro</h1>
          <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Gestão financeira da clínica</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div key={i} className={`${cardBase} border rounded-xl p-4`}>
            <div className="flex items-center gap-3 mb-2">
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${i === 0 ? 'from-green-500 to-emerald-600' : i === 1 ? 'from-amber-500 to-orange-600' : i === 2 ? 'from-cyan-500 to-blue-600' : 'from-purple-500 to-pink-600'} flex items-center justify-center text-white`}>
                {stat.icon}
              </div>
              <span className={`text-sm ${stat.positive ? 'text-green-500' : 'text-red-500'}`}>{stat.change}</span>
            </div>
            <p className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>{stat.value}</p>
            <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className={`flex flex-wrap gap-2 p-2 rounded-xl ${darkMode ? 'bg-slate-800' : 'bg-slate-100'}`}>
        {['overview', 'payments', 'budgets', 'reports'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as typeof activeTab)}
            className={`px-4 py-2 rounded-lg capitalize ${
              activeTab === tab ? 'bg-cyan-500 text-white shadow-lg' : darkMode ? 'text-slate-400 hover:bg-slate-700' : 'text-slate-600 hover:bg-slate-200'
            }`}
          >
            {tab === 'overview' ? 'Visão Geral' : tab === 'payments' ? 'Pagamentos' : tab === 'budgets' ? 'Orçamentos' : 'Relatórios'}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className={`${cardBase} border rounded-2xl p-6`}>
        <h3 className={`font-semibold mb-4 ${darkMode ? 'text-white' : 'text-slate-800'}`}>Transações Recentes</h3>
        <div className="space-y-3">
          {mockFinancialRecords.map(record => {
            const patient = mockPatients.find(p => p.id === record.patientId);
            return (
              <div key={record.id} className={`flex items-center justify-between p-3 rounded-xl ${darkMode ? 'bg-slate-700' : 'bg-slate-50'}`}>
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${record.type === 'payment' ? 'bg-green-500' : 'bg-amber-500'} text-white`}>
                    {record.type === 'payment' ? <DollarSign size={18} /> : <Receipt size={18} />}
                  </div>
                  <div>
                    <p className={`font-medium ${darkMode ? 'text-white' : 'text-slate-800'}`}>{record.description}</p>
                    <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{patient?.name}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-bold ${record.type === 'payment' ? 'text-green-500' : 'text-amber-500'}`}>
                    {record.type === 'payment' ? '+' : 'R$'} {record.amount.toFixed(2)}
                  </p>
                  <p className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                    {record.status === 'paid' ? 'Pago' : 'Pendente'}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FinancePage;
