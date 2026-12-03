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
    path: '/learn/',
    file: 'learn/index.html',
    priority: '0.9',
    changefreq: 'weekly'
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
    ...GUIDE_ROUTES
  ].map(route => ({
    ...route,
    url: `${BASE_URL}${route.path}`
  }));
}
