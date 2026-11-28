import React, { useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { audioEngine } from '../utils/audioEngine';

interface VisualEffectsProps {
  isBeatHit: boolean;
  bassEnergy: number;
  confettiEnabled: boolean;
  strobeEnabled: boolean;
  theme: 'gold' | 'neon' | 'cyber' | 'fire';
}

export const VisualEffects: React.FC<VisualEffectsProps> = ({
  isBeatHit,
  bassEnergy,
  confettiEnabled,
  strobeEnabled,
  theme
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Trigger confetti burst on significant beat drops
  useEffect(() => {
    if (isBeatHit && confettiEnabled) {
      const colors = theme === 'gold' 
        ? ['#f59e0b', '#fbbf24', '#ffffff', '#d97706']
        : theme === 'neon'
        ? ['#ec4899', '#8b5cf6', '#06b6d4', '#ffffff']
        : theme === 'cyber'
        ? ['#06b6d4', '#3b82f6', '#10b981', '#ffffff']
        : ['#ef4444', '#f97316', '#eab308', '#ffffff'];

      confetti({
        particleCount: 28,
        spread: 60,
        origin: { x: Math.random() * 0.4 + 0.3, y: 0.6 },
        colors,
        disableForReducedMotion: true
      });
    }
  }, [isBeatHit, confettiEnabled, theme]);

  // Periodic celebration streamers
  useEffect(() => {
    if (!confettiEnabled) return;
    const interval = setInterval(() => {
      confetti({
        particleCount: 15,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#f59e0b', '#ec4899', '#6366f1']
      });
      confetti({
        particleCount: 15,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#10b981', '#3b82f6', '#f59e0b']
      });
    }, 4500);

    return () => clearInterval(interval);
  }, [confettiEnabled]);

  // Draw real-time audio visualizer frequency bars at bottom of screen
  useEffect(() => {
    let animId: number;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const render = () => {
      animId = requestAnimationFrame(render);
      const data = audioEngine.getFrequencyData();
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const numBars = 48;
      const barWidth = canvas.width / numBars;

      for (let i = 0; i < numBars; i++) {
        const val = data[i] || 0;
        const barHeight = (val / 255) * canvas.height * 0.85;

        const hue = (i / numBars) * 120 + 200; // Gradient from blue to amber
        ctx.fillStyle = `hsla(${hue}, 90%, 60%, 0.4)`;
        ctx.fillRect(i * barWidth, canvas.height - barHeight, barWidth - 2, barHeight);
      }
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none -z-1 overflow-hidden">
      
      {/* Beat Strobe Flash Overlay */}
      {strobeEnabled && isBeatHit && (
        <div 
          className="fixed inset-0 bg-white/20 transition-opacity duration-75 pointer-events-none"
          style={{ opacity: Math.min(0.35, bassEnergy * 0.5) }}
        />
      )}

      {/* Real-time Frequency Spectrum Visualizer along the bottom */}
      <canvas
        ref={canvasRef}
        width={800}
        height={100}
        className="fixed bottom-0 inset-x-0 w-full h-24 opacity-30 pointer-events-none"
      />

      {/* Ambient Pulsing Glow Orbs in Corners */}
      <div 
        className="fixed top-0 left-0 w-96 h-96 rounded-full blur-[120px] pointer-events-none transition-all duration-100"
        style={{
          background: theme === 'gold' ? '#f59e0b' : '#ec4899',
          opacity: 0.15 + (bassEnergy * 0.25),
          transform: `scale(${1 + (bassEnergy * 0.3)})`
        }}
      />

      <div 
        className="fixed bottom-0 right-0 w-96 h-96 rounded-full blur-[120px] pointer-events-none transition-all duration-100"
        style={{
          background: theme === 'gold' ? '#6366f1' : '#06b6d4',
          opacity: 0.15 + (bassEnergy * 0.25),
          transform: `scale(${1 + (bassEnergy * 0.3)})`
        }}
      />

    </div>
  );
};
