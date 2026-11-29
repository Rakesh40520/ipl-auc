// LocalStorage persistence for Celebration media (video/photo), custom text, and preferences

const MEDIA_STORAGE_KEY = 'celebration_media_url_v5';
const MEDIA_TYPE_KEY = 'celebration_media_type_v5';
const CONFIG_STORAGE_KEY = 'celebration_config_v3';

export interface CelebrationConfig {
  title: string;
  subtitle: string;
  shakeIntensity: 'off' | 'low' | 'medium' | 'high' | 'insane';
  strobeEnabled: boolean;
  confettiEnabled: boolean;
  theme: 'gold' | 'neon' | 'cyber' | 'fire';
  volume: number;
}

// Permanent default celebration media
export const DEFAULT_MEDIA_URL = '/video.mp4';
export const DEFAULT_MEDIA_TYPE: 'video' | 'image' = 'video';
export const DEFAULT_PHOTO = '/photo.jpg';

export const DEFAULT_CONFIG: CelebrationConfig = {
  title: 'CONGRATULATIONS!',
  subtitle: 'The Champion Has Arrived • True Legend Moment 🎉',
  shakeIntensity: 'high',
  strobeEnabled: true,
  confettiEnabled: true,
  theme: 'gold',
  volume: 0.85
};

export function getSavedMedia(): { url: string; type: 'video' | 'image' } {
  if (typeof window === 'undefined') return { url: DEFAULT_MEDIA_URL, type: DEFAULT_MEDIA_TYPE };
  try {
    const saved = localStorage.getItem(MEDIA_STORAGE_KEY);
    const type = (localStorage.getItem(MEDIA_TYPE_KEY) as 'video' | 'image') || DEFAULT_MEDIA_TYPE;
    if (!saved || saved.includes('unsplash.com')) {
      return { url: DEFAULT_MEDIA_URL, type: DEFAULT_MEDIA_TYPE };
    }
    return { url: saved, type };
  } catch {
    return { url: DEFAULT_MEDIA_URL, type: DEFAULT_MEDIA_TYPE };
  }
}

export function saveMedia(url: string, type: 'video' | 'image') {
  try {
    localStorage.setItem(MEDIA_STORAGE_KEY, url);
    localStorage.setItem(MEDIA_TYPE_KEY, type);
  } catch (err) {
    console.warn("Storage quota exceeded, media kept in memory:", err);
  }
}

export function getSavedConfig(): CelebrationConfig {
  if (typeof window === 'undefined') return DEFAULT_CONFIG;
  try {
    const raw = localStorage.getItem(CONFIG_STORAGE_KEY);
    if (!raw) return DEFAULT_CONFIG;
    return { ...DEFAULT_CONFIG, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_CONFIG;
  }
}

export function saveConfig(config: CelebrationConfig) {
  try {
    localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(config));
  } catch {}
}
