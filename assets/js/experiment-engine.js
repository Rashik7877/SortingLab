/**
 * SortingLab — Sorting Algorithm Experiment Engine
 * Provides lightweight instrumented operation counters (without snapshot memory overhead)
 * and repeatable inputs for browser timing with the same counters enabled.
 */

export function newSeed() {
  return Math.floor(Math.random() * 1000000);
}

export function generateExperimentArray(size, pattern = 'random', seed = newSeed()) {
  const n = Math.max(2, Math.min(10000, Math.trunc(Number(size)) || 100));
  const arr = new Array(n);
  // 32-bit linear congruential generator for reproducible teaching examples.
  let state = seed;
  function random() {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return state / 4294967296;
  }

  if (pattern === 'sorted') {
    for (let i = 0; i < n; i++) arr[i] = i + 1;
    return arr;
  }

  if (pattern === 'reverse') {
    for (let i = 0; i < n; i++) arr[i] = n - i;
    return arr;
  }

  if (pattern === 'nearly-sorted') {
    for (let i = 0; i < n; i++) arr[i] = i + 1;
    // Swap ~5% of adjacent/local pairs (at least 1 swap)
    const swaps = Math.max(1, Math.floor(n * 0.05));
    for (let s = 0; s < swaps; s++) {
      const idx = Math.floor(random() * (n - 1));
      const tmp = arr[idx];
      arr[idx] = arr[idx + 1];
      arr[idx + 1] = tmp;
    }
    return arr;
  }

  // Random integers in [1, Math.max(100, n)]
  const maxVal = Math.max(100, n);
  for (let i = 0; i < n; i++) {
    arr[i] = Math.floor(random() * maxVal) + 1;
  }
  return arr;
}

// ============================================================================
// Lightweight Instrumented Runners (Zero snapshot allocation)
// ============================================================================

function instrBubble(a) {
  let cmp = 0, swp = 0, wrt = 0;
  const n = a.length;
  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    for (let j = 0; j < n - i - 1; j++) {
      cmp++;
      if (a[j] > a[j + 1]) {
        const t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
        swp++; wrt += 2; swapped = true;
      }
    }
    if (!swapped) break;
  }
  return { comparisons: cmp, swaps: swp, writes: wrt };
}

function instrSelection(a) {
  let cmp = 0, swp = 0, wrt = 0;
  const n = a.length;
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      cmp++;
      if (a[j] < a[minIdx]) minIdx = j;
    }
    if (minIdx !== i) {
      const t = a[i]; a[i] = a[minIdx]; a[minIdx] = t;
      swp++; wrt += 2;
    }
  }
  return { comparisons: cmp, swaps: swp, writes: wrt };
}

function instrInsertion(a) {
  let cmp = 0, swp = 0, wrt = 0;
  const n = a.length;
  for (let i = 1; i < n; i++) {
    const key = a[i];
    let j = i - 1;
    while (j >= 0) {
      cmp++;
      if (a[j] > key) {
        a[j + 1] = a[j];
        wrt++;
        j--;
      } else {
        break;
      }
    }
    if (j + 1 !== i) {
      a[j + 1] = key;
      wrt++;
    }
  }
  return { comparisons: cmp, swaps: swp, writes: wrt };
}

function instrMerge(a) {
  let cmp = 0, wrt = 0;
  const n = a.length;
  if (n <= 1) return { comparisons: 0, swaps: 0, writes: 0 };
  const aux = new Array(n);

  function sort(left, right) {
    if (left >= right) return;
    const mid = left + ((right - left) >> 1);
    sort(left, mid);
    sort(mid + 1, right);
    for (let k = left; k <= right; k++) aux[k] = a[k];
    let i = left, j = mid + 1, k = left;
    while (i <= mid && j <= right) {
      cmp++;
      if (aux[i] <= aux[j]) { a[k++] = aux[i++]; wrt++; }
      else { a[k++] = aux[j++]; wrt++; }
    }
    while (i <= mid) { a[k++] = aux[i++]; wrt++; }
    while (j <= right) { a[k++] = aux[j++]; wrt++; }
  }

  sort(0, n - 1);
  return { comparisons: cmp, swaps: 0, writes: wrt };
}

function instrQuick(a) {
  let cmp = 0, swp = 0, wrt = 0;
  const n = a.length;

  function medianOfThree(low, high) {
    if (high - low < 2) return;
    const mid = low + ((high - low) >> 1);
    const x = a[low], y = a[mid], z = a[high];
    let m = high;
    if ((x <= y && y <= z) || (z <= y && y <= x)) m = mid;
    else if ((y <= x && x <= z) || (z <= x && x <= y)) m = low;
    if (m !== high) {
      const t = a[m]; a[m] = a[high]; a[high] = t;
      swp++; wrt += 2;
    }
  }

  function partition(low, high) {
    medianOfThree(low, high);
    const pivot = a[high];
    let i = low - 1;
    for (let j = low; j < high; j++) {
      cmp++;
      if (a[j] < pivot) {
        i++;
        if (i !== j) {
          const t = a[i]; a[i] = a[j]; a[j] = t;
          swp++; wrt += 2;
        }
      }
    }
    if (i + 1 !== high) {
      const t = a[i + 1]; a[i + 1] = a[high]; a[high] = t;
      swp++; wrt += 2;
    }
    return i + 1;
  }

  function sortRange(low, high) {
    while (low < high) {
      const pi = partition(low, high);
      if (pi - low < high - pi) {
        if (low < pi - 1) sortRange(low, pi - 1);
        low = pi + 1;
      } else {
        if (pi + 1 < high) sortRange(pi + 1, high);
        high = pi - 1;
      }
    }
  }

  if (n > 1) sortRange(0, n - 1);
  return { comparisons: cmp, swaps: swp, writes: wrt };
}

function instrHeap(a) {
  let cmp = 0, swp = 0, wrt = 0;
  const n = a.length;

  function siftDown(size, i) {
    while (true) {
      let largest = i;
      const l = 2 * i + 1;
      const r = 2 * i + 2;
      if (l < size) {
        cmp++;
        if (a[l] > a[largest]) largest = l;
      }
      if (r < size) {
        cmp++;
        if (a[r] > a[largest]) largest = r;
      }
      if (largest === i) break;
      const t = a[i]; a[i] = a[largest]; a[largest] = t;
      swp++; wrt += 2;
      i = largest;
    }
  }

  for (let i = (n >> 1) - 1; i >= 0; i--) siftDown(n, i);
  for (let i = n - 1; i > 0; i--) {
    const t = a[0]; a[0] = a[i]; a[i] = t;
    swp++; wrt += 2;
    siftDown(i, 0);
  }
  return { comparisons: cmp, swaps: swp, writes: wrt };
}

function instrShell(a) {
  let cmp = 0, wrt = 0;
  const n = a.length;
  let gap = 1;
  while (gap <= Math.floor(n / 3)) gap = gap * 3 + 1;
  while (gap > 0) {
    for (let i = gap; i < n; i++) {
      const temp = a[i];
      let j = i;
      while (j >= gap) {
        cmp++;
        if (a[j - gap] > temp) {
          a[j] = a[j - gap];
          wrt++;
          j -= gap;
        } else {
          break;
        }
      }
      if (j !== i) {
        a[j] = temp;
        wrt++;
      }
    }
    gap = Math.floor((gap - 1) / 3);
  }
  return { comparisons: cmp, swaps: 0, writes: wrt };
}

function instrCounting(a) {
  let cmp = 0, wrt = 0;
  const n = a.length;
  if (n <= 1) return { comparisons: 0, swaps: 0, writes: 0 };

  let min = a[0], max = a[0];
  for (let i = 1; i < n; i++) {
    cmp++;
    if (a[i] < min) min = a[i];
    if (a[i] > max) max = a[i];
  }
  if (min === max) return { comparisons: cmp, swaps: 0, writes: 0 };

  const range = max - min + 1;
  if (range <= 200000) {
    const count = new Int32Array(range);
    const out = new Array(n);
    for (let i = 0; i < n; i++) count[a[i] - min]++;
    for (let i = 1; i < range; i++) count[i] += count[i - 1];
    for (let i = n - 1; i >= 0; i--) {
      const v = a[i];
      out[--count[v - min]] = v;
    }
    for (let i = 0; i < n; i++) { a[i] = out[i]; wrt++; }
  } else {
    const freq = new Map();
    for (let i = 0; i < n; i++) freq.set(a[i], (freq.get(a[i]) || 0) + 1);
    const keys = Array.from(freq.keys()).sort((x, y) => x - y);
    let idx = 0;
    for (const k of keys) {
      const c = freq.get(k);
      for (let t = 0; t < c; t++) { a[idx++] = k; wrt++; }
    }
  }
  return { comparisons: cmp, swaps: 0, writes: wrt };
}

function instrRadix(a) {
  let wrt = 0;
  const n = a.length;
  if (n <= 1) return { comparisons: 0, swaps: 0, writes: 0 };

  const neg = [], pos = [];
  for (let i = 0; i < n; i++) {
    if (a[i] < 0) neg.push(-a[i]);
    else pos.push(a[i]);
  }

  function sortNonNeg(items) {
    if (items.length <= 1) return;
    let max = items[0];
    for (let i = 1; i < items.length; i++) if (items[i] > max) max = items[i];
    const out = new Array(items.length);
    for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10) {
      const count = new Int32Array(10);
      for (let i = 0; i < items.length; i++) count[Math.floor(items[i] / exp) % 10]++;
      for (let i = 1; i < 10; i++) count[i] += count[i - 1];
      for (let i = items.length - 1; i >= 0; i--) {
        const d = Math.floor(items[i] / exp) % 10;
        out[--count[d]] = items[i];
      }
      for (let i = 0; i < items.length; i++) items[i] = out[i];
    }
  }

  sortNonNeg(neg);
  sortNonNeg(pos);
  let idx = 0;
  for (let i = neg.length - 1; i >= 0; i--) { a[idx++] = -neg[i]; wrt++; }
  for (let i = 0; i < pos.length; i++) { a[idx++] = pos[i]; wrt++; }
  return { comparisons: 0, swaps: 0, writes: wrt };
}

function instrBucket(a) {
  let cmp = 0, wrt = 0;
  const n = a.length;
  if (n <= 1) return { comparisons: 0, swaps: 0, writes: 0 };

  let min = a[0], max = a[0];
  for (let i = 1; i < n; i++) {
    cmp++;
    if (a[i] < min) min = a[i];
    if (a[i] > max) max = a[i];
  }
  if (min === max) return { comparisons: cmp, swaps: 0, writes: 0 };

  const k = Math.max(3, Math.min(256, Math.floor(Math.sqrt(n))));
  const buckets = Array.from({ length: k }, () => []);
  const span = (max - min + 1) / k;

  for (let i = 0; i < n; i++) {
    let bIdx = Math.floor((a[i] - min) / span);
    if (bIdx >= k) bIdx = k - 1;
    if (bIdx < 0) bIdx = 0;
    buckets[bIdx].push(a[i]);
  }

  let writeIdx = 0;
  for (const b of buckets) {
    for (let i = 1; i < b.length; i++) {
      const key = b[i];
      let j = i - 1;
      while (j >= 0) {
        cmp++;
        if (b[j] > key) { b[j + 1] = b[j]; j--; }
        else break;
      }
      b[j + 1] = key;
    }
    for (let i = 0; i < b.length; i++) { a[writeIdx++] = b[i]; wrt++; }
  }
  return { comparisons: cmp, swaps: 0, writes: wrt };
}

function instrCocktail(a) {
  let cmp = 0, swp = 0, wrt = 0;
  let swapped = true;
  let start = 0;
  let end = a.length - 1;

  while (swapped) {
    swapped = false;
    for (let i = start; i < end; i++) {
      cmp++;
      if (a[i] > a[i + 1]) {
        const t = a[i]; a[i] = a[i + 1]; a[i + 1] = t;
        swp++; wrt += 2; swapped = true;
      }
    }
    if (!swapped) break;
    swapped = false;
    end--;
    for (let i = end - 1; i >= start; i--) {
      cmp++;
      if (a[i] > a[i + 1]) {
        const t = a[i]; a[i] = a[i + 1]; a[i + 1] = t;
        swp++; wrt += 2; swapped = true;
      }
    }
    start++;
  }
  return { comparisons: cmp, swaps: swp, writes: wrt };
}

function instrTim(a) {
  let cmp = 0, wrt = 0;
  const n = a.length;
  if (n <= 1) return { comparisons: 0, swaps: 0, writes: 0 };
  const RUN = 32;

  for (let start = 0; start < n; start += RUN) {
    const end = Math.min(start + RUN - 1, n - 1);
    for (let i = start + 1; i <= end; i++) {
      const key = a[i];
      let j = i - 1;
      while (j >= start) {
        cmp++;
        if (a[j] > key) { a[j + 1] = a[j]; wrt++; j--; }
        else break;
      }
      if (j + 1 !== i) { a[j + 1] = key; wrt++; }
    }
  }

  for (let size = RUN; size < n; size *= 2) {
    for (let left = 0; left < n; left += 2 * size) {
      const mid = left + size - 1;
      const right = Math.min(left + 2 * size - 1, n - 1);
      if (mid < right) {
        const leftPart = a.slice(left, mid + 1);
        const rightPart = a.slice(mid + 1, right + 1);
        let i = 0, j = 0, k = left;
        while (i < leftPart.length && j < rightPart.length) {
          cmp++;
          if (leftPart[i] <= rightPart[j]) { a[k++] = leftPart[i++]; wrt++; }
          else { a[k++] = rightPart[j++]; wrt++; }
        }
        while (i < leftPart.length) { a[k++] = leftPart[i++]; wrt++; }
        while (j < rightPart.length) { a[k++] = rightPart[j++]; wrt++; }
      }
    }
  }
  return { comparisons: cmp, swaps: 0, writes: wrt };
}

export const INSTRUMENTED_RUNNERS = {
  bubble: instrBubble,
  selection: instrSelection,
  insertion: instrInsertion,
  merge: instrMerge,
  quick: instrQuick,
  heap: instrHeap,
  shell: instrShell,
  counting: instrCounting,
  radix: instrRadix,
  bucket: instrBucket,
  cocktail: instrCocktail,
  tim: instrTim
};

export function runExperimentForAlgorithm(algoId, baseArray, repetitions = 5) {
  const runner = INSTRUMENTED_RUNNERS[algoId];
  if (!runner) throw new Error(`Unknown algorithm: ${algoId}`);

  // 1. Exact logical operation counts on an independent copy
  const countCopy = [...baseArray];
  const counts = runner(countCopy);

  // 2. Warmup pass on an independent copy (not timed)
  runner([...baseArray]);

  // 3. Repeated timing measurements on independent copies
  const reps = Math.max(1, repetitions);
  const samples = [];
  for (let r = 0; r < reps; r++) {
    const copy = [...baseArray];
    const t0 = performance.now();
    runner(copy);
    const t1 = performance.now();
    samples.push(t1 - t0);
  }

  const sortedSamples = [...samples].sort((x, y) => x - y);
  const minMs = sortedSamples[0];
  const maxMs = sortedSamples[sortedSamples.length - 1];
  const mid = Math.floor(sortedSamples.length / 2);
  const medianMs = reps % 2 ? sortedSamples[mid] : (sortedSamples[mid - 1] + sortedSamples[mid]) / 2;
  const meanMs = samples.reduce((s, v) => s + v, 0) / samples.length;

  return {
    algoId,
    sorted: countCopy,
    comparisons: counts.comparisons,
    swaps: counts.swaps,
    writes: counts.writes,
    totalOperations: counts.comparisons + counts.writes,
    timing: {
      repetitions: reps,
      minMs,
      medianMs,
      meanMs,
      maxMs,
      samples
    }
  };
}

export function runFullExperiment(algoIds, size, pattern, seed = newSeed()) {
  const baseArray = generateExperimentArray(size, pattern, seed);
  // Use fewer repetitions at N >= 5000 so O(n^2) sorts stay responsive
  const reps = size >= 5000 ? 3 : size >= 1000 ? 5 : 9;

  const results = algoIds.map(id => runExperimentForAlgorithm(id, baseArray, reps));
  return {
    size: baseArray.length,
    pattern,
    seed,
    input: baseArray,
    repetitions: reps,
    results
  };
}

export function analyzeExperimentResults(experiment, algoMetaMap) {
  const { size, pattern, results } = experiment;
  if (!results || results.length === 0) return '';

  const minimum = key => {
    const count = Math.min(...results.map(r => r[key]));
    const names = results.filter(r => r[key] === count)
      .map(r => algoMetaMap[r.algoId]?.name || r.algoId);
    return `${names.join(', ')} (${count.toLocaleString()})`;
  };
  const patterns = {
    sorted: 'A single pass can confirm the order. Look for a count of n − 1 checks and zero writes.',
    reverse: 'There are ' + (size * (size - 1) / 2).toLocaleString() + ' inverted pairs. Each adjacent swap removes just one.',
    'nearly-sorted': 'The generator swaps adjacent entries about once per 20 items. A position can be picked twice, undoing an earlier swap.',
    random: 'Values can repeat. Change the seed to see how sensitive your results are to the draw.'
  };
  return `For ${size.toLocaleString()} items in ${pattern} order, the lowest recorded check count came from ${minimum('comparisons')}. The fewest main-array writes came from ${minimum('writes')}. ${patterns[pattern]}`;
}

export function readExperimentQuery(query) {
  const params = new URLSearchParams(query);
  const ids = [...new Set((params.get('algos') || '').split(','))];
  const pattern = params.get('pattern');
  const size = Number(params.get('n'));
  const seed = params.get('seed');
  if (ids.length < 2 || ids.some(id => !Object.hasOwn(INSTRUMENTED_RUNNERS, id)) ||
      ![10, 100, 1000, 5000].includes(size) ||
      !['random', 'sorted', 'reverse', 'nearly-sorted'].includes(pattern) ||
      !/^\d{1,6}$/.test(seed)) return null;
  return { selectedAlgos: ids, arraySize: size, pattern, seed: Number(seed) };
}

export function experimentLink({ results, size, pattern, seed }) {
  const params = new URLSearchParams({
    algos: results.map(r => r.algoId).join(','), n: size, pattern, seed
  });
  return '/experiment-lab/?' + params;
}

export function experimentCsv({ results, size, pattern, seed }) {
  const rows = results.map(r => [
    r.algoId, size, pattern, seed, r.comparisons, r.swaps, r.writes,
    r.timing.repetitions, r.timing.minMs, r.timing.medianMs, r.timing.maxMs,
    ...r.timing.samples
  ]);
  const header = ['algorithm','size','pattern','seed','checks','swaps','main_array_writes',
    'runs','min_ms','median_ms','max_ms', ...results[0].timing.samples.map((_, i) => 'run_' + (i + 1) + '_ms')];
  return [header, ...rows].map(row => row.join(',')).join('\r\n') + '\r\n';
}
