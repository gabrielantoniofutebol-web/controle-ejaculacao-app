'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { ArrowLeft, Play, Pause, CheckCircle2, Volume2, Image as ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { EXERCISES, INITIAL_BADGES } from '@/lib/constants';
import type { UserProgress, DayProgress } from '@/lib/types';

export default function DayPage() {
  const router = useRouter();
  const params = useParams();
  const dayId = params.id as string;
  
  const [userProgress, setUserProgress] = useState<UserProgress | null>(null);
  const [mounted, setMounted] = useState(false);
  const [timerActive, setTimerActive] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [rating, setRating] = useState(5);
  const [isCompleted, setIsCompleted] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const exercise = EXERCISES.find(ex => ex.id === dayId);

  useEffect(() => {
    setMounted(true);
    const progressData = localStorage.getItem('userProgress');
    if (progressData) {
      const progress = JSON.parse(progressData);
      setUserProgress(progress);
      
      const dayProgress = progress.dayProgress[dayId];
      if (dayProgress) {
        setIsCompleted(dayProgress.completed);
        setRating(dayProgress.rating || 5);
      }
    }
    
    if (exercise) {
      setTimeRemaining(exercise.timerDuration);
    }
  }, [dayId, exercise]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (timerActive && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            setTimerActive(false);
            // Vibração ao completar
            if (navigator.vibrate) {
              navigator.vibrate([200, 100, 200]);
            }
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    
    return () => clearInterval(interval);
  }, [timerActive, timeRemaining]);

  if (!mounted || !userProgress || !exercise) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-[#E3F2FD]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#007BFF]" />
      </div>
    );
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleToggleTimer = () => {
    setTimerActive(!timerActive);
  };

  const handleResetTimer = () => {
    setTimerActive(false);
    setTimeRemaining(exercise.timerDuration);
  };

  const handleCompleteDay = () => {
    if (!userProgress) return;

    const dayProgress: DayProgress = {
      dayId,
      completed: true,
      rating,
      completedAt: new Date(),
    };

    const updatedProgress: UserProgress = {
      ...userProgress,
      completedDays: [...new Set([...userProgress.completedDays, dayId])],
      dayProgress: {
        ...userProgress.dayProgress,
        [dayId]: dayProgress,
      },
      overallProgress: ((userProgress.completedDays.length + 1) / 35) * 100,
    };

    // Atualizar badges
    const badges = [...userProgress.badges];
    const completedCount = updatedProgress.completedDays.length;
    
    if (completedCount === 1) {
      const badge = badges.find(b => b.id === 'day-1');
      if (badge) badge.unlocked = true;
    }
    if (completedCount === 7) {
      const badge = badges.find(b => b.id === 'week-1');
      if (badge) badge.unlocked = true;
    }
    if (completedCount === 14) {
      const badge = badges.find(b => b.id === 'day-14');
      if (badge) badge.unlocked = true;
    }
    if (completedCount === 21) {
      const badge = badges.find(b => b.id === 'phase-2');
      if (badge) badge.unlocked = true;
    }
    if (completedCount === 30) {
      const badge = badges.find(b => b.id === 'day-30');
      if (badge) badge.unlocked = true;
    }
    if (completedCount === 35) {
      const badge = badges.find(b => b.id === 'complete');
      if (badge) badge.unlocked = true;
    }

    updatedProgress.badges = badges;

    // Avançar para próximo dia
    if (exercise.dayNumber === userProgress.currentDay) {
      updatedProgress.currentDay = exercise.dayNumber + 1;
      
      // Avançar fase se necessário
      if (exercise.dayNumber === 7) {
        updatedProgress.currentPhase = 2;
      } else if (exercise.dayNumber === 21) {
        updatedProgress.currentPhase = 3;
      }
    }

    localStorage.setItem('userProgress', JSON.stringify(updatedProgress));
    setUserProgress(updatedProgress);
    setIsCompleted(true);
    setShowSuccess(true);

    // Vibração de sucesso
    if (navigator.vibrate) {
      navigator.vibrate([100, 50, 100, 50, 200]);
    }

    setTimeout(() => {
      setShowSuccess(false);
    }, 3000);
  };

  const progressPercent = ((exercise.timerDuration - timeRemaining) / exercise.timerDuration) * 100;

  return (
    <div className="min-h-screen bg-[#E3F2FD] pb-8">
      <div className="max-w-4xl mx-auto p-4 pt-6">
        {/* Header */}
        <Button
          onClick={() => router.push(`/phases/${exercise.phaseId}`)}
          variant="ghost"
          className="mb-6 text-[#007BFF] hover:text-[#0056B3]"
        >
          <ArrowLeft className="mr-2 w-5 h-5" />
          Voltar à Fase
        </Button>

        {/* Success Message */}
        {showSuccess && (
          <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 animate-in slide-in-from-top duration-500">
            <Card className="p-4 bg-green-500 text-white shadow-2xl rounded-2xl flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6" />
              <span className="font-bold">Dia completado com sucesso! 🎉</span>
            </Card>
          </div>
        )}

        {/* Título do dia */}
        <div className="bg-gradient-to-br from-[#007BFF] to-[#0056B3] rounded-3xl p-6 text-white shadow-xl mb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2">Dia {exercise.dayNumber}</h1>
              <p className="text-xl text-white/90">{exercise.title}</p>
            </div>
            {isCompleted && (
              <CheckCircle2 className="w-12 h-12 text-green-300" />
            )}
          </div>
        </div>

        {/* Timer */}
        <Card className="p-6 bg-white rounded-2xl shadow-lg mb-6">
          <h3 className="text-lg font-bold text-[#333333] mb-4">Timer de Exercício</h3>
          
          <div className="text-center mb-6">
            <div className="text-6xl font-bold text-[#007BFF] mb-2">
              {formatTime(timeRemaining)}
            </div>
            <div className="w-full h-2 bg-[#E3F2FD] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#007BFF] transition-all duration-1000"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <div className="flex gap-3">
            <Button
              onClick={handleToggleTimer}
              className="flex-1 bg-[#007BFF] hover:bg-[#0056B3] text-white py-6 text-lg rounded-xl shadow-lg"
            >
              {timerActive ? (
                <>
                  <Pause className="mr-2 w-5 h-5" />
                  Pausar
                </>
              ) : (
                <>
                  <Play className="mr-2 w-5 h-5" />
                  {timeRemaining === exercise.timerDuration ? 'Iniciar' : 'Continuar'}
                </>
              )}
            </Button>
            <Button
              onClick={handleResetTimer}
              variant="outline"
              className="px-6 py-6 border-2 border-[#007BFF] text-[#007BFF] hover:bg-[#E3F2FD] rounded-xl"
            >
              Reiniciar
            </Button>
          </div>
        </Card>

        {/* Imagem/GIF ilustrativo */}
        {exercise.imageUrl && (
          <Card className="p-6 bg-white rounded-2xl shadow-lg mb-6">
            <h3 className="text-lg font-bold text-[#333333] mb-4 flex items-center gap-2">
              <ImageIcon className="w-5 h-5 text-[#007BFF]" />
              Guia Visual
            </h3>
            <div className="relative w-full aspect-video bg-[#E3F2FD] rounded-xl overflow-hidden">
              <img
                src={exercise.imageUrl}
                alt={exercise.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300"%3E%3Crect fill="%23E3F2FD" width="400" height="300"/%3E%3Ctext fill="%23007BFF" font-family="Arial" font-size="20" x="50%25" y="50%25" text-anchor="middle" dominant-baseline="middle"%3EImagem Ilustrativa%3C/text%3E%3C/svg%3E';
                }}
              />
            </div>
          </Card>
        )}

        {/* Exercícios de Kegel */}
        <Card className="p-6 bg-white rounded-2xl shadow-lg mb-6">
          <h3 className="text-lg font-bold text-[#333333] mb-4">💪 Exercícios de Kegel</h3>
          <p className="text-[#333333]/80 leading-relaxed whitespace-pre-line">
            {exercise.kegels}
          </p>
        </Card>

        {/* Respiração */}
        <Card className="p-6 bg-white rounded-2xl shadow-lg mb-6">
          <h3 className="text-lg font-bold text-[#333333] mb-4">🌬️ Técnicas de Respiração</h3>
          <p className="text-[#333333]/80 leading-relaxed whitespace-pre-line">
            {exercise.breathing}
          </p>
        </Card>

        {/* Mindfulness */}
        <Card className="p-6 bg-white rounded-2xl shadow-lg mb-6">
          <h3 className="text-lg font-bold text-[#333333] mb-4">🧘 Mindfulness</h3>
          <p className="text-[#333333]/80 leading-relaxed whitespace-pre-line">
            {exercise.mindfulness}
          </p>
        </Card>

        {/* Prática Opcional */}
        {exercise.optional && (
          <Card className="p-6 bg-[#E3F2FD] rounded-2xl shadow-lg mb-6">
            <h3 className="text-lg font-bold text-[#333333] mb-4">✨ Prática Opcional</h3>
            <p className="text-[#333333]/80 leading-relaxed whitespace-pre-line">
              {exercise.optional}
            </p>
          </Card>
        )}

        {/* Áudio Guiado */}
        <Card className="p-6 bg-white rounded-2xl shadow-lg mb-6">
          <h3 className="text-lg font-bold text-[#333333] mb-4 flex items-center gap-2">
            <Volume2 className="w-5 h-5 text-[#007BFF]" />
            Áudio Guiado
          </h3>
          <p className="text-sm text-[#333333]/70 mb-4">
            Ouça o guia de {Math.floor(exercise.timerDuration / 60)} minutos para este exercício
          </p>
          <Button className="w-full bg-[#007BFF] hover:bg-[#0056B3] text-white rounded-xl">
            <Volume2 className="mr-2 w-5 h-5" />
            Ouvir Guia
          </Button>
        </Card>

        {/* Registro e Conclusão */}
        <Card className="p-6 bg-white rounded-2xl shadow-lg">
          <h3 className="text-lg font-bold text-[#333333] mb-4">📝 Registro do Dia</h3>
          
          <div className="space-y-6">
            <div>
              <Label className="text-[#333333] font-semibold mb-3 block">
                Como você avalia seu desempenho hoje? (1-10)
              </Label>
              <div className="flex items-center gap-4">
                <Slider
                  value={[rating]}
                  onValueChange={(value) => setRating(value[0])}
                  min={1}
                  max={10}
                  step={1}
                  className="flex-1"
                />
                <span className="text-2xl font-bold text-[#007BFF] w-12 text-center">
                  {rating}
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-3 p-4 bg-[#E3F2FD] rounded-xl">
              <Checkbox
                id="completed"
                checked={isCompleted}
                onCheckedChange={(checked) => {
                  if (checked && !isCompleted) {
                    handleCompleteDay();
                  }
                }}
              />
              <Label
                htmlFor="completed"
                className="text-[#333333] font-semibold cursor-pointer flex-1"
              >
                Marcar dia como completo
              </Label>
            </div>

            {!isCompleted && (
              <Button
                onClick={handleCompleteDay}
                className="w-full bg-gradient-to-r from-[#007BFF] to-[#0056B3] hover:from-[#0056B3] hover:to-[#004494] text-white py-6 text-lg rounded-xl shadow-lg transition-all duration-300 hover:scale-105"
              >
                <CheckCircle2 className="mr-2 w-5 h-5" />
                Completar Dia {exercise.dayNumber}
              </Button>
            )}

            {isCompleted && (
              <div className="text-center p-4 bg-green-50 rounded-xl border-2 border-green-200">
                <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto mb-2" />
                <p className="text-green-600 font-bold">Dia completado com sucesso!</p>
                <p className="text-sm text-green-600/70 mt-1">
                  Nota registrada: {rating}/10
                </p>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
