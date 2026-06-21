import React, { useState } from 'react';
import {
  Users, Search, Filter, Eye, Calendar, FileText, Pill, TestTube,
  AlertCircle, Heart, MapPin, Phone, Mail, Clock, ChevronRight,
  Activity, ClipboardList, Download, Plus, X, Edit2, User
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { Patient } from '../../types';
import { mockPatients, mockConsultations, mockTriages } from '../../data/mockData';

type ViewMode = 'list' | 'profile';
type Tab = 'overview' | 'history' | 'exams' | 'prescriptions' | 'documents' | 'timeline';

const PatientsPage: React.FC = () => {
  const { darkMode, patients, currentPatient, setCurrentPatient } = useApp();
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(currentPatient);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [showFilters, setShowFilters] = useState(false);

  const cardBase = darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200';
  const inputClass = darkMode
    ? 'bg-slate-700 border-slate-600 text-white placeholder:text-slate-400'
    : 'bg-slate-50 border-slate-200 text-slate-800 placeholder:text-slate-400';

  const filteredPatients = patients.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.cpf.includes(searchQuery) ||
    p.phone.includes(searchQuery)
  );

  const handleViewPatient = (patient: Patient) => {
    setSelectedPatient(patient);
    setCurrentPatient(patient);
    setViewMode('profile');
    setActiveTab('overview');
  };

  const getAge = (birthDate: string) => {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  };

  const getStatusBadge = (status: string) => {
    const styles: Record<string, string> = {
      waiting: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
      triage: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
      consultation: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400',
      exam: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
      finished: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
    };
    return styles[status] || 'bg-slate-100 text-slate-700';
  };

  const getStatusLabel = (status: string) => {
    const labels: Record<string, string> = {
      waiting: 'Aguardando', triage: 'Em Triagem', consultation: 'Em Consulta',
      exam: 'Em Exame', finished: 'Finalizado'
    };
    return labels[status] || status;
  };

  const getPaymentLabel = (method: string) => {
    const labels: Record<string, string> = {
      sus: 'SUS',
      insurance: 'Convênio',
      private: 'Particular'
    };
    return labels[method] || method;
  };

  const patientConsultations = selectedPatient
    ? mockConsultations.filter(c => c.patientId === selectedPatient.id)
    : [];

  const patientTriages = selectedPatient
    ? mockTriages.filter(t => t.patientId === selectedPatient.id)
    : [];

  const timelineEvents = selectedPatient ? [
    ...patientConsultations.map(c => ({
      type: 'consultation' as const,
      date: c.date,
      title: `Consulta - ${c.specialty}`,
      description: c.mainComplaint,
      professional: c.professional.name
    })),
    ...patientTriages.map(t => ({
      type: 'triage' as const,
      date: t.date,
      title: 'Triagem',
      description: t.mainComplaint,
      professional: t.nurse.name
    }))
  ].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()) : [];

  const renderPatientList = () => (
    <>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
            Pacientes
          </h1>
          <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Gerenciar prontuários e histórico dos pacientes
          </p>
        </div>
      </div>

      {/* Search */}
      <div className={`${cardBase} border rounded-2xl p-4 mb-6`}>
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className={`absolute left-4 top-1/2 -translate-y-1/2 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`} size={20} />
            <input
              type="text"
              placeholder="Buscar por nome, CPF ou telefone..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-12 pr-4 py-3 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all`}
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl border ${darkMode ? 'border-slate-600 hover:bg-slate-700' : 'border-slate-200 hover:bg-slate-50'} transition`}
          >
            <Filter size={20} className={darkMode ? 'text-slate-400' : 'text-slate-500'} />
            <span className={darkMode ? 'text-slate-300' : 'text-slate-600'}>Filtros</span>
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Total de Pacientes', value: patients.length, icon: <Users size={20} />, color: 'from-cyan-500 to-blue-600' },
          { label: 'Cadastrados Hoje', value: 12, icon: <Plus size={20} />, color: 'from-green-500 to-emerald-600' },
          { label: 'Em Atendimento', value: patients.filter(p => p.status === 'consultation' || p.status === 'triage').length, icon: <Activity size={20} />, color: 'from-amber-500 to-orange-600' },
          { label: 'Alertas Ativos', value: 3, icon: <AlertCircle size={20} />, color: 'from-red-500 to-rose-600' },
        ].map((stat, i) => (
          <div key={i} className={`${cardBase} border rounded-xl p-4`}>
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center text-white`}>
                {stat.icon}
              </div>
              <div>
                <p className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>{stat.value}</p>
                <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{stat.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Patient Table */}
      <div className={`${cardBase} border rounded-2xl overflow-hidden`}>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className={`${darkMode ? 'bg-slate-700' : 'bg-slate-50'}`}>
              <tr>
                <th className={`px-6 py-4 text-left text-sm font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>Paciente</th>
                <th className={`px-6 py-4 text-left text-sm font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-600'} hidden md:table-cell`}>CPF / CNS</th>
                <th className={`px-6 py-4 text-left text-sm font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-600'} hidden lg:table-cell`}>Contato</th>
                <th className={`px-6 py-4 text-left text-sm font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-600'} hidden lg:table-cell`}>Atendimento</th>
                <th className={`px-6 py-4 text-center text-sm font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>Status</th>
                <th className={`px-6 py-4 text-center text-sm font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>Ações</th>
              </tr>
            </thead>
            <tbody className={`divide-y ${darkMode ? 'divide-slate-700' : 'divide-slate-200'}`}>
              {filteredPatients.map((patient) => (
                <tr key={patient.id} className={`${darkMode ? 'hover:bg-slate-700/50' : 'hover:bg-slate-50'} transition`}>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white text-sm font-medium">
                        {patient.name.charAt(0)}
                      </div>
                      <div>
                        <p className={`font-medium ${darkMode ? 'text-white' : 'text-slate-800'}`}>{patient.name}</p>
                        <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                          {getAge(patient.birthDate)} anos • {patient.gender === 'male' ? 'M' : patient.gender === 'female' ? 'F' : 'Outro'}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className={`px-6 py-4 hidden md:table-cell`}>
                    <p className={`text-sm ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>{patient.cpf}</p>
                    {patient.cns && (
                      <p className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>CNS: {patient.cns}</p>
                    )}
                  </td>
                  <td className={`px-6 py-4 hidden lg:table-cell`}>
                    <p className={`text-sm ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>{patient.phone}</p>
                    {patient.email && (
                      <p className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>{patient.email}</p>
                    )}
                  </td>
                  <td className={`px-6 py-4 hidden lg:table-cell`}>
                    <span className={`text-sm font-medium ${
                      patient.paymentMethod === 'sus' ? 'text-green-500' :
                      patient.paymentMethod === 'insurance' ? 'text-blue-500' : 'text-purple-500'
                    }`}>
                      {getPaymentLabel(patient.paymentMethod)}
                    </span>
                    {patient.insurance && (
                      <p className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>{patient.insurance.name}</p>
                    )}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadge(patient.status)}`}>
                      {getStatusLabel(patient.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => handleViewPatient(patient)}
                        className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-cyan-500 text-white text-sm hover:bg-cyan-600 transition"
                      >
                        <Eye size={14} />
                        Ver
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );

  const renderPatientProfile = () => {
    if (!selectedPatient) return null;

    const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
      { id: 'overview', label: 'Visão Geral', icon: <User size={18} /> },
      { id: 'history', label: 'Histórico', icon: <ClipboardList size={18} /> },
      { id: 'exams', label: 'Exames', icon: <TestTube size={18} /> },
      { id: 'prescriptions', label: 'Prescrições', icon: <Pill size={18} /> },
      { id: 'documents', label: 'Documentos', icon: <FileText size={18} /> },
      { id: 'timeline', label: 'Linha do Tempo', icon: <Clock size={18} /> },
    ];

    return (
      <>
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg ${darkMode ? 'hover:bg-slate-700' : 'hover:bg-slate-100'} transition`}
            >
              <ChevronRight size={20} className={`rotate-180 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`} />
            </button>
            <div>
              <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                Prontuário do Paciente
              </h1>
              <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                Histórico clínico completo
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className={`flex items-center gap-2 px-4 py-2 rounded-lg ${darkMode ? 'bg-slate-700 hover:bg-slate-600' : 'bg-slate-100 hover:bg-slate-200'} transition`}>
              <Download size={18} className={darkMode ? 'text-slate-300' : 'text-slate-600'} />
              <span className={darkMode ? 'text-slate-300' : 'text-slate-600'}>Exportar</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-500 text-white hover:bg-cyan-600 transition">
              <Edit2 size={18} />
              Editar
            </button>
          </div>
        </div>

        {/* Patient Card */}
        <div className={`${cardBase} border rounded-2xl p-6 mb-6`}>
          <div className="flex flex-col lg:flex-row lg:items-start gap-6">
            {/* Avatar and Basic Info */}
            <div className="flex items-center gap-4">
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white text-3xl font-bold shadow-lg shadow-cyan-500/20">
                {selectedPatient.name.charAt(0)}
              </div>
              <div>
                <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                  {selectedPatient.name}
                </h2>
                <div className="flex flex-wrap items-center gap-3 mt-2">
                  <span className={`px-3 py-1 rounded-full text-sm ${getStatusBadge(selectedPatient.status)}`}>
                    {getStatusLabel(selectedPatient.status)}
                  </span>
                  <span className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    {getAge(selectedPatient.birthDate)} anos
                  </span>
                  <span className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    {selectedPatient.gender === 'male' ? 'Masculino' : selectedPatient.gender === 'female' ? 'Feminino' : 'Outro'}
                  </span>
                </div>
              </div>
            </div>

            {/* Info Grid */}
            <div className="flex-1 grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className={`p-3 rounded-xl ${darkMode ? 'bg-slate-700/50' : 'bg-slate-50'}`}>
                <p className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>CPF</p>
                <p className={`font-medium ${darkMode ? 'text-white' : 'text-slate-800'}`}>{selectedPatient.cpf}</p>
              </div>
              <div className={`p-3 rounded-xl ${darkMode ? 'bg-slate-700/50' : 'bg-slate-50'}`}>
                <p className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Nascimento</p>
                <p className={`font-medium ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                  {new Date(selectedPatient.birthDate).toLocaleDateString('pt-BR')}
                </p>
              </div>
              <div className={`p-3 rounded-xl ${darkMode ? 'bg-slate-700/50' : 'bg-slate-50'}`}>
                <p className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Tipo Sanguíneo</p>
                <p className={`font-medium ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                  {selectedPatient.bloodType || 'N/A'}
                </p>
              </div>
              <div className={`p-3 rounded-xl ${darkMode ? 'bg-slate-700/50' : 'bg-slate-50'}`}>
                <p className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Atendimento</p>
                <p className={`font-medium ${selectedPatient.paymentMethod === 'sus' ? 'text-green-500' : 'text-blue-500'}`}>
                  {getPaymentLabel(selectedPatient.paymentMethod)}
                </p>
              </div>
            </div>
          </div>

          {/* Alerts */}
          {(selectedPatient.allergies.length > 0 || selectedPatient.chronicDiseases.length > 0) && (
            <div className="mt-4 p-4 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
              <div className="flex items-center gap-2 mb-2">
                <AlertCircle size={18} className="text-red-500" />
                <span className="font-medium text-red-700 dark:text-red-400">Alertas de Saúde</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {selectedPatient.allergies.length > 0 && (
                  <div>
                    <p className="text-xs text-red-500 mb-1">Alergias</p>
                    <p className="text-sm text-red-700 dark:text-red-300">{selectedPatient.allergies.join(', ')}</p>
                  </div>
                )}
                {selectedPatient.chronicDiseases.length > 0 && (
                  <div>
                    <p className="text-xs text-red-500 mb-1">Doenças Crônicas</p>
                    <p className="text-sm text-red-700 dark:text-red-300">{selectedPatient.chronicDiseases.join(', ')}</p>
                  </div>
                )}
                {selectedPatient.currentMedications.length > 0 && (
                  <div>
                    <p className="text-xs text-red-500 mb-1">Medicamentos Atuais</p>
                    <p className="text-sm text-red-700 dark:text-red-300">{selectedPatient.currentMedications.join(', ')}</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Tabs */}
        <div className={`flex flex-wrap gap-2 mb-6 p-1 rounded-xl ${darkMode ? 'bg-slate-800' : 'bg-slate-100'}`}>
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
                activeTab === tab.id
                  ? 'bg-cyan-500 text-white shadow-lg'
                  : darkMode ? 'text-slate-400 hover:bg-slate-700' : 'text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tab.icon}
              <span className="text-sm font-medium">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className={`${cardBase} border rounded-2xl p-6`}>
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Contact Info */}
              <div className={`p-4 rounded-xl ${darkMode ? 'bg-slate-700/50' : 'bg-slate-50'}`}>
                <h3 className={`font-semibold mb-4 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                  Contato
                </h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Phone size={18} className={darkMode ? 'text-slate-400' : 'text-slate-500'} />
                    <span className={darkMode ? 'text-slate-300' : 'text-slate-600'}>{selectedPatient.phone}</span>
                  </div>
                  {selectedPatient.email && (
                    <div className="flex items-center gap-3">
                      <Mail size={18} className={darkMode ? 'text-slate-400' : 'text-slate-500'} />
                      <span className={darkMode ? 'text-slate-300' : 'text-slate-600'}>{selectedPatient.email}</span>
                    </div>
                  )}
                  <div className="flex items-start gap-3">
                    <MapPin size={18} className={`${darkMode ? 'text-slate-400' : 'text-slate-500'} mt-0.5`} />
                    <span className={darkMode ? 'text-slate-300' : 'text-slate-600'}>
                      {selectedPatient.address.street}, {selectedPatient.address.number}
                      {selectedPatient.address.complement && ` - ${selectedPatient.address.complement}`}
                      <br />
                      {selectedPatient.address.neighborhood} - {selectedPatient.address.city}/{selectedPatient.address.state}
                    </span>
                  </div>
                </div>
              </div>

              {/* Emergency Contact */}
              <div className={`p-4 rounded-xl ${darkMode ? 'bg-slate-700/50' : 'bg-slate-50'}`}>
                <h3 className={`font-semibold mb-4 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                  Contato de Emergência
                </h3>
                <div className="space-y-2">
                  <p className={`font-medium ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                    {selectedPatient.emergencyContact.name}
                  </p>
                  <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    {selectedPatient.emergencyContact.relationship}
                  </p>
                  <p className={`text-sm ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                    {selectedPatient.emergencyContact.phone}
                  </p>
                </div>
              </div>

              {/* Insurance */}
              {selectedPatient.insurance && (
                <div className={`p-4 rounded-xl ${darkMode ? 'bg-slate-700/50' : 'bg-slate-50'}`}>
                  <h3 className={`font-semibold mb-4 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                    Convênio
                  </h3>
                  <div className="space-y-2">
                    <p className={`font-medium ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                      {selectedPatient.insurance.name}
                    </p>
                    <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                      Carteira: {selectedPatient.insurance.cardNumber}
                    </p>
                    <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                      Validade: {selectedPatient.insurance.validUntil}
                    </p>
                  </div>
                </div>
              )}

              {/* Registration Info */}
              <div className={`p-4 rounded-xl ${darkMode ? 'bg-slate-700/50' : 'bg-slate-50'}`}>
                <h3 className={`font-semibold mb-4 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                  Cadastro
                </h3>
                <div className="space-y-2">
                  <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    Cadastrado em: {new Date(selectedPatient.createdAt).toLocaleDateString('pt-BR')}
                  </p>
                  <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    Última atualização: {new Date(selectedPatient.updatedAt).toLocaleDateString('pt-BR')}
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'history' && (
            <div className="space-y-4">
              <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                Histórico de Atendimentos
              </h3>
              {patientConsultations.length > 0 ? (
                patientConsultations.map(consult => (
                  <div key={consult.id} className={`p-4 rounded-xl ${darkMode ? 'bg-slate-700/30' : 'bg-slate-50'}`}>
                    <div className="flex items-start justify-between">
                      <div>
                        <p className={`font-medium ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                          {consult.specialty} - {new Date(consult.date).toLocaleDateString('pt-BR')}
                        </p>
                        <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'} mt-1`}>
                          Profissional: {consult.professional.name}
                        </p>
                        <p className={`text-sm ${darkMode ? 'text-slate-300' : 'text-slate-600'} mt-2`}>
                          <strong>Queixa:</strong> {consult.mainComplaint}
                        </p>
                      </div>
                      <button className={`text-sm text-cyan-500 hover:text-cyan-600`}>Ver detalhes</button>
                    </div>
                  </div>
                ))
              ) : (
                <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  Nenhum atendimento registrado.
                </p>
              )}
            </div>
          )}

          {activeTab === 'exams' && (
            <div className="space-y-4">
              <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                Exames Realizados
              </h3>
              <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                Nenhum exame registrado para este paciente.
              </p>
            </div>
          )}

          {activeTab === 'prescriptions' && (
            <div className="space-y-4">
              <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                Prescrições
              </h3>
              {patientConsultations.flatMap(c => c.prescriptions).length > 0 ? (
                patientConsultations.flatMap(c => c.prescriptions).map(presc => (
                  <div key={presc.id} className={`p-4 rounded-xl ${darkMode ? 'bg-slate-700/30' : 'bg-slate-50'}`}>
                    <p className={`font-medium ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                      {presc.medication} {presc.dosage}
                    </p>
                    <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'} mt-1`}>
                      {presc.frequency} por {presc.duration}
                    </p>
                    <p className={`text-sm ${darkMode ? 'text-slate-300' : 'text-slate-600'} mt-2`}>
                      {presc.instructions}
                    </p>
                  </div>
                ))
              ) : (
                <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  Nenhuma prescrição registrada.
                </p>
              )}
            </div>
          )}

          {activeTab === 'documents' && (
            <div className="space-y-4">
              <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                Documentos
              </h3>
              <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                Nenhum documento anexado.
              </p>
            </div>
          )}

          {activeTab === 'timeline' && (
            <div className="relative">
              <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-slate-200 dark:bg-slate-700" />
              <div className="space-y-6">
                {timelineEvents.map((event, index) => (
                  <div key={index} className="relative pl-10">
                    <div className={`absolute left-2 w-4 h-4 rounded-full ${
                      event.type === 'consultation' ? 'bg-cyan-500' : 'bg-amber-500'
                    } ring-4 ${darkMode ? 'ring-slate-800' : 'ring-white'}`} />
                    <div className={`p-4 rounded-xl ${darkMode ? 'bg-slate-700/30' : 'bg-slate-50'}`}>
                      <div className="flex items-start justify-between">
                        <div>
                          <p className={`font-medium ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                            {event.title}
                          </p>
                          <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'} mt-1`}>
                            {event.professional}
                          </p>
                          <p className={`text-sm ${darkMode ? 'text-slate-300' : 'text-slate-600'} mt-2`}>
                            {event.description}
                          </p>
                        </div>
                        <span className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                          {new Date(event.date).toLocaleDateString('pt-BR')}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
                {timelineEvents.length === 0 && (
                  <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    Nenhum evento registrado.
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </>
    );
  };

  return (
    <div className="space-y-6">
      {viewMode === 'list' && renderPatientList()}
      {viewMode === 'profile' && renderPatientProfile()}
    </div>
  );
};

export default PatientsPage;
