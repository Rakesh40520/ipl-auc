import React, { useState } from 'react';
import { Search, Binary, Cpu, Network, Database, Sigma, Server, BookOpen, Clock, ArrowRight, CheckCircle2 } from 'lucide-react';
import { SUBJECTS } from '../data/topperData';
import { Subject } from '../types';
import { sounds } from '../utils/audio';

interface SubjectDirectoryProps {
  onSelectSubject: (subject: Subject) => void;
}

export const SubjectDirectory: React.FC<SubjectDirectoryProps> = ({ onSelectSubject }) => {
  const [filter, setFilter] = useState<'all' | 'cs' | 'core' | 'math' | 'placement'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSubjects = SUBJECTS.filter((sub) => {
    const matchesFilter = filter === 'all' || sub.category === filter;
    const matchesSearch =
      sub.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.keyConcepts.some((c) => c.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  const getSubjectIcon = (iconName: string) => {
    switch (iconName) {
      case 'Binary': return <Binary className="w-6 h-6 text-indigo-400" />;
      case 'Cpu': return <Cpu className="w-6 h-6 text-violet-400" />;
      case 'Network': return <Network className="w-6 h-6 text-sky-400" />;
      case 'Database': return <Database className="w-6 h-6 text-emerald-400" />;
      case 'Sigma': return <Sigma className="w-6 h-6 text-amber-400" />;
      case 'Server': return <Server className="w-6 h-6 text-rose-400" />;
      default: return <BookOpen className="w-6 h-6 text-indigo-400" />;
    }
  };

  return (
    <section id="subjects" className="py-20 border-t border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-bold text-xs uppercase tracking-wider">
            Curated Subject Directory
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Select what you want <span className="gradient-text">Rahul to explain</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            From algorithmic puzzles to low-level kernel concurrency and tricky mathematical proofs. 
            Choose any topic and book a personalized peer session.
          </p>
        </div>

        {/* Search & Category Filter Controls */}
        <div className="mt-10 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {[
              { id: 'all', label: 'All Subjects' },
              { id: 'cs', label: 'Computer Science' },
              { id: 'math', label: 'Mathematics' },
              { id: 'placement', label: 'Placement & Systems' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  sounds.playTap();
                  setFilter(tab.id as typeof filter);
                }}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  filter === tab.id
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                    : 'bg-slate-900/80 text-slate-400 hover:text-white border border-slate-800 hover:border-slate-700'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search concepts, e.g. 'Semaphores', 'DP'..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700/80 text-white placeholder-slate-500 text-xs sm:text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all"
            />
          </div>

        </div>

        {/* Subjects Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSubjects.map((sub) => (
            <article
              key={sub.id}
              className="glass-card rounded-2xl p-6 flex flex-col justify-between transition-all duration-300 relative group"
            >
              <div>
                
                {/* Header: Icon, Name & Badges */}
                <header className="flex items-start justify-between gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-800/80 border border-slate-700 flex items-center justify-center">
                    {getSubjectIcon(sub.icon)}
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">
                      {sub.badge}
                    </span>
                    <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
                      {sub.difficulty}
                    </span>
                  </div>
                </header>

                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-indigo-300 transition-colors">
                  {sub.name}
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 mb-5 leading-relaxed">
                  {sub.description}
                </p>

                {/* Key Concepts bullet list */}
                <div className="space-y-1.5 mb-6 bg-slate-950/40 p-3.5 rounded-xl border border-slate-800/60">
                  <span className="text-[11px] uppercase font-bold tracking-wider text-slate-400 block mb-1">
                    Signature High-Yield Topics:
                  </span>
                  {sub.keyConcepts.map((concept, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                      <span className="truncate">{concept}</span>
                    </div>
                  ))}
                </div>

              </div>

              {/* Card Footer: Timing, Rate & Action */}
              <footer className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <div>
                  <span className="text-[11px] text-slate-400 block">Typical Duration</span>
                  <div className="flex items-center gap-1 text-xs font-semibold text-slate-200">
                    <Clock className="w-3.5 h-3.5 text-indigo-400" />
                    <span>{sub.recommendedDuration}</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    sounds.playTap();
                    onSelectSubject(sub);
                  }}
                  className="px-4 py-2 rounded-xl bg-indigo-600/90 hover:bg-indigo-600 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-indigo-600/20 hover:scale-105 active:scale-95 transition-all cursor-pointer"
                >
                  <span>Book This Topic</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </footer>

            </article>
          ))}
        </div>

        {filteredSubjects.length === 0 && (
          <div className="text-center py-16 bg-slate-900/40 rounded-2xl border border-slate-800 mt-6">
            <BookOpen className="w-10 h-10 text-slate-500 mx-auto mb-3" />
            <h4 className="text-lg font-bold text-white">No exact subject match found</h4>
            <p className="text-xs text-slate-400 max-w-sm mx-auto mt-1 mb-4">
              Have a special custom syllabus or assignment? You can still book Rahul directly and type in your custom topic.
            </p>
            <button
              onClick={() => {
                sounds.playTap();
                onSelectSubject(SUBJECTS[0]);
              }}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white font-bold text-xs"
            >
              Book Custom Topic with Rahul
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
