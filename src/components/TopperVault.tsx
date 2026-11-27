import React, { useState } from 'react';
import { Download, FileText, Check, Sparkles, BookOpen } from 'lucide-react';
import { CHEAT_SHEETS } from '../data/topperData';
import { sounds } from '../utils/audio';

export const TopperVault: React.FC = () => {
  const [downloadedMap, setDownloadedMap] = useState<Record<string, boolean>>({});

  const handleDownload = (sheet: typeof CHEAT_SHEETS[0]) => {
    sounds.playSuccess();
    setDownloadedMap(prev => ({ ...prev, [sheet.id]: true }));

    // Generate downloadable summary text file
    const textContent = `=========================================================\n` +
      `RAHUL N's TOPPER CHEAT SHEET: ${sheet.title.toUpperCase()}\n` +
      `Subject: ${sheet.subject}\n` +
      `Author: Rahul N (9.94 CGPA - Department Topper)\n` +
      `=========================================================\n\n` +
      `CORE TOPICS COVERED:\n` +
      sheet.topics.map((t, i) => `  [${i + 1}] ${t}`).join('\n') + `\n\n` +
      `TOPPER EXAM STRATEGY:\n` +
      `1. Always write the standard time & space complexity before writing the code.\n` +
      `2. Draw the memory/state transition diagram first; professors award 40% marks for the diagram alone.\n` +
      `3. For OS & Networks, memorize the sequence header formats and boundary conditions.\n\n` +
      `Need 1-on-1 personalized doubt solving? Book a session directly with Rahul at ConceptWithRahul!\n`;

    const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${sheet.title.replace(/\s+/g, '_')}_RahulN_CheatSheet.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  return (
    <section id="cheatsheets" className="py-20 border-t border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 font-bold text-xs uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            Free Topper Vault
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Rahul's hand-crafted <span className="gradient-text">revision cheat sheets</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            High-yield summary formulas and decision trees used by 1,400+ students. 
            Download for free to prepare for your next exam.
          </p>
        </div>

        {/* Cheat Sheets Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {CHEAT_SHEETS.map((sheet) => {
            const isDownloaded = downloadedMap[sheet.id];
            return (
              <article
                key={sheet.id}
                className="glass-card rounded-3xl p-6 flex flex-col justify-between border border-slate-800/80 hover:border-amber-500/40 transition-all space-y-5"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-amber-500/15 border border-amber-500/30 text-amber-400 flex items-center justify-center mb-4">
                    <FileText className="w-6 h-6" />
                  </div>

                  <span className="text-[11px] uppercase font-bold text-indigo-400 tracking-wider block mb-1">
                    {sheet.subject}
                  </span>
                  <h3 className="text-xl font-bold text-white mb-3">
                    {sheet.title}
                  </h3>

                  <div className="space-y-1.5 bg-slate-950/60 p-3.5 rounded-xl border border-slate-800/80 text-xs">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 block mb-1">
                      Includes Formulas & Templates:
                    </span>
                    {sheet.topics.map((t, i) => (
                      <div key={i} className="flex items-center gap-1.5 text-slate-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
                        <span>{t}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                  <span className="text-xs text-slate-500 font-medium">
                    {sheet.pages} Pages • {sheet.downloads + (isDownloaded ? 1 : 0)} Downloads
                  </span>

                  <button
                    onClick={() => handleDownload(sheet)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                      isDownloaded
                        ? 'bg-emerald-600/90 text-white'
                        : 'bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30'
                    }`}
                  >
                    {isDownloaded ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Downloaded</span>
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4" />
                        <span>Free Download</span>
                      </>
                    )}
                  </button>
                </div>

              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
};
