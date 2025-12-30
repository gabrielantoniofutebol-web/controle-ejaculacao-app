'use client';

import { useEffect, useState } from 'react';
import { Trophy, Star, Download, Share2, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import type { UserProgress } from '@/lib/types';

export default function CompletionPage() {
  const [userProgress, setUserProgress] = useState<UserProgress | null>(null);
  const [mounted, setMounted] = useState(false);
  const [blink, setBlink] = useState(true);

  useEffect(() => {
    setMounted(true);
    const progressData = localStorage.getItem('userProgress');
    if (progressData) {
      setUserProgress(JSON.parse(progressData));
    }

    // Animação de piscar
    const blinkInterval = setInterval(() => {
      setBlink(prev => !prev);
    }, 1000);

    // Vibração de celebração
    if (navigator.vibrate) {
      navigator.vibrate([200, 100, 200, 100, 400]);
    }

    return () => clearInterval(blinkInterval);
  }, []);

  if (!mounted || !userProgress) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#E3F2FD]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#007BFF]" />
      </div>
    );
  }

  const unlockedBadges = userProgress.badges.filter(b => b.unlocked);
  const averageRating = Object.values(userProgress.dayProgress).reduce((sum, day) => sum + day.rating, 0) / userProgress.completedDays.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#007BFF] via-[#0056B3] to-purple-900 p-4 flex items-center justify-center">
      <div className="max-w-4xl w-full space-y-6">
        {/* Logo e mensagem principal */}
        <div className="text-center space-y-6 animate-in fade-in duration-1000">
          <div className="relative inline-block">
            <div className="absolute inset-0 bg-yellow-300/30 rounded-full blur-3xl animate-pulse" />
            <div className="relative bg-white rounded-full p-8 shadow-2xl">
              <div className="flex items-center justify-center w-32 h-32">
                <span className="text-6xl font-bold text-[#007BFF]">1%</span>
              </div>
            </div>
          </div>

          <Trophy className="w-24 h-24 text-yellow-300 mx-auto animate-bounce" />

          <h1
            className={`text-5xl md:text-6xl font-bold text-white transition-opacity duration-500 ${
              blink ? 'opacity-100' : 'opacity-60'
            }`}
          >
            Bem-vindo ao 1%
          </h1>

          <p className="text-2xl text-white/90">
            Você completou os 35 dias! 🎉
          </p>
        </div>

        {/* Estatísticas */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="p-6 bg-white/10 backdrop-blur-lg border-2 border-white/20 rounded-2xl text-white text-center">
            <p className="text-4xl font-bold mb-2">{userProgress.completedDays.length}</p>
            <p className="text-white/80">Dias Completados</p>
          </Card>
          <Card className="p-6 bg-white/10 backdrop-blur-lg border-2 border-white/20 rounded-2xl text-white text-center">
            <p className="text-4xl font-bold mb-2">{averageRating.toFixed(1)}</p>
            <p className="text-white/80">Nota Média</p>
          </Card>
          <Card className="p-6 bg-white/10 backdrop-blur-lg border-2 border-white/20 rounded-2xl text-white text-center">
            <p className="text-4xl font-bold mb-2">{unlockedBadges.length}</p>
            <p className="text-white/80">Conquistas</p>
          </Card>
        </div>

        {/* Conquistas desbloqueadas */}
        <Card className="p-6 bg-white/10 backdrop-blur-lg border-2 border-white/20 rounded-2xl">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <Star className="w-6 h-6 text-yellow-300" />
            Suas Conquistas
          </h3>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
            {unlockedBadges.map((badge) => (
              <div
                key={badge.id}
                className="flex flex-col items-center p-3 bg-white/20 rounded-xl"
              >
                <span className="text-3xl mb-1">{badge.icon}</span>
                <span className="text-xs text-white text-center">{badge.name}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Mensagem motivacional */}
        <Card className="p-8 bg-white rounded-2xl shadow-2xl text-center">
          <h2 className="text-3xl font-bold text-[#333333] mb-4">
            Você Alcançou o Domínio Total! 👑
          </h2>
          <p className="text-lg text-[#333333]/80 mb-6 leading-relaxed">
            Parabéns por completar os 35 dias do programa Controle Absoluto. Você desenvolveu
            habilidades que poucos homens possuem. Agora você faz parte do 1% que tem controle
            total sobre seu corpo e mente.
          </p>
          <div className="bg-[#E3F2FD] rounded-xl p-6 mb-6">
            <p className="text-[#333333] font-semibold mb-2">
              &quot;O domínio não é um destino, é uma jornada contínua.&quot;
            </p>
            <p className="text-sm text-[#333333]/70">
              Continue praticando a rotina de manutenção para manter seus resultados.
            </p>
          </div>
        </Card>

        {/* Próximos passos */}
        <Card className="p-6 bg-white rounded-2xl shadow-2xl">
          <h3 className="text-xl font-bold text-[#333333] mb-4">Próximos Passos</h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-4 bg-[#E3F2FD] rounded-xl">
              <div className="w-8 h-8 rounded-full bg-[#007BFF] flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold">1</span>
              </div>
              <div>
                <p className="font-semibold text-[#333333]">Rotina de Manutenção</p>
                <p className="text-sm text-[#333333]/70">
                  Continue praticando 3x por semana para manter seus resultados
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 bg-[#E3F2FD] rounded-xl">
              <div className="w-8 h-8 rounded-full bg-[#007BFF] flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold">2</span>
              </div>
              <div>
                <p className="font-semibold text-[#333333]">Compartilhe Seu Sucesso</p>
                <p className="text-sm text-[#333333]/70">
                  Inspire outros homens a alcançarem o mesmo controle
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-4 bg-[#E3F2FD] rounded-xl">
              <div className="w-8 h-8 rounded-full bg-[#007BFF] flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold">3</span>
              </div>
              <div>
                <p className="font-semibold text-[#333333]">Conteúdo Premium</p>
                <p className="text-sm text-[#333333]/70">
                  Acesse técnicas avançadas e suporte personalizado
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Ações */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Button className="w-full bg-white text-[#007BFF] hover:bg-gray-100 py-6 text-lg rounded-xl shadow-lg">
            <Download className="mr-2 w-5 h-5" />
            Baixar Certificado
          </Button>
          <Button className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white py-6 text-lg rounded-xl shadow-lg">
            <Share2 className="mr-2 w-5 h-5" />
            Compartilhar Conquista
          </Button>
        </div>

        {/* Upsell Premium */}
        <Card className="p-6 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-2xl shadow-2xl">
          <div className="text-center text-white">
            <h3 className="text-2xl font-bold mb-3">Continue Evoluindo 🚀</h3>
            <p className="mb-6">
              Desbloqueie técnicas avançadas, áudios exclusivos e suporte personalizado
            </p>
            <Button className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-6 text-lg rounded-xl shadow-lg">
              Acessar Premium por R$ 47
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </Card>

        {/* Voltar ao dashboard */}
        <div className="text-center">
          <Button
            onClick={() => window.location.href = '/dashboard'}
            variant="ghost"
            className="text-white hover:text-white/80"
          >
            Voltar ao Dashboard
          </Button>
        </div>
      </div>
    </div>
  );
}
