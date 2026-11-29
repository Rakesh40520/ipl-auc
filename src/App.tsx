import React, { useState, useEffect, useRef } from 'react';
import { PhotoSpotlight } from './components/PhotoSpotlight';
import { AudioController } from './components/AudioController';
import { VisualEffects } from './components/VisualEffects';
import { StartScreen } from './components/StartScreen';
import { audioEngine, AudioMetrics } from './utils/audioEngine';
import { getSavedVideo, saveVideo, getSavedConfig, saveConfig, CelebrationConfig } from './utils/storage';
import { Maximize2, Minimize2, Sparkles, Volume2, Shield } from 'lucide-react';
import confetti from 'canvas-confetti';

export function App() {
  const [hasStarted, setHasStarted] = useState(false);
  const [mediaUrl, setMediaUrl] = useState<string>(getSavedVideo());
  const [config, setConfig] = useState<CelebrationConfig>(getSavedConfig());
  const [metrics, setMetrics] = useState<AudioMetrics>({
    bassEnergy: 0,
    midEnergy: 0,
    trebleEnergy: 0,
    overallVolume: 0,
    isBeatHit: false
  });
  const [isFullscreen, setIsFullscreen] = useState(false);

  // References for physics-based smooth screen groove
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

  const handleMediaChange = (newUrl: string) => {
    setMediaUrl(newUrl);
    saveVideo(newUrl);
  };

  // 1. GLOBAL CLIPBOARD PASTE (Strictly video only)
  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      if (!e.clipboardData) return;
      const items = e.clipboardData.items;

      for (let i = 0; i < items.length; i++) {
        if (items[i].type.startsWith('video/')) {
          const file = items[i].getAsFile();
          if (file) {
            const url = URL.createObjectURL(file);
            handleMediaChange(url);
            confetti({
              particleCount: 40,
              spread: 70,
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

  // 2. REAL-TIME GENTLE AUDIO-REACTIVE SCREEN GROOVE ENGINE (Optimized for max video frame rate)
  useEffect(() => {
    let animId: number;
    let lastStateUpdate = 0;

    const updatePhysicsShake = () => {
      animId = requestAnimationFrame(updatePhysicsShake);

      const m = audioEngine.getMetrics();
      const now = performance.now();

      // Throttle React state re-renders to 30fps or on beat drops to preserve max video decoding FPS
      if (now - lastStateUpdate > 33 || m.isBeatHit) {
        lastStateUpdate = now;
        setMetrics(m);
      }

      if (!shakeContainerRef.current) return;

      if (config.shakeIntensity === 'off' || !audioEngine.isPlaying) {
        shakeVelocityRef.current.x += (0 - shakeVelocityRef.current.x) * 0.2;
        shakeVelocityRef.current.y += (0 - shakeVelocityRef.current.y) * 0.2;
        shakeVelocityRef.current.rot += (0 - shakeVelocityRef.current.rot) * 0.2;
        shakeVelocityRef.current.scale += (1 - shakeVelocityRef.current.scale) * 0.2;
        shakeContainerRef.current.style.transform = `translate3d(${shakeVelocityRef.current.x.toFixed(2)}px, ${shakeVelocityRef.current.y.toFixed(2)}px, 0) scale(${shakeVelocityRef.current.scale.toFixed(3)}) rotate(${shakeVelocityRef.current.rot.toFixed(2)}deg)`;
        return;
      }

      // Reduced, smooth intensity multipliers
      const mult = 
        config.shakeIntensity === 'low' ? 1.8 :
        config.shakeIntensity === 'medium' ? 3.5 :
        config.shakeIntensity === 'high' ? 6.0 :
        9.0; // 'insane'

      const bass = m.bassEnergy;
      const isBeat = m.isBeatHit;

      // Gentle groove proportional to bass energy
      const intensity = bass * mult * (isBeat ? 1.3 : 1.0);
      const angle = (Math.random() - 0.5) * Math.PI * 2;
      const targetDx = Math.cos(angle) * intensity;
      const targetDy = Math.sin(angle) * intensity;
      const targetRot = (Math.random() - 0.5) * (intensity * 0.04);
      const targetScale = 1 + (bass * 0.015);

      // Smooth damping interpolation (prevents violent teleporting jitter)
      shakeVelocityRef.current.x += (targetDx - shakeVelocityRef.current.x) * 0.25;
      shakeVelocityRef.current.y += (targetDy - shakeVelocityRef.current.y) * 0.25;
      shakeVelocityRef.current.rot += (targetRot - shakeVelocityRef.current.rot) * 0.25;
      shakeVelocityRef.current.scale += (targetScale - shakeVelocityRef.current.scale) * 0.25;

      shakeContainerRef.current.style.transform = `translate3d(${shakeVelocityRef.current.x.toFixed(2)}px, ${shakeVelocityRef.current.y.toFixed(2)}px, 0) scale(${shakeVelocityRef.current.scale.toFixed(3)}) rotate(${shakeVelocityRef.current.rot.toFixed(2)}deg)`;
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
              <p className="text-[10px] text-slate-400 font-medium">Screen grooves smoothly to the bass</p>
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

        {/* Central Featured Live Video Spotlight */}
        <main className="flex-1 flex items-center justify-center py-4 z-20">
          <PhotoSpotlight
            mediaUrl={mediaUrl}
            onMediaChange={(url) => handleMediaChange(url)}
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
