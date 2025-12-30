// Types para o app Controle Absoluto

export interface QuizAnswers {
  frequency: 'always' | 'sometimes' | 'rarely';
  anxiety: 'high' | 'medium' | 'low';
  triedBefore: boolean;
  focus: 'technical' | 'mental';
  inRelationship: boolean;
  timeExpectation: 'days' | 'weeks' | 'months';
}

export interface UserPlan {
  type: 'intensive' | 'standard';
  focus: string;
  description: string;
}

export interface DayProgress {
  dayId: string;
  completed: boolean;
  rating: number;
  notes?: string;
  completedAt?: Date;
}

export interface PhaseData {
  id: number;
  name: string;
  duration: number;
  description: string;
  locked: boolean;
}

export interface DayExercise {
  id: string;
  phaseId: number;
  dayNumber: number;
  title: string;
  kegels: string;
  breathing: string;
  mindfulness: string;
  optional?: string;
  imageUrl?: string;
  timerDuration: number; // em segundos
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  unlocked: boolean;
  icon: string;
}

export interface UserProgress {
  currentPhase: number;
  currentDay: number;
  completedDays: string[];
  dayProgress: Record<string, DayProgress>;
  badges: Badge[];
  overallProgress: number;
}
