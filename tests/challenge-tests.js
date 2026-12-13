/**
 * SortingLab — Challenge Bank & Engine Tests
 * Asserts 100 unique questions, 12 algorithm challenge sets (10 questions each),
 * and basic functionality of the ChallengeEngine.
 */

import { QUESTION_BANK, ALGO_CHALLENGE_SETS, getChallengeForAlgorithm } from '../assets/js/challenge-data.js';

let passed = 0;
let failed = 0;

function assert(condition, message) {
  if (condition) {
    passed++;
  } else {
    failed++;
    console.error(`❌ FAIL: ${message}`);
  }
}

console.log('\n--- Running Challenge Bank Tests ---');

// 1. Assert exactly 100 questions
const questionKeys = Object.keys(QUESTION_BANK);
assert(questionKeys.length === 100, `Question bank has exactly 100 questions (got ${questionKeys.length})`);

// 2. Assert all keys q1 to q100 exist
let allNumbered = true;
for (let i = 1; i <= 100; i++) {
  if (!QUESTION_BANK[`q${i}`]) {
    allNumbered = false;
    console.error(`Missing question q${i}`);
  }
}
assert(allNumbered, 'All IDs q1 through q100 are present in the question bank');

// 3. Assert question structure integrity
let allValidStructure = true;
for (const [id, q] of Object.entries(QUESTION_BANK)) {
  if (q.id !== id) allValidStructure = false;
  if (!q.question || typeof q.question !== 'string') allValidStructure = false;
  if (!Array.isArray(q.options) || q.options.length !== 4) allValidStructure = false;
  if (typeof q.correctIndex !== 'number' || q.correctIndex < 0 || q.correctIndex > 3) allValidStructure = false;
  if (!q.explanation || typeof q.explanation !== 'string') allValidStructure = false;
  if (!q.type) allValidStructure = false;
  if (!q.difficulty) allValidStructure = false;
  if (!Array.isArray(q.optionReasons) || q.optionReasons.length !== 4 || q.optionReasons.some(r => !r || typeof r !== 'string')) {
    allValidStructure = false;
  }
  if (!q.relatedLesson || !q.relatedLesson.url || !q.relatedLesson.label) {
    allValidStructure = false;
  }
}
assert(allValidStructure, 'All 100 questions have valid properties (4 options, correctIndex 0-3, explanation, optionReasons, relatedLesson)');
assert(QUESTION_BANK.q10.correctIndex === 3 && QUESTION_BANK.q10.options[3] === '[11, 12, 25, 22, 64]', 'q10 Selection Sort trace fix verified');
assert(!QUESTION_BANK.q72.options[1].includes('sys.sort'), 'q72 Python list.sort() fix verified');

// 4. Assert all 12 algorithms have exactly 10 assigned questions
const requiredAlgos = [
  'bubble', 'selection', 'insertion', 'merge', 'quick', 'heap',
  'shell', 'counting', 'radix', 'bucket', 'cocktail', 'tim'
];

assert(Object.keys(ALGO_CHALLENGE_SETS).length === 12, 'ALGO_CHALLENGE_SETS contains exactly 12 algorithm sets');

for (const algoId of requiredAlgos) {
  const set = ALGO_CHALLENGE_SETS[algoId];
  assert(Array.isArray(set) && set.length === 10, `${algoId} has exactly 10 questions assigned`);

  // Assert all question IDs in the set exist in the bank
  const allExist = set.every(qid => !!QUESTION_BANK[qid]);
  assert(allExist, `All 10 questions for ${algoId} exist in QUESTION_BANK`);

  // Assert helper getChallengeForAlgorithm returns 10 hydrated objects
  const hydrated = getChallengeForAlgorithm(algoId);
  assert(hydrated.length === 10, `getChallengeForAlgorithm('${algoId}') returns 10 questions`);
}

console.log(`\nChallenge Tests Completed: ${passed} passed, ${failed} failed.`);

if (failed > 0) {
  process.exit(1);
}
