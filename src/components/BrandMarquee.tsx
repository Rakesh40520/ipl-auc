import React from 'react';
import { Award, Building2, Code2, GraduationCap, Laptop, Sparkles, Terminal } from 'lucide-react';

interface BrandItem {
  name: string;
  category: 'campus' | 'company' | 'platform';
  icon: string;
  detail: string;
}

const BRANDS: BrandItem[] = [
  { name: 'IIT Madras', category: 'campus', icon: '🏛️', detail: 'Top Rankers Mentored' },
  { name: 'BITS Pilani', category: 'campus', icon: '🎓', detail: 'Dean’s Honors Students' },
  { name: 'NIT Trichy', category: 'campus', icon: '🏛️', detail: 'S-Grade Midterm Pass' },
  { name: 'VIT Vellore', category: 'campus', icon: '🎓', detail: '100+ Batchmates Tutored' },
  { name: 'IIIT Hyderabad', category: 'campus', icon: '🏛️', detail: 'DSA Peer Groups' },
  { name: 'Microsoft', category: 'company', icon: '💻', detail: 'Mentored Students Placed' },
  { name: 'Google SWE', category: 'company', icon: '⚡', detail: 'Cleared Technical Rounds' },
  { name: 'Amazon SDE', category: 'company', icon: '📦', detail: 'System Design Cleared' },
  { name: 'LeetCode', category: 'platform', icon: '⚔️', detail: 'Top 0.5% Guardian' },
  { name: 'Codeforces', category: 'platform', icon: '🏆', detail: 'Candidate Master (1942)' },
  { name: 'ICPC Regionals', category: 'platform', icon: '🥇', detail: 'Rank 38 Nationwide' },
  { name: 'PES University', category: 'campus', icon: '🎓', detail: 'Semester Exam Squads' }
];

export const BrandMarquee: React.FC = () => {
  return (
    <div className="py-12 border-y border-slate-800/80 bg-slate-950/60 overflow-hidden relative">
      {/* Side gradient fade masks */}
      <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-[#06070a] to-transparent z-10 pointer-events-none" />
      <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-[#06070a] to-transparent z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 mb-5 text-center">
        <p className="text-xs uppercase font-extrabold tracking-widest text-slate-400 flex items-center justify-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
          <span>Trusted by Students from Top Campuses & Future Engineers at</span>
        </p>
      </div>

      {/* Marquee Track 1 */}
      <div className="flex overflow-hidden">
        <div className="animate-marquee flex items-center gap-4 py-2">
          {[...BRANDS, ...BRANDS].map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-indigo-500/40 transition-colors shadow-sm shrink-0"
            >
              <span className="text-xl">{item.icon}</span>
              <div>
                <span className="text-xs sm:text-sm font-bold text-slate-200 block whitespace-nowrap">
                  {item.name}
                </span>
                <span className="text-[10px] text-indigo-400 font-medium block whitespace-nowrap">
                  {item.detail}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
