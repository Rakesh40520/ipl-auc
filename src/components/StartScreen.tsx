import React from 'react';
import { Sparkles, Music, Volume2, Crown } from 'lucide-react';
import confetti from 'canvas-confetti';

interface StartScreenProps {
  onStart: () => void;
  title: string;
}

export const StartScreen: React.FC<StartScreenProps> = ({ onStart, title }) => {
  const handleEnter = () => {
    confetti({
      particleCount: 120,
      spread: 90,
      origin: { y: 0.5 },
      colors: ['#f59e0b', '#ec4899', '#6366f1', '#10b981']
    });
    onStart();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-3xl">
      
      {/* Background glow orb */}
      <div className="absolute w-[500px] h-[500px] bg-gradient-to-tr from-amber-500/25 to-pink-500/25 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative z-10 max-w-md w-full text-center space-y-6 p-8 rounded-3xl party-glass border-2 border-amber-400/50 shadow-[0_0_80px_rgba(245,158,11,0.3)]">
        
        {/* Crown & Stars */}
        <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-tr from-amber-400 to-amber-600 flex items-center justify-center text-slate-950 shadow-2xl shadow-amber-500/50 animate-bounce">
          <Crown className="w-10 h-10 fill-slate-950" />
        </div>

        <div className="space-y-2">
          <span className="text-xs uppercase font-extrabold tracking-widest text-amber-400 flex items-center justify-center gap-1.5">
            <Sparkles className="w-4 h-4 text-amber-300" />
            Celebration Experience
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-white font-display tracking-tight">
            {title}
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            Real-time bass screen shaking, celebration music, and live video spotlight.
          </p>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-[11px] font-bold">
            <Music className="w-3.5 h-3.5" />
            <span>Default Music: MONTAGEM ALQUIMIA (SLOWED)</span>
          </div>
        </div>

        {/* Big Start Button */}
        <button
          onClick={handleEnter}
          className="w-full py-5 rounded-2xl bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-500 text-slate-950 font-black text-base sm:text-lg shadow-[0_0_35px_rgba(245,158,11,0.6)] hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3 cursor-pointer"
        >
          <Volume2 className="w-6 h-6 fill-slate-950" />
          <span>START CELEBRATION! 💥</span>
        </button>

        <p className="text-[11px] text-slate-400">
          Tip: You can press <span className="text-amber-300 font-mono font-bold">Ctrl + V</span> anywhere on the screen to paste or upload media!
        </p>

      </div>
    </div>
  );
};
