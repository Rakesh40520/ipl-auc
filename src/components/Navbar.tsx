import React from 'react';
import { GraduationCap, Calendar, ShieldCheck, Sparkles, UserCheck } from 'lucide-react';
import { sounds } from '../utils/audio';

interface NavbarProps {
  onOpenBooking: () => void;
  onOpenMyBookings: () => void;
  onOpenAdmin: () => void;
  bookingsCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenBooking,
  onOpenMyBookings,
  onOpenAdmin,
  bookingsCount
}) => {
  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand / Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition-transform">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-xl tracking-tight text-white group-hover:text-indigo-300 transition-colors">
                Rahul N
              </span>
              <span className="px-2 py-0.5 text-xs font-bold rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-400" />
                9.94 CGPA
              </span>
            </div>
            <p className="text-xs text-slate-400 font-medium">College Topper & Concept Mentorship</p>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-300">
          <a href="#subjects" className="hover:text-indigo-400 transition-colors">Subjects</a>
          <a href="#eli5" className="hover:text-indigo-400 transition-colors flex items-center gap-1.5">
            <span>ELI5 Demo</span>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-bold">Interactive</span>
          </a>
          <a href="#pricing" className="hover:text-indigo-400 transition-colors">Pricing Tiers</a>
          <a href="#testimonials" className="hover:text-indigo-400 transition-colors">Student Results</a>
          <a href="#cheatsheets" className="hover:text-indigo-400 transition-colors">Topper Vault</a>
          <a href="#faq" className="hover:text-indigo-400 transition-colors">FAQ</a>
        </nav>

        {/* Right Action Buttons */}
        <div className="flex items-center gap-3">
          
          {/* Admin / Host View Button */}
          <button
            onClick={() => {
              sounds.playTap();
              onOpenAdmin();
            }}
            title="Toggle Topper / Rahul's Host Dashboard"
            className="p-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-700/80 text-slate-300 hover:text-white border border-slate-700/60 transition-colors flex items-center gap-1.5 text-xs font-semibold"
          >
            <UserCheck className="w-4 h-4 text-emerald-400" />
            <span className="hidden sm:inline">Rahul's Portal</span>
          </button>

          {/* Student Bookings Portal */}
          <button
            onClick={() => {
              sounds.playTap();
              onOpenMyBookings();
            }}
            className="relative px-3.5 py-2 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 text-slate-200 text-xs sm:text-sm font-semibold transition-all flex items-center gap-2"
          >
            <Calendar className="w-4 h-4 text-indigo-400" />
            <span>My Bookings</span>
            {bookingsCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-indigo-600 text-white text-[11px] font-bold flex items-center justify-center">
                {bookingsCount}
              </span>
            )}
          </button>

          {/* Primary Book CTA */}
          <button
            onClick={() => {
              sounds.playTap();
              onOpenBooking();
            }}
            className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/50 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2 cursor-pointer"
          >
            <span>Book a Session</span>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          </button>
        </div>

      </div>
    </header>
  );
};
