import { DEFAULT_BASES } from './config.js';

const PARAM_MAP = {
  primary: '--base-primary',
  secondary: '--base-secondary',
  accent: '--base-accent',
  neutral: '--base-neutral',
};

/**
 * Normalizes a 3-digit or 6-digit hex color string into #rrggbb format.
 * Returns null if the input is not a valid hex color.
 */
export function normalizeHex(input) {
  if (typeof input !== 'string') return null;
  const cleaned = input.trim().replace(/^#/, '');

  if (/^[0-9a-fA-F]{3}$/.test(cleaned)) {
    const expanded = cleaned
      .split('')
      .map((char) => char + char)
      .join('');
    return `#${expanded.toLowerCase()}`;
  }

  if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
    return `#${cleaned.toLowerCase()}`;
  }

  return null;
}

/**
 * Reads initial base colors from URL query parameters, falling back to defaults.
 */
export function readColorsFromUrl(search = window.location.search) {
  const params = new URLSearchParams(search);
  const colors = { ...DEFAULT_BASES };

  Object.entries(PARAM_MAP).forEach(([param, cssVar]) => {
    const raw = params.get(param);
    const normalized = normalizeHex(raw);
    if (normalized) {
      colors[cssVar] = normalized;
    }
  });

  return colors;
}

/**
 * Updates the browser URL query string without adding extra history entries.
 */
export function syncColorsToUrl(colors) {
  const url = new URL(window.location.href);
  const isDefault = Object.entries(DEFAULT_BASES).every(
    ([cssVar, defaultHex]) => colors[cssVar] === defaultHex,
  );

  if (isDefault) {
    Object.keys(PARAM_MAP).forEach((param) => url.searchParams.delete(param));
  } else {
    Object.entries(PARAM_MAP).forEach(([param, cssVar]) => {
      url.searchParams.set(param, colors[cssVar].replace(/^#/, ''));
    });
  }

  window.history.replaceState(null, '', url.toString());
  return url.toString();
}
