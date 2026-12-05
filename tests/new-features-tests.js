/**
 * SortingLab — Comprehensive Feature & Bug-Fix Regression Test Suite
 * Tests:
 * 1. Dark / Light Theme System (default LIGHT, localStorage persistence, FOUC scripts)
 * 2. Sound Engine (default OFF, localStorage persistence, Web Audio triggers, mute safety)
 * 3. Share Visualization Link (serialization, parsing, validation, XSS/overflow guards, clipboard fallback)
 * 4. Execution PDF Export (short & long histories, multi-page numbering, exact stats, error handling)
 * 5. Visualizer Auxiliary Views & InputManager Reset Regression
 */

import assert from 'assert';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { ALGORITHMS } from '../assets/algorithms/index.js';
import { COMPLEXITY_DATA, getComplexity } from '../assets/js/complexity.js';
import { Visualizer } from '../assets/js/visualizer.js';
import { InputManager, DEFAULT_SAMPLE } from '../assets/js/input.js';
import { AppState } from '../assets/js/state.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

// Minimal DOM & Browser globals for Node unit testing
function createMockStore() {
  const store = {};
  return {
    getItem(k) { return Object.prototype.hasOwnProperty.call(store, k) ? store[k] : null; },
    setItem(k, v) { store[k] = String(v); },
    removeItem(k) { delete store[k]; },
    clear() { for (const k of Object.keys(store)) delete store[k]; }
  };
}

class MockNode {
  constructor(tagName = 'div') {
    this.tagName = tagName.toUpperCase();
    this.id = '';
    this.className = '';
    this._innerHTML = '';
    this.textContent = '';
    this.value = '';
    this.attributes = {};
    this.children = [];
    this.style = {};
    this.dataset = {};
    this.listeners = {};
    this.classList = {
      _set: new Set(),
      add: (c) => this.classList._set.add(c),
      remove: (c) => this.classList._set.delete(c),
      contains: (c) => this.classList._set.has(c),
      toggle: (c, force) => {
        if (force === undefined) {
          if (this.classList._set.has(c)) this.classList._set.delete(c);
          else this.classList._set.add(c);
        } else if (force) this.classList._set.add(c);
        else this.classList._set.delete(c);
      }
    };
  }
  set innerHTML(v) { this._innerHTML = v; if (v === '') this.children = []; }
  get innerHTML() { return this._innerHTML || ''; }
  setAttribute(k, v) { this.attributes[k] = String(v); }
  getAttribute(k) { return this.attributes[k] ?? null; }
  appendChild(c) { this.children.push(c); return c; }
  removeChild(c) { this.children = this.children.filter(x => x !== c); }
  insertBefore(c) { this.children.unshift(c); return c; }
  select() {}
  setSelectionRange() {}
  addEventListener(type, fn) {
    if (!this.listeners[type]) this.listeners[type] = [];
    this.listeners[type].push(fn);
  }
  click() {
    (this.listeners.click || []).forEach(fn => fn({ target: this }));
  }
}

const docElement = new MockNode('html');
const metaTheme = new MockNode('meta');
const themeBtn = new MockNode('button');
themeBtn.id = 'btn-theme-toggle';

global.localStorage = createMockStore();
global.CustomEvent = class CustomEvent {
  constructor(type, init = {}) {
    this.type = type;
    this.detail = init.detail;
  }
};

const dispatchedEvents = [];
global.window = {
  location: { origin: 'https://www.sortinglab.in' },
  dispatchEvent: (ev) => dispatchedEvents.push(ev),
  matchMedia: () => ({ matches: false }),
  innerWidth: 1280,
  atob: globalThis.atob,
  btoa: globalThis.btoa
};

global.document = {
  documentElement: docElement,
  body: new MockNode('body'),
  createElement: (t) => new MockNode(t),
  getElementById: (id) => (id === 'btn-theme-toggle' ? themeBtn : null),
  querySelector: (sel) => {
    if (sel === 'meta[name="theme-color"]') return metaTheme;
    return null;
  },
  querySelectorAll: (sel) => {
    if (sel.includes('btn-theme-toggle')) return [themeBtn];
    return [];
  },
  execCommand: () => true
};

console.log('=== RUNNING NEW FEATURES & BUG-FIX REGRESSION TESTS ===\n');

// ---------------------------------------------------------------------------
// 1. Theme System Tests
// ---------------------------------------------------------------------------
const { getSavedTheme, getTheme, applyTheme, toggleTheme, initThemeToggle, THEME_STORAGE_KEY } =
  await import('../assets/js/theme.js');

localStorage.clear();
assert.strictEqual(getSavedTheme(), 'light', 'Default theme on fresh visit must be LIGHT');
initThemeToggle();
assert.strictEqual(docElement.getAttribute('data-theme'), 'light', 'Root data-theme defaults to light');
assert.strictEqual(themeBtn.getAttribute('aria-pressed'), 'false', 'Theme toggle starts unpressed in light mode');

toggleTheme();
assert.strictEqual(getTheme(), 'dark', 'Toggling switches to dark');
assert.strictEqual(docElement.getAttribute('data-theme'), 'dark', 'Root data-theme updated to dark');
assert.strictEqual(localStorage.getItem(THEME_STORAGE_KEY), 'dark', 'Theme preference persisted to localStorage');
assert.strictEqual(metaTheme.getAttribute('content'), '#0e1017', 'Meta theme-color updated for dark mode');
assert.ok(dispatchedEvents.some(e => e.type === 'sortinglab:themechange' && e.detail.theme === 'dark'), 'Dispatches themechange event');

// Re-init simulates page reload restoring saved dark preference
initThemeToggle();
assert.strictEqual(docElement.getAttribute('data-theme'), 'dark', 'Persisted dark theme restored on revisit');
applyTheme('light', true);
assert.strictEqual(getTheme(), 'light', 'Switching back to light works');

// Verify anti-FOUC inline script & theme toggle exist on all HTML pages
const htmlPagesToCheck = [
  'index.html',
  '404.html',
  'algorithms/index.html',
  'algorithms/bubble-sort/index.html',
  'algorithms/merge-sort/index.html',
  'algorithms/tim-sort/index.html',
  'compare/index.html',
  'compare/all-sorting-algorithms/index.html',
  'learn/index.html',
  'learn/sorting-algorithms-in-java/index.html'
];
for (const rel of htmlPagesToCheck) {
  const html = fs.readFileSync(path.join(rootDir, rel), 'utf8');
  assert.ok(html.includes('sortinglab_theme'), `${rel} missing anti-FOUC theme script`);
  assert.ok(html.includes('btn-theme-toggle'), `${rel} missing theme toggle button`);
  assert.ok(!html.includes('href="https://github.com"'), `${rel} still contains generic github.com link`);
}
console.log('✓ 1. Light/Dark theme system & anti-FOUC across HTML pages verified');

// ---------------------------------------------------------------------------
// 2. Sound Toggle & Web Audio API Tests
// ---------------------------------------------------------------------------
let oscCount = 0;
let suspendedCount = 0;
global.window.AudioContext = class MockAudioContext {
  constructor() {
    this.state = 'running';
    this.currentTime = 0;
    this.destination = {};
  }
  createGain() {
    return {
      gain: { value: 1, setValueAtTime() {}, exponentialRampToValueAtTime() {} },
      connect() {}
    };
  }
  createOscillator() {
    oscCount++;
    return {
      type: 'sine',
      frequency: { setValueAtTime() {} },
      connect() {},
      start() {},
      stop() {}
    };
  }
  suspend() { suspendedCount++; this.state = 'suspended'; return Promise.resolve(); }
  resume() { this.state = 'running'; return Promise.resolve(); }
};

const { SoundEngine, SOUND_STORAGE_KEY } = await import('../assets/js/sound.js');
localStorage.clear();

const sound = new SoundEngine();
assert.strictEqual(sound.isEnabled(), false, 'Sound must default to OFF');
assert.strictEqual(sound.playForEvent({ type: 'compare', values: [10, 20], arraySnapshot: [10, 20] }), false, 'Sound must NOT play when OFF');
assert.strictEqual(oscCount, 0, 'AudioContext must not create oscillators when sound is OFF');

// Toggle ON and verify persistence + operations
sound.toggle();
assert.strictEqual(sound.isEnabled(), true, 'Sound toggles ON');
assert.strictEqual(localStorage.getItem(SOUND_STORAGE_KEY), 'on', 'Sound ON preference persisted');

sound.lastPlayedAt = 0;
assert.strictEqual(sound.playForEvent({ type: 'compare', values: [10, 20], arraySnapshot: [10, 20] }), true, 'Plays sound on compare');
sound.lastPlayedAt = 0;
assert.strictEqual(sound.playForEvent({ type: 'swap', values: [20, 10], arraySnapshot: [10, 20] }), true, 'Plays sound on swap');
sound.lastPlayedAt = 0;
assert.strictEqual(sound.playForEvent({ type: 'write', values: [15], arraySnapshot: [10, 15, 20] }), true, 'Plays sound on write');
assert.strictEqual(sound.playForEvent({ type: 'complete', values: [], arraySnapshot: [10, 15, 20] }), true, 'Plays sound on completion');
assert.ok(oscCount >= 5, 'Web Audio oscillators triggered for sorting events');

// Toggle OFF and verify reload persistence + immediate mute
sound.toggle();
assert.strictEqual(sound.isEnabled(), false, 'Sound toggles OFF');
assert.strictEqual(localStorage.getItem(SOUND_STORAGE_KEY), 'off', 'Sound OFF preference persisted');
assert.ok(suspendedCount >= 1, 'Suspends AudioContext when muted');
const prevOsc = oscCount;
assert.strictEqual(sound.playForEvent({ type: 'complete', arraySnapshot: [1, 2] }), false, 'Sound disabled when OFF');
assert.strictEqual(oscCount, prevOsc, 'No oscillators created after muting');

// Re-instantiate with 'on' persisted
localStorage.setItem(SOUND_STORAGE_KEY, 'on');
const soundReloaded = new SoundEngine();
assert.strictEqual(soundReloaded.isEnabled(), true, 'Restores persisted sound preference');
assert.strictEqual(soundReloaded.ctx, null, 'Does NOT initialize AudioContext before user gesture');
console.log('✓ 2. Sound toggle, Web Audio events, autoplay respect & persistence verified');

// ---------------------------------------------------------------------------
// 3. Share Visualization Link Tests
// ---------------------------------------------------------------------------
const {
  buildShareUrl,
  parseSharedConfig,
  copyTextToClipboard,
  triggerNativeShare
} = await import('../assets/js/share.js');

const sharedUrl = buildShareUrl({
  origin: 'https://www.sortinglab.in',
  slug: 'bubble-sort',
  algoId: 'bubble',
  array: [5, -2, 8, 1],
  order: 'desc',
  bird: 'owl',
  step: 3
});
assert.ok(sharedUrl.startsWith('https://www.sortinglab.in/algorithms/bubble-sort/?'), 'Preserves SEO route');
assert.ok(sharedUrl.includes('algo=bubble'), 'Includes algorithm identifier');
assert.ok(sharedUrl.includes('array=5%2C-2%2C8%2C1'), 'Includes array');
assert.ok(sharedUrl.includes('order=descending'), 'Includes sorting order');
assert.ok(sharedUrl.includes('bird=owl'), 'Includes visualization bird');

const parsedValid = parseSharedConfig(new URL(sharedUrl).search);
assert.strictEqual(parsedValid.hasSharedParams, true);
assert.strictEqual(parsedValid.valid, true);
assert.deepStrictEqual(parsedValid.array, [5, -2, 8, 1]);
assert.strictEqual(parsedValid.order, 'desc');
assert.strictEqual(parsedValid.bird, 'owl');
assert.strictEqual(parsedValid.step, 3);

// Also support ascending example URL structure from spec
const parsedSpecExample = parseSharedConfig('?array=5,2,8,1&order=ascending');
assert.strictEqual(parsedSpecExample.valid, true);
assert.deepStrictEqual(parsedSpecExample.array, [5, 2, 8, 1]);
assert.strictEqual(parsedSpecExample.order, 'asc');

// Reject malformed / oversized / injection payloads safely
const parsedBadChars = parseSharedConfig('?array=5,alert(1),8&order=ascending');
assert.strictEqual(parsedBadChars.valid, false);
assert.strictEqual(parsedBadChars.array, null);

const parsedTooShort = parseSharedConfig('?array=5,2');
assert.strictEqual(parsedTooShort.valid, false);
assert.strictEqual(parsedTooShort.array, null);

const parsedTooLong = parseSharedConfig(`?array=${Array.from({ length: 300 }, (_, i) => i).join(',')}`);
assert.strictEqual(parsedTooLong.valid, false);
assert.strictEqual(parsedTooLong.array, null);

const parsedGiantParam = parseSharedConfig(`?array=${'1,'.repeat(1200)}1`);
assert.strictEqual(parsedGiantParam.valid, false);

// Clipboard fallback test (no navigator.clipboard -> falls back to execCommand)
Object.defineProperty(global, 'navigator', { value: {}, configurable: true });
const copyRes = await copyTextToClipboard(sharedUrl);
assert.strictEqual(copyRes.success, true, 'Clipboard fallback succeeds via execCommand');
assert.strictEqual(copyRes.method, 'execCommand');

// Web Share API test
let nativeSharedPayload = null;
Object.defineProperty(global, 'navigator', {
  value: { share: async (payload) => { nativeSharedPayload = payload; } },
  configurable: true
});
const webShareRes = await triggerNativeShare({ url: sharedUrl, title: 'SortingLab', text: 'Bubble Sort' });
assert.strictEqual(webShareRes.shared, true);
assert.strictEqual(nativeSharedPayload.url, sharedUrl);
console.log('✓ 3. Share visualization URL builder, validator, clipboard fallback & Web Share verified');

// ---------------------------------------------------------------------------
// 4. PDF Execution Export Tests (Short + Long Histories + Error Handling)
// ---------------------------------------------------------------------------
const { buildExecutionPdfDocument } = await import('../assets/js/pdf-export.js');

// Short history (Bubble Sort on 6 elements)
const shortTracker = ALGORITHMS.bubble.sort([45, 12, 89, 23, 67, 34], 'asc');
const shortPdf = await buildExecutionPdfDocument({
  algorithmName: 'Bubble Sort',
  algoId: 'bubble',
  complexity: COMPLEXITY_DATA.bubble,
  tracker: shortTracker,
  sortOrder: 'asc',
  measuredRuntimeMs: 0.042
});
const shortBytes = new Uint8Array(shortPdf.output('arraybuffer'));
const shortHeader = String.fromCharCode(...shortBytes.slice(0, 5));
assert.strictEqual(shortHeader, '%PDF-', 'Generated PDF starts with valid %PDF- header');
assert.ok(shortBytes.byteLength > 1500, 'Short PDF has valid binary content');

// Long history (Bubble Sort reverse-sorted 24 elements -> hundreds of steps -> multi-page + page numbers)
const longArr = Array.from({ length: 24 }, (_, i) => 24 - i);
const longTracker = ALGORITHMS.bubble.sort(longArr, 'asc');
const longPdf = await buildExecutionPdfDocument({
  algorithmName: 'Bubble Sort',
  algoId: 'bubble',
  complexity: COMPLEXITY_DATA.bubble,
  tracker: longTracker,
  sortOrder: 'asc',
  measuredRuntimeMs: 0.512
});
const pageCount = longPdf.getNumberOfPages();
assert.ok(pageCount > 2, `Long history generates multi-page PDF (got ${pageCount} pages)`);
const page1Text = longPdf.internal.pages[1].join('\n');
const pageLastText = longPdf.internal.pages[pageCount].join('\n');
assert.ok(page1Text.includes('Bubble Sort'), 'PDF includes algorithm name');
assert.ok(page1Text.includes(`Comparisons: ${longTracker.comparisonCount}`), 'PDF includes exact comparison count');
assert.ok(page1Text.includes(`Swaps: ${longTracker.swapCount}`), 'PDF includes exact swap count');
assert.ok(page1Text.includes(`Writes: ${longTracker.writeCount}`), 'PDF includes exact write count');
assert.ok(pageLastText.includes(`Page ${pageCount} of ${pageCount}`), 'Multi-page PDF includes Page X of Y numbering');

// Error handling when tracker is missing
await assert.rejects(
  () => buildExecutionPdfDocument({ algorithmName: 'Bubble Sort', tracker: null }),
  /No sorting execution trace/
);
console.log(`✓ 4. Execution PDF export verified (short PDF: ${shortBytes.byteLength}B, long PDF: ${pageCount} pages)`);

// ---------------------------------------------------------------------------
// 5. Visualizer Auxiliary Views & InputManager Reset Regression Tests
// ---------------------------------------------------------------------------
for (const algoId of ['merge', 'counting', 'radix', 'bucket', 'tim']) {
  const visStage = new MockNode('div');
  const auxStage = new MockNode('div');
  const vis = new Visualizer(visStage, auxStage);
  const tracker = ALGORITHMS[algoId].sort([42, -5, 19, 0, 88, 12], 'asc');
  const events = tracker.getEvents();
  for (const ev of events) {
    vis.render(ev, algoId);
  }
  assert.ok(
    events.some(e => e.auxiliary !== null),
    `${algoId} emits auxiliary visualization events`
  );
}

// Verify InputManager binds btn-reset-sample properly
const resetBtn = new MockNode('button');
const customInput = new MockNode('input');
const im = new InputManager();
im.init({ customInput, resetSampleBtn: resetBtn });
im.setArray([99, 1, 50]);
assert.deepStrictEqual(Array.from(AppState.originalArray), [99, 1, 50]);
resetBtn.click();
assert.deepStrictEqual(Array.from(AppState.originalArray), DEFAULT_SAMPLE, 'Reset button restores DEFAULT_SAMPLE');
console.log('✓ 5. Visualizer auxiliary views (Merge/Counting/Radix/Bucket/Tim) & Reset button verified');

console.log('\n🎉 ALL NEW FEATURE & REGRESSION TESTS PASSED!');
