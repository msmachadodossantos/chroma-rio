import {
  BRAND_SCALES,
  DEFAULT_BASES,
  NEUTRAL_CURVE,
  PRESETS,
  SCALE_CURVE,
  SPECTRUM_FAMILIES,
} from './config.js';
import { EXPORT_FORMATS } from './generator.js';
import { normalizeHex, readColorsFromUrl, syncColorsToUrl } from './url-state.js';

const root = document.documentElement;
const palette = document.querySelector('.ds-palette');
const brandContainer = document.getElementById('brand-scales');
const matrixTable = document.getElementById('spectrum-matrix');
const presetsContainer = document.getElementById('preset-buttons');
const exportPreviewEl = document.getElementById('export-preview');
const exportFilenameEl = document.getElementById('export-filename');
const formatSelect = document.getElementById('export-format');
const toastEl = document.getElementById('ds-toast');

const pickerInputs = new Map();
const hexInputs = new Map();

let currentColors = readColorsFromUrl();
let currentFormat = 'css';
let toastTimer;

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2200);
}

async function copyText(text) {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall back to execCommand when Clipboard API permissions are unavailable.
    }
  }

  const helper = document.createElement('textarea');
  helper.value = text;
  helper.setAttribute('readonly', '');
  helper.style.position = 'fixed';
  helper.style.opacity = '0';
  document.body.appendChild(helper);
  helper.select();

  try {
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    helper.remove();
  }
}

function renderPresets() {
  const fragment = document.createDocumentFragment();

  PRESETS.forEach((preset) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'ds-preset-btn';
    button.dataset.presetId = preset.id;

    const dot = document.createElement('span');
    dot.className = 'ds-preset-btn__dot';
    dot.setAttribute('aria-hidden', 'true');
    dot.style.backgroundColor = preset.colors['--base-primary'];

    const label = document.createElement('span');
    label.textContent = preset.label;

    button.append(dot, label);
    fragment.appendChild(button);
  });

  presetsContainer.replaceChildren(fragment);
}

function renderBrandScales() {
  const fragment = document.createDocumentFragment();

  BRAND_SCALES.forEach((scale) => {
    const section = document.createElement('div');
    section.className = 'ds-scale';
    section.setAttribute('aria-labelledby', `scale-${scale.id}`);

    const heading = document.createElement('h3');
    heading.id = `scale-${scale.id}`;
    heading.textContent = scale.label;

    const list = document.createElement('ul');
    list.className = 'ds-scale__grid';
    list.setAttribute('role', 'list');

    const curve = scale.id === 'neutral' ? NEUTRAL_CURVE : SCALE_CURVE;

    curve.forEach(({ step, tone }) => {
      const token = `--color-${scale.id}-${step}`;
      const item = document.createElement('li');
      const button = document.createElement('button');

      button.type = 'button';
      button.className = 'ds-swatch';
      button.dataset.token = token;
      button.dataset.tone = tone;
      button.dataset.copiedLabel = 'Copied!';
      button.style.setProperty('--swatch', `var(${token})`);
      button.setAttribute('aria-label', `Copy token var(${token})`);
      button.title = `Click to copy var(${token})`;

      const span = document.createElement('span');
      span.textContent = token;

      button.appendChild(span);
      item.appendChild(button);
      list.appendChild(item);
    });

    section.append(heading, list);
    fragment.appendChild(section);
  });

  brandContainer.replaceChildren(fragment);
}

function renderSpectrumMatrix() {
  const thead = document.createElement('thead');
  const headRow = document.createElement('tr');

  const cornerHeader = document.createElement('th');
  cornerHeader.scope = 'col';
  cornerHeader.className = 'ds-matrix__corner';
  cornerHeader.textContent = 'Hue';
  headRow.appendChild(cornerHeader);

  SCALE_CURVE.forEach(({ step }) => {
    const th = document.createElement('th');
    th.scope = 'col';
    th.className = 'ds-matrix__col-label';
    th.textContent = String(step);
    headRow.appendChild(th);
  });
  thead.appendChild(headRow);

  const tbody = document.createElement('tbody');

  SPECTRUM_FAMILIES.forEach(({ name, hue }) => {
    const row = document.createElement('tr');

    const th = document.createElement('th');
    th.scope = 'row';
    th.className = 'ds-matrix__family';

    const titleSpan = document.createElement('span');
    titleSpan.textContent = name;
    const hueCode = document.createElement('code');
    hueCode.textContent = `${hue}°`;
    th.append(titleSpan, hueCode);
    row.appendChild(th);

    SCALE_CURVE.forEach(({ step, tone }) => {
      const token = `--color-${name}-${step}`;
      const td = document.createElement('td');
      const button = document.createElement('button');

      button.type = 'button';
      button.className = 'ds-matrix__swatch';
      button.dataset.token = token;
      button.dataset.tone = tone;
      button.style.setProperty('--swatch', `var(${token})`);
      button.setAttribute('aria-label', `Copy token var(${token})`);
      button.title = `Click to copy var(${token})`;
      button.textContent = String(step);

      td.appendChild(button);
      row.appendChild(td);
    });

    tbody.appendChild(row);
  });

  matrixTable.replaceChildren(thead, tbody);
}

function getActiveExporter() {
  return EXPORT_FORMATS[currentFormat] ?? EXPORT_FORMATS.css;
}

function updateExportPreview() {
  const exporter = getActiveExporter();
  exportFilenameEl.textContent = exporter.filename;
  exportPreviewEl.textContent = exporter.build(currentColors);
}

function applyColors(colors, { updateUrl = true } = {}) {
  currentColors = { ...currentColors, ...colors };

  Object.entries(currentColors).forEach(([cssVar, hex]) => {
    root.style.setProperty(cssVar, hex);

    const picker = pickerInputs.get(cssVar);
    if (picker && picker.value.toLowerCase() !== hex) {
      picker.value = hex;
    }

    const hexInput = hexInputs.get(cssVar);
    if (hexInput && document.activeElement !== hexInput) {
      hexInput.value = hex;
      hexInput.removeAttribute('aria-invalid');
    }
  });

  updateExportPreview();

  if (updateUrl) {
    syncColorsToUrl(currentColors);
  }
}

function downloadExportFile() {
  const exporter = getActiveExporter();
  const content = exporter.build(currentColors);
  const blob = new Blob([content], { type: exporter.mime });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = exporter.filename;
  document.body.appendChild(link);
  link.click();
  link.remove();

  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast(`Downloaded ${exporter.filename}.`);
}

function initControls() {
  palette.querySelectorAll('[data-base-var]').forEach((input) => {
    const cssVar = input.dataset.baseVar;
    if (input.type === 'color') {
      pickerInputs.set(cssVar, input);
    } else {
      hexInputs.set(cssVar, input);
    }
  });

  palette.addEventListener('input', (event) => {
    const target = event.target;
    const cssVar = target.dataset?.baseVar;
    if (!cssVar) return;

    if (target.type === 'color') {
      const hex = target.value.toLowerCase();
      applyColors({ [cssVar]: hex });
      return;
    }

    const normalized = normalizeHex(target.value);
    if (normalized) {
      target.removeAttribute('aria-invalid');
      applyColors({ [cssVar]: normalized });
    } else {
      target.setAttribute('aria-invalid', 'true');
    }
  });

  palette.addEventListener('blur', (event) => {
    const target = event.target;
    const cssVar = target.dataset?.baseVar;
    if (!cssVar || target.type === 'color') return;

    const normalized = normalizeHex(target.value);
    if (normalized) {
      target.value = normalized;
      target.removeAttribute('aria-invalid');
    } else {
      target.value = currentColors[cssVar];
      target.removeAttribute('aria-invalid');
    }
  }, true);

  formatSelect.addEventListener('change', (event) => {
    currentFormat = event.target.value;
    updateExportPreview();
  });

  palette.addEventListener('click', async (event) => {
    const presetBtn = event.target.closest('[data-preset-id]');
    if (presetBtn) {
      const preset = PRESETS.find((item) => item.id === presetBtn.dataset.presetId);
      if (preset) {
        applyColors(preset.colors);
        showToast(`Applied "${preset.label}" preset.`);
      }
      return;
    }

    if (event.target.closest('[data-reset]')) {
      applyColors(DEFAULT_BASES);
      showToast('Base colors reset to defaults.');
      return;
    }

    if (event.target.closest('[data-share-url]')) {
      const shareUrl = syncColorsToUrl(currentColors);
      const ok = await copyText(shareUrl);
      showToast(ok ? 'Shareable palette link copied.' : 'Unable to copy share link.');
      return;
    }

    if (event.target.closest('[data-download-export]')) {
      downloadExportFile();
      return;
    }

    if (event.target.closest('[data-copy-export]')) {
      const exporter = getActiveExporter();
      const ok = await copyText(exporter.build(currentColors));
      showToast(
        ok ? `Copied ${exporter.label} tokens.` : 'Unable to copy tokens to clipboard.',
      );
      return;
    }

    const swatch = event.target.closest('[data-token]');
    if (!swatch) return;

    const token = `var(${swatch.dataset.token})`;
    const ok = await copyText(token);

    if (ok) {
      swatch.classList.add('is-copied');
      showToast(`Copied: ${token}`);
      clearTimeout(swatch._copyTimer);
      swatch._copyTimer = setTimeout(() => swatch.classList.remove('is-copied'), 1200);
    } else {
      showToast('Unable to copy token to clipboard.');
    }
  });
}

// Bootstrap application
renderPresets();
renderBrandScales();
renderSpectrumMatrix();
initControls();
applyColors(currentColors, { updateUrl: false });
