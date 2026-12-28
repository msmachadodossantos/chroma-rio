# chroma-rio: OKLCH Palette Generator

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-0-success.svg)](#quick-start)
[![CSS Relative Color Syntax](https://img.shields.io/badge/CSS-OKLCH%20Relative%20Colors-purple.svg)](#browser-support)

A zero-dependency, browser-native color palette generator that derives **160 perceptually uniform OKLCH primitive tokens** from four brand seed colors using [CSS Relative Color Syntax](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_colors/Relative_colors).

> **Live Demo:** Enable GitHub Pages on your repository and replace this line with `https://<your-username>.github.io/oklch-palette-generator/`.

## Features

- **160 Primitive Tokens from 4 Inputs:** Generates `50–900` scales for Primary, Secondary, Accent, and Tinted Neutrals (40 tokens), plus an Extended Spectrum of 12 fixed hues spaced at exact `30°` OKLCH steps (120 tokens).
- **100% Dynamic CSS Engine:** Token calculations run directly in CSS (`oklch(from var(--base-primary) ...)`). Changing a single custom property updates the entire palette at runtime.
- **Multiple Export Formats:** Preview, copy, or download ready-to-use files in **CSS (`:root`)**, **Tailwind CSS v4 (`@theme`)**, or **W3C Design Tokens (`tokens.json`)**.
- **Editable Hex & Shareable URLs:** Paste 3-digit or 6-digit hex codes directly, test curated presets, and share custom palettes via URL parameters (`?primary=2563eb&secondary=9333ea&accent=f59e0b&neutral=2563eb`).
- **Accessible & Modern CSS:** Built with `@layer`, native CSS Nesting, semantic `<table>` matrix markup, keyboard focus states, and `prefers-reduced-motion` support.

## Quick Start

Because this project uses native ES Modules (`<script type="module">`), serve it over a local HTTP server instead of opening `index.html` via `file://`:

```bash
# Option 1: Node.js (npx)
npx serve .

# Option 2: Python 3
python3 -m http.server 8080
```

Then open `http://localhost:3000` (or `http://localhost:8080`) in your browser.

### Using the Generated Tokens in Your Project

Drop the downloaded `oklch-color-tokens.css` into your project or import `src/css/tokens.css` directly:

```css
@import url("./oklch-color-tokens.css") layer(tokens);

.button {
  background-color: var(--color-primary-600);
  color: var(--color-neutral-50);
}

.badge-highlight {
  background-color: var(--color-accent-100);
  color: var(--color-accent-800);
}
```

## Architecture & Single Source of Truth

All lightness curves, chroma multipliers, and hue definitions live in [`src/js/config.js`](./src/js/config.js).

```text
oklch-palette-generator/
├── .github/
│   ├── ISSUE_TEMPLATE/         # Bug report and feature request templates
│   └── workflows/deploy.yml    # Automated GitHub Pages deployment
├── scripts/
│   └── build-tokens.mjs        # Syncs src/css/tokens.css from src/js/config.js
├── src/
│   ├── css/
│   │   ├── main.css            # Cascade layer order and imports
│   │   ├── reset.css           # Base reset
│   │   ├── tokens.css          # Pre-generated default primitive tokens
│   │   ├── layout.css          # Page layout and grids
│   │   └── components.css      # UI controls, swatches, matrix, toast
│   └── js/
│       ├── config.js           # Curves, hues, defaults, and presets
│       ├── generator.js        # CSS, Tailwind v4, and JSON exporters
│       ├── url-state.js        # Hex normalization and URL query sync
│       └── app.js              # DOM rendering and interaction logic
├── index.html
├── package.json
├── CHANGELOG.md
├── CONTRIBUTING.md
└── LICENSE
```

If you modify any curve or hue in `src/js/config.js`, keep `src/css/tokens.css` in sync by running:

```bash
npm run build:tokens
```

## Color Science Notes

- **Gamut Clipping:** Selecting highly saturated sRGB extremes (such as `#0000ff` or `#00ff00`) can produce OKLCH values outside the sRGB gamut on mid-range steps; browsers automatically map out-of-gamut colors to the display gamut.
- **Achromatic Seeds:** Choosing pure gray, white, or black sets primary chroma (`c`) to `0`. The primary scale becomes intentionally monochrome, while the extended spectrum stays vibrant thanks to `clamp(0.08, c, 0.16)`.
- **Contrast Guidance:** Steps `50–400` (dark text) and `600–900` (light text) maintain WCAG AA contrast (`>= 4.5:1`) across all 12 hues. Step `500` sits around `~3.6–4.0:1` and works best for graphical accents or components with semantic foreground overrides.

## Browser Support

Requires CSS Relative Color Syntax (`oklch(from ...)`):

- Chrome / Edge 119+
- Safari 16.4+
- Firefox 128+

Unsupported browsers display an inline alert banner via `@supports not (color: oklch(from red l c h))`.

## Contributing

Contributions are welcome. Read [CONTRIBUTING.md](./CONTRIBUTING.md) before opening a pull request.

## License

Released under the [MIT License](./LICENSE).
