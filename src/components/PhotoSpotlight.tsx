import React, { useRef, useState, useEffect } from 'react';
import { Upload, Sparkles, Crown, Image as ImageIcon, Video as VideoIcon, Volume2, VolumeX, RotateCcw, Check, Flame } from 'lucide-react';
import { DEFAULT_MEDIA_URL, DEFAULT_MEDIA_TYPE, DEFAULT_PHOTO } from '../utils/storage';

interface PhotoSpotlightProps {
  mediaUrl: string;
  mediaType: 'video' | 'image';
  onMediaChange: (newUrl: string, newType: 'video' | 'image') => void;
  bassEnergy: number;
  isBeatHit: boolean;
  theme: 'gold' | 'neon' | 'cyber' | 'fire';
  title: string;
  subtitle: string;
  onTitleChange: (newTitle: string) => void;
  onSubtitleChange: (newSubtitle: string) => void;
}

export const PhotoSpotlight: React.FC<PhotoSpotlightProps> = ({
  mediaUrl,
  mediaType,
  onMediaChange,
  bassEnergy,
  isBeatHit,
  theme,
  title,
  subtitle,
  onTitleChange,
  onSubtitleChange
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [isVideoMuted, setIsVideoMuted] = useState(true);

  const isVideo = mediaType === 'video' || mediaUrl.endsWith('.mp4') || mediaUrl.endsWith('.webm') || mediaUrl.startsWith('data:video/');

  // Autoplay video smoothly on mount or change
  useEffect(() => {
    if (isVideo && videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, [mediaUrl, isVideo]);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2500);
  };

  // File upload handler (supports both videos and images)
  const handleFile = (file: File) => {
    if (file.type.startsWith('video/')) {
      const url = URL.createObjectURL(file);
      onMediaChange(url, 'video');
      triggerToast("🎬 Video uploaded & set in spotlight!");
    } else if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        if (result) {
          onMediaChange(result, 'image');
          triggerToast("🎉 Photo updated & saved!");
        }
      };
      reader.readAsDataURL(file);
    } else {
      alert('Please upload a video (MP4, WebM) or image (PNG, JPG, WebP)');
    }
  };

  // Drag and drop handlers
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  // Switch to Default Celebration Video
  const handleSelectDefaultVideo = () => {
    onMediaChange(DEFAULT_MEDIA_URL, 'video');
    triggerToast("🎬 Celebration Video active!");
  };

  // Switch to Default Honoree Photo
  const handleSelectDefaultPhoto = () => {
    onMediaChange(DEFAULT_PHOTO, 'image');
    triggerToast("📸 Honoree Photo active!");
  };

  // Toggle Video Sound
  const toggleVideoSound = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (videoRef.current) {
      const newMuted = !videoRef.current.muted;
      videoRef.current.muted = newMuted;
      setIsVideoMuted(newMuted);
      triggerToast(newMuted ? "Video muted (Phonk song active)" : "Video audio unmuted!");
    }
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

  // Dynamic bass scale factor for the spotlight frame
  const bassScale = 1 + (bassEnergy * 0.08);

  return (
    <div className="relative flex flex-col items-center justify-center text-center my-4 max-w-4xl mx-auto px-4">
      
      {/* Toast alert */}
      {showToast && (
        <div className="fixed top-20 z-50 px-5 py-2.5 rounded-full bg-emerald-500 text-slate-950 font-black text-xs shadow-2xl flex items-center gap-2 animate-bounce">
          <Check className="w-4 h-4" />
          <span>{toastMessage}</span>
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
      <div className="mb-4 space-y-1.5 max-w-2xl">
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

      {/* THE FEATURED SPOTLIGHT FRAME (Audio-reactive scale & glow) */}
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
        {/* Pulsating Beat Ring behind spotlight */}
        <div 
          className="absolute -inset-4 rounded-3xl opacity-60 blur-xl pointer-events-none transition-all duration-100"
          style={{
            background: `radial-gradient(circle, ${isBeatHit ? '#ffffff' : '#6366f1'} 0%, transparent 70%)`,
            transform: `scale(${1 + (bassEnergy * 0.35)})`
          }}
        />

        {/* The Media Container (Video or Photo) */}
        <div className="relative w-64 sm:w-72 md:w-80 aspect-[9/16] max-h-[58vh] rounded-2xl overflow-hidden bg-slate-950 shadow-2xl border border-white/10">
          
          {isVideo ? (
            <video
              ref={videoRef}
              src={mediaUrl}
              autoPlay
              loop
              muted={isVideoMuted}
              playsInline
              preload="auto"
              className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-105 select-none"
              onError={() => onMediaChange(DEFAULT_MEDIA_URL, 'video')}
            />
          ) : (
            <img
              src={mediaUrl}
              alt="Celebration Spotlight"
              className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105 select-none"
              onError={() => onMediaChange(DEFAULT_MEDIA_URL, 'video')}
            />
          )}

          {/* Golden VIP Corner Badge */}
          <div className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-black shadow-lg ${themeStyle.badge}`}>
            {isVideo ? '★ VIP LIVE VIDEO ★' : '★ VIP CELEBRATION ★'}
          </div>

          {/* Audio toggle for video (top right) */}
          {isVideo ? (
            <button
              onClick={toggleVideoSound}
              className="absolute top-3 right-3 p-2 rounded-full bg-black/60 hover:bg-black/90 backdrop-blur-md text-amber-400 border border-white/20 transition-transform active:scale-90 cursor-pointer"
              title={isVideoMuted ? "Unmute video sound" : "Mute video sound"}
            >
              {isVideoMuted ? <VolumeX className="w-4 h-4 text-slate-300" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
            </button>
          ) : (
            <div className="absolute top-3 right-3 p-1.5 rounded-full bg-black/60 backdrop-blur-md text-amber-400 border border-white/20">
              <Sparkles className="w-5 h-5" />
            </div>
          )}

          {/* Bottom Overlay Pill on Media */}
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

      {/* Helper Bar: Quick Switchers & Upload Actions */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 text-xs">
        
        {/* Toggle Celebration Video Button */}
        <button
          onClick={handleSelectDefaultVideo}
          className={`px-3.5 py-1.5 rounded-xl border flex items-center gap-1.5 transition-all cursor-pointer font-bold ${
            isVideo && mediaUrl === DEFAULT_MEDIA_URL
              ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-md'
              : 'bg-slate-900/90 hover:bg-slate-800 border-slate-700 text-slate-300 hover:text-white'
          }`}
          title="Play Celebration Video in Spotlight"
        >
          <VideoIcon className="w-3.5 h-3.5" />
          <span>Celebration Video</span>
        </button>

        {/* Toggle Honoree Photo Button */}
        <button
          onClick={handleSelectDefaultPhoto}
          className={`px-3.5 py-1.5 rounded-xl border flex items-center gap-1.5 transition-all cursor-pointer font-bold ${
            !isVideo && mediaUrl === DEFAULT_PHOTO
              ? 'bg-amber-500 text-slate-950 border-amber-300 shadow-md'
              : 'bg-slate-900/90 hover:bg-slate-800 border-slate-700 text-slate-300 hover:text-white'
          }`}
          title="Switch to Honoree Photo"
        >
          <ImageIcon className="w-3.5 h-3.5" />
          <span>Honoree Photo</span>
        </button>

        {/* Upload file button (Video or Image) */}
        <button
          onClick={() => fileInputRef.current?.click()}
          className="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-bold flex items-center gap-1.5 cursor-pointer transition-colors shadow-sm"
          title="Upload your own video clip or photo"
        >
          <Upload className="w-3.5 h-3.5 text-indigo-400" />
          <span>Upload Media</span>
        </button>

        {/* Reset */}
        <button
          onClick={handleSelectDefaultVideo}
          title="Reset to default celebration video"
          className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-400 hover:text-white cursor-pointer transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>

        {/* Hidden File Input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="video/*,image/*"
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
