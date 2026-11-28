/**
 * SortingLab — Animation Playback Controller
 * Driven by requestAnimationFrame with speed modulation, scrubbing,
 * step forward/backward navigation, and clean cancellation.
 */

import { AppState, notify } from './state.js';

export class AnimationEngine {
  constructor(options = {}) {
    this.onStepChange = options.onStepChange || (() => {});
    this.onComplete = options.onComplete || (() => {});
    this.onPlayStateChange = options.onPlayStateChange || (() => {});

    this.events = [];
    this.currentIndex = 0;
    this.isPlaying = false;
    this.speedMultiplier = 1;

    this.rafId = null;
    this.lastTimestamp = 0;
    this.baseDelayMs = 600; // Educational step duration at 1x
  }

  loadEvents(events) {
    this.stop();
    this.events = events || [];
    this.currentIndex = 0;
    if (this.events.length > 0) {
      this.notifyStep(0);
    }
  }

  setSpeed(multiplier) {
    this.speedMultiplier = Math.max(0.25, Math.min(8, multiplier));
    AppState.playbackSpeed = this.speedMultiplier;
  }

  getDelay() {
    return Math.max(16, this.baseDelayMs / this.speedMultiplier);
  }

  play() {
    if (this.isPlaying) return;
    if (!this.events || this.events.length === 0) return;

    // If already at end, rewind to start
    if (this.currentIndex >= this.events.length - 1) {
      this.currentIndex = 0;
    }

    this.isPlaying = true;
    AppState.isPlaying = true;
    this.onPlayStateChange(true);
    this.lastTimestamp = performance.now();
    this._scheduleNextFrame();
  }

  pause() {
    if (!this.isPlaying) return;
    this.isPlaying = false;
    AppState.isPlaying = false;
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    this.onPlayStateChange(false);
  }

  togglePlay() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  }

  stop() {
    this.pause();
    this.currentIndex = 0;
    if (this.events.length > 0) {
      this.notifyStep(0);
    }
  }

  reset() {
    this.stop();
  }

  stepForward() {
    this.pause();
    if (this.currentIndex < this.events.length - 1) {
      this.currentIndex++;
      this.notifyStep(this.currentIndex);
    }
  }

  stepBackward() {
    this.pause();
    if (this.currentIndex > 0) {
      this.currentIndex--;
      this.notifyStep(this.currentIndex);
    }
  }

  jumpToStep(targetIndex) {
    this.pause();
    const clamped = Math.max(0, Math.min(this.events.length - 1, targetIndex));
    this.currentIndex = clamped;
    this.notifyStep(this.currentIndex);
  }

  notifyStep(index) {
    this.currentIndex = index;
    AppState.currentStep = index;
    const event = this.events[index];
    this.onStepChange(index, event, this.events.length);
  }

  _scheduleNextFrame() {
    if (!this.isPlaying) return;

    this.rafId = requestAnimationFrame((now) => {
      if (!this.isPlaying) return;

      const elapsed = now - this.lastTimestamp;
      const targetDelay = this.getDelay();

      if (elapsed >= targetDelay) {
        this.lastTimestamp = now;

        if (this.currentIndex < this.events.length - 1) {
          this.currentIndex++;
          this.notifyStep(this.currentIndex);
          this._scheduleNextFrame();
        } else {
          // Finished execution
          this.isPlaying = false;
          AppState.isPlaying = false;
          this.onPlayStateChange(false);
          this.onComplete();
        }
      } else {
        this._scheduleNextFrame();
      }
    });
  }

  destroy() {
    this.pause();
    this.events = [];
  }
}
