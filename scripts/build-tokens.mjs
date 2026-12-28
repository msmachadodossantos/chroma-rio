import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { DEFAULT_BASES } from '../src/js/config.js';
import { buildCssTokens } from '../src/js/generator.js';

const outputPath = resolve('src/css/tokens.css');
const content = buildCssTokens(DEFAULT_BASES, { wrapInLayer: true });

writeFileSync(outputPath, content, 'utf8');
console.log(`Synced primitive tokens to ${outputPath}`);
