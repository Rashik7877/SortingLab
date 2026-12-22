import { ALGORITHMS } from '../../assets/algorithms/index.js';
import { comparisonCases } from '../../assets/js/comparison-cases.js';

const studies = {
  bubble: {
    title: 'Which sort would you choose with a budget of eight writes?',
    prompt: 'Sort six readings in ascending order. Each exchange changes two array slots. Predict which method can finish both jobs within the budget.',
    explanation: 'On the reversed list, moving 6 to the end already costs Bubble Sort five exchanges, or ten writes. Selection Sort sends 1 straight to the front and 6 to its final slot in the same exchange. Two more swaps finish the job. Both sorts still make 15 comparisons.',
    followUp: 'Can Selection Sort always meet this budget on six readings?',
    answer: 'No. Try [2, 3, 4, 5, 6, 1]. Bringing 1 forward leaves 2 at the back. The same pattern repeats until five swaps have used ten writes. The upper bound of five swaps is enough to plan for ten writes, but eight is a gamble.'
  },
  insertion: {
    title: 'Five inversions in each list. Will the work match?',
    prompt: 'An inversion is a pair in the wrong order. Move the smallest number to the end of a sorted list, then try putting the largest at the front instead. Both changes create exactly five inversions.',
    explanation: 'With 1 at the end, Insertion Sort shifts five values right and writes the saved 1 once. With 6 at the front, it saves a different key on each pass. Each of those five keys needs a shift and a placement. The number of shifts stays at five while total writes rise from six to ten.',
    followUp: 'Why does Bubble Sort inspect fewer pairs in the second run?',
    answer: 'The left-to-right scan carries 6 all the way to the end in five checks. Four more checks confirm the rest is sorted. In the first run, 1 moves left just once per pass, so the scans take 5 + 4 + 3 + 2 + 1 checks.'
  },
  merge: {
    title: 'What defeats the median-of-three pivot?',
    prompt: 'Watch what happens when all eight keys become equal. The Quick Sort visualizer samples the first, lower middle and last keys whenever it has at least three. Its counter records the partition scan, excluding pivot selection.',
    explanation: 'With distinct ordered keys the first pivot is 4, leaving groups of three and four. With equal keys the pivot is still 4, but the test for a strictly smaller key never succeeds. Seven keys remain, then six, then five. Adding the scan lengths gives 28 comparisons. A swap between equal values still writes two slots.',
    followUp: 'Why does Merge Sort stay at 12 comparisons?',
    answer: 'In both lists the left half empties first at every merge. Four comparisons suffice at each of the three levels. Interleave the halves as [1, 3, 5, 7, 2, 4, 6, 8] and the final merge alone needs seven comparisons. A three-way Quick Sort would group all ties together in a single partition.'
  },
  counting: {
    title: 'What disappears from the write counter?',
    prompt: 'Change just one ID from 13 to 913. A dense counter needs a slot for every integer between the minimum and maximum. Radix Sort reads a decimal digit at a time. Predict which cost changes most.',
    explanation: 'The frequency table grows from 5 slots to 903, including 898 unused IDs. Radix Sort adds only a hundreds pass. The visualizer reports five writes back to the main array in both cases. Neither number includes the work inside the temporary buffers.',
    followUp: 'Why does the table report four checks for Counting Sort and zero for Radix Sort?',
    answer: 'The visualizer records one range scan step per remaining ID for Counting Sort. Radix Sort records bucket operations separately from pair comparisons. Zero in that column tells you nothing about how many digits were examined. Open the digit visualizer to see the extra pass.'
  }
};

export function renderComparisonStudy(route) {
  const group = comparisonCases.find(item => route === `/compare/${item.slug}/`);
  if (!group) return '';
  const study = studies[group.algorithms[0]];
  const tables = group.samples.map(({ id, label, array }) => {
    const rows = group.algorithms.map(key => {
      const algorithm = ALGORITHMS[key];
      const run = algorithm.sort([...array], 'asc');
      return `<tr><th scope="row">${algorithm.name}</th><td>${run.comparisonCount}</td><td>${run.swapCount}</td><td>${run.writeCount}</td></tr>`;
    }).join('');
    return `<div>
      <h3>${label}</h3>
      <code>[${array.join(', ')}]</code>
      <div class="seo-table-wrap"><table class="seo-table" aria-label="${label} visualizer counts">
        <thead><tr><th>Algorithm</th><th>Checks</th><th>Swaps</th><th>Writes</th></tr></thead>
        <tbody>${rows}</tbody>
      </table></div>
      <div class="study-actions"><a href="/compare/?case=${id}">Replay ${label.toLowerCase()} →</a></div>
    </div>`;
  }).join('');
  return `<section class="study-card" id="case-study">
    <h2>${study.title}</h2>
    <p>${study.prompt}</p>
    <div class="case-grid">${tables}</div>
    <p>${study.explanation}</p>
    <details><summary>${study.followUp}</summary><p>${study.answer}</p></details>
  </section>`;
}
