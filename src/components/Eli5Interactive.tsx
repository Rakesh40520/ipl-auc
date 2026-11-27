import React, { useState } from 'react';
import { Sparkles, Lightbulb, BookOpen, AlertTriangle, ArrowRight, Check } from 'lucide-react';
import { ELI5_SAMPLES } from '../data/topperData';
import { sounds } from '../utils/audio';

interface Eli5InteractiveProps {
  onBookConcept: (conceptTitle: string) => void;
}

export const Eli5Interactive: React.FC<Eli5InteractiveProps> = ({ onBookConcept }) => {
  const [activeTabId, setActiveTabId] = useState(ELI5_SAMPLES[0].id);

  const activeSample = ELI5_SAMPLES.find((s) => s.id === activeTabId) || ELI5_SAMPLES[0];

  return (
    <section id="eli5" className="py-20 border-t border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-bold text-xs uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Interactive Concept Demo
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            See how Rahul explains <span className="gradient-text">complex ideas</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Experience the "Explain Like I’m 5" (ELI5) approach. Click through the tricky concepts below 
            and see how simple they become when grounded in clear mental models.
          </p>
        </div>

        {/* Interactive Player Box */}
        <div className="mt-12 max-w-4xl mx-auto glass-panel rounded-3xl p-6 sm:p-8 border border-slate-700/80 shadow-2xl">
          
          {/* Topic Selector Tabs */}
          <div className="flex flex-wrap items-center gap-2 pb-6 border-b border-slate-800/80">
            {ELI5_SAMPLES.map((sample) => (
              <button
                key={sample.id}
                onClick={() => {
                  sounds.playSelect();
                  setActiveTabId(sample.id);
                }}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center gap-2 ${
                  activeTabId === sample.id
                    ? 'bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-600/30'
                    : 'bg-slate-900/90 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                <span>{sample.title}</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 font-medium">
                  {sample.subject}
                </span>
              </button>
            ))}
          </div>

          {/* Active Concept Breakdown View */}
          <div className="pt-6 space-y-6">
            
            {/* Concept Title & One-Liner */}
            <div className="space-y-1">
              <span className="text-xs uppercase font-extrabold tracking-wider text-indigo-400">
                {activeSample.subject} • Core Breakdown
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-white">
                {activeSample.title}
              </h3>
              <p className="text-sm sm:text-base text-indigo-200 font-semibold italic">
                "{activeSample.oneLiner}"
              </p>
            </div>

            {/* 1. The Analogy Box */}
            <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/25 space-y-2">
              <div className="flex items-center gap-2 text-amber-300 text-xs uppercase font-extrabold tracking-wider">
                <Lightbulb className="w-4 h-4 text-amber-400" />
                <span>The Intuitive Analogy (Mental Model)</span>
              </div>
              <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                {activeSample.analogy}
              </p>
            </div>

            {/* 2. The First-Principles Technical Breakdown */}
            <div className="p-5 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2">
              <div className="flex items-center gap-2 text-indigo-300 text-xs uppercase font-extrabold tracking-wider">
                <BookOpen className="w-4 h-4 text-indigo-400" />
                <span>Under The Hood (First-Principles Engineering)</span>
              </div>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                {activeSample.technicalBreakdown}
              </p>
            </div>

            {/* 3. Rahul's Exam Tip / Trap Warning */}
            <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/25 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
              <div className="space-y-0.5 text-xs">
                <span className="font-extrabold text-rose-300 uppercase tracking-wider block">
                  Rahul's Secret Exam Note / Marking Insight:
                </span>
                <p className="text-slate-300 leading-relaxed font-medium">
                  {activeSample.rahulTakeaway}
                </p>
              </div>
            </div>

            {/* Action Bar */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-800/80">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Have doubts in this exact topic? Rahul can walk you through it live.</span>
              </div>

              <button
                onClick={() => {
                  sounds.playTap();
                  onBookConcept(activeSample.title);
                }}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/30 hover:scale-105 active:scale-95 transition-all cursor-pointer"
              >
                <span>Book a 1-on-1 Session on {activeSample.title}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
