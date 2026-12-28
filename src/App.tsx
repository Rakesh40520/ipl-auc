import React, { useState, useEffect, useRef, useMemo } from 'react';
import { SREEKER_EXHIBITS, GalleryArtwork, ArtworkKind } from './data/galleryItems';
import { StartScreen } from './components/StartScreen';
import { AudioController } from './components/AudioController';
import { ArtworkLightbox } from './components/ArtworkLightbox';
import { AuthModal } from './components/AuthModal';
import { audioEngine, AudioMetrics } from './utils/audioEngine';
import {
  Maximize2,
  Minimize2,
  Film,
  Image as ImageIcon,
  Sparkles,
  Plus,
  Lock,
  ShieldCheck,
  Expand,
  Frame,
} from 'lucide-react';

type FilterTab = 'all' | 'video' | 'image';

export function App() {
  const [hasStarted, setHasStarted] = useState(false);
  const [exhibits, setExhibits] = useState<GalleryArtwork[]>(SREEKER_EXHIBITS);
  const [filter, setFilter] = useState<FilterTab>('all');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [reactiveGlow, setReactiveGlow] = useState(true);
  const [volume, setVolume] = useState(0.85);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Admin auth for adding new exhibits
  const [isAdminAuthorized, setIsAdminAuthorized] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const exhibitInputRef = useRef<HTMLInputElement>(null);

  const [metrics, setMetrics] = useState<AudioMetrics>({
    bassEnergy: 0,
    midEnergy: 0,
    trebleEnergy: 0,
    overallVolume: 0,
    isBeatHit: false,
  });

  // Real-time audio metrics loop (throttled for smooth 60fps video decoding)
  useEffect(() => {
    let animId: number;
    let lastUpdate = 0;

    const loop = () => {
      animId = requestAnimationFrame(loop);
      const now = performance.now();
      if (now - lastUpdate > 33) {
        lastUpdate = now;
        setMetrics(audioEngine.getMetrics());
      }
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, []);

  const filteredExhibits = useMemo(() => {
    if (filter === 'all') return exhibits;
    return exhibits.filter((item) => item.kind === filter);
  }, [exhibits, filter]);

  const activeArtwork =
    selectedIndex !== null && filteredExhibits[selectedIndex]
      ? filteredExhibits[selectedIndex]
      : null;

  const handleStart = async () => {
    setHasStarted(true);
    audioEngine.setVolume(volume);
    await audioEngine.play();
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  const handleAddExhibitClick = () => {
    if (isAdminAuthorized) {
      exhibitInputRef.current?.click();
    } else {
      setIsAuthModalOpen(true);
    }
  };

  const handleAddExhibitFile = (file: File) => {
    const kind: ArtworkKind = file.type.startsWith('video/') ? 'video' : 'image';
    const src = URL.createObjectURL(file);
    const nextNum = String(exhibits.length + 1).padStart(2, '0');
    const cleanName = file.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ');

    const newItem: GalleryArtwork = {
      id: `custom-${Date.now()}`,
      catalogNo: `EX-${nextNum}`,
      title: cleanName || `Sreeker Archive ${nextNum}`,
      subtitle: kind === 'video' ? 'Curated Motion Addition' : 'Curated Portrait Addition',
      kind,
      src,
      aspect: 'portrait',
      year: '2026',
      medium: kind === 'video' ? 'Motion Film' : 'Archival Still',
      curatorNote: 'Added directly to the permanent Art Gallery of Sreeker collection.',
    };

    setExhibits((prev) => [newItem, ...prev]);
  };

  const bassGlow = reactiveGlow && audioEngine.isPlaying ? metrics.bassEnergy : 0;

  return (
    <div className="min-h-screen bg-[#070709] text-stone-100 relative selection:bg-amber-400 selection:text-black">
      {/* Subtle Ambient Museum Lighting */}
      <div
        className="fixed inset-0 pointer-events-none transition-opacity duration-150"
        style={{
          background: `radial-gradient(circle at 50% 18%, rgba(212, 175, 55, ${0.07 + bassGlow * 0.14}) 0%, transparent 60%)`,
        }}
      />

      {/* Sticky Museum Top Bar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#070709]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-300 via-amber-500 to-amber-700 text-stone-950 flex items-center justify-center shrink-0 shadow-md shadow-amber-500/20">
              <Frame className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h1 className="font-serif-gallery text-lg sm:text-xl font-semibold tracking-tight text-stone-50 truncate">
                Art Gallery of <span className="italic text-amber-300">Sreeker</span>
              </h1>
              <p className="font-mono-catalog text-[10px] text-stone-400 uppercase tracking-widest truncate">
                Curated Exhibition • {exhibits.length} Works
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handleAddExhibitClick}
              className={`px-3 py-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors ${
                isAdminAuthorized
                  ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-300 hover:bg-emerald-500/25'
                  : 'bg-stone-900/90 border-stone-700/80 text-stone-200 hover:border-amber-400/40'
              }`}
              title="Add new video or image exhibit (Admin passcode required)"
            >
              {isAdminAuthorized ? (
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <Lock className="w-3.5 h-3.5 text-amber-400" />
              )}
              <Plus className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Add Exhibit</span>
            </button>

            <button
              onClick={toggleFullscreen}
              aria-label="Toggle fullscreen"
              className="p-2 rounded-xl bg-stone-900/90 hover:bg-stone-800 border border-stone-800 text-stone-300 hover:text-white cursor-pointer transition-colors"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Exhibition Space */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-32 relative z-10">
        {/* Editorial Hero Header */}
        <section className="text-center max-w-3xl mx-auto space-y-4 mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-400/10 border border-amber-400/25 text-amber-300 font-mono-catalog text-[11px] uppercase tracking-[0.2em]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Permanent Collection • 2026</span>
          </div>

          <h2 className="font-serif-gallery text-4xl sm:text-6xl font-semibold tracking-tight text-stone-50 leading-[1.05]">
            Art Gallery of <span className="italic text-amber-300">Sreeker</span>
          </h2>

          <p className="text-xs sm:text-sm text-stone-400 max-w-xl mx-auto leading-relaxed">
            Step inside a curated gallery of 60 FPS motion installations and candid portraits — illuminated by the main highlight drop of <span className="text-stone-200 font-medium">All Hail The Tiger</span>.
          </p>

          {/* Filter Tabs */}
          <div className="pt-3 flex flex-wrap items-center justify-center gap-2">
            {[
              { id: 'all', label: `All Works (${exhibits.length})` },
              { id: 'video', label: `Motion Films (${exhibits.filter((e) => e.kind === 'video').length})` },
              { id: 'image', label: `Portraits & Stills (${exhibits.filter((e) => e.kind === 'image').length})` },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  setFilter(tab.id as FilterTab);
                  setSelectedIndex(null);
                }}
                className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                  filter === tab.id
                    ? 'bg-amber-400 text-stone-950 border-amber-300 shadow-md shadow-amber-500/20'
                    : 'bg-stone-900/70 text-stone-300 border-white/10 hover:border-amber-400/30 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </section>

        {/* Museum Gallery Grid */}
        <section
          aria-label="Gallery Exhibits"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-8 items-start"
        >
          {filteredExhibits.map((item, idx) => (
            <article
              key={item.id}
              onClick={() => setSelectedIndex(idx)}
              className={`group relative rounded-3xl museum-frame border transition-all duration-300 cursor-pointer overflow-hidden ${
                item.featured && filter === 'all' && idx === 0 ? 'md:col-span-2 lg:col-span-2' : ''
              } ${
                reactiveGlow && metrics.isBeatHit
                  ? 'border-amber-400/55 shadow-[0_0_40px_rgba(212,175,55,0.18)]'
                  : 'border-white/10 hover:border-amber-400/45'
              }`}
            >
              {/* Overhead Spotlight Cone */}
              <div className="spotlight-beam absolute inset-x-0 top-0 h-28 pointer-events-none z-10" />

              {/* Framed Artwork Canvas */}
              <div className="p-3 sm:p-4 pb-0">
                <div
                  className={`relative rounded-2xl overflow-hidden bg-black border border-white/10 ${
                    item.featured && filter === 'all' && idx === 0
                      ? 'aspect-[16/9]'
                      : item.aspect === 'landscape'
                      ? 'aspect-[16/10]'
                      : 'aspect-[4/5]'
                  }`}
                >
                  {item.kind === 'video' ? (
                    <video
                      src={item.src}
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="auto"
                      disablePictureInPicture
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03] will-change-transform"
                      style={{ transform: 'translateZ(0)' }}
                    />
                  ) : (
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="lazy"
                      className={`w-full h-full transition-transform duration-500 group-hover:scale-[1.03] ${
                        item.fit === 'contain' ? 'object-contain bg-white' : 'object-cover object-top'
                      }`}
                    />
                  )}

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 z-20 flex items-center gap-1.5">
                    <span className="font-mono-catalog text-[10px] font-semibold px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md text-amber-300 border border-amber-400/30">
                      {item.catalogNo}
                    </span>
                    <span className="font-mono-catalog text-[10px] px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md text-stone-200 border border-white/15 flex items-center gap-1">
                      {item.kind === 'video' ? (
                        <>
                          <Film className="w-3 h-3 text-amber-400" />
                          <span>60 FPS FILM</span>
                        </>
                      ) : (
                        <>
                          <ImageIcon className="w-3 h-3 text-amber-400" />
                          <span>PORTRAIT</span>
                        </>
                      )}
                    </span>
                  </div>

                  {/* Expand Icon on Hover */}
                  <div className="absolute bottom-3 right-3 z-20 p-2 rounded-full bg-black/75 backdrop-blur-md text-stone-200 border border-white/15 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Expand className="w-4 h-4 text-amber-300" />
                  </div>
                </div>
              </div>

              {/* Brass Museum Plaque */}
              <div className="p-4 sm:p-5 space-y-1.5">
                <div className="flex items-baseline justify-between gap-2">
                  <h3 className="font-serif-gallery text-xl sm:text-2xl font-semibold text-stone-50 group-hover:text-amber-200 transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <span className="font-mono-catalog text-[10px] text-stone-500 shrink-0">
                    {item.year}
                  </span>
                </div>
                <p className="text-[11px] font-medium text-amber-300/80">
                  {item.subtitle}
                </p>
                <p className="text-xs text-stone-400 line-clamp-2 pt-1 leading-relaxed">
                  {item.curatorNote}
                </p>
              </div>
            </article>
          ))}
        </section>
      </main>

      {/* Native <dialog> Lightbox */}
      <ArtworkLightbox
        artwork={activeArtwork}
        onClose={() => setSelectedIndex(null)}
        onPrev={() =>
          setSelectedIndex((prev) =>
            prev === null ? null : (prev - 1 + filteredExhibits.length) % filteredExhibits.length
          )
        }
        onNext={() =>
          setSelectedIndex((prev) =>
            prev === null ? null : (prev + 1) % filteredExhibits.length
          )
        }
        bassEnergy={bassGlow}
      />

      {/* Admin Auth Modal for Adding Exhibits */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onSuccess={() => {
          setIsAdminAuthorized(true);
          setIsAuthModalOpen(false);
          setTimeout(() => exhibitInputRef.current?.click(), 150);
        }}
      />

      {/* Hidden File Input for Admin Exhibit Upload */}
      <input
        ref={exhibitInputRef}
        type="file"
        accept="video/*,image/*"
        className="hidden"
        onChange={(e) => {
          if (e.target.files && e.target.files[0]) {
            handleAddExhibitFile(e.target.files[0]);
            e.target.value = '';
          }
        }}
      />

      {/* Floating Highlight Score Dock */}
      <AudioController
        reactiveGlow={reactiveGlow}
        onToggleReactiveGlow={() => setReactiveGlow((v) => !v)}
        volume={volume}
        onVolumeChange={(v) => {
          setVolume(v);
          audioEngine.setVolume(v);
        }}
        bassEnergy={bassGlow}
      />

      {/* Museum Entrance Curtain */}
      {!hasStarted && <StartScreen onStart={handleStart} />}
    </div>
  );
}

export default App;
