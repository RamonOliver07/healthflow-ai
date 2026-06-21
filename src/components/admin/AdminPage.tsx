import React, { useState } from 'react';
import { Building, Users, Settings, Shield, FileText, Plus, Edit2, Trash2, Search } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { mockUsers, mockSpecialties, mockUnits } from '../../data/mockData';

const AdminPage: React.FC = () => {
  const { darkMode } = useApp();
  const [activeTab, setActiveTab] = useState<'users' | 'specialties' | 'units' | 'settings'>('users');

  const cardBase = darkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200';
  const inputClass = darkMode ? 'bg-slate-700 border-slate-600 text-white' : 'bg-slate-50 border-slate-200 text-slate-800';

  return (
    <div className="space-y-6">
      <div>
        <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>Administração</h1>
        <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Gerenciamento do sistema</p>
      </div>

      {/* Tabs */}
      <div className={`flex flex-wrap gap-2 p-2 rounded-xl ${darkMode ? 'bg-slate-800' : 'bg-slate-100'}`}>
        {[
          { id: 'users', label: 'Usuários', icon: <Users size={18} /> },
          { id: 'specialties', label: 'Especialidades', icon: <FileText size={18} /> },
          { id: 'units', label: 'Unidades', icon: <Building size={18} /> },
          { id: 'settings', label: 'Configurações', icon: <Settings size={18} /> },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
              activeTab === tab.id
                ? 'bg-cyan-500 text-white shadow-lg'
                : darkMode ? 'text-slate-400 hover:bg-slate-700' : 'text-slate-600 hover:bg-slate-200'
            }`}
          >
            {tab.icon}
            <span className="font-medium">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Users Tab */}
      {activeTab === 'users' && (
        <div className={`${cardBase} border rounded-2xl p-6`}>
          <div className="flex items-center justify-between mb-4">
            <div className="relative flex-1 max-w-sm">
              <Search className={`absolute left-3 top-1/2 -translate-y-1/2 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`} size={18} />
              <input type="text" placeholder="Buscar usuários..." className={`w-full pl-10 pr-4 py-2 rounded-xl border ${inputClass}`} />
            </div>
            <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500 text-white hover:bg-cyan-600">
              <Plus size={18} />
              Novo Usuário
            </button>
          </div>
          <table className="w-full">
            <thead className={darkMode ? 'bg-slate-700' : 'bg-slate-50'}>
              <tr>
                <th className="px-4 py-3 text-left">Nome</th>
                <th className="px-4 py-3 text-left hidden md:table-cell">E-mail</th>
                <th className="px-4 py-3 text-left hidden lg:table-cell">Perfil</th>
                <th className="px-4 py-3 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className={`divide-y ${darkMode ? 'divide-slate-700' : 'divide-slate-200'}`}>
              {mockUsers.map(user => (
                <tr key={user.id} className={darkMode ? 'hover:bg-slate-700' : 'hover:bg-slate-50'}>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white text-sm">{user.name.charAt(0)}</div>
                      <span className={darkMode ? 'text-white' : 'text-slate-800'}>{user.name}</span>
                    </div>
                  </td>
                  <td className={`px-4 py-3 hidden md:table-cell ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{user.email}</td>
                  <td className="px-4 py-3 hidden lg:table-cell">
                    <span className={`px-2 py-1 rounded-full text-xs ${user.role === 'admin' ? 'bg-purple-100 text-purple-700' : user.role === 'health_professional' ? 'bg-cyan-100 text-cyan-700' : 'bg-slate-100 text-slate-700'}`}>
                      {user.role === 'admin' ? 'Admin' : user.role === 'health_professional' ? 'Saúde' : user.role}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <button className={`p-2 rounded-lg ${darkMode ? 'hover:bg-slate-600' : 'hover:bg-slate-100'}`}><Edit2 size={16} /></button>
                      <button className="p-2 rounded-lg hover:bg-red-100 text-red-500"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Specialties Tab */}
      {activeTab === 'specialties' && (
        <div className={`${cardBase} border rounded-2xl p-6`}>
          <div className="flex items-center justify-between mb-4">
            <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-slate-800'}`}>Especialidades</h3>
            <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-500 text-white">
              <Plus size={18} />
              Nova Especialidade
            </button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {mockSpecialties.map(spec => (
              <div key={spec.id} className={`p-4 rounded-xl border ${darkMode ? 'border-slate-600 hover:border-slate-500' : 'border-slate-200 hover:border-slate-300'} transition`}>
                <h4 className={`font-medium ${darkMode ? 'text-white' : 'text-slate-800'}`}>{spec.name}</h4>
                <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'} mt-1`}>{spec.procedures.length} procedimentos</p>
                <div className="flex items-center gap-2 mt-3">
                  <button className="text-sm text-cyan-500 hover:text-cyan-600">Editar</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Units Tab */}
      {activeTab === 'units' && (
        <div className={`${cardBase} border rounded-2xl p-6`}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {mockUnits.map(unit => (
              <div key={unit.id} className={`p-4 rounded-xl border ${darkMode ? 'border-slate-600' : 'border-slate-200'}`}>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white">
                    <Building size={20} />
                  </div>
                  <div>
                    <h4 className={`font-medium ${darkMode ? 'text-white' : 'text-slate-800'}`}>{unit.name}</h4>
                    <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{unit.rooms.length} salas</p>
                  </div>
                </div>
                <p className={`text-sm ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>{unit.address.street}, {unit.address.number}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Settings Tab */}
      {activeTab === 'settings' && (
        <div className={`${cardBase} border rounded-2xl p-6`}>
          <div className="space-y-6">
            <div>
              <h3 className={`font-semibold mb-4 ${darkMode ? 'text-white' : 'text-slate-800'}`}>Privacidade e Segurança</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 rounded-xl bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
                  <div className="flex items-center gap-3">
                    <Shield size={20} className="text-green-500" />
                    <div>
                      <p className={`font-medium ${darkMode ? 'text-white' : 'text-slate-800'}`}>Conformidade LGPD</p>
                      <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Sistema em conformidade com a Lei 13.709/2018</p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full text-sm bg-green-500 text-white">Ativo</span>
                </div>
                <div className="flex items-center justify-between p-4 rounded-xl bg-slate-50 dark:bg-slate-700">
                  <div>
                    <p className={`font-medium ${darkMode ? 'text-white' : 'text-slate-800'}`}>Autenticação em 2 Fatores</p>
                    <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Segurança adicional para usuários administrativos</p>
                  </div>
                  <button className="px-4 py-2 rounded-xl bg-cyan-500 text-white text-sm">Configurar</button>
                </div>
              </div>
            </div>
            <div>
              <h3 className={`font-semibold mb-4 ${darkMode ? 'text-white' : 'text-slate-800'}`}>Backup e Auditoria</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className={`p-4 rounded-xl ${darkMode ? 'bg-slate-700' : 'bg-slate-100'}`}>
                  <p className={`font-medium ${darkMode ? 'text-white' : 'text-slate-800'}`}>Último Backup</p>
                  <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Hoje às 03:00</p>
                </div>
                <div className={`p-4 rounded-xl ${darkMode ? 'bg-slate-700' : 'bg-slate-100'}`}>
                  <p className={`font-medium ${darkMode ? 'text-white' : 'text-slate-800'}`}>Logs de Auditoria</p>
                  <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>1.456 registros</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPage;
