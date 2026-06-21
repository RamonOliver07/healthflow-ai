import React, { useState } from 'react';
import { Heart, Mail, Lock, User, Building2, Stethoscope, Settings, FlaskConical, ArrowRight, Shield, Brain } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { UserRole } from '../../types';

const roles: { id: UserRole; label: string; icon: React.ReactNode; description: string }[] = [
  { id: 'reception', label: 'Recepção', icon: <User size={24} />, description: 'Cadastro, agendamento e check-in' },
  { id: 'health_professional', label: 'Profissional de Saúde', icon: <Stethoscope size={24} />, description: 'Consultas, prontuários e prescrições' },
  { id: 'manager', label: 'Gestor', icon: <Settings size={24} />, description: 'Relatórios e gestão de unidades' },
  { id: 'admin', label: 'Administrador', icon: <Building2 size={24} />, description: 'Configurações e cadastros gerais' },
  { id: 'lab_imaging', label: 'Laboratório/Imagem', icon: <FlaskConical size={24} />, description: 'Exames e laudos' },
];

const LoginPage: React.FC = () => {
  const { login } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState<UserRole>('health_professional');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));

    const success = login(email || 'user@healthflow.com', password, selectedRole);
    if (!success) {
      setError('Credenciais inválidas');
    }
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left side - Decorative */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-gradient-to-br from-slate-900 via-cyan-900 to-blue-900 overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Floating elements */}
        <div className="absolute top-20 left-20 w-32 h-32 rounded-full bg-cyan-500/20 blur-xl animate-pulse" />
        <div className="absolute bottom-40 right-20 w-48 h-48 rounded-full bg-blue-500/20 blur-2xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-1/3 right-1/4 w-24 h-24 rounded-full bg-teal-500/20 blur-xl animate-pulse" style={{ animationDelay: '2s' }} />

        {/* 3D Medical illustration elements */}
        <div className="relative z-10 flex flex-col justify-center items-center w-full p-16">
          {/* Main illustration */}
          <div className="relative w-80 h-80">
            {/* Central heart */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <div className="relative">
                <div className="w-40 h-40 rounded-3xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-2xl shadow-cyan-500/30 transform rotate-12">
                  <Heart className="text-white" size={80} />
                </div>
                <div className="absolute -bottom-4 -right-4 w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-400 to-cyan-600 flex items-center justify-center shadow-xl">
                  <Brain className="text-white" size={32} />
                </div>
              </div>
            </div>

            {/* Orbiting elements */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-20 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 transform -rotate-12">
              <Stethoscope className="text-cyan-400" size={32} />
            </div>
            <div className="absolute bottom-0 left-0 w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 transform rotate-12">
              <FlaskConical className="text-teal-400" size={28} />
            </div>
            <div className="absolute bottom-0 right-0 w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 transform -rotate-12">
              <Shield className="text-blue-400" size={28} />
            </div>
          </div>

          {/* Text content */}
          <div className="text-center mt-12">
            <h1 className="text-4xl font-bold text-white mb-4">
              HealthFlow <span className="text-cyan-400">AI</span>
            </h1>
            <p className="text-xl text-slate-300 mb-2">Prontuário Eletrônico Inteligente</p>
            <p className="text-slate-400 max-w-md">
              Sistema multiprofissional para clínicas, hospitais, UBS e consultórios.
              Inteligência artificial como assistente na análise clínica.
            </p>
          </div>

          {/* Feature badges */}
          <div className="flex gap-4 mt-8">
            <div className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm text-slate-300">
              LGPD Compliant
            </div>
            <div className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm text-slate-300">
              AI Assisted
            </div>
            <div className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm text-slate-300">
              Multiprofissional
            </div>
          </div>
        </div>
      </div>

      {/* Right side - Login form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-slate-50">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 shadow-xl shadow-cyan-500/30 mb-4">
              <Heart className="text-white" size={40} />
            </div>
            <h1 className="text-2xl font-bold text-slate-800">HealthFlow AI</h1>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Bem-vindo</h2>
            <p className="text-slate-500 mb-8">Faça login para acessar o sistema</p>

            {/* Role selector */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-700 mb-3">
                Selecione seu perfil
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {roles.map((role) => (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => setSelectedRole(role.id)}
                    className={`p-3 rounded-xl border-2 transition-all ${
                      selectedRole === role.id
                        ? 'border-cyan-500 bg-cyan-50 text-cyan-700'
                        : 'border-slate-200 hover:border-slate-300 text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex flex-col items-center gap-1">
                      <div className={`p-2 rounded-lg ${
                        selectedRole === role.id ? 'bg-cyan-500 text-white' : 'bg-slate-100'
                      }`}>
                        {role.icon}
                      </div>
                      <span className="text-xs font-medium">{role.label}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Selected role description */}
            <div className="mb-6 p-3 rounded-lg bg-slate-50 border border-slate-200">
              <p className="text-sm text-slate-600">
                {roles.find(r => r.id === selectedRole)?.description}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  E-mail
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="usuario@healthflow.com"
                    className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-300 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Senha
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Digite sua senha"
                    className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-300 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all"
                  />
                </div>
              </div>

              {/* Error message */}
              {error && (
                <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-600 text-sm">
                  {error}
                </div>
              )}

              {/* Remember & Forgot */}
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-cyan-600 focus:ring-cyan-500" />
                  <span className="text-slate-600">Lembrar-me</span>
                </label>
                <button type="button" className="text-cyan-600 hover:text-cyan-700 font-medium">
                  Esqueci a senha
                </button>
              </div>

              {/* Submit button */}
              <button
                type="submit"
                disabled={isLoading}
                className={`w-full py-3 rounded-xl text-white font-semibold flex items-center justify-center gap-2 transition-all ${
                  isLoading
                    ? 'bg-slate-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 shadow-lg shadow-cyan-500/30 hover:shadow-xl hover:shadow-cyan-500/40'
                }`}
              >
                {isLoading ? (
                  <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    Entrar
                    <ArrowRight size={20} />
                  </>
                )}
              </button>
            </form>

            {/* Demo login hint */}
            <div className="mt-6 p-4 rounded-lg bg-cyan-50 border border-cyan-200">
              <p className="text-sm text-cyan-800 font-medium mb-1">Acesso Demonstração</p>
              <p className="text-xs text-cyan-600">
                Qualquer e-mail e senha funciona neste modo de demonstração.
                Selecione um perfil e clique em Entrar.
              </p>
            </div>
          </div>

          {/* Footer */}
          <p className="text-center text-slate-400 text-sm mt-8">
            Conformidade com LGPD - Lei 13.709/2018
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
