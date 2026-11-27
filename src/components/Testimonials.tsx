import React from 'react';
import { Star, Quote, Award, CheckCircle2 } from 'lucide-react';
import { TESTIMONIALS } from '../data/topperData';

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 border-t border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-bold text-xs uppercase tracking-wider">
            Verified Student Outcomes
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            From panic to <span className="gradient-text">top grades</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Real feedback from batchmates and juniors who booked sessions before semester exams and placement interviews.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
          {TESTIMONIALS.map((rev) => (
            <article
              key={rev.id}
              className="glass-card rounded-3xl p-6 sm:p-8 flex flex-col justify-between border border-slate-800/80 hover:border-indigo-500/40 transition-all space-y-6"
            >
              <div className="space-y-4">
                
                {/* Header: Student Info & Stars */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-indigo-600 to-violet-500 flex items-center justify-center text-white font-bold text-sm shadow">
                      {rev.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <h4 className="font-extrabold text-white text-base leading-tight">{rev.name}</h4>
                      <p className="text-xs text-slate-400">{rev.college}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                </div>

                {/* Score Transformation Pill */}
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 text-xs font-semibold">
                  <span className="text-rose-400 line-through">{rev.gradeBefore}</span>
                  <span className="text-slate-500">➔</span>
                  <span className="text-emerald-400 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 inline" />
                    {rev.gradeAfter}
                  </span>
                  <span className="ml-auto text-[11px] text-indigo-400 px-2 py-0.5 rounded bg-indigo-500/10 border border-indigo-500/20">
                    {rev.subject}
                  </span>
                </div>

                {/* Review Text */}
                <p className="text-slate-300 text-sm leading-relaxed relative italic">
                  "{rev.review}"
                </p>

              </div>

              {/* Timestamp */}
              <div className="pt-2 text-[11px] text-slate-500 font-medium flex items-center justify-between border-t border-slate-800/60">
                <span>Verified 1-on-1 Student</span>
                <span>{rev.date}</span>
              </div>

            </article>
          ))}
        </div>

      </div>
    </section>
  );
};
