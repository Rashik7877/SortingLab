/**
 * SortingLab — Global Application State Store
 */

export const AppState = {
  // Current immutable input array
  originalArray: [45, 12, 89, 2, 33, 10, 56, 21],
  
  // Sort order: 'asc' or 'desc'
  sortOrder: 'asc',

  // Selected algorithm id
  selectedAlgorithm: 'bubble',

  // Active operation tracker instance
  tracker: null,

  // Current animation step index
  currentStep: 0,

  // Animation playback state
  isPlaying: false,
  playbackSpeed: 1, // 0.5, 1, 2, 4
  
  // Comparison engine state
  comparisonAlgorithms: ['bubble', 'quick', 'merge', 'heap'],
  comparisonRunning: false,

  // Measured benchmark execution time (ms)
  measuredRuntimeMs: 0
};

export const listeners = new Set();

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function notify(changeKey, value) {
  for (const fn of listeners) {
    try {
      fn(changeKey, value, AppState);
    } catch (e) {
      console.error('State subscriber error:', e);
    }
  }
}

export function setOriginalArray(newArr) {
  AppState.originalArray = Object.freeze([...newArr]);
  AppState.currentStep = 0;
  AppState.isPlaying = false;
  notify('originalArray', AppState.originalArray);
}

export function setSortOrder(order) {
  AppState.sortOrder = order;
  AppState.currentStep = 0;
  AppState.isPlaying = false;
  notify('sortOrder', order);
}

export function setSelectedAlgorithm(algoId) {
  AppState.selectedAlgorithm = algoId;
  AppState.currentStep = 0;
  AppState.isPlaying = false;
  notify('selectedAlgorithm', algoId);
}
