// Utility functions para o app Controle Absoluto

import type { UserProgress, Badge } from './types';

/**
 * Calcula o progresso geral do usuário
 */
export function calculateOverallProgress(completedDays: string[]): number {
  return (completedDays.length / 35) * 100;
}

/**
 * Verifica se uma badge deve ser desbloqueada
 */
export function checkBadgeUnlock(
  badgeId: string,
  completedDays: string[],
  dayProgress: Record<string, any>
): boolean {
  const completedCount = completedDays.length;

  switch (badgeId) {
    case 'day-1':
      return completedCount >= 1;
    case 'week-1':
      return completedCount >= 7;
    case 'day-14':
      return completedCount >= 14;
    case 'phase-2':
      return completedCount >= 21;
    case 'day-30':
      return completedCount >= 30;
    case 'complete':
      return completedCount >= 35;
    case 'streak-7':
      return checkStreak(completedDays, 7);
    case 'perfect-week':
      return checkPerfectWeek(dayProgress);
    default:
      return false;
  }
}

/**
 * Verifica se há uma sequência de dias consecutivos
 */
function checkStreak(completedDays: string[], streakLength: number): boolean {
  if (completedDays.length < streakLength) return false;

  const sortedDays = completedDays
    .map(id => parseInt(id.split('-')[1]))
    .sort((a, b) => a - b);

  let currentStreak = 1;
  for (let i = 1; i < sortedDays.length; i++) {
    if (sortedDays[i] === sortedDays[i - 1] + 1) {
      currentStreak++;
      if (currentStreak >= streakLength) return true;
    } else {
      currentStreak = 1;
    }
  }

  return false;
}

/**
 * Verifica se teve uma semana perfeita (7 dias com nota 8+)
 */
function checkPerfectWeek(dayProgress: Record<string, any>): boolean {
  const ratings = Object.values(dayProgress)
    .filter((day: any) => day.completed)
    .map((day: any) => day.rating);

  if (ratings.length < 7) return false;

  // Verifica últimos 7 dias
  const last7 = ratings.slice(-7);
  return last7.every(rating => rating >= 8);
}

/**
 * Formata tempo em segundos para MM:SS
 */
export function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

/**
 * Calcula a fase atual baseada no dia
 */
export function calculateCurrentPhase(currentDay: number): number {
  if (currentDay <= 7) return 1;
  if (currentDay <= 21) return 2;
  return 3;
}

/**
 * Verifica se o usuário completou o programa
 */
export function isProgramComplete(completedDays: string[]): boolean {
  return completedDays.length >= 35;
}

/**
 * Calcula a média de notas
 */
export function calculateAverageRating(dayProgress: Record<string, any>): number {
  const ratings = Object.values(dayProgress)
    .filter((day: any) => day.completed && day.rating)
    .map((day: any) => day.rating);

  if (ratings.length === 0) return 0;

  const sum = ratings.reduce((acc, rating) => acc + rating, 0);
  return sum / ratings.length;
}

/**
 * Gera mensagem motivacional baseada no progresso
 */
export function getMotivationalMessage(completedDays: number): string {
  if (completedDays === 0) {
    return 'Comece sua jornada hoje! O primeiro passo é o mais importante.';
  } else if (completedDays < 7) {
    return `Ótimo começo! Continue assim e você completará a primeira fase em breve.`;
  } else if (completedDays === 7) {
    return '🎉 Primeira fase completa! Você está no caminho certo.';
  } else if (completedDays < 14) {
    return 'Você está progredindo muito bem! Continue focado.';
  } else if (completedDays === 14) {
    return '💪 Duas semanas! Você já deve estar sentindo diferença.';
  } else if (completedDays < 21) {
    return 'Mais da metade da Fase 2! Você está dominando as técnicas.';
  } else if (completedDays === 21) {
    return '⚡ Fase 2 completa! Você está no nível avançado agora.';
  } else if (completedDays < 30) {
    return 'Fase final! Você está quase alcançando o domínio total.';
  } else if (completedDays === 30) {
    return '🔥 30 dias! Você está a poucos passos do 1%.';
  } else if (completedDays < 35) {
    return 'Reta final! Mantenha o foco até o fim.';
  } else {
    return '👑 Parabéns! Você alcançou o domínio total. Bem-vindo ao 1%!';
  }
}

/**
 * Salva progresso no localStorage
 */
export function saveProgress(progress: UserProgress): void {
  localStorage.setItem('userProgress', JSON.stringify(progress));
}

/**
 * Carrega progresso do localStorage
 */
export function loadProgress(): UserProgress | null {
  const data = localStorage.getItem('userProgress');
  return data ? JSON.parse(data) : null;
}

/**
 * Reseta o progresso (útil para testes)
 */
export function resetProgress(): void {
  localStorage.removeItem('userProgress');
  localStorage.removeItem('userPlan');
}
