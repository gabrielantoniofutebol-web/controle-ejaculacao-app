'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { ArrowLeft, Lock, CheckCircle2, Circle, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { PHASES, EXERCISES } from '@/lib/constants';
import type { UserProgress } from '@/lib/types';

export default function PhasePage() {
  const router = useRouter();
  const params = useParams();
  const phaseId = parseInt(params.id as string);
  
  const [userProgress, setUserProgress] = useState<UserProgress | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const progressData = localStorage.getItem('userProgress');
    if (progressData) {
      setUserProgress(JSON.parse(progressData));
    }
  }, []);

  if (!mounted || !userProgress) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#E3F2FD]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#007BFF]" />
      </div>
    );
  }

  const phase = PHASES.find(p => p.id === phaseId);
  if (!phase) {
    router.push('/dashboard');
    return null;
  }

  const isUnlocked = phaseId <= userProgress.currentPhase;
  if (!isUnlocked) {
    return (
      <div className="min-h-screen bg-[#E3F2FD] p-4">
        <div className="max-w-4xl mx-auto pt-6">
          <Button
            onClick={() => router.push('/dashboard')}
            variant="ghost"
            className="mb-6 text-[#007BFF] hover:text-[#0056B3]"
          >
            <ArrowLeft className="mr-2 w-5 h-5" />
            Voltar
          </Button>

          <Card className="p-8 text-center bg-white rounded-2xl shadow-lg">
            <Lock className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-[#333333] mb-2">Fase Bloqueada</h2>
            <p className="text-[#333333]/70">
              Complete a fase anterior para desbloquear esta fase
            </p>
          </Card>
        </div>
      </div>
    );
  }

  // Calcular dias da fase
  const startDay = PHASES.slice(0, phaseId - 1).reduce((sum, p) => sum + p.duration, 0) + 1;
  const phaseDays = EXERCISES.filter(ex => ex.phaseId === phaseId);
  const completedDaysInPhase = phaseDays.filter(day => 
    userProgress.completedDays.includes(day.id)
  ).length;
  const progressPercent = (completedDaysInPhase / phase.duration) * 100;

  const handleNavigateToDay = (dayId: string) => {
    router.push(`/day/${dayId}`);
  };

  const handleNavigateToNextPhase = () => {
    router.push(`/phases/${phaseId + 1}`);
  };

  return (
    <div className="min-h-screen bg-[#E3F2FD] pb-8">
      <div className="max-w-4xl mx-auto p-4 pt-6">
        {/* Header */}
        <Button
          onClick={() => router.push('/dashboard')}
          variant="ghost"
          className="mb-6 text-[#007BFF] hover:text-[#0056B3]"
        >
          <ArrowLeft className="mr-2 w-5 h-5" />
          Voltar ao Dashboard
        </Button>

        {/* Informações da fase */}
        <div className="bg-gradient-to-br from-[#007BFF] to-[#0056B3] rounded-3xl p-6 text-white shadow-xl mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold mb-2">Fase {phase.id}: {phase.name}</h1>
              <p className="text-white/80">{phase.description}</p>
            </div>
            <Trophy className="w-12 h-12 text-yellow-300" />
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Progresso da Fase</span>
              <span className="font-bold">{completedDaysInPhase}/{phase.duration} dias</span>
            </div>
            <Progress value={progressPercent} className="h-3 bg-white/20" />
          </div>
        </div>

        {/* Lista de dias */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[#333333] px-2">Dias de Treinamento</h2>
          
          {phaseDays.map((day, index) => {
            const isCompleted = userProgress.completedDays.includes(day.id);
            const isCurrent = day.dayNumber === userProgress.currentDay;
            const dayProgress = userProgress.dayProgress[day.id];

            return (
              <Card
                key={day.id}
                className={`p-6 rounded-2xl shadow-lg cursor-pointer transition-all duration-300 hover:shadow-xl hover:scale-105 ${
                  isCurrent ? 'border-2 border-[#007BFF]' : ''
                } ${isCompleted ? 'bg-green-50' : 'bg-white'}`}
                onClick={() => handleNavigateToDay(day.id)}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`rounded-full p-3 flex-shrink-0 ${
                      isCompleted
                        ? 'bg-green-500'
                        : isCurrent
                        ? 'bg-[#007BFF]'
                        : 'bg-gray-300'
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle2 className="w-6 h-6 text-white" />
                    ) : (
                      <Circle className="w-6 h-6 text-white" />
                    )}
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-xl font-bold text-[#333333]">
                        Dia {day.dayNumber}
                      </h3>
                      {isCurrent && (
                        <span className="text-xs font-semibold text-white bg-[#007BFF] px-3 py-1 rounded-full">
                          Atual
                        </span>
                      )}
                      {isCompleted && (
                        <span className="text-xs font-semibold text-white bg-green-500 px-3 py-1 rounded-full">
                          Completo
                        </span>
                      )}
                    </div>
                    
                    <p className="text-lg font-semibold text-[#007BFF] mb-2">{day.title}</p>
                    
                    <div className="space-y-1 text-sm text-[#333333]/70">
                      <p>• Exercícios de Kegel</p>
                      <p>• Técnicas de Respiração</p>
                      <p>• Mindfulness</p>
                    </div>
                    
                    {isCompleted && dayProgress && (
                      <div className="mt-3 pt-3 border-t border-gray-200">
                        <p className="text-sm text-green-600 font-semibold">
                          Nota: {dayProgress.rating}/10
                        </p>
                      </div>
                    )}
                  </div>
                  
                  <div className="text-sm text-[#333333]/60 flex-shrink-0">
                    {Math.floor(day.timerDuration / 60)} min
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Mensagem de conclusão da fase */}
        {completedDaysInPhase === phase.duration && (
          <Card className="p-6 bg-gradient-to-br from-green-500 to-green-600 text-white rounded-2xl shadow-xl mt-6">
            <div className="text-center">
              <Trophy className="w-16 h-16 mx-auto mb-4 animate-bounce" />
              <h3 className="text-2xl font-bold mb-2">Fase Completa! 🎉</h3>
              <p className="mb-4">
                Parabéns! Você completou a Fase {phase.id}. Continue para a próxima fase!
              </p>
              {phaseId < 3 && (
                <Button
                  onClick={handleNavigateToNextPhase}
                  className="bg-white text-green-600 hover:bg-gray-100 rounded-xl"
                >
                  Ir para Fase {phaseId + 1}
                </Button>
              )}
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
