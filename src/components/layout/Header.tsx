import React, { useState } from 'react';
import {
  Menu, Search, Bell, Sun, Moon, User, LogOut, Settings,
  ChevronDown, Building2, HelpCircle, MessageCircle, Sparkles
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

const Header: React.FC = () => {
  const {
    sidebarOpen, setSidebarOpen, currentUser, notifications,
    darkMode, setDarkMode, logout
  } = useApp();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  const getRoleLabel = (role: string) => {
    const labels: Record<string, string> = {
      reception: 'Recepção',
      health_professional: 'Profissional de Saúde',
      manager: 'Gestor',
      admin: 'Administrador',
      lab_imaging: 'Laboratório/Imagem'
    };
    return labels[role] || role;
  };

  const getRoleBadgeColor = (role: string) => {
    const colors: Record<string, string> = {
      reception: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20',
      health_professional: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20',
      manager: 'bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20',
      admin: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/20',
      lab_imaging: 'bg-teal-500/10 text-teal-600 dark:text-teal-400 border-teal-500/20'
    };
    return colors[role] || 'bg-slate-500/10 text-slate-600 border-slate-500/20';
  };

  return (
    <header className={`sticky top-0 z-30 h-16 flex items-center justify-between px-4 lg:px-6 transition-all duration-300 ${
      darkMode
        ? 'bg-slate-900/80 backdrop-blur-xl border-b border-slate-800/50'
        : 'bg-white/80 backdrop-blur-xl border-b border-slate-200/50'
    }`}>
      {/* Left section */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className={`p-2 rounded-xl transition-all duration-200 lg:hidden ${
            darkMode
              ? 'hover:bg-slate-800 text-slate-400 hover:text-slate-200'
              : 'hover:bg-slate-100 text-slate-500 hover:text-slate-700'
          }`}
        >
          <Menu size={22} />
        </button>

        {/* Search */}
        <div className="relative hidden sm:block">
          <div className={`flex items-center transition-all duration-300 ${
            searchFocused
              ? 'w-80 lg:w-96'
              : 'w-64 lg:w-80'
          }`}>
            <div className={`relative w-full transition-all duration-300 ${
              searchFocused
                ? darkMode
                  ? 'shadow-lg shadow-cyan-500/10'
                  : 'shadow-lg shadow-cyan-500/5'
                : ''
            }`}>
              <Search className={`absolute left-4 top-1/2 -translate-y-1/2 transition-colors duration-200 ${
                searchFocused
                  ? 'text-cyan-500'
                  : darkMode ? 'text-slate-500' : 'text-slate-400'
              }`} size={18} />
              <input
                type="text"
                placeholder="Buscar pacientes, exames, consultas..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                className={`w-full pl-11 pr-4 py-2.5 rounded-xl transition-all duration-300 ${
                  darkMode
                    ? 'bg-slate-800/50 border-slate-700/50 text-white placeholder:text-slate-500 focus:bg-slate-800 focus:border-cyan-500/50'
                    : 'bg-slate-100/80 border-transparent text-slate-800 placeholder:text-slate-400 focus:bg-white focus:border-cyan-500/50'
                } border focus:outline-none focus:ring-2 focus:ring-cyan-500/20`}
              />
              <div className={`absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 opacity-60 ${
                searchFocused ? 'hidden' : ''
              }`}>
                <kbd className={`hidden lg:inline-flex items-center px-1.5 py-0.5 rounded text-2xs font-medium ${
                  darkMode ? 'bg-slate-700 text-slate-400' : 'bg-slate-200 text-slate-500'
                }`}>
                  ⌘K
                </kbd>
              </div>
            </div>
          </div>

          {/* Search Results Dropdown */}
          {searchQuery && searchFocused && (
            <div className={`absolute top-full mt-2 w-full rounded-2xl border shadow-2xl overflow-hidden animate-scale-in ${
              darkMode
                ? 'bg-slate-800/95 backdrop-blur-xl border-slate-700/50'
                : 'bg-white/95 backdrop-blur-xl border-slate-200/50'
            }`}>
              <div className="p-4">
                <div className="flex items-center gap-3 text-sm">
                  <Search size={16} className={darkMode ? 'text-slate-500' : 'text-slate-400'} />
                  <span className={darkMode ? 'text-slate-300' : 'text-slate-600'}>
                    Buscando por "<span className="font-medium text-cyan-500">{searchQuery}</span>"...
                  </span>
                </div>
              </div>
              <div className={`border-t ${darkMode ? 'border-slate-700' : 'border-slate-100'}`}>
                <div className="p-2">
                  <p className={`text-2xs font-semibold uppercase tracking-wider px-3 py-1 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                    Sugestões
                  </p>
                  {['Paciente por nome', 'Exames pendentes', 'Consultas de hoje'].map((s, i) => (
                    <button
                      key={i}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                        darkMode ? 'hover:bg-slate-700/50 text-slate-300' : 'hover:bg-slate-50 text-slate-600'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-2 lg:gap-3">
        {/* Unit selector */}
        <button className={`hidden md:flex items-center gap-2 px-3 py-2 rounded-xl transition-all duration-200 group ${
          darkMode
            ? 'bg-slate-800/50 hover:bg-slate-700/50 border border-slate-700/50'
            : 'bg-slate-100/80 hover:bg-slate-200/50 border border-slate-200/50'
        }`}>
          <div className={`w-7 h-7 rounded-lg flex items-center justify-center ${
            darkMode ? 'bg-gradient-to-br from-cyan-500/20 to-blue-500/20' : 'bg-gradient-to-br from-cyan-100 to-blue-100'
          }`}>
            <Building2 size={14} className={darkMode ? 'text-cyan-400' : 'text-cyan-600'} />
          </div>
          <div className="hidden xl:block text-left">
            <p className={`text-sm font-medium ${darkMode ? 'text-slate-200' : 'text-slate-700'}`}>Unidade Central</p>
            <p className={`text-2xs ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>São Paulo, SP</p>
          </div>
          <ChevronDown size={14} className={`${darkMode ? 'text-slate-500' : 'text-slate-400'} group-hover:rotate-180 transition-transform duration-200`} />
        </button>

        {/* Divider */}
        <div className={`hidden md:block h-8 w-px ${darkMode ? 'bg-slate-700' : 'bg-slate-200'}`} />

        {/* Dark mode toggle */}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className={`relative p-2.5 rounded-xl transition-all duration-300 group ${
            darkMode
              ? 'bg-slate-800/50 hover:bg-slate-700/50 text-yellow-400 hover:text-yellow-300'
              : 'bg-slate-100/80 hover:bg-slate-200/50 text-slate-500 hover:text-slate-700'
          }`}
        >
          <div className="relative w-5 h-5">
            <Sun className={`absolute inset-0 transition-all duration-300 ${darkMode ? 'opacity-100 rotate-0' : 'opacity-0 rotate-90'}`} size={20} />
            <Moon className={`absolute inset-0 transition-all duration-300 ${darkMode ? 'opacity-0 -rotate-90' : 'opacity-100 rotate-0'}`} size={20} />
          </div>
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className={`relative p-2.5 rounded-xl transition-all duration-200 group ${
              darkMode
                ? 'bg-slate-800/50 hover:bg-slate-700/50 text-slate-400 hover:text-slate-200'
                : 'bg-slate-100/80 hover:bg-slate-200/50 text-slate-500 hover:text-slate-700'
            }`}
          >
            <Bell size={20} />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-5 h-5 px-1 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white text-2xs font-bold flex items-center justify-center shadow-lg shadow-rose-500/30 animate-scale-in">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notifications dropdown */}
          {showNotifications && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setShowNotifications(false)} />
              <div className={`absolute right-0 top-full mt-2 w-80 sm:w-96 rounded-2xl border shadow-2xl overflow-hidden animate-scale-in z-50 ${
                darkMode
                  ? 'bg-slate-800/95 backdrop-blur-xl border-slate-700/50'
                  : 'bg-white/95 backdrop-blur-xl border-slate-200/50'
              }`}>
                <div className={`p-4 border-b ${darkMode ? 'border-slate-700/50' : 'border-slate-200/50'}`}>
                  <div className="flex items-center justify-between">
                    <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                      Notificações
                    </h3>
                    {unreadCount > 0 && (
                      <span className={`px-2 py-0.5 rounded-lg text-2xs font-medium ${
                        darkMode ? 'bg-cyan-500/20 text-cyan-400' : 'bg-cyan-100 text-cyan-700'
                      }`}>
                        {unreadCount} novas
                      </span>
                    )}
                  </div>
                </div>
                <div className="max-h-96 overflow-y-auto scrollbar-hide">
                  {notifications.slice(0, 5).map((notif) => (
                    <div
                      key={notif.id}
                      className={`p-4 border-b transition-colors duration-200 cursor-pointer ${
                        darkMode
                          ? `border-slate-700/50 hover:bg-slate-700/30 ${!notif.read && 'bg-cyan-900/10'}`
                          : `border-slate-100 hover:bg-slate-50 ${!notif.read && 'bg-cyan-50/50'}`
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`w-2 h-2 mt-2 rounded-full flex-shrink-0 ${
                          notif.type === 'warning' ? 'bg-amber-500' :
                          notif.type === 'alert' ? 'bg-red-500' :
                          notif.type === 'success' ? 'bg-emerald-500' : 'bg-cyan-500'
                        } ${!notif.read && 'animate-pulse'}`} />
                        <div className="flex-1 min-w-0">
                          <p className={`text-sm font-medium ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                            {notif.title}
                          </p>
                          <p className={`text-sm mt-0.5 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                            {notif.message}
                          </p>
                          <p className={`text-2xs mt-1.5 ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                            {new Date(notif.timestamp).toLocaleString('pt-BR')}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className={`p-3 text-center border-t ${darkMode ? 'border-slate-700/50' : 'border-slate-200/50'}`}>
                  <button className={`text-sm font-medium transition-colors ${
                    darkMode ? 'text-cyan-400 hover:text-cyan-300' : 'text-cyan-600 hover:text-cyan-700'
                  }`}>
                    Ver todas as notificações
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Profile */}
        <div className="relative">
          <button
            onClick={() => setShowProfile(!showProfile)}
            className={`flex items-center gap-2.5 px-2 py-1.5 rounded-xl transition-all duration-200 group ${
              darkMode
                ? 'bg-slate-800/50 hover:bg-slate-700/50 border border-slate-700/50'
                : 'bg-slate-100/80 hover:bg-slate-200/50 border border-slate-200/50'
            }`}
          >
            <div className="relative">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 via-blue-500 to-indigo-500 flex items-center justify-center overflow-hidden shadow-lg shadow-cyan-500/20 transition-transform group-hover:scale-105">
                {currentUser?.avatar ? (
                  <img src={currentUser.avatar} alt="Avatar" className="w-full h-full object-cover" />
                ) : (
                  <User size={18} className="text-white" />
                )}
              </div>
              <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white dark:border-slate-900" />
            </div>
            <div className="hidden lg:block text-left">
              <p className={`text-sm font-semibold tracking-tight ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                {currentUser?.name || 'Usuário'}
              </p>
              <p className={`text-2xs ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                {currentUser?.role ? getRoleLabel(currentUser.role) : ''}
              </p>
            </div>
            <ChevronDown size={14} className={`hidden lg:block ${darkMode ? 'text-slate-500' : 'text-slate-400'} group-hover:rotate-180 transition-transform duration-200`} />
          </button>

          {/* Profile dropdown */}
          {showProfile && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setShowProfile(false)} />
              <div className={`absolute right-0 top-full mt-2 w-72 rounded-2xl border shadow-2xl overflow-hidden animate-scale-in z-50 ${
                darkMode
                  ? 'bg-slate-800/95 backdrop-blur-xl border-slate-700/50'
                  : 'bg-white/95 backdrop-blur-xl border-slate-200/50'
              }`}>
                {/* User Info */}
                <div className={`p-4 border-b ${darkMode ? 'border-slate-700/50' : 'border-slate-200/50'}`}>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 via-blue-500 to-indigo-500 flex items-center justify-center shadow-lg shadow-cyan-500/20">
                      {currentUser?.avatar ? (
                        <img src={currentUser.avatar} alt="" className="w-full h-full object-cover rounded-xl" />
                      ) : (
                        <User size={22} className="text-white" />
                      )}
                    </div>
                    <div>
                      <p className={`font-semibold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                        {currentUser?.name}
                      </p>
                      <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                        {currentUser?.email}
                      </p>
                      {currentUser?.role && (
                        <span className={`inline-flex mt-1.5 px-2 py-0.5 rounded-lg text-2xs font-medium border ${getRoleBadgeColor(currentUser.role)}`}>
                          {getRoleLabel(currentUser.role)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Quick Links */}
                <div className="p-2">
                  <button className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors ${
                    darkMode ? 'hover:bg-slate-700/30 text-slate-300' : 'hover:bg-slate-100 text-slate-600'
                  }`}>
                    <User size={18} />
                    <span className="text-sm font-medium">Meu Perfil</span>
                  </button>
                  <button className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors ${
                    darkMode ? 'hover:bg-slate-700/30 text-slate-300' : 'hover:bg-slate-100 text-slate-600'
                  }`}>
                    <Settings size={18} />
                    <span className="text-sm font-medium">Configurações</span>
                  </button>
                  <button className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors ${
                    darkMode ? 'hover:bg-slate-700/30 text-slate-300' : 'hover:bg-slate-100 text-slate-600'
                  }`}>
                    <HelpCircle size={18} />
                    <span className="text-sm font-medium">Ajuda & Suporte</span>
                  </button>
                </div>

                <div className={`border-t ${darkMode ? 'border-slate-700/50' : 'border-slate-200/50'}`} />

                {/* Logout */}
                <div className="p-2">
                  <button
                    onClick={logout}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors text-rose-500 hover:bg-rose-500/10"
                  >
                    <LogOut size={18} />
                    <span className="text-sm font-medium">Sair da conta</span>
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
