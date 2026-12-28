import {
  DEFAULT_BASES,
  NEUTRAL_CURVE,
  SCALE_CURVE,
  SPECTRUM_FAMILIES,
} from './config.js';

function getBrandValue(baseVar, l, cMult) {
  const chroma = cMult ? `calc(c * ${cMult})` : 'c';
  return `oklch(from var(${baseVar}) ${l} ${chroma} h)`;
}

function getNeutralValue(l, cMax) {
  return `oklch(from var(--base-neutral) ${l} min(c, ${cMax}) h)`;
}

function getSpectrumValue(l, cMult, hue) {
  const chroma = cMult
    ? `calc(clamp(0.08, c, 0.16) * ${cMult})`
    : 'clamp(0.08, c, 0.16)';
  return `oklch(from var(--base-primary) ${l} ${chroma} ${hue})`;
}

function formatBrandScale(prefix, baseVar, indent = '  ') {
  return SCALE_CURVE.map(({ step, l, cMult }) => {
    const token = `--color-${prefix}-${step}`;
    const pad = step < 100 ? ' ' : '';
    return `${indent}${token}:${pad} ${getBrandValue(baseVar, l, cMult)};`;
  }).join('\n');
}

function formatNeutralScale(indent = '  ') {
  return NEUTRAL_CURVE.map(({ step, l, cMax }) => {
    const token = `--color-neutral-${step}`;
    const pad = step < 100 ? ' ' : '';
    return `${indent}${token}:${pad} ${getNeutralValue(l, cMax)};`;
  }).join('\n');
}

function formatSpectrumScale(family, indent = '  ') {
  const label = family.name.charAt(0).toUpperCase() + family.name.slice(1);
  const lines = [`${indent}/* ${label} (${family.hue}°) */`];
  SCALE_CURVE.forEach(({ step, l, cMult }) => {
    const token = `--color-${family.name}-${step}`;
    const pad = step < 100 ? ' ' : '';
    lines.push(`${indent}${token}:${pad} ${getSpectrumValue(l, cMult, family.hue)};`);
  });
  return lines.join('\n');
}

/**
 * Generates standard CSS custom properties inside a :root block.
 */
export function buildCssTokens(base = DEFAULT_BASES, options = {}) {
  const { wrapInLayer = false } = options;
  const indent = wrapInLayer ? '    ' : '  ';
  const rootIndent = wrapInLayer ? '  ' : '';
  const spectrumBlocks = SPECTRUM_FAMILIES
    .map((family) => formatSpectrumScale(family, indent))
    .join('\n\n');

  const body = `${rootIndent}:root {
${indent}/* Configurable brand inputs */
${indent}--base-primary: ${base['--base-primary']};
${indent}--base-secondary: ${base['--base-secondary']};
${indent}--base-accent: ${base['--base-accent']};
${indent}--base-neutral: ${base['--base-neutral']};

${indent}/* Primary scale (50–900) */
${formatBrandScale('primary', '--base-primary', indent)}

${indent}/* Secondary scale (50–900) */
${formatBrandScale('secondary', '--base-secondary', indent)}

${indent}/* Accent scale (50–900) */
${formatBrandScale('accent', '--base-accent', indent)}

${indent}/* Tinted neutral scale (50–900) */
${formatNeutralScale(indent)}

${indent}/* Extended spectrum — 12 hues (30° OKLCH steps) × 10 shades (50–900)
${indent}   Chroma tracks --base-primary within the [0.08, 0.16] range. */

${spectrumBlocks}
${rootIndent}}`;

  if (wrapInLayer) {
    return `/**
 * Defines primitive OKLCH color tokens generated from the four base brand colors.
 * Generated from src/js/config.js via scripts/build-tokens.mjs.
 *
 * @layer tokens
 * @var --base-primary Base hex color used to derive the primary and spectrum scales.
 * @var --base-secondary Base hex color used to derive the secondary scale.
 * @var --base-accent Base hex color used to derive the accent scale.
 * @var --base-neutral Base hex color used to tint the neutral scale.
 */

@layer tokens {
${body}
}
`;
  }

  return `/**
 * chroma-rio: OKLCH Palette Generator — Primitive Color Tokens
 * Color space: OKLCH (CSS Relative Color Syntax)
 * Total: 160 primitive tokens (40 brand + 120 extended spectrum)
 *
 * Configured base colors:
 *   - Primary:   ${base['--base-primary']}
 *   - Secondary: ${base['--base-secondary']}
 *   - Accent:    ${base['--base-accent']}
 *   - Neutral:   ${base['--base-neutral']} (tinted, clamped chroma)
 *
 * Tip: If your project uses Cascade Layers, import with:
 *   @import url("oklch-color-tokens.css") layer(tokens);
 */

${body}
`;
}

/**
 * Generates a Tailwind CSS v4 @theme block mapped to the OKLCH primitive scales.
 */
export function buildTailwindTheme(base = DEFAULT_BASES) {
  const spectrumBlocks = SPECTRUM_FAMILIES
    .map((family) => formatSpectrumScale(family, '  '))
    .join('\n\n');

  return `/**
 * chroma-rio: OKLCH Palette Generator — Tailwind CSS v4 Theme
 * Import this file alongside @import "tailwindcss"; in your main stylesheet.
 */

:root {
  --base-primary: ${base['--base-primary']};
  --base-secondary: ${base['--base-secondary']};
  --base-accent: ${base['--base-accent']};
  --base-neutral: ${base['--base-neutral']};
}

@theme {
  /* Primary scale (50–900) */
${formatBrandScale('primary', '--base-primary', '  ')}

  /* Secondary scale (50–900) */
${formatBrandScale('secondary', '--base-secondary', '  ')}

  /* Accent scale (50–900) */
${formatBrandScale('accent', '--base-accent', '  ')}

  /* Tinted neutral scale (50–900) */
${formatNeutralScale('  ')}

  /* Extended spectrum (12 hues × 10 shades) */

${spectrumBlocks}
}
`;
}

/**
 * Generates a W3C Design Tokens Community Group (DTCG) compatible JSON payload.
 */
export function buildDesignTokensJson(base = DEFAULT_BASES) {
  const tokens = {
    $description: 'Primitive OKLCH color tokens generated using CSS Relative Color Syntax.',
    base: {
      primary: { $type: 'color', $value: base['--base-primary'] },
      secondary: { $type: 'color', $value: base['--base-secondary'] },
      accent: { $type: 'color', $value: base['--base-accent'] },
      neutral: { $type: 'color', $value: base['--base-neutral'] },
    },
    color: {
      primary: {},
      secondary: {},
      accent: {},
      neutral: {},
    },
  };

  SCALE_CURVE.forEach(({ step, l, cMult }) => {
    tokens.color.primary[step] = {
      $type: 'color',
      $value: getBrandValue('--base-primary', l, cMult),
    };
    tokens.color.secondary[step] = {
      $type: 'color',
      $value: getBrandValue('--base-secondary', l, cMult),
    };
    tokens.color.accent[step] = {
      $type: 'color',
      $value: getBrandValue('--base-accent', l, cMult),
    };
  });

  NEUTRAL_CURVE.forEach(({ step, l, cMax }) => {
    tokens.color.neutral[step] = {
      $type: 'color',
      $value: getNeutralValue(l, cMax),
    };
  });

  SPECTRUM_FAMILIES.forEach(({ name, hue }) => {
    tokens.color[name] = {};
    SCALE_CURVE.forEach(({ step, l, cMult }) => {
      tokens.color[name][step] = {
        $type: 'color',
        $value: getSpectrumValue(l, cMult, hue),
      };
    });
  });

  return `${JSON.stringify(tokens, null, 2)}\n`;
}

export const EXPORT_FORMATS = {
  css: {
    label: 'CSS (:root)',
    filename: 'oklch-color-tokens.css',
    mime: 'text/css;charset=utf-8',
    build: (base) => buildCssTokens(base),
  },
  tailwind: {
    label: 'Tailwind v4 (@theme)',
    filename: 'oklch-tailwind-theme.css',
    mime: 'text/css;charset=utf-8',
    build: (base) => buildTailwindTheme(base),
  },
  json: {
    label: 'Design Tokens (JSON)',
    filename: 'oklch-color-tokens.json',
    mime: 'application/json;charset=utf-8',
    build: (base) => buildDesignTokensJson(base),
  },
};
