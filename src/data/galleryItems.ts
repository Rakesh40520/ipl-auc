export type ArtworkKind = 'video' | 'image';

export interface GalleryArtwork {
  id: string;
  catalogNo: string;
  title: string;
  subtitle: string;
  kind: ArtworkKind;
  src: string;
  aspect: 'portrait' | 'landscape';
  year: string;
  medium: string;
  curatorNote: string;
  featured?: boolean;
  fit?: 'cover' | 'contain';
}

export const SREEKER_EXHIBITS: GalleryArtwork[] = [
  {
    id: 'culinary-alchemist',
    catalogNo: 'EX-01',
    title: 'The Culinary Alchemist',
    subtitle: 'Motion Study I • Kitchen Studio',
    kind: 'video',
    src: '/gallery/sreeker-chef-video.mp4',
    aspect: 'landscape',
    year: '2026',
    medium: '60 FPS Motion Film',
    curatorNote: 'Unfiltered kinetic focus over the induction flame — turning a midnight meal into performance art.',
    featured: true,
  },
  {
    id: 'denim-blue-hour',
    catalogNo: 'EX-02',
    title: 'Denim & Blue Hour',
    subtitle: 'Portrait Study I • Street Frame',
    kind: 'image',
    src: '/gallery/sreeker-denim.jpg',
    aspect: 'portrait',
    year: '2026',
    medium: 'Archival Digital Portrait',
    curatorNote: 'High-angle candid study in cobalt denim and round-wire frames, poised against textured stone.',
    featured: true,
  },
  {
    id: 'summit-horizon',
    catalogNo: 'EX-03',
    title: 'Summit Horizon',
    subtitle: 'Motion Study II • Valley Ridge',
    kind: 'video',
    src: '/gallery/sreeker-cliff-video.mp4',
    aspect: 'portrait',
    year: '2026',
    medium: '60 FPS Motion Film',
    curatorNote: 'High-altitude movement framed against sweeping canyon cliffs — cropped edge-to-edge for pure immersion.',
  },
  {
    id: 'golden-laughter',
    catalogNo: 'EX-04',
    title: 'Golden Laughter on the Ridge',
    subtitle: 'Candid Still I • Sunlit Plateau',
    kind: 'image',
    src: '/gallery/sreeker-cliff-smile.jpg',
    aspect: 'portrait',
    year: '2026',
    medium: 'Gelatin-Tone Digital Still',
    curatorNote: 'A fleeting moment of genuine joy captured at the edge of the valley in warm afternoon light.',
  },
  {
    id: 'midnight-chef-grin',
    catalogNo: 'EX-05',
    title: "The Midnight Chef's Grin",
    subtitle: 'Candid Still II • Studio Kitchen',
    kind: 'image',
    src: '/gallery/sreeker-chef-grin.jpg',
    aspect: 'landscape',
    year: '2026',
    medium: 'Archival Frame Capture',
    curatorNote: 'Eye contact mid-preparation — the unmistakable signature grin of Sreeker in his element.',
  },
  {
    id: 'fifth-sem-topper',
    catalogNo: 'EX-06',
    title: '5th Semester Topper of All Time',
    subtitle: 'Honor Roll • CSE-A & Telugu Batch',
    kind: 'image',
    src: '/gallery/sreeker-topper-trophy.jpg',
    aspect: 'portrait',
    year: '2026',
    medium: 'Commemorative Trophy Edition',
    curatorNote: 'Crowned 5th Sem Topper in all subjects — a legend in the making, gold trophy in hand.',
    fit: 'contain',
  },
  {
    id: 'birthday-colossus',
    catalogNo: 'EX-07',
    title: 'The Birthday Colossus',
    subtitle: 'Monumental Cutout • Street Tribute',
    kind: 'image',
    src: '/gallery/sreeker-birthday-cutout.jpg',
    aspect: 'portrait',
    year: '2026',
    medium: 'Grand Outdoor Installation',
    curatorNote: 'Towering marigold-garlanded birthday cutout rising above the crowd with festive fanfare.',
  },
  {
    id: 'misty-lake-horizon',
    catalogNo: 'EX-08',
    title: 'Horizon Over the Misty Lake',
    subtitle: 'Landscape Study • Mountain Overlook',
    kind: 'image',
    src: '/gallery/sreeker-lake-overlook.jpg',
    aspect: 'landscape',
    year: '2026',
    medium: 'Atmospheric Digital Print',
    curatorNote: 'Quiet contemplation in scripted denim overlooking calm waters and distant mountain ridges.',
  },
];
