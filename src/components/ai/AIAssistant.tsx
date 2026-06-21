import React, { useState } from 'react';
import {
  Brain, X, Send, AlertCircle, Sparkles, FileText, Search,
  MessageCircle, Lightbulb, AlertTriangle, Clock
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface AIAssistantProps {
  isOpen: boolean;
  onClose: () => void;
}

const AIAssistant: React.FC<AIAssistantProps> = ({ isOpen, onClose }) => {
  const { darkMode, currentPatient } = useApp();
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant'; content: string }[]>([
    {
      role: 'assistant',
      content: `Olá! Sou o MedAI Assistant, seu assistente de inteligência artificial.\n\nPosso ajudar com:\n- Resumir histórico do paciente\n- Identificar pontos de atenção\n- Sugerir perguntas para anamnese\n- Organizar sintomas\n- Comparar exames\n- Gerar resumos de exames\n\n**Lembre-se:** Sou uma ferramenta de apoio. A decisão final é sempre do profissional de saúde.`
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const suggestions = [
    'Resumir histórico do paciente',
    'Identificar pontos de atenção',
    'Sugestões para anamnese',
    'Verificar alergias e medicamentos',
    'Análise de exames anteriores'
  ];

  const handleSend = async () => {
    if (!query.trim()) return;

    const userMessage = query;
    setQuery('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    // Simulate AI response
    await new Promise(resolve => setTimeout(resolve, 1500));

    let response = '';
    if (userMessage.toLowerCase().includes('histórico')) {
      response = currentPatient
        ? `**Resumo Clínico de ${currentPatient.name}**\n\n- **Idade:** ${new Date().getFullYear() - new Date(currentPatient.birthDate).getFullYear()} anos\n- **Alergias Registradas:** ${currentPatient.allergies.length > 0 ? currentPatient.allergies.join(', ') : 'Nenhuma registrada'}\n- **Doenças Crônicas:** ${currentPatient.chronicDiseases.length > 0 ? currentPatient.chronicDiseases.join(', ') : 'Nenhuma'}\n- **Medicamentos em Uso:** ${currentPatient.currentMedications.length > 0 ? currentPatient.currentMedications.join(', ') : 'Nenhum'}\n\n⚠️ **Ponto de Atenção:** ${currentPatient.allergies.length > 0 ? `Paciente possui alergias registradas: ${currentPatient.allergies.join(', ')}. Verificar antes de prescrever.` : 'Nenhuma alergia registrada.'}`
        : 'Selecione um paciente para ver o resumo do histórico clínico.';
    } else if (userMessage.toLowerCase().includes('pontos de atenção') || userMessage.toLowerCase().includes('alerta')) {
      response = currentPatient
        ? `**⚠️ Pontos de Atenção para ${currentPatient.name}**\n\n${currentPatient.allergies.length > 0 ? `\n🔴 **ALERTA - ALERGIAS:**\n- ${currentPatient.allergies.join('\n- ')}\n` : ''}${currentPatient.chronicDiseases.length > 0 ? `\n🟡 **Doenças Crônicas:**\n- ${currentPatient.chronicDiseases.join('\n- ')}\n` : ''}${currentPatient.currentMedications.length > 0 ? `\n💊 **Medicamentos em Uso:**\n- ${currentPatient.currentMedications.join('\n- ')}\n\nPossíveis interações medicamentosas devem ser verificadas.` : ''}\n\n**Recomendação:** Verifique interações medicamentosas antes de prescrever novos fármacos.`
        : 'Selecione um paciente para identificar pontos de atenção.';
    } else if (userMessage.toLowerCase().includes('anamnese')) {
      response = `**Sugestão de Perguntas para Anamnese**\n\nCom base no perfil do paciente:\n\n1. Há quanto tempo está sentindo esses sintomas?\n2. Os sintomas são contínuos ou intermitentes?\n3. O que piora ou melhora os sintomas?\n4. Há febre associada?\n5. Apresentou perda de peso recente?\n6. Ocorreram mudanças no apetite ou no sono?\n7. Há histórico familiar semelhante?\n\nEssas perguntas ajudam a construir a história clínica do paciente.`;
    } else {
      response = `Entendi sua pergunta sobre "${userMessage}".\n\nPosso fornecer mais informações específicas. Selecione uma das sugestões abaixo:\n\n${suggestions.map(s => `• ${s}`).join('\n')}\n\n**Lembre-se:** Minhas análises são sugestões para auxiliar sua avaliação profissional.`;
    }

    setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    setIsLoading(false);
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 lg:hidden"
        onClick={onClose}
      />

      {/* Panel */}
      <div className={`fixed right-0 top-0 bottom-0 w-full max-w-md z-50 ${darkMode ? 'bg-slate-900' : 'bg-white'} shadow-2xl flex flex-col`}>
        {/* Header */}
        <div className={`p-4 border-b ${darkMode ? 'border-slate-700' : 'border-slate-200'} flex items-center justify-between`}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/30">
              <Brain size={24} className="text-white" />
            </div>
            <div>
              <h2 className={`font-semibold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                MedAI Assistant
              </h2>
              <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                Apoio à análise clínica
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className={`p-2 rounded-lg ${darkMode ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-slate-100 text-slate-500'}`}
          >
            <X size={20} />
          </button>
        </div>

        {/* Warning */}
        <div className={`mx-4 mt-4 p-3 rounded-xl ${darkMode ? 'bg-amber-900/30 border-amber-700' : 'bg-amber-50 border-amber-200'} border text-xs`}>
          <div className="flex items-center gap-2 mb-1">
            <AlertTriangle size={14} className="text-amber-500" />
            <span className={`font-medium ${darkMode ? 'text-amber-300' : 'text-amber-700'}`}>Aviso Importante</span>
          </div>
          <p className={darkMode ? 'text-amber-200' : 'text-amber-600'}>
            As informações da IA são apenas apoio à decisão clínica. A avaliação final deve ser realizada por profissional habilitado.
          </p>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`prose prose-sm max-w-none ${msg.role === 'user' ? 'text-right' : ''}`}
            >
              <div
                className={`inline-block p-3 rounded-2xl ${
                  msg.role === 'user'
                    ? 'bg-cyan-500 text-white'
                    : darkMode
                    ? 'bg-slate-800 text-slate-200'
                    : 'bg-slate-100 text-slate-700'
                }`}
              >
                <div className="whitespace-pre-wrap text-sm">{msg.content}</div>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className={`inline-block p-3 rounded-2xl ${darkMode ? 'bg-slate-800' : 'bg-slate-100'}`}>
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-2 h-2 bg-cyan-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
                <span className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  Analisando...
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Suggestions */}
        <div className="px-4 pb-2">
          <p className={`text-xs ${darkMode ? 'text-slate-500' : 'text-slate-400'} mb-2`}>Sugestões rápidas:</p>
          <div className="flex flex-wrap gap-2">
            {suggestions.slice(0, 3).map((s, i) => (
              <button
                key={i}
                onClick={() => setQuery(s)}
                className={`px-3 py-1.5 rounded-full text-xs ${
                  darkMode
                    ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                } transition`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Input */}
        <div className={`p-4 border-t ${darkMode ? 'border-slate-700' : 'border-slate-200'}`}>
          <div className="flex gap-2">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Digite sua pergunta..."
              className={`flex-1 px-4 py-3 rounded-xl border ${
                darkMode
                  ? 'bg-slate-800 border-slate-700 text-white placeholder:text-slate-500'
                  : 'bg-slate-50 border-slate-200 text-slate-800 placeholder:text-slate-400'
              } focus:outline-none focus:ring-2 focus:ring-cyan-500/50`}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            />
            <button
              onClick={handleSend}
              disabled={!query.trim()}
              className={`px-4 py-3 rounded-xl transition ${
                query.trim()
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/30'
                  : darkMode
                    ? 'bg-slate-800 text-slate-500'
                    : 'bg-slate-100 text-slate-400'
              }`}
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default AIAssistant;
