'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Home, Layers, BarChart3, Gift, Trophy, Target, TrendingUp, Award, Bell, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { PHASES, INITIAL_BADGES } from '@/lib/constants';
import { isProgramComplete } from '@/lib/utils-app';
import SupportChat from '@/components/custom/support-chat';
import type { UserProgress, UserPlan } from '@/lib/types';

export default function DashboardPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('home');
  const [userProgress, setUserProgress] = useState<UserProgress | null>(null);
  const [userPlan, setUserPlan] = useState<UserPlan | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    // Carregar dados do localStorage
    const progressData = localStorage.getItem('userProgress');
    const planData = localStorage.getItem('userPlan');
    
    if (progressData) {
      const progress = JSON.parse(progressData);
      setUserProgress(progress);
      
      // Redirecionar para tela de conclusão se completou o programa
      if (isProgramComplete(progress.completedDays)) {
        router.push('/completion');
      }
    } else {
      // Inicializar progresso se não existir
      const initialProgress: UserProgress = {
        currentPhase: 1,
        currentDay: 1,
        completedDays: [],
        dayProgress: {},
        badges: INITIAL_BADGES,
        overallProgress: 0,
      };
      localStorage.setItem('userProgress', JSON.stringify(initialProgress));
      setUserProgress(initialProgress);
    }
    
    if (planData) {
      setUserPlan(JSON.parse(planData));
    }
  }, [router]);

  if (!mounted || !userProgress) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#E3F2FD]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#007BFF]" />
      </div>
    );
  }

  const unlockedBadges = userProgress.badges.filter(b => b.unlocked);
  const currentPhaseData = PHASES.find(p => p.id === userProgress.currentPhase);

  const handleNavigateToPhase = (phaseId: number) => {
    router.push(`/phases/${phaseId}`);
  };

  const handleNavigateToDay = (dayId: string) => {
    router.push(`/day/${dayId}`);
  };

  const renderHomeTab = () => (
    <div className="space-y-6 pb-24">
      {/* Header com progresso geral */}
      <div className="bg-gradient-to-br from-[#007BFF] to-[#0056B3] rounded-3xl p-6 text-white shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold">Olá, Campeão!</h1>
            <p className="text-white/80">Continue sua jornada rumo ao 1%</p>
          </div>
          <Trophy className="w-12 h-12 text-yellow-300" />
        </div>
        
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Progresso Geral</span>
            <span className="font-bold">{Math.round(userProgress.overallProgress)}%</span>
          </div>
          <Progress value={userProgress.overallProgress} className="h-3 bg-white/20" />
          <p className="text-sm text-white/80">
            {currentPhaseData?.name} em andamento - Dia {userProgress.currentDay} de 35
          </p>
        </div>
      </div>

      {/* Cards principais */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Fase Atual */}
        <Card
          className="p-6 bg-white rounded-2xl shadow-lg cursor-pointer hover:shadow-xl transition-all duration-300 hover:scale-105 border-2 border-transparent hover:border-[#007BFF]"
          onClick={() => handleNavigateToPhase(userProgress.currentPhase)}
        >
          <div className="flex items-start justify-between mb-4">
            <div className="bg-[#E3F2FD] rounded-full p-3">
              <Layers className="w-6 h-6 text-[#007BFF]" />
            </div>
            <span className="text-xs font-semibold text-[#007BFF] bg-[#E3F2FD] px-3 py-1 rounded-full">
              Ativo
            </span>
          </div>
          <h3 className="text-xl font-bold text-[#333333] mb-2">Fase Atual</h3>
          <p className="text-[#333333]/70 mb-4">{currentPhaseData?.name}</p>
          <Button className="w-full bg-[#007BFF] hover:bg-[#0056B3] text-white rounded-xl">
            Continuar Treino
          </Button>
        </Card>

        {/* Tracker de Progresso */}
        <Card
          className="p-6 bg-white rounded-2xl shadow-lg cursor-pointer hover:shadow-xl transition-all duration-300 hover:scale-105"
          onClick={() => setActiveTab('tracker')}
        >
          <div className="flex items-start justify-between mb-4">
            <div className="bg-[#E3F2FD] rounded-full p-3">
              <TrendingUp className="w-6 h-6 text-[#007BFF]" />
            </div>
            <span className="text-2xl font-bold text-[#007BFF]">
              {userProgress.completedDays.length}
            </span>
          </div>
          <h3 className="text-xl font-bold text-[#333333] mb-2">Dias Completados</h3>
          <p className="text-[#333333]/70 mb-4">Veja seu progresso detalhado</p>
          <Button variant="outline" className="w-full border-2 border-[#007BFF] text-[#007BFF] hover:bg-[#E3F2FD] rounded-xl">
            Ver Relatórios
          </Button>
        </Card>
      </div>

      {/* Notificações */}
      <Card className="p-6 bg-white rounded-2xl shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <div className="bg-[#E3F2FD] rounded-full p-2">
            <Bell className="w-5 h-5 text-[#007BFF]" />
          </div>
          <h3 className="text-lg font-bold text-[#333333]">Lembretes</h3>
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-[#E3F2FD]/50 rounded-xl">
            <div className="flex items-center gap-3">
              <Target className="w-5 h-5 text-[#007BFF]" />
              <span className="text-sm text-[#333333]">Treino do Dia {userProgress.currentDay}</span>
            </div>
            <Button 
              size="sm" 
              className="bg-[#007BFF] hover:bg-[#0056B3] text-white rounded-lg"
              onClick={() => handleNavigateToDay(`day-${userProgress.currentDay}`)}
            >
              Iniciar
            </Button>
          </div>
        </div>
      </Card>

      {/* Gamificação - Badges */}
      <Card className="p-6 bg-white rounded-2xl shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-[#333333]">Conquistas</h3>
          <Badge className="bg-[#007BFF] text-white">
            {unlockedBadges.length}/{userProgress.badges.length}
          </Badge>
        </div>
        <div className="grid grid-cols-4 gap-3">
          {userProgress.badges.slice(0, 8).map((badge) => (
            <div
              key={badge.id}
              className={`flex flex-col items-center p-3 rounded-xl transition-all duration-300 ${
                badge.unlocked
                  ? 'bg-gradient-to-br from-[#007BFF] to-[#0056B3] text-white shadow-lg scale-105'
                  : 'bg-gray-100 text-gray-400'
              }`}
            >
              <span className="text-2xl mb-1">{badge.icon}</span>
              <span className="text-xs text-center font-medium">{badge.name}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Upsell - Dicas Extras */}
      <Card className="p-6 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-2xl shadow-lg border-2 border-yellow-200">
        <div className="flex items-start gap-4">
          <div className="bg-yellow-400 rounded-full p-3">
            <Award className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-bold text-[#333333] mb-2">Dicas Extras Premium</h3>
            <p className="text-sm text-[#333333]/70 mb-4">
              Acesse fases avançadas, áudios exclusivos e suporte personalizado
            </p>
            <Button className="bg-gradient-to-r from-yellow-400 to-orange-400 hover:from-yellow-500 hover:to-orange-500 text-white rounded-xl shadow-lg">
              Desbloquear por R$ 47
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );

  const renderPhasesTab = () => (
    <div className="space-y-6 pb-24">
      <div className="bg-white rounded-2xl p-6 shadow-lg">
        <h2 className="text-2xl font-bold text-[#333333] mb-2">Fases do Programa</h2>
        <p className="text-[#333333]/70">Progrida através das 3 fases para domínio total</p>
      </div>

      <div className="space-y-4">
        {PHASES.map((phase, index) => {
          const isUnlocked = phase.id <= userProgress.currentPhase;
          const isActive = phase.id === userProgress.currentPhase;
          const isCompleted = phase.id < userProgress.currentPhase;

          return (
            <Card
              key={phase.id}
              className={`p-6 rounded-2xl shadow-lg transition-all duration-300 ${
                isUnlocked ? 'cursor-pointer hover:shadow-xl hover:scale-105' : 'opacity-60'
              } ${isActive ? 'border-2 border-[#007BFF]' : ''}`}
              onClick={() => isUnlocked && handleNavigateToPhase(phase.id)}
            >
              <div className="flex items-start gap-4">
                <div
                  className={`rounded-full p-4 ${
                    isCompleted
                      ? 'bg-green-500'
                      : isActive
                      ? 'bg-[#007BFF]'
                      : 'bg-gray-300'
                  }`}
                >
                  {isUnlocked ? (
                    <Layers className="w-6 h-6 text-white" />
                  ) : (
                    <Lock className="w-6 h-6 text-white" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="text-xl font-bold text-[#333333]">
                      Fase {phase.id}: {phase.name}
                    </h3>
                    {isActive && (
                      <Badge className="bg-[#007BFF] text-white">Ativa</Badge>
                    )}
                    {isCompleted && (
                      <Badge className="bg-green-500 text-white">Completa</Badge>
                    )}
                  </div>
                  <p className="text-[#333333]/70 mb-2">{phase.description}</p>
                  <p className="text-sm text-[#333333]/60">
                    Duração: {phase.duration} dias
                  </p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );

  const renderTrackerTab = () => (
    <div className="space-y-6 pb-24">
      <div className="bg-white rounded-2xl p-6 shadow-lg">
        <h2 className="text-2xl font-bold text-[#333333] mb-2">Seu Progresso</h2>
        <p className="text-[#333333]/70">Acompanhe sua evolução ao longo do programa</p>
      </div>

      {/* Estatísticas gerais */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="p-6 bg-gradient-to-br from-[#007BFF] to-[#0056B3] text-white rounded-2xl shadow-lg">
          <p className="text-sm opacity-80 mb-1">Dias Completados</p>
          <p className="text-4xl font-bold">{userProgress.completedDays.length}</p>
          <p className="text-xs opacity-70 mt-1">de 35 dias</p>
        </Card>
        <Card className="p-6 bg-gradient-to-br from-green-500 to-green-600 text-white rounded-2xl shadow-lg">
          <p className="text-sm opacity-80 mb-1">Fase Atual</p>
          <p className="text-4xl font-bold">{userProgress.currentPhase}</p>
          <p className="text-xs opacity-70 mt-1">de 3 fases</p>
        </Card>
      </div>

      {/* Gráfico de progresso simplificado */}
      <Card className="p-6 bg-white rounded-2xl shadow-lg">
        <h3 className="text-lg font-bold text-[#333333] mb-4">Progresso por Fase</h3>
        <div className="space-y-4">
          {PHASES.map((phase) => {
            const phaseDays = Array.from({ length: phase.duration }, (_, i) => {
              const dayNumber = PHASES.slice(0, phase.id - 1).reduce((sum, p) => sum + p.duration, 0) + i + 1;
              return `day-${dayNumber}`;
            });
            const completedInPhase = phaseDays.filter(day => userProgress.completedDays.includes(day)).length;
            const progressPercent = (completedInPhase / phase.duration) * 100;

            return (
              <div key={phase.id}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-semibold text-[#333333]">Fase {phase.id}: {phase.name}</span>
                  <span className="text-[#007BFF] font-bold">{completedInPhase}/{phase.duration}</span>
                </div>
                <Progress value={progressPercent} className="h-2" />
              </div>
            );
          })}
        </div>
      </Card>

      {/* Badges desbloqueadas */}
      <Card className="p-6 bg-white rounded-2xl shadow-lg">
        <h3 className="text-lg font-bold text-[#333333] mb-4">Conquistas Desbloqueadas</h3>
        {unlockedBadges.length > 0 ? (
          <div className="space-y-3">
            {unlockedBadges.map((badge) => (
              <div key={badge.id} className="flex items-center gap-3 p-3 bg-[#E3F2FD] rounded-xl">
                <span className="text-3xl">{badge.icon}</span>
                <div>
                  <p className="font-semibold text-[#333333]">{badge.name}</p>
                  <p className="text-sm text-[#333333]/70">{badge.description}</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-[#333333]/60 py-8">
            Complete dias para desbloquear conquistas!
          </p>
        )}
      </Card>
    </div>
  );

  const renderBonusTab = () => (
    <div className="space-y-6 pb-24">
      <div className="bg-gradient-to-br from-yellow-400 to-orange-400 rounded-2xl p-6 shadow-lg text-white">
        <div className="flex items-center gap-3 mb-2">
          <Gift className="w-8 h-8" />
          <h2 className="text-2xl font-bold">Conteúdo Bônus</h2>
        </div>
        <p className="opacity-90">Recursos extras para potencializar seus resultados</p>
      </div>

      {/* Áudios guiados */}
      <Card className="p-6 bg-white rounded-2xl shadow-lg">
        <h3 className="text-lg font-bold text-[#333333] mb-4">Áudios Guiados</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-4 bg-[#E3F2FD] rounded-xl">
            <div>
              <p className="font-semibold text-[#333333]">Respiração Pré-Intimidade</p>
              <p className="text-sm text-[#333333]/70">3 minutos</p>
            </div>
            <Button size="sm" className="bg-[#007BFF] hover:bg-[#0056B3] text-white rounded-lg">
              Ouvir
            </Button>
          </div>
          <div className="flex items-center justify-between p-4 bg-[#E3F2FD] rounded-xl">
            <div>
              <p className="font-semibold text-[#333333]">Relaxamento Profundo</p>
              <p className="text-sm text-[#333333]/70">5 minutos</p>
            </div>
            <Button size="sm" className="bg-[#007BFF] hover:bg-[#0056B3] text-white rounded-lg">
              Ouvir
            </Button>
          </div>
          <div className="flex items-center justify-between p-4 bg-[#E3F2FD] rounded-xl">
            <div>
              <p className="font-semibold text-[#333333]">Técnica de Emergência</p>
              <p className="text-sm text-[#333333]/70">2 minutos</p>
            </div>
            <Button size="sm" className="bg-[#007BFF] hover:bg-[#0056B3] text-white rounded-lg">
              Ouvir
            </Button>
          </div>
        </div>
      </Card>

      {/* Guia de manutenção */}
      <Card className="p-6 bg-white rounded-2xl shadow-lg">
        <h3 className="text-lg font-bold text-[#333333] mb-4">Guia de Manutenção</h3>
        <p className="text-[#333333]/70 mb-4">
          Rotina semanal para manter seus resultados após os 35 dias
        </p>
        <div className="space-y-2">
          <div className="flex items-center gap-3 p-3 bg-[#E3F2FD]/50 rounded-xl">
            <span className="font-bold text-[#007BFF]">Seg</span>
            <span className="text-sm text-[#333333]">Kegels - 10 min</span>
          </div>
          <div className="flex items-center gap-3 p-3 bg-[#E3F2FD]/50 rounded-xl">
            <span className="font-bold text-[#007BFF]">Qua</span>
            <span className="text-sm text-[#333333]">Respiração + Mindfulness - 15 min</span>
          </div>
          <div className="flex items-center gap-3 p-3 bg-[#E3F2FD]/50 rounded-xl">
            <span className="font-bold text-[#007BFF]">Sex</span>
            <span className="text-sm text-[#333333]">Sequência completa - 10 min</span>
          </div>
          <div className="flex items-center gap-3 p-3 bg-[#E3F2FD]/50 rounded-xl">
            <span className="font-bold text-[#007BFF]">Dom</span>
            <span className="text-sm text-[#333333]">Meditação + Revisão - 15 min</span>
          </div>
        </div>
      </Card>

      {/* Depoimentos */}
      <Card className="p-6 bg-white rounded-2xl shadow-lg">
        <h3 className="text-lg font-bold text-[#333333] mb-4">Depoimentos</h3>
        <div className="space-y-4">
          <div className="p-4 bg-[#E3F2FD] rounded-xl">
            <p className="text-[#333333] italic mb-2">
              "Em 14 dias, já durava o dobro do tempo. Incrível!"
            </p>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <span key={star} className="text-yellow-400">★</span>
              ))}
            </div>
          </div>
          <div className="p-4 bg-[#E3F2FD] rounded-xl">
            <p className="text-[#333333] italic mb-2">
              "A técnica de respiração mudou tudo. Muito mais controle."
            </p>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <span key={star} className="text-yellow-400">★</span>
              ))}
            </div>
          </div>
          <div className="p-4 bg-[#E3F2FD] rounded-xl">
            <p className="text-[#333333] italic mb-2">
              "Depois de 35 dias, me sinto completamente no controle."
            </p>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <span key={star} className="text-yellow-400">★</span>
              ))}
            </div>
          </div>
        </div>
      </Card>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#E3F2FD]">
      {/* Main content */}
      <div className="max-w-4xl mx-auto p-4 pt-6">
        {activeTab === 'home' && renderHomeTab()}
        {activeTab === 'phases' && renderPhasesTab()}
        {activeTab === 'tracker' && renderTrackerTab()}
        {activeTab === 'bonus' && renderBonusTab()}
      </div>

      {/* Support Chat */}
      <SupportChat />

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t-2 border-gray-200 shadow-2xl">
        <div className="max-w-4xl mx-auto px-4 py-3">
          <div className="flex justify-around items-center">
            <button
              onClick={() => setActiveTab('home')}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all duration-300 ${
                activeTab === 'home'
                  ? 'bg-[#007BFF] text-white scale-110'
                  : 'text-[#333333]/60 hover:text-[#007BFF]'
              }`}
            >
              <Home className="w-6 h-6" />
              <span className="text-xs font-medium">Home</span>
            </button>
            <button
              onClick={() => setActiveTab('phases')}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all duration-300 ${
                activeTab === 'phases'
                  ? 'bg-[#007BFF] text-white scale-110'
                  : 'text-[#333333]/60 hover:text-[#007BFF]'
              }`}
            >
              <Layers className="w-6 h-6" />
              <span className="text-xs font-medium">Fases</span>
            </button>
            <button
              onClick={() => setActiveTab('tracker')}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all duration-300 ${
                activeTab === 'tracker'
                  ? 'bg-[#007BFF] text-white scale-110'
                  : 'text-[#333333]/60 hover:text-[#007BFF]'
              }`}
            >
              <BarChart3 className="w-6 h-6" />
              <span className="text-xs font-medium">Progresso</span>
            </button>
            <button
              onClick={() => setActiveTab('bonus')}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all duration-300 ${
                activeTab === 'bonus'
                  ? 'bg-[#007BFF] text-white scale-110'
                  : 'text-[#333333]/60 hover:text-[#007BFF]'
              }`}
            >
              <Gift className="w-6 h-6" />
              <span className="text-xs font-medium">Bônus</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
