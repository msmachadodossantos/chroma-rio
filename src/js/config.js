/**
 * Single source of truth for the OKLCH color scale curves, spectrum families,
 * default brand colors, and interactive presets.
 */

export const DEFAULT_BASES = {
  '--base-primary': '#2563eb',
  '--base-secondary': '#9333ea',
  '--base-accent': '#f59e0b',
  '--base-neutral': '#2563eb',
};

export const BRAND_SCALES = [
  { id: 'primary', label: 'Primary', baseVar: '--base-primary' },
  { id: 'secondary', label: 'Secondary', baseVar: '--base-secondary' },
  { id: 'accent', label: 'Accent', baseVar: '--base-accent' },
  { id: 'neutral', label: 'Neutral (Tinted)', baseVar: '--base-neutral' },
];

export const SCALE_CURVE = [
  { step: 50,  l: '0.97', cMult: '0.12', tone: 'light' },
  { step: 100, l: '0.93', cMult: '0.25', tone: 'light' },
  { step: 200, l: '0.86', cMult: '0.45', tone: 'light' },
  { step: 300, l: '0.76', cMult: '0.70', tone: 'light' },
  { step: 400, l: '0.66', cMult: '0.90', tone: 'light' },
  { step: 500, l: '0.56', cMult: null,   tone: 'dark'  },
  { step: 600, l: '0.48', cMult: '0.95', tone: 'dark'  },
  { step: 700, l: '0.40', cMult: '0.80', tone: 'dark'  },
  { step: 800, l: '0.32', cMult: '0.65', tone: 'dark'  },
  { step: 900, l: '0.24', cMult: '0.45', tone: 'dark'  },
];

export const NEUTRAL_CURVE = [
  { step: 50,  l: '0.98', cMax: '0.006', tone: 'light' },
  { step: 100, l: '0.95', cMax: '0.008', tone: 'light' },
  { step: 200, l: '0.89', cMax: '0.011', tone: 'light' },
  { step: 300, l: '0.81', cMax: '0.013', tone: 'light' },
  { step: 400, l: '0.69', cMax: '0.014', tone: 'light' },
  { step: 500, l: '0.56', cMax: '0.014', tone: 'dark'  },
  { step: 600, l: '0.45', cMax: '0.013', tone: 'dark'  },
  { step: 700, l: '0.36', cMax: '0.011', tone: 'dark'  },
  { step: 800, l: '0.27', cMax: '0.009', tone: 'dark'  },
  { step: 900, l: '0.19', cMax: '0.007', tone: 'dark'  },
];

export const SPECTRUM_FAMILIES = [
  { name: 'rose',    hue: 0   },
  { name: 'red',     hue: 30  },
  { name: 'orange',  hue: 60  },
  { name: 'amber',   hue: 90  },
  { name: 'lime',    hue: 120 },
  { name: 'green',   hue: 150 },
  { name: 'teal',    hue: 180 },
  { name: 'cyan',    hue: 210 },
  { name: 'blue',    hue: 240 },
  { name: 'indigo',  hue: 270 },
  { name: 'violet',  hue: 300 },
  { name: 'magenta', hue: 330 },
];

export const PRESETS = [
  {
    id: 'ocean',
    label: 'Ocean',
    colors: {
      '--base-primary': '#2563eb',
      '--base-secondary': '#9333ea',
      '--base-accent': '#f59e0b',
      '--base-neutral': '#2563eb',
    },
  },
  {
    id: 'forest',
    label: 'Forest',
    colors: {
      '--base-primary': '#15803d',
      '--base-secondary': '#0d9488',
      '--base-accent': '#d97706',
      '--base-neutral': '#14532d',
    },
  },
  {
    id: 'terracotta',
    label: 'Terracotta',
    colors: {
      '--base-primary': '#c2410c',
      '--base-secondary': '#be123c',
      '--base-accent': '#0284c7',
      '--base-neutral': '#7c2d12',
    },
  },
  {
    id: 'midnight',
    label: 'Midnight',
    colors: {
      '--base-primary': '#4f46e5',
      '--base-secondary': '#db2777',
      '--base-accent': '#06b6d4',
      '--base-neutral': '#312e81',
    },
  },
  {
    id: 'monochrome',
    label: 'Monochrome',
    colors: {
      '--base-primary': '#52525b',
      '--base-secondary': '#27272a',
      '--base-accent': '#3f3f46',
      '--base-neutral': '#71717a',
    },
  },
];
