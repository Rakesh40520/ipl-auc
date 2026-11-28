// LocalStorage persistence for Celebration photo, custom text, and preferences

const PHOTO_STORAGE_KEY = 'celebration_photo_url_v2';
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

// Stunning default victory photo (gold trophy / celebratory glow)
export const DEFAULT_PHOTO =
  'https://images.unsplash.com/photo-1578269174936-2709b6aeb913?auto=format&fit=crop&w=1200&q=80';

export const DEFAULT_CONFIG: CelebrationConfig = {
  title: 'CONGRATULATIONS!',
  subtitle: 'The Champion Has Arrived • True Topper Moment',
  shakeIntensity: 'high',
  strobeEnabled: true,
  confettiEnabled: true,
  theme: 'gold',
  volume: 0.85
};

export function getSavedPhoto(): string {
  if (typeof window === 'undefined') return DEFAULT_PHOTO;
  try {
    return localStorage.getItem(PHOTO_STORAGE_KEY) || DEFAULT_PHOTO;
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
