"use client";

import type { PortfolioThemeId } from "./themes";

type NoteStep = {
  freq: number;
  bass?: number;
  beats: number;
  lyric?: string;
  accent?: boolean;
  clap?: boolean;
};

const N = {
  REST: 0,
  C2: 65.41,
  F2: 87.31,
  G2: 98.0,
  A2: 110.0,
  Bb2: 116.54,
  C3: 130.81,
  C4: 261.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  Bb4: 466.16,
  C5: 523.25,
  D5: 587.33,
  F5: 698.46,
};

// Stadium brass march arrangement of Cant del Barça (F Major, 138 BPM).
const BARCA_ANTHEM_SEQUENCE: readonly NoteStep[] = [
  { freq: N.C4, bass: N.C3, beats: 0.75, lyric: "Tot el camp, és un clam!" },
  { freq: N.F4, bass: N.F2, beats: 0.75, clap: true },
  { freq: N.G4, beats: 0.5 },
  { freq: N.A4, bass: N.C3, beats: 0.75, clap: true },
  { freq: N.F4, beats: 0.5 },
  { freq: N.C5, bass: N.F2, beats: 0.75, accent: true },

  { freq: N.D5, bass: N.Bb2, beats: 0.75, lyric: "Som la gent blaugrana...", clap: true },
  { freq: N.C5, beats: 0.5 },
  { freq: N.Bb4, bass: N.C3, beats: 0.5 },
  { freq: N.A4, beats: 0.5, clap: true },
  { freq: N.G4, bass: N.C2, beats: 0.75 },
  { freq: N.F4, bass: N.F2, beats: 1.0, clap: true },

  { freq: N.C4, bass: N.C3, beats: 0.75, lyric: "Tant se val d'on venim, si del sud o del nord..." },
  { freq: N.F4, bass: N.F2, beats: 0.75, clap: true },
  { freq: N.G4, beats: 0.5 },
  { freq: N.A4, bass: N.C3, beats: 0.75, clap: true },
  { freq: N.F4, beats: 0.5 },
  { freq: N.C5, bass: N.F2, beats: 0.75 },
  { freq: N.D5, bass: N.Bb2, beats: 0.75, clap: true },
  { freq: N.C5, beats: 0.5 },
  { freq: N.Bb4, bass: N.G2, beats: 0.5 },
  { freq: N.A4, beats: 0.5 },
  { freq: N.G4, bass: N.C3, beats: 1.25, clap: true },

  { freq: N.C5, bass: N.F2, beats: 0.75, lyric: "Blaugrana al vent, un crit valent!", accent: true, clap: true },
  { freq: N.C5, beats: 0.5 },
  { freq: N.A4, bass: N.C3, beats: 0.75, clap: true },
  { freq: N.F4, bass: N.F2, beats: 1.0 },
  { freq: N.C5, bass: N.Bb2, beats: 0.75, accent: true, clap: true },
  { freq: N.C5, beats: 0.5 },
  { freq: N.A4, bass: N.C3, beats: 0.75, clap: true },
  { freq: N.F4, bass: N.F2, beats: 1.0 },

  { freq: N.F4, bass: N.F2, beats: 0.5, lyric: "Tenim un nom, el sap tothom:", clap: true },
  { freq: N.G4, beats: 0.5 },
  { freq: N.A4, bass: N.A2, beats: 0.5, clap: true },
  { freq: N.Bb4, bass: N.Bb2, beats: 0.75 },
  { freq: N.G4, bass: N.G2, beats: 0.5, clap: true },
  { freq: N.A4, beats: 0.5 },
  { freq: N.Bb4, bass: N.C3, beats: 0.5 },
  { freq: N.C5, bass: N.C3, beats: 1.0, accent: true, clap: true },

  { freq: N.C5, bass: N.F2, beats: 0.65, lyric: "Barça! Barça! Baaaarça!", accent: true, clap: true },
  { freq: N.A4, bass: N.C3, beats: 0.85, clap: true },
  { freq: N.REST, beats: 0.35 },
  { freq: N.D5, bass: N.Bb2, beats: 0.65, accent: true, clap: true },
  { freq: N.Bb4, bass: N.C3, beats: 0.85, clap: true },
  { freq: N.REST, beats: 0.35 },
  { freq: N.C5, bass: N.C3, beats: 1.25, accent: true, clap: true },
  { freq: N.F5, bass: N.F2, beats: 1.6, accent: true, clap: true },
  { freq: N.REST, beats: 1.0 },
];

type AudioListener = () => void;

class PortfolioAudioController {
  private ctx: AudioContext | null = null;
  private mp3: HTMLAudioElement | null = null;
  private mp3Checked = false;
  private mp3Available = false;
  private playing = false;
  private muted = false;
  private currentLyric = "Cant del Barça: Ready";
  private stepTimer = 0;
  private stepIndex = 0;
  private listeners = new Set<AudioListener>();

  subscribe = (listener: AudioListener) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  private emit() {
    this.listeners.forEach((fn) => fn());
  }

  getState() {
    return {
      playing: this.playing,
      muted: this.muted,
      lyric: this.currentLyric,
    };
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  playTransitionSfx(theme: PortfolioThemeId) {
    if (this.muted || typeof window === "undefined") return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    if (theme === "ironman") {
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();
      osc1.type = "sawtooth";
      osc2.type = "sine";
      osc1.frequency.setValueAtTime(110, now);
      osc1.frequency.exponentialRampToValueAtTime(580, now + 0.72);
      osc2.frequency.setValueAtTime(220, now);
      osc2.frequency.exponentialRampToValueAtTime(1160, now + 0.72);

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(850, now);
      filter.frequency.exponentialRampToValueAtTime(2800, now + 0.72);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.075, now + 0.22);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.92);

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + 0.95);
      osc2.stop(now + 0.95);

      [0.74, 0.86].forEach((offset, idx) => {
        const beep = ctx.createOscillator();
        const bGain = ctx.createGain();
        beep.type = "triangle";
        beep.frequency.setValueAtTime(idx === 0 ? 880 : 1174.66, now + offset);
        bGain.gain.setValueAtTime(0.055, now + offset);
        bGain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.13);
        beep.connect(bGain);
        bGain.connect(ctx.destination);
        beep.start(now + offset);
        beep.stop(now + offset + 0.14);
      });
    } else if (theme === "default" || theme === "light") {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.16);
      gain.gain.setValueAtTime(0.035, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.26);
    }
  }

  private async checkCustomMp3(): Promise<boolean> {
    if (this.mp3Checked) return this.mp3Available;
    this.mp3Checked = true;
    try {
      const res = await fetch("/audio/cant-del-barca.mp3", { method: "HEAD" });
      const type = res.headers.get("content-type") ?? "";
      this.mp3Available = res.ok && type.startsWith("audio");
    } catch {
      this.mp3Available = false;
    }
    return this.mp3Available;
  }

  async startBarcaAnthem() {
    this.stopBarcaAnthem(false);
    if (this.muted) {
      this.currentLyric = "Cant del Barça (Muted)";
      this.emit();
      return;
    }

    const hasMp3 = await this.checkCustomMp3();
    if (hasMp3 && typeof Audio !== "undefined") {
      try {
        if (!this.mp3) {
          this.mp3 = new Audio("/audio/cant-del-barca.mp3");
          this.mp3.loop = true;
          this.mp3.volume = 0.55;
        }
        await this.mp3.play();
        this.playing = true;
        this.currentLyric = "Cant del Barça: Stadium Anthem";
        this.emit();
        return;
      } catch {
        // Fall back to Web Audio synthesizer when autoplay or decoding fails.
      }
    }

    const ctx = this.ensureContext();
    if (!ctx) return;

    this.playing = true;
    this.stepIndex = 0;
    this.emit();
    this.scheduleNextAnthemStep();
  }

  private playBrassNote(
    ctx: AudioContext,
    freq: number,
    durationSec: number,
    accent = false,
  ) {
    const now = ctx.currentTime;
    const lead = ctx.createOscillator();
    const harmony = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    lead.type = "sawtooth";
    harmony.type = "triangle";
    lead.frequency.setValueAtTime(freq, now);
    harmony.frequency.setValueAtTime(freq * 0.5, now);
    lead.detune.setValueAtTime(4, now);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(accent ? 2200 : 1600, now);
    filter.Q.setValueAtTime(1.3, now);

    const peak = accent ? 0.105 : 0.078;
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(
      peak * 0.65,
      now + Math.max(0.08, durationSec * 0.65),
    );
    gain.gain.exponentialRampToValueAtTime(0.001, now + durationSec * 0.96);

    lead.connect(filter);
    harmony.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    lead.start(now);
    harmony.start(now);
    lead.stop(now + durationSec);
    harmony.stop(now + durationSec);
  }

  private playBassNote(ctx: AudioContext, freq: number, durationSec: number) {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.082, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + durationSec * 0.92);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + durationSec);
  }

  private playStadiumPulse(ctx: AudioContext, accent = false) {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(accent ? 130 : 102, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.11);
    gain.gain.setValueAtTime(accent ? 0.095 : 0.055, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.13);
  }

  private scheduleNextAnthemStep() {
    if (!this.playing || this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const step = BARCA_ANTHEM_SEQUENCE[this.stepIndex];
    const beatSec = 60 / 138;
    const durationSec = step.beats * beatSec;

    if (step.lyric) {
      this.currentLyric = step.lyric;
      this.emit();
    }
    if (step.freq > 0) {
      this.playBrassNote(ctx, step.freq, durationSec, step.accent);
    }
    if (step.bass) {
      this.playBassNote(ctx, step.bass, durationSec);
    }
    if (step.clap) {
      this.playStadiumPulse(ctx, step.accent);
    }

    this.stepIndex = (this.stepIndex + 1) % BARCA_ANTHEM_SEQUENCE.length;
    this.stepTimer = window.setTimeout(() => {
      this.scheduleNextAnthemStep();
    }, durationSec * 1000);
  }

  stopBarcaAnthem(emitChange = true) {
    if (this.stepTimer) {
      window.clearTimeout(this.stepTimer);
      this.stepTimer = 0;
    }
    if (this.mp3) {
      this.mp3.pause();
      this.mp3.currentTime = 0;
    }
    this.playing = false;
    if (emitChange) this.emit();
  }

  toggleBarcaAnthem() {
    if (this.playing) {
      this.stopBarcaAnthem();
    } else {
      this.muted = false;
      void this.startBarcaAnthem();
    }
  }

  toggleMute(activeTheme: PortfolioThemeId) {
    this.muted = !this.muted;
    if (this.muted) {
      this.stopBarcaAnthem(false);
    } else if (activeTheme === "barcelona") {
      void this.startBarcaAnthem();
      return;
    }
    this.emit();
  }
}

export const portfolioAudio = new PortfolioAudioController();
