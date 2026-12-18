#!/usr/bin/env node
// Checks the palette table in a project design file against the contrast and
// lightness rules of the design skill.
//
//   node check-palette.js <path to DESIGN.md>
//
// It reads the first table whose rows look like
//   | `token` | `#RRGGBB` | `#RRGGBB` | ...
// and treats the two colour columns as two themes. Which is light and which is
// dark is worked out from the page colour. Prints one line per check and exits
// 0 when every check passes, 1 when one fails, 2 when the file has no usable
// table.
'use strict';

const fs = require('fs');

const REQUIRED = [
  'page', 'surface', 'raised', 'line', 'text', 'muted', 'accent',
  'accent-text', 'on-accent', 'accent-soft', 'positive', 'notice', 'negative',
];
// [foreground, background, minimum ratio]
const PAIRS = [
  ['text', 'page', 7], ['text', 'surface', 7], ['text', 'raised', 7], ['text', 'accent-soft', 7],
  ['muted', 'page', 4.5], ['muted', 'surface', 4.5], ['muted', 'raised', 4.5],
  ['accent-text', 'page', 4.5], ['accent-text', 'surface', 4.5], ['accent-text', 'raised', 4.5],
  ['on-accent', 'accent', 4.5],
  ['positive', 'page', 4.5], ['positive', 'surface', 4.5],
  ['notice', 'page', 4.5], ['notice', 'surface', 4.5],
  ['negative', 'page', 4.5], ['negative', 'surface', 4.5],
  ['accent', 'page', 3], ['accent', 'surface', 3],
];

const luminance = (hex) => {
  const channel = (i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * channel(1) + 0.7152 * channel(3) + 0.0722 * channel(5);
};
const contrast = (a, b) => {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
};
const lightness = (hex) => {
  const y = luminance(hex);
  return y > 0.008856 ? 116 * Math.cbrt(y) - 16 : 903.3 * y;
};

const file = process.argv[2];
if (!file) {
  console.error('usage: node check-palette.js <path to DESIGN.md>');
  process.exit(2);
}
let source;
try {
  source = fs.readFileSync(file, 'utf8');
} catch (error) {
  console.error('check-palette: cannot read ' + file);
  process.exit(2);
}

const row = /^\s*\|\s*`([a-z][a-z-]*)`\s*\|\s*`(#[0-9a-fA-F]{6})`\s*\|\s*`(#[0-9a-fA-F]{6})`\s*\|/;
const themes = [{}, {}];
for (const line of source.split('\n')) {
  const match = line.match(row);
  if (!match || match[1] in themes[0]) continue;
  themes[0][match[1]] = match[2];
  themes[1][match[1]] = match[3];
}
const missing = REQUIRED.filter((token) => !(token in themes[0]));
if (missing.length > 0) {
  console.error('check-palette: no palette table with these tokens: ' + missing.join(', '));
  process.exit(2);
}

let failures = 0;
const report = (ok, text) => {
  if (!ok) failures += 1;
  console.log((ok ? 'ok   - ' : 'FAIL - ') + text);
};

for (const theme of themes) {
  const pageLightness = lightness(theme.page);
  const name = pageLightness < 50 ? 'dark' : 'light';
  const rounded = Math.round(pageLightness * 10) / 10;
  if (name === 'dark') {
    report(pageLightness >= 10, name + ': page lightness L* ' + rounded + ' is 10 or more');
  } else {
    report(
      pageLightness >= 93 && pageLightness <= 98.6,
      name + ': page lightness L* ' + rounded + ' is between 93 and 98.6'
    );
  }
  const text = theme.text.toLowerCase();
  report(text !== '#000000' && text !== '#ffffff', name + ': text is not pure black or white');
  for (const [front, back, minimum] of PAIRS) {
    const ratio = contrast(theme[front], theme[back]);
    report(
      ratio >= minimum,
      name + ': ' + front + ' on ' + back + ' is ' + ratio.toFixed(1) + ' to 1 (needs ' + minimum + ')'
    );
  }
}

if (failures > 0) {
  console.log(failures + ' palette check(s) failed');
  process.exit(1);
}
console.log('palette passes');
