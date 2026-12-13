import { ALGORITHM_ORDER } from '../assets/js/complexity.js';

export const BASE_URL = 'https://www.sortinglab.in';

export const GUIDE_ROUTES = [
  {
    path: '/compare/bubble-sort-vs-selection-sort/',
    file: 'compare/bubble-sort-vs-selection-sort/index.html',
    priority: '0.8',
    changefreq: 'monthly'
  },
  {
    path: '/compare/merge-sort-vs-quick-sort/',
    file: 'compare/merge-sort-vs-quick-sort/index.html',
    priority: '0.8',
    changefreq: 'monthly'
  },
  {
    path: '/compare/insertion-sort-vs-bubble-sort/',
    file: 'compare/insertion-sort-vs-bubble-sort/index.html',
    priority: '0.8',
    changefreq: 'monthly'
  },
  {
    path: '/compare/counting-sort-vs-radix-sort/',
    file: 'compare/counting-sort-vs-radix-sort/index.html',
    priority: '0.8',
    changefreq: 'monthly'
  },
  {
    path: '/compare/all-sorting-algorithms/',
    file: 'compare/all-sorting-algorithms/index.html',
    priority: '0.9',
    changefreq: 'monthly'
  },
  {
    path: '/learn/best-sorting-algorithms-for-beginners/',
    file: 'learn/best-sorting-algorithms-for-beginners/index.html',
    priority: '0.8',
    changefreq: 'monthly'
  },
  {
    path: '/learn/sorting-algorithms-in-java/',
    file: 'learn/sorting-algorithms-in-java/index.html',
    priority: '0.8',
    changefreq: 'monthly'
  },
  {
    path: '/learn/what-is-an-algorithm/',
    file: 'learn/what-is-an-algorithm/index.html',
    priority: '0.8',
    changefreq: 'monthly'
  },
  {
    path: '/learn/time-complexity-explained/',
    file: 'learn/time-complexity-explained/index.html',
    priority: '0.8',
    changefreq: 'monthly'
  },
  {
    path: '/learn/space-complexity-explained/',
    file: 'learn/space-complexity-explained/index.html',
    priority: '0.8',
    changefreq: 'monthly'
  },
  {
    path: '/learn/big-o-notation/',
    file: 'learn/big-o-notation/index.html',
    priority: '0.8',
    changefreq: 'monthly'
  },
  {
    path: '/learn/arrays/',
    file: 'learn/arrays/index.html',
    priority: '0.8',
    changefreq: 'monthly'
  },
  {
    path: '/learn/linear-search/',
    file: 'learn/linear-search/index.html',
    priority: '0.8',
    changefreq: 'monthly'
  },
  {
    path: '/learn/binary-search/',
    file: 'learn/binary-search/index.html',
    priority: '0.8',
    changefreq: 'monthly'
  },
  {
    path: '/learn/recursion/',
    file: 'learn/recursion/index.html',
    priority: '0.8',
    changefreq: 'monthly'
  },
  {
    path: '/learn/sorting-algorithms/',
    file: 'learn/sorting-algorithms/index.html',
    priority: '0.8',
    changefreq: 'monthly'
  },
  {
    path: '/learn/searching-algorithms/',
    file: 'learn/searching-algorithms/index.html',
    priority: '0.8',
    changefreq: 'monthly'
  },
  {
    path: '/learn/divide-and-conquer/',
    file: 'learn/divide-and-conquer/index.html',
    priority: '0.8',
    changefreq: 'monthly'
  },
  {
    path: '/learn/stable-and-unstable-sorting/',
    file: 'learn/stable-and-unstable-sorting/index.html',
    priority: '0.8',
    changefreq: 'monthly'
  },
  {
    path: '/learn/in-place-algorithms/',
    file: 'learn/in-place-algorithms/index.html',
    priority: '0.8',
    changefreq: 'monthly'
  }
];

export const CORE_ROUTES = [
  {
    path: '/',
    file: 'index.html',
    priority: '1.0',
    changefreq: 'weekly'
  },
  {
    path: '/algorithms/',
    file: 'algorithms/index.html',
    priority: '0.9',
    changefreq: 'weekly'
  },
  {
    path: '/compare/',
    file: 'compare/index.html',
    priority: '0.9',
    changefreq: 'weekly'
  },
  {
    path: '/experiment-lab/',
    file: 'experiment-lab/index.html',
    priority: '0.9',
    changefreq: 'weekly'
  },
  {
    path: '/learn/',
    file: 'learn/index.html',
    priority: '0.9',
    changefreq: 'weekly'
  }
];

export const TRUST_ROUTES = [
  {
    path: '/about/',
    file: 'about/index.html',
    priority: '0.6',
    changefreq: 'monthly'
  },
  {
    path: '/contact/',
    file: 'contact/index.html',
    priority: '0.6',
    changefreq: 'monthly'
  },
  {
    path: '/privacy-policy/',
    file: 'privacy-policy/index.html',
    priority: '0.5',
    changefreq: 'monthly'
  },
  {
    path: '/terms/',
    file: 'terms/index.html',
    priority: '0.5',
    changefreq: 'monthly'
  },
  {
    path: '/disclaimer/',
    file: 'disclaimer/index.html',
    priority: '0.5',
    changefreq: 'monthly'
  }
];

export const ALGORITHM_ROUTES = ALGORITHM_ORDER.map(slug => ({
  path: `/algorithms/${slug}/`,
  file: `algorithms/${slug}/index.html`,
  slug,
  priority: '0.8',
  changefreq: 'monthly'
}));

export function getAllIndexableRoutes() {
  return [
    ...CORE_ROUTES,
    ...ALGORITHM_ROUTES,
    ...GUIDE_ROUTES,
    ...TRUST_ROUTES
  ].map(route => ({
    ...route,
    url: `${BASE_URL}${route.path}`
  }));
}
