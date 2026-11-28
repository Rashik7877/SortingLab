/**
 * SortingLab — Input Configuration Engine
 */

import { AppState, setOriginalArray, setSortOrder } from './state.js';

export const DEFAULT_SAMPLE = [45, 12, 89, 2, 33, 10, 56, 21];

export class InputManager {
  constructor() {
    this.customInputEl = null;
    this.validationMsgEl = null;
    this.sizeSliderEl = null;
    this.sizeDisplayEl = null;
    this.orderToggleEl = null;
  }

  init(elements = {}) {
    this.customInputEl = elements.customInput;
    this.validationMsgEl = elements.validationMsg;
    this.sizeSliderEl = elements.sizeSlider;
    this.sizeDisplayEl = elements.sizeDisplay;
    this.orderToggleEl = elements.orderToggle;

    this.bindEvents(elements);
    this.updateUIFromState();
  }

  bindEvents(elements) {
    if (elements.generateRandomBtn) {
      elements.generateRandomBtn.addEventListener('click', () => {
        const size = this.sizeSliderEl ? parseInt(this.sizeSliderEl.value, 10) : 8;
        this.generateRandomArray(size);
      });
    }

    if (elements.resetSampleBtn) {
      elements.resetSampleBtn.addEventListener('click', () => {
        this.resetToDefaultSample();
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

  generateRandomArray(size = 8, min = 1, max = 100) {
    const clampedSize = Math.max(5, Math.min(100, size));
    const randomArr = [];
    for (let i = 0; i < clampedSize; i++) {
      randomArr.push(Math.floor(Math.random() * (max - min + 1)) + min);
    }
    this.setArray(randomArr);
    this.showValidation(`Generated ${clampedSize} random integers between ${min} and ${max}.`, 'success');
  }

  resetToDefaultSample() {
    this.setArray([...DEFAULT_SAMPLE]);
    this.showValidation('Reset to default sample array (8 elements).', 'info');
  }

  parseInputString(str) {
    if (!str || str.trim() === '') {
      return { valid: false, error: 'Input cannot be empty. Please enter comma-separated numbers.' };
    }

    const tokens = str.split(',').map(s => s.trim()).filter(s => s !== '');
    if (tokens.length === 0) {
      return { valid: false, error: 'Please enter valid numbers separated by commas.' };
    }

    if (tokens.length < 5) {
      return { valid: false, error: 'Array must contain at least 5 numbers (current: ' + tokens.length + ').' };
    }

    if (tokens.length > 100) {
      return { valid: false, error: 'Array can have at most 100 numbers (current: ' + tokens.length + ').' };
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
    this.validationMsgEl.textContent = message;
    this.validationMsgEl.className = `input-validation-msg ${type}`;
    this.validationMsgEl.style.display = 'block';

    if (type === 'success' || type === 'info') {
      setTimeout(() => {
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
