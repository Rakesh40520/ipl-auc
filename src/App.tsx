import React, { useState, useEffect, useRef } from 'react';
import { PhotoSpotlight } from './components/PhotoSpotlight';
import { AudioController } from './components/AudioController';
import { VisualEffects } from './components/VisualEffects';
import { StartScreen } from './components/StartScreen';
import { audioEngine, AudioMetrics } from './utils/audioEngine';
import { getSavedMedia, saveMedia, getSavedConfig, saveConfig, CelebrationConfig } from './utils/storage';
import { Maximize2, Minimize2, Sparkles, Volume2, Shield } from 'lucide-react';
import confetti from 'canvas-confetti';

export function App() {
  const [hasStarted, setHasStarted] = useState(false);
  const initialMedia = getSavedMedia();
  const [mediaUrl, setMediaUrl] = useState<string>(initialMedia.url);
  const [mediaType, setMediaType] = useState<'video' | 'image'>(initialMedia.type);
  const [config, setConfig] = useState<CelebrationConfig>(getSavedConfig());
  const [metrics, setMetrics] = useState<AudioMetrics>({
    bassEnergy: 0,
    midEnergy: 0,
    trebleEnergy: 0,
    overallVolume: 0,
    isBeatHit: false
  });
  const [isFullscreen, setIsFullscreen] = useState(false);

  // References for physics-based screen shake
  const shakeContainerRef = useRef<HTMLDivElement>(null);
  const shakeVelocityRef = useRef({ x: 0, y: 0, rot: 0, scale: 1 });

  // Save config changes to localStorage
  const updateConfig = (newPartial: Partial<CelebrationConfig>) => {
    setConfig((prev) => {
      const updated = { ...prev, ...newPartial };
      saveConfig(updated);
      return updated;
    });
  };

  const handleMediaChange = (newUrl: string, newType: 'video' | 'image') => {
    setMediaUrl(newUrl);
    setMediaType(newType);
    saveMedia(newUrl, newType);
  };

  // 1. GLOBAL CLIPBOARD PASTE (Ctrl+V anywhere to paste photo or video!)
  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      if (!e.clipboardData) return;
      const items = e.clipboardData.items;

      for (let i = 0; i < items.length; i++) {
        if (items[i].type.startsWith('image/')) {
          const file = items[i].getAsFile();
          if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
              const result = event.target?.result as string;
              if (result) {
                handleMediaChange(result, 'image');
                // Celebration confetti on paste
                confetti({
                  particleCount: 50,
                  spread: 80,
                  origin: { y: 0.6 }
                });
              }
            };
            reader.readAsDataURL(file);
          }
          break;
        } else if (items[i].type.startsWith('video/')) {
          const file = items[i].getAsFile();
          if (file) {
            const url = URL.createObjectURL(file);
            handleMediaChange(url, 'video');
            confetti({
              particleCount: 50,
              spread: 80,
              origin: { y: 0.6 }
            });
          }
          break;
        }
      }
    };

    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, []);

  // 2. REAL-TIME AUDIO-REACTIVE SCREEN SHAKE ENGINE
  useEffect(() => {
    let animId: number;

    const updatePhysicsShake = () => {
      animId = requestAnimationFrame(updatePhysicsShake);

      const m = audioEngine.getMetrics();
      setMetrics(m);

      if (!shakeContainerRef.current) return;

      if (config.shakeIntensity === 'off' || !audioEngine.isPlaying) {
        shakeContainerRef.current.style.transform = 'translate3d(0, 0, 0) scale(1) rotate(0deg)';
        return;
      }

      // Intensity multipliers
      const mult = 
        config.shakeIntensity === 'low' ? 6 :
        config.shakeIntensity === 'medium' ? 12 :
        config.shakeIntensity === 'high' ? 22 :
        36; // 'insane'

      const bass = m.bassEnergy;
      const isBeat = m.isBeatHit;

      // Random jitter proportional to bass energy and beat drops
      const intensity = bass * mult * (isBeat ? 1.6 : 1.0);
      const angle = (Math.random() - 0.5) * Math.PI * 2;
      const dx = Math.cos(angle) * intensity;
      const dy = Math.sin(angle) * intensity;
      const rot = (Math.random() - 0.5) * (intensity * 0.12);
      const scale = 1 + (bass * 0.04);

      // Smooth interpolation
      shakeContainerRef.current.style.transform = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0) scale(${scale.toFixed(3)}) rotate(${rot.toFixed(2)}deg)`;
    };

    animId = requestAnimationFrame(updatePhysicsShake);
    return () => cancelAnimationFrame(animId);
  }, [config.shakeIntensity]);

  // Fullscreen toggle
  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  const handleStart = async () => {
    setHasStarted(true);
    await audioEngine.play();
  };

  return (
    <div className="min-h-screen bg-[#030305] text-white overflow-hidden relative select-none">
      
      {/* Visual Effects & Confetti Layer */}
      <VisualEffects
        isBeatHit={metrics.isBeatHit}
        bassEnergy={metrics.bassEnergy}
        confettiEnabled={config.confettiEnabled}
        strobeEnabled={config.strobeEnabled}
        theme={config.theme}
      />

      {/* Main Audio-Reactive Screen Shake Wrapper */}
      <div 
        ref={shakeContainerRef}
        className="min-h-screen flex flex-col justify-between py-4 pb-28 transition-transform ease-out will-change-transform"
      >
        
        {/* Top Celebration Bar */}
        <header className="max-w-6xl mx-auto w-full px-4 flex items-center justify-between z-30">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-black shadow-lg shadow-amber-500/30">
              <Sparkles className="w-5 h-5 fill-slate-950" />
            </div>
            <div>
              <span className="font-extrabold text-sm sm:text-base text-white tracking-tight flex items-center gap-1.5">
                LIVE CELEBRATION
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
              </span>
              <p className="text-[10px] text-slate-400 font-medium">Screen shakes to the beat of the song</p>
            </div>
          </div>

          {/* Top Controls: Fullscreen & Theme */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleFullscreen}
              className="p-2.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-white/10 transition-colors cursor-pointer"
              title="Toggle Fullscreen Celebration"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>
        </header>

        {/* Central Featured Spotlight (Video or Photo) */}
        <main className="flex-1 flex items-center justify-center py-4 z-20">
          <PhotoSpotlight
            mediaUrl={mediaUrl}
            mediaType={mediaType}
            onMediaChange={handleMediaChange}
            bassEnergy={metrics.bassEnergy}
            isBeatHit={metrics.isBeatHit}
            theme={config.theme}
            title={config.title}
            subtitle={config.subtitle}
            onTitleChange={(title) => updateConfig({ title })}
            onSubtitleChange={(subtitle) => updateConfig({ subtitle })}
          />
        </main>

      </div>

      {/* Floating Audio & Shake Controller at the bottom */}
      <AudioController
        shakeIntensity={config.shakeIntensity}
        onShakeIntensityChange={(shakeIntensity) => updateConfig({ shakeIntensity })}
        strobeEnabled={config.strobeEnabled}
        onStrobeToggle={() => updateConfig({ strobeEnabled: !config.strobeEnabled })}
        confettiEnabled={config.confettiEnabled}
        onConfettiToggle={() => updateConfig({ confettiEnabled: !config.confettiEnabled })}
        theme={config.theme}
        onThemeChange={(theme) => updateConfig({ theme })}
        volume={config.volume}
        onVolumeChange={(volume) => {
          updateConfig({ volume });
          audioEngine.setVolume(volume);
        }}
      />

      {/* Start Overlay Screen on Initial Open (satisfies user interaction audio autoplay requirements) */}
      {!hasStarted && (
        <StartScreen
          onStart={handleStart}
          title={config.title}
        />
      )}

    </div>
  );
}

export default App;
