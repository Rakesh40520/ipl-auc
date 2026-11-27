import React, { useState } from 'react';
import { XCircle, CheckCircle2, BookX, Sparkles, ArrowRight, Layers } from 'lucide-react';
import { sounds } from '../utils/audio';

interface NotesComparisonProps {
  onBookSession: () => void;
}

export const NotesComparison: React.FC<NotesComparisonProps> = ({ onBookSession }) => {
  const [activeTab, setActiveTab] = useState<'os' | 'dsa' | 'cn'>('os');

  const comparisonData = {
    os: {
      title: 'Operating Systems: Virtual Memory & Page Faults',
      badMethod: {
        title: '45-Slide Professor PPT & Textbook',
        points: [
          'Pages of dry formal definitions of virtual address spaces and TLB structures.',
          'Complex mathematical proofs of Belady’s anomaly with zero visual intuition.',
          'Students memorize replacement strings mechanically without knowing why page faults happen.',
          'Result: Panic and blanking out during midterm numericals.'
        ]
      },
      rahulMethod: {
        title: 'Rahul’s 1-Page Intuitive Mental Model',
        points: [
          'The "3-Book Study Desk vs 100-Book Library Shelf" mental model.',
          'Why Belady’s anomaly only happens in FIFO (it is not stack-based, while LRU is).',
          '3-step foolproof table method to calculate Hit Ratio in 45 seconds flat.',
          'Result: Full marks on the 15-mark semester exam question.'
        ]
      }
    },
    dsa: {
      title: 'Data Structures: Dynamic Programming (0/1 Knapsack)',
      badMethod: {
        title: 'Cramming LeetCode Solutions',
        points: [
          'Memorizing 2D array matrix initialization and nested loop indices.',
          'Failing online assessment variations because edge cases were never understood.',
          'Spends 4 hours copying code without understanding recurrence relations.',
          'Result: Stumbles on interview follow-up questions.'
        ]
      },
      rahulMethod: {
        title: 'Rahul’s First-Principles DP Breakdown',
        points: [
          'The "Sticky Note 1+1+1+1+1" analogy: remembering subproblems instead of recalculating.',
          'How to identify DP in 10 seconds: (Optimal Substructure + Overlapping Subproblems).',
          'Standard template to convert recursive tree to memoization array in 4 lines.',
          'Result: Confidently solve any Knapsack or Grid DP variation live.'
        ]
      }
    },
    cn: {
      title: 'Computer Networks: Subnetting & CIDR Calculation',
      badMethod: {
        title: 'Binary Math & Truth Tables',
        points: [
          'Converting decimal IPs to 32-bit binary 1s and 0s manually on rough paper.',
          'Takes 8-10 minutes per question and makes small bit-shift errors.',
          'Confusion between Host bits and Network bits in classless routing.',
          'Result: Lab viva examiner catches basic calculation mistakes.'
        ]
      },
      rahulMethod: {
        title: 'Rahul’s Power-of-2 Mental Chart',
        points: [
          'The 256-subtraction trick: calculate subnet masks in your head in 5 seconds.',
          'Instantly find Network ID, First Usable, Last Usable, and Broadcast Address.',
          'Never convert to binary for FLSM and VLSM exam questions.',
          'Result: 10/10 in networking lab quiz in under 3 minutes.'
        ]
      }
    }
  };

  const current = comparisonData[activeTab];

  return (
    <section className="py-20 border-t border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-bold text-xs uppercase tracking-wider">
            <Layers className="w-3.5 h-3.5" />
            The Peer Explainer Difference
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Textbook confusion vs <span className="gradient-text-luxury">Rahul’s visual intuition</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            See why students score top grades in 45 minutes instead of struggling alone for days.
          </p>
        </div>

        {/* Subject Switcher Pills */}
        <div className="mt-10 flex justify-center gap-2">
          {[
            { id: 'os', label: 'Operating Systems' },
            { id: 'dsa', label: 'DSA & Algorithms' },
            { id: 'cn', label: 'Computer Networks' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                sounds.playSelect();
                setActiveTab(tab.id as typeof activeTab);
              }}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30'
                  : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Side-by-Side Comparison Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          
          {/* 1. The Cramming / Textbook Pain */}
          <div className="rounded-3xl p-6 sm:p-8 bg-slate-950/80 border border-rose-500/20 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 flex items-center justify-center">
                <BookX className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-rose-400 block">
                  The Hard Way
                </span>
                <h4 className="text-base font-bold text-slate-200">
                  {current.badMethod.title}
                </h4>
              </div>
            </div>

            <ul className="space-y-3 text-xs sm:text-sm text-slate-400">
              {current.badMethod.points.map((pt, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <XCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 2. Rahul's Topper Method */}
          <div className="rounded-3xl p-6 sm:p-8 glass-panel-luxury border-2 border-emerald-500/40 space-y-5 shadow-2xl relative">
            <div className="absolute -top-3 right-6 px-3 py-0.5 rounded-full bg-emerald-500 text-slate-950 font-black text-[10px] uppercase tracking-wider">
              Topper's Shortcut
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-400 block">
                  First-Principles Method
                </span>
                <h4 className="text-base font-bold text-white">
                  {current.rahulMethod.title}
                </h4>
              </div>
            </div>

            <ul className="space-y-3 text-xs sm:text-sm text-slate-200">
              {current.rahulMethod.points.map((pt, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span className="leading-relaxed font-medium">{pt}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom CTA */}
        <div className="mt-8 text-center">
          <button
            onClick={() => {
              sounds.playTap();
              onBookSession();
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-indigo-600/30 transition-all hover:scale-105 active:scale-95 cursor-pointer"
          >
            <span>Book a First-Principles Session with Rahul (₹199+)</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
