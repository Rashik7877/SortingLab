/**
 * SortingLab — Learning Center & Interactive Challenge Mode
 */

const CHALLENGE_QUESTIONS = [
  {
    id: 1,
    title: 'Stability in Sorting (Scenario)',
    scenario: 'You have a list of students sorted alphabetically by Name. Now you want to sort them by Grade (highest to lowest) without changing the relative alphabetical order of students with equal grades.',
    question: 'Which sorting algorithm must you choose to preserve the alphabetical tie-breaker?',
    relatedLesson: { label: 'Stable vs. Unstable Sorting Guide', url: '/learn/stable-and-unstable-sorting/' },
    options: [
      { text: 'A stable algorithm like Merge Sort or Insertion Sort', correct: true, reason: 'Correct: stable algorithms preserve the input relative order of elements with equal keys.' },
      { text: 'An unstable algorithm like Quick Sort or Heap Sort', correct: false, reason: 'Incorrect: Quick Sort and Heap Sort perform long-distance swaps that can scramble the alphabetical tie-breaker.' },
      { text: 'Selection Sort', correct: false, reason: 'Incorrect: standard array Selection Sort is unstable because swapping the minimum can jump past equal keys.' },
      { text: 'Any algorithm will preserve ties automatically', correct: false, reason: 'Incorrect: stability is a specific guarantee that only stable algorithms satisfy.' }
    ],
    explanation: 'A stable sort guarantees that elements with equal keys maintain their original relative input order. If two students have grade 95, a stable sort preserves who was alphabetically first.'
  },
  {
    id: 2,
    title: 'Bubble Sort Pass Dry Run',
    scenario: 'Given initial array: [34, 12, 64, 8, 25]. One standard Bubble Sort pass (ascending) bubbles the largest unsorted element to the end.',
    question: 'What is the array state after completing Pass 1?',
    relatedLesson: { label: 'Bubble Sort Lesson & Visualizer', url: '/algorithms/bubble-sort/' },
    options: [
      { text: '[12, 34, 8, 25, 64]', correct: true, reason: 'Correct: (34,12) swaps, (34,64) stays, then 64 swaps past 8 and 25 to settle at the end.' },
      { text: '[8, 12, 25, 34, 64]', correct: false, reason: 'Incorrect: [8, 12, 25, 34, 64] is the final sorted result after multiple passes, not Pass 1.' },
      { text: '[34, 12, 8, 25, 64]', correct: false, reason: 'Incorrect: 34 > 12 on the very first comparison, so 34 and 12 must swap immediately.' },
      { text: '[12, 8, 25, 34, 64]', correct: false, reason: 'Incorrect: 34 is smaller than 64 so it stops at index 1 in Pass 1 and does not bubble past 8 and 25 yet.' }
    ],
    explanation: 'Pass 1 compares (34,12)→swap [12,34,64,8,25], (34,64)→no swap, (64,8)→swap [12,34,8,64,25], (64,25)→swap [12,34,8,25,64]. The maximum element (64) settles at the end.'
  },
  {
    id: 3,
    title: 'Theoretical Comparison Lower Bound',
    scenario: 'You are sorting an arbitrary array of n objects using only pairwise comparisons (<, >, ==).',
    question: 'What is the mathematically proven worst-case lower bound for any comparison-based sort?',
    relatedLesson: { label: 'Time Complexity & Big-O Guide', url: '/learn/time-complexity-explained/' },
    options: [
      { text: 'Ω(n log n)', correct: true, reason: 'Correct: a binary decision tree with n! permutation leaves has height at least ceil(log₂(n!)) = Ω(n log n).' },
      { text: 'Ω(n)', correct: false, reason: 'Incorrect: n comparisons can only verify sorted order or find a min/max, not distinguish n! permutations.' },
      { text: 'Ω(log n)', correct: false, reason: 'Incorrect: O(log n) is the complexity of Binary Search, not sorting n elements.' },
      { text: 'Ω(n²)', correct: false, reason: 'Incorrect: O(n²) is an upper bound for elementary sorts like Bubble Sort, not a lower bound for all comparison sorts.' }
    ],
    explanation: 'Any comparison sort can be modeled as a decision tree with n! leaves. The height of the binary decision tree is at least log₂(n!) = Ω(n log n).'
  },
  {
    id: 4,
    title: 'Nearly-Sorted Data Optimization',
    scenario: 'You are writing an algorithm for a real-time monitor where 99% of incoming elements are already in order, with only occasional out-of-place readings.',
    question: 'Which sorting algorithm achieves linear O(n) performance on nearly-sorted data with O(1) space?',
    relatedLesson: { label: 'Insertion Sort Lesson & Visualizer', url: '/algorithms/insertion-sort/' },
    options: [
      { text: 'Insertion Sort', correct: true, reason: 'Correct: Insertion Sort takes O(n + d) time where d is the inversion count, running in linear time when d is small.' },
      { text: 'Selection Sort', correct: false, reason: 'Incorrect: Selection Sort always performs n(n - 1)/2 comparisons even when data is almost sorted.' },
      { text: 'Heap Sort', correct: false, reason: 'Incorrect: Heap Sort builds a heap and extracts every item in O(n log n) regardless of initial order.' },
      { text: 'Standard Quick Sort (with end pivot)', correct: false, reason: 'Incorrect: nearly-sorted input can actually push naive end-pivot Quick Sort toward O(n²) worst-case behavior.' }
    ],
    explanation: 'Insertion Sort is adaptive: its runtime is O(n + d), where d is the number of inversions. For nearly-sorted data, d is tiny, yielding linear O(n) execution.'
  },
  {
    id: 5,
    title: 'Integer Key Range Trade-off',
    scenario: 'You have 1,000,000 integers to sort, but their values range between 1 and 100 (e.g., student age or exam score).',
    question: 'Which non-comparison algorithm sorts this data in linear O(n) time?',
    relatedLesson: { label: 'Counting Sort Lesson & Visualizer', url: '/algorithms/counting-sort/' },
    options: [
      { text: 'Counting Sort', correct: true, reason: 'Correct: Counting Sort runs in O(n + k) where n = 1,000,000 and k = 100, effectively O(n).' },
      { text: 'Merge Sort', correct: false, reason: 'Incorrect: Merge Sort is a comparison sort bounded by O(n log n) regardless of key range.' },
      { text: 'Quick Sort', correct: false, reason: 'Incorrect: Quick Sort performs O(n log n) comparisons and does not exploit the tiny key range directly like Counting Sort.' },
      { text: 'Bubble Sort', correct: false, reason: 'Incorrect: Bubble Sort would take O(n²) ≈ 10¹² operations on 1,000,000 items.' }
    ],
    explanation: 'Counting Sort operates in O(n + k) time. Here, k = 100 and n = 1,000,000, making O(n + k) effectively O(n) and vastly outperforming O(n log n) comparison sorts.'
  },
  {
    id: 6,
    title: 'Worst-Case Memory Guarantee',
    scenario: 'An autonomous flight control system requires sorting telemetry data with strict O(1) auxiliary RAM and guaranteed O(n log n) worst-case time with zero recursion stack risk.',
    question: 'Which algorithm meets both strict requirements?',
    relatedLesson: { label: 'Heap Sort Lesson & Visualizer', url: '/algorithms/heap-sort/' },
    options: [
      { text: 'Heap Sort', correct: true, reason: 'Correct: iterative Heap Sort guarantees O(n log n) worst-case time and strict O(1) auxiliary space.' },
      { text: 'Merge Sort (requires O(n) auxiliary memory)', correct: false, reason: 'Incorrect: standard Merge Sort allocates O(n) extra buffer memory.' },
      { text: 'Quick Sort (can degrade to O(n²) or exhaust call stack)', correct: false, reason: 'Incorrect: standard Quick Sort uses O(log n) to O(n) stack space and can degrade to O(n²) without fallback.' },
      { text: 'Tim Sort (requires auxiliary run memory)', correct: false, reason: 'Incorrect: Tim Sort requires O(n) temporary merge memory.' }
    ],
    explanation: 'Heap Sort is guaranteed O(n log n) in all cases, operates strictly in-place with O(1) auxiliary variables, and uses iterative sift-down with no recursion call stack overhead.'
  }
];

class ChallengeController {
  constructor() {
    this.currentIdx = 0;
    this.score = 0;
    this.answered = false;

    this.container = document.getElementById('challenge-container');
    this.scoreEl = document.getElementById('challenge-score');
    this.progressEl = document.getElementById('challenge-progress');
  }

  init() {
    if (!this.container) return;
    this.renderQuestion();
  }

  renderQuestion() {
    const q = CHALLENGE_QUESTIONS[this.currentIdx];
    this.answered = false;

    if (this.progressEl) {
      this.progressEl.textContent = `Question ${this.currentIdx + 1} of ${CHALLENGE_QUESTIONS.length}`;
    }
    if (this.scoreEl) {
      this.scoreEl.textContent = `Score: ${this.score} / ${this.currentIdx}`;
    }

    this.container.innerHTML = `
      <div class="challenge-card">
        <div class="challenge-header">
          <span class="challenge-badge">Challenge #${q.id}</span>
          <h3 class="challenge-title">${q.title}</h3>
        </div>

        <div class="challenge-scenario">${q.scenario}</div>
        <div class="challenge-question">${q.question}</div>

        <div class="challenge-options" id="options-group">
          ${q.options.map((opt, i) => `
            <button type="button" class="challenge-opt-btn" data-index="${i}">
              <span class="opt-indicator">${String.fromCharCode(65 + i)}</span>
              <span class="opt-text">${opt.text}</span>
            </button>
          `).join('')}
        </div>

        <div id="challenge-feedback" class="challenge-feedback" style="display: none;"></div>

        <div class="challenge-actions" style="display: none;" id="challenge-actions">
          ${this.currentIdx < CHALLENGE_QUESTIONS.length - 1
            ? `<button type="button" id="btn-next-question" class="btn-primary">Next Question →</button>`
            : `<button type="button" id="btn-restart-challenge" class="btn-primary">Restart Challenge ↺</button>`
          }
        </div>
      </div>
    `;

    // Bind option click
    const optButtons = this.container.querySelectorAll('.challenge-opt-btn');
    optButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        if (this.answered) return;
        const chosenIdx = parseInt(btn.getAttribute('data-index'), 10);
        this.handleAnswer(chosenIdx, optButtons);
      });
    });
  }

  handleAnswer(chosenIdx, optButtons) {
    this.answered = true;
    const q = CHALLENGE_QUESTIONS[this.currentIdx];
    const chosenOpt = q.options[chosenIdx];
    const feedbackEl = document.getElementById('challenge-feedback');
    const actionsEl = document.getElementById('challenge-actions');

    optButtons.forEach((btn, idx) => {
      btn.disabled = true;
      if (q.options[idx].correct) {
        btn.classList.add('correct');
      } else if (idx === chosenIdx) {
        btn.classList.add('incorrect');
      }
    });

    const correctIdx = q.options.findIndex(o => o.correct);
    const correctOpt = q.options[correctIdx];
    const distractorsHtml = q.options
      .map((opt, idx) => ({ opt, idx }))
      .filter(item => !item.opt.correct && item.opt.reason)
      .map(item => `<li><strong>${String.fromCharCode(65 + item.idx)}:</strong> ${item.opt.reason}</li>`)
      .join('');
    const lessonHtml = q.relatedLesson
      ? `<p style="margin-top:8px;"><a href="${q.relatedLesson.url}" class="inline-text-link">Related Lesson: ${q.relatedLesson.label} →</a></p>`
      : '';

    if (chosenOpt.correct) {
      this.score++;
      if (feedbackEl) {
        feedbackEl.className = 'challenge-feedback correct-feedback';
        feedbackEl.innerHTML = `
          <strong>✓ Correct!</strong>
          <p><strong>Correct Answer (${String.fromCharCode(65 + correctIdx)}):</strong> ${correctOpt.text}</p>
          <p>${q.explanation}</p>
          ${distractorsHtml ? `<ul style="margin:8px 0 0 18px;">${distractorsHtml}</ul>` : ''}
          ${lessonHtml}
        `;
        feedbackEl.style.display = 'block';
      }
    } else {
      if (feedbackEl) {
        feedbackEl.className = 'challenge-feedback incorrect-feedback';
        feedbackEl.innerHTML = `
          <strong>✕ Incorrect.</strong>
          <p><strong>Correct Answer (${String.fromCharCode(65 + correctIdx)}):</strong> ${correctOpt.text}</p>
          <p>${q.explanation}</p>
          ${distractorsHtml ? `<ul style="margin:8px 0 0 18px;">${distractorsHtml}</ul>` : ''}
          ${lessonHtml}
        `;
        feedbackEl.style.display = 'block';
      }
    }

    if (this.scoreEl) {
      this.scoreEl.textContent = `Score: ${this.score} / ${this.currentIdx + 1}`;
    }

    if (actionsEl) {
      actionsEl.style.display = 'flex';
      const nextBtn = document.getElementById('btn-next-question');
      const restartBtn = document.getElementById('btn-restart-challenge');

      if (nextBtn) {
        nextBtn.addEventListener('click', () => {
          this.currentIdx++;
          this.renderQuestion();
        });
      }

      if (restartBtn) {
        restartBtn.addEventListener('click', () => {
          this.currentIdx = 0;
          this.score = 0;
          this.renderQuestion();
        });
      }
    }
  }
}

function bootLearnPage() {
  const challenge = new ChallengeController();
  challenge.init();
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootLearnPage);
  } else {
    bootLearnPage();
  }
}
