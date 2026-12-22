import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  ANTI_FOUC_SCRIPT,
  renderHeader,
  renderFooter,
  escapeHTML
} from './site-layout.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const TRUST_PAGES = [
  {
    route: '/about/',
    file: 'about/index.html',
    title: 'About SortingLab — Interactive Computer Science Education Platform',
    description: 'Learn how SortingLab teaches sorting algorithms, Data Structures, complexity analysis, and verified multi-language implementations with transparent testing.',
    h1: 'About SortingLab',
    subtitle: 'An open, interactive computer science learning laboratory focused on clear algorithmic mechanics, accurate complexity analysis, and hands-on experimentation.',
    schemaType: 'AboutPage',
    bodyHtml: `
      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">1</span> Educational Purpose</h2>
        <p class="editorial-prose">
          <a href="/" aria-label="SortingLab home"><img class="footer-logo" src="/assets/images/sortinglab-logo.png" width="125" height="23" alt="SortingLab"></a> (<a href="https://www.sortinglab.in/" class="inline-text-link">https://www.sortinglab.in/</a>) is built to help students, self-taught programmers, and software engineers move beyond memorizing Big-O tables. Each sorting algorithm is paired with step-by-step NatureView animations, exact operation counters, worked numerical dry runs, complexity derivations, five-language reference code, and interactive assessments that explain why each answer is right or wrong.
        </p>
        <p class="editorial-prose">
          Begin with a prediction. For example, ask which number reaches its final position after a single pass. Step through the array, go back to the comparison that changed your prediction, then explain the result to a classmate. Teachers can share a specific step so everyone starts from the same evidence. No account is required.
        </p>
      </section>

      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">2</span> How Educational Content &amp; Code Are Verified</h2>
        <p class="editorial-prose">
          Technical accuracy is treated as a core engineering requirement rather than an afterthought. The SortingLab repository maintains automated verification suites that check:
        </p>
        <ul class="editorial-list">
          <li><strong>Algorithmic correctness:</strong> All 12 visualizer engines are tested across random, already-sorted, reverse-sorted, duplicate-heavy, negative, empty, single-element, and extreme integer inputs in both ascending and descending orders.</li>
          <li><strong>Step-history integrity:</strong> Every recorded comparison, swap, write, and partition event is replayed and checked against state invariants so Previous Step and Next Step navigation stay mathematically faithful.</li>
          <li><strong>Multi-language execution:</strong> The test suite runs a sample through each of the 60 code examples. A passing example is a starting point. Check the input assumptions and try edge cases in your own environment.</li>
          <li><strong>Experiment methodology:</strong> The <a href="/experiment-lab/" class="inline-text-link">Sorting Experiment Lab</a> and <a href="/compare/" class="inline-text-link">Comparison Laboratory</a> give each algorithm an independent copy of the exact same input array, separate logical operation counts from wall-clock timing, and explicitly disclose browser runtime variability.</li>
        </ul>
      </section>

      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">3</span> Open Source &amp; Maintenance</h2>
        <p class="editorial-prose">
          <strong>December 22, 2026</strong> · The <a class="inline-text-link" href="/learn/searching-algorithms/#lookup-lab">search calculator</a> now counts the cost of sorting before a lookup. The <a class="inline-text-link" href="/experiment-lab/">Experiment Lab</a> supports repeatable inputs and CSV downloads. We corrected the Quick Sort pivot example and clarified what the timing measurements include.
        </p>
        <p class="editorial-prose">
          To check an example, open its replay and compare the final counters with the guide. The four paired comparison guides calculate their tables from the same JavaScript functions as the live replays when the site is built. The search exercise uses the visualizer’s Merge Sort to count setup comparisons.
        </p>
        <p class="editorial-prose">
          SortingLab is maintained openly with source code available on <a href="https://github.com/Rashik7877/SortingLab" target="_blank" rel="noopener noreferrer" class="inline-text-link">GitHub</a>. Corrections, bug reports, accessibility improvements, and educational suggestions are welcomed via email at <a href="mailto:sortinglab.in@gmail.com" class="inline-text-link">sortinglab.in@gmail.com</a> or through our <a href="/contact/" class="inline-text-link">Contact page</a>.
        </p>
        <div class="contextual-links-bar">
          <a href="/algorithms/" class="contextual-link-pill">Explore All 12 Algorithms</a>
          <a href="/experiment-lab/" class="contextual-link-pill">Open Experiment Lab</a>
          <a href="/learn/" class="contextual-link-pill">DSA Learning Center</a>
          <a href="/contact/" class="contextual-link-pill">Contact Maintainer</a>
        </div>
      </section>
    `
  },
  {
    route: '/contact/',
    file: 'contact/index.html',
    title: 'Contact SortingLab — Support, Corrections & Feedback',
    description: 'Contact SortingLab at sortinglab.in@gmail.com to report code or complexity corrections, accessibility issues, privacy inquiries, or educational feedback.',
    h1: 'Contact SortingLab',
    subtitle: 'Questions, technical corrections, accessibility reports, and privacy inquiries are welcome directly via email or GitHub.',
    schemaType: 'ContactPage',
    bodyHtml: `
      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">1</span> Direct Maintainer Contact</h2>
        <p class="editorial-prose">
          For technical questions, bug reports, educational content suggestions, copyright or policy inquiries, or privacy requests, please write to:
        </p>
        <div class="complexity-breakdown-grid">
          <div class="complexity-breakdown-card">
            <div class="complexity-breakdown-label"><span>Primary Email</span><span class="complexity-breakdown-val">Direct</span></div>
            <p class="complexity-breakdown-desc">
              <a href="mailto:sortinglab.in@gmail.com" class="inline-text-link"><strong>sortinglab.in@gmail.com</strong></a><br>
              Used for general support, technical accuracy corrections, privacy inquiries, and policy matters.
            </p>
          </div>
          <div class="complexity-breakdown-card">
            <div class="complexity-breakdown-label"><span>Source Code &amp; Issues</span><span class="complexity-breakdown-val">GitHub</span></div>
            <p class="complexity-breakdown-desc">
              <a href="https://github.com/Rashik7877/SortingLab" target="_blank" rel="noopener noreferrer" class="inline-text-link"><strong>github.com/Rashik7877/SortingLab</strong></a><br>
              Inspect implementations, test suites, and open technical issues directly in the repository.
            </p>
          </div>
        </div>
      </section>

      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">2</span> What to Include in a Bug or Content Report</h2>
        <p class="editorial-prose">Use a small made-up array to reproduce the issue. A useful subject line is “Merge Sort, step 8, unexpected value”. Remove personal details from screenshots and shared links before emailing them.</p>
        <ul class="editorial-list">
          <li><strong>Page URL:</strong> The exact route (for example, <code>/algorithms/quick-sort/</code> or <code>/experiment-lab/</code>).</li>
          <li><strong>Input or Language Tab:</strong> If reporting a visualizer step issue or code issue, include the custom array input, sort order (Asc/Desc), or language tab (Java, C, C++, Python, JavaScript).</li>
          <li><strong>Browser &amp; Viewport:</strong> Your device type, browser, and screen width if reporting a layout or mobile navigation issue.</li>
        </ul>
      </section>
    `
  },
  {
    route: '/privacy-policy/',
    file: 'privacy-policy/index.html',
    title: 'Privacy Policy — Cookies, Advertising & Local Storage | SortingLab',
    description: 'SortingLab Privacy Policy explaining client-side execution, localStorage preferences, Google AdSense advertising cookies, third-party vendors, and user privacy rights.',
    h1: 'Privacy Policy',
    subtitle: 'Updated December 22, 2026. How SortingLab handles browser preferences, shared links and Google advertising technologies.',
    schemaType: 'WebPage',
    bodyHtml: `
      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">1</span> Overview &amp; Scope</h2>
        <p class="editorial-prose">
          This Privacy Policy explains how <strong>SortingLab</strong> (accessible at <a href="https://www.sortinglab.in/" class="inline-text-link">https://www.sortinglab.in/</a>) handles information when you use our interactive sorting visualizers, benchmarks, assessments, and computer science lessons.
        </p>
        <p class="editorial-prose">
          SortingLab does not require user registration, accounts, or passwords. All sorting visualizations, custom array inputs, benchmarks, and assessments run locally in your web browser and are not transmitted to a SortingLab backend database. Shared links include the example values and step in the URL. Anyone with the link can read them, and URLs may appear in browser history and hosting logs. Use fictional data. If you contact us by email, your address and message are visible to the recipient so they can respond.
        </p>
      </section>

      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">2</span> Browser Local Storage (<code>localStorage</code>)</h2>
        <p class="editorial-prose">
          SortingLab stores limited non-personal preference data locally in your browser via <code>localStorage</code> strictly to improve usability:
        </p>
        <ul class="editorial-list">
          <li><code>sortinglab_theme</code> — remembers whether you chose Light or Dark theme.</li>
          <li><code>sortinglab_sound</code> — remembers whether subtle Web Audio step sound effects are muted or enabled.</li>
          <li><code>sortinglab_challenges</code> — stores your local assessment scores in your own browser so you can track progress.</li>
        </ul>
        <p class="editorial-prose">
          You can clear these entries at any time through your browser site-data settings.
        </p>
      </section>

      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">3</span> Google AdSense, Advertising Cookies &amp; Third-Party Vendors</h2>
        <p class="editorial-prose">
          Learning tools and guides include the Google AdSense script. Loading it can send request information to Google even when no ad appears. Where ads are served, cookie use depends on settings and applicable consent choices. We leave the script off our About, Contact, Privacy Policy, Terms, Disclaimer and error pages.
        </p>
        <ul class="editorial-list">
          <li><strong>Third-party vendors and cookies:</strong> Third-party vendors, including Google, use cookies, web beacons, IP addresses, or device/advertising identifiers to serve ads based on a user's prior visits to SortingLab or other websites on the internet.</li>
          <li><strong>Google advertising cookies:</strong> Google's use of advertising cookies enables Google and its partners to serve ads to users based on their visit to SortingLab and/or other sites across the web, as well as to measure ad performance and prevent fraud.</li>
          <li><strong>Personalized vs. non-personalized ads:</strong> Depending on your region and consent settings, ads may be personalized or non-personalized. Even non-personalized ads may use cookies or local storage for frequency capping, aggregated ad reporting, and fraud/abuse prevention.</li>
          <li><strong>Opt-out &amp; ad control:</strong> Users may opt out of personalized advertising by visiting <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" class="inline-text-link">Google Ads Settings</a>. You can also opt out of third-party vendors' use of cookies for personalized advertising by visiting <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" class="inline-text-link">www.aboutads.info</a> or <a href="https://www.youronlinechoices.eu/" target="_blank" rel="noopener noreferrer" class="inline-text-link">Your Online Choices</a> (EEA/UK).</li>
          <li><strong>How Google uses data:</strong> To understand how Google processes information from sites that use its services, please review <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer" class="inline-text-link">How Google uses information from sites or apps that use our services</a>.</li>
        </ul>
      </section>

      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">4</span> Server Logs &amp; Static Infrastructure</h2>
        <p class="editorial-prose">
          SortingLab is hosted as a static web application (Vercel infrastructure) and loads public fonts and charting scripts (Google Fonts and jsDelivr CDN for Chart.js on benchmark views). Like standard web servers and CDNs, hosting providers may temporarily log standard HTTP request metadata (such as IP address, user-agent, requested URL, and timestamp) for security, DDoS mitigation, and operational diagnostics.
        </p>
      </section>

      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">5</span> Regional Privacy Rights (EEA/UK GDPR &amp; US State Laws) &amp; Children's Privacy</h2>
        <p class="editorial-prose">
          If you reside in the European Economic Area (EEA), the United Kingdom, Switzerland, or a US state with applicable privacy legislation (such as California under the CCPA/CPRA), you may have rights to access, delete, restrict, or object to the processing of personal data and to withdraw consent for personalized advertising cookies via your browser controls or consent settings.
        </p>
        <p class="editorial-prose">
          SortingLab does not knowingly collect personal information from children under the age of 13 (or the applicable age of digital consent in your jurisdiction). If you believe personal data was inadvertently provided, contact <a href="mailto:sortinglab.in@gmail.com" class="inline-text-link">sortinglab.in@gmail.com</a> so we can assist promptly.
        </p>
      </section>

      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">6</span> Contact &amp; Policy Updates</h2>
        <p class="editorial-prose">
          We may update this Privacy Policy as platform features or legal requirements evolve. Any revisions will be reflected by the "Last updated" date above. Questions regarding this policy may be directed to <a href="mailto:sortinglab.in@gmail.com" class="inline-text-link">sortinglab.in@gmail.com</a>.
        </p>
      </section>
    `
  },
  {
    route: '/terms/',
    file: 'terms/index.html',
    title: 'Terms and Conditions — Educational Use & Licensing | SortingLab',
    description: 'Terms and Conditions governing use of SortingLab educational materials, interactive sorting visualizers, reference source code, and benchmarks.',
    h1: 'Terms and Conditions',
    subtitle: 'Last updated: December 13, 2026. Guidelines for using SortingLab visualizers, reference implementations, and educational articles.',
    schemaType: 'WebPage',
    bodyHtml: `
      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">1</span> Acceptance of Terms</h2>
        <p class="editorial-prose">
          By accessing or using <strong>SortingLab</strong> (<a href="https://www.sortinglab.in/" class="inline-text-link">https://www.sortinglab.in/</a>), you agree to comply with these Terms and Conditions and all applicable laws. If you do not agree with these terms, please discontinue use of the website.
        </p>
      </section>

      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">2</span> Educational Use &amp; Source Code</h2>
        <p class="editorial-prose">
          SortingLab provides interactive visualizations, algorithm explanations, experiment tools, assessments, and reference implementations in Java, C, C++, Python, and JavaScript for computer science education and self-study.
        </p>
        <ul class="editorial-list">
          <li><strong>Permitted educational use:</strong> Students, educators, and developers may study, copy, and adapt the reference algorithm snippets for learning, coursework, interview preparation, and software projects in accordance with the repository's MIT License.</li>
          <li><strong>Intellectual property and attribution:</strong> Respect the license attached to each resource and retain required copyright and license notices. Credit the source of quoted material. Third-party resources remain subject to their own terms.</li>
          <li><strong>Acceptable use:</strong> You agree not to disrupt site availability, bypass security headers, or automate abusive traffic against the hosting infrastructure.</li>
        </ul>
      </section>

      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">3</span> Accuracy &amp; External Links</h2>
        <p class="editorial-prose">
          While we run automated unit and multi-language execution tests across all 12 algorithms, educational content is provided on an "as-is" basis. External links (such as GitHub or documentation references) lead to third-party sites whose content and policies SortingLab does not control.
        </p>
      </section>

      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">4</span> Limitation of Liability &amp; Contact</h2>
        <p class="editorial-prose">
          To the fullest extent permitted by law, SortingLab and its maintainer shall not be liable for any direct, indirect, incidental, or consequential damages arising from the use of educational explanations, benchmark readings, or reference code on this website. For questions regarding these terms, contact <a href="mailto:sortinglab.in@gmail.com" class="inline-text-link">sortinglab.in@gmail.com</a>.
        </p>
      </section>
    `
  },
  {
    route: '/disclaimer/',
    file: 'disclaimer/index.html',
    title: 'Disclaimer — Educational Purpose & Benchmark Variability | SortingLab',
    description: 'SortingLab Disclaimer covering educational intent, browser-dependent JavaScript timing benchmarks, and no-warranty notice for reference implementations.',
    h1: 'Disclaimer',
    subtitle: 'Important notes on educational intent, theoretical complexity versus JavaScript browser timing, and reference code usage.',
    schemaType: 'WebPage',
    bodyHtml: `
      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">1</span> Educational Purpose Only</h2>
        <p class="editorial-prose">
          All content published on <strong>SortingLab</strong>—including visual animations, step explanations, complexity tables, interactive assessments, and multi-language code snippets—is provided strictly for computer science education and conceptual learning.
        </p>
      </section>

      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">2</span> Reading the timing results</h2>
        <p class="editorial-prose">The step visualizer records snapshots for replay. Making those copies takes time and memory. Complexity estimates describe the underlying sort and exclude this teaching aid. A short run on six values cannot establish how an algorithm scales.</p>
        <p class="editorial-prose">
          Timing measurements shown in the <a href="/compare/" class="inline-text-link">Comparison Laboratory</a> and <a href="/experiment-lab/" class="inline-text-link">Sorting Algorithm Experiment Lab</a> are recorded in your local browser's JavaScript engine (such as V8, SpiderMonkey, or JavaScriptCore).
        </p>
        <ul class="editorial-list">
          <li><strong>Device and environment dependence:</strong> Observed execution time in milliseconds depends on your CPU architecture, thermal throttling, browser version, JIT warm-up state, garbage collection, and background system load.</li>
          <li><strong>No universal benchmark claim:</strong> A browser timing measurement on one device does not represent universal algorithm speed across compiled languages (C, C++, Rust, Java) or server hardware.</li>
          <li><strong>Operation counts vs. wall-clock time:</strong> Deterministic logical counters (comparisons, swaps, array writes) reflect algorithmic work on a given input, whereas wall-clock timing reflects both algorithmic complexity and browser runtime overhead.</li>
        </ul>
      </section>

      <section class="editorial-section">
        <h2 class="editorial-sec-heading"><span class="editorial-sec-num">3</span> Production Code Notice</h2>
        <p class="editorial-prose">
          Reference implementations on SortingLab are written for clarity and pedagogical fidelity. Before deploying any custom sorting routine into safety-critical, real-time, or security-sensitive production systems, perform domain-specific validation, overflow auditing, and performance profiling, or prefer your language's battle-tested standard library sort (such as <code>Arrays.sort</code>, Python's <code>sorted()</code>, or C++ <code>std::sort</code>).
        </p>
        <p class="editorial-prose">
          Questions or corrections may be sent to <a href="mailto:sortinglab.in@gmail.com" class="inline-text-link">sortinglab.in@gmail.com</a>.
        </p>
      </section>
    `
  }
];

function renderTrustPageHtml(page) {
  const canonicalUrl = `https://www.sortinglab.in${page.route}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': page.schemaType || 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
        url: canonicalUrl,
        name: page.title,
        description: page.description,
        inLanguage: 'en',
        isPartOf: {
          '@type': 'WebSite',
          '@id': 'https://www.sortinglab.in/#website',
          url: 'https://www.sortinglab.in/',
          name: 'SortingLab'
        },
        breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` }
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonicalUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.sortinglab.in/' },
          { '@type': 'ListItem', position: 2, name: page.h1, item: canonicalUrl }
        ]
      }
    ]
  };

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  ${ANTI_FOUC_SCRIPT}
  <title>${escapeHTML(page.title)}</title>
  <meta name="description" content="${escapeHTML(page.description)}">
  <meta name="theme-color" content="#f8fafc">
  <link rel="canonical" href="${canonicalUrl}">
  <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1">

  <!-- Open Graph / Facebook -->
  <meta property="og:type" content="website">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:site_name" content="SortingLab">
  <meta property="og:title" content="${escapeHTML(page.title)}">
  <meta property="og:description" content="${escapeHTML(page.description)}">
  <meta property="og:image" content="https://www.sortinglab.in/assets/images/og-image.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${escapeHTML(page.h1)} — SortingLab">

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:url" content="${canonicalUrl}">
  <meta name="twitter:title" content="${escapeHTML(page.title)}">
  <meta name="twitter:description" content="${escapeHTML(page.description)}">
  <meta name="twitter:image" content="https://www.sortinglab.in/assets/images/og-image.png">

  <!-- Structured Data (JSON-LD) -->
  <script type="application/ld+json">
  ${JSON.stringify(jsonLd, null, 2).split('\n').join('\n  ')}
  </script>

  <!-- Favicon -->
  <link rel="icon" type="image/svg+xml" href="/assets/images/sortinglab-mark.svg">
  <link rel="apple-touch-icon" href="/assets/images/apple-touch-icon.png">

  <!-- Fonts -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet" media="print" onload="this.media='all'">
  <noscript><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet"></noscript>

  <link rel="stylesheet" href="/assets/css/style.css">
  <link rel="stylesheet" href="/assets/css/algorithm-page.css">
  <link rel="stylesheet" href="/assets/css/responsive.css">
</head>
<body>
  ${renderHeader('', '/algorithms/', 'Explore Algorithms')}

  <main class="container workspace-container" style="padding-bottom: 56px;">
    <div class="workspace-top-bar">
      <nav class="breadcrumb-nav" aria-label="Breadcrumb">
        <a href="/">Home</a>
        <span class="breadcrumb-sep">/</span>
        <span class="breadcrumb-current">${escapeHTML(page.h1)}</span>
      </nav>
    </div>

    <section class="algo-editorial-header" style="padding-top: 12px;">
      <h1 class="algo-page-title">${escapeHTML(page.h1)}</h1>
      <p class="algo-editorial-subtitle" style="margin-bottom: 0;">${escapeHTML(page.subtitle)}</p>
    </section>

    <article class="algo-editorial-guide" style="margin-top: 24px;">
      ${page.bodyHtml}
    </article>
  </main>

  ${renderFooter()}

  <script type="module" src="/assets/js/nav.js"></script>
</body>
</html>
`;
}

for (const page of TRUST_PAGES) {
  const outPath = path.join(rootDir, page.file);
  const dir = path.dirname(outPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(outPath, renderTrustPageHtml(page), 'utf8');
  console.log(`Generated trust page: ${page.file}`);
}
