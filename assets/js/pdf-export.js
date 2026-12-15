/**
 * SortingLab — Execution Report PDF Exporter
 * Lazy-loads vendored jsPDF on demand so normal visualizer performance is unaffected.
 * Exports exact recorded execution statistics, arrays, complexity profile,
 * step-by-step history, and explanations of important operations.
 */

import { generateExplanation } from './explanations.js';

let _jspdfLoadPromise = null;

/**
 * Lazy-load jsPDF UMD bundle from /assets/vendor/jspdf.umd.min.js in browsers,
 * or via createRequire in Node tests.
 */
export async function loadJsPDF() {
  if (typeof globalThis !== 'undefined' && globalThis.jspdf && typeof globalThis.jspdf.jsPDF === 'function') {
    return globalThis.jspdf.jsPDF;
  }

  const isNodeEnv = typeof process !== 'undefined' && Boolean(process.versions && process.versions.node);

  if (!isNodeEnv && typeof window !== 'undefined' && typeof document !== 'undefined' && document.head) {
    if (!_jspdfLoadPromise) {
      _jspdfLoadPromise = new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = '/assets/vendor/jspdf.umd.min.js';
        script.async = true;
        script.onload = () => {
          if (globalThis.jspdf && typeof globalThis.jspdf.jsPDF === 'function') {
            resolve(globalThis.jspdf.jsPDF);
          } else {
            _jspdfLoadPromise = null;
            reject(new Error('PDF library loaded but jsPDF constructor was unavailable.'));
          }
        };
        script.onerror = () => {
          _jspdfLoadPromise = null;
          reject(new Error('Failed to load PDF generator library. Please check your connection and try again.'));
        };
        document.head.appendChild(script);
      });
    }
    return _jspdfLoadPromise;
  }

  // Node.js fallback for automated testing
  const { createRequire } = await import('module');
  const req = createRequire(import.meta.url);
  req('../vendor/jspdf.umd.min.js');
  if (globalThis.jspdf && typeof globalThis.jspdf.jsPDF === 'function') {
    return globalThis.jspdf.jsPDF;
  }
  throw new Error('Unable to initialize jsPDF.');
}

/**
 * Normalize Unicode symbols so standard PDF Helvetica/Courier fonts render cleanly
 * without missing-glyph artifacts.
 */
export function sanitizePdfText(input) {
  if (input === null || input === undefined) return '';
  return String(input)
    .replace(/↔/g, '<->')
    .replace(/⟷/g, '<->')
    .replace(/→/g, '->')
    .replace(/←/g, '<-')
    .replace(/·/g, '*')
    .replace(/²/g, '^2')
    .replace(/³/g, '^3')
    .replace(/≥/g, '>=')
    .replace(/≤/g, '<=')
    .replace(/≠/g, '!=')
    .replace(/Ω/g, 'Omega')
    .replace(/✓/g, '[OK]')
    .replace(/✕/g, '[X]')
    .replace(/[^\x20-\x7E\n\r\t]/g, '');
}

const IMPORTANT_OP_TYPES = new Set([
  'start',
  'swap',
  'write',
  'pivot',
  'partition',
  'merge',
  'range_start',
  'early_exit',
  'extend_run',
  'run_detected',
  'auxiliary_write',
  'complete'
]);

/**
 * Build a jsPDF document instance for the given execution.
 * Separated from doc.save() so automated tests can inspect pages, text, and buffer output.
 */
export async function buildExecutionPdfDocument({
  algorithmName,
  algoId,
  complexity,
  tracker,
  sortOrder = 'asc',
  measuredRuntimeMs = null
}) {
  if (!tracker || typeof tracker.getEvents !== 'function') {
    throw new Error('No sorting execution trace is available to export.');
  }

  const events = tracker.getEvents();
  if (!Array.isArray(events) || events.length === 0) {
    throw new Error('Execution history is empty; cannot generate PDF.');
  }

  const jsPDF = await loadJsPDF();
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 14;
  const maxWidth = pageWidth - marginX * 2;
  const topMargin = 16;
  const bottomMargin = 18;
  let y = topMargin;

  const ensureSpace = (neededMm) => {
    if (y + neededMm > pageHeight - bottomMargin) {
      doc.addPage();
      y = topMargin;
    }
  };

  const writeWrapped = (text, {
    font = 'helvetica',
    style = 'normal',
    size = 9.5,
    color = [30, 41, 59],
    lineHeight = 4.4,
    indent = 0
  } = {}) => {
    const clean = sanitizePdfText(text);
    doc.setFont(font, style);
    doc.setFontSize(size);
    doc.setTextColor(color[0], color[1], color[2]);
    const lines = doc.splitTextToSize(clean, Math.max(20, maxWidth - indent));
    for (const line of lines) {
      ensureSpace(lineHeight + 1);
      doc.text(line, marginX + indent, y);
      y += lineHeight;
    }
    return lines.length;
  };

  const drawDivider = () => {
    ensureSpace(5);
    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.3);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 4;
  };

  // --- 1. Title Banner ---
  const safeName = sanitizePdfText(algorithmName || complexity?.name || 'Sorting Algorithm');
  const orderLabel = sortOrder === 'desc' ? 'Descending (High -> Low)' : 'Ascending (Low -> High)';
  const originalArr = Array.from(tracker.originalArray || []);
  const finalArr = typeof tracker.getFinalArray === 'function'
    ? tracker.getFinalArray()
    : [...(events[events.length - 1].arraySnapshot || [])];

  let reportIcon;
  let titleInset = 5;
  try {
    const icon = new Image();
    icon.src = '/assets/images/apple-touch-icon.png';
    await icon.decode();
    reportIcon = icon;
    titleInset = 19;
  } catch { /* Reports still work offline without the image. */ }
  doc.setFillColor(18, 27, 52);
  doc.roundedRect(marginX, y, maxWidth, 18, 2, 2, 'F');
  if (reportIcon) doc.addImage(reportIcon, 'PNG', marginX + 3, y + 3, 12, 12);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(255, 255, 255);
  doc.text(`SortingLab Execution Report: ${safeName}`, marginX + titleInset, y + 7.5);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.text(`Order: ${orderLabel}   |   Elements: ${originalArr.length}   |   Total Steps: ${events.length - 1}`, marginX + titleInset, y + 13.5);
  y += 24;

  // --- 2. Summary Metrics & Complexity ---
  writeWrapped('Execution Summary & Complexity Profile', {
    style: 'bold',
    size: 11,
    color: [15, 23, 42],
    lineHeight: 5.5
  });

  const runtimeStr = typeof measuredRuntimeMs === 'number'
    ? (measuredRuntimeMs < 0.01 ? '< 0.01 ms' : `${measuredRuntimeMs.toFixed(3)} ms`)
    : 'N/A';

  const metricsLines = [
    `Comparisons: ${tracker.comparisonCount}   |   Swaps: ${tracker.swapCount}   |   Writes: ${tracker.writeCount}   |   Measured CPU: ${runtimeStr}`,
    `Time Complexity -> Best: ${complexity?.timeBest || 'N/A'}   |   Average: ${complexity?.timeAverage || 'N/A'}   |   Worst: ${complexity?.timeWorst || 'N/A'}`,
    `Space Complexity: ${complexity?.spaceComplexity || 'N/A'}   |   Stable: ${complexity?.stable ? 'Yes' : 'No'}   |   In-Place: ${complexity?.inPlace ? 'Yes' : 'No'}`
  ];

  for (const mLine of metricsLines) {
    writeWrapped(mLine, { font: 'helvetica', size: 9.2, color: [51, 65, 85], lineHeight: 4.6 });
  }
  y += 2;
  drawDivider();

  // --- 3. Input & Output Arrays ---
  writeWrapped('Input & Final Output Arrays', {
    style: 'bold',
    size: 11,
    color: [15, 23, 42],
    lineHeight: 5.5
  });

  writeWrapped(`Original Input Array (${originalArr.length} elements):`, {
    style: 'bold',
    size: 9,
    color: [71, 85, 105],
    lineHeight: 4.5
  });
  writeWrapped(`[${originalArr.join(', ')}]`, {
    font: 'courier',
    size: 8.8,
    color: [15, 23, 42],
    lineHeight: 4.2,
    indent: 2
  });
  y += 1.5;

  writeWrapped(`Final Sorted Array (${finalArr.length} elements):`, {
    style: 'bold',
    size: 9,
    color: [5, 150, 105],
    lineHeight: 4.5
  });
  writeWrapped(`[${finalArr.join(', ')}]`, {
    font: 'courier',
    size: 8.8,
    color: [15, 23, 42],
    lineHeight: 4.2,
    indent: 2
  });
  y += 2;
  drawDivider();

  // --- 4. Key Operations Overview ---
  const keyEvents = events.filter(ev => ev.type === 'swap' || ev.type === 'pivot' || ev.type === 'early_exit' || ev.type === 'extend_run' || ev.type === 'complete');
  writeWrapped(`Important Operations Highlight (${keyEvents.length} key milestones)`, {
    style: 'bold',
    size: 11,
    color: [15, 23, 42],
    lineHeight: 5.5
  });

  const maxHighlights = 25;
  const shownHighlights = keyEvents.slice(0, maxHighlights);
  for (const ev of shownHighlights) {
    const exp = generateExplanation(ev, algoId || 'bubble', sortOrder, events.length);
    writeWrapped(`Step ${ev.step} [${String(ev.type || '').toUpperCase()}]: ${ev.message || exp.title}`, {
      style: 'bold',
      size: 8.8,
      color: [30, 41, 59],
      lineHeight: 4.1,
      indent: 2
    });
    if (exp.reason) {
      writeWrapped(`Reason: ${exp.reason}`, {
        size: 8.4,
        color: [71, 85, 105],
        lineHeight: 3.9,
        indent: 4
      });
    }
  }
  if (keyEvents.length > maxHighlights) {
    writeWrapped(`...and ${keyEvents.length - maxHighlights} additional milestones included in the full step history below.`, {
      style: 'italic',
      size: 8.5,
      color: [100, 116, 139],
      lineHeight: 4.2,
      indent: 2
    });
  }
  y += 2;
  drawDivider();

  // --- 5. Full Step-by-Step Execution History ---
  writeWrapped(`Step-by-Step Execution History (${events.length} total snapshots, Step 0 to Step ${events.length - 1})`, {
    style: 'bold',
    size: 11,
    color: [15, 23, 42],
    lineHeight: 5.8
  });

  for (let idx = 0; idx < events.length; idx++) {
    const ev = events[idx];
    const stats = ev.stats || { comparisons: 0, swaps: 0, writes: 0 };
    const opType = String(ev.type || 'step').toUpperCase();
    const isImportant = IMPORTANT_OP_TYPES.has(ev.type);

    ensureSpace(14);

    // Step header line
    writeWrapped(
      `Step ${ev.step} [${opType}]  |  Cmp: ${stats.comparisons}, Swaps: ${stats.swaps}, Writes: ${stats.writes}`,
      {
        style: 'bold',
        size: 8.8,
        color: isImportant ? [59, 95, 226] : [51, 65, 85],
        lineHeight: 4.1
      }
    );

    // Operation message
    if (ev.message) {
      writeWrapped(ev.message, {
        size: 8.5,
        color: [30, 41, 59],
        lineHeight: 3.9,
        indent: 3
      });
    }

    // Explanation for important operations (or first 60 steps so short runs get full prose)
    if (isImportant || events.length <= 60) {
      const exp = generateExplanation(ev, algoId || 'bubble', sortOrder, events.length);
      if (exp.reason) {
        writeWrapped(`Explanation: ${exp.reason}`, {
          size: 8.2,
          color: [71, 85, 105],
          lineHeight: 3.8,
          indent: 3
        });
      }
    }

    // Array snapshot
    const snap = Array.isArray(ev.arraySnapshot) ? ev.arraySnapshot : [];
    writeWrapped(`Array: [${snap.join(', ')}]`, {
      font: 'courier',
      size: 8.0,
      color: [71, 85, 105],
      lineHeight: 3.7,
      indent: 3
    });

    y += 1.6;
  }

  // --- 6. Page Numbers Footer ---
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139);
    doc.text(`SortingLab (${safeName})`, marginX, pageHeight - 8);
    if (totalPages > 1) {
      doc.text(`Page ${p} of ${totalPages}`, pageWidth - marginX, pageHeight - 8, { align: 'right' });
    }
  }

  return doc;
}

/**
 * Generate and trigger download of the execution PDF report.
 */
export async function exportExecutionToPdf(options) {
  const doc = await buildExecutionPdfDocument(options);
  const slugPart = sanitizePdfText(options.slug || options.algoId || 'sorting')
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-');
  const orderPart = options.sortOrder === 'desc' ? 'desc' : 'asc';
  const filename = `sortinglab-${slugPart}-${orderPart}-execution.pdf`;

  doc.save(filename);
  return { filename, pages: doc.getNumberOfPages() };
}
