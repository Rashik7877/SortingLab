/**
 * SortingLab — Homepage Controller
 * Powers the interactive hero NatureView preview and the embedded interactive assessment widget.
 */

import { initMobileNav } from './nav.js';
import { ChallengeEngine } from './challenge.js';
import { ALGORITHM_ORDER, COMPLEXITY_DATA, ID_TO_SLUG } from './complexity.js';
import { getAllAlgorithms } from '../algorithms/index.js';
import { bubbleSort } from '../assets/algorithms/bubble.js';
import { Visualizer, PRIMARY_BIRD_KEYS, NATURE_BIRDS } from './visualizer.js';

class HomeController {
  constructor() {
    this.challengeEngine = null;
    this.currentAlgoId = 'bubble';
    this.heroVisualizer = null;
    this.heroEvents = [];
    this.heroStepIndex = 0;
  }

  init() {
    initMobileNav();
    this.initHeroPreview();
    this.initInteractiveAssessment();
  }

  /**
   * 1. Interactive NatureView Hero Preview
   */
  initHeroPreview() {
    const stage = document.getElementById('hero-vis-stage');
    if (!stage) return;

    this.heroVisualizer = new Visualizer(stage, null);
    // Pick a fun bird for the hero
    this.heroVisualizer.setBirdSpecies('duck');

    const sampleArr = [45, 12, 89, 23, 67, 34];
    const tracker = bubbleSort([...sampleArr], 'asc');
    this.heroEvents = tracker.getEvents();
    this.heroStepIndex = 0;

    // Render initial state
    if (this.heroEvents.length > 0) {
      this.heroVisualizer.render(this.heroEvents[0], 'bubble');
    }

    const nextBtn = document.getElementById('btn-hero-step');
    const resetBtn = document.getElementById('btn-hero-reset');
    const counterEl = document.getElementById('hero-step-counter');

    const updateHeroUI = () => {
      if (this.heroVisualizer && this.heroEvents[this.heroStepIndex]) {
        this.heroVisualizer.render(this.heroEvents[this.heroStepIndex], 'bubble');
      }
      if (counterEl) {
        counterEl.textContent = `Step ${this.heroStepIndex} of ${this.heroEvents.length - 1}`;
      }
      if (nextBtn) {
        nextBtn.disabled = this.heroStepIndex >= this.heroEvents.length - 1;
      }
    };

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (this.heroStepIndex < this.heroEvents.length - 1) {
          this.heroStepIndex++;
          updateHeroUI();
        }
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        this.heroStepIndex = 0;
        // Optionally rotate bird species on reset
        const randomBird = PRIMARY_BIRD_KEYS[Math.floor(Math.random() * PRIMARY_BIRD_KEYS.length)];
        this.heroVisualizer.setBirdSpecies(randomBird);
        const speciesLabel = document.getElementById('hero-bird-label');
        if (speciesLabel) {
          const info = NATURE_BIRDS[randomBird];
          speciesLabel.textContent = `${info.emoji} ${info.name}`;
        }
        updateHeroUI();
      });
    }
  }

  /**
   * 2. Interactive Assessment Section (Priority Section 3)
   */
  initInteractiveAssessment() {
    const container = document.getElementById('home-assessment-mount');
    const algoSelect = document.getElementById('home-assessment-algo-select');
    const algoChips = document.querySelectorAll('.assessment-algo-chip');

    if (!container) return;

    const mountChallenge = (algoId) => {
      this.currentAlgoId = algoId;
      const meta = COMPLEXITY_DATA[algoId] || {};
      const algoName = meta.name || algoId;
      const slug = ID_TO_SLUG[algoId] || `${algoId}-sort`;

      // Update chip active states
      algoChips.forEach(chip => {
        const isCurrent = chip.getAttribute('data-algo') === algoId;
        chip.classList.toggle('active', isCurrent);
        chip.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
      });

      if (algoSelect) {
        algoSelect.value = algoId;
      }

      this.challengeEngine = new ChallengeEngine(algoId, container, {
        algoName: algoName,
        nextAlgoUrl: `/algorithms/${slug}/`
      });
      this.challengeEngine.init();
    };

    if (algoSelect) {
      algoSelect.addEventListener('change', (e) => {
        mountChallenge(e.target.value);
      });
    }

    algoChips.forEach(chip => {
      chip.addEventListener('click', () => {
        const targetAlgo = chip.getAttribute('data-algo');
        mountChallenge(targetAlgo);
      });
    });

    // Mount initial challenge (bubble sort)
    mountChallenge('bubble');
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const home = new HomeController();
  home.init();
});
