/**
 * SortingLab — Subtle Web Audio Sound Engine
 * Default state: OFF. Persisted in localStorage ('sortinglab_sound').
 * Lazily initializes AudioContext on user gesture to satisfy browser autoplay rules.
 */

export const SOUND_STORAGE_KEY = 'sortinglab_sound';

export class SoundEngine {
  constructor() {
    this.enabled = this.loadPreference();
    this.ctx = null;
    this.masterGain = null;
    this.lastPlayedAt = 0;
    this.minIntervalMs = 28;
  }

  loadPreference() {
    try {
      return localStorage.getItem(SOUND_STORAGE_KEY) === 'on';
    } catch {
      return false;
    }
  }

  savePreference(enabled) {
    try {
      localStorage.setItem(SOUND_STORAGE_KEY, enabled ? 'on' : 'off');
    } catch {
      // Ignore storage errors
    }
  }

  isEnabled() {
    return this.enabled;
  }

  setEnabled(nextState, persist = true) {
    this.enabled = Boolean(nextState);
    if (persist) {
      this.savePreference(this.enabled);
    }

    if (!this.enabled) {
      if (this.masterGain && this.ctx) {
        try {
          this.masterGain.gain.setValueAtTime(0, this.ctx.currentTime);
        } catch {
          // Ignore
        }
      }
      if (this.ctx && typeof this.ctx.suspend === 'function' && this.ctx.state === 'running') {
        this.ctx.suspend().catch(() => {});
      }
    } else {
      this.ensureContext();
    }

    return this.enabled;
  }

  toggle() {
    return this.setEnabled(!this.enabled, true);
  }

  ensureContext() {
    if (!this.enabled) return null;
    if (typeof window === 'undefined') return null;

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    try {
      if (!this.ctx) {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = 1;
        this.masterGain.connect(this.ctx.destination);
      }

      if (this.ctx.state === 'suspended' && typeof this.ctx.resume === 'function') {
        this.ctx.resume().catch(() => {});
      }

      if (this.masterGain) {
        this.masterGain.gain.setValueAtTime(1, this.ctx.currentTime);
      }

      return this.ctx;
    } catch {
      return null;
    }
  }

  _canPlayNow(force = false) {
    if (!this.enabled) return false;
    const now = typeof performance !== 'undefined' && performance.now ? performance.now() : Date.now();
    if (!force && now - this.lastPlayedAt < this.minIntervalMs) {
      return false;
    }
    this.lastPlayedAt = now;
    return true;
  }

  _valueToFreq(values, snapshot, baseMin = 280, baseMax = 620) {
    const val = Array.isArray(values) && values.length > 0 && typeof values[0] === 'number'
      ? values[0]
      : null;
    if (val === null || !Array.isArray(snapshot) || snapshot.length === 0) {
      return (baseMin + baseMax) / 2;
    }
    const min = Math.min(...snapshot);
    const max = Math.max(...snapshot);
    if (!Number.isFinite(min) || !Number.isFinite(max) || max === min) {
      return (baseMin + baseMax) / 2;
    }
    const ratio = Math.max(0, Math.min(1, (val - min) / (max - min)));
    return baseMin + ratio * (baseMax - baseMin);
  }

  _playTone({ freq = 440, duration = 0.045, type = 'sine', volume = 0.045, delay = 0 }) {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return false;

    try {
      const startTime = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, startTime);

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.exponentialRampToValueAtTime(volume, startTime + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(startTime);
      osc.stop(startTime + duration + 0.01);
      return true;
    } catch {
      return false;
    }
  }

  playForEvent(event) {
    if (!this.enabled || !event) return false;

    const snapshot = event.arraySnapshot;
    switch (event.type) {
      case 'compare': {
        if (!this._canPlayNow()) return false;
        const freq = this._valueToFreq(event.values, snapshot, 300, 520);
        return this._playTone({ freq, duration: 0.038, type: 'sine', volume: 0.035 });
      }
      case 'swap': {
        if (!this._canPlayNow()) return false;
        const f1 = this._valueToFreq(event.values, snapshot, 260, 480);
        const f2 = Math.min(720, f1 * 1.18);
        this._playTone({ freq: f1, duration: 0.035, type: 'triangle', volume: 0.045, delay: 0 });
        return this._playTone({ freq: f2, duration: 0.04, type: 'triangle', volume: 0.04, delay: 0.028 });
      }
      case 'write': {
        if (!this._canPlayNow()) return false;
        const freq = this._valueToFreq(event.values, snapshot, 340, 620);
        return this._playTone({ freq, duration: 0.04, type: 'sine', volume: 0.04 });
      }
      case 'complete': {
        if (!this._canPlayNow(true)) return false;
        this._playTone({ freq: 523.25, duration: 0.08, type: 'sine', volume: 0.045, delay: 0 });
        this._playTone({ freq: 659.25, duration: 0.08, type: 'sine', volume: 0.045, delay: 0.07 });
        return this._playTone({ freq: 783.99, duration: 0.12, type: 'sine', volume: 0.05, delay: 0.14 });
      }
      default:
        return false;
    }
  }
}
