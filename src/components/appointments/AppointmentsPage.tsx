import React, { useState } from 'react';
import { Calendar, Plus, ChevronLeft, ChevronRight, Clock, User, Filter, CheckCircle, XCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { mockAppointments, mockSpecialties, mockUsers } from '../../data/mockData';

const AppointmentsPage: React.FC = () => {
  const { darkMode, setCurrentPage, setCurrentPatient } = useApp();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [viewMode, setViewMode] = useState<'day' | 'week' | 'month'>('day');
  const [selectedSpecialty, setSelectedSpecialty] = useState('');

  const cardBase = darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200';
  const inputClass = darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-slate-50 border-slate-200 text-slate-800';

  const todayAppointments = mockAppointments.filter(apt => apt.date === '2024-06-20');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-green-500';
      case 'scheduled': return 'bg-blue-500';
      case 'in_progress': return 'bg-cyan-500 animate-pulse';
      case 'completed': return 'bg-slate-400';
      case 'cancelled': return 'bg-red-500';
      default: return 'bg-slate-300';
    }
  };

  const navigateDate = (direction: 'prev' | 'next') => {
    const newDate = new Date(selectedDate);
    if (viewMode === 'day') newDate.setDate(selectedDate.getDate() + (direction === 'next' ? 1 : -1));
    else if (viewMode === 'week') newDate.setDate(selectedDate.getDate() + (direction === 'next' ? 7 : -7));
    else newDate.setMonth(selectedDate.getMonth() + (direction === 'next' ? 1 : -1));
    setSelectedDate(newDate);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>Agenda</h1>
          <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Gerenciamento de consultas e procedimentos</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium shadow-lg">
          <Plus size={18} />
          Nova Agendamento
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Filters */}
        <div className={`${cardBase} border rounded-2xl p-4`}>
          <h3 className={`font-semibold mb-4 ${darkMode ? 'text-white' : 'text-slate-800'}`}>Filtros</h3>
          <div className="space-y-4">
            <div>
              <label className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Especialidade</label>
              <select
                value={selectedSpecialty}
                onChange={(e) => setSelectedSpecialty(e.target.value)}
                className={`w-full mt-1 px-3 py-2 rounded-lg border ${inputClass}`}
              >
                <option value="">Todas</option>
                {mockSpecialties.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
              </select>
            </div>
            <div>
              <label className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Profissional</label>
              <select className={`w-full mt-1 px-3 py-2 rounded-lg border ${inputClass}`}>
                <option value="">Todos</option>
                {mockUsers.filter(u => u.role === 'health_professional').map(u => (
                  <option key={u.id} value={u.id}>{u.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Status</label>
              <select className={`w-full mt-1 px-3 py-2 rounded-lg border ${inputClass}`}>
                <option value="">Todos</option>
                <option value="confirmed">Confirmado</option>
                <option value="scheduled">Agendado</option>
                <option value="in_progress">Em andamento</option>
                <option value="completed">Finalizado</option>
                <option value="cancelled">Cancelado</option>
              </select>
            </div>
          </div>
        </div>

        {/* Calendar */}
        <div className={`lg:col-span-3 ${cardBase} border rounded-2xl p-4`}>
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <button onClick={() => navigateDate('prev')} className={`p-2 rounded-lg ${darkMode ? 'hover:bg-slate-700' : 'hover:bg-slate-100'}`}>
                <ChevronLeft size={20} />
              </button>
              <span className={`font-semibold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                {selectedDate.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}
              </span>
              <button onClick={() => navigateDate('next')} className={`p-2 rounded-lg ${darkMode ? 'hover:bg-slate-700' : 'hover:bg-slate-100'}`}>
                <ChevronRight size={20} />
              </button>
            </div>
            <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-700 rounded-lg p-1">
              {(['day', 'week', 'month'] as const).map(m => (
                <button
                  key={m}
                  onClick={() => setViewMode(m)}
                  className={`px-3 py-1 rounded text-sm ${viewMode === m ? 'bg-cyan-500 text-white' : ''}`}
                >
                  {m === 'day' ? 'Dia' : m === 'week' ? 'Semana' : 'Mês'}
                </button>
              ))}
            </div>
          </div>

          {/* Time slots */}
          <div className="space-y-2">
            {['08:00', '09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00'].map(time => {
              const appointment = todayAppointments.find(a => a.time === time);
              return (
                <div key={time} className="flex items-start gap-4 min-h-16">
                  <div className={`w-14 text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'} pt-1`}>
                    {time}
                  </div>
                  {appointment ? (
                    <div
                      className={`flex-1 p-3 rounded-xl border-l-4 ${darkMode ? 'bg-slate-700' : 'bg-slate-50'} cursor-pointer hover:opacity-80 transition`}
                      style={{ borderLeftColor: appointment.status === 'confirmed' ? '#10b981' : appointment.status === 'in_progress' ? '#06b6d4' : '#6b7280' }}
                      onClick={() => {
                        setCurrentPatient(appointment.patient);
                        setCurrentPage('patients');
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className={`font-medium ${darkMode ? 'text-white' : 'text-slate-800'}`}>{appointment.patient.name}</p>
                          <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{appointment.specialty} • {appointment.professional.name}</p>
                        </div>
                        <span className={`w-2 h-2 rounded-full ${getStatusColor(appointment.status)}`} />
                      </div>
                    </div>
                  ) : (
                    <div className={`flex-1 border-t ${darkMode ? 'border-slate-700' : 'border-slate-200'}`} />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppointmentsPage;
