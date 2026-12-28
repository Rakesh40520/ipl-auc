import React, { useRef, useState, useEffect } from 'react';
import { Play, Pause, Volume2, Upload, Music, Sparkles, Flame } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';

interface AudioControllerProps {
  reactiveGlow: boolean;
  onToggleReactiveGlow: () => void;
  volume: number;
  onVolumeChange: (vol: number) => void;
  bassEnergy: number;
}

export const AudioController: React.FC<AudioControllerProps> = ({
  reactiveGlow,
  onToggleReactiveGlow,
  volume,
  onVolumeChange,
  bassEnergy,
}) => {
  const [isPlaying, setIsPlaying] = useState(audioEngine.isPlaying);
  const [trackName, setTrackName] = useState(audioEngine.trackTitle);
  const [currentMode, setCurrentMode] = useState(audioEngine.currentMode);
  const audioInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const checkState = () => {
      setIsPlaying(audioEngine.isPlaying);
      setTrackName(audioEngine.trackTitle);
      setCurrentMode(audioEngine.currentMode);
    };
    const interval = setInterval(checkState, 200);
    return () => clearInterval(interval);
  }, []);

  const handleTogglePlay = () => {
    audioEngine.toggle();
    setIsPlaying(audioEngine.isPlaying);
  };

  const handleCustomAudio = async (file: File) => {
    const title = await audioEngine.loadUserAudioFile(file);
    setTrackName(title);
    setCurrentMode(audioEngine.currentMode);
    audioEngine.play();
    setIsPlaying(true);
  };

  const handleResetHighlight = () => {
    const title = audioEngine.loadDefaultSong();
    setTrackName(title);
    setCurrentMode('default');
  };

  return (
    <div className="fixed bottom-4 inset-x-3 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 z-40 max-w-3xl w-full">
      <div className="gallery-glass rounded-2xl p-3 sm:px-4 sm:py-3 shadow-[0_20px_60px_rgba(0,0,0,0.85)] flex items-center justify-between gap-3 sm:gap-4">
        {/* Play / Pause Button */}
        <button
          onClick={handleTogglePlay}
          aria-label={isPlaying ? 'Pause highlight track' : 'Play highlight track'}
          className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-transform active:scale-95 shadow-lg cursor-pointer ${
            isPlaying
              ? 'bg-gradient-to-br from-amber-400 to-amber-500 text-stone-950 shadow-amber-500/25'
              : 'bg-stone-800 hover:bg-stone-700 text-white'
          }`}
        >
          {isPlaying ? <Pause className="w-5 h-5 fill-stone-950" /> : <Play className="w-5 h-5 fill-white ml-0.5" />}
        </button>

        {/* Track Info + Live Bass Bars */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-mono-catalog text-[10px] uppercase tracking-wider text-amber-400 flex items-center gap-1">
              <Music className="w-3 h-3" />
              {currentMode === 'default' ? 'Main Highlight Cut (0:24 Loop)' : 'Custom Audio'}
            </span>
            {isPlaying && (
              <div className="flex items-end gap-0.5 h-3" aria-hidden="true">
                {[0.5, 0.9, 0.65, 1.0, 0.7].map((mult, idx) => (
                  <span
                    key={idx}
                    className="w-0.5 bg-amber-400 rounded-full transition-all duration-75"
                    style={{ height: `${Math.max(20, Math.min(100, bassEnergy * 110 * mult))}%` }}
                  />
                ))}
              </div>
            )}
          </div>
          <p className="text-xs sm:text-sm font-bold text-stone-100 truncate mt-0.5">
            {trackName}
          </p>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Volume slider (hidden on very small screens) */}
          <div className="hidden md:flex items-center gap-1.5 px-2">
            <Volume2 className="w-3.5 h-3.5 text-stone-400" />
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              aria-label="Audio volume"
              onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
              className="w-20 accent-amber-400 cursor-pointer"
            />
          </div>

          {/* Reactive Glow Toggle */}
          <button
            onClick={onToggleReactiveGlow}
            title="Toggle Beat-Synced Gallery Lighting"
            className={`px-2.5 py-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors ${
              reactiveGlow
                ? 'bg-amber-400/15 text-amber-300 border-amber-400/35'
                : 'bg-stone-900/90 text-stone-400 border-stone-800 hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Beat Glow</span>
          </button>

          {/* Reset to Highlight if Custom Audio is playing */}
          {currentMode !== 'default' && (
            <button
              onClick={handleResetHighlight}
              title="Switch back to Main Highlight Song"
              className="px-2.5 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-amber-300 text-xs font-semibold flex items-center gap-1 cursor-pointer"
            >
              <Flame className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Highlight</span>
            </button>
          )}

          {/* Upload Custom Audio */}
          <button
            onClick={() => audioInputRef.current?.click()}
            title="Load a custom audio track"
            className="px-2.5 py-2 rounded-xl bg-stone-900/90 hover:bg-stone-800 border border-stone-700/80 text-stone-200 text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <Upload className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden sm:inline">Track</span>
          </button>
        </div>
      </div>

      <input
        ref={audioInputRef}
        type="file"
        accept="audio/*"
        className="hidden"
        onChange={(e) => {
          if (e.target.files && e.target.files[0]) {
            handleCustomAudio(e.target.files[0]);
          }
        }}
      />
    </div>
  );
};
