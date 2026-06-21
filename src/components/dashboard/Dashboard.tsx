import React from 'react';
import {
  Users, Calendar, FlaskConical, Activity, AlertTriangle, Bed,
  TrendingUp, TrendingDown, Clock, ChevronRight, ArrowUpRight,
  Heart, Stethoscope, Sparkles, Zap, ArrowRight, Building2
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { mockDashboardStats, monthlyStats, mockAppointments } from '../../data/mockData';

const Dashboard: React.FC = () => {
  const { darkMode, setCurrentPage, setCurrentPatient } = useApp();

  const stats = mockDashboardStats;
  const upcomingAppointments = mockAppointments.filter(
    a => a.status === 'confirmed' || a.status === 'scheduled'
  ).slice(0, 5);

  const statCards = [
    {
      label: 'Total de Pacientes',
      value: stats.totalPatients.toLocaleString('pt-BR'),
      icon: <Users size={22} />,
      gradient: 'from-cyan-500 via-blue-500 to-indigo-500',
      bgGradient: 'from-cyan-500/10 via-blue-500/5 to-indigo-500/10',
      shadow: 'shadow-cyan-500/25',
      trend: '+12%',
      trendUp: true,
      description: 'Cadastros ativos'
    },
    {
      label: 'Atendimentos Hoje',
      value: stats.todayAppointments.toString(),
      icon: <Calendar size={22} />,
      gradient: 'from-teal-500 via-cyan-500 to-blue-500',
      bgGradient: 'from-teal-500/10 via-cyan-500/5 to-blue-500/10',
      shadow: 'shadow-teal-500/25',
      trend: '+8%',
      trendUp: true,
      description: 'Em andamento'
    },
    {
      label: 'Exames Pendentes',
      value: stats.pendingExams.toString(),
      icon: <FlaskConical size={22} />,
      gradient: 'from-amber-500 via-orange-500 to-red-500',
      bgGradient: 'from-amber-500/10 via-orange-500/5 to-red-500/10',
      shadow: 'shadow-amber-500/25',
      trend: '-5%',
      trendUp: false,
      description: 'Aguardando laudo'
    },
    {
      label: 'Consultas Agendadas',
      value: stats.scheduledConsultations.toString(),
      icon: <Stethoscope size={22} />,
      gradient: 'from-rose-500 via-pink-500 to-fuchsia-500',
      bgGradient: 'from-rose-500/10 via-pink-500/5 to-fuchsia-500/10',
      shadow: 'shadow-rose-500/25',
      trend: '+15%',
      trendUp: true,
      description: 'Próximos dias'
    },
    {
      label: 'Alertas Clínicos',
      value: stats.clinicalAlerts.toString(),
      icon: <AlertTriangle size={22} />,
      gradient: 'from-red-500 via-rose-500 to-pink-500',
      bgGradient: 'from-red-500/10 via-rose-500/5 to-pink-500/10',
      shadow: 'shadow-red-500/25',
      alert: true,
      description: 'Requer atenção'
    },
    {
      label: 'Taxa de Ocupação',
      value: `${stats.occupancyRate}%`,
      icon: <Bed size={22} />,
      gradient: 'from-violet-500 via-purple-500 to-fuchsia-500',
      bgGradient: 'from-violet-500/10 via-purple-500/5 to-fuchsia-500/10',
      shadow: 'shadow-violet-500/25',
      progress: stats.occupancyRate,
      description: 'Capacidade utilizada'
    }
  ];

  const getStatusConfig = (status: string) => {
    const configs: Record<string, { bg: string; text: string; dot: string }> = {
      confirmed: {
        bg: darkMode ? 'bg-emerald-500/10' : 'bg-emerald-50',
        text: darkMode ? 'text-emerald-400' : 'text-emerald-700',
        dot: 'bg-emerald-500'
      },
      scheduled: {
        bg: darkMode ? 'bg-blue-500/10' : 'bg-blue-50',
        text: darkMode ? 'text-blue-400' : 'text-blue-700',
        dot: 'bg-blue-500'
      },
      in_progress: {
        bg: darkMode ? 'bg-cyan-500/10' : 'bg-cyan-50',
        text: darkMode ? 'text-cyan-400' : 'text-cyan-700',
        dot: 'bg-cyan-500 animate-pulse'
      },
      completed: {
        bg: darkMode ? 'bg-slate-500/10' : 'bg-slate-100',
        text: darkMode ? 'text-slate-400' : 'text-slate-600',
        dot: 'bg-slate-400'
      },
      cancelled: {
        bg: darkMode ? 'bg-red-500/10' : 'bg-red-50',
        text: darkMode ? 'text-red-400' : 'text-red-600',
        dot: 'bg-red-500'
      }
    };
    return configs[status] || configs.scheduled;
  };

  const getStatusLabel = (status: string) => {
    const labels: Record<string, string> = {
      confirmed: 'Confirmado',
      scheduled: 'Agendado',
      in_progress: 'Atendendo',
      completed: 'Finalizado',
      cancelled: 'Cancelado'
    };
    return labels[status] || status;
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
              darkMode
                ? 'bg-gradient-to-br from-cyan-500/20 to-blue-500/20'
                : 'bg-gradient-to-br from-cyan-100 to-blue-100'
            }`}>
              <Sparkles className={darkMode ? 'text-cyan-400' : 'text-cyan-600'} size={20} />
            </div>
            <div>
              <h1 className={`text-2xl lg:text-3xl font-bold ${
                darkMode
                  ? 'bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent'
                  : 'text-slate-900'
              }`}>
                Dashboard
              </h1>
              <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                Visão geral do sistema de saúde
              </p>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className={`px-4 py-2.5 rounded-xl ${
            darkMode
              ? 'bg-slate-800/50 border-slate-700/50'
              : 'bg-white border-slate-200/50'
          } border backdrop-blur-sm shadow-sm`}>
            <div className="flex items-center gap-3">
              <div className={`w-2 h-2 rounded-full ${darkMode ? 'bg-cyan-400' : 'bg-cyan-500'} animate-pulse`} />
              <span className={`text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                {new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}
              </span>
            </div>
          </div>
          <div className={`px-4 py-2.5 rounded-xl ${
            darkMode
              ? 'bg-slate-800/50 border-slate-700/50'
              : 'bg-white border-slate-200/50'
          } border backdrop-blur-sm shadow-sm flex items-center gap-2`}>
            <Building2 size={16} className={darkMode ? 'text-cyan-400' : 'text-cyan-600'} />
            <span className={`text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
              Unidade Central
            </span>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {statCards.map((card, index) => (
          <div
            key={index}
            className={`group relative overflow-hidden rounded-2xl border transition-all duration-300 hover:scale-[1.02] hover:shadow-lg ${
              darkMode
                ? 'bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-slate-700/30 hover:border-slate-600/50'
                : 'bg-white border-slate-200/50 hover:border-slate-300/50 hover:shadow-slate-300/30'
            } ${card.alert && 'ring-2 ring-red-500/30'}`}
            style={{ animationDelay: `${index * 50}ms` }}
          >
            {/* Background gradient */}
            <div className={`absolute inset-0 bg-gradient-to-br ${card.bgGradient} opacity-50 group-hover:opacity-75 transition-opacity`} />

            {/* Content */}
            <div className="relative p-5">
              <div className="flex items-start justify-between mb-3">
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${card.gradient} flex items-center justify-center text-white shadow-lg ${card.shadow} group-hover:shadow-xl transition-shadow group-hover:scale-105 duration-300`}>
                  {card.icon}
                </div>
                <div className="flex items-center gap-1">
                  {card.trend && (
                    <div className={`flex items-center gap-0.5 px-2 py-1 rounded-lg text-xs font-semibold ${
                      card.trendUp
                        ? darkMode ? 'bg-emerald-500/10 text-emerald-400' : 'bg-emerald-50 text-emerald-600'
                        : darkMode ? 'bg-red-500/10 text-red-400' : 'bg-red-50 text-red-600'
                    }`}>
                      {card.trendUp ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                      {card.trend}
                    </div>
                  )}
                  {card.alert && (
                    <div className="relative">
                      <div className="absolute inset-0 bg-red-500 rounded-full animate-ping opacity-75" />
                      <div className="relative w-2.5 h-2.5 bg-red-500 rounded-full" />
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-1">
                <p className={`text-xs font-medium ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  {card.label}
                </p>
                <p className={`text-2xl font-bold tracking-tight ${
                  darkMode ? 'text-white' : 'text-slate-900'
                }`}>
                  {card.value}
                </p>
                <p className={`text-2xs ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                  {card.description}
                </p>
              </div>

              {card.progress !== undefined && (
                <div className="mt-3">
                  <div className={`h-1.5 rounded-full ${darkMode ? 'bg-slate-700' : 'bg-slate-100'} overflow-hidden`}>
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${card.gradient} transition-all duration-700 ease-out`}
                      style={{ width: `${card.progress}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Charts and Lists */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Chart */}
        <div className={`lg:col-span-2 relative overflow-hidden rounded-2xl border transition-all duration-300 ${
          darkMode
            ? 'bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-slate-700/30'
            : 'bg-white border-slate-200/50'
        }`}>
          <div className="p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  Atendimentos Mensais
                </h2>
                <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  Análise comparativa dos últimos 6 meses
                </p>
              </div>
              <button className={`group flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                darkMode
                  ? 'text-cyan-400 hover:bg-cyan-500/10'
                  : 'text-cyan-600 hover:bg-cyan-50'
              }`}>
                Ver relatório
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {/* Bar Chart */}
            <div className="flex items-end justify-between gap-3 h-52 mb-4">
              {monthlyStats.map((stat, index) => {
                const maxValue = Math.max(...monthlyStats.map(s => s.consultations));
                const height = Math.max(10, (stat.consultations / maxValue) * 100);
                return (
                  <div key={index} className="flex-1 flex flex-col items-center gap-3">
                    <div className="w-full h-40 flex items-end justify-center">
                      <div
                        className={`w-full max-w-12 rounded-xl bg-gradient-to-t from-cyan-500 via-blue-500 to-indigo-500 transition-all duration-500 hover:from-cyan-400 hover:via-blue-400 hover:to-indigo-400 relative group cursor-pointer`}
                        style={{ height: `${height}%`, transitionDelay: `${index * 100}ms` }}
                      >
                        {/* Tooltip */}
                        <div className={`absolute -top-12 left-1/2 -translate-x-1/2 px-3 py-2 rounded-xl text-xs font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none ${
                          darkMode
                            ? 'bg-slate-700 text-white shadow-lg shadow-slate-900/50'
                            : 'bg-slate-800 text-white shadow-lg'
                        }`}>
                          {stat.consultations} consultas
                          <div className={`absolute left-1/2 -bottom-1 -translate-x-1/2 w-2 h-2 rotate-45 ${
                            darkMode ? 'bg-slate-700' : 'bg-slate-800'
                          }`} />
                        </div>
                      </div>
                    </div>
                    <span className={`text-xs font-medium ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                      {stat.month}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Legend */}
            <div className="flex items-center justify-center gap-6 pt-4 border-t border-slate-200/50 dark:border-slate-700/50">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-gradient-to-r from-cyan-500 to-blue-500" />
                <span className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Consultas</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-gradient-to-r from-teal-500 to-cyan-500" />
                <span className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Procedimentos</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded bg-gradient-to-r from-amber-500 to-orange-500" />
                <span className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Exames</span>
              </div>
            </div>
          </div>
        </div>

        {/* Upcoming Appointments */}
        <div className={`relative overflow-hidden rounded-2xl border transition-all duration-300 ${
          darkMode
            ? 'bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-slate-700/30'
            : 'bg-white border-slate-200/50'
        }`}>
          <div className="p-6">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  Próximos Atendimentos
                </h2>
                <p className={`text-2xs ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                  Pacientes aguardando consulta
                </p>
              </div>
              <button
                onClick={() => setCurrentPage('appointments')}
                className={`flex items-center gap-1 text-sm font-medium transition-colors ${
                  darkMode ? 'text-cyan-400 hover:text-cyan-300' : 'text-cyan-600 hover:text-cyan-700'
                }`}
              >
                Ver todos
                <ChevronRight size={16} />
              </button>
            </div>

            <div className="space-y-3">
              {upcomingAppointments.map((apt, idx) => {
                const statusConfig = getStatusConfig(apt.status);
                return (
                  <button
                    key={apt.id}
                    onClick={() => {
                      setCurrentPatient(apt.patient);
                      setCurrentPage('patients');
                    }}
                    className={`w-full p-3 rounded-xl border transition-all duration-200 group text-left ${
                      darkMode
                        ? 'bg-slate-800/50 border-slate-700/30 hover:border-cyan-500/30 hover:bg-slate-800'
                        : 'bg-slate-50 border-transparent hover:border-cyan-200 hover:bg-cyan-50/50'
                    }`}
                    style={{ animationDelay: `${idx * 100}ms` }}
                  >
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 via-blue-500 to-indigo-500 flex items-center justify-center text-white text-sm font-medium overflow-hidden shadow-lg shadow-cyan-500/20 transition-transform group-hover:scale-105">
                          {apt.patient.photo ? (
                            <img src={apt.patient.photo} alt="" className="w-full h-full object-cover" />
                          ) : (
                            <span>{apt.patient.name.charAt(0)}</span>
                          )}
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={`font-medium truncate ${
                          darkMode ? 'text-white' : 'text-slate-800'
                        }`}>
                          {apt.patient.name}
                        </p>
                        <p className={`text-sm truncate ${
                          darkMode ? 'text-slate-400' : 'text-slate-500'
                        }`}>
                          {apt.specialty} • {apt.time}
                        </p>
                      </div>
                      <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium ${statusConfig.bg} ${statusConfig.text}`}>
                        <div className={`w-1.5 h-1.5 rounded-full ${statusConfig.dot}`} />
                        {getStatusLabel(apt.status)}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions and Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quick Actions */}
        <div className={`relative overflow-hidden rounded-2xl border transition-all duration-300 ${
          darkMode
            ? 'bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-slate-700/30'
            : 'bg-white border-slate-200/50'
        }`}>
          <div className="p-6">
            <div className="flex items-center gap-3 mb-5">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                darkMode ? 'bg-gradient-to-br from-cyan-500/20 to-blue-500/20' : 'bg-gradient-to-br from-cyan-100 to-blue-100'
              }`}>
                <Zap size={18} className={darkMode ? 'text-cyan-400' : 'text-cyan-600'} />
              </div>
              <div>
                <h2 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                  Ações Rápidas
                </h2>
                <p className={`text-2xs ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                  Acesso rápido às funções principais
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { onClick: () => setCurrentPage('reception'), label: 'Novo Paciente', icon: <Users size={20} />, gradient: 'from-cyan-500 to-blue-600' },
                { onClick: () => setCurrentPage('appointments'), label: 'Agendar', icon: <Calendar size={20} />, gradient: 'from-teal-500 to-cyan-600' },
                { onClick: () => setCurrentPage('triage'), label: 'Triagem', icon: <Activity size={20} />, gradient: 'from-amber-500 to-orange-600' },
                { onClick: () => setCurrentPage('exams'), label: 'Exames', icon: <FlaskConical size={20} />, gradient: 'from-rose-500 to-pink-600' },
              ].map((action, index) => (
                <button
                  key={index}
                  onClick={action.onClick}
                  className={`group relative p-4 rounded-xl bg-gradient-to-br ${action.gradient} text-white overflow-hidden transition-all duration-300 hover:shadow-lg hover:scale-[1.02]`}
                >
                  {/* Shine effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />

                  <div className="relative flex flex-col items-center gap-2">
                    <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center backdrop-blur-sm group-hover:scale-110 transition-transform">
                      {action.icon}
                    </div>
                    <span className="text-sm font-medium">{action.label}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Waiting Queue */}
        <div className={`relative overflow-hidden rounded-2xl border transition-all duration-300 ${
          darkMode
            ? 'bg-gradient-to-br from-slate-800/80 to-slate-900/80 border-slate-700/30'
            : 'bg-white border-slate-200/50'
        }`}>
          <div className="p-6">
            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  darkMode ? 'bg-gradient-to-br from-amber-500/20 to-orange-500/20' : 'bg-gradient-to-br from-amber-100 to-orange-100'
                }`}>
                  <Clock size={18} className={darkMode ? 'text-amber-400' : 'text-amber-600'} />
                </div>
                <div>
                  <h2 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    Fila de Atendimento
                  </h2>
                  <p className={`text-2xs ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                    Status em tempo real
                  </p>
                </div>
              </div>
              <span className={`px-3 py-1.5 rounded-lg text-sm font-medium ${
                darkMode ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' : 'bg-cyan-50 text-cyan-700 border border-cyan-200'
              }`}>
                {stats.todayAppointments - 8} aguardando
              </span>
            </div>

            <div className="space-y-2">
              {[
                { name: 'José Ricardo Mendes', type: 'Consulta', status: 'Na sala 1', time: '08:30', color: 'cyan' },
                { name: 'Ana Paula Costa', type: 'Triagem', status: 'Aguardando', time: '08:45', color: 'amber' },
                { name: 'Pedro Henrique', type: 'Pediatria', status: 'Com profissional', time: '09:00', color: 'emerald' },
              ].map((item, index) => (
                <div
                  key={index}
                  className={`flex items-center gap-3 p-3 rounded-xl border transition-colors duration-200 ${
                    darkMode
                      ? 'bg-slate-800/30 border-slate-700/30 hover:bg-slate-800/50'
                      : 'bg-slate-50 border-slate-100 hover:bg-slate-100'
                  }`}
                >
                  <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${
                    item.color === 'cyan' ? 'from-cyan-500 to-blue-600' :
                    item.color === 'amber' ? 'from-amber-500 to-orange-600' :
                    'from-emerald-500 to-green-600'
                  } flex items-center justify-center text-white text-xs font-bold shadow-md`}>
                    {item.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium truncate ${
                      darkMode ? 'text-white' : 'text-slate-800'
                    }`}>
                      {item.name}
                    </p>
                    <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                      {item.type} • {item.status}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock size={12} className={darkMode ? 'text-slate-500' : 'text-slate-400'} />
                    <span className={`text-xs font-medium ${
                      darkMode ? 'text-slate-400' : 'text-slate-500'
                    }`}>
                      {item.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => setCurrentPage('reception')}
              className={`w-full mt-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                darkMode
                  ? 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-800'
              }`}
            >
              Ver fila completa →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
