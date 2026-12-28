# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-12-28

### Added
- Internationalized interface, documentation, and exported tokens in `en-US`.
- Modular zero-build architecture separating CSS layers (`reset`, `tokens`, `layout`, `components`) and ES modules (`config`, `generator`, `url-state`, `app`).
- Four configurable brand base scales (`Primary`, `Secondary`, `Accent`, and `Neutral`) generating 40 brand tokens alongside the 120-token extended spectrum (160 tokens total).
- Editable hex inputs (supporting 3-digit and 6-digit hex values) alongside native color pickers.
- URL query parameter persistence (`primary`, `secondary`, `accent`, `neutral`) and one-click shareable palette links.
- Curated brand presets (*Ocean*, *Forest*, *Terracotta*, *Midnight*, *Monochrome*).
- Multi-format token export supporting CSS (`:root`), Tailwind CSS v4 (`@theme`), and W3C Design Tokens (`JSON`).
- Semantic `<table>` markup for the 12-hue extended spectrum matrix and `prefers-reduced-motion` support.
- Automated GitHub Pages deployment workflow and `scripts/build-tokens.mjs` single-source-of-truth sync script.
