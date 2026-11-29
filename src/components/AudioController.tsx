import React, { useRef, useState, useEffect } from 'react';
import { Play, Pause, Volume2, Upload, Music, Zap, Sliders, Sparkles, RefreshCw, Flame } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';

interface AudioControllerProps {
  shakeIntensity: 'off' | 'low' | 'medium' | 'high' | 'insane';
  onShakeIntensityChange: (val: 'off' | 'low' | 'medium' | 'high' | 'insane') => void;
  strobeEnabled: boolean;
  onStrobeToggle: () => void;
  confettiEnabled: boolean;
  onConfettiToggle: () => void;
  theme: 'gold' | 'neon' | 'cyber' | 'fire';
  onThemeChange: (t: 'gold' | 'neon' | 'cyber' | 'fire') => void;
  volume: number;
  onVolumeChange: (vol: number) => void;
}

export const AudioController: React.FC<AudioControllerProps> = ({
  shakeIntensity,
  onShakeIntensityChange,
  strobeEnabled,
  onStrobeToggle,
  confettiEnabled,
  onConfettiToggle,
  theme,
  onThemeChange,
  volume,
  onVolumeChange
}) => {
  const [isPlaying, setIsPlaying] = useState(audioEngine.isPlaying);
  const [trackName, setTrackName] = useState(audioEngine.trackTitle);
  const [currentMode, setCurrentMode] = useState(audioEngine.currentMode);
  const [showSettings, setShowSettings] = useState(false);
  const audioInputRef = useRef<HTMLInputElement>(null);

  // Sync play state & track title
  useEffect(() => {
    const checkState = () => {
      setIsPlaying(audioEngine.isPlaying);
      setTrackName(audioEngine.trackTitle);
      setCurrentMode(audioEngine.currentMode);
    };
    const interval = setInterval(checkState, 200);
    return () => clearInterval(interval);
  }, []);

  const handleTogglePlay = async () => {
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

  const handleSelectDefaultSong = () => {
    const title = audioEngine.loadDefaultSong();
    setTrackName(title);
    setCurrentMode('default');
  };

  const handleSelectSynth = () => {
    const title = audioEngine.useBuiltInAnthem();
    setTrackName(title);
    setCurrentMode('synth');
  };

  return (
    <div className="fixed bottom-4 inset-x-3 sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2 z-40 max-w-3xl w-full">
      
      {/* Expanded Settings Drawer */}
      {showSettings && (
        <div className="mb-3 p-5 rounded-3xl party-glass border border-white/20 shadow-2xl backdrop-blur-2xl space-y-4 animate-fade-in text-xs">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <span className="font-extrabold text-sm text-white flex items-center gap-2">
              <Sliders className="w-4 h-4 text-amber-400" />
              Party & Audio-Reactive Controls
            </span>
            <button
              onClick={() => setShowSettings(false)}
              className="text-slate-400 hover:text-white font-bold cursor-pointer"
            >
              ✕ Close
            </button>
          </div>

          {/* Sound / Music Track Picker */}
          <div className="space-y-1.5">
            <label className="font-bold text-slate-300 block uppercase tracking-wider text-[11px]">
              Active Celebration Music:
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <button
                onClick={handleSelectDefaultSong}
                className={`p-2.5 rounded-xl border text-left flex items-center gap-2.5 transition-all cursor-pointer ${
                  currentMode === 'default'
                    ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-md font-black'
                    : 'bg-slate-900/90 border-slate-800 text-slate-300 hover:text-white'
                }`}
              >
                <Flame className={`w-4 h-4 shrink-0 ${currentMode === 'default' ? 'text-slate-950' : 'text-amber-400'}`} />
                <div className="min-w-0">
                  <div className="text-[11px] font-bold truncate">Default Phonk</div>
                  <div className="text-[9px] opacity-75 truncate">MONTAGEM ALQUIMIA</div>
                </div>
              </button>

              <button
                onClick={() => audioInputRef.current?.click()}
                className={`p-2.5 rounded-xl border text-left flex items-center gap-2.5 transition-all cursor-pointer ${
                  currentMode === 'custom'
                    ? 'bg-indigo-600 text-white border-indigo-400 shadow-md font-bold'
                    : 'bg-slate-900/90 border-slate-800 text-slate-300 hover:text-white'
                }`}
              >
                <Upload className="w-4 h-4 text-indigo-400 shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] font-bold truncate">Custom Song</div>
                  <div className="text-[9px] opacity-75 truncate">Upload MP3 / Audio</div>
                </div>
              </button>

              <button
                onClick={handleSelectSynth}
                className={`p-2.5 rounded-xl border text-left flex items-center gap-2.5 transition-all cursor-pointer ${
                  currentMode === 'synth'
                    ? 'bg-emerald-600 text-white border-emerald-400 shadow-md font-bold'
                    : 'bg-slate-900/90 border-slate-800 text-slate-300 hover:text-white'
                }`}
              >
                <Music className="w-4 h-4 text-emerald-400 shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] font-bold truncate">Synthesizer Drop</div>
                  <div className="text-[9px] opacity-75 truncate">Live 808 EDM Beat</div>
                </div>
              </button>
            </div>
          </div>

          {/* Shake Intensity Selector */}
          <div className="space-y-1.5">
            <label className="font-bold text-slate-300 block uppercase tracking-wider text-[11px]">
              Screen Shake Intensity (Driven by Real Song Bass):
            </label>
            <div className="grid grid-cols-5 gap-1.5 font-bold">
              {[
                { id: 'off', label: 'Off' },
                { id: 'low', label: 'Mild' },
                { id: 'medium', label: 'Club' },
                { id: 'high', label: 'HEAVY' },
                { id: 'insane', label: 'INSANE 💥' },
              ].map((s) => (
                <button
                  key={s.id}
                  onClick={() => onShakeIntensityChange(s.id as typeof shakeIntensity)}
                  className={`py-2 px-1 rounded-xl text-center border transition-all cursor-pointer truncate ${
                    shakeIntensity === s.id
                      ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-md font-black'
                      : 'bg-slate-900/90 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {/* Theme & Visual Preset */}
          <div className="space-y-1.5">
            <label className="font-bold text-slate-300 block uppercase tracking-wider text-[11px]">
              Celebration Theme Lighting:
            </label>
            <div className="grid grid-cols-4 gap-2 font-bold">
              {[
                { id: 'gold', label: '👑 Gold Gala' },
                { id: 'neon', label: '💖 Neon Party' },
                { id: 'cyber', label: '⚡ Cyber Blue' },
                { id: 'fire', label: '🔥 Fire Inferno' },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => onThemeChange(t.id as typeof theme)}
                  className={`py-2 rounded-xl border text-center transition-all cursor-pointer truncate ${
                    theme === t.id
                      ? 'bg-indigo-600 text-white border-indigo-400 shadow'
                      : 'bg-slate-900/90 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Volume Slider & Quick Toggles */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
            <div className="flex items-center gap-3">
              <button
                onClick={onStrobeToggle}
                className={`px-3 py-1.5 rounded-xl border font-bold flex items-center gap-1.5 cursor-pointer ${
                  strobeEnabled
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                    : 'bg-slate-900 border-slate-800 text-slate-500'
                }`}
              >
                <Zap className="w-3.5 h-3.5" />
                <span>Strobe Flash: {strobeEnabled ? 'ON' : 'OFF'}</span>
              </button>

              <button
                onClick={onConfettiToggle}
                className={`px-3 py-1.5 rounded-xl border font-bold flex items-center gap-1.5 cursor-pointer ${
                  confettiEnabled
                    ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                    : 'bg-slate-900 border-slate-800 text-slate-500'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Confetti Cannon: {confettiEnabled ? 'ON' : 'OFF'}</span>
              </button>
            </div>

            {/* Volume */}
            <div className="flex items-center gap-2">
              <Volume2 className="w-4 h-4 text-slate-400" />
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={volume}
                onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
                className="w-24 accent-amber-500 cursor-pointer"
              />
            </div>
          </div>
        </div>
      )}

      {/* Main Bottom Bar */}
      <div className="party-glass rounded-2xl p-3 sm:p-4 border border-white/20 shadow-2xl flex items-center justify-between gap-3 sm:gap-4">
        
        {/* Play/Pause Button */}
        <button
          onClick={handleTogglePlay}
          className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform active:scale-95 shadow-lg cursor-pointer ${
            isPlaying
              ? 'bg-amber-500 text-slate-950 shadow-amber-500/40'
              : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/40'
          }`}
          title={isPlaying ? "Pause Song" : "Play Celebration Song"}
        >
          {isPlaying ? <Pause className="w-6 h-6 fill-slate-950" /> : <Play className="w-6 h-6 fill-white ml-0.5" />}
        </button>

        {/* Current Track & Audio Status */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-[10px] uppercase font-bold tracking-wider text-amber-400 flex items-center gap-1">
              <Music className="w-3 h-3" />
              {currentMode === 'default'
                ? 'Default Phonk Song'
                : currentMode === 'custom'
                ? 'Custom Uploaded Song'
                : 'Synthesizer Beat'}
            </span>
            <span className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-emerald-400 animate-ping' : 'bg-slate-600'}`} />
          </div>
          <p className="text-xs sm:text-sm font-extrabold text-white truncate">
            {trackName}
          </p>
        </div>

        {/* Action Buttons: Upload Music & Settings */}
        <div className="flex items-center gap-2 shrink-0">
          
          {/* Upload Custom Music Button */}
          <button
            onClick={() => audioInputRef.current?.click()}
            className="px-3.5 py-2.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow-sm hover:border-indigo-400/50 transition-colors"
            title="Upload your MP3, WAV or song to shake screen to"
          >
            <Upload className="w-4 h-4 text-indigo-400" />
            <span className="hidden sm:inline">Upload Song</span>
          </button>

          {/* Settings / Controls Toggle */}
          <button
            onClick={() => setShowSettings(!showSettings)}
            className={`p-2.5 rounded-xl border transition-colors cursor-pointer ${
              showSettings
                ? 'bg-amber-500 text-slate-950 border-amber-400'
                : 'bg-slate-900/90 hover:bg-slate-800 text-slate-300 border-slate-700/80'
            }`}
            title="Party Settings, Track Choice & Shake Intensity"
          >
            <Sliders className="w-4 h-4" />
          </button>

        </div>

      </div>

      {/* Hidden file input for custom audio */}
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
