// Runs audit.js against a small hand-built page and checks what it measures.
//
//   node audit-fixture.js <path to audit.js>
//
// The page is a fake DOM with just the properties the audit reads, so the test
// needs no browser. Prints one line per check; exits 1 when one fails.
'use strict';

const fs = require('fs');

const BASE_STYLE = {
  visibility: 'visible', display: 'block', opacity: '1',
  borderTopWidth: '0px', borderRightWidth: '0px', borderBottomWidth: '0px', borderLeftWidth: '0px',
  borderTopStyle: 'none', borderRightStyle: 'none', borderBottomStyle: 'none', borderLeftStyle: 'none',
  borderTopColor: 'rgb(0, 0, 0)', borderRightColor: 'rgb(0, 0, 0)',
  borderBottomColor: 'rgb(0, 0, 0)', borderLeftColor: 'rgb(0, 0, 0)',
  backgroundImage: 'none', backgroundColor: 'rgba(0, 0, 0, 0)', boxShadow: 'none',
  borderTopLeftRadius: '0px', fontSize: '16px', fontWeight: '400',
  fontFamily: '"Example Sans", sans-serif', textTransform: 'none', letterSpacing: 'normal',
  color: 'rgb(28, 31, 26)',
};

// node(tag, style, text, children, attributes): one fake element. A hidden
// element has no box.
function node(tag, style, text, children, attributes) {
  const element = {
    nodeType: 1,
    tagName: tag.toUpperCase(),
    attributes: attributes || {},
    hasAttribute(name) { return name in this.attributes; },
    getAttribute(name) { return name in this.attributes ? this.attributes[name] : null; },
    style: Object.assign({}, BASE_STYLE, style),
    parentElement: null,
    childNodes: text ? [{ nodeType: 3, textContent: text }] : [],
    children: children || [],
    getBoundingClientRect() {
      const hidden = this.style.display === 'none';
      return { width: hidden ? 0 : 200, height: hidden ? 0 : 20, top: 0, bottom: 20, left: 0, right: 200 };
    },
    closest(selector) {
      const tags = selector.split(',').map((part) => part.trim().toUpperCase());
      for (let at = this; at; at = at.parentElement) {
        if (tags.includes(at.tagName)) return at;
      }
      return null;
    },
  };
  for (const child of element.children) child.parentElement = element;
  return element;
}

const mono = { fontFamily: '"Example Mono", monospace' };
const body = node('body', { backgroundColor: 'rgb(245, 244, 239)' }, '', [
  node('h1', { fontSize: '28px', fontWeight: '600' }, 'A heading'),
  node('p', {}, 'Body text at the reading size.'),
  node('small', { fontSize: '10px' }, 'Text under the floor'),
  node('span', mono, 'a label in a terminal face'),
  node('div', { textTransform: 'uppercase', letterSpacing: '1.6px' }, 'a shouted label'),
  node('pre', {}, '', [node('code', Object.assign({ fontSize: '14px' }, mono), 'const answer = 42;')]),
  node('div', {
    backgroundColor: 'rgb(255, 255, 255)', borderTopLeftRadius: '8px',
    borderTopWidth: '1px', borderTopStyle: 'solid', borderTopColor: 'rgb(217, 214, 203)',
  }, '', [node('p', { color: 'rgb(200, 200, 200)' }, 'Grey text that fails contrast')]),
  node('p', { display: 'none', fontSize: '5px' }, 'Hidden text is not measured'),
]);

// Colours in notations the audit cannot read directly. The fake canvas below
// stands in for the browser, which the audit asks to paint them.
const PAINTED = {
  'oklch(0.3 0.02 130)': [40, 44, 36, 255],
  'oklch(0.97 0.01 100)': [245, 244, 239, 255],
  'color(srgb 0.8 0.8 0.8)': [204, 204, 204, 255],
};
function fakeCanvas() {
  let fill = '#000000';
  const context = {
    get fillStyle() { return fill; },
    set fillStyle(value) { if (value in PAINTED || /^#[0-9a-f]{6}$/.test(value)) fill = value; },
    clearRect() {},
    fillRect() {},
    getImageData: () => ({ data: PAINTED[fill] }),
  };
  return { getContext: () => context };
}

const all = [];
(function walk(element) {
  for (const child of element.children) {
    all.push(child);
    walk(child);
  }
})(body);

global.window = { innerWidth: 1440, innerHeight: 900 };
global.document = {
  body,
  documentElement: { scrollHeight: 1800 },
  querySelectorAll: () => all,
  createElement: () => fakeCanvas(),
};
global.getComputedStyle = (element) => element.style;

const audit = eval(fs.readFileSync(process.argv[2], 'utf8'));

let failures = 0;
function expect(description, actual, wanted) {
  const ok = JSON.stringify(actual) === JSON.stringify(wanted);
  if (!ok) failures += 1;
  console.log((ok ? 'ok   - ' : 'FAIL - ') + description + (ok ? '' : ': got ' + JSON.stringify(actual)));
}

const result = JSON.parse(audit());
const m = result.measures;
expect('the audit returns type, measures, target, over and info', Object.keys(result), ['type', 'measures', 'target', 'over', 'info']);
expect('a page is general unless a type is given', result.type, 'general');
expect('nothing is set aside as information on a general page', result.info, []);
expect('the fixture page has no controls', m.controls, 0);
expect('hidden elements are not counted', m.visibleElements, 9);
expect('text elements are counted', m.textElements, 7);
expect('four font sizes are found', m.fontSizes, 4);
expect('sizes are listed smallest first', m.sizeList, '10px:1 14px:1 16px:4 28px:1');
expect('the smallest size is reported', m.smallestPx, 10);
expect('one element is under the 12px floor', m.belowFloor, 1);
expect('code is left out of the family count', m.familyList, 'Example Sans:5 Example Mono:1');
expect('monospace outside code is one text element in seven', m.monoShare, 0.143);
expect('capitalised text is found from text-transform', m.upperShare, 0.143);
expect('letter-spaced text is counted', m.letterSpaced, 1);
expect('one outlined element is found', m.outlined, 1);
expect('one corner radius is found', m.radiusList, '8px:1');
expect('one text element fails contrast', m.lowContrast, 1);
expect('the page background is read from the body', m.pageBackground, '#f5f4ef');
expect('the page lightness is computed', m.pageLightness, 96.1);
expect('page height is reported', m.pageHeight, 1800);
expect('every measure past its target is listed', result.over, [
  'monoShare 0.143 > 0.05',
  'upperShare 0.143 > 0.05',
  'outlinedShare 0.111 > 0.1',
  'lowContrast 1 > 0',
  'belowFloor 1 text elements under 12px',
]);

const relaxed = JSON.parse(
  audit({ minPx: 10, maxMonoShare: 0.2, maxUpperShare: 0.2, maxOutlinedShare: 0.2, maxLowContrast: 1 })
);
expect('targets can be overridden', relaxed.over, []);

// A control-dense page: density is the goal, so the share of outlined elements
// is reported and not judged. Every other target still holds.
const dense = JSON.parse(audit({ type: 'control-dense' }));
expect('a control-dense page is reported as one', dense.type, 'control-dense');
expect('the type is not mistaken for a target', 'type' in dense.target, false);
expect('a control-dense page is measured the same way', dense.measures, m);
expect('outlines on a control-dense page are information', dense.info, [
  'outlinedShare 0.111 (not judged on a control-dense page)',
]);
expect('every other target still holds on a control-dense page', dense.over, [
  'monoShare 0.143 > 0.05',
  'upperShare 0.143 > 0.05',
  'lowContrast 1 > 0',
  'belowFloor 1 text elements under 12px',
]);
expect('the type may be written with a space and capitals', JSON.parse(audit({ type: 'Control dense' })).type, 'control-dense');
expect('any other type is judged as a general page', JSON.parse(audit({ type: 'dashboard' })).over, result.over);
expect('a target can still be overridden on a control-dense page',
  JSON.parse(audit({ type: 'control-dense', maxMonoShare: 0.2, maxUpperShare: 0.2, maxLowContrast: 1, minPx: 10 })).over, []);

// A panel of bordered rows, each holding a control: far over the outline target.
const rule = { borderTopWidth: '1px', borderTopStyle: 'solid', borderTopColor: 'rgb(217, 214, 203)' };
const panel = [];
for (let i = 0; i < 12; i += 1) {
  panel.push(node('div', rule, '', [], {}), node('button', rule, '', [], { type: 'button' }));
}
panel.push(
  node('a', {}, '', [], { href: '/table' }),
  node('a', {}, '', [], {}),
  node('input', {}, '', [], { type: 'range' }),
  node('input', {}, '', [], { type: 'hidden' }),
  node('select', {}, '', [], {}),
  node('div', {}, '', [], { role: 'tab' }),
  node('div', {}, '', [], { role: 'note' }),
  node('button', { display: 'none' }, '', [], {})
);
all.push(...panel);
const busy = JSON.parse(audit());
const busyDense = JSON.parse(audit({ type: 'control-dense' }));
expect('links with a target, buttons, inputs, selects and control roles are counted', busy.measures.controls, 16);
expect('a busy panel is over the outline target on a general page',
  busy.over.filter((line) => line.startsWith('outlinedShare')), ['outlinedShare 0.625 > 0.1']);
expect('the same panel is not failed for its outlines when control-dense',
  busyDense.over.filter((line) => line.startsWith('outlinedShare')), []);
expect('its outline share is still reported', busyDense.info, ['outlinedShare 0.625 (not judged on a control-dense page)']);
expect('its controls are counted the same in both', busyDense.measures.controls, 16);
all.splice(all.length - panel.length, panel.length);

// Alpha written with a slash, as a number or a percentage.
const strong = node('div', { borderTopWidth: '1px', borderTopStyle: 'solid', borderTopColor: 'rgb(0 0 0 / 50%)' }, '');
const faint = node('div', { borderTopWidth: '1px', borderTopStyle: 'solid', borderTopColor: 'rgb(0 0 0 / 0.02)' }, '');
const veil = node('div', { backgroundColor: 'rgb(0 0 0 / 60%)' }, '');
all.push(strong, faint, veil);
const slashed = JSON.parse(audit()).measures;
expect('a half-transparent border written with a slash and a percentage is an outline', slashed.outlined, 2);
expect('a fill at 60% written with a slash is counted as a background', slashed.backgroundList, '#ffffff:1 #000000:1');
all.splice(all.length - 3, 3);

// Colours the browser reports in their own notation, such as oklch().
const before = JSON.parse(audit()).measures;
body.style.backgroundColor = 'oklch(0.97 0.01 100)';
body.children[1].style.color = 'oklch(0.3 0.02 130)';
body.children[6].children[0].style.color = 'color(srgb 0.8 0.8 0.8)';
const modern = JSON.parse(audit()).measures;
expect('an oklch page background is read', modern.pageBackground, '#f5f4ef');
expect('oklch and color() text colours are counted', modern.textColors, before.textColors + 1);
expect('text in color() that fails contrast is still caught', modern.lowContrast, 1);
body.children[2].style.color = 'not-a-colour';
expect('a colour the browser cannot read is left out, not guessed', JSON.parse(audit()).measures.textColors, modern.textColors);
body.style.backgroundColor = 'rgb(245, 244, 239)';

global.window.innerWidth = 390;
expect('the floor is 13px on a narrow viewport', JSON.parse(audit()).target.minPx, 13);

body.style.backgroundColor = 'rgb(0, 0, 0)';
const black = JSON.parse(audit());
expect('a pure black page is reported', black.over.includes('pageLightness 0 < 10'), true);

const pageOver = () => JSON.parse(audit()).over.filter((line) => line.startsWith('pageLightness'));
body.style.backgroundColor = 'rgb(60, 60, 60)';
expect('a mid-grey dark page is over target', pageOver(), ['pageLightness 25.3 > 16']);
body.style.backgroundColor = 'rgb(252, 252, 252)';
expect('a near-white light page is over target', pageOver(), ['pageLightness 99 > 98']);
body.style.backgroundColor = 'rgb(240, 240, 240)';
expect('a light page at L* 95 passes', pageOver(), []);
body.style.backgroundColor = 'rgb(31, 31, 31)';
expect('a dark page at L* 12 passes', pageOver(), []);
body.style.backgroundColor = 'rgb(245, 244, 239)';
expect('a light page at L* 96 passes', pageOver(), []);
body.style.backgroundColor = 'rgb(225, 225, 225)';
expect('a light page under L* 93 is over target', pageOver(), ['pageLightness 89.5 < 93']);
body.style.backgroundColor = 'rgb(60, 60, 60)';
expect('the limits can be overridden', JSON.parse(audit({ maxDarkPageLightness: 30 })).over.filter((line) => line.startsWith('pageLightness')), []);

if (failures > 0) {
  console.log(failures + ' audit check(s) failed');
  process.exit(1);
}
