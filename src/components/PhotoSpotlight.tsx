import React, { useRef, useState, useEffect } from 'react';
import { Upload, Sparkles, Crown, Video as VideoIcon, Volume2, VolumeX, RotateCcw, Check, Lock, ShieldCheck } from 'lucide-react';
import { DEFAULT_VIDEO_URL } from '../utils/storage';
import { AuthModal } from './AuthModal';

interface PhotoSpotlightProps {
  mediaUrl: string;
  mediaType?: 'video' | 'image';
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

  // Hardcoded Authentication state
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [pendingUploadFile, setPendingUploadFile] = useState<File | null>(null);

  // Autoplay video smoothly on mount or change
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, [mediaUrl]);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2500);
  };

  // Perform the actual video file upload
  const applyVideoFile = (file: File) => {
    if (!file.type.startsWith('video/')) {
      alert('Only video uploads are allowed (MP4, WebM). Images are disabled.');
      return;
    }
    const url = URL.createObjectURL(file);
    onMediaChange(url, 'video');
    triggerToast("🎬 Video uploaded & set in spotlight!");
  };

  // Request upload (checks auth first)
  const handleUploadRequest = () => {
    if (isAdminAuthenticated) {
      fileInputRef.current?.click();
    } else {
      setPendingUploadFile(null);
      setIsAuthModalOpen(true);
    }
  };

  // Drag and drop handler (checks auth)
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (!file.type.startsWith('video/')) {
        alert('Only video uploads are allowed (MP4, WebM).');
        return;
      }
      if (isAdminAuthenticated) {
        applyVideoFile(file);
      } else {
        setPendingUploadFile(file);
        setIsAuthModalOpen(true);
      }
    }
  };

  // Successful Auth callback
  const handleAuthSuccess = () => {
    setIsAdminAuthenticated(true);
    setIsAuthModalOpen(false);
    triggerToast("🔓 Admin authorized!");

    if (pendingUploadFile) {
      applyVideoFile(pendingUploadFile);
      setPendingUploadFile(null);
    } else {
      // Trigger file picker
      setTimeout(() => {
        fileInputRef.current?.click();
      }, 200);
    }
  };

  // Reset to default celebration video
  const handleSelectDefaultVideo = () => {
    onMediaChange(DEFAULT_VIDEO_URL, 'video');
    triggerToast("🎬 Default Celebration Video active!");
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
          glow: 'shadow-[0_0_40px_rgba(245,158,11,0.4)]',
          badge: 'bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600 text-slate-950',
          titleColor: 'from-amber-200 via-yellow-300 to-amber-500'
        };
      case 'neon':
        return {
          border: 'border-fuchsia-500',
          glow: 'shadow-[0_0_40px_rgba(236,72,153,0.4)]',
          badge: 'bg-gradient-to-r from-pink-500 via-fuchsia-500 to-indigo-600 text-white',
          titleColor: 'from-pink-300 via-fuchsia-400 to-indigo-400'
        };
      case 'cyber':
        return {
          border: 'border-cyan-400',
          glow: 'shadow-[0_0_40px_rgba(6,182,212,0.4)]',
          badge: 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-black',
          titleColor: 'from-cyan-300 via-teal-300 to-blue-400'
        };
      case 'fire':
        return {
          border: 'border-rose-500',
          glow: 'shadow-[0_0_40px_rgba(244,63,94,0.5)]',
          badge: 'bg-gradient-to-r from-red-600 via-orange-500 to-yellow-500 text-white',
          titleColor: 'from-rose-400 via-orange-400 to-yellow-300'
        };
    }
  };

  const themeStyle = getThemeStyles();

  // Gentle, reduced bass scale factor for the spotlight frame
  const bassScale = 1 + (bassEnergy * 0.025);

  return (
    <div className="relative flex flex-col items-center justify-center text-center my-3 max-w-4xl mx-auto px-4">
      
      {/* Toast alert */}
      {showToast && (
        <div className="fixed top-20 z-50 px-5 py-2.5 rounded-full bg-emerald-500 text-slate-950 font-black text-xs shadow-2xl flex items-center gap-2 animate-bounce">
          <Check className="w-4 h-4" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Admin Passcode Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => {
          setIsAuthModalOpen(false);
          setPendingUploadFile(null);
        }}
        onSuccess={handleAuthSuccess}
      />

      {/* Floating Crown above the frame */}
      <div 
        className="mb-2 relative transition-transform duration-100 ease-out"
        style={{ transform: `scale(${isBeatHit ? 1.15 : 1.0})` }}
      >
        <div className="p-2.5 rounded-full bg-gradient-to-b from-amber-400 to-amber-600 text-slate-950 shadow-xl shadow-amber-500/40 flex items-center justify-center">
          <Crown className="w-7 h-7 fill-slate-950 animate-bounce" />
        </div>
      </div>

      {/* Editable Celebration Titles */}
      <div className="mb-4 space-y-1 max-w-2xl">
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
              className={`text-3xl sm:text-5xl md:text-6xl font-black tracking-tight font-display bg-gradient-to-r ${themeStyle.titleColor} bg-clip-text text-transparent drop-shadow-lg transition-transform duration-150`}
              style={{ transform: `scale(${1 + (bassEnergy * 0.02)})` }}
            >
              {title}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 font-semibold mt-1 tracking-wide group-hover:text-amber-300 transition-colors">
              {subtitle} <span className="text-[10px] opacity-60 ml-1">✏️ (click to edit)</span>
            </p>
          </div>
        )}
      </div>

      {/* THE FEATURED SPOTLIGHT FRAME (Gentle audio-reactive scale & subtle tilt) */}
      <div 
        onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={handleDrop}
        className={`relative group rounded-3xl p-2.5 border-4 transition-all duration-150 ease-out ${themeStyle.border} ${themeStyle.glow} ${
          isDragOver ? 'scale-105 border-emerald-400' : ''
        }`}
        style={{
          transform: `scale(${bassScale}) rotate(${isBeatHit ? (Math.random() - 0.5) * 0.6 : 0}deg)`,
          boxShadow: isBeatHit 
            ? '0 0 50px rgba(255, 215, 0, 0.6), 0 0 80px rgba(255, 0, 128, 0.4)' 
            : undefined
        }}
      >
        {/* Pulsating Beat Ring behind spotlight */}
        <div 
          className="absolute -inset-3 rounded-3xl opacity-50 blur-lg pointer-events-none transition-all duration-150"
          style={{
            background: `radial-gradient(circle, ${isBeatHit ? '#ffffff' : '#6366f1'} 0%, transparent 70%)`,
            transform: `scale(${1 + (bassEnergy * 0.2)})`
          }}
        />

        {/* The Pure Video Container (All images removed) */}
        <div className="relative w-64 sm:w-72 md:w-80 aspect-[9/16] max-h-[58vh] rounded-2xl overflow-hidden bg-slate-950 shadow-2xl border border-white/10">
          
          <video
            ref={videoRef}
            src={mediaUrl || DEFAULT_VIDEO_URL}
            autoPlay
            loop
            muted={isVideoMuted}
            playsInline
            preload="auto"
            disablePictureInPicture
            disableRemotePlayback
            className="w-full h-full object-cover object-center transition-transform duration-300 group-hover:scale-102 select-none will-change-transform"
            style={{
              transform: 'translateZ(0)',
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden'
            }}
            onError={handleSelectDefaultVideo}
          />

          {/* Golden VIP Corner Badge */}
          <div className={`absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-black shadow-lg ${themeStyle.badge}`}>
            ★ VIP LIVE VIDEO ★
          </div>

          {/* Audio toggle for video (top right) */}
          <button
            onClick={toggleVideoSound}
            className="absolute top-3 right-3 p-2 rounded-full bg-black/60 hover:bg-black/90 backdrop-blur-md text-amber-400 border border-white/20 transition-transform active:scale-90 cursor-pointer"
            title={isVideoMuted ? "Unmute video sound" : "Mute video sound"}
          >
            {isVideoMuted ? <VolumeX className="w-4 h-4 text-slate-300" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
          </button>

          {/* Bottom Overlay Pill on Video */}
          <div className="absolute bottom-4 inset-x-4 p-3 rounded-2xl bg-black/75 backdrop-blur-md border border-white/15 text-left flex items-center justify-between">
            <div>
              <span className="text-[10px] uppercase font-bold text-amber-400 block tracking-wider">
                Honoree Live Spotlight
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

      {/* Helper Bar: Video Switcher & Auth Upload */}
      <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2 text-xs">
        
        {/* Default Celebration Video Button */}
        <button
          onClick={handleSelectDefaultVideo}
          className="px-3.5 py-1.5 rounded-xl border flex items-center gap-1.5 transition-all cursor-pointer font-bold bg-amber-500 text-slate-950 border-amber-300 shadow-md"
          title="Play Celebration Video in Spotlight"
        >
          <VideoIcon className="w-3.5 h-3.5" />
          <span>Celebration Video</span>
        </button>

        {/* Upload Video with Hardcoded Auth Button */}
        <button
          onClick={handleUploadRequest}
          className={`px-3.5 py-1.5 rounded-xl border text-white font-bold flex items-center gap-1.5 cursor-pointer transition-colors shadow-sm ${
            isAdminAuthenticated
              ? 'bg-emerald-600/90 hover:bg-emerald-500 border-emerald-400'
              : 'bg-slate-900 hover:bg-slate-800 border-slate-700'
          }`}
          title="Upload new video (Admin passcode required)"
        >
          {isAdminAuthenticated ? <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" /> : <Lock className="w-3.5 h-3.5 text-amber-400" />}
          <span>{isAdminAuthenticated ? 'Upload Video' : 'Upload Video (Auth)'}</span>
        </button>

        {/* Reset Button */}
        <button
          onClick={handleSelectDefaultVideo}
          title="Reset to default celebration video"
          className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-400 hover:text-white cursor-pointer transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>

        {/* Hidden File Input (Strictly video only) */}
        <input
          ref={fileInputRef}
          type="file"
          accept="video/mp4,video/webm,video/*"
          className="hidden"
          onChange={(e) => {
            if (e.target.files && e.target.files[0]) {
              applyVideoFile(e.target.files[0]);
            }
          }}
        />
      </div>

    </div>
  );
};
