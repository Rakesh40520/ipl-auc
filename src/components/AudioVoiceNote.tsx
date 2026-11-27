import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Volume2, Sparkles, MessageCircle, ArrowRight } from 'lucide-react';
import { sounds } from '../utils/audio';

interface AudioVoiceNoteProps {
  onBookCall: () => void;
}

export const AudioVoiceNote: React.FC<AudioVoiceNoteProps> = ({ onBookCall }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [secondsElapsed, setSecondsElapsed] = useState(0);
  const totalSeconds = 16;
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const voiceScript = 
    "Hey! This is Rahul. In Operating Systems, don't memorize page replacement algorithms as blind formulas. Think of your RAM like a study desk with room for only three books, and secondary storage like a library behind you. When you view memory this way, solving Belady's anomaly in your exam takes 30 seconds. Bring your toughest concept to our session, and we'll decode it together.";

  const togglePlayback = () => {
    sounds.playTap();

    if (isPlaying) {
      // Pause
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setIsPlaying(false);
      if (intervalRef.current) clearInterval(intervalRef.current);
    } else {
      // Play
      setIsPlaying(true);
      sounds.playSelect();

      // Use SpeechSynthesis for real voice if available
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(voiceScript);
        utterance.rate = 1.05;
        utterance.pitch = 1.0;
        
        // Pick an English voice if available
        const voices = window.speechSynthesis.getVoices();
        const naturalVoice = voices.find(v => v.lang.startsWith('en') && (v.name.includes('Natural') || v.name.includes('Google') || v.name.includes('Male')));
        if (naturalVoice) utterance.voice = naturalVoice;

        utterance.onend = () => {
          setIsPlaying(false);
          setProgress(100);
          setSecondsElapsed(totalSeconds);
          if (intervalRef.current) clearInterval(intervalRef.current);
        };

        window.speechSynthesis.speak(utterance);
      }

      // Progress animation
      setSecondsElapsed(0);
      setProgress(0);

      const startTime = Date.now();
      if (intervalRef.current) clearInterval(intervalRef.current);

      intervalRef.current = setInterval(() => {
        const elapsed = (Date.now() - startTime) / 1000;
        if (elapsed >= totalSeconds) {
          setIsPlaying(false);
          setProgress(100);
          setSecondsElapsed(totalSeconds);
          if (intervalRef.current) clearInterval(intervalRef.current);
        } else {
          setSecondsElapsed(Math.floor(elapsed));
          setProgress((elapsed / totalSeconds) * 100);
        }
      }, 100);
    }
  };

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="relative rounded-3xl p-6 sm:p-8 glass-panel-luxury border border-indigo-500/30 overflow-hidden shadow-2xl">
        
        {/* Glow ambient accent */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Avatar and Info */}
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="relative">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-indigo-600 via-indigo-700 to-violet-800 flex items-center justify-center text-white text-2xl font-black shadow-lg shadow-indigo-600/30 border border-indigo-400/40">
                RN
              </div>
              <div className="absolute -bottom-1.5 -right-1.5 w-6 h-6 rounded-full bg-emerald-500 border-2 border-slate-950 flex items-center justify-center">
                <Volume2 className="w-3.5 h-3.5 text-slate-950" />
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">
                  Interactive Audio Sample
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-500/20 text-indigo-300">
                  15s Voice Note
                </span>
              </div>
              <h4 className="text-lg font-bold text-white">
                Hear Rahul explain Virtual Memory in 15 seconds
              </h4>
              <p className="text-xs text-slate-400">
                No textbook jargon. Just high-clarity mental models.
              </p>
            </div>
          </div>

          {/* Equalizer Waveform & Playback Button */}
          <div className="flex items-center gap-5 w-full md:w-auto justify-center">
            
            {/* Play Button */}
            <button
              onClick={togglePlayback}
              className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white transition-all shadow-xl cursor-pointer ${
                isPlaying
                  ? 'bg-amber-500 text-slate-950 shadow-amber-500/40 scale-105'
                  : 'bg-indigo-600 hover:bg-indigo-500 shadow-indigo-600/40 hover:scale-105 active:scale-95'
              }`}
            >
              {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 fill-white ml-0.5" />}
            </button>

            {/* Live Equalizer Waveform Visualizer */}
            <div className="flex items-center gap-1.5 h-10 px-4 py-2 rounded-2xl bg-slate-950/80 border border-slate-800">
              <span className={`w-1.5 rounded-full bg-indigo-400 transition-all ${isPlaying ? 'bar-1' : 'h-2'}`} />
              <span className={`w-1.5 rounded-full bg-violet-400 transition-all ${isPlaying ? 'bar-2' : 'h-4'}`} />
              <span className={`w-1.5 rounded-full bg-indigo-400 transition-all ${isPlaying ? 'bar-3' : 'h-6'}`} />
              <span className={`w-1.5 rounded-full bg-emerald-400 transition-all ${isPlaying ? 'bar-4' : 'h-3'}`} />
              <span className={`w-1.5 rounded-full bg-indigo-400 transition-all ${isPlaying ? 'bar-5' : 'h-5'}`} />
              <span className={`w-1.5 rounded-full bg-violet-400 transition-all ${isPlaying ? 'bar-6' : 'h-7'}`} />
              <span className={`w-1.5 rounded-full bg-indigo-400 transition-all ${isPlaying ? 'bar-7' : 'h-4'}`} />
              <span className={`w-1.5 rounded-full bg-indigo-400 transition-all ${isPlaying ? 'bar-8' : 'h-2'}`} />
              
              <span className="font-mono text-xs text-slate-400 ml-2 font-bold w-12 text-right">
                0:{secondsElapsed < 10 ? `0${secondsElapsed}` : secondsElapsed}
              </span>
            </div>

            {/* Quick Book Button */}
            <button
              onClick={() => {
                sounds.playTap();
                onBookCall();
              }}
              className="hidden sm:flex items-center gap-2 px-5 py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-bold text-xs cursor-pointer hover:border-indigo-500/50 transition-colors"
            >
              <span>Book Session</span>
              <ArrowRight className="w-3.5 h-3.5 text-indigo-400" />
            </button>

          </div>

        </div>

        {/* Real-time Subtitle Scroller if playing */}
        {isPlaying && (
          <div className="mt-4 pt-3 border-t border-slate-800/80 text-xs text-indigo-200/90 font-medium italic animate-fade-in text-center">
            "{voiceScript}"
          </div>
        )}

      </div>
    </div>
  );
};
