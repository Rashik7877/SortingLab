/**
 * SortingLab — Manual Step Controller Engine
 * Purely manual step-by-step navigation.
 * Never automatically advances steps (video/autoplay progression removed).
 */

import { AppState, notify } from './state.js';

export class AnimationEngine {
  constructor(options = {}) {
    this.onStepChange = options.onStepChange || (() => {});
    this.onComplete = options.onComplete || (() => {});
    this.onPlayStateChange = options.onPlayStateChange || (() => {});

    this.events = [];
    this.currentIndex = 0;
    this.isPlaying = false; // Always manual, no autoplay

    // Rapid-click debounce lock
    this._isStepping = false;
  }

  loadEvents(events) {
    this.events = events || [];
    this.currentIndex = 0;
    this.isPlaying = false;
    AppState.isPlaying = false;
    if (this.events.length > 0) {
      this.notifyStep(0);
    }
  }

  stop() {
    this.currentIndex = 0;
    this.isPlaying = false;
    AppState.isPlaying = false;
    if (this.events.length > 0) {
      this.notifyStep(0);
    }
  }

  reset() {
    this.stop();
  }

  stepForward() {
    if (this._isStepping) return;
    this._isStepping = true;

    try {
      if (this.currentIndex < this.events.length - 1) {
        this.currentIndex++;
        this.notifyStep(this.currentIndex);
        if (this.currentIndex === this.events.length - 1) {
          this.onComplete();
        }
      }
    } finally {
      this._isStepping = false;
    }
  }

  stepBackward() {
    if (this._isStepping) return;
    this._isStepping = true;

    try {
      if (this.currentIndex > 0) {
        this.currentIndex--;
        this.notifyStep(this.currentIndex);
      }
    } finally {
      this._isStepping = false;
    }
  }

  jumpToStep(targetIndex) {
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

  // Deprecated stubs to safely handle any legacy calls without autoplay
  play() { this.isPlaying = false; }
  pause() { this.isPlaying = false; }
  togglePlay() { this.isPlaying = false; }
  setSpeed() {}

  destroy() {
    this.events = [];
  }
}
