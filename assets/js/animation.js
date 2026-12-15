// Manual by default. Timed playback uses the same event history.

import { AppState } from './state.js';

export class AnimationEngine {
  constructor(options = {}) {
    this.onStepChange = options.onStepChange || (() => {});
    this.onComplete = options.onComplete || (() => {});
    this.onPlayStateChange = options.onPlayStateChange || (() => {});

    this.events = [];
    this.currentIndex = 0;
    this.isPlaying = false;
    this.delay = 900;

    // Rapid-click debounce lock
    this._isStepping = false;
  }

  loadEvents(events) {
    this.pause();
    this.events = events || [];
    this.currentIndex = 0;
    this.isPlaying = false;
    AppState.isPlaying = false;
    if (this.events.length > 0) {
      this.notifyStep(0);
    }
  }

  stop() {
    this.pause();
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
          this.pause();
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

  play() {
    if (this.isPlaying || this.events.length < 2) return;
    if (this.currentIndex === this.events.length - 1) this.reset();
    this.isPlaying = AppState.isPlaying = true;
    this.onPlayStateChange(true);
    this.timer = setInterval(() => this.stepForward(), this.delay);
  }

  pause() {
    clearInterval(this.timer);
    this.isPlaying = AppState.isPlaying = false;
    this.onPlayStateChange(false);
  }

  togglePlay() {
    if (this.isPlaying) this.pause();
    else this.play();
  }

  setSpeed(delay) {
    this.delay = Number(delay) || 900;
    if (this.isPlaying) {
      this.pause();
      this.play();
    }
  }

  destroy() {
    this.pause();
    this.events = [];
  }
}
