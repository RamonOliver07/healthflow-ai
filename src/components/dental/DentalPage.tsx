import React, { useState } from 'react';
import {
  Smile, Scan, Plus, Edit2, Trash2, FileText, Camera, X, CheckCircle,
  AlertCircle, Clock, DollarSign, Eye, Download, Calendar
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { mockPatients, mockDentalRecords } from '../../data/mockData';
import type { Tooth, ToothStatus, DentalProcedure } from '../../types';

const toothStatusConfig: Record<ToothStatus, { label: string; color: string; bgColor: string }> = {
  healthy: { label: 'Saudável', color: 'text-green-500', bgColor: 'bg-green-500' },
  caries: { label: 'Cárie', color: 'text-red-500', bgColor: 'bg-red-500' },
  restoration: { label: 'Restauração', color: 'text-blue-500', bgColor: 'bg-blue-500' },
  canal: { label: 'Canal', color: 'text-purple-500', bgColor: 'bg-purple-500' },
  extraction: { label: 'Extração', color: 'text-gray-500', bgColor: 'bg-gray-500' },
  implant: { label: 'Implante', color: 'text-cyan-500', bgColor: 'bg-cyan-500' },
  prosthesis: { label: 'Prótese', color: 'text-amber-500', bgColor: 'bg-amber-500' },
  lesion: { label: 'Lesão', color: 'text-orange-500', bgColor: 'bg-orange-500' },
  fracture: { label: 'Fratura', color: 'text-rose-500', bgColor: 'bg-rose-500' }
};

const procedures = [
  { name: 'Restauração em Resina', cost: 350 },
  { name: 'Tratamento de Canal', cost: 1200 },
  { name: 'Extração', cost: 450 },
  { name: 'Implante Dentário', cost: 4500 },
  { name: 'Coroa de Porcelana', cost: 2500 },
  { name: 'Clareamento', cost: 800 },
  { name: 'Limpeza Proffi', cost: 150 }
];

const DentalPage: React.FC = () => {
  const { darkMode, patients, setCurrentPage } = useApp();
  const [selectedPatientId, setSelectedPatientId] = useState('');
  const [selectedTooth, setSelectedTooth] = useState<Tooth | null>(null);
  const [activeTab, setActiveTab] = useState<'odontogram' | 'history' | 'treatment' | 'budget'>('odontogram');
  const [showToothModal, setShowToothModal] = useState(false);
  const [toothNote, setToothNote] = useState('');

  const cardBase = darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200';
  const inputClass = darkMode
    ? 'bg-slate-700 border-slate-600 text-white placeholder:text-slate-400'
    : 'bg-slate-50 border-slate-200 text-slate-800 placeholder:text-slate-400';

  const selectedPatient = patients.find(p => p.id === selectedPatientId);
  const selectedDentalRecord = mockDentalRecords.find(r => r.patientId === selectedPatientId);

  const handleToothClick = (tooth: Tooth) => {
    setSelectedTooth(tooth);
    setToothNote(tooth.observations || '');
    setShowToothModal(true);
  };

  const getToothStyle = (status: ToothStatus) => {
    const config = toothStatusConfig[status];
    return {
      border: status === 'healthy' ? 'border-green-400' : `border-${config.bgColor.split('-')[1]}-400`,
      fill: config.bgColor
    };
  };

  const renderTooth = (tooth: Tooth, isLower: boolean) => {
    const isBackTooth = tooth.number % 10 >= 6;
    const config = toothStatusConfig[tooth.status];

    return (
      <button
        key={tooth.number}
        onClick={() => handleToothClick(tooth)}
        className={`relative group transition-transform hover:scale-110 ${isLower ? 'rotate-180' : ''}`}
      >
        <div className={`${isBackTooth ? 'w-12 h-14' : 'w-10 h-12'} relative`}>
          {/* Tooth shape */}
          <div className={`absolute inset-0 rounded-t-lg ${config.bgColor} ${tooth.status === 'extraction' ? 'opacity-30' : 'opacity-100'} transition-all group-hover:ring-2 group-hover:ring-cyan-500`}>
            {tooth.status === 'extraction' && (
              <div className="absolute inset-0 flex items-center justify-center">
                <X size={16} className="text-gray-500" />
              </div>
            )}
          </div>
          {/* Tooth number */}
          <div className={`absolute -bottom-5 left-1/2 -translate-x-1/2 text-xs font-medium ${
            darkMode ? 'text-slate-400' : 'text-slate-600'
          }`}>
            {tooth.number}
          </div>
        </div>
        {tooth.procedures.length > 0 && (
          <span className="absolute -top-1 -right-1 w-3 h-3 bg-cyan-500 rounded-full border-2 border-white dark:border-slate-800" />
        )}
      </button>
    );
  };

  const renderOdontogram = () => {
    if (!selectedDentalRecord) {
      return (
        <div className={`p-8 text-center rounded-xl ${darkMode ? 'bg-slate-700/50' : 'bg-slate-100'}`}>
          <Scan size={48} className={`mx-auto mb-4 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`} />
          <p className={darkMode ? 'text-slate-400' : 'text-slate-500'}>
            Nenhum registro odontológico encontrado. Gere um novo odontograma.
          </p>
          <button className="mt-4 px-4 py-2 rounded-xl bg-cyan-500 text-white hover:bg-cyan-600 transition">
            <Plus size={18} className="inline mr-2" />
            Criar Odontograma
          </button>
        </div>
      );
    }

    const upperTeeth = selectedDentalRecord.teeth.filter(t => t.quadrant === 1 || t.quadrant === 2);
    const lowerTeeth = selectedDentalRecord.teeth.filter(t => t.quadrant === 3 || t.quadrant === 4);

    return (
      <div className="space-y-8">
        {/* Legend */}
        <div className="flex flex-wrap gap-3">
          {Object.entries(toothStatusConfig).map(([status, config]) => (
            <div key={status} className="flex items-center gap-2">
              <div className={`w-4 h-4 rounded ${config.bgColor}`} />
              <span className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{config.label}</span>
            </div>
          ))}
        </div>

        {/* Upper arch */}
        <div className={`${cardBase} border rounded-2xl p-6`}>
          <h3 className={`text-sm font-semibold mb-4 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Arcada Superior
          </h3>
          <div className="flex justify-center gap-1">
            {/* Right side (11-18) */}
            {selectedDentalRecord.teeth.filter(t => t.quadrant === 1).map(t => renderTooth(t, false))}
            <div className="w-4" />
            {/* Left side (21-28) */}
            {selectedDentalRecord.teeth.filter(t => t.quadrant === 2).map(t => renderTooth(t, false)).reverse()}
          </div>
        </div>

        {/* Lower arch */}
        <div className={`${cardBase} border rounded-2xl p-6`}>
          <h3 className={`text-sm font-semibold mb-4 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Arcada Inferior
          </h3>
          <div className="flex justify-center gap-1">
            {/* Left side (31-38) */}
            {selectedDentalRecord.teeth.filter(t => t.quadrant === 3).map(t => renderTooth(t, true)).reverse()}
            <div className="w-4" />
            {/* Right side (41-48) */}
            {selectedDentalRecord.teeth.filter(t => t.quadrant === 4).map(t => renderTooth(t, true))}
          </div>
        </div>
      </div>
    );
  };

  const renderTreatmentPlan = () => {
    if (!selectedDentalRecord) return null;

    return (
      <div className="space-y-4">
        {selectedDentalRecord.treatmentPlan.map((proc, index) => (
          <div key={proc.id} className={`p-4 rounded-xl ${darkMode ? 'bg-slate-700/50' : 'bg-slate-50'} flex items-center justify-between`}>
            <div className="flex items-center gap-4">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                proc.status === 'completed' ? 'bg-green-500' :
                proc.status === 'in_progress' ? 'bg-amber-500' : 'bg-slate-400'
              } text-white`}>
                {proc.toothNumber}
              </div>
              <div>
                <p className={`font-medium ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                  {proc.type}
                </p>
                <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  Dente {proc.toothNumber} • R$ {proc.cost.toFixed(2)}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                proc.status === 'completed' ? 'bg-green-100 text-green-700' :
                proc.status === 'in_progress' ? 'bg-amber-100 text-amber-700' :
                'bg-slate-100 text-slate-600'
              }`}>
                {proc.status === 'completed' ? 'Concluído' : proc.status === 'in_progress' ? 'Em andamento' : 'Planejado'}
              </span>
              {proc.status === 'planned' && (
                <button className="px-3 py-1 rounded-lg bg-cyan-500 text-white text-sm hover:bg-cyan-600 transition">
                  Iniciar
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    );
  };

  const renderBudget = () => {
    if (!selectedDentalRecord?.budget) return null;

    const budget = selectedDentalRecord.budget;

    return (
      <div className="space-y-6">
        <div className={`${cardBase} border rounded-2xl p-6`}>
          <h3 className={`font-semibold mb-4 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
            Orçamento Odontológico
          </h3>
          <div className="space-y-3">
            {budget.procedures.map((proc, index) => (
              <div key={index} className={`flex justify-between p-3 rounded-lg ${darkMode ? 'bg-slate-700' : 'bg-slate-100'}`}>
                <span className={darkMode ? 'text-slate-300' : 'text-slate-600'}>{proc.name}</span>
                <span className={`font-medium ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                  R$ {proc.cost.toFixed(2)}
                </span>
              </div>
            ))}
            <div className={`flex justify-between p-3 rounded-lg border-t border-slate-200 dark:border-slate-600`}>
              <span className={`font-medium ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Subtotal</span>
              <span className={`font-medium ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                R$ {budget.total.toFixed(2)}
              </span>
            </div>
            {budget.discount > 0 && (
              <div className="flex justify-between text-green-500">
                <span>Desconto</span>
                <span>- R$ {budget.discount.toFixed(2)}</span>
              </div>
            )}
            <div className={`flex justify-between p-4 rounded-lg ${darkMode ? 'bg-cyan-900/30' : 'bg-cyan-50'}`}>
              <span className={`font-bold ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`}>Total</span>
              <span className={`text-xl font-bold ${darkMode ? 'text-cyan-400' : 'text-cyan-600'}`}>
                R$ {budget.finalTotal.toFixed(2)}
              </span>
            </div>
          </div>
          <div className={`mt-4 p-3 rounded-lg ${darkMode ? 'bg-slate-700' : 'bg-slate-100'}`}>
            <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              <strong>Forma de pagamento:</strong> {budget.paymentPlan}
            </p>
          </div>
        </div>

        <div className="flex gap-4">
          <button className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium shadow-lg hover:shadow-xl transition-all">
            <CheckCircle size={20} />
            Aprovar Orçamento
          </button>
          <button className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl border ${darkMode ? 'border-slate-600 text-slate-300 hover:bg-slate-700' : 'border-slate-200 text-slate-600 hover:bg-slate-50'} transition`}>
            <Download size={20} />
            PDF
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
            Odontologia
          </h1>
          <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Prontuário e plano de tratamento odontológico
          </p>
        </div>
      </div>

      {/* Patient Selection */}
      <div className={`${cardBase} border rounded-2xl p-4`}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
              Paciente
            </label>
            <select
              value={selectedPatientId}
              onChange={(e) => setSelectedPatientId(e.target.value)}
              className={`w-full px-4 py-3 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50`}
            >
              <option value="">Selecione o paciente</option>
              {patients.map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>
          {selectedPatient && (
            <>
              <div className={`p-3 rounded-xl ${darkMode ? 'bg-slate-700' : 'bg-slate-100'}`}>
                <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>CPF</p>
                <p className={`font-medium ${darkMode ? 'text-white' : 'text-slate-800'}`}>{selectedPatient.cpf}</p>
              </div>
              <div className={`p-3 rounded-xl ${darkMode ? 'bg-slate-700' : 'bg-slate-100'}`}>
                <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Atendimento</p>
                <p className={`font-medium ${selectedPatient.paymentMethod === 'sus' ? 'text-green-500' : 'text-blue-500'}`}>
                  {selectedPatient.paymentMethod === 'sus' ? 'SUS' : 'Convênio/Particular'}
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      {selectedPatientId && (
        <>
          {/* Tabs */}
          <div className={`flex flex-wrap gap-2 p-2 rounded-xl ${darkMode ? 'bg-slate-800' : 'bg-slate-100'}`}>
            {[
              { id: 'odontogram', label: 'Odontograma', icon: <Scan size={18} /> },
              { id: 'history', label: 'Histórico', icon: <Clock size={18} /> },
              { id: 'treatment', label: 'Plano de Tratamento', icon: <FileText size={18} /> },
              { id: 'budget', label: 'Orçamento', icon: <DollarSign size={18} /> },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
                  activeTab === tab.id
                    ? 'bg-cyan-500 text-white shadow-lg'
                    : darkMode ? 'text-slate-400 hover:bg-slate-700' : 'text-slate-600 hover:bg-slate-200'
                }`}
              >
                {tab.icon}
                <span className="font-medium">{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className={`${cardBase} border rounded-2xl p-6`}>
            {activeTab === 'odontogram' && renderOdontogram()}
            {activeTab === 'history' && (
              <div className={`p-8 text-center ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                <Clock size={48} className="mx-auto mb-4 opacity-50" />
                <p>Histórico odontológico será exibido aqui.</p>
              </div>
            )}
            {activeTab === 'treatment' && renderTreatmentPlan()}
            {activeTab === 'budget' && renderBudget()}
          </div>
        </>
      )}

      {/* Tooth Modal */}
      {showToothModal && selectedTooth && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className={`${cardBase} border rounded-2xl p-6 w-full max-w-md`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                Dente {selectedTooth.number}
              </h3>
              <button onClick={() => setShowToothModal(false)}>
                <X size={24} className={darkMode ? 'text-slate-400' : 'text-slate-500'} />
              </button>
            </div>
            <p className={`text-sm mb-2 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              {selectedTooth.name}
            </p>
            <div className={`mb-4 p-3 rounded-lg ${darkMode ? 'bg-slate-700' : 'bg-slate-100'}`}>
              <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Status atual:</p>
              <p className={`font-medium ${toothStatusConfig[selectedTooth.status].color}`}>
                {toothStatusConfig[selectedTooth.status].label}
              </p>
            </div>
            <div className="mb-4">
              <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
                Alterar Status
              </label>
              <select className={`w-full px-4 py-2 rounded-lg border ${inputClass}`}>
                {Object.entries(toothStatusConfig).map(([status, config]) => (
                  <option key={status} value={status} selected={status === selectedTooth.status}>
                    {config.label}
                  </option>
                ))}
              </select>
            </div>
            <div className="mb-4">
              <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
                Observações
              </label>
              <textarea
                value={toothNote}
                onChange={(e) => setToothNote(e.target.value)}
                rows={3}
                className={`w-full px-4 py-2 rounded-lg border ${inputClass} resize-none`}
              />
            </div>
            {selectedTooth.procedures.length > 0 && (
              <div className="mb-4">
                <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
                  Procedimentos Realizados
                </label>
                {selectedTooth.procedures.map(proc => (
                  <div key={proc.id} className={`p-2 rounded-lg ${darkMode ? 'bg-slate-600' : 'bg-slate-200'} mb-2`}>
                    <p className={`text-sm ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>{proc.type}</p>
                    <p className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-500'}`}>
                      {proc.date} • {proc.professional}
                    </p>
                  </div>
                ))}
              </div>
            )}
            <button className="w-full py-2 rounded-lg bg-cyan-500 text-white hover:bg-cyan-600 transition">
              Salvar Alterações
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DentalPage;
