(options = {}) => {
  // Measures the page this function runs in and returns a JSON string.
  //
  // It reads the computed style of every visible element on the whole page
  // (not only the part in view) and reports what a designed page keeps small:
  // font sizes, text below the size floor, monospace and capitalised text,
  // outlined elements, colours, corner radii and text that fails contrast.
  //
  // Run it once per viewport and theme. `over` lists every measure that is
  // past its target; an empty list is a pass. Targets can be overridden:
  //   (options) => ...   called with, for example, { maxSizes: 5, minPx: 14 }
  //
  // Pass { type: 'control-dense' } for a screen that is operated, not read: a
  // game table, a live dashboard, an editor, a console. Density is the goal
  // there, so a target that asks for less (the share of elements with a
  // border) is not judged: its figure goes in `info` and never in `over`.
  // Every other target still holds: the type scale, the size floor, contrast,
  // the colour counts and the page lightness.
  //
  // `controls` counts the visible links, buttons, inputs and elements with a
  // control role. It has no target in any type. Compare it with the same page
  // before the change: a fall means a control may have been lost.
  const { type, ...overrides } = options || {};
  const controlDense = /^control[-_ ]?dense$/i.test(String(type || '').trim());
  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;
  const target = Object.assign(
    {
      maxSizes: 6, // distinct font sizes
      minPx: viewportWidth < 600 ? 13 : 12, // smallest text allowed
      maxFamilies: 2, // font families outside code
      maxMonoShare: 0.05, // share of text in a monospace face, outside code
      maxUpperShare: 0.05, // share of text set in capitals
      maxOutlinedShare: 0.1, // share of visible elements with a border; not judged when control-dense
      maxTextColors: 8, // text, muted, accent text, text on accent, 3 status, code
      maxBackgrounds: 8, // page, surface, raised, accent, soft accent, status tints
      maxRadii: 3,
      maxLowContrast: 0,
      minDarkPageLightness: 10, // CIE L*: a dark page darker than this reads as black
      maxDarkPageLightness: 16, // a dark page lighter than this is mid grey
      minLightPageLightness: 93, // a light page darker than this is grey
      maxLightPageLightness: 98, // a light page lighter than this is near pure white
    },
    overrides
  );

  // Computed colours come back as rgb() or rgba() when they were written as hex,
  // rgb or hsl, and in their own notation (oklch(), color(), color-mix()) when
  // they were not. The first kind is read directly. The second is painted on a
  // one-pixel canvas and read back, which turns any colour the browser
  // understands into sRGB.
  const colorCache = new Map();
  let pixel = null;
  const paintColor = (value) => {
    if (pixel === null) {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = 1;
        canvas.height = 1;
        pixel = canvas.getContext('2d', { willReadFrequently: true }) || false;
      } catch (error) {
        pixel = false;
      }
    }
    if (!pixel) return null;
    // An unknown colour leaves fillStyle as it was, so set a marker first.
    pixel.fillStyle = '#010203';
    pixel.fillStyle = value;
    if (pixel.fillStyle === '#010203') return null;
    pixel.clearRect(0, 0, 1, 1);
    pixel.fillRect(0, 0, 1, 1);
    const data = pixel.getImageData(0, 0, 1, 1).data;
    return { r: data[0], g: data[1], b: data[2], a: data[3] / 255 };
  };
  const readColor = (value) => {
    const match = value.match(/^rgba?\(([^)]+)\)$/);
    if (!match) return paintColor(value);
    const parts = match[1].split(/[ ,/]+/).filter(Boolean);
    const alpha = parts.length > 3 ? parseFloat(parts[3]) / (parts[3].endsWith('%') ? 100 : 1) : 1;
    return { r: Number(parts[0]), g: Number(parts[1]), b: Number(parts[2]), a: alpha };
  };
  const parseColor = (value) => {
    if (!value) return null;
    if (!colorCache.has(value)) colorCache.set(value, readColor(value.trim()));
    return colorCache.get(value);
  };
  const toHex = (c) =>
    '#' + [c.r, c.g, c.b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
  const luminance = (c) => {
    const channel = (v) => {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * channel(c.r) + 0.7152 * channel(c.g) + 0.0722 * channel(c.b);
  };
  const contrast = (a, b) => {
    const la = luminance(a);
    const lb = luminance(b);
    return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
  };
  const lightness = (c) => {
    const y = luminance(c);
    return y > 0.008856 ? 116 * Math.cbrt(y) - 16 : 903.3 * y;
  };
  // The colour behind an element: the nearest ancestor with a solid background.
  // `onImage` is true when a background image or gradient sits in between, in
  // which case the contrast figure cannot be trusted and is counted apart.
  const backdrop = (element) => {
    let node = element;
    let onImage = false;
    while (node && node.nodeType === 1) {
      const style = getComputedStyle(node);
      if (style.backgroundImage && style.backgroundImage !== 'none') onImage = true;
      const color = parseColor(style.backgroundColor);
      if (color && color.a > 0.5) return { color, onImage };
      node = node.parentElement;
    }
    return { color: { r: 255, g: 255, b: 255, a: 1 }, onImage };
  };
  const count = (table, key) => {
    table[key] = (table[key] || 0) + 1;
  };
  const SKIP = new Set([
    'SCRIPT', 'STYLE', 'NOSCRIPT', 'TEMPLATE', 'BR', 'PATH', 'G', 'DEFS', 'CIRCLE', 'RECT',
    'LINE', 'POLYLINE', 'POLYGON', 'ELLIPSE', 'STOP', 'LINEARGRADIENT', 'RADIALGRADIENT',
  ]);
  const SIDES = ['Top', 'Right', 'Bottom', 'Left'];
  // What a person can operate. A click handler on a plain element cannot be
  // seen from here, so the count is a floor, good for comparing two versions
  // of one page and not for anything else.
  const CONTROL_TAGS = new Set(['BUTTON', 'SELECT', 'TEXTAREA', 'SUMMARY']);
  const CONTROL_ROLES = new Set([
    'button', 'link', 'tab', 'switch', 'checkbox', 'radio', 'slider', 'spinbutton', 'combobox',
    'textbox', 'searchbox', 'option', 'menuitem', 'menuitemcheckbox', 'menuitemradio',
  ]);
  const isControl = (element, tag) => {
    if (tag === 'A') return element.hasAttribute('href');
    if (tag === 'INPUT') return element.getAttribute('type') !== 'hidden';
    if (CONTROL_TAGS.has(tag)) return true;
    return CONTROL_ROLES.has((element.getAttribute('role') || '').trim().toLowerCase());
  };

  const seen = {
    visible: 0, inView: 0, controls: 0, outlined: 0, gradients: 0, shadows: 0,
    text: 0, belowFloor: 0, mono: 0, upper: 0, tracked: 0,
    lowContrast: 0, lowContrastOnImage: 0, smallBelow7: 0,
    sizes: {}, families: {}, weights: {}, textColors: {}, backgrounds: {}, radii: {},
  };
  let smallest = Infinity;

  for (const element of document.querySelectorAll('body *')) {
    const tag = element.tagName.toUpperCase();
    if (SKIP.has(tag)) continue;
    const box = element.getBoundingClientRect();
    if (box.width < 1 || box.height < 1) continue;
    const style = getComputedStyle(element);
    if (style.visibility === 'hidden' || style.display === 'none' || Number(style.opacity) === 0) continue;

    seen.visible += 1;
    if (!(box.bottom < 0 || box.top > viewportHeight || box.right < 0 || box.left > viewportWidth)) {
      seen.inView += 1;
    }
    if (isControl(element, tag)) seen.controls += 1;

    const outlined = SIDES.some((side) => {
      const color = parseColor(style['border' + side + 'Color']);
      return (
        parseFloat(style['border' + side + 'Width']) > 0 &&
        style['border' + side + 'Style'] !== 'none' &&
        color !== null &&
        color.a > 0.05
      );
    });
    if (outlined) seen.outlined += 1;
    if (/gradient/.test(style.backgroundImage)) seen.gradients += 1;
    const shadowed = Boolean(style.boxShadow) && style.boxShadow !== 'none';
    if (shadowed) seen.shadows += 1;

    const fill = parseColor(style.backgroundColor);
    const filled = fill !== null && fill.a > 0.5;
    if (filled) count(seen.backgrounds, toHex(fill));
    const radius = style.borderTopLeftRadius;
    if (radius && radius !== '0px' && (outlined || filled || shadowed)) count(seen.radii, radius);

    const ownText = Array.from(element.childNodes)
      .filter((node) => node.nodeType === 3)
      .map((node) => node.textContent)
      .join('')
      .trim();
    if (ownText.length === 0) continue;

    seen.text += 1;
    const size = parseFloat(style.fontSize);
    smallest = Math.min(smallest, size);
    count(seen.sizes, Math.round(size * 2) / 2 + 'px');
    if (size < target.minPx) seen.belowFloor += 1;
    count(seen.weights, style.fontWeight);

    const family = style.fontFamily.split(',')[0].replace(/["']/g, '').trim();
    const inCode = element.closest('pre, code, kbd, samp') !== null;
    if (!inCode) {
      count(seen.families, family);
      if (/mono|courier|consolas|menlo/i.test(family)) seen.mono += 1;
    }
    const capitals =
      style.textTransform === 'uppercase' ||
      (ownText.length > 3 && /[A-Z]{3}/.test(ownText) && ownText === ownText.toUpperCase());
    if (capitals) seen.upper += 1;
    if (parseFloat(style.letterSpacing) / size >= 0.05) seen.tracked += 1;

    const color = parseColor(style.color);
    if (color) {
      count(seen.textColors, toHex(color));
      const behind = backdrop(element);
      const ratio = contrast(color, behind.color);
      const large = size >= 24 || (size >= 18.66 && Number(style.fontWeight) >= 700);
      if (ratio < (large ? 3 : 4.5)) {
        if (behind.onImage) seen.lowContrastOnImage += 1;
        else seen.lowContrast += 1;
      } else if (size < 14 && ratio < 7 && !behind.onImage) {
        seen.smallBelow7 += 1;
      }
    }
  }

  const ranked = (table, limit) =>
    Object.entries(table)
      .sort((a, b) => b[1] - a[1])
      .slice(0, limit)
      .map(([key, n]) => key + ':' + n)
      .join(' ');
  const share = (n, of) => (of === 0 ? 0 : Math.round((1000 * n) / of) / 1000);
  const page = backdrop(document.body).color;

  const measures = {
    viewport: viewportWidth + 'x' + viewportHeight,
    pageHeight: document.documentElement.scrollHeight,
    pageBackground: toHex(page),
    pageLightness: Math.round(lightness(page) * 10) / 10,
    visibleElements: seen.visible,
    elementsInView: seen.inView,
    controls: seen.controls,
    outlined: seen.outlined,
    outlinedShare: share(seen.outlined, seen.visible),
    gradients: seen.gradients,
    shadows: seen.shadows,
    textElements: seen.text,
    fontSizes: Object.keys(seen.sizes).length,
    sizeList: Object.entries(seen.sizes)
      .sort((a, b) => parseFloat(a[0]) - parseFloat(b[0]))
      .map(([key, n]) => key + ':' + n)
      .join(' '),
    smallestPx: seen.text === 0 ? null : smallest,
    belowFloor: seen.belowFloor,
    families: Object.keys(seen.families).length,
    familyList: ranked(seen.families, 6),
    weights: ranked(seen.weights, 8),
    monoShare: share(seen.mono, seen.text),
    upperShare: share(seen.upper, seen.text),
    letterSpaced: seen.tracked,
    textColors: Object.keys(seen.textColors).length,
    textColorList: ranked(seen.textColors, 10),
    backgrounds: Object.keys(seen.backgrounds).length,
    backgroundList: ranked(seen.backgrounds, 10),
    radii: Object.keys(seen.radii).length,
    radiusList: ranked(seen.radii, 8),
    lowContrast: seen.lowContrast,
    lowContrastOnImage: seen.lowContrastOnImage,
    smallTextBelow7: seen.smallBelow7,
  };

  const over = [];
  const info = [];
  const limit = (name, value, max) => {
    if (value > max) over.push(name + ' ' + value + ' > ' + max);
  };
  // A target that asks for less of something. On a control-dense page the
  // figure is reported and not judged.
  const reductionLimit = (name, value, max) => {
    if (controlDense) info.push(name + ' ' + value + ' (not judged on a control-dense page)');
    else limit(name, value, max);
  };
  limit('fontSizes', measures.fontSizes, target.maxSizes);
  limit('families', measures.families, target.maxFamilies);
  limit('monoShare', measures.monoShare, target.maxMonoShare);
  limit('upperShare', measures.upperShare, target.maxUpperShare);
  reductionLimit('outlinedShare', measures.outlinedShare, target.maxOutlinedShare);
  limit('textColors', measures.textColors, target.maxTextColors);
  limit('backgrounds', measures.backgrounds, target.maxBackgrounds);
  limit('radii', measures.radii, target.maxRadii);
  limit('lowContrast', measures.lowContrast, target.maxLowContrast);
  if (measures.belowFloor > 0) {
    over.push('belowFloor ' + measures.belowFloor + ' text elements under ' + target.minPx + 'px');
  }
  const darkPage = measures.pageLightness < 50;
  const lowestPage = darkPage ? target.minDarkPageLightness : target.minLightPageLightness;
  const highestPage = darkPage ? target.maxDarkPageLightness : target.maxLightPageLightness;
  if (measures.pageLightness < lowestPage) {
    over.push('pageLightness ' + measures.pageLightness + ' < ' + lowestPage);
  }
  if (measures.pageLightness > highestPage) {
    over.push('pageLightness ' + measures.pageLightness + ' > ' + highestPage);
  }

  return JSON.stringify({ type: controlDense ? 'control-dense' : 'general', measures, target, over, info });
}
