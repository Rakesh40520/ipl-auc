# 🎉 Live Audio-Reactive Celebration Experience

> **Opens directly into a high-energy celebration festival. Paste any photo (Ctrl+V), play music, and watch the entire screen shake in real-time to the song's bass drops and beat!**

---

## 🌟 Features

### 1. 🖼️ Instant Photo Spotlight (Ctrl + V to Paste)
- **Global Clipboard Paste**: Press `Ctrl + V` anywhere on the screen to instantly paste any copied image from your clipboard (screenshots, photos, web images).
- **Drag & Drop**: Drag any image file from your computer directly onto the photo spotlight.
- **Upload / Link**: Browse image files or paste direct image URLs.
- **Persistent Storage**: Uploaded/pasted photos are saved in `localStorage` so they stay loaded even after page reloads.
- **Dynamic Bass Glow**: Photo frame pulses and scales with the bass beat, surrounded by golden VIP ribbons and celebratory crowns.
- **Customizable Banner**: Click on the title or subtitle to edit the celebration message (e.g., *"CONGRATULATIONS!"*, *"HAPPY BIRTHDAY!"*, *"VICTORY PARTY!"*).

### 2. 🎵 Real-Time Bass Screen-Shaking Engine
- Built with **Web Audio API `AnalyserNode`** (FFT 256):
  - Extracts sub-bass (20Hz–120Hz) kick drums and low frequencies in real-time.
  - Dynamically drives physics-based screen shake (`translate3d(x, y, 0)`, `scale`, and `rotate`).
- **Shake Intensity Levels**:
  - `Off` (for calm reading or accessibility)
  - `Mild` (subtle groove)
  - `Club` (active beat shake)
  - `HEAVY` (club subwoofer bounce)
  - `INSANE 💥` (maximum bass earthquake!)

### 3. 🎶 Celebration Music & Song Upload
- **Built-in Bass Drop Anthem**: High-energy electronic EDM beat synthesizer with punchy 4/4 kicks, 808 sub-bass, claps, and chord stabs.
- **Upload Your Own Song**: Click *"Upload Song"* to load any MP3, WAV, or audio file—the screen will shake to your custom track's actual beats!
- Live frequency visualizer spectrum rendered along the bottom edge.

### 4. 🎆 Party Visual Effects
- **Beat-Reactive Confetti Cannon**: Explodes confetti bursts on every transient beat drop.
- **Strobe Flash**: Flash overlay on heavy bass kicks (toggleable for visual comfort).
- **Party Themes**: Gold Gala, Neon Party, Cyber Blue, and Fire Inferno.
- **Fullscreen Mode**: Immerse your celebration across the entire display.

---

## 💻 Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Build for production
npm run build

# 4. Start production server
npm start
```
