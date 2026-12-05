/**
 * SortingLab — Shareable Visualization Link Engine
 * Serializes, validates, restores, and shares visualizer configurations safely via URL parameters.
 */

import { ALGO_SLUGS, ID_TO_SLUG } from './complexity.js';
import { PRIMARY_BIRD_KEYS } from './visualizer.js';

export const MAX_SHARE_QUERY_LENGTH = 2048;
export const MIN_SHARED_ARRAY_LEN = 3;
export const MAX_SHARED_ARRAY_LEN = 64;
export const MAX_SHARED_ABS_VALUE = 99999;

export function buildShareUrl({
  origin,
  slug,
  algoId,
  array,
  order = 'asc',
  bird = null,
  step = 0
}) {
  const safeOrigin = origin || (typeof window !== 'undefined' && window.location ? window.location.origin : 'https://www.sortinglab.in');
  const resolvedSlug = slug || ID_TO_SLUG[algoId] || 'bubble-sort';
  const resolvedAlgo = algoId || ALGO_SLUGS[resolvedSlug] || 'bubble';

  const params = new URLSearchParams();
  params.set('algo', resolvedAlgo);
  if (Array.isArray(array) && array.length > 0) {
    params.set('array', array.join(','));
  }
  params.set('order', order === 'desc' ? 'descending' : 'ascending');
  if (bird && PRIMARY_BIRD_KEYS.includes(bird)) {
    params.set('bird', bird);
  }
  if (Number.isInteger(step) && step > 0) {
    params.set('step', String(step));
  }

  return `${safeOrigin}/algorithms/${resolvedSlug}/?${params.toString()}`;
}

export function parseSharedConfig(searchStr = '', hashStr = '') {
  const rawSearch = typeof searchStr === 'string' ? searchStr : '';
  const rawHash = typeof hashStr === 'string' ? hashStr : '';

  if (rawSearch.length > MAX_SHARE_QUERY_LENGTH || rawHash.length > MAX_SHARE_QUERY_LENGTH) {
    return {
      hasSharedParams: true,
      valid: false,
      error: 'Shared link is too long and was ignored for safety.',
      array: null,
      order: null,
      algoSlug: null,
      bird: null,
      step: 0
    };
  }

  let params = new URLSearchParams(rawSearch.startsWith('?') ? rawSearch.slice(1) : rawSearch);
  if (!params.has('array') && !params.has('order') && !params.has('algo') && rawHash.includes('=')) {
    params = new URLSearchParams(rawHash.startsWith('#') ? rawHash.slice(1) : rawHash);
  }

  const hasSharedParams = params.has('array') || params.has('order') || params.has('bird') || params.has('step');
  if (!hasSharedParams) {
    return {
      hasSharedParams: false,
      valid: true,
      error: null,
      array: null,
      order: null,
      algoSlug: null,
      bird: null,
      step: 0
    };
  }

  const result = {
    hasSharedParams: true,
    valid: true,
    error: null,
    array: null,
    order: null,
    algoSlug: null,
    bird: null,
    step: 0
  };

  // Validate algo if provided
  if (params.has('algo')) {
    const rawAlgo = (params.get('algo') || '').trim().toLowerCase();
    if (ALGO_SLUGS[rawAlgo]) {
      result.algoSlug = rawAlgo;
    } else if (ID_TO_SLUG[rawAlgo]) {
      result.algoSlug = ID_TO_SLUG[rawAlgo];
    } else {
      result.valid = false;
      result.error = 'Shared link specified an unknown algorithm; using current page algorithm.';
    }
  }

  // Validate order if provided
  if (params.has('order')) {
    const rawOrder = (params.get('order') || '').trim().toLowerCase();
    if (rawOrder === 'asc' || rawOrder === 'ascending') {
      result.order = 'asc';
    } else if (rawOrder === 'desc' || rawOrder === 'descending') {
      result.order = 'desc';
    } else {
      result.valid = false;
      result.error = 'Shared link contained an invalid sort order; defaulted to ascending.';
    }
  }

  // Validate array if provided
  if (params.has('array')) {
    const rawArr = (params.get('array') || '').trim();
    if (!rawArr) {
      return {
        ...result,
        valid: false,
        error: 'Shared link contained an empty array parameter; loaded default random array.',
        array: null
      };
    }

    const tokens = rawArr.split(',').map(s => s.trim()).filter(s => s !== '');
    if (tokens.length < MIN_SHARED_ARRAY_LEN || tokens.length > MAX_SHARED_ARRAY_LEN) {
      return {
        ...result,
        valid: false,
        error: `Shared array must have between ${MIN_SHARED_ARRAY_LEN} and ${MAX_SHARED_ARRAY_LEN} integers.`,
        array: null
      };
    }

    const parsed = [];
    for (let i = 0; i < tokens.length; i++) {
      if (!/^-?\d+$/.test(tokens[i])) {
        return {
          ...result,
          valid: false,
          error: `Shared array contains invalid value "${tokens[i]}"; loaded default random array.`,
          array: null
        };
      }
      const num = parseInt(tokens[i], 10);
      if (!Number.isSafeInteger(num) || Math.abs(num) > MAX_SHARED_ABS_VALUE) {
        return {
          ...result,
          valid: false,
          error: `Shared array value "${tokens[i]}" is out of allowed bounds (-${MAX_SHARED_ABS_VALUE}..${MAX_SHARED_ABS_VALUE}).`,
          array: null
        };
      }
      parsed.push(num);
    }
    result.array = parsed;
  }

  // Validate bird if provided
  if (params.has('bird')) {
    const rawBird = (params.get('bird') || '').trim().toLowerCase();
    if (PRIMARY_BIRD_KEYS.includes(rawBird)) {
      result.bird = rawBird;
    }
  }

  // Validate step if provided
  if (params.has('step')) {
    const rawStep = (params.get('step') || '').trim();
    if (/^\d+$/.test(rawStep)) {
      result.step = parseInt(rawStep, 10);
    }
  }

  return result;
}

export function isMobileDevice() {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  if (/Android|iPhone|iPad|iPod|Mobile/i.test(ua)) return true;
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    return window.matchMedia('(pointer: coarse)').matches && window.innerWidth <= 900;
  }
  return false;
}

export function isWebShareSupported() {
  return typeof navigator !== 'undefined' && typeof navigator.share === 'function';
}

export async function copyTextToClipboard(text) {
  if (typeof navigator !== 'undefined' && navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
    try {
      await navigator.clipboard.writeText(text);
      return { success: true, method: 'clipboard' };
    } catch {
      // Fall through to execCommand fallback
    }
  }

  if (typeof document !== 'undefined' && document.body && typeof document.createElement === 'function') {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.left = '-9999px';
      textarea.style.top = '0';
      document.body.appendChild(textarea);
      textarea.select();
      textarea.setSelectionRange(0, textarea.value.length);
      const copied = typeof document.execCommand === 'function' ? document.execCommand('copy') : false;
      document.body.removeChild(textarea);
      if (copied) {
        return { success: true, method: 'execCommand' };
      }
    } catch {
      // Ignore fallback errors
    }
  }

  return { success: false, method: 'none' };
}

export async function triggerNativeShare({ url, title, text }) {
  if (!isWebShareSupported()) {
    return { shared: false, cancelled: false, unsupported: true };
  }
  try {
    await navigator.share({ title, text, url });
    return { shared: true, cancelled: false };
  } catch (err) {
    if (err && err.name === 'AbortError') {
      return { shared: false, cancelled: true };
    }
    return { shared: false, cancelled: false, error: err };
  }
}
