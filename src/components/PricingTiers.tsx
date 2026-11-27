import React from 'react';
import { Check, Sparkles, Clock, Users, ArrowRight, ShieldCheck } from 'lucide-react';
import { PRICING_TIERS } from '../data/topperData';
import { PricingTier } from '../types';
import { sounds } from '../utils/audio';

interface PricingTiersProps {
  onSelectTier: (tier: PricingTier) => void;
}

export const PricingTiers: React.FC<PricingTiersProps> = ({ onSelectTier }) => {
  return (
    <section id="pricing" className="py-20 border-t border-slate-800/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-bold text-xs uppercase tracking-wider">
            Pocket-Friendly Peer Rates
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Transparent, student-friendly <span className="gradient-text">pricing</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            No expensive coaching center fees. Pay only for the exact time and concepts you need. 
            Backed by a 100% money-back clarity guarantee.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {PRICING_TIERS.map((tier) => (
            <article
              key={tier.id}
              className={`rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 relative ${
                tier.popular
                  ? 'glass-panel border-2 border-indigo-500/80 shadow-2xl shadow-indigo-600/20 lg:-translate-y-2'
                  : 'glass-card border border-slate-800/80 hover:border-slate-700'
              }`}
            >
              {/* Popular badge */}
              {tier.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-indigo-500 to-violet-600 text-white text-[11px] font-black tracking-wider uppercase shadow-md flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-amber-300" />
                  Most Popular
                </div>
              )}

              <div>
                
                {/* Header */}
                <header className="mb-4">
                  <h3 className="text-xl font-bold text-white mb-1">{tier.name}</h3>
                  <p className="text-xs text-slate-400 min-h-[32px]">{tier.tagline}</p>
                </header>

                {/* Price Display */}
                <div className="py-4 border-y border-slate-800/80 my-4">
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl sm:text-4xl font-black text-white">₹{tier.priceInr}</span>
                    <span className="text-sm line-through text-slate-500 font-semibold">₹{tier.originalPriceInr}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-indigo-400 font-semibold mt-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{tier.durationMinutes} Minutes 1-on-1</span>
                  </div>
                </div>

                {/* Features list */}
                <ul className="space-y-2.5 mb-6 text-xs text-slate-300">
                  {tier.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* Best for highlight */}
                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 text-[11px] text-slate-400 mb-6">
                  <strong className="text-slate-200 block mb-0.5">Best For:</strong>
                  {tier.bestFor}
                </div>

              </div>

              {/* Action Button */}
              <footer>
                <button
                  onClick={() => {
                    sounds.playTap();
                    onSelectTier(tier);
                  }}
                  className={`w-full py-3 rounded-xl font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md ${
                    tier.popular
                      ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/30'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white'
                  }`}
                >
                  <span>Select & Book Time</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </footer>

            </article>
          ))}
        </div>

        {/* 100% Satisfaction Guarantee banner */}
        <div className="mt-12 max-w-2xl mx-auto p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center gap-3 text-center">
          <ShieldCheck className="w-6 h-6 text-emerald-400 shrink-0" />
          <p className="text-xs sm:text-sm text-slate-200">
            <strong className="text-emerald-300">100% Clarity Guarantee:</strong> If Rahul doesn’t successfully clear your doubt during the call, you get a full refund instantly.
          </p>
        </div>

      </div>
    </section>
  );
};
