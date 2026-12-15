import { AnimationEngine } from '../assets/js/animation.js';
import { lessons } from '../scripts/data/replay-lessons.js';
import assert from 'assert';
import { Visualizer, BIRD_SPECIES } from '../assets/js/visualizer.js';
import { generateExplanation } from '../assets/js/explanations.js';
import { OperationTracker } from '../assets/js/operation-history.js';
import { bubbleSort } from '../assets/algorithms/bubble.js';

console.log('=== RUNNING VISUALIZER & STEP ENGINE TESTS ===');

// Minimal lightweight mock DOM
class MockElement {
  constructor(tagName = 'div') {
    this.tagName = tagName.toUpperCase();
    this.className = '';
    this._innerHTML = '';
    this.textContent = '';
    this.attributes = {};
    this.children = [];
    this.style = {};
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
  get fullHTML() {
    return this.innerHTML + this.children.map(c => c.fullHTML).join('');
  }
  querySelectorAll(sel) {
    const results = [];
    function search(node) {
      for (const child of node.children) {
        if (sel.startsWith('.')) {
          const cls = sel.slice(1);
          if (child.className.includes(cls) || child.classList.contains(cls)) results.push(child);
        } else if (sel.startsWith('#')) {
          if (child.id === sel.slice(1)) results.push(child);
        } else if (child.tagName.toLowerCase() === sel.toLowerCase()) {
          results.push(child);
        }
        search(child);
      }
    }
    search(this);
    return results;
  }
}

global.document = {
  createElement: (tag) => new MockElement(tag),
  getElementById: (id) => new MockElement('div')
};

global.localStorage = {
  store: {},
  getItem(k) { return this.store[k] || null; },
  setItem(k, v) { this.store[k] = String(v); },
  removeItem(k) { delete this.store[k]; }
};

const visEl = new MockElement('div');
const auxEl = new MockElement('div');
const vis = new Visualizer(visEl, auxEl);

// Test 1: Verify all NatureView bird species exist
console.log('Test 1: Bird species definition...');
const expectedBirds = ['duck', 'dove', 'eagle', 'owl', 'parrot', 'penguin', 'flamingo'];
const expectedEmojis = ['🦆', '🕊️', '🦅', '🦉', '🦜', '🐧', '🦩'];
expectedBirds.forEach((b, idx) => {
  assert.ok(BIRD_SPECIES[b], `Bird species ${b} should exist`);
  assert.strictEqual(BIRD_SPECIES[b].emoji, expectedEmojis[idx], `Emoji for ${b} should match`);
});
console.log('✓ All 7 NatureView bird species verified (Duck, Dove, Eagle, Owl, Parrot, Penguin, Flamingo)');

// Test 2: Event generation & manual stepping
console.log('Test 2: Event generation & manual stepping...');
const tracker = bubbleSort([7, 3, 9, 1, 5], 'asc');
const events = tracker.getEvents();
assert.ok(events.length > 5, 'BubbleSort should generate events');

// Render initial state in NatureView Mode
vis.render(events[0], 'bubble');
let barSlots = visEl.querySelectorAll('.bar-slot');
assert.strictEqual(barSlots.length, 5, 'Should render 5 element slots');
console.log('✓ NatureView renders 5 elements correctly');

// Test 3: NatureView Mode renders UNIFORM bird species for the whole array
console.log('Test 3: NatureView uniform species check...');
for (const species of expectedBirds) {
  vis.setBirdSpecies(species);
  vis.render(events[2], 'bubble'); // intermediate event with comparing highlights

  const html = visEl.fullHTML;
  const targetEmoji = BIRD_SPECIES[species].emoji;

  // Verify that the target emoji appears 5 times (once per element)
  const matches = html.split(targetEmoji).length - 1;
  assert.strictEqual(matches, 5, `Expected 5 occurrences of ${targetEmoji} for species ${species}, found ${matches}`);

  // Verify no other bird species emoji appears in the HTML!
  for (const other of expectedBirds) {
    if (other !== species) {
      const otherEmoji = BIRD_SPECIES[other].emoji;
      assert.ok(!html.includes(otherEmoji), `Array must NOT contain ${otherEmoji} when in ${species} mode!`);
    }
  }
}
console.log('✓ Uniform bird species strictly enforced across all 7 NatureView bird species without mixing');

// Test 4: Dynamic explanations quality check
console.log('Test 4: Dynamic explanation check across algorithms...');
const testAlgos = ['bubble', 'selection', 'insertion', 'merge', 'quick', 'heap', 'shell', 'counting', 'radix', 'bucket', 'cocktail', 'tim'];

for (const algoId of testAlgos) {
  const dummyEvent = {
    step: 2,
    type: 'compare',
    indices: [1, 2],
    values: [15, 8],
    arraySnapshot: [3, 15, 8, 22],
    meta: { gap: 2 }
  };
  const exp = generateExplanation(dummyEvent, algoId, 'asc', 10);
  assert.ok(exp.badge, `${algoId} explanation missing badge`);
  assert.ok(exp.title, `${algoId} explanation missing title`);
  assert.ok(exp.description.includes('15') && exp.description.includes('8'), `${algoId} description should mention values`);
  assert.ok(exp.reason, `${algoId} explanation missing reason`);
  assert.ok(exp.meaning, `${algoId} explanation missing meaning`);
  assert.ok(exp.nextStep, `${algoId} explanation missing nextStep`);
}
console.log('✓ Rich explanations validated across all 12 algorithms');

// Replay the same sample that the page generator embeds in each lesson.
const { ALGORITHMS: registry } = await import('../assets/algorithms/index.js');
for (const [id, algorithm] of Object.entries(registry)) {
  const [sample] = lessons[id];
  const events = algorithm.sort([...sample]).getEvents();
  assert.deepStrictEqual(events.at(-1).arraySnapshot, [...sample].sort((a,b) => a-b));
  const player = new AnimationEngine();
  player.loadEvents(events);
  assert.strictEqual(player.isPlaying, false);
  player.play();
  player.setSpeed(450);
  player.pause();
  player.stepForward();
  player.stepBackward();
  assert.strictEqual(player.currentIndex, 0);
  player.jumpToStep(events.length - 2);
  player.play();
  player.stepForward();
  assert.strictEqual(player.isPlaying, false);
  player.play();
  assert.strictEqual(player.currentIndex, 0);
  player.reset();
  assert.strictEqual(player.isPlaying, false);
  player.destroy();
}

console.log('\n🎉 ALL VISUALIZER & STEP TESTS PASSED!');
