import React, { useState, useEffect } from 'react';
import { Sparkles, CheckCircle2, Clock } from 'lucide-react';

interface ActivityItem {
  name: string;
  college: string;
  action: string;
  timeAgo: string;
}

const ACTIVITIES: ActivityItem[] = [
  { name: 'Aditya S.', college: 'VIT Vellore', action: 'booked 45m Operating Systems (Virtual Memory)', timeAgo: '2m ago' },
  { name: 'Sneha K.', college: 'NIT Trichy', action: 'booked 45m Dynamic Programming (Knapsack)', timeAgo: '4m ago' },
  { name: 'Rohan M.', college: 'BITS Pilani', action: 'booked 75m Exam Blitz (Computer Networks)', timeAgo: '7m ago' },
  { name: 'Ananya D.', college: 'IIT Madras', action: 'booked 20m Quick Doubt (Semaphores)', timeAgo: 'Just now' },
  { name: 'Karthik R.', college: 'PES Univ', action: 'downloaded DSA Pattern Cheat Sheet', timeAgo: '11m ago' },
  { name: 'Pooja N.', college: 'SRM Institute', action: 'booked Squad Masterclass (4 students)', timeAgo: '14m ago' }
];

export const LiveActivityToast: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false);
      setTimeout(() => {
        setCurrentIdx((prev) => (prev + 1) % ACTIVITIES.length);
        setIsVisible(true);
      }, 600);
    }, 9000);

    return () => clearInterval(interval);
  }, []);

  const current = ACTIVITIES[currentIdx];

  return (
    <aside 
      aria-label="Recent peer bookings"
      className={`fixed bottom-6 left-6 z-30 transition-all duration-500 max-w-sm hidden sm:block ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none'
      }`}
    >
      <div className="p-3.5 rounded-2xl glass-panel-luxury border border-indigo-500/30 shadow-2xl flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-emerald-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
          <CheckCircle2 className="w-5 h-5" />
        </div>
        
        <div className="text-xs leading-tight">
          <div className="flex items-center gap-1.5 font-bold text-white">
            <span>{current.name}</span>
            <span className="text-[10px] text-slate-400 font-normal">({current.college})</span>
          </div>
          <p className="text-indigo-300 font-medium text-[11px] truncate max-w-[220px]">
            {current.action}
          </p>
          <span className="text-[10px] text-slate-500 flex items-center gap-1 mt-0.5">
            <Clock className="w-3 h-3 inline" />
            {current.timeAgo}
          </span>
        </div>
      </div>
    </aside>
  );
};
