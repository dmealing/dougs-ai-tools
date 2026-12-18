(options = {}) => {
  // Measures the page this function runs in and returns a JSON string.
  //
  // It reads the computed style of every visible element on the whole page
  // (not only the part in view) and reports what a designed page keeps in
  // hand: font sizes, text below the size floor, monospace and capitalised
  // text, outlined elements, colours, corner radii, text that fails contrast
  // and whether the page scrolls sideways.
  //
  // Run it once per screen size and theme. `over` lists every measure that is
  // past its target; an empty list is a pass. `info` lists what is reported
  // and not judged.
  //
  // Pass the style system as { type: 'website' }, { type: 'application' },
  // { type: 'game' } or { type: 'control-dense' } (a work tool where many
  // figures and controls are read together: a live dashboard, a console, an
  // editor). Each has its own targets. A measure a system does not judge (the
  // share of elements with a border in an application, capitals in a game)
  // goes in `info` and never in `over`. With no type, or one that is not known, the page is judged as a
  // website. Any target can be overridden in the same object:
  //   { type: 'website', maxSizes: 6, minPx: 14 }
  //
  // `controls` counts the links, buttons, inputs and elements with a control
  // role in the document, shown or not, so one inside a closed panel, drawer
  // or menu still counts. Compare it with the same page before the change: a
  // fall means a control may have been lost. `controlsVisible` counts those
  // shown now and `controlsInView` those on the first screen. Moving a control
  // behind a labelled trigger lowers those two and is not a loss. None of the
  // three has a target in any type, and none is a figure to push up: run the
  // audit at rest, at the top of the page, with nothing opened, and read
  // `controlsInView` and `textElementsInView` against what the screen's main
  // task needs.
  //
  // `decoratedShare` is the share of visible elements that carry a gradient,
  // a shadow, a border image, a text shadow or a filter. It has no target.
  // Close to nothing on a game is flat; most elements is ornament everywhere.
  //
  // The page colour and `colouredSurfaces` (the large areas with visible
  // colour) have no target either: a white page, a near-black one, no colour
  // at all and many hues can each be a choice or a mistake. `info` says when
  // the page is white or grey-white, or near black.
  const { type, ...overrides } = options || {};
  const named = String(type || '').trim().toLowerCase().replace(/[-_ ]+/g, ' ');
  const system =
    named === 'control dense' ? 'control-dense'
    : /^(web )?(app|application)$/.test(named) ? 'application'
    : /^(web )?game$/.test(named) ? 'game'
    : 'website';
  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;
  // null means the system does not judge that measure.
  const SYSTEMS = {
    website: { maxSizes: 8, maxFamilies: 2, maxUpperShare: 0.05, maxOutlinedShare: 0.15, maxTextColors: 12, maxBackgrounds: 14, maxRadii: 4 },
    application: { maxSizes: 6, maxFamilies: 2, maxUpperShare: 0.05, maxOutlinedShare: null, maxTextColors: 10, maxBackgrounds: 12, maxRadii: 4 },
    game: { maxSizes: 8, maxFamilies: 3, maxUpperShare: null, maxOutlinedShare: null, maxTextColors: 14, maxBackgrounds: null, maxRadii: 6 },
  };
  SYSTEMS['control-dense'] = SYSTEMS.application;
  const target = Object.assign(
    {
      minPx: viewportWidth < 600 ? 13 : 12, // smallest text allowed
      maxMonoShare: 0.05, // share of text in a monospace face, outside code
      maxLowContrast: 0,
    },
    SYSTEMS[system],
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
  // OKLCH chroma: how far a colour is from grey. About 0.02 is a visible tint.
  const chroma = (c) => {
    const linear = (v) => {
      v /= 255;
      return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    };
    const r = linear(c.r);
    const g = linear(c.g);
    const b = linear(c.b);
    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    const a2 = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
    const b2 = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
    return Math.sqrt(a2 * a2 + b2 * b2);
  };
  const TINT = 0.018;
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
    visible: 0, inView: 0, controls: 0, controlsVisible: 0, controlsInView: 0,
    outlined: 0, gradients: 0, shadows: 0, decorated: 0,
    text: 0, textInView: 0, belowFloor: 0, mono: 0, upper: 0, tracked: 0,
    lowContrast: 0, lowContrastOnImage: 0, smallBelow7: 0,
    sizes: {}, families: {}, weights: {}, textColors: {}, backgrounds: {}, radii: {}, coloured: {},
  };
  // A surface large enough to colour the screen: a fifth of the viewport wide
  // and a control's height or more. It counts when its fill has visible
  // chroma, or when it is an image or a gradient.
  const colouredSurface = (style, box, fill, filled) => {
    if (box.width < viewportWidth * 0.2 || box.height < 40) return;
    if (style.backgroundImage && style.backgroundImage !== 'none') {
      count(seen.coloured, 'image:' + style.backgroundImage.slice(0, 80));
    } else if (filled && chroma(fill) >= TINT) {
      count(seen.coloured, toHex(fill));
    }
  };
  const present = (value) => Boolean(value) && value !== 'none';
  let smallest = Infinity;

  for (const element of document.querySelectorAll('body *')) {
    const tag = element.tagName.toUpperCase();
    if (SKIP.has(tag)) continue;
    // Counted before the visibility checks: a control in a closed panel is
    // still a control the page has.
    const control = isControl(element, tag);
    if (control) seen.controls += 1;
    const box = element.getBoundingClientRect();
    if (box.width < 1 || box.height < 1) continue;
    const style = getComputedStyle(element);
    if (style.visibility === 'hidden' || style.display === 'none' || Number(style.opacity) === 0) continue;

    seen.visible += 1;
    const inView = !(box.bottom <= 0 || box.top >= viewportHeight || box.right <= 0 || box.left >= viewportWidth);
    if (inView) seen.inView += 1;
    if (control) {
      seen.controlsVisible += 1;
      if (inView) seen.controlsInView += 1;
    }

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
    const gradient = /gradient/.test(style.backgroundImage);
    if (gradient) seen.gradients += 1;
    const shadowed = present(style.boxShadow);
    if (shadowed) seen.shadows += 1;
    if (
      gradient || shadowed || present(style.borderImageSource) || present(style.textShadow) ||
      present(style.filter) || present(style.backdropFilter)
    ) {
      seen.decorated += 1;
    }

    const fill = parseColor(style.backgroundColor);
    const filled = fill !== null && fill.a > 0.5;
    if (filled) count(seen.backgrounds, toHex(fill));
    colouredSurface(style, box, fill, filled);
    const radius = style.borderTopLeftRadius;
    if (radius && radius !== '0px' && (outlined || filled || shadowed)) count(seen.radii, radius);

    const ownText = Array.from(element.childNodes)
      .filter((node) => node.nodeType === 3)
      .map((node) => node.textContent)
      .join('')
      .trim();
    if (ownText.length === 0) continue;

    seen.text += 1;
    if (inView) seen.textInView += 1;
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
  const bodyStyle = getComputedStyle(document.body);
  const pageChroma = Math.round(chroma(page) * 1000) / 1000;
  if (bodyStyle.backgroundImage && bodyStyle.backgroundImage !== 'none') {
    count(seen.coloured, 'image:' + bodyStyle.backgroundImage.slice(0, 80));
  } else if (pageChroma >= TINT) {
    count(seen.coloured, toHex(page));
  }

  const measures = {
    viewport: viewportWidth + 'x' + viewportHeight,
    pageHeight: document.documentElement.scrollHeight,
    pageWidth: document.documentElement.scrollWidth,
    pageBackground: toHex(page),
    pageLightness: Math.round(lightness(page) * 10) / 10,
    pageChroma,
    colouredSurfaces: Object.keys(seen.coloured).length,
    colouredSurfaceList: ranked(seen.coloured, 10),
    visibleElements: seen.visible,
    elementsInView: seen.inView,
    controls: seen.controls,
    controlsVisible: seen.controlsVisible,
    controlsInView: seen.controlsInView,
    outlined: seen.outlined,
    outlinedShare: share(seen.outlined, seen.visible),
    gradients: seen.gradients,
    shadows: seen.shadows,
    decorated: seen.decorated,
    decoratedShare: share(seen.decorated, seen.visible),
    textElements: seen.text,
    textElementsInView: seen.textInView,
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
  // A target of null is a measure this system does not judge: the figure is
  // reported and never failed.
  const article = system === 'application' ? 'an' : 'a';
  const limit = (name, value, max) => {
    if (max === null) info.push(name + ' ' + value + ' (not judged on ' + article + ' ' + system + ' page)');
    else if (value > max) over.push(name + ' ' + value + ' > ' + max);
  };
  limit('fontSizes', measures.fontSizes, target.maxSizes);
  limit('families', measures.families, target.maxFamilies);
  limit('monoShare', measures.monoShare, target.maxMonoShare);
  limit('upperShare', measures.upperShare, target.maxUpperShare);
  limit('outlinedShare', measures.outlinedShare, target.maxOutlinedShare);
  limit('textColors', measures.textColors, target.maxTextColors);
  limit('backgrounds', measures.backgrounds, target.maxBackgrounds);
  limit('radii', measures.radii, target.maxRadii);
  limit('lowContrast', measures.lowContrast, target.maxLowContrast);
  if (measures.belowFloor > 0) {
    over.push('belowFloor ' + measures.belowFloor + ' text elements under ' + target.minPx + 'px');
  }
  // A page wider than its viewport scrolls sideways: the layout was not made
  // for this size.
  if (measures.pageWidth > viewportWidth + 1) {
    over.push('sidewaysScroll page is ' + measures.pageWidth + 'px wide in a ' + viewportWidth + 'px viewport');
  }
  // Reported, not judged: either can be a choice.
  if (!(bodyStyle.backgroundImage && bodyStyle.backgroundImage !== 'none')) {
    if (measures.pageLightness > 96 && pageChroma < 0.01) {
      info.push('pageBackground ' + measures.pageBackground + ' is white or grey-white');
    } else if (measures.pageLightness < 8) {
      info.push('pageBackground ' + measures.pageBackground + ' is near black');
    }
  }

  return JSON.stringify({ type: system, measures, target, over, info });
}
