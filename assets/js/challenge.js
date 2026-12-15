/**
 * SortingLab — Interactive Challenge Engine
 * Manages the 10-question challenge on each algorithm page.
 * Handles state, instant feedback, scoring, explanation reveals, review mode, and localStorage persistence.
 */

import { getChallengeForAlgorithm } from './challenge-data.js';

const STORAGE_KEY = 'sortinglab_challenges';

export class ChallengeEngine {
  constructor(algoId, containerElement, options = {}) {
    this.algoId = algoId;
    this.algoName = options.algoName || 'Algorithm';
    this.nextAlgoUrl = options.nextAlgoUrl || '/algorithms/';
    this.ctaText = options.ctaText || 'Start Assessment (10 Questions) →';
    this.container = containerElement;
    this.questions = getChallengeForAlgorithm(algoId);
    this.currentIndex = 0;
    this.selectedOptionIndex = null;
    this.isAnswerSubmitted = false;
    this.userAnswers = []; // records { questionId, selectedIndex, isCorrect, correctIndex }
    this.score = 0;
    this.isStarted = false;
    this.isCompleted = false;
  }

  init() {
    if (!this.container) return;
    this.savedData = this.getSavedProgress();
    this.render();
  }

  getSavedProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      const data = JSON.parse(raw);
      return data[this.algoId] || null;
    } catch {
      return null;
    }
  }

  saveProgress(score, total) {
    try {
      const raw = localStorage.getItem(STORAGE_KEY) || '{}';
      const data = JSON.parse(raw);
      const prev = data[this.algoId];
      const best = prev ? Math.max(prev.bestScore || 0, score) : score;

      data[this.algoId] = {
        bestScore: best,
        lastScore: score,
        totalQuestions: total,
        completedAt: new Date().toISOString()
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      this.savedData = data[this.algoId];

      // Update badge if present in DOM
      const headerBadge = document.getElementById('challenge-best-badge');
      if (headerBadge) {
        headerBadge.textContent = `Best: ${best}/${total}`;
        headerBadge.style.display = 'inline-flex';
      }
    } catch (err) {
      console.warn('Could not persist challenge progress', err);
    }
  }

  startChallenge() {
    this.isStarted = true;
    this.currentIndex = 0;
    this.score = 0;
    this.userAnswers = [];
    this.selectedOptionIndex = null;
    this.isAnswerSubmitted = false;
    this.isCompleted = false;
    this.render();
  }

  restartChallenge() {
    this.startChallenge();
  }

  selectOption(index) {
    if (this.isAnswerSubmitted) return;
    this.selectedOptionIndex = index;
    this.render();
  }

  submitAnswer() {
    if (this.selectedOptionIndex === null || this.isAnswerSubmitted) return;

    const currentQ = this.questions[this.currentIndex];
    const isCorrect = this.selectedOptionIndex === currentQ.correctIndex;

    if (isCorrect) {
      this.score++;
    }

    this.userAnswers.push({
      question: currentQ,
      selectedIndex: this.selectedOptionIndex,
      isCorrect,
      correctIndex: currentQ.correctIndex
    });

    this.isAnswerSubmitted = true;
    this.render();
  }

  nextQuestion() {
    if (this.currentIndex + 1 < this.questions.length) {
      this.currentIndex++;
      this.selectedOptionIndex = null;
      this.isAnswerSubmitted = false;
      this.render();
    } else {
      this.isCompleted = true;
      this.saveProgress(this.score, this.questions.length);
      this.render();
    }
  }

  render() {
    if (!this.container) return;

    if (!this.isStarted) {
      this.renderEntryCard();
      return;
    }

    if (this.isCompleted) {
      this.renderResults();
      this.focusContent(".results-title");
      return;
    }

    this.renderQuestionView();
    if (this.isAnswerSubmitted) this.focusContent(".challenge-explanation-card");
    else if (this.selectedOptionIndex === null) this.focusContent(".challenge-question-text");
    else this.focusContent("#btn-check-answer");
  }

  focusContent(selector) {
    const el = this.container.querySelector?.(selector);
    if (!el?.focus) return;
    if (el.tagName !== 'BUTTON') el.tabIndex = -1;
    el.focus();
  }

  renderEntryCard() {
    const best = this.savedData ? `${this.savedData.bestScore}/${this.savedData.totalQuestions || 10}` : null;

    this.container.innerHTML = `
      <div class="challenge-card challenge-intro-card">
        <div class="challenge-header-content">
          <div class="challenge-badge-row">
            <span class="challenge-tag-pill">Interactive assessment</span>
            <span class="challenge-difficulty-pill">All skill levels</span>
            ${best ? `<span class="challenge-best-pill" id="challenge-best-badge">Best score: ${best}</span>` : ''}
          </div>
          <h2 class="challenge-title">Test Your Understanding: ${this.escapeHTML(this.algoName)}</h2>
          <p class="challenge-desc">
            Put your algorithm knowledge to the test with 10 carefully designed questions covering mechanics, complexity bounds, edge cases, stability, and real-world trade-offs. You will receive immediate step-by-step technical explanations for every question.
          </p>
          <div class="challenge-features-list">
            <div class="challenge-feature-item">
              <span class="feat-icon">·</span>
              <span>10 curated DSA questions</span>
            </div>
            <div class="challenge-feature-item">
              <span class="feat-icon">·</span>
              <span>Immediate technical explanations</span>
            </div>
            <div class="challenge-feature-item">
              <span class="feat-icon">·</span>
              <span>Performance analysis & review</span>
            </div>
          </div>
          <div class="challenge-action-row">
            <button type="button" class="btn-start-challenge" id="btn-start-challenge">
              <span>${this.escapeHTML(this.ctaText)}</span>
            </button>
          </div>
        </div>
      </div>
    `;

    const startBtn = this.container.querySelector('#btn-start-challenge');
    if (startBtn) {
      startBtn.addEventListener('click', () => this.startChallenge());
    }
  }

  renderQuestionView() {
    const q = this.questions[this.currentIndex];
    const total = this.questions.length;
    const progressPct = Math.round(((this.currentIndex + Number(this.isAnswerSubmitted)) / total) * 100);

    let codeBlockHtml = '';
    if (q.codeSnippet) {
      codeBlockHtml = `
        <div class="challenge-code-container">
          <pre class="challenge-code-block"><code>${this.escapeHTML(q.codeSnippet)}</code></pre>
        </div>
      `;
    }

    const optionsHtml = q.options.map((opt, idx) => {
      let optionClass = 'challenge-option-card';
      let icon = '<span class="option-radio-circle"></span>';

      if (this.selectedOptionIndex === idx) {
        optionClass += ' selected';
      }

      if (this.isAnswerSubmitted) {
        if (idx === q.correctIndex) {
          optionClass += ' option-correct';
          icon = '<span class="option-icon-check">✓</span>';
        } else if (this.selectedOptionIndex === idx) {
          optionClass += ' option-incorrect';
          icon = '<span class="option-icon-cross">✕</span>';
        } else {
          optionClass += ' option-disabled';
        }
      }

      return `
        <div class="${optionClass}" data-index="${idx}" role="button" tabindex="0" aria-label="Option ${idx + 1}: ${this.escapeHTML(opt)}">
          <div class="option-prefix">${icon}</div>
          <div class="option-content">${this.escapeHTML(opt)}</div>
        </div>
      `;
    }).join('');

    let feedbackHtml = '';
    if (this.isAnswerSubmitted) {
      const isCorrect = this.selectedOptionIndex === q.correctIndex;
      const isLast = this.currentIndex + 1 === total;
      const correctOptText = q.options[q.correctIndex] || '';
      const optionReasons = Array.isArray(q.optionReasons) ? q.optionReasons : [];
      const wrongBreakdown = q.options
        .map((opt, idx) => ({ opt, idx, reason: optionReasons[idx] }))
        .filter(item => item.idx !== q.correctIndex && item.reason);
      const lesson = q.relatedLesson;

      feedbackHtml = `
        <div class="challenge-explanation-card ${isCorrect ? 'exp-correct' : 'exp-incorrect'}">
          <div class="challenge-exp-header">
            <span class="exp-result-badge ${isCorrect ? 'badge-success' : 'badge-failure'}">
              ${isCorrect ? '✓ Correct Answer' : '✕ Incorrect'}
            </span>
            <span class="exp-type-tag">${this.escapeHTML(q.type.toUpperCase())}</span>
          </div>
          <div class="challenge-correct-answer-box">
            <strong>Correct Answer (${String.fromCharCode(65 + q.correctIndex)}):</strong>
            <span>${this.escapeHTML(correctOptText)}</span>
          </div>
          <p class="challenge-exp-text"><strong>Explanation:</strong> ${this.escapeHTML(q.explanation)}</p>
          ${wrongBreakdown.length > 0 ? `
            <div class="challenge-distractors-box">
              <div class="challenge-distractors-title">Why the other choices are incorrect:</div>
              <ul class="challenge-distractors-list">
                ${wrongBreakdown.map(item => `
                  <li>
                    <span class="distractor-opt-label">${String.fromCharCode(65 + item.idx)} (${this.escapeHTML(item.opt)}):</span>
                    <span>${this.escapeHTML(item.reason)}</span>
                  </li>
                `).join('')}
              </ul>
            </div>
          ` : ''}
          <div class="challenge-feedback-footer">
            ${lesson && lesson.url ? `
              <a href="${this.escapeHTML(lesson.url)}" class="challenge-lesson-link">
                <span>Related Lesson: ${this.escapeHTML(lesson.label)} →</span>
              </a>
            ` : '<span></span>'}
            <div class="challenge-next-action">
              <button type="button" class="btn-next-question" id="btn-next-question">
                <span>${isLast ? 'Complete Challenge & View Results →' : 'Next Question →'}</span>
              </button>
            </div>
          </div>
        </div>
      `;
    }

    this.container.innerHTML = `
      <div class="challenge-card challenge-active-card">
        <!-- Top Tracker Bar -->
        <div class="challenge-progress-header">
          <div class="challenge-step-info">
            <span class="challenge-q-num">Question ${this.currentIndex + 1} of ${total}</span>
            <span class="challenge-type-badge">${q.type}</span>
          </div>
          <div class="challenge-score-live">
            Score: <strong>${this.score}</strong>
          </div>
        </div>

        <div class="challenge-progress-track" role="progressbar" aria-label="Questions answered" aria-valuenow="${progressPct}">
          <div class="challenge-progress-fill" style="width: ${progressPct}%;"></div>
        </div>

        <!-- Question Body -->
        <div class="challenge-question-container">
          <h3 class="challenge-question-text">${this.escapeHTML(q.question)}</h3>
          ${codeBlockHtml}
          
          <div class="challenge-options-stack">
            ${optionsHtml}
          </div>

          ${!this.isAnswerSubmitted ? `
            <div class="challenge-submit-row">
              <button type="button" class="btn-check-answer ${this.selectedOptionIndex === null ? 'disabled' : ''}" id="btn-check-answer" ${this.selectedOptionIndex === null ? 'disabled' : ''}>
                Check Answer
              </button>
            </div>
          ` : ''}

          ${feedbackHtml}
        </div>
      </div>
    `;

    // Event listeners
    if (!this.isAnswerSubmitted) {
      const optionCards = this.container.querySelectorAll('.challenge-option-card');
      optionCards.forEach(card => {
        card.addEventListener('click', () => {
          const idx = parseInt(card.getAttribute('data-index'), 10);
          this.selectOption(idx);
        });
        card.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            const idx = parseInt(card.getAttribute('data-index'), 10);
            this.selectOption(idx);
          }
        });
      });

      const checkBtn = this.container.querySelector('#btn-check-answer');
      if (checkBtn) {
        checkBtn.addEventListener('click', () => this.submitAnswer());
      }
    } else {
      const nextBtn = this.container.querySelector('#btn-next-question');
      if (nextBtn) {
        nextBtn.addEventListener('click', () => this.nextQuestion());
      }
    }
  }

  renderResults() {
    const total = this.questions.length;
    const pct = Math.round((this.score / total) * 100);

    let classification = {
      label: 'Keep Practicing',
      pillClass: 'badge-needs-practice',
      desc: 'Review the algorithmic walkthrough above and step through the visualizer to strengthen your conceptual grasp.'
    };

    if (this.score >= 9) {
      classification = {
        label: 'Excellent Mastery',
        pillClass: 'badge-mastery',
        desc: `Outstanding! You have thoroughly mastered ${this.algoName}'s mechanics, invariants, complexity bounds, and edge cases.`
      };
    } else if (this.score >= 7) {
      classification = {
        label: 'Strong Understanding',
        pillClass: 'badge-strong',
        desc: `Solid job! You demonstrate a clear grasp of ${this.algoName} with only minor edge-case gaps.`
      };
    } else if (this.score >= 5) {
      classification = {
        label: 'Good Progress',
        pillClass: 'badge-good',
        desc: 'Good start. Spend time examining the step explanation panel during manual stepping to solidify your foundation.'
      };
    }

    const reviewItemsHtml = this.userAnswers.map((item, idx) => {
      const q = item.question;
      const isCorrect = item.isCorrect;
      const userOpt = q.options[item.selectedIndex];
      const correctOpt = q.options[item.correctIndex];

      return `
        <details class="review-item ${isCorrect ? 'review-item-correct' : 'review-item-incorrect'}">
          <summary class="review-summary">
            <span class="review-status-icon">${isCorrect ? '✓' : '✕'}</span>
            <span class="review-q-title">Q${idx + 1}: ${this.escapeHTML(q.question)}</span>
            <span class="review-tag">${q.type}</span>
          </summary>
          <div class="review-details-content">
            <div class="review-answer-row">
              <span class="review-label">Your Answer:</span>
              <span class="review-val ${isCorrect ? 'color-correct' : 'color-incorrect'}">${this.escapeHTML(userOpt)}</span>
            </div>
            <div class="review-answer-row">
              <span class="review-label">Correct Answer:</span>
              <span class="review-val color-correct">${this.escapeHTML(correctOpt)}</span>
            </div>
            <div class="review-exp-box">
              <strong>Technical Explanation:</strong> ${this.escapeHTML(q.explanation)}
            </div>
            ${Array.isArray(q.optionReasons) ? `
              <div class="review-distractors-box">
                <strong>Why other choices are incorrect:</strong>
                <ul class="challenge-distractors-list">
                  ${q.options.map((opt, oIdx) => (oIdx !== q.correctIndex && q.optionReasons[oIdx])
                    ? `<li><span class="distractor-opt-label">${String.fromCharCode(65 + oIdx)}:</span> ${this.escapeHTML(q.optionReasons[oIdx])}</li>`
                    : '').join('')}
                </ul>
              </div>
            ` : ''}
            ${q.relatedLesson && q.relatedLesson.url ? `
              <div class="review-lesson-row">
                <a href="${this.escapeHTML(q.relatedLesson.url)}" class="challenge-lesson-link">Related Lesson: ${this.escapeHTML(q.relatedLesson.label)} →</a>
              </div>
            ` : ''}
          </div>
        </details>
      `;
    }).join('');

    this.container.innerHTML = `
      <div class="challenge-card challenge-results-card">
        <div class="results-header">
          <div class="results-score-circle">
            <span class="results-score-num">${this.score}</span>
            <span class="results-score-denom">/ ${total}</span>
          </div>

          <div class="results-summary-info">
            <div class="results-badge-row">
              <span class="results-tier-badge ${classification.pillClass}">${classification.label}</span>
              <span class="results-pct-badge">${pct}% Accuracy</span>
            </div>
            <h3 class="results-title">Assessment Complete: ${this.escapeHTML(this.algoName)}</h3>
            <p>${this.score === total ? "Try a new input and explain the first three steps without looking at the hints." : "Review the " + (total - this.score) + " missed below. Explain each correction before retrying."}</p>
            <p class="results-desc">${classification.desc}</p>
          </div>
        </div>

        <div class="results-actions-bar">
          <button type="button" class="btn-retake-challenge" id="btn-retake-challenge">
            <span>Retake assessment</span>
          </button>
          <button type="button" class="btn-review-vis" id="btn-review-vis">
            <span>Return to visualizer</span>
          </button>
          <a href="${this.nextAlgoUrl}" class="btn-next-algo" id="btn-next-algo">
            <span>Next algorithm →</span>
          </a>
        </div>

        <!-- Question by question review breakdown -->
        <div class="results-review-section">
          <h4 class="results-review-heading">Question-by-Question Review (Click to Expand)</h4>
          <div class="results-review-stack">
            ${reviewItemsHtml}
          </div>
        </div>
      </div>
    `;

    const retakeBtn = this.container.querySelector('#btn-retake-challenge');
    if (retakeBtn) {
      retakeBtn.addEventListener('click', () => this.restartChallenge());
    }

    const reviewVisBtn = this.container.querySelector('#btn-review-vis');
    if (reviewVisBtn) {
      reviewVisBtn.addEventListener('click', () => {
        const visSec = document.getElementById('visualizer-section') ||
          document.querySelector('.workspace-stage-section, .vis-stage-section');
        if (visSec) {
          visSec.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }
  }

  escapeHTML(str) {
    if (!str) return '';
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }
}
