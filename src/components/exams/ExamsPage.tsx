import React, { useState } from 'react';
import { FlaskConical, Plus, Filter, Search, Clock, CheckCircle, FileText, Eye, Upload } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { mockExamResults, mockPatients } from '../../data/mockData';

const ExamsPage: React.FC = () => {
  const { darkMode, setCurrentPage } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPatientId, setSelectedPatientId] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');

  const cardBase = darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200';
  const inputClass = darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-slate-50 border-slate-200 text-slate-800';

  const filteredExams = mockExamResults.filter(exam => {
    if (selectedPatientId && exam.patientId !== selectedPatientId) return false;
    return true;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'requested': return 'bg-amber-100 text-amber-700';
      case 'collected': return 'bg-blue-100 text-blue-700';
      case 'analyzing': return 'bg-purple-100 text-purple-700';
      case 'reported': return 'bg-green-100 text-green-700';
      case 'delivered': return 'bg-slate-100 text-slate-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  const getStatusLabel = (status: string) => {
    const labels: Record<string, string> = {
      requested: 'Solicitado', collected: 'Coletado', analyzing: 'Em Análise',
      reported: 'Laudado', delivered: 'Entregue'
    };
    return labels[status] || status;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>Exames</h1>
          <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Gerenciamento de exames laboratoriais e de imagem</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-cyan-500 text-cyan-500 hover:bg-cyan-500 hover:text-white transition">
            <Upload size={18} />
            Enviar Resultado
          </button>
          <button onClick={() => setCurrentPage('exams-3d')} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium shadow-lg">
            <FlaskConical size={18} />
            Análise 3D
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className={`${cardBase} border rounded-2xl p-4`}>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className={`absolute left-3 top-1/2 -translate-y-1/2 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`} size={18} />
            <input
              type="text"
              placeholder="Buscar exames..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-10 pr-4 py-2 rounded-xl border ${inputClass}`}
            />
          </div>
          <select
            value={selectedPatientId}
            onChange={(e) => setSelectedPatientId(e.target.value)}
            className={`px-4 py-2 rounded-xl border ${inputClass}`}
          >
            <option value="">Todos os pacientes</option>
            {mockPatients.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className={`px-4 py-2 rounded-xl border ${inputClass}`}
          >
            <option value="">Todos os status</option>
            <option value="requested">Solicitado</option>
            <option value="reported">Laudado</option>
          </select>
          <div className="flex gap-2">
            <button className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl bg-cyan-500 text-white">
              <Filter size={18} />
              Filtrar
            </button>
          </div>
        </div>
      </div>

      {/* Exams List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredExams.map(exam => {
          const patient = mockPatients.find(p => p.id === exam.patientId);
          return (
            <div key={exam.id} className={`${cardBase} border rounded-2xl p-4 hover:scale-[1.02] transition cursor-pointer`}
              onClick={() => setCurrentPage('exams-3d')}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white">
                    <FlaskConical size={20} />
                  </div>
                  <div>
                    <p className={`font-medium ${darkMode ? 'text-white' : 'text-slate-800'}`}>{exam.type}</p>
                    <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{patient?.name}</p>
                  </div>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBadge('reported')}`}>
                  {getStatusLabel('reported')}
                </span>
              </div>
              <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'} line-clamp-2 mb-3`}>
                {exam.findings.substring(0, 80)}...
              </p>
              <div className="flex items-center justify-between">
                <span className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                  {new Date(exam.reportedAt).toLocaleDateString('pt-BR')}
                </span>
                <button className="flex items-center gap-1 text-sm text-cyan-500 hover:text-cyan-600">
                  <Eye size={14} />
                  Ver Resultado
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ExamsPage;
