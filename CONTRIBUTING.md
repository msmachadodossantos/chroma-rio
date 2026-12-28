# Contributing to chroma-rio: OKLCH Palette Generator

Thank you for considering contributing to chroma-rio: OKLCH Palette Generator.

## Development Workflow

1. Fork the repository and create a branch from `main` (for example, `feat/apca-contrast` or `fix/hex-input-validation`).
2. Run a local static server to test your changes:
   ```bash
   npx serve .
   ```
3. If you change color curves, hues, or defaults in `src/js/config.js`, regenerate the default stylesheet before committing:
   ```bash
   npm run build:tokens
   ```
4. Test across desktop and mobile viewports, keyboard navigation, and `prefers-reduced-motion`.
5. Open a pull request describing the motivation and summarizing your changes.

## Code Conventions

- **Zero Runtime Dependencies:** Keep the browser application dependency-free and build-free.
- **Modern Native CSS:** Use `@layer`, native CSS Nesting (maximum 3 levels deep, no preprocessor-style `&-` concatenation), and logical properties (`inline-size`, `block-size`, `margin-inline`).
- **CSS Documentation (`cssdoc`):** Document stylesheets and components in `en-US` using `/** ... */` blocks with third-person present-tense verbs and the tags `@layer`, `@component`, `@scope`, `@var`, `@deprecated`, and `@link`.
- **Language:** Write all UI text, code comments, commit messages, and documentation in `en-US`.
