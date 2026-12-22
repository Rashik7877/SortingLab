// Worked cases belong to the existing lessons. Keep solutions readable without JavaScript.
export const practice = {
  'what-is-an-algorithm': `
    <h2>Can a maximum be smaller than zero?</h2>
    <p>A weather station reports <code>[-9, -4, -7]</code>. A program starts with <code>best = 0</code> and replaces it whenever it sees a larger reading. It terminates, uses one variable and returns a temperature the station never recorded.</p>
    <p>Write down what should hold after every step. After reading the first <em>i</em> temperatures, <code>best</code> must be one of those readings and at least as large as all of them. Starting with the first reading satisfies both conditions. Keeping the larger of the current best and the next reading preserves them.</p>
    <details><summary>What should happen on a day with no readings?</summary>
      <p>There is no first reading. Require a nonempty list or return a distinct missing result. A zero is a valid temperature and would make a broken sensor look like a real measurement. Test a single reading, repeated highs and an all-negative day before measuring speed.</p>
    </details>
    <div class="study-actions"><a href="/learn/linear-search/">Change the task from maximum to membership →</a></div>`,

  'time-complexity-explained': `
    <h2>Predict the next row of the experiment</h2>
    <p>Choose Bubble Sort and Selection Sort on an ordered list. For 10 items, one clean pass lets Bubble Sort stop after 9 checks. Selection Sort still searches for each successive minimum. Its scans cost <code>9 + 8 + … + 1 = 45</code>.</p>
    <p>Try 100 items before changing the order. Bubble Sort now needs 99 checks. Selection Sort needs <code>100 × 99 / 2 = 4,950</code>. The input grew tenfold, but the counts grew by factors of 11 and 110. The lower-order terms still matter at these sizes.</p>
    <details><summary>What changes when you reverse the 100 items?</summary>
      <p>Both methods reach 4,950 comparisons. Every comparison triggers an exchange for Bubble Sort. Selection Sort swaps the first and last values, then the next pair from each end, for just 50 swaps. An equal comparison count leaves a difference of 9,800 array writes.</p>
    </details>
    <div class="study-actions"><a href="/experiment-lab/?algos=bubble,selection&amp;n=100&amp;pattern=sorted&amp;seed=1">Run the ordered input</a><a href="/experiment-lab/?algos=bubble,selection&amp;n=100&amp;pattern=reverse&amp;seed=1">Run it backwards</a></div>`,

  'space-complexity-explained': `
    <h2>Budget the peak memory for six sensor readings</h2>
    <p>Imagine a dense Counting Sort on <code>[40, 42, 41, 42, 40, 43]</code>. Give each value and counter four bytes. The input occupies 24 bytes. During placement, the four counters and the six output slots must coexist, adding 16 + 24 = 40 bytes. Peak payload is 64 bytes.</p>
    <p>Replace 43 with 4,043. The input still occupies 24 bytes, but the range now covers 4,004 integers. Counting alone needs 16,016 bytes. A reusable Merge Sort buffer for six values still takes 24 bytes. This calculation excludes stack frames, object headers and the visualizer’s replay history.</p>
    <details><summary>Would moving every reading up by 4,000 have the same effect?</summary>
      <p>No. Shifting all the keys leaves the gap between the largest and smallest values unchanged. Subtract the minimum to get the same four counter indices. The range and the number of records are independent inputs to your estimate.</p>
    </details>
    <div class="study-actions"><a href="/compare/counting-sort-vs-radix-sort/#case-study">Change one ID in a counting experiment →</a></div>`,

  'big-o-notation': `
    <h2>Prove a tight bound with two simple inequalities</h2>
    <p>Selection Sort checks exactly <code>C(n) = n(n − 1) / 2</code> pairs. To prove an upper bound, replace <code>n − 1</code> by the larger <code>n</code>. That gives <code>C(n) ≤ n² / 2</code>. For a lower bound, use <code>n − 1 ≥ n / 2</code> whenever <code>n ≥ 2</code>.</p>
    <p>Now the count sits between <code>n² / 4</code> and <code>n² / 2</code> for every size from two onward. These fixed multiples are the evidence for Θ(n²). At six items the interval is 9 to 18, and the replay counts 15.</p>
    <details><summary>Is O(n³) also true?</summary>
      <p>Yes. For positive n, the same upper bound fits under n³. It gives a looser ceiling. If someone predicts an eightfold increase when the input doubles, compare the exact counts at 6 and 12 items. They rise from 15 to 66.</p>
    </details>
    <div class="study-actions"><a href="/compare/bubble-sort-vs-selection-sort/#case-study">Check the bound on two orders →</a></div>`,

  arrays: `
    <h2>Insert a reading without losing the next one</h2>
    <p>There are four occupied slots and room for one more. Insert 18 at index 1 of <code>[12, 21, 30, 36, _]</code>. Copying 21 into index 2 immediately destroys 30. Work from the free end so the next value you need is still available.</p>
    <ol>
      <li>Copy 36 from index 3 into 4. Index 3 is now safe to overwrite.</li>
      <li>Copy 30 into 3 and 21 into 2. The temporary state is <code>[12, 21, 21, 30, 36]</code>.</li>
      <li>Put 18 in index 1. Three shifts and one placement produce <code>[12, 18, 21, 30, 36]</code>.</li>
    </ol>
    <details><summary>Could a binary search save those three shifts?</summary>
      <p>It can find index 1 faster in a long sorted list. The three larger readings still need new slots. A full backing array may also require allocating a larger block and copying the old values first.</p>
    </details>
    <div class="study-actions"><a href="/algorithms/insertion-sort/?algo=insertion&amp;array=12,21,30,36,18">Watch 18 move into the gap →</a></div>`,

  'linear-search': `
    <h2>The cost of a popular request</h2>
    <p>Search a queue of ticket IDs <code>[8, 3, 5, 2, 7, 1, 6, 4]</code>. A request for 8 takes one visit, a request for 4 takes eight, and a missing 9 also takes eight. If six visitors ask for 8, three ask for 4 and one asks for 9, the ten requests cost <code>6 × 1 + 3 × 8 + 8 = 38</code> visits.</p>
    <p>The mean is 3.8 visits. The familiar average of 4.5 for eight items assumes every position is equally likely and the key is present. Neither condition holds here. Measure the pattern of requests before rearranging the queue.</p>
    <details><summary>What if two tickets both have ID 8?</summary>
      <p>The loop below returns the first occurrence. To collect every match, keep scanning after each hit. Even a hit in slot zero then requires visiting the whole list. Reordering a queue can also change which ticket counts as first.</p>
    </details>
    <div class="study-actions"><a href="/learn/searching-algorithms/#lookup-lab">Compare early hits and missing tickets →</a></div>`,

  'binary-search': `
    <h2>Find the first of three equal scores</h2>
    <p>Look for 20 in <code>[10, 20, 20, 20, 40, 60]</code>. A search that stops on equality can return index 2. To find the first match, keep a half-open interval <code>[low, high)</code> and start at <code>[0, 6)</code>. Everything before low is too small. Everything from high onward is at least 20.</p>
    <ol>
      <li>Index 3 holds 20. Keep it as a possible boundary by setting high to 3.</li>
      <li>Index 1 also holds 20. Move high to 1.</li>
      <li>Index 0 holds 10. Move low to 1. The boundaries meet at the first 20.</li>
    </ol>
    <details><summary>Where would a missing score of 30 go?</summary>
      <p>The same rule stops at index 4, just before 40. To turn this insertion point into a membership test, first check that it is below the list length and then test equality. A score above 60 would produce index 6, just outside the array.</p>
    </details>
    <div class="study-actions"><a href="/learn/searching-algorithms/#lookup-lab">Test how much a sorted copy saves →</a></div>`,

  recursion: `
    <h2>Count the calls that are alive together</h2>
    <p>Trace Merge Sort on five cards <code>[7, 2, 9, 1, 6]</code>. Label each call by its inclusive index range. The first descent goes through <code>0…4 → 0…2 → 0…1 → 0…0</code>. At this point four calls are active. Each parent is waiting for a child to return.</p>
    <p>When <code>0…0</code> returns, its frame disappears before <code>1…1</code> starts. The parent combines 7 and 2, then returns <code>[2, 7]</code>. Only after the entire left branch finishes does the root start the right half, <code>3…4</code>.</p>
    <details><summary>How can nine calls fit into four frames?</summary>
      <p>There are five single-card calls and four calls that merge. Sibling calls use the stack at different times. Count every node to measure total calls and the longest active path to measure peak depth. The temporary merge arrays are a separate memory cost.</p>
    </details>
    <div class="study-actions"><a href="/algorithms/merge-sort/?algo=merge&amp;array=7,2,9,1,6">Trace the five cards</a><a href="/learn/divide-and-conquer/">Count the merge work</a></div>`,

  'sorting-algorithms': `
    <h2>Choose a strategy for a late batch of results</h2>
    <p>A teacher has published scores <code>[41, 59, 73, 88]</code> in ascending order. A late score of 72 arrives. Insert it after 59 by shifting 88 and 73 right. Now suppose a second class delivers an ordered batch <code>[40, 59, 90]</code> instead.</p>
    <p>Read only the front of each list. Take 40, then 41, then the first class’s 59 before the second class’s 59. Take 73 and 88 and copy the remaining 90. Six decisions and seven output writes are enough. Sorting the combined list from scratch would discard information both teachers already supplied.</p>
    <details><summary>What if the only deliverable is a histogram of scores from 0 to 100?</summary>
      <p>Increment one of 101 counters per score. You can read the distribution directly without producing an ordered list of students. If the report later needs names within each score, keep the records too. Frequency counts alone cannot recover them.</p>
    </details>
    <div class="study-actions"><a href="/algorithms/insertion-sort/?algo=insertion&amp;array=41,59,73,88,72">Insert 72</a><a href="/learn/stable-and-unstable-sorting/">Protect the tie at 59</a></div>`,

  'divide-and-conquer': `
    <h2>Same split, different merge cost</h2>
    <p>Start with two sorted halves <code>[1, 2, 3, 4]</code> and <code>[5, 6, 7, 8]</code>. Four decisions empty the left half. Copy the other four keys unchanged. Now try <code>[1, 3, 5, 7]</code> and <code>[2, 4, 6, 8]</code>. The two heads alternate until only 8 remains. That takes seven decisions.</p>
    <p>In both examples the bottom two levels cost eight comparisons in total. The final merge changes the whole run from 12 to 15 comparisons. Every level still writes eight keys, so both runs write 24. Even a perfectly balanced recursion tree leaves room for different costs.</p>
    <details><summary>What single test could skip the first final merge?</summary>
      <p>Compare the last key of the left half with the first key of the right. If the left key is no larger, the combined region is already ordered. The visualizer always performs the merge so you can see which work that extra test would save.</p>
    </details>
    <div class="study-actions"><a href="/algorithms/merge-sort/?algo=merge&amp;array=1,2,3,4,5,6,7,8">Separated halves</a><a href="/algorithms/merge-sort/?algo=merge&amp;array=1,3,5,7,2,4,6,8">Interleaved halves</a></div>`,

  'stable-and-unstable-sorting': `
    <h2>Audit a tie with three dispatch labels</h2>
    <p>Parcels arrive in the order <code>4A, 4B, 1C</code>. The digit is a delivery zone. The letter identifies a parcel and never participates in a comparison. Both zone 4 parcels need to leave in arrival order.</p>
    <ol>
      <li>Selection Sort swaps the first parcel with the smallest. The queue becomes <code>1C, 4B, 4A</code>. The two fours never had to compare equal and swap directly to lose their order.</li>
      <li>Insertion Sort saves 1C, shifts 4B and then 4A right, and places 1C at the front. The queue becomes <code>1C, 4A, 4B</code>.</li>
    </ol>
    <details><summary>How would you test stability in code?</summary>
      <p>Attach an arrival index to every record, sort by zone alone, then scan adjacent records. Check that zones never decrease and that arrival indices increase within every tie. Comparing only the numeric outputs would let both implementations pass. A single counterexample disproves stability, while passing one test cannot prove it.</p>
    </details>
    <div class="study-actions"><a href="/algorithms/selection-sort/?algo=selection&amp;array=4,4,1">Track the first 4 in Selection Sort</a><a href="/algorithms/insertion-sort/?algo=insertion&amp;array=4,4,1">Compare the shifts</a></div>`,

  'in-place-algorithms': `
    <h2>Where does the missing 2 live?</h2>
    <p>Inserting 2 into <code>[3, 6, 9, 2]</code> produces a surprising intermediate state. After copying 9 one slot right, the array reads <code>[3, 6, 9, 9]</code>. The 2 survives in a local variable called the key. Two more shifts make room to write it back at the front.</p>
    <p>This needs a saved key and a few indices even if the prefix contains a million values. The visualizer keeps snapshots so you can rewind. That extra storage belongs to the teaching tool. Include it if you are estimating the browser tab’s memory use, and exclude it when reasoning about the underlying insertion loop.</p>
    <details><summary>Does returning the original array prove a sort is in place?</summary>
      <p>No. A routine can allocate a second array, sort into it, copy everything back and return the original reference. Look at what is alive at the busiest point, including recursive calls. The return value alone cannot tell you the peak space cost.</p>
    </details>
    <div class="study-actions"><a href="/algorithms/insertion-sort/?algo=insertion&amp;array=3,6,9,2">Find the pair of nines</a><a href="/learn/space-complexity-explained/">Budget temporary storage</a></div>`
};

export function renderPractice(route) {
  const content = practice[route.split('/')[2]];
  return content ? `<section class="study-card" id="practice">${content}</section>` : '';
}
