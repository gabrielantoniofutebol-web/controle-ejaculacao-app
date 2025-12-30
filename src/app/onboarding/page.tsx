'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronRight, ChevronLeft, Trophy, Target, Brain, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { QUIZ_QUESTIONS } from '@/lib/constants';
import type { QuizAnswers, UserPlan } from '@/lib/types';

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [quizAnswers, setQuizAnswers] = useState<Partial<QuizAnswers>>({});
  const [currentQuestion, setCurrentQuestion] = useState(0);

  const handleWelcomeNext = () => {
    setStep(2);
  };

  const handleQuizAnswer = (questionId: number, value: any) => {
    const question = QUIZ_QUESTIONS[currentQuestion];
    const key = ['frequency', 'anxiety', 'triedBefore', 'focus', 'inRelationship', 'timeExpectation'][questionId - 1];
    setQuizAnswers(prev => ({ ...prev, [key]: value }));
  };

  const handleQuizNext = () => {
    if (currentQuestion < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      setStep(3);
    }
  };

  const handleQuizBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    } else {
      setStep(1);
    }
  };

  const calculatePlan = (): UserPlan => {
    const { frequency, anxiety, triedBefore, focus, timeExpectation } = quizAnswers;
    
    // Lógica de personalização
    const highPain = frequency === 'always' || anxiety === 'high';
    const needsIntensive = highPain || timeExpectation === 'days';
    
    if (needsIntensive) {
      return {
        type: 'intensive',
        focus: focus === 'mental' ? 'respiração e mindfulness' : 'exercícios de Kegel',
        description: 'Plano Intensivo: Foco em resultados rápidos com treino diário dedicado',
      };
    }
    
    return {
      type: 'standard',
      focus: focus === 'mental' ? 'equilíbrio entre técnicas mentais e físicas' : 'fortalecimento progressivo',
      description: 'Plano Padrão: Desenvolvimento gradual e sustentável em 35 dias',
    };
  };

  const handleStartProgram = () => {
    const plan = calculatePlan();
    // Salvar no localStorage
    localStorage.setItem('userPlan', JSON.stringify(plan));
    localStorage.setItem('userProgress', JSON.stringify({
      currentPhase: 1,
      currentDay: 1,
      completedDays: [],
      dayProgress: {},
      badges: [],
      overallProgress: 0,
    }));
    router.push('/dashboard');
  };

  const currentQuestionData = QUIZ_QUESTIONS[currentQuestion];
  const currentAnswerKey = ['frequency', 'anxiety', 'triedBefore', 'focus', 'inRelationship', 'timeExpectation'][currentQuestion] as keyof QuizAnswers;
  const isQuestionAnswered = quizAnswers[currentAnswerKey] !== undefined;

  return (
    <div className="min-h-screen bg-[#E3F2FD] flex flex-col">
      {/* Progress bar */}
      <div className="w-full h-2 bg-white/50">
        <div
          className="h-full bg-[#007BFF] transition-all duration-300"
          style={{ width: `${(step / 3) * 100}%` }}
        />
      </div>

      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-2xl">
          {/* Step 1: Welcome */}
          {step === 1 && (
            <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 space-y-8 animate-in fade-in duration-500">
              <div className="flex justify-center">
                <div className="bg-[#007BFF] rounded-full p-6">
                  <Trophy className="w-16 h-16 text-white" />
                </div>
              </div>

              <div className="text-center space-y-4">
                <h1 className="text-3xl md:text-4xl font-bold text-[#333333]">
                  Bem-vindo ao Controle Absoluto
                </h1>
                <p className="text-xl text-[#333333]/80 leading-relaxed">
                  Recupere seu controle em <span className="font-bold text-[#007BFF]">35 dias</span>.
                </p>
                <p className="text-lg text-[#333333]/70">
                  Comece com um quiz rápido para personalizar seu plano de treinamento.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
                <div className="flex flex-col items-center text-center p-4 bg-[#E3F2FD] rounded-xl">
                  <Target className="w-10 h-10 text-[#007BFF] mb-2" />
                  <p className="text-sm font-semibold text-[#333333]">Exercícios de Kegel</p>
                </div>
                <div className="flex flex-col items-center text-center p-4 bg-[#E3F2FD] rounded-xl">
                  <Brain className="w-10 h-10 text-[#007BFF] mb-2" />
                  <p className="text-sm font-semibold text-[#333333]">Técnicas de Respiração</p>
                </div>
                <div className="flex flex-col items-center text-center p-4 bg-[#E3F2FD] rounded-xl">
                  <Heart className="w-10 h-10 text-[#007BFF] mb-2" />
                  <p className="text-sm font-semibold text-[#333333]">Mindfulness</p>
                </div>
              </div>

              <Button
                onClick={handleWelcomeNext}
                className="w-full bg-[#0056B3] hover:bg-[#004494] text-white py-6 text-lg rounded-xl shadow-lg transition-all duration-300 hover:scale-105"
              >
                Começar Quiz
                <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          )}

          {/* Step 2: Quiz */}
          {step === 2 && (
            <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 space-y-8 animate-in fade-in duration-500">
              <div className="space-y-2">
                <div className="flex justify-between items-center text-sm text-[#333333]/60">
                  <span>Pergunta {currentQuestion + 1} de {QUIZ_QUESTIONS.length}</span>
                  <span>{Math.round(((currentQuestion + 1) / QUIZ_QUESTIONS.length) * 100)}%</span>
                </div>
                <div className="w-full h-2 bg-[#E3F2FD] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#007BFF] transition-all duration-300"
                    style={{ width: `${((currentQuestion + 1) / QUIZ_QUESTIONS.length) * 100}%` }}
                  />
                </div>
              </div>

              <div className="space-y-6">
                <h2 className="text-2xl md:text-3xl font-bold text-[#333333]">
                  {currentQuestionData.question}
                </h2>

                <RadioGroup
                  value={String(quizAnswers[currentAnswerKey] ?? '')}
                  onValueChange={(value) => {
                    const parsedValue = value === 'true' ? true : value === 'false' ? false : value;
                    handleQuizAnswer(currentQuestionData.id, parsedValue);
                  }}
                  className="space-y-3"
                >
                  {currentQuestionData.options.map((option, index) => (
                    <div
                      key={index}
                      className={`flex items-center space-x-3 p-4 rounded-xl border-2 transition-all duration-200 cursor-pointer hover:border-[#007BFF] hover:bg-[#E3F2FD]/50 ${
                        String(quizAnswers[currentAnswerKey]) === String(option.value)
                          ? 'border-[#007BFF] bg-[#E3F2FD]'
                          : 'border-gray-200'
                      }`}
                      onClick={() => {
                        const parsedValue = option.value === 'true' ? true : option.value === 'false' ? false : option.value;
                        handleQuizAnswer(currentQuestionData.id, parsedValue);
                      }}
                    >
                      <RadioGroupItem value={String(option.value)} id={`option-${index}`} />
                      <Label
                        htmlFor={`option-${index}`}
                        className="flex-1 cursor-pointer text-[#333333] font-medium"
                      >
                        {option.label}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>

              <div className="flex gap-4">
                <Button
                  onClick={handleQuizBack}
                  variant="outline"
                  className="flex-1 py-6 text-lg rounded-xl border-2 border-[#007BFF] text-[#007BFF] hover:bg-[#E3F2FD]"
                >
                  <ChevronLeft className="mr-2 w-5 h-5" />
                  Voltar
                </Button>
                <Button
                  onClick={handleQuizNext}
                  disabled={!isQuestionAnswered}
                  className="flex-1 bg-[#0056B3] hover:bg-[#004494] text-white py-6 text-lg rounded-xl shadow-lg transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                >
                  {currentQuestion < QUIZ_QUESTIONS.length - 1 ? 'Próxima' : 'Ver Resultado'}
                  <ChevronRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Result */}
          {step === 3 && (
            <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 space-y-8 animate-in fade-in duration-500">
              <div className="flex justify-center">
                <div className="bg-gradient-to-br from-[#007BFF] to-[#0056B3] rounded-full p-6 animate-pulse">
                  <Trophy className="w-16 h-16 text-white" />
                </div>
              </div>

              <div className="text-center space-y-4">
                <h1 className="text-3xl md:text-4xl font-bold text-[#333333]">
                  Seu Plano Personalizado
                </h1>
                <div className="bg-[#E3F2FD] rounded-2xl p-6 space-y-3">
                  <p className="text-2xl font-bold text-[#007BFF]">
                    {calculatePlan().description}
                  </p>
                  <p className="text-lg text-[#333333]/80">
                    Foco principal: <span className="font-semibold">{calculatePlan().focus}</span>
                  </p>
                </div>
              </div>

              <div className="space-y-4 pt-4">
                <div className="flex items-start gap-3 p-4 bg-[#E3F2FD]/50 rounded-xl">
                  <div className="w-8 h-8 rounded-full bg-[#007BFF] flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white font-bold">1</span>
                  </div>
                  <div>
                    <p className="font-semibold text-[#333333]">Fase 1: Fundamentos (7 dias)</p>
                    <p className="text-sm text-[#333333]/70">Aprenda os exercícios básicos</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-[#E3F2FD]/50 rounded-xl">
                  <div className="w-8 h-8 rounded-full bg-[#007BFF] flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white font-bold">2</span>
                  </div>
                  <div>
                    <p className="font-semibold text-[#333333]">Fase 2: Controle Ativo (14 dias)</p>
                    <p className="text-sm text-[#333333]/70">Desenvolva controle consciente</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-[#E3F2FD]/50 rounded-xl">
                  <div className="w-8 h-8 rounded-full bg-[#007BFF] flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white font-bold">3</span>
                  </div>
                  <div>
                    <p className="font-semibold text-[#333333]">Fase 3: Domínio Total (14 dias)</p>
                    <p className="text-sm text-[#333333]/70">Alcance o controle absoluto</p>
                  </div>
                </div>
              </div>

              <Button
                onClick={handleStartProgram}
                className="w-full bg-gradient-to-r from-[#007BFF] to-[#0056B3] hover:from-[#0056B3] hover:to-[#004494] text-white py-6 text-lg rounded-xl shadow-lg transition-all duration-300 hover:scale-105"
              >
                Iniciar Programa
                <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
