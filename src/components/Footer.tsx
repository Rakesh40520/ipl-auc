import React from 'react';
import { GraduationCap, Heart, Sparkles, Mail, ShieldCheck } from 'lucide-react';
import { TOPPER_PROFILE } from '../data/topperData';

interface FooterProps {
  onOpenBooking: () => void;
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking, onOpenAdmin }) => {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950/80 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-slate-800/80">
          
          {/* Column 1: Brand */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-md">
                <GraduationCap className="w-5 h-5" />
              </div>
              <span className="font-extrabold text-xl text-white">Rahul N</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 font-bold border border-amber-500/30">
                9.94 CGPA
              </span>
            </div>
            
            <p className="text-slate-400 text-xs sm:text-sm max-w-md leading-relaxed">
              Personalized 1-on-1 concept explanations and exam preparation from department topper Rahul N. 
              Designed for engineering and computer science students who value clear mental models over rote memorization.
            </p>

            <div className="flex items-center gap-2 text-xs text-emerald-400 font-semibold pt-1">
              <ShieldCheck className="w-4 h-4" />
              <span>100% Satisfaction & Clarity Guarantee on all bookings</span>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase font-extrabold tracking-wider text-slate-300">Quick Navigation</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><a href="#subjects" className="hover:text-indigo-400 transition-colors">Subjects Directory</a></li>
              <li><a href="#eli5" className="hover:text-indigo-400 transition-colors">ELI5 Concept Demo</a></li>
              <li><a href="#pricing" className="hover:text-indigo-400 transition-colors">Pricing & Durations</a></li>
              <li><a href="#cheatsheets" className="hover:text-indigo-400 transition-colors">Free Topper Cheat Sheets</a></li>
              <li><a href="#faq" className="hover:text-indigo-400 transition-colors">Frequently Asked Questions</a></li>
            </ul>
          </div>

          {/* Column 3: Contact & Portal */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase font-extrabold tracking-wider text-slate-300">Mentorship Support</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Have questions or need custom group discounts for your university batch?
            </p>
            <div className="pt-1 space-y-2">
              <button
                onClick={onOpenBooking}
                className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition-colors shadow-md cursor-pointer"
              >
                Book Concept Session
              </button>

              <button
                onClick={onOpenAdmin}
                className="w-full py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white font-semibold text-xs border border-slate-800 transition-colors cursor-pointer"
              >
                Rahul's Host Control
              </button>
            </div>
          </div>

        </div>

        {/* Bottom copyright line */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Rahul N Mentorship. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built for college students with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" /> and peer dedication.
          </p>
        </div>

      </div>
    </footer>
  );
};
