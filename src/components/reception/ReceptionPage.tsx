import React, { useState } from 'react';
import {
  Users, UserPlus, Calendar, Search, Filter, Plus, Edit2, Eye,
  Phone, Mail, MapPin, AlertCircle, CheckCircle, Clock, FileText,
  ChevronDown, X, User, Building, Shield, CreditCard, Heart
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { Patient, PaymentMethod, Gender } from '../../types';
import { mockPatients, mockSpecialties, mockUsers } from '../../data/mockData';

type ViewMode = 'list' | 'register' | 'schedule' | 'checkin';
type RegisterStep = 'personal' | 'address' | 'payment' | 'documents';

const ReceptionPage: React.FC = () => {
  const { darkMode, patients, setCurrentPatient, setCurrentPage, updatePatientStatus } = useApp();
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [registerStep, setRegisterStep] = useState<RegisterStep>('personal');
  const [showFilters, setShowFilters] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    name: '', cpf: '', cns: '', birthDate: '', gender: 'male' as Gender,
    phone: '', email: '', street: '', number: '', complement: '',
    neighborhood: '', city: '', state: '', zipCode: '',
    emergencyName: '', emergencyPhone: '', emergencyRelationship: '',
    paymentMethod: 'sus' as PaymentMethod,
    insuranceName: '', insuranceNumber: '', insuranceValid: '',
    allergies: '', diseases: '', medications: '', bloodType: ''
  });

  // Scheduling state
  const [scheduleData, setScheduleData] = useState({
    patientId: '', specialty: '', professional: '', date: '', time: '', type: 'consultation' as const,
    notes: ''
  });

  const cardBase = darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200';
  const inputClass = darkMode
    ? 'bg-slate-700 border-slate-600 text-white placeholder:text-slate-400'
    : 'bg-slate-50 border-slate-200 text-slate-800 placeholder:text-slate-400';

  const filteredPatients = patients.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.cpf.includes(searchQuery)
  );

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

  const handleNewPatient = () => {
    setViewMode('register');
    setRegisterStep('personal');
    setFormData({
      name: '', cpf: '', cns: '', birthDate: '', gender: 'male',
      phone: '', email: '', street: '', number: '', complement: '',
      neighborhood: '', city: '', state: '', zipCode: '',
      emergencyName: '', emergencyPhone: '', emergencyRelationship: '',
      paymentMethod: 'sus', insuranceName: '', insuranceNumber: '', insuranceValid: '',
      allergies: '', diseases: '', medications: '', bloodType: ''
    });
  };

  const handleScheduleAppointment = (patient: Patient) => {
    setSelectedPatient(patient);
    setScheduleData({
      patientId: patient.id, specialty: '', professional: '', date: '', time: '', type: 'consultation', notes: ''
    });
    setViewMode('schedule');
  };

  const handleCheckIn = (patient: Patient) => {
    setSelectedPatient(patient);
    setViewMode('checkin');
  };

  const handleStartTriage = () => {
    if (selectedPatient) {
      updatePatientStatus(selectedPatient.id, 'triage');
      setCurrentPatient(selectedPatient);
      setCurrentPage('triage');
    }
  };

  const renderPatientList = () => (
    <>
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
            Recepção
          </h1>
          <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Gestão de pacientes, agendamentos e check-in
          </p>
        </div>
        <button
          onClick={handleNewPatient}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium shadow-lg shadow-cyan-500/30 hover:shadow-xl hover:shadow-cyan-500/40 transition-all"
        >
          <Plus size={20} />
          Novo Paciente
        </button>
      </div>

      {/* Search and Filters */}
      <div className={`${cardBase} border rounded-2xl p-4 mb-6`}>
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className={`absolute left-4 top-1/2 -translate-y-1/2 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`} size={20} />
            <input
              type="text"
              placeholder="Buscar por nome ou CPF..."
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
            <ChevronDown size={16} className={darkMode ? 'text-slate-400' : 'text-slate-500'} />
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Aguardando', value: patients.filter(p => p.status === 'waiting').length, color: 'text-amber-500' },
          { label: 'Em Triagem', value: patients.filter(p => p.status === 'triage').length, color: 'text-blue-500' },
          { label: 'Em Consulta', value: patients.filter(p => p.status === 'consultation').length, color: 'text-cyan-500' },
          { label: 'Finalizados', value: patients.filter(p => p.status === 'finished').length, color: 'text-green-500' },
        ].map((stat, i) => (
          <div key={i} className={`${cardBase} border rounded-xl p-4 text-center`}>
            <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
            <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{stat.label}</p>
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
                <th className={`px-6 py-4 text-left text-sm font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>CPF</th>
                <th className={`px-6 py-4 text-left text-sm font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-600'} hidden md:table-cell`}>Contato</th>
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
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white text-sm font-medium overflow-hidden">
                        {patient.photo ? (
                          <img src={patient.photo} alt="" className="w-full h-full object-cover" />
                        ) : (
                          <span>{patient.name.charAt(0)}</span>
                        )}
                      </div>
                      <div>
                        <p className={`font-medium ${darkMode ? 'text-white' : 'text-slate-800'}`}>{patient.name}</p>
                        <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                          {new Date(patient.birthDate).toLocaleDateString('pt-BR')}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className={`px-6 py-4 text-sm ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                    {patient.cpf}
                  </td>
                  <td className="px-6 py-4 hidden md:table-cell">
                    <div className={`text-sm ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                      <p>{patient.phone}</p>
                    </div>
                  </td>
                  <td className={`px-6 py-4 hidden lg:table-cell`}>
                    <span className={`text-sm ${patient.paymentMethod === 'sus' ? 'text-green-500' : patient.paymentMethod === 'insurance' ? 'text-blue-500' : 'text-purple-500'}`}>
                      {patient.paymentMethod === 'sus' ? 'SUS' : patient.paymentMethod === 'insurance' ? 'Convênio' : 'Particular'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadge(patient.status)}`}>
                      {getStatusLabel(patient.status)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => {
                          setCurrentPatient(patient);
                          setCurrentPage('patients');
                        }}
                        className={`p-2 rounded-lg ${darkMode ? 'hover:bg-slate-700' : 'hover:bg-slate-100'} transition`}
                        title="Ver perfil"
                      >
                        <Eye size={18} className={darkMode ? 'text-slate-400' : 'text-slate-500'} />
                      </button>
                      <button
                        onClick={() => handleScheduleAppointment(patient)}
                        className={`p-2 rounded-lg ${darkMode ? 'hover:bg-slate-700' : 'hover:bg-slate-100'} transition`}
                        title="Agendar"
                      >
                        <Calendar size={18} className={darkMode ? 'text-slate-400' : 'text-slate-500'} />
                      </button>
                      <button
                        onClick={() => handleCheckIn(patient)}
                        className={`p-2 rounded-lg ${darkMode ? 'hover:bg-cyan-900/30' : 'hover:bg-cyan-50'} transition`}
                        title="Check-in"
                      >
                        <CheckCircle size={18} className="text-cyan-500" />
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

  const renderRegisterForm = () => {
    const steps: { id: RegisterStep; label: string; icon: React.ReactNode }[] = [
      { id: 'personal', label: 'Dados Pessoais', icon: <User size={18} /> },
      { id: 'address', label: 'Endereço', icon: <MapPin size={18} /> },
      { id: 'payment', label: 'Atendimento', icon: <CreditCard size={18} /> },
      { id: 'documents', label: 'Documentos', icon: <FileText size={18} /> },
    ];

    return (
      <>
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
              Cadastrar Paciente
            </h1>
            <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Preencha os dados para novo cadastro
            </p>
          </div>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-lg ${darkMode ? 'hover:bg-slate-700' : 'hover:bg-slate-100'} transition`}
          >
            <X size={24} className={darkMode ? 'text-slate-400' : 'text-slate-500'} />
          </button>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {steps.map((step, index) => (
            <React.Fragment key={step.id}>
              <button
                onClick={() => setRegisterStep(step.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl transition ${
                  registerStep === step.id
                    ? 'bg-cyan-500 text-white'
                    : registerStep === step.id || index < steps.findIndex(s => s.id === registerStep)
                    ? darkMode ? 'bg-slate-700 text-slate-300' : 'bg-slate-100 text-slate-600'
                    : darkMode ? 'bg-slate-800 text-slate-500' : 'bg-slate-50 text-slate-400'
                }`}
              >
                {step.icon}
                <span className="hidden sm:inline text-sm font-medium">{step.label}</span>
              </button>
              {index < steps.length - 1 && (
                <div className={`w-8 h-0.5 ${darkMode ? 'bg-slate-700' : 'bg-slate-200'}`} />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Form */}
        <div className={`${cardBase} border rounded-2xl p-6`}>
          {registerStep === 'personal' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
                  Nome Completo *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Digite o nome completo"
                  className={`w-full px-4 py-3 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50`}
                />
              </div>
              <div>
                <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
                  CPF *
                </label>
                <input
                  type="text"
                  value={formData.cpf}
                  onChange={(e) => setFormData({ ...formData, cpf: e.target.value })}
                  placeholder="000.000.000-00"
                  className={`w-full px-4 py-3 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50`}
                />
              </div>
              <div>
                <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
                  CNS (Cartão Nacional de Saúde)
                </label>
                <input
                  type="text"
                  value={formData.cns}
                  onChange={(e) => setFormData({ ...formData, cns: e.target.value })}
                  placeholder="000000000000000"
                  className={`w-full px-4 py-3 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50`}
                />
              </div>
              <div>
                <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
                  Data de Nascimento *
                </label>
                <input
                  type="date"
                  value={formData.birthDate}
                  onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
                  className={`w-full px-4 py-3 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50`}
                />
              </div>
              <div>
                <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
                  Sexo *
                </label>
                <select
                  value={formData.gender}
                  onChange={(e) => setFormData({ ...formData, gender: e.target.value as Gender })}
                  className={`w-full px-4 py-3 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50`}
                >
                  <option value="male">Masculino</option>
                  <option value="female">Feminino</option>
                  <option value="other">Outro</option>
                </select>
              </div>
              <div>
                <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
                  Telefone *
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="(11) 99999-9999"
                  className={`w-full px-4 py-3 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50`}
                />
              </div>
              <div>
                <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
                  E-mail
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="email@exemplo.com"
                  className={`w-full px-4 py-3 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50`}
                />
              </div>
            </div>
          )}

          {registerStep === 'address' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
                  CEP *
                </label>
                <input
                  type="text"
                  value={formData.zipCode}
                  onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                  placeholder="00000-000"
                  className={`w-full md:w-1/3 px-4 py-3 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50`}
                />
              </div>
              <div className="md:col-span-2">
                <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
                  Logradouro *
                </label>
                <input
                  type="text"
                  value={formData.street}
                  onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                  placeholder="Nome da rua"
                  className={`w-full px-4 py-3 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50`}
                />
              </div>
              <div>
                <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
                  Número *
                </label>
                <input
                  type="text"
                  value={formData.number}
                  onChange={(e) => setFormData({ ...formData, number: e.target.value })}
                  placeholder="123"
                  className={`w-full px-4 py-3 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50`}
                />
              </div>
              <div>
                <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
                  Complemento
                </label>
                <input
                  type="text"
                  value={formData.complement}
                  onChange={(e) => setFormData({ ...formData, complement: e.target.value })}
                  placeholder="Apto 12"
                  className={`w-full px-4 py-3 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50`}
                />
              </div>
              <div>
                <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
                  Bairro *
                </label>
                <input
                  type="text"
                  value={formData.neighborhood}
                  onChange={(e) => setFormData({ ...formData, neighborhood: e.target.value })}
                  placeholder="Nome do bairro"
                  className={`w-full px-4 py-3 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50`}
                />
              </div>
              <div>
                <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
                  Cidade *
                </label>
                <input
                  type="text"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  placeholder="São Paulo"
                  className={`w-full px-4 py-3 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50`}
                />
              </div>
              <div>
                <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
                  Estado *
                </label>
                <input
                  type="text"
                  value={formData.state}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                  placeholder="SP"
                  maxLength={2}
                  className={`w-full px-4 py-3 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50`}
                />
              </div>
            </div>
          )}

          {registerStep === 'payment' && (
            <div className="space-y-6">
              {/* Payment Method */}
              <div>
                <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-3`}>
                  Tipo de Atendimento *
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    { id: 'sus', label: 'SUS', icon: <Shield size={24} />, desc: 'Atendimento público' },
                    { id: 'insurance', label: 'Convênio', icon: <Building size={24} />, desc: 'Plano de saúde' },
                    { id: 'private', label: 'Particular', icon: <CreditCard size={24} />, desc: 'Pagamento direto' },
                  ].map((method) => (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setFormData({ ...formData, paymentMethod: method.id as PaymentMethod })}
                      className={`p-4 rounded-xl border-2 transition-all ${
                        formData.paymentMethod === method.id
                          ? 'border-cyan-500 bg-cyan-50 dark:bg-cyan-900/20'
                          : darkMode ? 'border-slate-600 hover:border-slate-500' : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className={`mx-auto w-12 h-12 rounded-xl flex items-center justify-center mb-2 ${
                        formData.paymentMethod === method.id ? 'bg-cyan-500 text-white' : darkMode ? 'bg-slate-700' : 'bg-slate-100'
                      }`}>
                        {method.icon}
                      </div>
                      <p className={`font-medium ${darkMode ? 'text-white' : 'text-slate-800'}`}>{method.label}</p>
                      <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{method.desc}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Insurance fields */}
              {formData.paymentMethod === 'insurance' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
                  <div>
                    <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
                      Nome do Convênio
                    </label>
                    <input
                      type="text"
                      value={formData.insuranceName}
                      onChange={(e) => setFormData({ ...formData, insuranceName: e.target.value })}
                      placeholder="Ex: Unimed"
                      className={`w-full px-4 py-3 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50`}
                    />
                  </div>
                  <div>
                    <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
                      Número da Carteira
                    </label>
                    <input
                      type="text"
                      value={formData.insuranceNumber}
                      onChange={(e) => setFormData({ ...formData, insuranceNumber: e.target.value })}
                      placeholder="000000000"
                      className={`w-full px-4 py-3 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50`}
                    />
                  </div>
                  <div>
                    <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
                      Validade
                    </label>
                    <input
                      type="month"
                      value={formData.insuranceValid}
                      onChange={(e) => setFormData({ ...formData, insuranceValid: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50`}
                    />
                  </div>
                </div>
              )}

              {/* Emergency Contact */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
                    Contato de Emergência *
                  </label>
                  <input
                    type="text"
                    value={formData.emergencyName}
                    onChange={(e) => setFormData({ ...formData, emergencyName: e.target.value })}
                    placeholder="Nome completo"
                    className={`w-full px-4 py-3 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50`}
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
                    Telefone
                  </label>
                  <input
                    type="tel"
                    value={formData.emergencyPhone}
                    onChange={(e) => setFormData({ ...formData, emergencyPhone: e.target.value })}
                    placeholder="(11) 99999-9999"
                    className={`w-full px-4 py-3 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50`}
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
                    Parentesco
                  </label>
                  <input
                    type="text"
                    value={formData.emergencyRelationship}
                    onChange={(e) => setFormData({ ...formData, emergencyRelationship: e.target.value })}
                    placeholder="Ex: Mãe, Esposo(a)"
                    className={`w-full px-4 py-3 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50`}
                  />
                </div>
              </div>
            </div>
          )}

          {registerStep === 'documents' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
                  Alergias (separar por vírgula)
                </label>
                <input
                  type="text"
                  value={formData.allergies}
                  onChange={(e) => setFormData({ ...formData, allergies: e.target.value })}
                  placeholder="Ex: Dipirona, Amendoim, Lactose"
                  className={`w-full px-4 py-3 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50`}
                />
              </div>
              <div className="md:col-span-2">
                <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
                  Doenças Crônicas (separar por vírgula)
                </label>
                <input
                  type="text"
                  value={formData.diseases}
                  onChange={(e) => setFormData({ ...formData, diseases: e.target.value })}
                  placeholder="Ex: Diabetes, Hipertensão, Asma"
                  className={`w-full px-4 py-3 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50`}
                />
              </div>
              <div className="md:col-span-2">
                <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
                  Medicamentos em Uso (separar por vírgula)
                </label>
                <input
                  type="text"
                  value={formData.medications}
                  onChange={(e) => setFormData({ ...formData, medications: e.target.value })}
                  placeholder="Ex: Losartana, Metformina"
                  className={`w-full px-4 py-3 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50`}
                />
              </div>
              <div>
                <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
                  Tipo Sanguíneo
                </label>
                <select
                  value={formData.bloodType}
                  onChange={(e) => setFormData({ ...formData, bloodType: e.target.value })}
                  className={`w-full px-4 py-3 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50`}
                >
                  <option value="">Selecione</option>
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                </select>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8 pt-6 border-t border-slate-200 dark:border-slate-700">
            <button
              onClick={() => {
                const stepIndex = steps.findIndex(s => s.id === registerStep);
                if (stepIndex > 0) setRegisterStep(steps[stepIndex - 1].id);
                else setViewMode('list');
              }}
              className={`px-6 py-2.5 rounded-xl border ${darkMode ? 'border-slate-600 text-slate-300 hover:bg-slate-700' : 'border-slate-200 text-slate-600 hover:bg-slate-50'} transition`}
            >
              {registerStep === 'personal' ? 'Cancelar' : 'Voltar'}
            </button>
            <button
              onClick={() => {
                const stepIndex = steps.findIndex(s => s.id === registerStep);
                if (stepIndex < steps.length - 1) {
                  setRegisterStep(steps[stepIndex + 1].id);
                } else {
                  // Save patient
                  alert('Paciente cadastrado com sucesso!');
                  setViewMode('list');
                }
              }}
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium shadow-lg shadow-cyan-500/30 hover:shadow-xl hover:shadow-cyan-500/40 transition-all"
            >
              {registerStep === 'documents' ? 'Cadastrar' : 'Continuar'}
            </button>
          </div>
        </div>
      </>
    );
  };

  const renderScheduleForm = () => (
    <>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
            Agendar Consulta
          </h1>
          <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Agendamento para {selectedPatient?.name}
          </p>
        </div>
        <button
          onClick={() => setViewMode('list')}
          className={`p-2 rounded-lg ${darkMode ? 'hover:bg-slate-700' : 'hover:bg-slate-100'} transition`}
        >
          <X size={24} className={darkMode ? 'text-slate-400' : 'text-slate-500'} />
        </button>
      </div>

      {/* Patient Info Card */}
      {selectedPatient && (
        <div className={`${cardBase} border rounded-2xl p-4 mb-6 flex items-center gap-4`}>
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white text-xl font-medium">
            {selectedPatient.name.charAt(0)}
          </div>
          <div>
            <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-slate-800'}`}>{selectedPatient.name}</h3>
            <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              CPF: {selectedPatient.cpf} • {selectedPatient.phone}
            </p>
            <p className={`text-sm font-medium ${selectedPatient.paymentMethod === 'sus' ? 'text-green-500' : 'text-blue-500'}`}>
              {selectedPatient.paymentMethod === 'sus' ? 'Atendimento SUS' : 'Convênio/Particular'}
            </p>
          </div>
        </div>
      )}

      {/* Form */}
      <div className={`${cardBase} border rounded-2xl p-6`}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
              Especialidade *
            </label>
            <select
              value={scheduleData.specialty}
              onChange={(e) => setScheduleData({ ...scheduleData, specialty: e.target.value })}
              className={`w-full px-4 py-3 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50`}
            >
              <option value="">Selecione</option>
              {mockSpecialties.map(spec => (
                <option key={spec.id} value={spec.name}>{spec.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
              Profissional
            </label>
            <select
              value={scheduleData.professional}
              onChange={(e) => setScheduleData({ ...scheduleData, professional: e.target.value })}
              className={`w-full px-4 py-3 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50`}
            >
              <option value="">Selecione</option>
              {mockUsers.filter(u => u.role === 'health_professional').map(user => (
                <option key={user.id} value={user.id}>{user.name} - {user.specialty}</option>
              ))}
            </select>
          </div>
          <div>
            <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
              Data *
            </label>
            <input
              type="date"
              value={scheduleData.date}
              onChange={(e) => setScheduleData({ ...scheduleData, date: e.target.value })}
              className={`w-full px-4 py-3 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50`}
            />
          </div>
          <div>
            <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
              Horário *
            </label>
            <input
              type="time"
              value={scheduleData.time}
              onChange={(e) => setScheduleData({ ...scheduleData, time: e.target.value })}
              className={`w-full px-4 py-3 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50`}
            />
          </div>
          <div>
            <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
              Tipo de Atendimento
            </label>
            <select
              value={scheduleData.type}
              onChange={(e) => setScheduleData({ ...scheduleData, type: e.target.value as 'consultation' | 'return' })}
              className={`w-full px-4 py-3 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50`}
            >
              <option value="consultation">Consulta</option>
              <option value="return">Retorno</option>
              <option value="exam">Exame</option>
              <option value="procedure">Procedimento</option>
            </select>
          </div>
          <div className="md:col-span-2">
            <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
              Observações
            </label>
            <textarea
              value={scheduleData.notes}
              onChange={(e) => setScheduleData({ ...scheduleData, notes: e.target.value })}
              rows={3}
              placeholder="Observações adicionais..."
              className={`w-full px-4 py-3 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50 resize-none`}
            />
          </div>
        </div>

        <div className="flex justify-end gap-4 mt-6 pt-6 border-t border-slate-200 dark:border-slate-700">
          <button
            onClick={() => setViewMode('list')}
            className={`px-6 py-2.5 rounded-xl border ${darkMode ? 'border-slate-600 text-slate-300 hover:bg-slate-700' : 'border-slate-200 text-slate-600 hover:bg-slate-50'} transition`}
          >
            Cancelar
          </button>
          <button
            onClick={() => {
              alert('Agendamento realizado com sucesso!');
              setViewMode('list');
            }}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium shadow-lg shadow-cyan-500/30 hover:shadow-xl hover:shadow-cyan-500/40 transition-all"
          >
            Agendar
          </button>
        </div>
      </div>
    </>
  );

  const renderCheckIn = () => (
    <>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
            Check-in do Paciente
          </h1>
          <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Confirme os dados e inicie o atendimento
          </p>
        </div>
        <button
          onClick={() => setViewMode('list')}
          className={`p-2 rounded-lg ${darkMode ? 'hover:bg-slate-700' : 'hover:bg-slate-100'} transition`}
        >
          <X size={24} className={darkMode ? 'text-slate-400' : 'text-slate-500'} />
        </button>
      </div>

      {/* Patient Card */}
      {selectedPatient && (
        <div className={`${cardBase} border rounded-2xl p-6 mb-6`}>
          <div className="flex items-start gap-6 mb-6">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white text-2xl font-medium">
              {selectedPatient.name.charAt(0)}
            </div>
            <div className="flex-1">
              <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                {selectedPatient.name}
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                <div>
                  <p className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>CPF</p>
                  <p className={`font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>{selectedPatient.cpf}</p>
                </div>
                <div>
                  <p className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Nascimento</p>
                  <p className={`font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                    {new Date(selectedPatient.birthDate).toLocaleDateString('pt-BR')}
                  </p>
                </div>
                <div>
                  <p className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Telefone</p>
                  <p className={`font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>{selectedPatient.phone}</p>
                </div>
                <div>
                  <p className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>Atendimento</p>
                  <span className={`font-medium ${selectedPatient.paymentMethod === 'sus' ? 'text-green-500' : 'text-blue-500'}`}>
                    {selectedPatient.paymentMethod === 'sus' ? 'SUS' : 'Convênio/Particular'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Alerts */}
          {(selectedPatient.allergies.length > 0 || selectedPatient.chronicDiseases.length > 0) && (
            <div className="p-4 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 mb-4">
              <div className="flex items-center gap-2 mb-2">
                <AlertCircle size={18} className="text-red-500" />
                <span className="font-medium text-red-700 dark:text-red-400">Alertas de Saúde</span>
              </div>
              {selectedPatient.allergies.length > 0 && (
                <p className="text-sm text-red-600 dark:text-red-300">
                  <strong>Alergias:</strong> {selectedPatient.allergies.join(', ')}
                </p>
              )}
              {selectedPatient.chronicDiseases.length > 0 && (
                <p className="text-sm text-red-600 dark:text-red-300">
                  <strong>Doenças:</strong> {selectedPatient.chronicDiseases.join(', ')}
                </p>
              )}
            </div>
          )}

          {/* Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={handleStartTriage}
              className="flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white font-medium shadow-lg hover:shadow-xl transition-all"
            >
              <Activity size={20} />
              Iniciar Triagem
            </button>
            <button
              onClick={() => {
                setCurrentPatient(selectedPatient);
                setCurrentPage('consultations');
              }}
              className="flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium shadow-lg hover:shadow-xl transition-all"
            >
              <Heart size={20} />
              Iniciar Consulta
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`flex items-center justify-center gap-2 px-6 py-4 rounded-xl border ${darkMode ? 'border-slate-600 text-slate-300 hover:bg-slate-700' : 'border-slate-200 text-slate-600 hover:bg-slate-50'} transition`}
            >
              <Clock size={20} />
              Colocar na Fila
            </button>
          </div>
        </div>
      )}
    </>
  );

  return (
    <div className="space-y-6">
      {viewMode === 'list' && renderPatientList()}
      {viewMode === 'register' && renderRegisterForm()}
      {viewMode === 'schedule' && renderScheduleForm()}
      {viewMode === 'checkin' && renderCheckIn()}
    </div>
  );
};

export default ReceptionPage;
