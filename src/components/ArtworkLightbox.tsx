import React, { useEffect, useRef, useState } from 'react';
import { X, ChevronLeft, ChevronRight, Volume2, VolumeX, Film, Image as ImageIcon } from 'lucide-react';
import { GalleryArtwork } from '../data/galleryItems';

interface ArtworkLightboxProps {
  artwork: GalleryArtwork | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  bassEnergy: number;
}

export const ArtworkLightbox: React.FC<ArtworkLightboxProps> = ({
  artwork,
  onClose,
  onPrev,
  onNext,
  bassEnergy,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoMuted, setIsVideoMuted] = useState(true);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (artwork) {
      if (!dialog.open) {
        dialog.showModal();
      }
      setIsVideoMuted(true);
      if (videoRef.current) {
        videoRef.current.currentTime = 0;
        videoRef.current.play().catch(() => {});
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [artwork]);

  // Keyboard navigation (Left / Right arrows)
  useEffect(() => {
    if (!artwork) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [artwork, onPrev, onNext]);

  const handleBackdropClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      const next = !videoRef.current.muted;
      videoRef.current.muted = next;
      setIsVideoMuted(next);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={handleBackdropClick}
      aria-label={artwork ? artwork.title : 'Artwork Lightbox'}
      className="gallery-lightbox m-auto max-w-5xl w-[94vw] max-h-[92vh] bg-transparent p-0 text-stone-100 outline-none overflow-visible"
    >
      {artwork && (
        <div className="relative rounded-3xl gallery-glass border border-amber-400/25 shadow-[0_30px_90px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col md:flex-row">
          {/* Close Button */}
          <button
            onClick={onClose}
            aria-label="Close artwork view"
            className="absolute top-3.5 right-3.5 z-30 p-2 rounded-full bg-black/70 hover:bg-black text-stone-300 hover:text-white border border-white/15 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Left: Artwork Stage */}
          <div
            className="relative flex-1 bg-[#050507] flex items-center justify-center p-4 sm:p-8 min-h-[320px] md:min-h-[540px]"
            style={{
              boxShadow: `inset 0 0 ${40 + bassEnergy * 55}px rgba(212, 175, 55, ${0.08 + bassEnergy * 0.14})`,
            }}
          >
            {artwork.kind === 'video' ? (
              <div className="relative max-h-[68vh] w-full flex items-center justify-center">
                <video
                  ref={videoRef}
                  src={artwork.src}
                  autoPlay
                  loop
                  muted={isVideoMuted}
                  playsInline
                  preload="auto"
                  className="max-h-[66vh] max-w-full rounded-2xl border border-amber-400/30 shadow-2xl object-contain"
                />
                <button
                  onClick={toggleMute}
                  className="absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-black/75 hover:bg-black text-xs font-semibold text-amber-200 border border-white/15 flex items-center gap-1.5 cursor-pointer"
                >
                  {isVideoMuted ? (
                    <>
                      <VolumeX className="w-3.5 h-3.5" />
                      <span>Unmute Clip</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Clip Audio On</span>
                    </>
                  )}
                </button>
              </div>
            ) : (
              <img
                src={artwork.src}
                alt={artwork.title}
                className="max-h-[66vh] max-w-full rounded-2xl border border-amber-400/30 shadow-2xl object-contain"
              />
            )}

            {/* Prev / Next Controls */}
            <button
              onClick={onPrev}
              aria-label="Previous artwork"
              className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/65 hover:bg-black text-stone-200 border border-white/15 transition-transform active:scale-95 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={onNext}
              aria-label="Next artwork"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/65 hover:bg-black text-stone-200 border border-white/15 transition-transform active:scale-95 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Right: Museum Plaque Details */}
          <aside className="w-full md:w-80 shrink-0 p-6 sm:p-7 flex flex-col justify-between bg-[#0c0c10] border-t md:border-t-0 md:border-l border-white/10">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <span className="font-mono-catalog text-[11px] px-2.5 py-0.5 rounded-full bg-amber-400/15 text-amber-300 border border-amber-400/30 font-semibold">
                  {artwork.catalogNo}
                </span>
                <span className="font-mono-catalog text-[11px] text-stone-400 flex items-center gap-1">
                  {artwork.kind === 'video' ? <Film className="w-3 h-3 text-amber-400" /> : <ImageIcon className="w-3 h-3 text-amber-400" />}
                  {artwork.medium}
                </span>
              </div>

              <div>
                <h2 className="text-2xl sm:text-3xl font-serif-gallery font-semibold text-stone-50 leading-tight">
                  {artwork.title}
                </h2>
                <p className="text-xs text-amber-300/85 font-medium mt-1">
                  {artwork.subtitle}
                </p>
              </div>

              <div className="h-px bg-gradient-to-r from-amber-400/40 via-white/10 to-transparent" />

              <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                {artwork.curatorNote}
              </p>
            </div>

            <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between text-[11px] text-stone-400 font-mono-catalog">
              <span>COLLECTION: SREEKER</span>
              <span>{artwork.year}</span>
            </div>
          </aside>
        </div>
      )}
    </dialog>
  );
};
