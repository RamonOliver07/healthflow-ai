import React, { useState } from 'react';
import {
  LayoutDashboard, Users, Calendar, Stethoscope, ClipboardList,
  FileText as FileTextIcon, Activity, FlaskConical, Brain, Pill,
  Building, Settings, Menu, X, ChevronDown, ChevronRight, Heart, Scan,
  Microscope, DollarSign, Shield, Sparkles
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface MenuItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  children?: MenuItem[];
  badge?: string | number;
  highlight?: boolean;
}

const menuItems: MenuItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
  { id: 'reception', label: 'Recepção', icon: <Users size={20} />, badge: 3 },
  { id: 'patients', label: 'Pacientes', icon: <Heart size={20} /> },
  { id: 'appointments', label: 'Agenda', icon: <Calendar size={20} />, badge: 12 },
  { id: 'triage', label: 'Triagem', icon: <Activity size={20} />, badge: 5 },
  { id: 'consultations', label: 'Atendimentos', icon: <Stethoscope size={20} /> },
  {
    id: 'specialties', label: 'Especialidades', icon: <ClipboardList size={20} />,
    children: [
      { id: 'clinical', label: 'Clínica Médica', icon: <Stethoscope size={18} /> },
      { id: 'pediatrics', label: 'Pediatria', icon: <Heart size={18} /> },
      { id: 'gynecology', label: 'Ginecologia', icon: <Heart size={18} /> },
      { id: 'cardiology', label: 'Cardiologia', icon: <Activity size={18} /> },
      { id: 'psychology', label: 'Psicologia', icon: <Brain size={18} /> },
      { id: 'physiotherapy', label: 'Fisioterapia', icon: <Activity size={18} /> },
      { id: 'nutrition', label: 'Nutrição', icon: <ClipboardList size={18} /> },
    ]
  },
  { id: 'dental', label: 'Odontologia', icon: <Scan size={20} /> },
  { id: 'exams', label: 'Exames', icon: <FlaskConical size={20} /> },
  { id: 'exams-3d', label: 'Análise 3D', icon: <Microscope size={20} />, highlight: true },
  { id: 'ai-assistant', label: 'IA Clínica', icon: <Brain size={20} />, highlight: true, badge: 'NEW' },
  { id: 'prescriptions', label: 'Prescrições', icon: <Pill size={20} /> },
  { id: 'documents', label: 'Documentos', icon: <FileTextIcon size={20} /> },
  { id: 'finance', label: 'Financeiro', icon: <DollarSign size={20} /> },
  { id: 'admin', label: 'Administração', icon: <Building size={20} /> },
  { id: 'settings', label: 'Configurações', icon: <Settings size={20} /> },
];

const Sidebar: React.FC = () => {
  const { sidebarOpen, setSidebarOpen, currentPage, setCurrentPage, darkMode } = useApp();
  const [expandedMenu, setExpandedMenu] = useState<string | null>('specialties');

  const handleClick = (item: MenuItem) => {
    if (item.children) {
      setExpandedMenu(expandedMenu === item.id ? null : item.id);
    } else {
      setCurrentPage(item.id);
      if (window.innerWidth < 1024) {
        setSidebarOpen(false);
      }
    }
  };

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 lg:hidden animate-fade-in"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 flex flex-col transition-all duration-300 ease-out ${
          darkMode
            ? 'bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950'
            : 'bg-gradient-to-b from-white via-white to-slate-50/80'
        } border-r ${darkMode ? 'border-slate-800/50' : 'border-slate-200/50'} ${
          sidebarOpen ? 'w-72' : 'w-0 lg:w-20'
        } overflow-hidden`}
      >
        {/* Decorative gradient orb */}
        <div className={`absolute top-0 left-0 w-40 h-40 rounded-full blur-3xl opacity-30 pointer-events-none ${
          darkMode ? 'bg-gradient-to-br from-cyan-500/20 to-blue-500/10' : 'bg-gradient-to-br from-cyan-400/10 to-blue-400/5'
        }`} />

        {/* Logo */}
        <div className={`relative h-16 flex items-center justify-between px-4 border-b ${darkMode ? 'border-slate-800/50' : 'border-slate-200/50'}`}>
          <div className={`flex items-center gap-3 ${!sidebarOpen && 'lg:justify-center'}`}>
            <div className="relative group">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-cyan-500 via-blue-500 to-indigo-500 flex items-center justify-center shadow-lg shadow-cyan-500/25 group-hover:shadow-cyan-500/40 transition-shadow duration-300">
                <Heart className="text-white" size={22} fill="white" fillOpacity={0.2} />
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-gradient-to-br from-emerald-400 to-green-500 border-2 border-white dark:border-slate-900 flex items-center justify-center">
                <Sparkles size={8} className="text-white" />
              </div>
            </div>
            {sidebarOpen && (
              <div className="animate-fade-in">
                <h1 className={`font-bold text-lg bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent`}>
                  HealthFlow
                </h1>
                <p className={`text-xs font-medium ${darkMode ? 'text-slate-500' : 'text-slate-400'} tracking-wide`}>
                  AI Healthcare System
                </p>
              </div>
            )}
          </div>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className={`p-2 rounded-xl lg:hidden transition-colors duration-200 ${
              darkMode ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-slate-100 text-slate-500'
            }`}
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 scrollbar-hide">
          <ul className="space-y-1 px-3">
            {menuItems.map((item) => {
              const isActive = currentPage === item.id;
              const isExpanded = expandedMenu === item.id;

              return (
                <li key={item.id}>
                  <button
                    onClick={() => handleClick(item)}
                    className={`group relative w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 ${
                      isActive
                        ? darkMode
                          ? 'bg-gradient-to-r from-cyan-500/15 via-blue-500/10 to-indigo-500/15 text-cyan-400 shadow-sm shadow-cyan-500/10'
                          : 'bg-gradient-to-r from-cyan-50 via-blue-50 to-indigo-50 text-cyan-700 shadow-sm'
                        : darkMode
                          ? 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                          : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
                    } ${!sidebarOpen && 'lg:justify-center'} ${item.highlight && !isActive && 'bg-gradient-to-r from-indigo-500/5 to-purple-500/5'}`}
                    title={!sidebarOpen ? item.label : undefined}
                  >
                    {/* Active indicator */}
                    {isActive && (
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 rounded-r-full bg-gradient-to-b from-cyan-400 to-blue-500" />
                    )}

                    <span className={`relative transition-transform duration-200 group-hover:scale-110 ${
                      isActive
                        ? 'text-cyan-500'
                        : item.highlight
                          ? darkMode ? 'text-indigo-400' : 'text-indigo-500'
                          : ''
                    }`}>
                      {item.icon}
                      {item.badge && !sidebarOpen && (
                        <span className="absolute -top-1 -right-1 min-w-4 h-4 px-1 rounded-full text-2xs font-bold flex items-center justify-center bg-gradient-to-r from-cyan-500 to-blue-500 text-white">
                          {typeof item.badge === 'number' ? item.badge : ''}
                        </span>
                      )}
                    </span>

                    {sidebarOpen && (
                      <>
                        <span className={`flex-1 text-left text-sm font-medium transition-all duration-200 ${
                          isActive ? 'font-semibold' : ''
                        }`}>
                          {item.label}
                        </span>
                        {item.badge && (
                          <span className={`px-2 py-0.5 rounded-md text-2xs font-semibold ${
                            item.badge === 'NEW'
                              ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-sm'
                              : isActive
                                ? 'bg-cyan-500/20 text-cyan-600 dark:text-cyan-400'
                                : darkMode
                                  ? 'bg-slate-700 text-slate-400'
                                  : 'bg-slate-200 text-slate-600'
                          }`}>
                            {item.badge}
                          </span>
                        )}
                        {item.children && (
                          <ChevronDown
                            size={16}
                            className={`transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''} ${
                              darkMode ? 'text-slate-500' : 'text-slate-400'
                            }`}
                          />
                        )}
                      </>
                    )}
                  </button>

                  {/* Submenu */}
                  {item.children && sidebarOpen && isExpanded && (
                    <ul className="mt-1 ml-4 pl-4 border-l-2 border-slate-200 dark:border-slate-700/50 space-y-1 animate-fade-in">
                      {item.children.map((child) => {
                        const childIsActive = currentPage === child.id;
                        return (
                          <li key={child.id}>
                            <button
                              onClick={() => {
                                setCurrentPage(child.id);
                                if (window.innerWidth < 1024) setSidebarOpen(false);
                              }}
                              className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
                                childIsActive
                                  ? 'text-cyan-600 dark:text-cyan-400 font-medium bg-cyan-50 dark:bg-cyan-900/20'
                                  : darkMode
                                    ? 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/30'
                                    : 'text-slate-500 hover:text-slate-700 hover:bg-slate-100/50'
                              }`}
                            >
                              <ChevronRight size={12} className={childIsActive ? 'text-cyan-500' : ''} />
                              <span className="flex-1 text-left">{child.label}</span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        {/* LGPD Notice */}
        {sidebarOpen && (
          <div className={`mx-3 mb-3 p-4 rounded-2xl ${
            darkMode
              ? 'bg-gradient-to-br from-slate-800/80 to-slate-800/40 border border-slate-700/50'
              : 'bg-gradient-to-br from-slate-50 to-white border border-slate-200/50'
          }`}>
            <div className="flex items-center gap-2 mb-2">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                darkMode ? 'bg-gradient-to-br from-cyan-500/20 to-blue-500/20' : 'bg-gradient-to-br from-cyan-100 to-blue-100'
              }`}>
                <Shield size={16} className={darkMode ? 'text-cyan-400' : 'text-cyan-600'} />
              </div>
              <div>
                <span className={`text-xs font-semibold ${darkMode ? 'text-slate-200' : 'text-slate-700'}`}>
                  LGPD Compliance
                </span>
                <p className={`text-2xs ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                  Dados protegidos
                </p>
              </div>
            </div>
            <div className={`flex items-center gap-2 px-2 py-1.5 rounded-lg text-2xs ${
              darkMode ? 'bg-emerald-500/10 text-emerald-400' : 'bg-emerald-50 text-emerald-600'
            }`}>
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Sistema em conformidade com a Lei 13.709/2018
            </div>
          </div>
        )}

        {/* Collapse button (desktop) */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className={`hidden lg:flex items-center justify-center gap-2 mx-3 mb-3 p-3 rounded-xl transition-all duration-200 ${
            darkMode
              ? 'bg-slate-800/50 hover:bg-slate-700/50 text-slate-400 hover:text-slate-200 border border-slate-700/50'
              : 'bg-slate-50 hover:bg-slate-100 text-slate-500 hover:text-slate-700 border border-slate-200/50'
          }`}
        >
          <Menu size={18} />
          {sidebarOpen && <span className="text-xs font-medium">Recolher</span>}
        </button>
      </aside>
    </>
  );
};

export default Sidebar;
