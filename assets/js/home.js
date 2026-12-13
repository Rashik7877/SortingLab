/**
 * SortingLab — Homepage Controller
 * Powers the interactive hero NatureView preview and the embedded interactive assessment widget.
 */

import { initMobileNav } from './nav.js';
import { ChallengeEngine } from './challenge.js';
import { ALGORITHM_ORDER, COMPLEXITY_DATA, ID_TO_SLUG } from './complexity.js';
import { getAllAlgorithms } from '../algorithms/index.js';
import { bubbleSort } from '../algorithms/bubble.js';
import { Visualizer, PRIMARY_BIRD_KEYS, NATURE_BIRDS } from './visualizer.js';

export class HomeController {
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

    const nextBtn = document.getElementById('btn-hero-step');
    const prevBtn = document.getElementById('btn-hero-prev');
    const resetBtn = document.getElementById('btn-hero-reset');
    const counterEl = document.getElementById('hero-step-counter');
    const speciesLabel = document.getElementById('hero-bird-label');

    const updateHeroUI = () => {
      if (this.heroVisualizer && this.heroEvents && this.heroEvents[this.heroStepIndex]) {
        this.heroVisualizer.render(this.heroEvents[this.heroStepIndex], 'bubble');
      }
      if (counterEl && this.heroEvents && this.heroEvents.length > 0) {
        const total = Math.max(0, this.heroEvents.length - 1);
        counterEl.textContent = `Step ${this.heroStepIndex} of ${total}`;
      }
      if (prevBtn) {
        prevBtn.disabled = this.heroStepIndex <= 0;
      }
      if (nextBtn && this.heroEvents) {
        nextBtn.disabled = this.heroStepIndex >= this.heroEvents.length - 1;
      }
    };

    const generateHeroArray = () => {
      // 6 random integers between 12 and 98
      const sampleArr = Array.from({ length: 6 }, () => Math.floor(Math.random() * 85) + 12);
      const tracker = bubbleSort([...sampleArr], 'asc');
      this.heroEvents = tracker.getEvents();
      this.heroStepIndex = 0;

      // Random bird species per session
      const randomBird = PRIMARY_BIRD_KEYS[Math.floor(Math.random() * PRIMARY_BIRD_KEYS.length)];
      this.heroVisualizer.setBirdSpecies(randomBird);
      if (speciesLabel) {
        const info = NATURE_BIRDS[randomBird] || NATURE_BIRDS.duck;
        speciesLabel.textContent = `${info.emoji} ${info.name}`;
      }

      updateHeroUI();
    };

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (this.heroEvents && this.heroStepIndex < this.heroEvents.length - 1) {
          this.heroStepIndex++;
          updateHeroUI();
        }
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (this.heroStepIndex > 0) {
          this.heroStepIndex--;
          updateHeroUI();
        }
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        generateHeroArray();
      });
    }

    // Initialize initial 6-element session
    generateHeroArray();
  }

  /**
   * 2. Interactive Assessment Section (Priority Section 3)
   */
  initInteractiveAssessment() {
    const container = document.getElementById('home-assessment-mount');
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

      this.challengeEngine = new ChallengeEngine(algoId, container, {
        algoName: algoName,
        nextAlgoUrl: `/algorithms/${slug}/`
      });
      this.challengeEngine.init();
    };

    algoChips.forEach(chip => {
      chip.addEventListener('click', () => {
        const targetAlgo = chip.getAttribute('data-algo');
        if (targetAlgo) {
          mountChallenge(targetAlgo);
        }
      });
    });

    // Mount initial challenge (bubble sort)
    mountChallenge('bubble');
  }
}

function bootHomePage() {
  const home = new HomeController();
  home.init();
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootHomePage);
  } else {
    bootHomePage();
  }
}
