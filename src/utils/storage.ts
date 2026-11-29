// LocalStorage persistence for Celebration photo, custom text, and preferences

const PHOTO_STORAGE_KEY = 'celebration_photo_url_v3';
const CONFIG_STORAGE_KEY = 'celebration_config_v2';

export interface CelebrationConfig {
  title: string;
  subtitle: string;
  shakeIntensity: 'off' | 'low' | 'medium' | 'high' | 'insane';
  strobeEnabled: boolean;
  confettiEnabled: boolean;
  theme: 'gold' | 'neon' | 'cyber' | 'fire';
  volume: number;
}

// Permanent default celebration photo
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

export function getSavedPhoto(): string {
  if (typeof window === 'undefined') return DEFAULT_PHOTO;
  try {
    const saved = localStorage.getItem(PHOTO_STORAGE_KEY);
    if (!saved || saved.includes('unsplash.com')) {
      return DEFAULT_PHOTO;
    }
    return saved;
  } catch {
    return DEFAULT_PHOTO;
  }
}

export function savePhoto(photoUrl: string) {
  try {
    localStorage.setItem(PHOTO_STORAGE_KEY, photoUrl);
  } catch (err) {
    console.warn("Storage quota exceeded, photo kept in memory:", err);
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
