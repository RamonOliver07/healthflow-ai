import React, { useState } from 'react';
import { Brain } from 'lucide-react';
import { AppProvider, useApp } from './context/AppContext';
import Layout from './components/layout/Layout';
import LoginPage from './components/auth/LoginPage';
import Dashboard from './components/dashboard/Dashboard';
import ReceptionPage from './components/reception/ReceptionPage';
import PatientsPage from './components/patients/PatientsPage';
import TriagePage from './components/triage/TriagePage';
import ConsultationsPage from './components/consultations/ConsultationsPage';
import DentalPage from './components/dental/DentalPage';
import ExamsPage from './components/exams/ExamsPage';
import Exams3DPage from './components/exams/Exams3DPage';
import AIAssistant from './components/ai/AIAssistant';
import AppointmentsPage from './components/appointments/AppointmentsPage';
import FinancePage from './components/finance/FinancePage';
import AdminPage from './components/admin/AdminPage';

const AppContent: React.FC = () => {
  const { isAuthenticated, currentPage, darkMode } = useApp();
  const [showAI, setShowAI] = useState(false);

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'reception':
        return <ReceptionPage />;
      case 'patients':
        return <PatientsPage />;
      case 'appointments':
        return <AppointmentsPage />;
      case 'triage':
        return <TriagePage />;
      case 'consultations':
        return <ConsultationsPage />;
      case 'dental':
        return <DentalPage />;
      case 'exams':
        return <ExamsPage />;
      case 'exams-3d':
        return <Exams3DPage />;
      case 'ai-assistant':
        return (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <Brain size={64} className="mx-auto text-cyan-500 mb-4" />
              <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                MedAI Assistant
              </h2>
              <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'} mt-2 max-w-md`}>
                O assistente de IA esta disponivel em todas as paginas atraves do botao flutuante no canto inferior direito.
              </p>
              <p className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-400'} mt-4`}>
                Experimente na pagina de Exames 3D para analise de laudos ou na Triagem para sugestoes.
              </p>
            </div>
          </div>
        );
      case 'prescriptions':
        return (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                Modulo de Prescricoes
              </h2>
              <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'} mt-2`}>
                Acesse pelo modulo de Consultas para criar prescricoes.
              </p>
            </div>
          </div>
        );
      case 'documents':
        return (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                Modulo de Documentos
              </h2>
              <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'} mt-2`}>
                Gere atestados, encaminhamentos e documentos durante a consulta.
              </p>
            </div>
          </div>
        );
      case 'finance':
        return <FinancePage />;
      case 'admin':
        return <AdminPage />;
      case 'settings':
        return (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                Configuracoes
              </h2>
              <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'} mt-2`}>
                Acesse o modulo de Administracao para gerenciar o sistema.
              </p>
            </div>
          </div>
        );
      default:
        return (
          <div className="space-y-6">
            <div>
              <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                Especialidades Medicas
              </h1>
              <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                Selecione uma especialidade para acessar o modulo especifico
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {['Clinica Medica', 'Pediatria', 'Ginecologia', 'Cardiologia', 'Dermatologia', 'Neurologia', 'Ortopedia', 'Psiquiatria'].map(specialty => (
                <div
                  key={specialty}
                  className={`p-6 rounded-2xl border ${darkMode ? 'bg-slate-800 border-slate-700 hover:border-cyan-500' : 'bg-white border-slate-200 hover:border-cyan-500'} cursor-pointer transition-all hover:scale-[1.02]`}
                >
                  <h3 className={`font-medium ${darkMode ? 'text-white' : 'text-slate-800'}`}>{specialty}</h3>
                  <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'} mt-1`}>Acessar modulo</p>
                </div>
              ))}
            </div>
          </div>
        );
    }
  };

  return (
    <>
      <Layout>{renderPage()}</Layout>

      {/* AI Assistant Floating Button */}
      <button
        onClick={() => setShowAI(true)}
        className={`fixed bottom-6 right-6 z-30 w-14 h-14 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 text-white shadow-xl shadow-cyan-500/40 flex items-center justify-center hover:scale-110 transition-transform ${showAI ? 'hidden' : 'flex'}`}
      >
        <Brain size={28} />
        <span className="absolute w-3 h-3 bg-green-400 rounded-full top-0 right-0 ring-2 ring-white dark:ring-slate-900" />
      </button>

      {/* AI Assistant Panel */}
      <AIAssistant isOpen={showAI} onClose={() => setShowAI(false)} />
    </>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;
