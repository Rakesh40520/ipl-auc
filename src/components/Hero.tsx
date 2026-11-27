import React from 'react';
import { Sparkles, Calendar, BookOpen, Star, Award, CheckCircle2, ArrowRight, Video, Clock, ShieldCheck } from 'lucide-react';
import { TOPPER_PROFILE } from '../data/topperData';
import { sounds } from '../utils/audio';

interface HeroProps {
  onOpenBooking: () => void;
  onScrollToSubjects: () => void;
  onScrollToEli5: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenBooking,
  onScrollToSubjects,
  onScrollToEli5,
}) => {
  return (
    <section className="relative pt-12 pb-20 md:pt-20 md:pb-32 overflow-hidden">
      {/* Background radial glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-600/15 blur-[120px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-48 right-10 w-[350px] h-[350px] bg-violet-600/10 blur-[100px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Value Proposition & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Live Availability Pill */}
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-panel border border-indigo-500/30 text-xs sm:text-sm font-semibold text-slate-200">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span>Available for 1-on-1 bookings today</span>
              <span className="text-slate-500">•</span>
              <span className="text-indigo-400 font-bold">Starting from ₹199</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] text-white">
              Stuck on a tough concept? <br className="hidden sm:inline" />
              Book time with <span className="gradient-text">Topper Rahul N.</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Stop drowning in confusing professor slides and endless textbook jargon. Get 
              <strong className="text-white font-semibold"> 1-on-1 first-principles explanations</strong>, 
              intuitive visual mental models, and past-exam problem walk-throughs in DSA, OS, Networks, and Math.
            </p>

            {/* Credibility badges */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2 text-sm text-slate-300">
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800">
                <Award className="w-4 h-4 text-amber-400" />
                <span>9.94 CGPA (Top 0.1%)</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>100% Concept Clarity Guarantee</span>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800">
                <Video className="w-4 h-4 text-indigo-400" />
                <span>Live 1-on-1 Google Meet</span>
              </div>
            </div>

            {/* CTA Group */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <button
                onClick={() => {
                  sounds.playTap();
                  onOpenBooking();
                }}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-extrabold text-base shadow-xl shadow-indigo-600/35 hover:shadow-indigo-600/50 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 cursor-pointer group"
              >
                <span>Book 1-on-1 Session Now</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => {
                  sounds.playTap();
                  onScrollToEli5();
                }}
                className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 hover:text-white font-bold text-base border border-slate-700/80 hover:border-indigo-500/50 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-5 h-5 text-indigo-400" />
                <span>Try "ELI5" Concept Demo</span>
              </button>
            </div>

            {/* Social proof metric row */}
            <div className="pt-6 grid grid-cols-3 gap-4 border-t border-slate-800/80 max-w-lg mx-auto lg:mx-0">
              <div>
                <div className="text-2xl sm:text-3xl font-black text-white">{TOPPER_PROFILE.stats.studentsHelped}</div>
                <div className="text-xs text-slate-400 font-medium">Students Mentored</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-white flex items-center justify-center lg:justify-start gap-1">
                  <span>{TOPPER_PROFILE.stats.rating}</span>
                  <Star className="w-5 h-5 text-amber-400 fill-amber-400 inline" />
                </div>
                <div className="text-xs text-slate-400 font-medium">{TOPPER_PROFILE.stats.totalReviews} Verified Reviews</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-emerald-400">{TOPPER_PROFILE.stats.passRate}</div>
                <div className="text-xs text-slate-400 font-medium">Exam Pass Rate</div>
              </div>
            </div>

          </div>

          {/* Right Column: Visual Topper Card & Live Booking Peek */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer Decorative Glow Card */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-3xl blur-xl opacity-30 animate-pulse-subtle"></div>
              
              <div className="relative rounded-3xl glass-panel p-6 sm:p-8 space-y-6 border border-slate-700/80 shadow-2xl">
                
                {/* Topper Header with Academic Gold Accents */}
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-900 border-2 border-indigo-400/40 flex items-center justify-center text-white text-3xl font-black shadow-inner">
                      RN
                    </div>
                    <div className="absolute -bottom-2 -right-2 px-2 py-0.5 rounded-md bg-amber-500 text-slate-950 font-black text-[11px] flex items-center gap-0.5 shadow-md">
                      <Star className="w-3 h-3 fill-slate-950" />
                      9.94
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-xl font-extrabold text-white">Rahul N</h3>
                      <ShieldCheck className="w-5 h-5 text-indigo-400" />
                    </div>
                    <p className="text-xs text-indigo-300 font-semibold">{TOPPER_PROFILE.university}</p>
                    <p className="text-xs text-slate-400">Computer Science & Engineering</p>
                  </div>
                </div>

                {/* Topper Transcript Highlights */}
                <div className="space-y-2.5 bg-slate-950/60 rounded-2xl p-4 border border-slate-800/80 text-xs">
                  <div className="text-slate-400 uppercase tracking-wider font-bold text-[10px] flex items-center justify-between">
                    <span>Verified Academic Honors</span>
                    <span className="text-emerald-400">Dean's List (Sem 1-7)</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 pt-1 font-semibold">
                    <div className="p-2 rounded-lg bg-slate-900/90 border border-slate-800 flex items-center justify-between">
                      <span className="text-slate-300">DSA & Algorithms</span>
                      <span className="text-amber-400 font-mono">10.0 SGPA</span>
                    </div>
                    <div className="p-2 rounded-lg bg-slate-900/90 border border-slate-800 flex items-center justify-between">
                      <span className="text-slate-300">Operating Systems</span>
                      <span className="text-amber-400 font-mono">10.0 SGPA</span>
                    </div>
                    <div className="p-2 rounded-lg bg-slate-900/90 border border-slate-800 flex items-center justify-between">
                      <span className="text-slate-300">Computer Networks</span>
                      <span className="text-amber-400 font-mono">10.0 SGPA</span>
                    </div>
                    <div className="p-2 rounded-lg bg-slate-900/90 border border-slate-800 flex items-center justify-between">
                      <span className="text-slate-300">Discrete Math</span>
                      <span className="text-amber-400 font-mono">10.0 SGPA</span>
                    </div>
                  </div>
                </div>

                {/* Simulated Live Booking Activity Box */}
                <div className="rounded-2xl p-4 bg-gradient-to-r from-indigo-950/40 to-slate-900/80 border border-indigo-500/20 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-white flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-indigo-400" />
                      Next Available Slots
                    </span>
                    <span className="text-[11px] text-emerald-400 font-bold">Fast Confirmation</span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center text-xs font-semibold">
                    <div className="p-2 rounded-xl bg-slate-900 border border-indigo-500/40 text-indigo-200">
                      04:30 PM <span className="block text-[10px] text-emerald-400">Today</span>
                    </div>
                    <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300">
                      06:00 PM <span className="block text-[10px] text-emerald-400">Today</span>
                    </div>
                    <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300">
                      08:15 PM <span className="block text-[10px] text-amber-400">1 Slot Left</span>
                    </div>
                  </div>
                </div>

                {/* Fast Action CTA inside the card */}
                <button
                  onClick={() => {
                    sounds.playTap();
                    onOpenBooking();
                  }}
                  className="w-full py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Choose Your Topic & Book Rahul</span>
                </button>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
