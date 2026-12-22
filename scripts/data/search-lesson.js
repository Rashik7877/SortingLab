export const searchLesson = `
<section class="study-card" id="lookup-lab">
  <h2>How many searches pay for one sort?</h2>
  <p>A desk receives eight ticket IDs in this order, <code>[8, 3, 5, 2, 7, 1, 6, 4]</code>. Someone asks whether ticket 4 is present. A scan needs eight visits. A binary search would find it on the first try, but only after we sort the IDs.</p>
  <p>SortingLab’s Merge Sort uses 17 comparisons to order these tickets. Give each merge comparison and each search visit one check. For two requests, scanning costs 16 checks and sorting first costs 19. For three requests, the totals are 24 and 20. <strong>The third request changes the decision.</strong></p>
  <form id="lookup-form" hidden novalidate>
    <div class="lookup-fields">
      <label>Ticket IDs (3–32)<input name="values" value="8, 3, 5, 2, 7, 1, 6, 4" maxlength="256" required></label>
      <label>Targets per batch (1–8)<input name="targets" value="4" maxlength="64" required></label>
      <label>Batches<input name="batches" type="number" min="1" max="1000" value="3" required></label>
      <button type="submit" class="lesson-run">Compare checks</button>
    </div>
    <div class="lookup-samples">
      <span>Try a sample</span>
      <button type="button" data-targets="4">Last ID</button>
      <button type="button" data-targets="8">First ID</button>
      <button type="button" data-targets="0, 9">Two misses</button>
      <button type="button" data-targets="8, 4, 6">Mixed requests</button>
    </div>
    <div id="lookup-error" role="alert"></div>
  </form>
  <div id="lookup-results" aria-live="polite" aria-atomic="true"></div>
  <details>
    <summary>Why can changing the target reverse the answer?</summary>
    <p>Ask for 8. It arrives first and a scan finds it immediately. On the ordered copy, binary search visits 4, 6, 7 and 8. Even a free sort would leave that search three visits behind. For a missing ticket, the scan must check every ID.</p>
  </details>
  <h3>What this model leaves out</h3>
  <p>Each batch repeats the same requests against an unchanged list. We assume no cache and ask only whether a ticket exists. If you need the original position of a duplicate, store its original index before sorting. Binary search can return any matching position in the sorted copy.</p>
  <p>The totals exclude copying, writes and memory access costs. If the list changes after each batch, you may have to pay for sorting again. If everyone asks about the same ticket, saving the answer may be cheaper than either strategy.</p>
  <div class="study-actions"><a href="/learn/linear-search/">Trace a scan</a><a href="/learn/binary-search/">Check the midpoint rules</a><a href="/algorithms/merge-sort/?algo=merge&amp;array=8,3,5,2,7,1,6,4">Replay the original sort</a></div>
</section>`;
