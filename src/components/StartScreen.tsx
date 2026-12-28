import React from 'react';
import { Sparkles, Music, Volume2, Frame } from 'lucide-react';
import { SREEKER_EXHIBITS } from '../data/galleryItems';

interface StartScreenProps {
  onStart: () => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050507]/95 backdrop-blur-3xl">
      {/* Subtle warm museum spotlight glow */}
      <div
        className="absolute w-[540px] h-[540px] rounded-full blur-[150px] pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.2) 0%, rgba(120,53,15,0.08) 60%, transparent 100%)' }}
      />

      <div className="relative z-10 max-w-lg w-full text-center space-y-6 p-8 sm:p-10 rounded-3xl gallery-glass border border-amber-400/30 shadow-[0_30px_90px_rgba(0,0,0,0.85)]">
        {/* Museum Crest */}
        <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-amber-300 via-amber-500 to-amber-700 flex items-center justify-center text-stone-950 shadow-xl shadow-amber-500/25">
          <Frame className="w-8 h-8 stroke-[2.2]" />
        </div>

        <div className="space-y-3">
          <span className="font-mono-catalog text-[11px] uppercase tracking-[0.28em] text-amber-400/90 flex items-center justify-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            Private Exhibition • 2026
          </span>

          <h1 className="text-4xl sm:text-5xl font-serif-gallery font-semibold text-stone-50 tracking-tight leading-[1.08]">
            Art Gallery of <span className="italic text-amber-300">Sreeker</span>
          </h1>

          <p className="text-xs sm:text-sm text-stone-300/90 max-w-sm mx-auto leading-relaxed">
            A curated collection of 60 FPS motion films and candid portraits, scored by the main highlight drop.
          </p>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-400/25 text-amber-200 text-[11px] font-medium">
            <Music className="w-3.5 h-3.5 text-amber-400" />
            <span>Highlight Score: All Hail The Tiger (Drop Cut)</span>
          </div>
        </div>

        {/* Enter Gallery CTA */}
        <button
          onClick={onStart}
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-stone-950 font-extrabold text-sm sm:text-base tracking-wide shadow-[0_12px_35px_rgba(245,158,11,0.35)] hover:brightness-105 active:scale-[0.98] transition-all flex items-center justify-center gap-2.5 cursor-pointer"
        >
          <Volume2 className="w-5 h-5 fill-stone-950" />
          <span>ENTER EXHIBITION</span>
        </button>

        <p className="font-mono-catalog text-[10px] text-stone-500 uppercase tracking-widest">
          {SREEKER_EXHIBITS.length} Curated Works • Audio-Reactive Lighting
        </p>
      </div>
    </div>
  );
};
