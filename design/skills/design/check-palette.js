#!/usr/bin/env node
// Checks a palette table against the contrast rules of the design skill.
//
//   node check-palette.js <file>              the first palette table in the file
//   node check-palette.js <file> "<heading>"  the table under that heading
//
// A palette table has rows that look like
//   | `token` | `#RRGGBB` | `#RRGGBB` | ...
// and the two colour columns are two themes. A table with one colour column is
// a single theme. Which theme is light and which is dark is worked out from
// the page colour.
//
// The thirteen core tokens are required. A colour field and extra accents are optional:
// any token that has an `on-` partner (`band-1` and `on-band-1`, `accent-2`
// and `on-accent-2`) is checked as text on a fill, and a band without one is a
// failure, because nothing says what colour its text is.
//
// Prints one line per check and exits 0 when every check passes, 1 when one
// fails, 2 when the file has no usable table. It checks contrast only: which
// colours a product uses is the product's choice.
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

const channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
const linear = (v) => (v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
const luminance = (hex) => {
  const [r, g, b] = channels(hex).map(linear);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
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

const [file, heading] = process.argv.slice(2);
if (!file) {
  console.error('usage: node check-palette.js <file> ["<heading of one palette>"]');
  process.exit(2);
}
let source;
try {
  source = fs.readFileSync(file, 'utf8');
} catch (error) {
  console.error('check-palette: cannot read ' + file);
  process.exit(2);
}

let lines = source.split('\n');
if (heading) {
  const wanted = heading.trim().toLowerCase();
  const title = (line) => line.replace(/^#+\s*/, '').trim().toLowerCase();
  const start = lines.findIndex((line) => /^#+\s/.test(line) && title(line) === wanted);
  if (start === -1) {
    console.error('check-palette: no heading "' + heading + '" in ' + file);
    process.exit(2);
  }
  const depth = lines[start].match(/^#+/)[0].length;
  let end = lines.length;
  for (let i = start + 1; i < lines.length; i += 1) {
    const next = lines[i].match(/^(#+)\s/);
    if (next && next[1].length <= depth) {
      end = i;
      break;
    }
  }
  lines = lines.slice(start + 1, end);
}

const row = /^\s*\|\s*`([a-z][a-z0-9-]*)`\s*\|\s*`(#[0-9a-fA-F]{6})`\s*\|(?:\s*`(#[0-9a-fA-F]{6})`\s*\|)?/;
const themes = [{}, {}];
let columns = 2;
for (const line of lines) {
  const match = line.match(row);
  if (!match || match[1] in themes[0]) continue;
  themes[0][match[1]] = match[2];
  if (match[3]) themes[1][match[1]] = match[3];
  else columns = 1;
}
if (columns === 1) themes.pop();
const missing = REQUIRED.filter((token) => themes.some((theme) => !(token in theme)));
if (missing.length > 0) {
  console.error('check-palette: no palette table with these tokens: ' + missing.join(', '));
  process.exit(2);
}

let failures = 0;
const report = (ok, text) => {
  if (!ok) failures += 1;
  console.log((ok ? 'ok   - ' : 'FAIL - ') + text);
};

const names = themes.map((theme) => (lightness(theme.page) < 50 ? 'dark' : 'light'));
if (names.length === 2 && names[0] === names[1]) names[1] += ' 2';

themes.forEach((theme, index) => {
  const name = names[index];
  const pairs = PAIRS.slice();
  for (const token of Object.keys(theme)) {
    if (token === 'on-accent' || !token.startsWith('on-')) continue;
    const fill = token.slice(3);
    if (fill in theme) pairs.push([token, fill, 4.5]);
    else report(false, name + ': ' + token + ' has no ' + fill + ' to sit on');
  }
  for (const token of Object.keys(theme)) {
    if (/^(band|accent)-\d+$/.test(token) && !('on-' + token in theme)) {
      report(false, name + ': ' + token + ' has no on-' + token + ' for its text');
    }
  }
  for (const [front, back, minimum] of pairs) {
    const ratio = contrast(theme[front], theme[back]);
    report(
      ratio >= minimum,
      name + ': ' + front + ' on ' + back + ' is ' + ratio.toFixed(1) + ' to 1 (needs ' + minimum + ')'
    );
  }
});

if (failures > 0) {
  console.log(failures + ' palette check(s) failed');
  process.exit(1);
}
console.log('palette passes');
