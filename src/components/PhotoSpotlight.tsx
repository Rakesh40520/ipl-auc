import React, { useRef, useState } from 'react';
import { Upload, Sparkles, Crown, Image as ImageIcon, Link as LinkIcon, RotateCcw, Check, Flame } from 'lucide-react';
import { DEFAULT_PHOTO } from '../utils/storage';

interface PhotoSpotlightProps {
  photoUrl: string;
  onPhotoChange: (newUrl: string) => void;
  bassEnergy: number;
  isBeatHit: boolean;
  theme: 'gold' | 'neon' | 'cyber' | 'fire';
  title: string;
  subtitle: string;
  onTitleChange: (newTitle: string) => void;
  onSubtitleChange: (newSubtitle: string) => void;
}

export const PhotoSpotlight: React.FC<PhotoSpotlightProps> = ({
  photoUrl,
  onPhotoChange,
  bassEnergy,
  isBeatHit,
  theme,
  title,
  subtitle,
  onTitleChange,
  onSubtitleChange
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  const [showToast, setShowToast] = useState(false);

  // File upload handler
  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('Please upload an image file (PNG, JPG, WebP, GIF)');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      if (result) {
        onPhotoChange(result);
        triggerToast("🎉 Photo updated & saved!");
      }
    };
    reader.readAsDataURL(file);
  };

  const triggerToast = (msg: string) => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2500);
  };

  // Drag and drop handlers
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  // URL prompt
  const handleUrlPrompt = () => {
    const url = prompt('Paste direct Image URL (e.g. https://...):', photoUrl);
    if (url && url.trim()) {
      onPhotoChange(url.trim());
      triggerToast("🎉 Photo updated from URL!");
    }
  };

  // Reset to default
  const handleReset = () => {
    onPhotoChange(DEFAULT_PHOTO);
    triggerToast("Reset to default celebration photo");
  };

  // Theme-specific glow & border classes
  const getThemeStyles = () => {
    switch (theme) {
      case 'gold':
        return {
          border: 'border-amber-400/80',
          glow: 'shadow-[0_0_50px_rgba(245,158,11,0.5)]',
          badge: 'bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600 text-slate-950',
          titleColor: 'from-amber-200 via-yellow-300 to-amber-500'
        };
      case 'neon':
        return {
          border: 'border-fuchsia-500',
          glow: 'shadow-[0_0_50px_rgba(236,72,153,0.5)]',
          badge: 'bg-gradient-to-r from-pink-500 via-fuchsia-500 to-indigo-600 text-white',
          titleColor: 'from-pink-300 via-fuchsia-400 to-indigo-400'
        };
      case 'cyber':
        return {
          border: 'border-cyan-400',
          glow: 'shadow-[0_0_50px_rgba(6,182,212,0.5)]',
          badge: 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-black',
          titleColor: 'from-cyan-300 via-teal-300 to-blue-400'
        };
      case 'fire':
        return {
          border: 'border-rose-500',
          glow: 'shadow-[0_0_50px_rgba(244,63,94,0.6)]',
          badge: 'bg-gradient-to-r from-red-600 via-orange-500 to-yellow-500 text-white',
          titleColor: 'from-rose-400 via-orange-400 to-yellow-300'
        };
    }
  };

  const themeStyle = getThemeStyles();

  // Dynamic bass scale factor for the photo frame
  const bassScale = 1 + (bassEnergy * 0.08);

  return (
    <div className="relative flex flex-col items-center justify-center text-center my-6 max-w-4xl mx-auto px-4">
      
      {/* Toast alert */}
      {showToast && (
        <div className="fixed top-20 z-50 px-5 py-2.5 rounded-full bg-emerald-500 text-slate-950 font-black text-xs shadow-2xl flex items-center gap-2 animate-bounce">
          <Check className="w-4 h-4" />
          <span>Photo updated & saved!</span>
        </div>
      )}

      {/* Floating Crown above the frame */}
      <div 
        className="mb-2 relative transition-transform duration-100 ease-out"
        style={{ transform: `scale(${isBeatHit ? 1.25 : 1.0})` }}
      >
        <div className="p-3 rounded-full bg-gradient-to-b from-amber-400 to-amber-600 text-slate-950 shadow-2xl shadow-amber-500/50 flex items-center justify-center">
          <Crown className="w-8 h-8 fill-slate-950 animate-bounce" />
        </div>
      </div>

      {/* Editable Celebration Titles */}
      <div className="mb-6 space-y-2 max-w-2xl">
        {isEditingTitle ? (
          <div className="flex flex-col gap-2 bg-slate-900/90 p-4 rounded-2xl border border-slate-700">
            <input
              type="text"
              value={title}
              onChange={(e) => onTitleChange(e.target.value)}
              className="text-2xl sm:text-4xl font-black bg-transparent text-center border-b border-indigo-500 focus:outline-none text-white font-display"
              placeholder="e.g. CONGRATULATIONS!"
              autoFocus
            />
            <input
              type="text"
              value={subtitle}
              onChange={(e) => onSubtitleChange(e.target.value)}
              className="text-xs sm:text-sm text-slate-300 bg-transparent text-center border-b border-slate-700 focus:outline-none"
              placeholder="e.g. The Champion Has Arrived"
            />
            <button
              onClick={() => setIsEditingTitle(false)}
              className="mt-2 px-4 py-1.5 rounded-lg bg-emerald-600 text-white font-bold text-xs mx-auto cursor-pointer"
            >
              Done Editing
            </button>
          </div>
        ) : (
          <div 
            onClick={() => setIsEditingTitle(true)}
            title="Click to edit celebration message"
            className="cursor-pointer group select-none"
          >
            <h1 
              className={`text-4xl sm:text-6xl md:text-7xl font-black tracking-tight font-display bg-gradient-to-r ${themeStyle.titleColor} bg-clip-text text-transparent drop-shadow-lg transition-transform duration-75`}
              style={{ transform: `scale(${1 + (bassEnergy * 0.05)})` }}
            >
              {title}
            </h1>
            <p className="text-xs sm:text-base text-slate-300 font-semibold mt-1 tracking-wide group-hover:text-amber-300 transition-colors">
              {subtitle} <span className="text-[10px] opacity-60 ml-1">✏️ (click to edit)</span>
            </p>
          </div>
        )}
      </div>

      {/* THE FEATURED PHOTO FRAME (Audio-reactive scale & glow) */}
      <div 
        onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={handleDrop}
        className={`relative group rounded-3xl p-3 border-4 transition-all duration-75 ease-out ${themeStyle.border} ${themeStyle.glow} ${
          isDragOver ? 'scale-105 border-emerald-400' : ''
        }`}
        style={{
          transform: `scale(${bassScale}) rotate(${isBeatHit ? (Math.random() * 2 - 1) * 2 : 0}deg)`,
          boxShadow: isBeatHit 
            ? '0 0 80px rgba(255, 215, 0, 0.8), 0 0 120px rgba(255, 0, 128, 0.6)' 
            : undefined
        }}
      >
        {/* Pulsating Beat Ring behind photo */}
        <div 
          className="absolute -inset-4 rounded-3xl opacity-60 blur-xl pointer-events-none transition-all duration-100"
          style={{
            background: `radial-gradient(circle, ${isBeatHit ? '#ffffff' : '#6366f1'} 0%, transparent 70%)`,
            transform: `scale(${1 + (bassEnergy * 0.35)})`
          }}
        />

        {/* The Photo Container */}
        <div className="relative w-72 sm:w-96 md:w-[460px] aspect-[4/5] rounded-2xl overflow-hidden bg-slate-950 shadow-2xl">
          <img
            src={photoUrl}
            alt="Celebration Spotlight"
            className="w-full h-full object-cover object-top sm:object-center transition-transform duration-300 group-hover:scale-105 select-none"
            onError={() => onPhotoChange(DEFAULT_PHOTO)}
          />

          {/* Golden VIP Corner Badges */}
          <div className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-black shadow-lg ${themeStyle.badge}`}>
            ★ VIP CELEBRATION ★
          </div>

          <div className="absolute top-3 right-3 p-1.5 rounded-full bg-black/60 backdrop-blur-md text-amber-400 border border-white/20">
            <Sparkles className="w-5 h-5" />
          </div>

          {/* Bottom Overlay Pill on Photo */}
          <div className="absolute bottom-4 inset-x-4 p-3 rounded-2xl bg-black/75 backdrop-blur-md border border-white/15 text-left flex items-center justify-between">
            <div>
              <span className="text-[10px] uppercase font-bold text-amber-400 block tracking-wider">
                Honoree Of The Day
              </span>
              <span className="text-sm font-extrabold text-white block truncate">
                {title}
              </span>
            </div>
            <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center font-bold text-xs border border-amber-500/30">
              #1
            </div>
          </div>
        </div>

      </div>

      {/* Helper Bar: Paste Photo or Upload Actions */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs">
        
        {/* Paste instruction badge */}
        <div className="px-3.5 py-1.5 rounded-xl bg-slate-900/90 border border-indigo-500/40 text-slate-300 flex items-center gap-1.5 shadow">
          <span className="px-1.5 py-0.5 rounded bg-indigo-600 text-white font-mono font-bold text-[10px]">
            Ctrl + V
          </span>
          <span className="font-semibold">Press Ctrl+V anywhere to paste your photo!</span>
        </div>

        {/* Upload file button */}
        <button
          onClick={() => fileInputRef.current?.click()}
          className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-bold flex items-center gap-2 cursor-pointer transition-colors shadow-sm"
        >
          <Upload className="w-4 h-4 text-indigo-400" />
          <span>Upload File</span>
        </button>

        {/* Paste URL */}
        <button
          onClick={handleUrlPrompt}
          className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white font-semibold flex items-center gap-1.5 cursor-pointer transition-colors"
        >
          <LinkIcon className="w-3.5 h-3.5 text-slate-400" />
          <span>Image Link</span>
        </button>

        {/* Reset */}
        <button
          onClick={handleReset}
          title="Reset to default celebratory trophy photo"
          className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-400 hover:text-white cursor-pointer transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
        </button>

        {/* Hidden File Input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            if (e.target.files && e.target.files[0]) {
              handleFile(e.target.files[0]);
            }
          }}
        />
      </div>

    </div>
  );
};
