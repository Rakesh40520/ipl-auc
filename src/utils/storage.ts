// LocalStorage persistence for Celebration video, custom text, and preferences

const VIDEO_STORAGE_KEY = 'celebration_video_url_v6';
const CONFIG_STORAGE_KEY = 'celebration_config_v4';

export interface CelebrationConfig {
  title: string;
  subtitle: string;
  shakeIntensity: 'off' | 'low' | 'medium' | 'high' | 'insane';
  strobeEnabled: boolean;
  confettiEnabled: boolean;
  theme: 'gold' | 'neon' | 'cyber' | 'fire';
  volume: number;
}

// Permanent default celebration video (All images removed, pure video spotlight)
export const DEFAULT_VIDEO_URL = '/video.mp4';
export const DEFAULT_MEDIA_URL = '/video.mp4'; // Backward compatibility

// Default configuration with reduced, gentle screen shake
export const DEFAULT_CONFIG: CelebrationConfig = {
  title: 'CONGRATULATIONS!',
  subtitle: 'The Champion Has Arrived • True Legend Moment 🎉',
  shakeIntensity: 'low', // Gentle, smooth groove by default
  strobeEnabled: true,
  confettiEnabled: true,
  theme: 'gold',
  volume: 0.85
};

// Hardcoded Passwords for Admin Upload Authentication
export const ADMIN_PASSWORDS = ['sreeker', 'rahul', 'admin', 'rahul123', '1234', 'topper'];

export function verifyAdminPassword(pwd: string): boolean {
  return ADMIN_PASSWORDS.includes(pwd.trim().toLowerCase());
}

export function getSavedVideo(): string {
  if (typeof window === 'undefined') return DEFAULT_VIDEO_URL;
  try {
    const saved = localStorage.getItem(VIDEO_STORAGE_KEY);
    if (!saved || saved.includes('.jpg') || saved.includes('.png') || saved.includes('unsplash')) {
      return DEFAULT_VIDEO_URL;
    }
    return saved;
  } catch {
    return DEFAULT_VIDEO_URL;
  }
}

export function saveVideo(url: string) {
  try {
    localStorage.setItem(VIDEO_STORAGE_KEY, url);
  } catch (err) {
    console.warn("Storage quota exceeded, video kept in memory:", err);
  }
}

// Compatibility helper
export function getSavedMedia(): { url: string; type: 'video' | 'image' } {
  return { url: getSavedVideo(), type: 'video' };
}

export function saveMedia(url: string, _type: 'video' | 'image') {
  saveVideo(url);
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
