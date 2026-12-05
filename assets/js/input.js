/**
 * SortingLab — Input Configuration Engine
 */

import { AppState, setOriginalArray, setSortOrder } from './state.js';

export const DEFAULT_SAMPLE = [45, 12, 89, 23, 67, 34];

export class InputManager {
  constructor() {
    this.customInputEl = null;
    this.validationMsgEl = null;
    this.sizeSliderEl = null;
    this.sizeDisplayEl = null;
    this.orderToggleEl = null;
    this.maxLength = 64;
    this._validationTimer = null;
  }

  init(elements = {}) {
    this.customInputEl = elements.customInput;
    this.validationMsgEl = elements.validationMsg;
    this.sizeSliderEl = elements.sizeSlider;
    this.sizeDisplayEl = elements.sizeDisplay;
    this.orderToggleEl = elements.orderToggle;
    if (elements.maxLength) this.maxLength = elements.maxLength;

    this.bindEvents(elements);
    this.updateUIFromState();
  }

  bindEvents(elements) {
    if (elements.generateRandomBtn) {
      elements.generateRandomBtn.addEventListener('click', () => {
        const size = this.sizeSliderEl ? parseInt(this.sizeSliderEl.value, 10) : 6;
        this.generateRandomArray(size);
      });
    }

    if (elements.resetSampleBtn) {
      elements.resetSampleBtn.addEventListener('click', () => {
        this.resetToDefaultSample();
      });
    }

    if (elements.patternSelect) {
      elements.patternSelect.addEventListener('change', (e) => {
        const pattern = e.target.value;
        const size = this.sizeSliderEl ? parseInt(this.sizeSliderEl.value, 10) : 6;
        this.generatePattern(pattern, size);
      });
    }

    if (elements.patternButtons) {
      elements.patternButtons.forEach(btn => {
        btn.addEventListener('click', () => {
          const pattern = btn.getAttribute('data-pattern');
          const size = this.sizeSliderEl ? parseInt(this.sizeSliderEl.value, 10) : 6;
          this.generatePattern(pattern, size);
        });
      });
    }

    if (this.sizeSliderEl) {
      this.sizeSliderEl.addEventListener('input', (e) => {
        const val = parseInt(e.target.value, 10);
        if (this.sizeDisplayEl) {
          this.sizeDisplayEl.textContent = val;
        }
      });

      this.sizeSliderEl.addEventListener('change', (e) => {
        const val = parseInt(e.target.value, 10);
        this.generateRandomArray(val);
      });
    }

    if (this.customInputEl) {
      this.customInputEl.addEventListener('input', () => {
        this.clearValidation();
      });

      this.customInputEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          this.applyCustomInput();
        }
      });
    }

    if (elements.applyCustomBtn) {
      elements.applyCustomBtn.addEventListener('click', () => {
        this.applyCustomInput();
      });
    }

    if (this.orderToggleEl) {
      this.orderToggleEl.addEventListener('change', (e) => {
        const newOrder = e.target.checked ? 'desc' : 'asc';
        setSortOrder(newOrder);
      });
    }
  }

  generateRandomArray(size = 6, min = 10, max = 99) {
    const clampedSize = Math.max(3, Math.min(100, size));
    const randomArr = [];
    for (let i = 0; i < clampedSize; i++) {
      randomArr.push(Math.floor(Math.random() * (max - min + 1)) + min);
    }
    this.setArray(randomArr);
    this.showValidation(`Generated ${clampedSize} random integers between ${min} and ${max}.`, 'success');
  }

  generateSortedArray(size = 6) {
    const clampedSize = Math.max(3, Math.min(100, size));
    const step = Math.max(2, Math.floor(90 / clampedSize));
    const arr = [];
    let cur = Math.floor(Math.random() * 5) + 3;
    for (let i = 0; i < clampedSize; i++) {
      arr.push(cur);
      cur += Math.floor(Math.random() * 3) + step;
    }
    this.setArray(arr);
    this.showValidation(`Generated already-sorted array (${clampedSize} elements).`, 'success');
  }

  generateReverseSortedArray(size = 6) {
    const clampedSize = Math.max(3, Math.min(100, size));
    const step = Math.max(2, Math.floor(90 / clampedSize));
    const arr = [];
    let cur = Math.max(98, clampedSize * (step + 2) + 8) - Math.floor(Math.random() * 4);
    for (let i = 0; i < clampedSize; i++) {
      arr.push(Math.max(1, cur));
      cur -= Math.floor(Math.random() * 3) + step;
    }
    this.setArray(arr);
    this.showValidation(`Generated reverse-sorted array (${clampedSize} elements).`, 'success');
  }

  generateNearlySortedArray(size = 8) {
    const clampedSize = Math.max(3, Math.min(100, size));
    const arr = [];
    let cur = 5;
    for (let i = 0; i < clampedSize; i++) {
      arr.push(cur);
      cur += Math.floor(Math.random() * 6) + 4;
    }
    // Swap 1 to 3 random adjacent pairs
    const swaps = Math.max(1, Math.min(3, Math.floor(clampedSize / 8)));
    for (let s = 0; s < swaps; s++) {
      const idx = Math.floor(Math.random() * (clampedSize - 1));
      const tmp = arr[idx];
      arr[idx] = arr[idx + 1];
      arr[idx + 1] = tmp;
    }
    this.setArray(arr);
    this.showValidation(`Generated nearly-sorted array (${clampedSize} elements with minor inversions).`, 'success');
  }

  generateDuplicateHeavyArray(size = 8) {
    const clampedSize = Math.max(3, Math.min(100, size));
    const pool = [15, 42, 78];
    const arr = [];
    for (let i = 0; i < clampedSize; i++) {
      arr.push(pool[Math.floor(Math.random() * pool.length)]);
    }
    this.setArray(arr);
    this.showValidation(`Generated duplicate-heavy array (${clampedSize} elements with few unique keys).`, 'success');
  }

  generateFewUniqueArray(size = 8) {
    const clampedSize = Math.max(3, Math.min(100, size));
    const uniqueVals = [10, 25, 60, 85];
    const arr = [];
    for (let i = 0; i < clampedSize; i++) {
      arr.push(uniqueVals[i % uniqueVals.length]);
    }
    // Shuffle slightly
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    this.setArray(arr);
    this.showValidation(`Generated array with few unique values (${clampedSize} elements).`, 'success');
  }

  generateMixedSignedArray(size = 8) {
    const clampedSize = Math.max(3, Math.min(100, size));
    const arr = [];
    for (let i = 0; i < clampedSize; i++) {
      const sign = Math.random() < 0.5 ? -1 : 1;
      arr.push(sign * (Math.floor(Math.random() * 80) + 1));
    }
    this.setArray(arr);
    this.showValidation(`Generated mixed signed array with negative & positive numbers (${clampedSize} elements).`, 'success');
  }

  generatePattern(pattern, size = 8) {
    switch (pattern) {
      case 'sorted':
        return this.generateSortedArray(size);
      case 'reverse':
        return this.generateReverseSortedArray(size);
      case 'nearly-sorted':
        return this.generateNearlySortedArray(size);
      case 'duplicates':
        return this.generateDuplicateHeavyArray(size);
      case 'few-unique':
        return this.generateFewUniqueArray(size);
      case 'mixed-signed':
        return this.generateMixedSignedArray(size);
      case 'random':
      default:
        return this.generateRandomArray(size);
    }
  }

  resetToDefaultSample() {
    this.setArray([...DEFAULT_SAMPLE]);
    this.showValidation('Reset to default sample array (6 elements).', 'info');
  }

  parseInputString(str) {
    if (!str || str.trim() === '') {
      return { valid: false, error: 'Input cannot be empty. Please enter comma-separated numbers.' };
    }

    const tokens = str.split(',').map(s => s.trim()).filter(s => s !== '');
    if (tokens.length === 0) {
      return { valid: false, error: 'Please enter valid numbers separated by commas.' };
    }

    if (tokens.length < 3) {
      return { valid: false, error: 'Array must contain at least 3 numbers (current: ' + tokens.length + ').' };
    }

    const maxAllowed = this.maxLength || 64;
    if (tokens.length > maxAllowed) {
      return { valid: false, error: `Array can have at most ${maxAllowed} numbers (current: ${tokens.length}).` };
    }

    const numbers = [];
    for (let i = 0; i < tokens.length; i++) {
      const token = tokens[i];
      // Regex check for signed integer
      if (!/^-?\d+$/.test(token)) {
        return { 
          valid: false, 
          error: `Invalid value "${token}" at position ${i + 1}. Only integers are supported.` 
        };
      }
      const val = parseInt(token, 10);
      if (Math.abs(val) > 99999) {
        return { 
          valid: false, 
          error: `Value "${token}" is too large. Please keep values between -99999 and 99999.` 
        };
      }
      numbers.push(val);
    }

    return { valid: true, numbers };
  }

  applyCustomInput() {
    if (!this.customInputEl) return false;
    const raw = this.customInputEl.value;
    const result = this.parseInputString(raw);

    if (!result.valid) {
      this.showValidation(result.error, 'error');
      return false;
    }

    this.setArray(result.numbers);
    this.showValidation(`Loaded custom array of ${result.numbers.length} elements.`, 'success');
    return true;
  }

  setArray(arr) {
    setOriginalArray(arr);
    this.updateUIFromState();
  }

  updateUIFromState() {
    if (this.customInputEl) {
      this.customInputEl.value = AppState.originalArray.join(', ');
    }
    if (this.sizeSliderEl) {
      this.sizeSliderEl.value = AppState.originalArray.length;
    }
    if (this.sizeDisplayEl) {
      this.sizeDisplayEl.textContent = AppState.originalArray.length;
    }
    if (this.orderToggleEl) {
      this.orderToggleEl.checked = AppState.sortOrder === 'desc';
    }
  }

  showValidation(message, type = 'info') {
    if (!this.validationMsgEl) return;
    if (this._validationTimer) {
      clearTimeout(this._validationTimer);
      this._validationTimer = null;
    }
    this.validationMsgEl.textContent = message;
    this.validationMsgEl.className = `input-validation-msg ${type}`;
    this.validationMsgEl.style.display = 'block';

    if (type === 'success' || type === 'info') {
      this._validationTimer = setTimeout(() => {
        if (this.validationMsgEl && this.validationMsgEl.textContent === message) {
          this.validationMsgEl.style.display = 'none';
        }
      }, 4000);
    }
  }

  clearValidation() {
    if (!this.validationMsgEl) return;
    this.validationMsgEl.textContent = '';
    this.validationMsgEl.style.display = 'none';
  }
}
