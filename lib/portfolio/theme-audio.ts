"use client";

import type { PortfolioThemeId } from "./themes";

type AudioListener = () => void;

class PortfolioAudioController {
  private ctx: AudioContext | null = null;
  private playing = false;
  private muted = false;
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

  /** The recording itself plays in AnthemPlayer; this only holds its state. */
  toggleBarcaAnthem() {
    this.playing = !this.playing;
    this.emit();
  }

  stopBarcaAnthem() {
    this.playing = false;
    this.emit();
  }

  toggleMute() {
    this.muted = !this.muted;
    this.emit();
  }
}

export const portfolioAudio = new PortfolioAudioController();
