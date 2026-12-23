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

// node(tag, style, text, children, attributes, box): one fake element. A hidden
// element has no box; any other is 200 by 20 at the top of the page unless a
// box is given. A box may carry `top` or `left` to move the element.
function node(tag, style, text, children, attributes, box) {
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
      const width = hidden ? 0 : (box ? box.width : 200);
      const height = hidden ? 0 : (box ? box.height : 20);
      const top = (box && box.top) || 0;
      const left = (box && box.left) || 0;
      return { width, height, top, bottom: top + height, left, right: left + width };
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
  documentElement: { scrollHeight: 1800, scrollWidth: 1440 },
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
expect('a page is judged as a website unless a type is given', result.type, 'website');
expect('a grey-white page is reported as information, not failed', result.info, ['pageBackground #f5f4ef is white or grey-white']);
expect('the fixture page has no controls', [m.controls, m.controlsVisible, m.controlsInView], [0, 0, 0]);
expect('hidden elements are not counted', m.visibleElements, 9);
expect('text elements are counted', m.textElements, 7);
expect('all of its text is on the first screen', m.textElementsInView, 7);
expect('nothing on the fixture page carries an effect', [m.decorated, m.decoratedShare], [0, 0]);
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
expect('the page chroma is computed', m.pageChroma, 0.007);
expect('a page with no large coloured area has no coloured surfaces', m.colouredSurfaces, 0);
expect('page height and width are reported', [m.pageHeight, m.pageWidth], [1800, 1440]);
expect('every measure past its target is listed', result.over, [
  'monoShare 0.143 > 0.05',
  'upperShare 0.143 > 0.05',
  'lowContrast 1 > 0',
  'belowFloor 1 text elements under 12px',
]);

const relaxed = JSON.parse(
  audit({ minPx: 10, maxMonoShare: 0.2, maxUpperShare: 0.2, maxLowContrast: 1 })
);
expect('targets can be overridden', relaxed.over, []);

// A control-dense page: bordered rows are how a dense panel is read, so the
// share of outlined elements is reported and not judged. It takes the
// application's other targets.
const dense = JSON.parse(audit({ type: 'control-dense' }));
expect('a control-dense page is reported as one', dense.type, 'control-dense');
expect('the type is not mistaken for a target', 'type' in dense.target, false);
expect('a control-dense page is measured the same way', dense.measures, m);
expect('outlines on a control-dense page are information', dense.info, [
  'outlinedShare 0.111 (not judged on a control-dense page)',
  'pageBackground #f5f4ef is white or grey-white',
]);
expect('every other target still holds on a control-dense page', dense.over, [
  'monoShare 0.143 > 0.05',
  'upperShare 0.143 > 0.05',
  'lowContrast 1 > 0',
  'belowFloor 1 text elements under 12px',
]);
expect('the type may be written with a space and capitals', JSON.parse(audit({ type: 'Control dense' })).type, 'control-dense');
expect('a type that is not known is judged as a website', JSON.parse(audit({ type: 'dashboard' })).over, result.over);
expect('a target can still be overridden on a control-dense page',
  JSON.parse(audit({ type: 'control-dense', maxMonoShare: 0.2, maxUpperShare: 0.2, maxLowContrast: 1, minPx: 10 })).over, []);

// The four systems have their own targets.
const app = JSON.parse(audit({ type: 'web application' }));
expect('an application is reported as one', app.type, 'application');
expect('an application allows six font sizes', app.target.maxSizes, 6);
expect('an application does not judge outlines', app.info[0], 'outlinedShare 0.111 (not judged on an application page)');
const game = JSON.parse(audit({ type: 'game' }));
expect('a game is reported as one', game.type, 'game');
expect('a game allows three families and six radii', [game.target.maxFamilies, game.target.maxRadii], [3, 6]);
expect('a game does not judge capitals, outlines or the number of backgrounds', game.info.slice(0, 3), [
  'upperShare 0.143 (not judged on a game page)',
  'outlinedShare 0.111 (not judged on a game page)',
  'backgrounds 1 (not judged on a game page)',
]);
expect('capitals are not failed in a game', game.over.filter((line) => line.startsWith('upperShare')), []);
expect('a website allows eight font sizes', result.target.maxSizes, 8);
expect('no system sets a minimum of coloured surfaces',
  [result, dense, app, game].map((r) => 'minColouredSurfaces' in r.target), [false, false, false, false]);

// A panel of bordered rows, each holding a control: far over the outline target.
// One control is in a closed drawer and one is below the first screen.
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
  node('button', { display: 'none' }, '', [], {}),
  node('button', {}, 'Further down', [], {}, { width: 200, height: 20, top: 2000 })
);
all.push(...panel);
const busy = JSON.parse(audit());
const busyDense = JSON.parse(audit({ type: 'control-dense' }));
expect('links with a target, buttons, inputs, selects and control roles are counted, shown or not',
  busy.measures.controls, 18);
expect('a control in a closed drawer is not counted as visible', busy.measures.controlsVisible, 17);
expect('a control below the first screen is visible but not in view', busy.measures.controlsInView, 16);
expect('text below the first screen is not counted as in view',
  [busy.measures.textElements, busy.measures.textElementsInView], [8, 7]);
expect('no count of controls is judged', busy.over.filter((line) => /^controls/.test(line)), []);
// Closing a drawer lowers what is visible and leaves what the page has.
panel[0].style.display = 'none';
panel[1].style.display = 'none';
const closed = JSON.parse(audit()).measures;
expect('moving a control into a closed drawer keeps the count of controls',
  [closed.controls, closed.controlsVisible, closed.controlsInView], [18, 16, 15]);
panel[0].style.display = 'block';
panel[1].style.display = 'block';
expect('a busy panel is over the outline target on a website',
  busy.over.filter((line) => line.startsWith('outlinedShare')), ['outlinedShare 0.61 > 0.15']);
expect('the same panel is not failed for its outlines when control-dense',
  busyDense.over.filter((line) => line.startsWith('outlinedShare')), []);
expect('its outline share is still reported', busyDense.info[0], 'outlinedShare 0.61 (not judged on a control-dense page)');
expect('its controls are counted the same in both', busyDense.measures.controls, 18);
all.splice(all.length - panel.length, panel.length);

// A drawer parked just off the screen is visible but not in view, on either side.
const drawers = [
  node('button', {}, 'Right drawer', [], { type: 'button' }, { width: 200, height: 20, left: 1440 }),
  node('button', {}, 'Left drawer', [], { type: 'button' }, { width: 200, height: 20, left: -200 }),
];
const beforeDrawers = JSON.parse(audit()).measures;
all.push(...drawers);
const parked = JSON.parse(audit()).measures;
expect('drawers parked at either edge are visible but not in view',
  [parked.visibleElements - beforeDrawers.visibleElements, parked.elementsInView - beforeDrawers.elementsInView,
    parked.controlsVisible - beforeDrawers.controlsVisible, parked.controlsInView - beforeDrawers.controlsInView,
    parked.textElements - beforeDrawers.textElements, parked.textElementsInView - beforeDrawers.textElementsInView],
  [2, 0, 2, 0, 2, 0]);
all.splice(all.length - drawers.length, drawers.length);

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

// A page wider than the viewport scrolls sideways, which is over target at
// any size. The floor is checked on the same narrow viewport.
const narrow = JSON.parse(audit());
expect('a page wider than a phone viewport is over target',
  narrow.over.filter((line) => line.startsWith('sidewaysScroll')), ['sidewaysScroll page is 1440px wide in a 390px viewport']);
global.document.documentElement.scrollWidth = 390;
expect('a page that fits its viewport is not',
  JSON.parse(audit()).over.filter((line) => line.startsWith('sidewaysScroll')), []);
global.document.documentElement.scrollWidth = 1440;
global.window.innerWidth = 1440;

// The page colour is reported and never failed: white, grey-white and near
// black can each be a choice. A soft tint, a pastel and a dark slate say nothing.
const pageNote = () => {
  const report = JSON.parse(audit());
  return [report.info.filter((line) => line.startsWith('pageBackground')), report.over.filter((line) => /^(plainPage|pageBackground|colouredSurfaces)/.test(line))];
};
body.style.backgroundColor = 'rgb(0, 0, 0)';
expect('a black page is noted and not failed', pageNote(), [['pageBackground #000000 is near black'], []]);
body.style.backgroundColor = 'rgb(17, 18, 23)';
expect('a near-black page is noted', pageNote(), [['pageBackground #111217 is near black'], []]);
body.style.backgroundColor = 'rgb(252, 252, 252)';
expect('a near-white page is noted and not failed', pageNote(), [['pageBackground #fcfcfc is white or grey-white'], []]);
body.style.backgroundColor = 'rgb(26, 30, 37)';
expect('a dark slate page is not noted', pageNote(), [[], []]);
body.style.backgroundColor = 'rgb(239, 243, 248)';
expect('a soft tinted page is not noted', pageNote(), [[], []]);
body.style.backgroundColor = 'rgb(229, 247, 229)';
expect('a pastel page is not noted', pageNote(), [[], []]);
const tinted = JSON.parse(audit()).measures;
expect('a tinted page counts as one coloured surface', [tinted.colouredSurfaces, tinted.colouredSurfaceList], [1, '#e5f7e5:1']);

// Large coloured areas are counted and listed, with no target in either
// direction; small chips and large grey areas are left out.
const wide = { width: 1440, height: 400 };
const bands = [
  node('section', { backgroundColor: 'rgb(205, 241, 216)' }, '', [], {}, wide),
  node('section', { backgroundColor: 'rgb(205, 241, 216)' }, '', [], {}, wide),
  node('section', { backgroundImage: 'linear-gradient(rgb(10, 105, 60), rgb(13, 37, 27))' }, '', [], {}, wide),
  node('section', { backgroundColor: 'rgb(238, 238, 238)' }, '', [], {}, wide),
  node('span', { backgroundColor: 'rgb(230, 30, 90)' }, '', [], {}),
];
all.push(...bands);
const banded = JSON.parse(audit());
expect('two bands of one colour count once, a gradient counts, a grey band and a chip do not',
  banded.measures.colouredSurfaces, 3);
expect('the count of coloured surfaces is never judged',
  banded.over.filter((line) => line.startsWith('colouredSurfaces')), []);
expect('the gradient is counted as a gradient too', banded.measures.gradients, 1);
expect('and as one decorated element', banded.measures.decorated, 1);
all.splice(all.length - bands.length, bands.length);

// Effects: a gradient, a shadow, a border image, a text shadow or a filter each
// make an element decorated, and an element with several counts once.
const effects = [
  node('div', { boxShadow: 'rgba(0, 0, 0, 0.4) 0px 2px 6px 0px' }, ''),
  node('div', { borderImageSource: 'url(frame.svg)' }, ''),
  node('div', { textShadow: 'rgb(0, 0, 0) 0px 1px 0px' }, ''),
  node('div', { backdropFilter: 'blur(8px)' }, ''),
  node('div', { filter: 'drop-shadow(rgb(0, 0, 0) 0px 0px 4px)' }, ''),
  node('div', {
    backgroundImage: 'radial-gradient(rgb(25, 97, 68), rgb(10, 40, 28))',
    boxShadow: 'rgb(0, 0, 0) 0px 0px 0px 1px inset', filter: 'none', textShadow: 'none',
  }, ''),
  node('div', {}, ''),
];
all.push(...effects);
const dressed = JSON.parse(audit());
expect('each kind of effect is counted, and an element with two counts once', dressed.measures.decorated, 6);
expect('the share is of every visible element', dressed.measures.decoratedShare, 0.375);
expect('over 20% decorated elements fails on a website',
  dressed.over.filter((line) => line.startsWith('decoratedShare')), ['decoratedShare 0.375 > 0.2']);
expect('whole-screen decoration is not judged on a game',
  JSON.parse(audit({ type: 'game' })).over.filter((line) => line.startsWith('decoratedShare')), []);
all.splice(all.length - effects.length, effects.length);
body.style.backgroundImage = 'url(scene.jpg)';
body.style.backgroundColor = 'rgb(0, 0, 0)';
expect('a page with art behind it gets no note about its colour', pageNote(), [[], []]);
expect('and the art counts as a coloured surface', JSON.parse(audit()).measures.colouredSurfaces, 1);
body.style.backgroundImage = 'none';
body.style.backgroundColor = 'rgb(245, 244, 239)';

// Helper to run audit against a standalone synthetic DOM tree.
function runPage(rootBody, options) {
  const savedBody = global.document.body;
  const savedQuery = global.document.querySelectorAll;
  const list = [];
  (function walk(el) {
    for (const child of el.children) {
      list.push(child);
      walk(child);
    }
  })(rootBody);
  global.document.body = rootBody;
  global.document.querySelectorAll = () => list;
  try {
    return JSON.parse(audit(options));
  } finally {
    global.document.body = savedBody;
    global.document.querySelectorAll = savedQuery;
  }
}

// 1. Polished 2-hue website (~13% decorated: shaded hero + card shadows, large
//    single-hue navy band, warm gold CTA, <img> content, tiny status dot).
{
  const cards = [];
  for (let i = 0; i < 12; i += 1) {
    cards.push(node('p', { color: 'rgb(25, 32, 41)' }, 'Readable neutral body paragraph ' + i));
  }
  const siteBody = node('body', { backgroundColor: 'rgb(248, 247, 244)' }, '', [
    node('header', {
      backgroundImage: 'linear-gradient(135deg, #0f2d57, #1b447a)',
    }, '', [
      node('h1', { fontSize: '36px', color: 'rgb(245, 247, 250)' }, 'Calm headline', [], {}, { width: 600, height: 48 }),
      node('button', {
        backgroundColor: 'rgb(212, 160, 23)', color: 'rgb(15, 45, 87)',
        boxShadow: 'rgba(15, 45, 87, 0.2) 0px 2px 6px 0px',
      }, 'Primary action', [], { type: 'button' }, { width: 160, height: 44 }),
    ], {}, { width: 1440, height: 460 }),
    node('img', { backgroundColor: 'rgb(220, 40, 140)' }, '', [], { src: 'photo.jpg' }, { width: 400, height: 300 }),
    node('span', { backgroundColor: 'rgb(8, 99, 55)' }, '', [], {}, { width: 8, height: 8 }),
    ...cards,
  ]);
  const res = runPage(siteBody, { type: 'website' });
  expect('polished 2-hue website counts 2 styling hues (ignoring <img> and tiny dot)', res.measures.stylingHues, 2);
  expect('polished 2-hue website stays at ~13% decorated', res.measures.decoratedShare <= 0.2, true);
  expect('polished 2-hue website passes with zero overages', res.over, []);
  expect('text over a gradient hero triggers a pixel-contrast reminder in info',
    res.info.some((line) => line.startsWith('textOnImage 1 ')), true);
}

// 2. Loud multi-hue and over-decorated website (>2 hues, >20% ornament).
{
  const loudSite = node('body', { backgroundColor: 'rgb(248, 247, 244)' }, '', [
    node('section', {
      backgroundColor: 'rgb(20, 94, 193)', boxShadow: 'rgba(0,0,0,0.2) 0px 4px 8px 0px',
    }, '', [], {}, { width: 1440, height: 220 }),
    node('section', {
      backgroundColor: 'rgb(30, 140, 75)', boxShadow: 'rgba(0,0,0,0.2) 0px 4px 8px 0px',
    }, '', [], {}, { width: 1440, height: 220 }),
    node('section', {
      backgroundColor: 'rgb(185, 35, 45)', boxShadow: 'rgba(0,0,0,0.2) 0px 4px 8px 0px',
    }, '', [], {}, { width: 1440, height: 220 }),
    node('p', { color: 'rgb(25, 32, 41)' }, 'Body prose'),
  ]);
  const res = runPage(loudSite, { type: 'website' });
  expect('multi-hue website reports stylingHues overage',
    res.over.filter((line) => line.startsWith('stylingHues')), ['stylingHues 3 > 2']);
  expect('over-decorated website reports decoratedShare overage',
    res.over.filter((line) => line.startsWith('decoratedShare')), ['decoratedShare 0.75 > 0.2']);
}

// 3. Polished web application (<= 5% ornament, <= 2 hues) vs loud/over-decorated web app.
{
  const rows = [];
  for (let i = 0; i < 20; i += 1) {
    rows.push(node('div', { backgroundColor: 'rgb(250, 251, 253)' }, 'Service row ' + i, [], {}, { width: 900, height: 36 }));
  }
  const calmApp = node('body', { backgroundColor: 'rgb(239, 243, 248)' }, '', [
    node('aside', { backgroundColor: 'rgb(15, 45, 87)' }, '', [
      node('button', { backgroundColor: 'rgb(20, 94, 193)', color: 'rgb(247, 250, 255)' }, 'Deploy', [], { type: 'button' }, { width: 120, height: 32 }),
    ], {}, { width: 240, height: 900 }),
    node('div', {
      backgroundColor: 'rgb(253, 254, 255)', boxShadow: 'rgba(0, 0, 0, 0.12) 0px 2px 6px 0px',
    }, 'Decision card', [], {}, { width: 420, height: 120 }),
    node('span', { backgroundColor: 'rgb(8, 99, 55)' }, '', [], {}, { width: 8, height: 8 }),
    node('span', { backgroundColor: 'rgb(169, 34, 39)' }, '', [], {}, { width: 8, height: 8 }),
    ...rows,
  ]);
  const res = runPage(calmApp, { type: 'application' });
  expect('polished web app has <= 2 styling hues (tiny status dots excluded)', res.measures.stylingHues, 1);
  expect('polished web app stays within 5% decorated ceiling', res.measures.decoratedShare <= 0.05, true);
  expect('polished web app passes with zero overages', res.over, []);

  const loudApp = node('body', { backgroundColor: 'rgb(239, 243, 248)' }, '', [
    node('aside', { backgroundColor: 'rgb(20, 94, 193)', boxShadow: 'rgba(0,0,0,0.2) 0px 2px 4px 0px' }, '', [], {}, { width: 240, height: 900 }),
    node('div', { backgroundColor: 'rgb(185, 35, 45)', boxShadow: 'rgba(0,0,0,0.2) 0px 2px 4px 0px' }, '', [], {}, { width: 400, height: 120 }),
    node('div', { backgroundColor: 'rgb(30, 140, 75)' }, '', [], {}, { width: 400, height: 120 }),
    node('p', { color: 'rgb(25, 32, 41)' }, 'Row'),
  ]);
  const loudRes = runPage(loudApp, { type: 'application' });
  expect('multi-hue web app reports stylingHues overage',
    loudRes.over.filter((line) => line.startsWith('stylingHues')), ['stylingHues 3 > 2']);
  expect('over-decorated web app reports decoratedShare overage against 5%',
    loudRes.over.filter((line) => line.startsWith('decoratedShare')), ['decoratedShare 0.5 > 0.05']);
}

// 4. Web game: crafted play surface & pieces (heavy shadows/gradients, blended
//    lighting between amber brass and emerald felt, red accent) + quiet chrome
//    passes; loud/multi-hue chrome fails.
{
  const pieces = [];
  for (let i = 0; i < 8; i += 1) {
    pieces.push(node('div', {
      backgroundColor: 'rgb(252, 250, 245)',
      boxShadow: 'rgba(0, 0, 0, 0.35) 0px 4px 10px 0px',
    }, '', [], {}, { width: 90, height: 130 }));
  }
  const chromeItems = [];
  for (let i = 0; i < 6; i += 1) {
    chromeItems.push(node('button', { backgroundColor: 'rgb(34, 29, 25)', color: 'rgb(239, 234, 230)' }, 'Menu ' + i, [], { type: 'button' }, { width: 80, height: 32 }));
  }
  const calmGame = node('body', { backgroundColor: 'rgb(24, 20, 17)' }, '', [
    node('header', { backgroundColor: 'rgb(34, 29, 25)' }, '', chromeItems, {}, { width: 1440, height: 48 }),
    node('main', {
      backgroundColor: 'rgb(26, 92, 62)', // emerald felt, OKLCH chroma ~0.08
      backgroundImage: 'radial-gradient(rgb(200, 155, 60), rgb(90, 115, 58), rgb(26, 92, 62))',
      boxShadow: 'rgba(0, 0, 0, 0.5) 0px 0px 40px 0px inset',
    }, '', [
      node('div', {
        borderTopWidth: '8px', borderTopStyle: 'solid', borderTopColor: 'rgb(112, 70, 34)',
        boxShadow: 'rgba(0, 0, 0, 0.4) 0px 6px 16px 0px',
      }, '', [], {}, { width: 900, height: 500 }),
      node('div', { backgroundColor: 'rgb(185, 35, 45)' }, '', [], {}, { width: 120, height: 60 }),
      ...pieces,
    ], { 'data-play-surface': '' }, { width: 1200, height: 760 }),
  ]);
  const res = runPage(calmGame, { type: 'game' });
  expect('blended lamp glow keeps emerald felt, walnut/brass and red as 3 distinct hues', res.measures.stylingHues, 3);
  expect('crafted play pieces raise whole-screen decoratedShare without failing a game',
    res.measures.decoratedShare > 0.4 && res.over.filter((line) => line.startsWith('decoratedShare')).length === 0, true);
  expect('quiet game chrome measures 0% chromeDecoratedShare', [res.measures.chromeElements, res.measures.chromeDecoratedShare], [7, 0]);
  expect('crafted game with quiet chrome passes with zero overages', res.over, []);

  // Loud/multi-hue chrome on a game fails both chromeDecoratedShare and stylingHues.
  const loudGame = node('body', { backgroundColor: 'rgb(24, 20, 17)' }, '', [
    node('header', {
      backgroundColor: 'rgb(20, 94, 193)', boxShadow: 'rgba(0, 0, 0, 0.5) 0px 4px 12px 0px',
    }, '', [
      node('button', {
        backgroundColor: 'rgb(155, 55, 195)', color: 'rgb(255, 255, 255)',
        boxShadow: 'rgba(155, 55, 195, 0.6) 0px 0px 10px 0px',
      }, 'Shop', [], { type: 'button' }, { width: 120, height: 36 }),
    ], {}, { width: 1440, height: 52 }),
    node('main', { backgroundColor: 'rgb(26, 92, 62)' }, '', [
      node('div', { backgroundColor: 'rgb(200, 155, 60)' }, '', [], {}, { width: 200, height: 120 }),
      node('div', { backgroundColor: 'rgb(185, 35, 45)' }, '', [], {}, { width: 200, height: 120 }),
    ], { 'data-play-surface': '' }, { width: 1200, height: 760 }),
  ]);
  const loudGameRes = runPage(loudGame, { type: 'game' });
  expect('multi-hue game chrome reports stylingHues overage (>3)',
    loudGameRes.over.filter((line) => line.startsWith('stylingHues')), ['stylingHues 5 > 3']);
  expect('over-decorated game chrome reports chromeDecoratedShare overage (>5%)',
    loudGameRes.over.filter((line) => line.startsWith('chromeDecoratedShare')), ['chromeDecoratedShare 1 > 0.05']);

  // Fallback without data-play-surface: semantic chrome landmarks (<header>) are still judged.
  const landmarkGame = node('body', { backgroundColor: 'rgb(24, 20, 17)' }, '', [
    node('header', {
      backgroundColor: 'rgb(34, 29, 25)', boxShadow: 'rgba(0,0,0,0.4) 0px 2px 8px 0px',
    }, '', [
      node('button', { backgroundColor: 'rgb(34, 29, 25)', color: 'rgb(239, 234, 230)' }, 'Rules', [], { type: 'button' }, { width: 80, height: 32 }),
    ], {}, { width: 1440, height: 48 }),
    node('main', { backgroundColor: 'rgb(26, 92, 62)', boxShadow: 'rgba(0,0,0,0.5) 0px 0px 30px 0px inset' }, '', [], {}, { width: 1200, height: 760 }),
  ]);
  const landmarkRes = runPage(landmarkGame, { type: 'game' });
  expect('without data-play-surface, semantic chrome landmarks are judged separately from play area',
    [landmarkRes.measures.chromeElements, landmarkRes.measures.chromeDecoratedShare], [2, 0.5]);
  expect('decorated landmark chrome fails chromeDecoratedShare',
    landmarkRes.over.filter((line) => line.startsWith('chromeDecoratedShare')), ['chromeDecoratedShare 0.5 > 0.05']);

  // Nested data-game-chrome inside data-play-surface is still judged as chrome,
  // and data-fixed-hue marks fixed-colour semantics excluded from stylingHues.
  const nestedGame = node('body', { backgroundColor: 'rgb(24, 20, 17)' }, '', [
    node('main', { backgroundColor: 'rgb(26, 92, 62)' }, '', [
      node('div', { boxShadow: 'rgba(0,0,0,0.4) 0px 2px 8px 0px' }, 'HUD', [], { 'data-game-chrome': '' }, { width: 200, height: 36 }),
      node('div', { backgroundColor: 'rgb(200, 155, 60)' }, '', [], {}, { width: 240, height: 120 }),
      node('div', { backgroundColor: 'rgb(20, 94, 193)' }, '', [], {}, { width: 240, height: 120 }),
      node('div', { backgroundColor: 'rgb(185, 35, 45)' }, '', [], { 'data-fixed-hue': '' }, { width: 240, height: 120 }),
    ], { 'data-play-surface': '' }, { width: 1200, height: 760 }),
  ]);
  const nestedRes = runPage(nestedGame, { type: 'game' });
  expect('data-fixed-hue excludes fixed-colour semantics from stylingHues', nestedRes.measures.stylingHues, 3);
  expect('data-game-chrome inside data-play-surface is judged as chrome',
    nestedRes.over.filter((line) => line.startsWith('chromeDecoratedShare')), ['chromeDecoratedShare 1 > 0.05']);

  // A layout wrapper around the play surface is not chrome, decorated or not,
  // unless it is marked data-game-chrome.
  const wrappedGame = (wrapperAttributes) => node('body', { backgroundColor: 'rgb(24, 20, 17)' }, '', [
    node('div', { boxShadow: 'rgba(0,0,0,0.5) 0px 0px 40px 0px inset' }, '', [
      node('div', {}, '', [
        node('header', { backgroundColor: 'rgb(34, 29, 25)' }, '', [], {}, { width: 1440, height: 48 }),
        node('main', { backgroundColor: 'rgb(26, 92, 62)' }, '', [], { 'data-play-surface': '' }, { width: 1200, height: 760 }),
      ], {}, { width: 1440, height: 808 }),
    ], wrapperAttributes, { width: 1440, height: 900 }),
  ]);
  const wrapped = runPage(wrappedGame({}), { type: 'game' }).measures;
  expect('wrappers around the play surface are not counted as chrome',
    [wrapped.chromeElements, wrapped.chromeDecorated], [1, 0]);
  const marked = runPage(wrappedGame({ 'data-game-chrome': '' }), { type: 'game' }).measures;
  expect('a wrapper marked data-game-chrome is judged as chrome, with what it holds outside the play surface',
    [marked.chromeElements, marked.chromeDecorated], [3, 1]);

  // Continuous blended light bridge across every intermediate hue bin between
  // amber (~80deg) and emerald (~155deg) still keeps both families separate.
  const bridgeGame = node('body', { backgroundColor: 'rgb(24, 20, 17)' }, '', [
    node('header', { backgroundColor: 'rgb(34, 29, 25)' }, '', [], {}, { width: 1440, height: 48 }),
    node('main', { backgroundColor: 'rgb(26, 92, 62)' }, '', [
      node('div', { backgroundColor: 'rgb(200, 155, 60)' }, '', [], {}, { width: 500, height: 300 }),
      node('div', {
        backgroundImage: 'linear-gradient(rgb(185, 160, 55), rgb(150, 155, 55), rgb(115, 145, 58), rgb(80, 130, 62), rgb(50, 112, 64))',
      }, '', [], {}, { width: 120, height: 80 }),
    ], { 'data-play-surface': '' }, { width: 1200, height: 760 }),
  ]);
  const bridgeRes = runPage(bridgeGame, { type: 'game' });
  expect('continuous blended-light bridge does not merge amber and emerald into one family', bridgeRes.measures.stylingHues, 2);
}

// 5. Control-dense enforces the same 2-hue and 5% ornament ceilings as application.
{
  const denseLoud = node('body', { backgroundColor: 'rgb(239, 243, 248)' }, '', [
    node('div', { backgroundColor: 'rgb(20, 94, 193)', boxShadow: 'rgba(0,0,0,0.2) 0px 2px 4px 0px' }, '', [], {}, { width: 400, height: 120 }),
    node('div', { backgroundColor: 'rgb(185, 35, 45)' }, '', [], {}, { width: 400, height: 120 }),
    node('div', { backgroundColor: 'rgb(30, 140, 75)' }, '', [], {}, { width: 400, height: 120 }),
    node('p', { color: 'rgb(25, 32, 41)' }, 'Metric'),
  ]);
  const res = runPage(denseLoud, { type: 'control-dense' });
  expect('control-dense enforces maxStylingHues of 2',
    res.over.filter((line) => line.startsWith('stylingHues')), ['stylingHues 3 > 2']);
  expect('control-dense enforces maxDecoratedShare of 5%',
    res.over.filter((line) => line.startsWith('decoratedShare')), ['decoratedShare 0.25 > 0.05']);
}

if (failures > 0) {
  console.log(failures + ' audit check(s) failed');
  process.exit(1);
}
