import { searchCosts, readIntegers } from './search-cost.js';

const form = document.getElementById('lookup-form');
const result = document.getElementById('lookup-results');
const error = document.getElementById('lookup-error');

function calculate() {
  const { values, targets, batches } = form.elements;
  const input = readIntegers(values.value, 3, 32);
  const queries = readIntegers(targets.value, 1, 8);
  const repeats = batches.valueAsNumber;
  error.textContent = '';
  if (!input || !queries || !Number.isInteger(repeats) || repeats < 1 || repeats > 1000) {
    const field = !input ? values : !queries ? targets : batches;
    error.textContent = !input || !queries
      ? 'Use ' + (!input ? '3 to 32 list values' : '1 to 8 targets') + ' separated by commas. Each must be an integer from −99999 to 99999.'
      : 'Choose a whole number of batches from 1 to 1,000.';
    result.hidden = true;
    field.focus();
    return;
  }

  const run = searchCosts(input, queries, repeats);
  const max = Math.max(run.scanTotal, run.binaryTotal);
  const conclusion = run.firstWin === null
    ? 'Each batch takes at least as many probes with binary search. Sorting first never saves checks for these targets.'
    : `Sorting first uses fewer checks starting at batch ${run.firstWin}. Each batch saves ${run.scan - run.lookup} probes after ${run.setup} setup comparisons.`;
  // All dynamic values in this markup are numbers or derived from validated integer lists.
  result.innerHTML = `
    <div class="cost-line"><strong>Scan each time</strong><span>${run.scan} × ${repeats} = <b>${run.scanTotal}</b></span></div>
    <div class="cost-track"><span style="width:${100 * run.scanTotal / max}%"></span></div>
    <div class="cost-line"><strong>Sort once, then search</strong><span>${run.setup} + ${run.lookup} × ${repeats} = <b>${run.binaryTotal}</b></span></div>
    <div class="cost-track"><span style="width:${100 * run.binaryTotal / max}%"></span></div>
    <p><strong>${conclusion}</strong></p>
    <p>Sorted copy &nbsp; <code>[${run.sorted.join(', ')}]</code></p>
    <div class="seo-table-wrap">
      <table class="seo-table">
        <thead><tr><th>Target</th><th>Scan visits</th><th>Binary visits</th><th>Result</th></tr></thead>
        <tbody>${run.searches.map(row => `<tr>
          <th scope="row">${row.target}</th><td>${row.linear.join(' → ')}</td>
          <td>${row.binary.join(' → ')}</td><td>${row.found ? 'Found' : 'Absent'}</td>
        </tr>`).join('')}</tbody>
      </table>
    </div>
    <div class="study-actions"><a href="/algorithms/merge-sort/?algo=merge&amp;array=${input.join(',')}#visualizer-section">Trace the ${run.setup} setup comparisons →</a></div>`;
  result.hidden = false;
}

form.addEventListener('submit', event => {
  event.preventDefault();
  calculate();
});
form.addEventListener('input', () => {
  error.textContent = '';
  result.hidden = true;
});
for (const button of form.querySelectorAll('[data-targets]')) {
  button.addEventListener('click', () => {
    form.reset();
    form.elements.targets.value = button.dataset.targets;
    calculate();
  });
}
form.hidden = false;
calculate();
