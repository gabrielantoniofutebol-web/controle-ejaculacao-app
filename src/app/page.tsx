'use client';

import { useEffect, useState } from 'react';
import { Trophy } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function SplashScreen() {
  const [fadeIn, setFadeIn] = useState(false);
  const [blink, setBlink] = useState(true);
  const router = useRouter();

  useEffect(() => {
    setFadeIn(true);
    
    // Animação de piscar
    const blinkInterval = setInterval(() => {
      setBlink(prev => !prev);
    }, 1000);

    // Redirecionar para onboarding após 3 segundos
    const timer = setTimeout(() => {
      router.push('/onboarding');
    }, 3000);

    return () => {
      clearInterval(blinkInterval);
      clearTimeout(timer);
    };
  }, [router]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-[#007BFF] to-[#0056B3] p-4">
      <div
        className={`flex flex-col items-center gap-8 transition-all duration-1000 ${
          fadeIn ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}
      >
        {/* Logo com ícone 1% */}
        <div className="relative">
          <div className="absolute inset-0 bg-white/20 rounded-full blur-3xl animate-pulse" />
          <div className="relative bg-white rounded-full p-8 shadow-2xl">
            <div className="flex items-center justify-center w-32 h-32">
              <span className="text-6xl font-bold text-[#007BFF]">1%</span>
            </div>
          </div>
        </div>

        {/* Troféu */}
        <Trophy className="w-16 h-16 text-yellow-300 animate-bounce" />

        {/* Texto principal com efeito de piscar */}
        <h1
          className={`text-4xl md:text-5xl font-bold text-white text-center transition-opacity duration-500 ${
            blink ? 'opacity-100' : 'opacity-40'
          }`}
        >
          Bem-vindo ao 1%
        </h1>

        {/* Subtítulo */}
        <p className="text-xl text-white/90 text-center max-w-md">
          Controle Absoluto: Domine Sua Ejaculação
        </p>

        {/* Loading indicator */}
        <div className="flex gap-2 mt-8">
          <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
          <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
          <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
        </div>
      </div>
    </div>
  );
}
