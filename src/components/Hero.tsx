import React from 'react';
import { Sparkles, Calendar, BookOpen, Star, Award, CheckCircle2, ArrowRight, Video, Clock, ShieldCheck, Zap } from 'lucide-react';
import { TOPPER_PROFILE } from '../data/topperData';
import { sounds } from '../utils/audio';

interface HeroProps {
  onOpenBooking: () => void;
  onScrollToSubjects: () => void;
  onScrollToCalculator: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenBooking,
  onScrollToSubjects,
  onScrollToCalculator,
}) => {
  return (
    <section className="relative pt-10 pb-20 md:pt-16 md:pb-28 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[450px] bg-gradient-to-b from-indigo-600/20 via-violet-600/10 to-transparent blur-[140px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-64 right-10 w-[400px] h-[400px] bg-indigo-500/10 blur-[120px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Value Proposition & CTAs */}
          <div className="lg:col-span-7 space-y-7 text-center lg:text-left">
            
            {/* Live Availability & Topper Pill */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-panel-luxury border border-indigo-500/30 text-xs sm:text-sm font-semibold text-slate-200">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span>Available for 1-on-1 sessions today</span>
              <span className="text-slate-600">•</span>
              <span className="text-amber-300 font-extrabold flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                CGPA 9.94 / 10.0
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.08] text-white">
              Stop memorizing slides. <br />
              Master concepts with <br />
              <span className="gradient-text-luxury">Topper Rahul N.</span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Stuck on Operating Systems, DSA, or Networks before midterms? Book a 
              <strong className="text-white font-semibold"> private 1-on-1 concept breakdown</strong> with 
              department topper Rahul N. First-principles mental models, real-world analogies, and past exam questions decoded.
            </p>

            {/* Credibility highlights */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1 text-xs text-slate-300 font-semibold">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-800">
                <Award className="w-4 h-4 text-amber-400" />
                <span>Dean’s Honors List (Sem 1–7)</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-800">
                <Zap className="w-4 h-4 text-indigo-400" />
                <span>ICPC Regionalist (Rank 38)</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-800">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>100% Money-Back Clarity Guarantee</span>
              </div>
            </div>

            {/* CTA Group */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-3">
              <button
                onClick={() => {
                  sounds.playTap();
                  onOpenBooking();
                }}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl shimmer-button text-white font-extrabold text-base shadow-2xl shadow-indigo-600/40 hover:scale-[1.03] active:scale-[0.98] transition-all flex items-center justify-center gap-3 cursor-pointer group"
              >
                <span>Book a 1-on-1 Session (₹199+)</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => {
                  sounds.playTap();
                  onScrollToCalculator();
                }}
                className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 hover:text-white font-bold text-base border border-slate-700/80 hover:border-indigo-500/50 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Calculate Grade Bump</span>
              </button>
            </div>

            {/* Metrics Counter */}
            <div className="pt-6 grid grid-cols-3 gap-6 border-t border-slate-800/80 max-w-lg mx-auto lg:mx-0">
              <div>
                <div className="text-2xl sm:text-3xl font-black text-white">{TOPPER_PROFILE.stats.studentsHelped}</div>
                <div className="text-xs text-slate-400 font-medium">Students Tutored</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-white flex items-center justify-center lg:justify-start gap-1">
                  <span>{TOPPER_PROFILE.stats.rating}</span>
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400 inline" />
                </div>
                <div className="text-xs text-slate-400 font-medium">{TOPPER_PROFILE.stats.totalReviews} Verified Reviews</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-emerald-400">{TOPPER_PROFILE.stats.passRate}</div>
                <div className="text-xs text-slate-400 font-medium">Exam Pass Rate</div>
              </div>
            </div>

          </div>

          {/* Right Column: Cal.com Inspired Interactive Topper Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Animated Halo Glow */}
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-violet-600 to-amber-500 rounded-3xl blur-xl opacity-30 animate-pulse-subtle"></div>
              
              <div className="relative rounded-3xl glass-panel-luxury p-6 sm:p-8 space-y-6 border border-slate-700/80 shadow-2xl">
                
                {/* Topper Header with Academic Avatar */}
                <div className="flex items-center justify-between pb-5 border-b border-slate-800">
                  <div className="flex items-center gap-3.5">
                    <div className="relative">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-900 border-2 border-indigo-400/40 flex items-center justify-center text-white text-2xl font-black shadow-inner">
                        RN
                      </div>
                      <div className="absolute -bottom-1.5 -right-1.5 px-1.5 py-0.5 rounded bg-amber-500 text-slate-950 font-black text-[10px] flex items-center gap-0.5">
                        ★ 9.94
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-extrabold text-white flex items-center gap-1.5">
                        <span>Rahul N</span>
                        <ShieldCheck className="w-4 h-4 text-indigo-400" />
                      </h3>
                      <p className="text-xs text-indigo-300 font-medium">B.Tech CSE Topper (Final Year)</p>
                      <p className="text-[11px] text-slate-400">National Institute of Technology</p>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] uppercase font-bold text-emerald-400 block">Status</span>
                    <span className="text-xs font-bold text-white flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
                      Available
                    </span>
                  </div>
                </div>

                {/* Perfect 10.0 SGPA Subject Badges */}
                <div className="space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                    Verified 10.0 SGPA Disciplines:
                  </span>
                  <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
                    <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 flex justify-between items-center">
                      <span className="text-slate-300">DSA & Algorithms</span>
                      <span className="text-amber-400 font-mono text-[11px]">10/10</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 flex justify-between items-center">
                      <span className="text-slate-300">Operating Systems</span>
                      <span className="text-amber-400 font-mono text-[11px]">10/10</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 flex justify-between items-center">
                      <span className="text-slate-300">Computer Networks</span>
                      <span className="text-amber-400 font-mono text-[11px]">10/10</span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-900/90 border border-slate-800 flex justify-between items-center">
                      <span className="text-slate-300">Discrete Math</span>
                      <span className="text-amber-400 font-mono text-[11px]">10/10</span>
                    </div>
                  </div>
                </div>

                {/* Quick 1-Click Slot Selector Box */}
                <div className="p-4 rounded-2xl bg-indigo-950/40 border border-indigo-500/30 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-white flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-indigo-400" />
                      Next Open Slots (Today)
                    </span>
                    <span className="text-[10px] font-bold text-emerald-400">Instant Meet Link</span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center text-xs font-bold">
                    <button
                      onClick={() => {
                        sounds.playSelect();
                        onOpenBooking();
                      }}
                      className="p-2.5 rounded-xl bg-slate-900 border border-indigo-500/50 text-indigo-200 hover:bg-indigo-600 hover:text-white transition-colors cursor-pointer"
                    >
                      04:30 PM
                      <span className="block text-[9px] text-emerald-400 font-normal">Available</span>
                    </button>
                    <button
                      onClick={() => {
                        sounds.playSelect();
                        onOpenBooking();
                      }}
                      className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:bg-indigo-600 hover:text-white transition-colors cursor-pointer"
                    >
                      06:00 PM
                      <span className="block text-[9px] text-emerald-400 font-normal">Available</span>
                    </button>
                    <button
                      onClick={() => {
                        sounds.playSelect();
                        onOpenBooking();
                      }}
                      className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:bg-indigo-600 hover:text-white transition-colors cursor-pointer"
                    >
                      08:15 PM
                      <span className="block text-[9px] text-amber-400 font-normal">1 Slot Left</span>
                    </button>
                  </div>
                </div>

                {/* Primary Card Button */}
                <button
                  onClick={() => {
                    sounds.playTap();
                    onOpenBooking();
                  }}
                  className="w-full py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-black text-sm shadow-xl shadow-indigo-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Choose Your Concept & Book Rahul</span>
                </button>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
