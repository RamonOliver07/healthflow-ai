import React, { useState } from 'react';
import {
  Activity, Heart, Thermometer, Droplets, Scale, Ruler, AlertTriangle,
  User, Stethoscope, ArrowRight, Plus, Clock, CheckCircle, AlertCircle
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { RiskClassification } from '../../types';
import { mockPatients, mockUsers } from '../../data/mockData';

const riskColors: Record<RiskClassification, { bg: string; text: string; border: string; gradient: string }> = {
  blue: { bg: 'bg-blue-100 dark:bg-blue-900/30', text: 'text-blue-700 dark:text-blue-400', border: 'border-blue-300 dark:border-blue-700', gradient: 'from-blue-500 to-blue-600' },
  green: { bg: 'bg-green-100 dark:bg-green-900/30', text: 'text-green-700 dark:text-green-400', border: 'border-green-300 dark:border-green-700', gradient: 'from-green-500 to-green-600' },
  yellow: { bg: 'bg-yellow-100 dark:bg-yellow-900/30', text: 'text-yellow-700 dark:text-yellow-400', border: 'border-yellow-500 dark:border-yellow-600', gradient: 'from-yellow-500 to-amber-600' },
  orange: { bg: 'bg-orange-100 dark:bg-orange-900/30', text: 'text-orange-700 dark:text-orange-400', border: 'border-orange-500 dark:border-orange-600', gradient: 'from-orange-500 to-red-500' },
  red: { bg: 'bg-red-100 dark:bg-red-900/30', text: 'text-red-700 dark:text-red-400', border: 'border-red-500 dark:border-red-600', gradient: 'from-red-500 to-red-700' }
};

const riskLabels: Record<RiskClassification, string> = {
  blue: 'Não Urgente',
  green: 'Pouco Urgente',
  yellow: 'Urgente',
  orange: 'Muito Urgente',
  red: 'Emergência'
};

const TriagePage: React.FC = () => {
  const { darkMode, patients, currentPatient, setCurrentPage } = useApp();
  const [selectedPatientId, setSelectedPatientId] = useState(currentPatient?.id || '');
  const [vitals, setVitals] = useState({
    bloodPressure: '',
    heartRate: '',
    temperature: '',
    oxygenSaturation: '',
    glucose: '',
    weight: '',
    height: ''
  });
  const [mainComplaint, setMainComplaint] = useState('');
  const [symptoms, setSymptoms] = useState<string[]>([]);
  const [symptomInput, setSymptomInput] = useState('');
  const [riskClass, setRiskClass] = useState<RiskClassification | null>(null);
  const [notes, setNotes] = useState('');
  const [referredTo, setReferredTo] = useState('');

  const cardBase = darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200';
  const inputClass = darkMode
    ? 'bg-slate-700 border-slate-600 text-white placeholder:text-slate-400'
    : 'bg-slate-50 border-slate-200 text-slate-800 placeholder:text-slate-400';

  const waitingPatients = patients.filter(p => p.status === 'waiting' || p.status === 'triage');
  const selectedPatientData = patients.find(p => p.id === selectedPatientId);

  const addSymptom = () => {
    if (symptomInput.trim() && !symptoms.includes(symptomInput.trim())) {
      setSymptoms([...symptoms, symptomInput.trim()]);
      setSymptomInput('');
    }
  };

  const removeSymptom = (symptom: string) => {
    setSymptoms(symptoms.filter(s => s !== symptom));
  };

  const handleSubmit = () => {
    alert('Triagem registrada com sucesso!');
    setCurrentPage('consultations');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
          Triagem
        </h1>
        <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
          Registro de sinais vitais e classificação de risco
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Patient Queue */}
        <div className={`${cardBase} border rounded-2xl p-4`}>
          <div className="flex items-center justify-between mb-4">
            <h2 className={`font-semibold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
              Fila de Atendimento
            </h2>
            <span className="px-2 py-1 rounded-lg bg-amber-100 text-amber-700 text-sm font-medium">
              {waitingPatients.length} aguardando
            </span>
          </div>
          <div className="space-y-2">
            {waitingPatients.map(patient => (
              <button
                key={patient.id}
                onClick={() => setSelectedPatientId(patient.id)}
                className={`w-full p-3 rounded-xl text-left transition ${
                  selectedPatientId === patient.id
                    ? 'bg-cyan-500 text-white'
                    : darkMode ? 'bg-slate-700/50 hover:bg-slate-700' : 'bg-slate-50 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    selectedPatientId === patient.id ? 'bg-white/20' :
                    'bg-gradient-to-br from-cyan-500 to-blue-600'
                  } text-white text-sm font-medium`}>
                    {patient.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium">{patient.name}</p>
                    <p className={`text-sm ${selectedPatientId === patient.id ? 'text-cyan-100' : darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                      {patient.chronicDiseases.length > 0 && (
                        <span className="flex items-center gap-1">
                          <AlertCircle size={12} />
                          {patient.chronicDiseases[0]}
                        </span>
                      )}
                    </p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Triage Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Patient Info */}
          {selectedPatientData && (
            <div className={`${cardBase} border rounded-2xl p-4`}>
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white text-xl font-bold">
                  {selectedPatientData.name.charAt(0)}
                </div>
                <div>
                  <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                    {selectedPatientData.name}
                  </h3>
                  <div className="flex items-center gap-3 mt-1">
                    <span className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                      {selectedPatientData.cpf}
                    </span>
                    {selectedPatientData.allergies.length > 0 && (
                      <span className="flex items-center gap-1 text-sm text-red-500">
                        <AlertTriangle size={14} />
                        Alérgico
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Vitals */}
          <div className={`${cardBase} border rounded-2xl p-6`}>
            <h2 className={`font-semibold mb-4 ${darkMode ? 'text-white' : 'text-slate-800'} flex items-center gap-2`}>
              <Activity size={20} className="text-cyan-500" />
              Sinais Vitais
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
                  Pressão Arterial
                </label>
                <div className="relative">
                  <Heart className={`absolute left-3 top-1/2 -translate-y-1/2 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`} size={18} />
                  <input
                    type="text"
                    placeholder="120/80"
                    value={vitals.bloodPressure}
                    onChange={(e) => setVitals({ ...vitals, bloodPressure: e.target.value })}
                    className={`w-full pl-10 pr-4 py-2.5 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50`}
                  />
                </div>
              </div>
              <div>
                <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
                  Freq. Cardíaca
                </label>
                <div className="relative">
                  <Activity className={`absolute left-3 top-1/2 -translate-y-1/2 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`} size={18} />
                  <input
                    type="number"
                    placeholder="72"
                    value={vitals.heartRate}
                    onChange={(e) => setVitals({ ...vitals, heartRate: e.target.value })}
                    className={`w-full pl-10 pr-4 py-2.5 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50`}
                  />
                  <span className={`absolute right-3 top-1/2 -translate-y-1/2 text-sm ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>bpm</span>
                </div>
              </div>
              <div>
                <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
                  Temperatura
                </label>
                <div className="relative">
                  <Thermometer className={`absolute left-3 top-1/2 -translate-y-1/2 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`} size={18} />
                  <input
                    type="number"
                    step="0.1"
                    placeholder="36.5"
                    value={vitals.temperature}
                    onChange={(e) => setVitals({ ...vitals, temperature: e.target.value })}
                    className={`w-full pl-10 pr-10 py-2.5 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50`}
                  />
                  <span className={`absolute right-3 top-1/2 -translate-y-1/2 text-sm ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>°C</span>
                </div>
              </div>
              <div>
                <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
                  Sat. O₂
                </label>
                <div className="relative">
                  <Droplets className={`absolute left-3 top-1/2 -translate-y-1/2 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`} size={18} />
                  <input
                    type="number"
                    placeholder="98"
                    value={vitals.oxygenSaturation}
                    onChange={(e) => setVitals({ ...vitals, oxygenSaturation: e.target.value })}
                    className={`w-full pl-10 pr-8 py-2.5 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50`}
                  />
                  <span className={`absolute right-3 top-1/2 -translate-y-1/2 text-sm ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>%</span>
                </div>
              </div>
              <div>
                <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
                  Glicemia
                </label>
                <input
                  type="number"
                  placeholder="100"
                  value={vitals.glucose}
                  onChange={(e) => setVitals({ ...vitals, glucose: e.target.value })}
                  className={`w-full px-4 py-2.5 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50`}
                />
              </div>
              <div>
                <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
                  Peso
                </label>
                <div className="relative">
                  <Scale className={`absolute left-3 top-1/2 -translate-y-1/2 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`} size={18} />
                  <input
                    type="number"
                    placeholder="70"
                    value={vitals.weight}
                    onChange={(e) => setVitals({ ...vitals, weight: e.target.value })}
                    className={`w-full pl-10 pr-10 py-2.5 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50`}
                  />
                  <span className={`absolute right-3 top-1/2 -translate-y-1/2 text-sm ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>kg</span>
                </div>
              </div>
              <div>
                <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
                  Altura
                </label>
                <div className="relative">
                  <Ruler className={`absolute left-3 top-1/2 -translate-y-1/2 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`} size={18} />
                  <input
                    type="number"
                    step="0.01"
                    placeholder="1.75"
                    value={vitals.height}
                    onChange={(e) => setVitals({ ...vitals, height: e.target.value })}
                    className={`w-full pl-10 pr-10 py-2.5 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50`}
                  />
                  <span className={`absolute right-3 top-1/2 -translate-y-1/2 text-sm ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>m</span>
                </div>
              </div>
              <div>
                <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
                  IMC
                </label>
                <div className={`px-4 py-2.5 rounded-xl border ${darkMode ? 'bg-slate-700 border-slate-600 text-slate-300' : 'bg-slate-100 border-slate-200 text-slate-600'}`}>
                  {vitals.weight && vitals.height
                    ? (parseFloat(vitals.weight) / Math.pow(parseFloat(vitals.height), 2)).toFixed(1)
                    : '-'
                  }
                </div>
              </div>
            </div>
          </div>

          {/* Main Complaint & Symptoms */}
          <div className={`${cardBase} border rounded-2xl p-6`}>
            <h2 className={`font-semibold mb-4 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
              Queixa Principal e Sintomas
            </h2>
            <div className="space-y-4">
              <div>
                <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
                  Queixa Principal
                </label>
                <textarea
                  value={mainComplaint}
                  onChange={(e) => setMainComplaint(e.target.value)}
                  placeholder="Descreva a queixa principal do paciente..."
                  rows={3}
                  className={`w-full px-4 py-3 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50 resize-none`}
                />
              </div>
              <div>
                <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
                  Sintomas Relatados
                </label>
                <div className="flex gap-2 mb-3">
                  <input
                    type="text"
                    value={symptomInput}
                    onChange={(e) => setSymptomInput(e.target.value)}
                    placeholder="Adicionar sintoma..."
                    className={`flex-1 px-4 py-2 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50`}
                    onKeyPress={(e) => e.key === 'Enter' && addSymptom()}
                  />
                  <button
                    onClick={addSymptom}
                    className="px-4 py-2 rounded-xl bg-cyan-500 text-white hover:bg-cyan-600 transition"
                  >
                    <Plus size={20} />
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {symptoms.map(symptom => (
                    <span
                      key={symptom}
                      className={`px-3 py-1 rounded-full text-sm flex items-center gap-1 ${
                        darkMode ? 'bg-slate-700 text-slate-300' : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {symptom}
                      <button onClick={() => removeSymptom(symptom)} className="hover:text-red-500">
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Risk Classification */}
          <div className={`${cardBase} border rounded-2xl p-6`}>
            <h2 className={`font-semibold mb-4 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
              Classificação de Risco
            </h2>
            <div className="grid grid-cols-5 gap-2">
              {(['blue', 'green', 'yellow', 'orange', 'red'] as RiskClassification[]).map(risk => (
                <button
                  key={risk}
                  onClick={() => setRiskClass(risk)}
                  className={`p-4 rounded-xl border-2 text-center transition-all ${
                    riskClass === risk
                      ? `${riskColors[risk].bg} ${riskColors[risk].border}`
                      : darkMode ? 'border-slate-600 hover:border-slate-500' : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className={`w-10 h-10 mx-auto rounded-full bg-gradient-to-br ${riskColors[risk].gradient} mb-2`} />
                  <p className={`font-medium text-sm ${riskClass === risk ? riskColors[risk].text : darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                    {riskLabels[risk]}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Referred To */}
          <div className={`${cardBase} border rounded-2xl p-6`}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
                  Encaminhar para
                </label>
                <select
                  value={referredTo}
                  onChange={(e) => setReferredTo(e.target.value)}
                  className={`w-full px-4 py-3 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50`}
                >
                  <option value="">Selecione</option>
                  <option value="clinical">Clínica Geral</option>
                  <option value="cardiology">Cardiologia</option>
                  <option value="pediatrics">Pediatria</option>
                  <option value="dental">Odontologia</option>
                  <option value="emergency">Emergência</option>
                </select>
              </div>
              <div>
                <label className={`block text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-700'} mb-2`}>
                  Observações
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Observações adicionais..."
                  rows={3}
                  className={`w-full px-4 py-3 rounded-xl border ${inputClass} focus:outline-none focus:ring-2 focus:ring-cyan-500/50 resize-none`}
                />
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-4">
            <button
              onClick={() => setCurrentPage('dashboard')}
              className={`px-6 py-2.5 rounded-xl border ${darkMode ? 'border-slate-600 text-slate-300 hover:bg-slate-700' : 'border-slate-200 text-slate-600 hover:bg-slate-50'} transition`}
            >
              Cancelar
            </button>
            <button
              onClick={handleSubmit}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium shadow-lg shadow-cyan-500/30 hover:shadow-xl hover:shadow-cyan-500/40 transition-all"
            >
              <CheckCircle size={20} />
              Finalizar Triagem
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TriagePage;
