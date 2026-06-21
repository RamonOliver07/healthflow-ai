import React, { useState } from 'react';
import {
  Stethoscope, FileText, Pill, FlaskConical, ClipboardList, Save,
  User, AlertCircle, ChevronRight, Clock, CheckCircle, Plus, Trash2, Send
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { mockPatients, mockSpecialties, mockUsers, mockTriages } from '../../data/mockData';
import type { Prescription } from '../../types';

type ConsultationTab = 'anamnesis' | 'physical' | 'hypotheses' | 'conduct' | 'prescriptions' | 'exams' | 'documents';

const ConsultationsPage: React.FC = () => {
  const { darkMode, currentPatient, patients, setCurrentPage } = useApp();
  const [selectedPatientId, setSelectedPatientId] = useState(currentPatient?.id || '');
  const [activeTab, setActiveTab] = useState<ConsultationTab>('anamnesis');
  const [mainComplaint, setMainComplaint] = useState('');
  const [anamnesis, setAnamnesis] = useState('');
  const [clinicalHistory, setClinicalHistory] = useState('');
  const [physicalExam, setPhysicalExam] = useState('');
  const [hypotheses, setHypotheses] = useState<string[]>([]);
  const [hypothesisInput, setHypothesisInput] = useState('');
  const [conduct, setConduct] = useState('');
  const [evolution, setEvolution] = useState('');
  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [examRequests, setExamRequests] = useState<{ name: string; urgency: string }[]>([]);
  const [specialty, setSpecialty] = useState('Clínica Geral');

  const cardBase = darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200';
  const inputClass = darkMode
    ? 'bg-slate-700 border-slate-600 text-white placeholder:text-slate-400'
    : 'bg-slate-50 border-slate-200 text-slate-800 placeholder:text-slate-400';

  const selectedPatient = patients.find(p => p.id === selectedPatientId);
  const patientTriages = selectedPatientId ? mockTriages.filter(t => t.patientId === selectedPatientId) : [];
  const latestTriage = patientTriages[0];

  const tabs: { id: ConsultationTab; label: string; icon: React.ReactNode }[] = [
    { id: 'anamnesis', label: 'Anamnese', icon: <ClipboardList size={18} /> },
    { id: 'physical', label: 'Exame Físico', icon: <Stethoscope size={18} /> },
    { id: 'hypotheses', label: 'Hipóteses', icon: <FileText size={18} /> },
    { id: 'conduct', label: 'Conduta', icon: <CheckCircle size={18} /> },
    { id: 'prescriptions', label: 'Prescrições', icon: <Pill size={18} /> },
    { id: 'exams', label: 'Exames', icon: <FlaskConical size={18} /> },
    { id: 'documents', label: 'Documentos', icon: <FileText size={18} /> },
  ];

  const addHypothesis = () => {
    if (hypothesisInput.trim()) {
      setHypotheses([...hypotheses, hypothesisInput.trim()]);
      setHypothesisInput('');
    }
  };

  const addPrescription = () => {
    setPrescriptions([...prescriptions, {
      id: `presc-${Date.now()}`,
      medication: '',
      dosage: '',
      frequency: '',
      duration: '',
      instructions: '',
      prescribedBy: '',
      date: new Date().toISOString()
    }]);
  };

  const updatePrescription = (index: number, field: keyof Prescription, value: string) => {
    const updated = [...prescriptions];
    updated[index] = { ...updated[index], [field]: value };
    setPrescriptions(updated);
  };

  const addExamRequest = () => {
    setExamRequests([...examRequests, { name: '', urgency: 'routine' }]);
  };

  const updateExamRequest = (index: number, field: string, value: string) => {
    const updated = [...examRequests];
    updated[index] = { ...updated[index], [field]: value };
    setExamRequests(updated);
  };

  const handleFinish = () => {
    alert('Atendimento finalizado com sucesso!');
    setCurrentPage('dashboard');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
            Consulta Médica
          </h1>
          <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            Registro clínico e prescrições
          </p>
        </div>
        <div className="flex items-center gap-2">
          <select
            value={specialty}
            onChange={(e) => setSpecialty(e.target.value)}
            className={`px-4 py-2 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50`}
          >
            {mockSpecialties.map(spec => (
              <option key={spec.id} value={spec.name}>{spec.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Patient Selection & Info */}
        <div className="space-y-4">
          <div className={`${cardBase} border rounded-2xl p-4`}>
            <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
              Selecionar Paciente
            </label>
            <select
              value={selectedPatientId}
              onChange={(e) => setSelectedPatientId(e.target.value)}
              className={`w-full px-4 py-3 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50`}
            >
              <option value="">Selecione</option>
              {patients.map(p => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>

          {selectedPatient && (
            <>
              <div className={`${cardBase} border rounded-2xl p-4`}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white text-lg font-bold">
                    {selectedPatient.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                      {selectedPatient.name}
                    </h3>
                    <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                      {selectedPatient.cpf}
                    </p>
                  </div>
                </div>

                {/* Alerts */}
                {(selectedPatient.allergies.length > 0 || selectedPatient.chronicDiseases.length > 0) && (
                  <div className="p-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertCircle size={16} className="text-red-500" />
                      <span className="text-sm font-medium text-red-700 dark:text-red-400">Alertas</span>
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
              </div>

              {/* Latest Triage Data */}
              {latestTriage && (
                <div className={`${cardBase} border rounded-2xl p-4`}>
                  <h4 className={`text-sm font-semibold mb-3 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                    Última Triagem
                  </h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className={`p-2 rounded-lg ${darkMode ? 'bg-slate-700' : 'bg-slate-100'}`}>
                      <span className={darkMode ? 'text-slate-400' : 'text-slate-500'}>PA:</span>
                      <span className={`ml-1 ${darkMode ? 'text-white' : 'text-slate-800'}`}>{latestTriage.bloodPressure}</span>
                    </div>
                    <div className={`p-2 rounded-lg ${darkMode ? 'bg-slate-700' : 'bg-slate-100'}`}>
                      <span className={darkMode ? 'text-slate-400' : 'text-slate-500'}>FC:</span>
                      <span className={`ml-1 ${darkMode ? 'text-white' : 'text-slate-800'}`}>{latestTriage.heartRate} bpm</span>
                    </div>
                    <div className={`p-2 rounded-lg ${darkMode ? 'bg-slate-700' : 'bg-slate-100'}`}>
                      <span className={darkMode ? 'text-slate-400' : 'text-slate-500'}>Temp:</span>
                      <span className={`ml-1 ${darkMode ? 'text-white' : 'text-slate-800'}`}>{latestTriage.temperature}°C</span>
                    </div>
                    <div className={`p-2 rounded-lg ${darkMode ? 'bg-slate-700' : 'bg-slate-100'}`}>
                      <span className={darkMode ? 'text-slate-400' : 'text-slate-500'}>SpO₂:</span>
                      <span className={`ml-1 ${darkMode ? 'text-white' : 'text-slate-800'}`}>{latestTriage.oxygenSaturation}%</span>
                    </div>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Consultation Form */}
        <div className="lg:col-span-3 space-y-4">
          {/* Tabs */}
          <div className={`flex flex-wrap gap-2 p-2 rounded-xl ${darkMode ? 'bg-slate-800' : 'bg-slate-100'}`}>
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
                <span className="text-sm font-medium hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className={`${cardBase} border rounded-2xl p-6`}>
            {activeTab === 'anamnesis' && (
              <div className="space-y-4">
                <div>
                  <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
                    Queixa Principal
                  </label>
                  <textarea
                    value={mainComplaint}
                    onChange={(e) => setMainComplaint(e.target.value)}
                    placeholder="Descreva a queixa principal do paciente..."
                    rows={2}
                    className={`w-full px-4 py-3 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50 resize-none`}
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
                    Anamnese
                  </label>
                  <textarea
                    value={anamnesis}
                    onChange={(e) => setAnamnesis(e.target.value)}
                    placeholder="História da doença atual, sintomas, duração, evolução..."
                    rows={6}
                    className={`w-full px-4 py-3 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50 resize-none`}
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
                    Histórico Clínico
                  </label>
                  <textarea
                    value={clinicalHistory}
                    onChange={(e) => setClinicalHistory(e.target.value)}
                    placeholder="Antecedentes pessoais, familiares, cirúrgicos..."
                    rows={4}
                    className={`w-full px-4 py-3 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50 resize-none`}
                  />
                </div>
              </div>
            )}

            {activeTab === 'physical' && (
              <div className="space-y-4">
                <div>
                  <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
                    Exame Físico Geral
                  </label>
                  <textarea
                    value={physicalExam}
                    onChange={(e) => setPhysicalExam(e.target.value)}
                    placeholder="Estado geral, sinais vitais, inspeção, palpação, percussão, ausculta..."
                    rows={8}
                    className={`w-full px-4 py-3 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50 resize-none`}
                  />
                </div>
              </div>
            )}

            {activeTab === 'hypotheses' && (
              <div className="space-y-4">
                <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
                  Hipóteses Diagnósticas
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={hypothesisInput}
                    onChange={(e) => setHypothesisInput(e.target.value)}
                    placeholder="Adicionar hipótese..."
                    className={`flex-1 px-4 py-3 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50`}
                    onKeyPress={(e) => e.key === 'Enter' && addHypothesis()}
                  />
                  <button
                    onClick={addHypothesis}
                    className="px-4 py-3 rounded-xl bg-cyan-500 text-white hover:bg-cyan-600 transition"
                  >
                    <Plus size={20} />
                  </button>
                </div>
                <div className="space-y-2 mt-4">
                  {hypotheses.map((hyp, index) => (
                    <div key={index} className={`flex items-center justify-between p-3 rounded-xl ${darkMode ? 'bg-slate-700' : 'bg-slate-100'}`}>
                      <span className={darkMode ? 'text-slate-300' : 'text-slate-700'}>{hyp}</span>
                      <button
                        onClick={() => setHypotheses(hypotheses.filter((_, i) => i !== index))}
                        className="text-red-500 hover:text-red-600"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'conduct' && (
              <div className="space-y-4">
                <div>
                  <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
                    Conduta
                  </label>
                  <textarea
                    value={conduct}
                    onChange={(e) => setConduct(e.target.value)}
                    placeholder="Plano de tratamento, orientações ao paciente..."
                    rows={4}
                    className={`w-full px-4 py-3 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50 resize-none`}
                  />
                </div>
                <div>
                  <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
                    Evolução
                  </label>
                  <textarea
                    value={evolution}
                    onChange={(e) => setEvolution(e.target.value)}
                    placeholder="Evolução clínica do paciente..."
                    rows={4}
                    className={`w-full px-4 py-3 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50 resize-none`}
                  />
                </div>
              </div>
            )}

            {activeTab === 'prescriptions' && (
              <div className="space-y-4">
                <button
                  onClick={addPrescription}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500 text-white hover:bg-cyan-600 transition"
                >
                  <Plus size={18} />
                  Adicionar Prescrição
                </button>
                {prescriptions.map((presc, index) => (
                  <div key={presc.id} className={`p-4 rounded-xl ${darkMode ? 'bg-slate-700' : 'bg-slate-100'} space-y-3`}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="Medicamento"
                        value={presc.medication}
                        onChange={(e) => updatePrescription(index, 'medication', e.target.value)}
                        className={`px-4 py-2 rounded-xl border ${inputClass}`}
                      />
                      <input
                        type="text"
                        placeholder="Dosagem"
                        value={presc.dosage}
                        onChange={(e) => updatePrescription(index, 'dosage', e.target.value)}
                        className={`px-4 py-2 rounded-xl border ${inputClass}`}
                      />
                      <input
                        type="text"
                        placeholder="Frequência"
                        value={presc.frequency}
                        onChange={(e) => updatePrescription(index, 'frequency', e.target.value)}
                        className={`px-4 py-2 rounded-xl border ${inputClass}`}
                      />
                      <input
                        type="text"
                        placeholder="Duração"
                        value={presc.duration}
                        onChange={(e) => updatePrescription(index, 'duration', e.target.value)}
                        className={`px-4 py-2 rounded-xl border ${inputClass}`}
                      />
                    </div>
                    <input
                      type="text"
                      placeholder="Instruções"
                      value={presc.instructions}
                      onChange={(e) => updatePrescription(index, 'instructions', e.target.value)}
                      className={`w-full px-4 py-2 rounded-xl border ${inputClass}`}
                    />
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'exams' && (
              <div className="space-y-4">
                <button
                  onClick={addExamRequest}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500 text-white hover:bg-cyan-600 transition"
                >
                  <Plus size={18} />
                  Solicitar Exame
                </button>
                {examRequests.map((exam, index) => (
                  <div key={index} className={`p-4 rounded-xl ${darkMode ? 'bg-slate-700' : 'bg-slate-100'} space-y-3`}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="Nome do exame"
                        value={exam.name}
                        onChange={(e) => updateExamRequest(index, 'name', e.target.value)}
                        className={`px-4 py-2 rounded-xl border ${inputClass}`}
                      />
                      <select
                        value={exam.urgency}
                        onChange={(e) => updateExamRequest(index, 'urgency', e.target.value)}
                        className={`px-4 py-2 rounded-xl border ${inputClass}`}
                      >
                        <option value="routine">Rotina</option>
                        <option value="urgent">Urgente</option>
                        <option value="emergency">Emergência</option>
                      </select>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'documents' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { type: 'certificate', label: 'Atestado Médico' },
                  { type: 'referral', label: 'Encaminhamento' },
                  { type: 'declaration', label: 'Declaração' },
                  { type: 'consent', label: 'Termo de Consentimento' },
                ].map(doc => (
                  <button
                    key={doc.type}
                    className={`p-4 rounded-xl border ${darkMode ? 'border-slate-600 hover:bg-slate-700' : 'border-slate-200 hover:bg-slate-50'} text-left transition`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white`}>
                        <FileText size={20} />
                      </div>
                      <div>
                        <p className={`font-medium ${darkMode ? 'text-white' : 'text-slate-800'}`}>{doc.label}</p>
                        <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Gerar documento</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex justify-between items-center pt-4">
            <button className={`flex items-center gap-2 px-4 py-2 rounded-xl ${darkMode ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-700'} transition`}>
              <Save size={18} />
              Salvar Rascunho
            </button>
            <button
              onClick={handleFinish}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium shadow-lg shadow-cyan-500/30 hover:shadow-xl hover:shadow-cyan-500/40 transition-all"
            >
              <CheckCircle size={20} />
              Finalizar Consulta
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConsultationsPage;
