import React, { useState } from 'react';
import { Calculator, Sparkles, TrendingUp, Clock, Award, ArrowRight, Check } from 'lucide-react';
import { sounds } from '../utils/audio';

interface GpaCalculatorProps {
  onBookRecommended: (subject: string, tierName: string) => void;
}

export const GpaCalculator: React.FC<GpaCalculatorProps> = ({ onBookRecommended }) => {
  const [currentScore, setCurrentScore] = useState<number>(62);
  const [targetGrade, setTargetGrade] = useState<'A' | 'S' | '10.0'>('S');
  const [subjectFocus, setSubjectFocus] = useState<string>('Operating Systems');

  // Dynamic calculations
  const targetPercentage = targetGrade === '10.0' ? 95 : targetGrade === 'S' ? 90 : 80;
  const scoreGap = Math.max(0, targetPercentage - currentScore);
  const hoursSaved = Math.round(scoreGap * 1.4 + 12);
  const predictedSgpaBump = (scoreGap / 12).toFixed(1);
  const recommendedTier = scoreGap > 25 ? 'Exam & Placement Blitz (75m)' : 'Concept Master (45m)';
  const recommendedPrice = scoreGap > 25 ? 699 : 399;

  return (
    <section className="py-20 border-t border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-bold text-xs uppercase tracking-wider">
            <Calculator className="w-3.5 h-3.5" />
            Interactive Grade Simulator
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Calculate your <span className="gradient-text-luxury">GPA & time savings</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            See how a single 1-on-1 concept session with Rahul replaces 30+ hours of confused textbook cramming.
          </p>
        </div>

        {/* Calculator Widget Box */}
        <div className="mt-12 max-w-4xl mx-auto glass-panel-luxury rounded-3xl p-6 sm:p-10 border border-slate-700/80 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Interactive Inputs */}
            <div className="md:col-span-7 space-y-6">
              
              {/* Subject Selector */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block">
                  1. Which subject is giving you trouble?
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    'Operating Systems',
                    'Data Structures & Algo',
                    'Computer Networks',
                    'Discrete Math'
                  ].map((sub) => (
                    <button
                      key={sub}
                      onClick={() => {
                        sounds.playSelect();
                        setSubjectFocus(sub);
                      }}
                      className={`p-3 rounded-xl text-left border text-xs font-bold transition-all cursor-pointer ${
                        subjectFocus === sub
                          ? 'bg-indigo-600/30 border-indigo-500 text-white shadow-md'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      {sub}
                    </button>
                  ))}
                </div>
              </div>

              {/* Current Midterm / Internal Score Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-xs font-bold">
                  <span className="text-slate-300 uppercase tracking-wider">
                    2. Current Midterm / Internal Standing:
                  </span>
                  <span className="text-lg font-black text-amber-400 font-mono">
                    {currentScore}%
                  </span>
                </div>
                
                <input
                  type="range"
                  min="40"
                  max="85"
                  value={currentScore}
                  onChange={(e) => {
                    setCurrentScore(Number(e.target.value));
                  }}
                  className="w-full h-2.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
                <div className="flex justify-between text-[11px] text-slate-500">
                  <span>40% (Borderline Pass)</span>
                  <span>65% (Average)</span>
                  <span>85% (Good)</span>
                </div>
              </div>

              {/* Target Grade Selector */}
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block">
                  3. Your Target End-Semester Grade:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'A', label: 'A Grade', sub: '80%+' },
                    { id: 'S', label: 'S Grade', sub: '90%+' },
                    { id: '10.0', label: '10.0 SGPA', sub: 'Top Rank' }
                  ].map((g) => (
                    <button
                      key={g.id}
                      onClick={() => {
                        sounds.playSelect();
                        setTargetGrade(g.id as typeof targetGrade);
                      }}
                      className={`p-3 rounded-xl border text-center transition-all cursor-pointer ${
                        targetGrade === g.id
                          ? 'bg-indigo-600 text-white border-indigo-400 shadow-md'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                      }`}
                    >
                      <span className="font-black text-sm block">{g.label}</span>
                      <span className="text-[10px] text-indigo-300">{g.sub}</span>
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Right Column: Dynamic Projected Impact Card */}
            <div className="md:col-span-5 rounded-2xl bg-gradient-to-b from-indigo-950/60 to-slate-900/90 border border-indigo-500/30 p-6 space-y-5 text-center shadow-xl">
              
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                Predicted Mentorship ROI
              </div>

              {/* Big Stat */}
              <div className="space-y-1">
                <div className="text-4xl sm:text-5xl font-black text-white font-mono flex items-center justify-center gap-1">
                  <span>+{predictedSgpaBump}</span>
                  <span className="text-xl text-indigo-400">SGPA</span>
                </div>
                <p className="text-xs text-slate-400">
                  Estimated grade jump in {subjectFocus}
                </p>
              </div>

              {/* Metrics Pills */}
              <div className="space-y-2 text-xs">
                <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-slate-300">
                    <Clock className="w-4 h-4 text-amber-400" />
                    <span>Self-Study Saved:</span>
                  </div>
                  <strong className="text-amber-300 font-mono text-sm">{hoursSaved} Hours</strong>
                </div>

                <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-slate-300">
                    <Award className="w-4 h-4 text-emerald-400" />
                    <span>Target Grade:</span>
                  </div>
                  <strong className="text-emerald-400 font-bold">{targetGrade} Grade ({targetPercentage}%)</strong>
                </div>
              </div>

              {/* Recommended Plan */}
              <div className="p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-left">
                <span className="text-[10px] text-indigo-300 uppercase font-black tracking-wider block">
                  Recommended Formula:
                </span>
                <span className="font-bold text-xs text-white block mt-0.5">
                  1x {recommendedTier} • ₹{recommendedPrice}
                </span>
              </div>

              {/* CTA */}
              <button
                onClick={() => {
                  sounds.playTap();
                  onBookRecommended(subjectFocus, recommendedTier);
                }}
                className="w-full py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs sm:text-sm shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 cursor-pointer transition-all hover:scale-105 active:scale-95"
              >
                <span>Book This Plan (₹{recommendedPrice})</span>
                <ArrowRight className="w-4 h-4" />
              </button>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
