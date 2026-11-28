/**
 * SortingLab — Homepage Integration Test
 * Verifies that HomeController initializes Live NatureView Preview and Interactive Assessment properly.
 */

import assert from 'assert';

class MockElement {
  constructor(tagName = 'div') {
    this.tagName = tagName.toUpperCase();
    this.className = '';
    this._innerHTML = '';
    this.textContent = '';
    this.attributes = {};
    this.children = [];
    this.style = {};
    this.listeners = {};
    this.disabled = false;
    this.value = '';
    this.classList = {
      _classes: new Set(),
      add: (c) => this.classList._classes.add(c),
      remove: (c) => this.classList._classes.delete(c),
      contains: (c) => this.classList._classes.has(c),
      toggle: (c, force) => {
        if (force === undefined) {
          if (this.classList._classes.has(c)) this.classList._classes.delete(c);
          else this.classList._classes.add(c);
        } else if (force) {
          this.classList._classes.add(c);
        } else {
          this.classList._classes.delete(c);
        }
      }
    };
  }

  set innerHTML(val) {
    this._innerHTML = val;
    if (val === '') this.children = [];
  }
  get innerHTML() {
    return this._innerHTML || '';
  }

  setAttribute(k, v) { this.attributes[k] = String(v); }
  getAttribute(k) { return this.attributes[k] || null; }
  appendChild(child) { this.children.push(child); return child; }

  addEventListener(type, fn) {
    if (!this.listeners[type]) this.listeners[type] = [];
    this.listeners[type].push(fn);
  }

  click() {
    if (this.listeners['click']) {
      for (const fn of this.listeners['click']) {
        fn({ target: this });
      }
    }
  }

  querySelector(sel) {
    return this.querySelectorAll(sel)[0] || null;
  }

  querySelectorAll(sel) {
    const results = [];
    const check = (node) => {
      let match = false;
      if (sel.startsWith('#') && node.id === sel.slice(1)) match = true;
      else if (sel.startsWith('.') && (node.className.includes(sel.slice(1)) || node.classList.contains(sel.slice(1)))) match = true;
      else if (node.tagName && node.tagName.toLowerCase() === sel.toLowerCase()) match = true;
      if (match) results.push(node);
      for (const child of node.children) check(child);
    };
    for (const child of this.children) check(child);
    return results;
  }
}

const elements = {};
function getOrCreate(id, tag = 'div') {
  if (!elements[id]) {
    elements[id] = new MockElement(tag);
    elements[id].id = id;
  }
  return elements[id];
}

// Set up Mock DOM
const stage = getOrCreate('hero-vis-stage');
const nextBtn = getOrCreate('btn-hero-step', 'button');
const prevBtn = getOrCreate('btn-hero-prev', 'button');
const resetBtn = getOrCreate('btn-hero-reset', 'button');
const counterEl = getOrCreate('hero-step-counter', 'span');
const speciesLabel = getOrCreate('hero-bird-label', 'span');
const assessmentMount = getOrCreate('home-assessment-mount');

// Create algorithm chips
const chips = ['bubble', 'selection', 'insertion', 'merge', 'quick', 'heap'].map(algo => {
  const chip = new MockElement('button');
  chip.className = 'assessment-algo-chip';
  chip.setAttribute('data-algo', algo);
  return chip;
});

global.document = {
  getElementById: (id) => elements[id] || null,
  createElement: (tag) => new MockElement(tag),
  querySelectorAll: (sel) => {
    if (sel === '.assessment-algo-chip') return chips;
    return [];
  },
  addEventListener: () => {}
};
global.localStorage = {
  getItem: () => null,
  setItem: () => {}
};

// Import HomeController
const { HomeController } = await import('../assets/js/home.js');

console.log('=== RUNNING HOMEPAGE CONTROLLER TESTS ===\n');

const home = new HomeController();
home.init();

// 1. Verify NatureView Live Hero Preview
assert(stage.children.length > 0, 'Stage should contain NatureView wrapper');
const wrapper = stage.children[0];
assert(wrapper.className.includes('visualizer-birds-wrapper'), 'Wrapper has visualizer-birds-wrapper class');
assert.strictEqual(wrapper.children.length, 6, 'NatureView must render exactly 6 bird elements by default');
console.log('✓ Stage contains visualizer-birds-wrapper with exactly 6 elements');

// Verify initial step counter
console.log(`Initial Counter: "${counterEl.textContent}"`);
assert(counterEl.textContent.startsWith('Step 0 of'), 'Initial counter starts at Step 0');
assert.strictEqual(prevBtn.disabled, true, 'Previous button must be disabled at Step 0');
assert.strictEqual(nextBtn.disabled, false, 'Next button must be enabled at Step 0');

// Test Next Step
nextBtn.click();
console.log(`After Next Click: "${counterEl.textContent}"`);
assert(counterEl.textContent.startsWith('Step 1 of'), 'Counter increments to Step 1');
assert.strictEqual(prevBtn.disabled, false, 'Previous button enabled after advancing to Step 1');

// Test Prev Step
prevBtn.click();
console.log(`After Prev Click: "${counterEl.textContent}"`);
assert(counterEl.textContent.startsWith('Step 0 of'), 'Counter decrements back to Step 0');
assert.strictEqual(prevBtn.disabled, true, 'Previous button disabled again at Step 0');

// Test Shuffle
resetBtn.click();
console.log(`After Shuffle Click: "${counterEl.textContent}"`);
assert(counterEl.textContent.startsWith('Step 0 of'), 'Shuffle resets counter to Step 0');
assert.strictEqual(stage.children[0].children.length, 6, 'Shuffle generates new array of 6 elements');
console.log('✓ NatureView hero preview navigation and shuffle verified!\n');

// 2. Verify Interactive Assessment Section
assert(assessmentMount.innerHTML.includes('challenge-intro-card'), 'Assessment intro card is mounted');
assert(assessmentMount.innerHTML.includes('Test Your Understanding: Bubble Sort'), 'Bubble Sort challenge mounted by default');
console.log('✓ Assessment mounted into #home-assessment-mount for Bubble Sort');

// Test Start Challenge
assert(home.challengeEngine !== null, 'challengeEngine is instantiated');
home.challengeEngine.startChallenge();
assert(assessmentMount.innerHTML.includes('challenge-question-text'), 'Question view rendered upon starting');
console.log('✓ Start Challenge renders interactive question view');

// Test Answer Submission
const currentQ = home.challengeEngine.questions[0];
home.challengeEngine.selectOption(currentQ.correctIndex);
home.challengeEngine.submitAnswer();
assert(assessmentMount.innerHTML.includes('challenge-explanation-card'), 'Explanation card rendered after submission');
console.log('✓ Question submission reveals step-by-step explanation card');

// Test Chip Switching
chips[3].click(); // 'merge' chip
assert(home.currentAlgoId === 'merge', 'Current algo switched to merge');
assert(assessmentMount.innerHTML.includes('Merge Sort'), 'Merge Sort challenge mounted');
console.log('✓ Chip switching successfully updates algorithm challenge to Merge Sort');

console.log('\n🎉 ALL HOMEPAGE INTERACTIVE TESTS PASSED CLEANLY!\n');
