'use client';

import { useState } from 'react';
import { X, MessageCircle, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

const FAQ_RESPONSES: Record<string, string> = {
  'pc': 'O músculo PC (pubococcígeo) é localizado entre o ânus e os testículos. Para identificá-lo, tente interromper o fluxo de urina - o músculo usado é o PC. Pratique contrações fora do banheiro.',
  'kegel': 'Exercícios de Kegel fortalecem o músculo PC. Contraia por 3-5 segundos, relaxe por 3-5 segundos. Comece com 3 séries de 10 repetições diárias.',
  'respiração': 'A respiração diafragmática ajuda a controlar a excitação. Inspire profundamente pelo nariz (4s), segure (2s), expire pela boca (6s). Pratique 5 minutos diariamente.',
  'quanto tempo': 'A maioria dos usuários nota melhorias em 14-21 dias. Resultados completos geralmente aparecem após os 35 dias do programa.',
  'frequência': 'Pratique os exercícios diariamente durante o programa de 35 dias. Após completar, mantenha 3x por semana.',
  'não funciona': 'Seja consistente! Resultados levam tempo. Certifique-se de: 1) Localizar corretamente o músculo PC, 2) Praticar diariamente, 3) Focar na qualidade, não quantidade.',
  'ansiedade': 'A ansiedade é comum. Use técnicas de respiração 4-7-8 antes da intimidade: inspire 4s, segure 7s, expire 8s. Repita 4 vezes.',
  'parceira': 'Comunicação é chave. Explique que está trabalhando no controle. A maioria das parceiras apoia e valoriza o esforço.',
};

export default function SupportChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Olá! Sou o assistente do Controle Absoluto. Como posso ajudar?',
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);

    // Simular resposta do bot
    setTimeout(() => {
      const botResponse = getBotResponse(inputValue.toLowerCase());
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botMessage]);
    }, 500);

    setInputValue('');
  };

  const getBotResponse = (input: string): string => {
    // Buscar resposta baseada em palavras-chave
    for (const [key, response] of Object.entries(FAQ_RESPONSES)) {
      if (input.includes(key)) {
        return response;
      }
    }

    // Resposta padrão
    return 'Desculpe, não entendi sua pergunta. Aqui estão algumas dúvidas comuns:\n\n• Como localizar o músculo PC?\n• Como fazer exercícios de Kegel?\n• Técnicas de respiração\n• Quanto tempo para ver resultados?\n• Como lidar com ansiedade?';
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-24 right-6 z-50 bg-gradient-to-r from-[#007BFF] to-[#0056B3] text-white rounded-full p-4 shadow-2xl hover:scale-110 transition-all duration-300 animate-bounce"
      >
        <MessageCircle className="w-6 h-6" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-24 right-6 z-50 w-80 md:w-96 animate-in slide-in-from-bottom duration-300">
      <Card className="bg-white rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#007BFF] to-[#0056B3] p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
              <MessageCircle className="w-6 h-6 text-[#007BFF]" />
            </div>
            <div>
              <h3 className="text-white font-bold">Suporte</h3>
              <p className="text-white/80 text-xs">Online agora</p>
            </div>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="text-white hover:bg-white/20 rounded-full p-2 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages */}
        <div className="h-96 overflow-y-auto p-4 space-y-4 bg-[#E3F2FD]/30">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl p-3 ${
                  message.sender === 'user'
                    ? 'bg-[#007BFF] text-white'
                    : 'bg-white text-[#333333] shadow-md'
                }`}
              >
                <p className="text-sm whitespace-pre-line">{message.text}</p>
                <p
                  className={`text-xs mt-1 ${
                    message.sender === 'user' ? 'text-white/70' : 'text-[#333333]/50'
                  }`}
                >
                  {message.timestamp.toLocaleTimeString('pt-BR', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Input */}
        <div className="p-4 bg-white border-t border-gray-200">
          <div className="flex gap-2">
            <Input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Digite sua dúvida..."
              className="flex-1 rounded-xl border-2 border-[#007BFF]/20 focus:border-[#007BFF]"
            />
            <Button
              onClick={handleSendMessage}
              className="bg-[#007BFF] hover:bg-[#0056B3] text-white rounded-xl px-4"
            >
              <Send className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
