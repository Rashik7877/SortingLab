import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const RAW_DIR = path.join(ROOT, 'raw-captures');
const PUBLIC_CLIPS_DIR = path.join(ROOT, 'public', 'clips');

const BASE_URL = 'https://www.sortinglab.in';

fs.mkdirSync(RAW_DIR, { recursive: true });
fs.mkdirSync(PUBLIC_CLIPS_DIR, { recursive: true });

// Subtle screen-recording pointer (only visualizes real Playwright mouse movement/clicks)
const CURSOR_INIT_SCRIPT = () => {
  const setup = () => {
    if (document.getElementById('__rec_cursor')) return;
    const cursor = document.createElement('div');
    cursor.id = '__rec_cursor';
    cursor.style.cssText = [
      'position: fixed',
      'left: -100px',
      'top: -100px',
      'width: 24px',
      'height: 24px',
      'pointer-events: none',
      'z-index: 2147483647',
      'transform: translate(-3px, -2px)',
      'transition: transform 90ms ease-out, opacity 200ms ease',
      'filter: drop-shadow(0 2px 6px rgba(0,0,0,0.65))',
      'opacity: 0',
    ].join(';');
    cursor.innerHTML = `
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M4 2.5L19.5 11.5L12 13.5L9 20.5L4 2.5Z" fill="#FFFFFF" stroke="#090909" stroke-width="1.6" stroke-linejoin="round"/>
      </svg>
    `;
    const ring = document.createElement('div');
    ring.id = '__rec_ring';
    ring.style.cssText = [
      'position: fixed',
      'left: -100px',
      'top: -100px',
      'width: 28px',
      'height: 28px',
      'border-radius: 9999px',
      'border: 2px solid #FBE311',
      'pointer-events: none',
      'z-index: 2147483646',
      'transform: translate(-50%, -50%) scale(0.4)',
      'opacity: 0',
      'transition: transform 280ms ease-out, opacity 280ms ease-out',
    ].join(';');
    document.documentElement.appendChild(ring);
    document.documentElement.appendChild(cursor);

    window.addEventListener('mousemove', (e) => {
      cursor.style.opacity = '1';
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;
    }, { passive: true });

    window.addEventListener('mousedown', (e) => {
      cursor.style.transform = 'translate(-3px, -2px) scale(0.86)';
      ring.style.transition = 'none';
      ring.style.left = `${e.clientX}px`;
      ring.style.top = `${e.clientY}px`;
      ring.style.transform = 'translate(-50%, -50%) scale(0.45)';
      ring.style.opacity = '0.95';
      requestAnimationFrame(() => {
        ring.style.transition = 'transform 320ms ease-out, opacity 320ms ease-out';
        ring.style.transform = 'translate(-50%, -50%) scale(1.45)';
        ring.style.opacity = '0';
      });
    }, { passive: true });

    window.addEventListener('mouseup', () => {
      cursor.style.transform = 'translate(-3px, -2px) scale(1)';
    }, { passive: true });
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setup);
  } else {
    setup();
  }
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function smoothMoveAndClick(page, selector, { steps = 28, pauseBefore = 250, pauseAfter = 400 } = {}) {
  const loc = page.locator(selector).first();
  await loc.waitFor({ state: 'visible', timeout: 15000 });
  await loc.scrollIntoViewIfNeeded();
  await sleep(180);
  const box = await loc.boundingBox();
  if (!box) throw new Error(`No bounding box for ${selector}`);
  const tx = box.x + box.width * 0.5;
  const ty = box.y + box.height * 0.5;
  await page.mouse.move(tx, ty, { steps });
  await sleep(pauseBefore);
  await page.mouse.down();
  await sleep(70);
  await page.mouse.up();
  await sleep(pauseAfter);
}

async function smoothScroll(page, targetY, durationMs = 1800) {
  await page.evaluate(async ({ y, dur }) => {
    const startY = window.scrollY;
    const diff = y - startY;
    const start = performance.now();
    const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
    await new Promise((resolve) => {
      const tick = (now) => {
        const p = Math.min(1, (now - start) / dur);
        window.scrollTo(0, startY + diff * ease(p));
        if (p < 1) requestAnimationFrame(tick);
        else resolve();
      };
      requestAnimationFrame(tick);
    });
  }, { y: targetY, dur: durationMs });
}

async function recordClip(browser, clipName, fn) {
  const clipTempDir = path.join(RAW_DIR, clipName);
  fs.mkdirSync(clipTempDir, { recursive: true });
  // Clean old files in temp dir
  for (const f of fs.readdirSync(clipTempDir)) {
    fs.unlinkSync(path.join(clipTempDir, f));
  }

  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    deviceScaleFactor: 1,
    colorScheme: 'dark',
    recordVideo: {
      dir: clipTempDir,
      size: { width: 1920, height: 1080 },
    },
  });

  await context.addInitScript(CURSOR_INIT_SCRIPT);
  const page = await context.newPage();
  const video = page.video();

  try {
    console.log(`\n▶ Recording ${clipName}...`);
    await fn(page);
  } finally {
    await context.close();
  }

  const recordedPath = await video.path();
  const destWebm = path.join(PUBLIC_CLIPS_DIR, `${clipName}.webm`);
  fs.copyFileSync(recordedPath, destWebm);
  console.log(`✓ Saved ${destWebm}`);
}

async function main() {
  const onlyArg = process.argv.find((a) => a.startsWith('--only='))?.split('=')[1];
  const shouldRun = (name) => !onlyArg || onlyArg === name;

  const browser = await chromium.launch({
    channel: 'chrome',
    headless: true,
    args: [
      '--disable-blink-features=AutomationControlled',
      '--window-size=1920,1080',
    ],
  });

  try {
    // 1. Homepage Hero + interactive preview
    if (shouldRun('01-homepage-hero'))
    await recordClip(browser, '01-homepage-hero', async (page) => {
      await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      await sleep(1800);
      await smoothScroll(page, 240, 1400);
      await sleep(2200);
    });

    // 2. Bubble Sort Visualizer + Next Step clicks + Step Explanation Panel
    if (shouldRun('02-bubble-visualizer'))
    await recordClip(browser, '02-bubble-visualizer', async (page) => {
      await page.goto(`${BASE_URL}/algorithms/bubble-sort/`, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      await sleep(1000);
      await smoothScroll(page, 170, 900);
      await sleep(600);

      for (let i = 0; i < 8; i++) {
        await smoothMoveAndClick(page, '#btn-next-step', {
          steps: i === 0 ? 28 : 10,
          pauseBefore: 160,
          pauseAfter: 550,
        });
      }
      await sleep(900);
    });

    // 3. Step Explanation Panel close focus (Bubble Sort mid-execution)
    if (shouldRun('03-step-explanation'))
    await recordClip(browser, '03-step-explanation', async (page) => {
      await page.goto(`${BASE_URL}/algorithms/bubble-sort/`, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      await sleep(700);
      // Step forward 4 times first, then frame explanation card + stage
      for (let i = 0; i < 4; i++) {
        await page.click('#btn-next-step');
        await sleep(150);
      }
      await smoothScroll(page, 430, 1000);
      await sleep(600);
      for (let i = 0; i < 3; i++) {
        await smoothMoveAndClick(page, '#btn-next-step', {
          steps: 14,
          pauseBefore: 180,
          pauseAfter: 750,
        });
      }
      await sleep(800);
    });

    // 4. NatureView on Quick Sort (Bird species avatars + partitioning steps)
    if (shouldRun('04-natureview-quicksort'))
    await recordClip(browser, '04-natureview-quicksort', async (page) => {
      await page.goto(`${BASE_URL}/algorithms/quick-sort/`, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      await sleep(900);
      await smoothScroll(page, 175, 900);
      await sleep(600);
      for (let i = 0; i < 6; i++) {
        await smoothMoveAndClick(page, '#btn-next-step', {
          steps: i === 0 ? 24 : 10,
          pauseBefore: 150,
          pauseAfter: 550,
        });
      }
      await sleep(900);
    });

    // 5. Algorithms Grid (/algorithms/)
    if (shouldRun('05-algorithms-grid'))
    await recordClip(browser, '05-algorithms-grid', async (page) => {
      await page.goto(`${BASE_URL}/algorithms/`, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      await sleep(1100);
      await smoothScroll(page, 540, 2400);
      await sleep(1300);
    });

    // 6. Code Tabs switch Java -> Python (Merge Sort)
    if (shouldRun('06-code-tabs'))
    await recordClip(browser, '06-code-tabs', async (page) => {
      await page.goto(`${BASE_URL}/algorithms/merge-sort/`, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      await sleep(600);
      const implTop = await page.locator('#implementation-section').evaluate((el) => el.getBoundingClientRect().top + window.scrollY - 80);
      await smoothScroll(page, implTop, 1000);
      await sleep(900);
      await smoothMoveAndClick(page, 'button.lang-tab[data-lang="python"]', {
        steps: 26,
        pauseBefore: 240,
        pauseAfter: 950,
      });
      await smoothMoveAndClick(page, '#btn-copy-code', {
        steps: 22,
        pauseBefore: 180,
        pauseAfter: 900,
      });
    });

    // 7. Complexity Matrix (/compare/all-sorting-algorithms/)
    if (shouldRun('07-complexity-matrix'))
    await recordClip(browser, '07-complexity-matrix', async (page) => {
      await page.goto(`${BASE_URL}/compare/all-sorting-algorithms/`, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      await sleep(1000);
      await smoothScroll(page, 460, 2200);
      await sleep(1400);
    });

    // 8. Quiz Assessment ("Test Your Sorting Skills" on homepage)
    if (shouldRun('08-quiz-assessment'))
    await recordClip(browser, '08-quiz-assessment', async (page) => {
      await page.goto(`${BASE_URL}/`, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      const top = await page.locator('#assessment-section').evaluate((el) => el.getBoundingClientRect().top + window.scrollY - 70);
      await smoothScroll(page, top, 900);
      await sleep(600);
      await smoothMoveAndClick(page, '#btn-start-challenge', {
        steps: 24,
        pauseBefore: 220,
        pauseAfter: 700,
      });
      await smoothMoveAndClick(page, '.challenge-option-card[data-index="2"]', {
        steps: 24,
        pauseBefore: 220,
        pauseAfter: 450,
      });
      await smoothMoveAndClick(page, '#btn-check-answer', {
        steps: 20,
        pauseBefore: 200,
        pauseAfter: 1600,
      });
    });

    // 9. Side-by-Side Comparison Lab (/compare/)
    if (shouldRun('09-compare-lab'))
    await recordClip(browser, '09-compare-lab', async (page) => {
      await page.goto(`${BASE_URL}/compare/`, { waitUntil: 'networkidle' });
      await page.evaluate(() => document.fonts.ready);
      await sleep(800);
      const toolbarTop = await page.locator('#btn-comp-start').evaluate((el) => el.getBoundingClientRect().top + window.scrollY - 220);
      await smoothScroll(page, toolbarTop, 1000);
      await sleep(600);
      await smoothMoveAndClick(page, '#btn-comp-start', {
        steps: 24,
        pauseBefore: 220,
        pauseAfter: 3500,
      });
    });

    console.log('\n✅ All 9 clips captured successfully!');
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error('Capture failed:', err);
  process.exit(1);
});
