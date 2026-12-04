/**
 * Zero-dependency Web Audio API synthesizer for Markup School.
 * Generates tactile UI clicks, combo chimes, success fanfares,
 * level-up arpeggios, and gentle error buzzes without external audio assets.
 */

const STORAGE_KEY = 'markup_school_sound_muted';

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = this.readInitialMuted();
  }

  readInitialMuted() {
    try {
      return localStorage.getItem(STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  }

  getContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  isMuted() {
    return this.muted;
  }

  setMuted(nextMuted) {
    this.muted = Boolean(nextMuted);
    try {
      localStorage.setItem(STORAGE_KEY, String(this.muted));
    } catch {
      // Ignore storage errors in restricted contexts
    }
    return this.muted;
  }

  toggleMute() {
    const next = this.setMuted(!this.muted);
    if (!next) {
      this.playClick();
    }
    return next;
  }

  playTone({ freq, endFreq = null, duration = 0.1, type = 'sine', gain = 0.08, delay = 0 }) {
    if (this.muted) return;
    const ctx = this.getContext();
    if (!ctx) return;

    const startTime = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), startTime + duration);
    }

    amp.gain.setValueAtTime(0.0001, startTime);
    amp.gain.exponentialRampToValueAtTime(gain, startTime + 0.01);
    amp.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(amp);
    amp.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  playClick() {
    this.playTone({ freq: 520, endFreq: 340, duration: 0.045, type: 'triangle', gain: 0.05 });
  }

  playCombo(comboStep = 1) {
    const semitoneOffset = Math.min(comboStep, 8);
    const base = 523.25 * Math.pow(2, semitoneOffset / 12);
    this.playTone({ freq: base, duration: 0.09, type: 'triangle', gain: 0.07 });
    this.playTone({ freq: base * 1.25, duration: 0.13, type: 'sine', gain: 0.07, delay: 0.055 });
  }

  playSuccess() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      this.playTone({
        freq,
        duration: idx === notes.length - 1 ? 0.24 : 0.11,
        type: 'triangle',
        gain: 0.075,
        delay: idx * 0.065,
      });
    });
  }

  playLevelUp() {
    const fanfare = [523.25, 659.25, 783.99, 1046.5, 1318.51];
    fanfare.forEach((freq, idx) => {
      this.playTone({
        freq,
        duration: idx === fanfare.length - 1 ? 0.35 : 0.12,
        type: 'sawtooth',
        gain: 0.045,
        delay: idx * 0.075,
      });
    });
  }

  playError() {
    this.playTone({ freq: 210, endFreq: 145, duration: 0.14, type: 'sawtooth', gain: 0.05 });
    this.playTone({
      freq: 155,
      endFreq: 110,
      duration: 0.16,
      type: 'sawtooth',
      gain: 0.045,
      delay: 0.09,
    });
  }
}

export const soundEngine = new SoundEngine();
export default soundEngine;
