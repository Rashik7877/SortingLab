import assert from 'node:assert/strict';
import fs from 'node:fs';
import { getAllIndexableRoutes, TRUST_ROUTES } from '../scripts/routes.js';
import { ALGORITHMS } from '../assets/algorithms/index.js';
import { comparisonCases, comparisonPreset } from '../assets/js/comparison-cases.js';
import { readIntegers, searchCosts } from '../assets/js/search-cost.js';
import {
  runFullExperiment, readExperimentQuery, experimentLink,
  experimentCsv, generateExperimentArray
} from '../assets/js/experiment-engine.js';
import { lessons } from '../scripts/data/replay-lessons.js';

const read = path => fs.readFileSync(path, 'utf8');
const pages = new Map(getAllIndexableRoutes().map(r => [r.path, read(r.file)]));
const informational = new Set(TRUST_ROUTES.map(r => r.path));
const publisher = pages.get('/').match(/client=ca-(pub-\d{16})/)[1];
assert.equal(read('ads.txt').trim(), `google.com, ${publisher}, DIRECT, f08c47fec0942fa0`);
assert.ok(!fs.existsSync('algorithms/template.html'));
assert.ok(!read('404.html').includes('adsbygoogle'));
assert.ok(!read('scripts/algorithm-template.txt').includes('adsbygoogle'));
for (const [path, html] of pages) {
  assert.doesNotMatch(html, /__(?:ALGO_\w+|ADSENSE_SCRIPT|REPLAY)__/);
  const tags = [...html.matchAll(/adsbygoogle\.js\?client=ca-(pub-\d+)/g)];
  assert.deepEqual(tags.map(t => t[1]), informational.has(path) ? [] : [publisher], path);
  // Match fragments as well as page paths, including lesson links with a query.
  for (const [, href] of html.matchAll(/<a\b[^>]*\bhref="([/#][^"]*)"/g)) {
    const url = new URL(href.replaceAll('&amp;', '&'), 'https://www.sortinglab.in' + path);
    const dest = pages.get(url.pathname);
    assert.ok(dest, `${path} links to missing ${url.pathname}`);
    if (url.hash) assert.ok(dest.includes(`id="${url.hash.slice(1)}"`), `${path} links to missing ${href}`);
    if (url.pathname === '/experiment-lab/' && url.search) assert.ok(readExperimentQuery(url.search), href);
  }
}
console.log('✓ Public pages, fragments and publisher settings checked');

const cases = new Set();
for (const { slug, algorithms, samples } of comparisonCases) {
  const html = pages.get('/compare/' + slug + '/');
  for (const { id, array } of samples) {
    assert.ok(!cases.has(id));
    cases.add(id);
    assert.deepEqual(comparisonPreset(id), { algorithms, array });
    assert.ok(html.includes(`href="/compare/?case=${id}"`));
    for (const key of algorithms) {
      const algo = ALGORITHMS[key];
      const run = algo.sort([...array]);
      assert.ok(html.includes(`<th scope="row">${algo.name}</th><td>${run.comparisonCount}</td><td>${run.swapCount}</td><td>${run.writeCount}</td>`));
    }
  }
}
assert.equal(cases.size, 8);
assert.equal(comparisonPreset('unknown'), null);
const pivot = ALGORITHMS.quick.sort(lessons.quick[0]).getEvents().find(e => e.type === 'pivot');
assert.equal(pivot.arraySnapshot.at(-1), 7);
console.log('✓ Comparison examples match the live algorithms');

const tickets = Object.freeze([8,3,5,2,7,1,6,4]);
const cost = searchCosts(tickets, [4], 3);
assert.deepEqual([cost.setup, cost.firstWin, cost.scanTotal, cost.binaryTotal], [17,3,24,20]);
assert.equal(searchCosts(tickets, [8], 9).firstWin, null);
assert.deepEqual(searchCosts([-2,0,7,7,3], [7,-4], 1).searches.map(q => q.found), [true,false]);
for (const target of [...tickets, 0, 9]) {
  const run = searchCosts(tickets, [target], 1);
  assert.equal(run.searches[0].found, tickets.includes(target));
  if (run.firstWin !== null) {
    assert.ok(run.scan * run.firstWin > run.setup + run.lookup * run.firstWin);
    assert.ok(run.scan * (run.firstWin - 1) <= run.setup + run.lookup * (run.firstWin - 1));
  }
}
assert.deepEqual(readIntegers(' 0, 4, -7', 3, 32), [0,4,-7]);
for (const raw of ['1,,2','1.1','1e2','NaN','100000','<script>', '1,2,3,4']) {
  assert.equal(readIntegers(raw, 1, 3), null);
}
console.log('✓ Search model, traces, validation and break-even points checked');

const run = runFullExperiment(['bubble', 'selection'], 100, 'reverse', 0);
assert.deepEqual(run.results.map(r => [r.comparisons, r.writes]), [[4950,9900],[4950,100]]);
assert.deepEqual(readExperimentQuery(new URL(experimentLink(run), 'https://www.sortinglab.in').search),
  { selectedAlgos: ['bubble','selection'], arraySize: 100, pattern: 'reverse', seed: 0 });
for (const query of ['algos=constructor,merge&n=10&pattern=sorted&seed=2',
  'algos=merge,merge&n=10&pattern=random&seed=1','algos=quick,heap&n=999999&pattern=random&seed=1',
  'algos=quick,heap&n=10&pattern=unknown&seed=1','algos=quick,heap&n=10&pattern=random&seed=-1']) {
  assert.equal(readExperimentQuery(query), null);
}
for (const pattern of ['random', 'nearly-sorted']) {
  const first = generateExperimentArray(100, pattern, 42);
  assert.deepEqual(first, generateExperimentArray(100, pattern, 42));
  assert.notDeepEqual(first, generateExperimentArray(100, pattern, 111));
}
const csv = experimentCsv(run).trim().split('\r\n');
assert.equal(csv.length, 3);
assert.ok(csv.every(row => row.split(',').length === 20));
assert.match(csv[1], /^bubble,100,reverse,0,4950,4950,9900,9,/);
console.log('✓ Experiment links, counters, repeatable inputs and CSV checked');
