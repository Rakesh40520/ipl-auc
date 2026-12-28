// Advanced Real-Time Audio Analyser Engine with Default Phonk Anthem, Built-in Synthesizer & Custom Audio Support

export interface AudioMetrics {
  bassEnergy: number;      // 0.0 to 1.0 (sub-bass / kick drums 20Hz - 120Hz)
  midEnergy: number;       // 0.0 to 1.0 (synths, brass, vocals 120Hz - 2000Hz)
  trebleEnergy: number;    // 0.0 to 1.0 (hi-hats, cymbals, air)
  overallVolume: number;   // 0.0 to 1.0
  isBeatHit: boolean;      // Triggered when a sudden transient / bass peak occurs
}

class AudioEngine {
  private ctx: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private dataArray: Uint8Array | null = null;
  private sourceNode: MediaElementAudioSourceNode | null = null;
  private audioElement: HTMLAudioElement | null = null;
  private defaultSongUrl = '/highlight-song.mp3';

  // Synthesizer loop fallback (when requested or on error)
  private synthInterval: NodeJS.Timeout | null = null;
  private synthGain: GainNode | null = null;
  private isSynthPlaying = false;
  private bpm = 128;
  private step = 0;

  // Beat detection tracking
  private prevBass = 0;
  private beatCooldown = 0;

  public isPlaying = false;
  public trackTitle = "All Hail The Tiger (Main Highlight)";
  public currentMode: 'default' | 'custom' | 'synth' = 'default';

  public initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 256;
      this.analyser.smoothingTimeConstant = 0.75;
      this.dataArray = new Uint8Array(this.analyser.frequencyBinCount);

      // Synthesizer master gain node
      this.synthGain = this.ctx.createGain();
      this.synthGain.gain.value = 0.85;
      this.synthGain.connect(this.analyser);

      // Master output to speakers
      this.analyser.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }

    // Initialize default audio element and connect to Web Audio analyser
    if (!this.audioElement) {
      this.audioElement = new Audio(this.defaultSongUrl);
      this.audioElement.loop = true;
      this.audioElement.crossOrigin = 'anonymous';
      this.audioElement.preload = 'auto';

      if (this.ctx && this.analyser && !this.sourceNode) {
        try {
          this.sourceNode = this.ctx.createMediaElementSource(this.audioElement);
          this.sourceNode.connect(this.analyser);
        } catch (e) {
          console.warn("Could not create MediaElementSource:", e);
        }
      }
    }
  }

  // Switch back to Default Highlight Track
  public loadDefaultSong(): string {
    this.initContext();
    this.stopSynth();

    if (this.audioElement) {
      this.audioElement.src = this.defaultSongUrl;
      this.audioElement.currentTime = 0;
    }
    this.currentMode = 'default';
    this.trackTitle = "All Hail The Tiger (Main Highlight)";

    if (this.isPlaying && this.audioElement) {
      this.audioElement.play().catch(console.warn);
    }
    return this.trackTitle;
  }

  // Load custom user audio file (e.g. user drops their song)
  public loadUserAudioFile(file: File): Promise<string> {
    this.initContext();
    this.stopSynth();

    return new Promise((resolve) => {
      const url = URL.createObjectURL(file);

      if (this.audioElement) {
        this.audioElement.src = url;
        this.audioElement.currentTime = 0;
      }

      this.currentMode = 'custom';
      this.trackTitle = file.name.replace(/\.[^/.]+$/, "");

      if (this.isPlaying && this.audioElement) {
        this.audioElement.play().catch(console.warn);
      }

      resolve(this.trackTitle);
    });
  }

  // Switch to built-in synthesizer
  public useBuiltInAnthem(): string {
    this.initContext();
    if (this.audioElement) {
      this.audioElement.pause();
    }
    this.currentMode = 'synth';
    this.trackTitle = "Club Bass Drop Anthem (Synthesizer)";
    if (this.isPlaying) {
      this.startSynth();
    }
    return this.trackTitle;
  }

  // Built-in Synthesizer Beat: Punchy 4-on-the-floor kick, 808 sub bass, snappy claps & synth stabs!
  private playSynthStep() {
    if (!this.ctx || !this.synthGain) return;
    const now = this.ctx.currentTime;
    const stepInBar = this.step % 16;

    // 1. Kick Drum (Steps 0, 4, 8, 12 - 4/4 EDM Drop)
    if (stepInBar === 0 || stepInBar === 4 || stepInBar === 8 || stepInBar === 12) {
      const kickOsc = this.ctx.createOscillator();
      const kickGain = this.ctx.createGain();

      kickOsc.type = 'sine';
      kickOsc.frequency.setValueAtTime(150, now);
      kickOsc.frequency.exponentialRampToValueAtTime(32, now + 0.12);

      kickGain.gain.setValueAtTime(1.2, now);
      kickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);

      kickOsc.connect(kickGain);
      kickGain.connect(this.synthGain);

      kickOsc.start(now);
      kickOsc.stop(now + 0.3);
    }

    // 2. Heavy Sub Bass 808 (Pulsing notes)
    if (stepInBar % 2 === 0) {
      const subOsc = this.ctx.createOscillator();
      const subGain = this.ctx.createGain();

      const notes = [45, 45, 52, 40, 45, 45, 48, 55]; // Bassline sequence
      const freq = notes[(this.step >> 1) % notes.length];

      subOsc.type = 'sawtooth';
      subOsc.frequency.setValueAtTime(freq, now);

      subGain.gain.setValueAtTime(0.4, now);
      subGain.gain.exponentialRampToValueAtTime(0.01, now + 0.18);

      // Low pass filter on bass
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(240, now);

      subOsc.connect(filter);
      filter.connect(subGain);
      subGain.connect(this.synthGain);

      subOsc.start(now);
      subOsc.stop(now + 0.2);
    }

    // 3. Clap / Snare on steps 4 and 12
    if (stepInBar === 4 || stepInBar === 12) {
      const noiseBuffer = this.ctx.createBuffer(1, this.ctx.sampleRate * 0.15, this.ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      for (let i = 0; i < noiseBuffer.length; i++) {
        output[i] = Math.random() * 2 - 1;
      }

      const noise = this.ctx.createBufferSource();
      noise.buffer = noiseBuffer;

      const clapFilter = this.ctx.createBiquadFilter();
      clapFilter.type = 'bandpass';
      clapFilter.frequency.setValueAtTime(1200, now);

      const clapGain = this.ctx.createGain();
      clapGain.gain.setValueAtTime(0.5, now);
      clapGain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);

      noise.connect(clapFilter);
      clapFilter.connect(clapGain);
      clapGain.connect(this.synthGain);

      noise.start(now);
    }

    // 4. Celebration Chimes / Stabs on off-beats
    if (stepInBar === 2 || stepInBar === 6 || stepInBar === 10 || stepInBar === 14) {
      const chordOsc = this.ctx.createOscillator();
      const chordGain = this.ctx.createGain();

      const chords = [587.33, 659.25, 783.99, 880];
      chordOsc.type = 'triangle';
      chordOsc.frequency.setValueAtTime(chords[stepInBar % chords.length], now);

      chordGain.gain.setValueAtTime(0.18, now);
      chordGain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

      chordOsc.connect(chordGain);
      chordGain.connect(this.synthGain);

      chordOsc.start(now);
      chordOsc.stop(now + 0.15);
    }

    this.step++;
  }

  private startSynth() {
    this.stopSynth();
    this.isSynthPlaying = true;
    const intervalMs = (60 / this.bpm / 4) * 1000;
    this.synthInterval = setInterval(() => {
      this.playSynthStep();
    }, intervalMs);
  }

  private stopSynth() {
    this.isSynthPlaying = false;
    if (this.synthInterval) {
      clearInterval(this.synthInterval);
      this.synthInterval = null;
    }
  }

  // Play audio
  public async play() {
    this.initContext();
    this.isPlaying = true;

    if (this.currentMode === 'synth') {
      this.startSynth();
    } else if (this.audioElement) {
      try {
        await this.audioElement.play();
      } catch (err) {
        console.warn("Audio element play prevented, falling back to synth:", err);
        this.startSynth();
      }
    } else {
      this.startSynth();
    }
  }

  // Pause audio
  public pause() {
    this.isPlaying = false;
    if (this.audioElement) {
      this.audioElement.pause();
    }
    this.stopSynth();
  }

  // Toggle Play / Pause
  public toggle() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  // Set Volume
  public setVolume(vol: number) {
    const clamped = Math.max(0, Math.min(1, vol));
    if (this.audioElement) {
      this.audioElement.volume = clamped;
    }
    if (this.synthGain && this.ctx) {
      this.synthGain.gain.setValueAtTime(clamped, this.ctx.currentTime);
    }
  }

  // Real-time audio metrics extraction (called every frame in requestAnimationFrame)
  public getMetrics(): AudioMetrics {
    if (!this.analyser || !this.dataArray || !this.isPlaying) {
      return { bassEnergy: 0, midEnergy: 0, trebleEnergy: 0, overallVolume: 0, isBeatHit: false };
    }

    (this.analyser as any).getByteFrequencyData(this.dataArray);

    // Calculate Sub-bass (bins 0 to 6, ~20Hz to 120Hz)
    let bassSum = 0;
    const bassBins = 7;
    for (let i = 0; i < bassBins; i++) {
      bassSum += this.dataArray[i];
    }
    const rawBass = bassSum / (bassBins * 255);
    // Exponential curve for punchy response
    const bassEnergy = Math.pow(rawBass, 1.6);

    // Calculate Mids (bins 7 to 24)
    let midSum = 0;
    const midBins = 18;
    for (let i = 7; i < 7 + midBins; i++) {
      midSum += this.dataArray[i];
    }
    const midEnergy = midSum / (midBins * 255);

    // Calculate Treble (bins 25 to 64)
    let trebleSum = 0;
    const trebleBins = 40;
    for (let i = 25; i < 25 + trebleBins; i++) {
      trebleSum += this.dataArray[i];
    }
    const trebleEnergy = trebleSum / (trebleBins * 255);

    const overallVolume = (bassEnergy * 0.6) + (midEnergy * 0.3) + (trebleEnergy * 0.1);

    // Beat Transient Hit Detection
    let isBeatHit = false;
    if (this.beatCooldown > 0) {
      this.beatCooldown--;
    } else if (bassEnergy > 0.42 && bassEnergy - this.prevBass > 0.16) {
      isBeatHit = true;
      this.beatCooldown = 8; // Prevent false double triggers within 8 frames
    }

    this.prevBass = bassEnergy;

    return {
      bassEnergy,
      midEnergy,
      trebleEnergy,
      overallVolume,
      isBeatHit
    };
  }

  // Get raw frequency array for visualizer bars
  public getFrequencyData(): Uint8Array {
    if (!this.analyser || !this.dataArray) {
      return new Uint8Array(32);
    }
    (this.analyser as any).getByteFrequencyData(this.dataArray);
    return this.dataArray;
  }
}

export const audioEngine = new AudioEngine();
