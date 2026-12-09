/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/Layers/runtime.js"
/*!*******************************!*\
  !*** ./src/Layers/runtime.js ***!
  \*******************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   initLayers: () => (/* binding */ initLayers)
/* harmony export */ });
/* harmony import */ var _utils__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./utils */ "./src/Layers/utils.js");
/**
 * Frontend runtime for layer settings saved by Layers/layerProps.js.
 *
 * Independent of the video code in view.js: it starts on DOMContentLoaded (not window.load) so
 * animated blocks are hidden and revealed as early as possible, and it never touches the video.
 *
 * Play modes (data-vbb-play): absent = once, 'every' = replay each time the section enters the
 * viewport, 'repeat' = replay continuously (data-vbb-repeat times, 0/absent = forever) with an
 * optional pause (data-vbb-repeat-gap seconds).
 */

const SECTION = '.wp-block-vbb-video-bg';
const ANIMATED = 'animate__animated';
const READY = 'vbb-anim-ready';
const PENDING = 'vbb-anim-pending';
const AGAIN = 'vbb-anim-again';
const prefersReducedMotion = () => Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

/** Layers that belong to this section, not to a Video Background section nested inside it. */
const ownLayers = (section, selector) => [...section.querySelectorAll(selector)].filter(el => el.closest(SECTION) === section);
const removeAnimationClasses = el => {
  [...el.classList].filter(name => ANIMATED === name || name.startsWith('animate__')).forEach(name => el.classList.remove(name));
  el.classList.remove('vbb-loop');
};

/**
 * Word by word: wraps every word of the layer's text in <span class="vbb-word" style="--i:N">, at runtime only
 * (the saved block text is never touched). Walks text nodes, so bold/italic/links keep their markup and their
 * words animate too. Done once per element.
 */
const splitWords = el => {
  if (el._vbbSplit || el.classList.contains('vbb-count')) return;
  el._vbbSplit = true;
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
    acceptNode: node => node.parentElement?.closest('svg, script, style, .vbb-word') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  let index = 0;
  nodes.forEach(node => {
    if (!node.data.trim()) return;
    const fragment = document.createDocumentFragment();
    node.data.split(/(\s+)/).forEach(part => {
      if (!part) return;
      if (!part.trim()) {
        fragment.append(document.createTextNode(part));
        return;
      }
      const span = document.createElement('span');
      span.className = 'vbb-word';
      span.style.setProperty('--i', String(index++));
      span.textContent = part;
      fragment.append(span);
    });
    node.replaceWith(fragment);
  });
};
const clearTimer = el => {
  if (el._vbbTimer) {
    clearTimeout(el._vbbTimer);
    el._vbbTimer = null;
  }
};

/** Starts the loop animation once the entry is done (both need `animation-name` on the element). */
const startLoop = el => {
  const loop = el.dataset.vbbLoop;
  if (!(0,_utils__WEBPACK_IMPORTED_MODULE_0__.isEffectName)(loop)) return;
  el.classList.add(ANIMATED, 'vbb-loop', `animate__${loop}`);
};

/** One run of the entry animation; `onEnd` fires when the element (or every word) has finished. */
const runEntry = (el, onEnd) => {
  const effect = el.dataset.vbbEntry;
  if (!(0,_utils__WEBPACK_IMPORTED_MODULE_0__.isEffectName)(effect)) return;
  removeAnimationClasses(el);
  void el.offsetWidth; // Reflow, so the same class can play again.
  el.classList.remove(PENDING);
  const words = el.classList.contains('vbb-words') ? [...el.querySelectorAll('.vbb-word')] : [];
  if (words.length) {
    el.classList.add(ANIMATED, 'animate__fadeIn');
    words.forEach(word => {
      removeAnimationClasses(word);
      void word.offsetWidth;
      word.classList.add(ANIMATED, `animate__${effect}`);
    });
    let finished = 0;
    const onWordEnd = e => {
      if (!e.target.classList?.contains('vbb-word')) return;
      finished += 1;
      if (finished >= words.length) {
        el.removeEventListener('animationend', onWordEnd);
        words.forEach(removeAnimationClasses);
        removeAnimationClasses(el);
        onEnd();
      }
    };
    el._vbbOnEnd = onWordEnd;
    el.addEventListener('animationend', onWordEnd);
    return;
  }
  el.classList.add(ANIMATED, `animate__${effect}`);
  const onOwnEnd = e => {
    if (e.target !== el) return;
    el.removeEventListener('animationend', onOwnEnd);
    removeAnimationClasses(el);
    onEnd();
  };
  el._vbbOnEnd = onOwnEnd;
  el.addEventListener('animationend', onOwnEnd);
};

/** Entry for one layer, honouring its play mode. */
const playEntry = el => {
  const mode = el.dataset.vbbPlay || 'once';
  if ('repeat' === mode) {
    if (el._vbbRepeating) return; // Already cycling; leaving and re-entering does not restart it.
    el._vbbRepeating = true;
    const total = parseInt(el.dataset.vbbRepeat || '0', 10) || 0; // 0 = forever
    const gap = Math.max(0, parseFloat(el.dataset.vbbRepeatGap || '0') || 0) * 1000;
    let runs = 0;
    const cycle = () => {
      runs += 1;
      runEntry(el, () => {
        if (0 === total || runs < total) {
          el.classList.add(AGAIN); // Later runs skip the initial delay.
          clearTimer(el);
          el._vbbTimer = setTimeout(cycle, gap);
        } else {
          el.classList.remove(AGAIN);
          startLoop(el);
        }
      });
    };
    cycle();
    return;
  }
  if ('once' === mode && el._vbbPlayed) return;
  el._vbbPlayed = true;
  runEntry(el, () => startLoop(el));
};

/** Puts an 'every' layer back to its hidden start state, ready to play again. */
const armLayer = el => {
  clearTimer(el);
  if (el._vbbOnEnd) {
    el.removeEventListener('animationend', el._vbbOnEnd);
    el._vbbOnEnd = null;
  }
  removeAnimationClasses(el);
  el.querySelectorAll('.vbb-word').forEach(removeAnimationClasses);
  el.classList.add(PENDING);
};

/* ---------- Number counter (ported from B Slider) ---------- */

const SVG_NS = 'http://www.w3.org/2000/svg';
const mountRing = el => {
  if (el._vbbRing) return el._vbbRing;
  const size = parseFloat(el.dataset.vbbRingSize) || 48;
  const thickness = parseFloat(el.dataset.vbbRingThickness) || 3;
  const color = el.dataset.vbbRingColor || 'currentColor';
  const track = el.dataset.vbbRingTrack || 'rgba(255,255,255,0.2)';
  if ('static' === getComputedStyle(el).position) el.style.position = 'relative';
  el.style.display = 'inline-flex';
  el.style.alignItems = 'center';
  el.style.justifyContent = 'center';
  if (!el.style.width) el.style.width = `${size}px`;
  if (!el.style.height) el.style.height = `${size}px`;
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', `0 0 ${size} ${size}`);
  svg.setAttribute('aria-hidden', 'true');
  svg.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;transform:rotate(-90deg);pointer-events:none';
  const centre = size / 2;
  const radius = Math.max(0, centre - thickness / 2);
  const circle = stroke => {
    const c = document.createElementNS(SVG_NS, 'circle');
    c.setAttribute('cx', String(centre));
    c.setAttribute('cy', String(centre));
    c.setAttribute('r', String(radius));
    c.setAttribute('fill', 'none');
    c.setAttribute('stroke', stroke);
    c.setAttribute('stroke-width', String(thickness));
    c.setAttribute('pathLength', '100');
    return c;
  };
  const arc = circle(color);
  arc.setAttribute('stroke-dasharray', '100');
  arc.setAttribute('stroke-dashoffset', '100');
  svg.append(circle(track), arc);
  el.prepend(svg);
  el._vbbRing = arc;
  return arc;
};

/** "1234.5" → "1,234.5" when the author wrote separators. Always commas: the author's format, not the visitor's locale. */
const formatCount = (value, decimals, group) => {
  const fixed = value.toFixed(decimals);
  if (!group) return fixed;
  const [int, frac] = fixed.split('.');
  const sign = int.startsWith('-') ? '-' : '';
  const grouped = int.replace('-', '').replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return `${sign}${grouped}${undefined === frac ? '' : `.${frac}`}`;
};

/**
 * Finds the number once and caches how to rewrite it. Only the text node holding the number is ever
 * changed, so formatting around it (bold, links, the ring's svg) is kept. A prefix / suffix from the panel
 * replaces the text right before / after the number in that node; empty means "nothing there".
 */
const prepCount = el => {
  if (undefined !== el._vbbCount) return el._vbbCount;
  el._vbbCount = null;
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
    acceptNode: node => node.parentElement?.closest('svg') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
  });
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const match = node.data.match(/-?[\d.,]*\d/);
    if (!match) continue;
    const digits = match[0];
    const at = match.index;
    el._vbbCount = {
      node,
      target: parseFloat(digits.replace(/,/g, '')),
      group: digits.includes(','),
      decimals: (digits.split('.')[1] || '').length,
      before: el.dataset.vbbCountPrefix ?? node.data.slice(0, at),
      after: el.dataset.vbbCountSuffix ?? node.data.slice(at + digits.length)
    };
    break;
  }
  if (el._vbbCount && !Number.isFinite(el._vbbCount.target)) el._vbbCount = null;
  return el._vbbCount;
};
const writeCount = (el, value) => {
  const c = el._vbbCount;
  if (c) c.node.data = `${c.before}${formatCount(value, c.decimals, c.group)}${c.after}`;
};
const ringFor = el => {
  const arc = el.classList.contains('vbb-count-ring') ? mountRing(el) : null;
  const ringTo = arc ? Math.max(0, Math.min(100, parseFloat(el.dataset.vbbRingValue ?? '100') || 0)) : 0;
  return fraction => arc && arc.setAttribute('stroke-dashoffset', String(100 - ringTo * fraction));
};

/** The finished state: final number (with prefix / suffix) and a full ring. Used for reduced motion. */
const finishCount = el => {
  const c = prepCount(el);
  if (c) writeCount(el, c.target);
  ringFor(el)(1);
  el.style.visibility = '';
};

/** Shows the starting 0 before the section is reached, so the final figure never flashes first. */
const resetCount = el => {
  if (!prepCount(el)) return;
  if (el._vbbCountRaf) cancelAnimationFrame(el._vbbCountRaf);
  writeCount(el, 0);
  ringFor(el)(0);
  // A "start after" delay hides the number until it counts; hide it from the start so 0 never flashes first.
  if ((parseFloat(el.dataset.vbbCountDelay) || 0) > 0) el.style.visibility = 'hidden';
};

/** `extraDelay` (ms) lets the count wait for the layer's own entry delay, so it is seen from 0. */
const playCount = (el, extraDelay = 0) => {
  const c = prepCount(el);
  if (!c) return;
  const drawRing = ringFor(el);
  if (el._vbbCountRaf) cancelAnimationFrame(el._vbbCountRaf);
  if (prefersReducedMotion()) {
    finishCount(el);
    return;
  }
  const duration = (parseFloat(el.dataset.vbbCountDuration) || 1.2) * 1000;
  const delay = (parseFloat(el.dataset.vbbCountDelay) || 0) * 1000 + extraDelay;
  writeCount(el, 0);
  drawRing(0);
  if (delay > 0) el.style.visibility = 'hidden';
  let start = null;
  const step = now => {
    if (null === start) start = now;
    const elapsed = now - start - delay;
    if (elapsed < 0) {
      el._vbbCountRaf = requestAnimationFrame(step);
      return;
    }
    if (delay > 0 && 'hidden' === el.style.visibility) el.style.visibility = '';
    const progress = duration > 0 ? Math.min(elapsed / duration, 1) : 1;
    const eased = 1 - Math.pow(1 - progress, 3);
    writeCount(el, c.target * eased);
    drawRing(eased);
    el._vbbCountRaf = progress < 1 ? requestAnimationFrame(step) : null;
  };
  el._vbbCountRaf = requestAnimationFrame(step);
};

/** Counters replay with their layer's play mode: 'every' replays, anything else counts once. */
const runCount = el => {
  const mode = el.dataset.vbbPlay || 'once';
  if ('every' !== mode && el._vbbCounted) return;
  el._vbbCounted = true;

  // A counter that is also an entry layer stays hidden for the entry delay; wait for it.
  const entryDelay = el.dataset.vbbEntry ? (parseFloat(getComputedStyle(el).getPropertyValue('--vbb-anim-delay')) || 0) * 1000 : 0;
  playCount(el, entryDelay);
};

/* ---------- Click actions ---------- */

const onClick = e => {
  const el = e.target.closest?.('[data-vbb-click]');
  if (!el || !el.closest(SECTION)) return;
  const action = el.dataset.vbbClick;
  if ('url' === action && el.dataset.vbbClickUrl) {
    const href = (0,_utils__WEBPACK_IMPORTED_MODULE_0__.sanitizeHref)(el.dataset.vbbClickUrl);
    if ('#' === href) return;
    if ('true' === el.dataset.vbbClickNewtab) {
      window.open(href, '_blank', 'noopener,noreferrer');
    } else {
      window.location.href = href;
    }
    return;
  }
  if ('scroll' === action && el.dataset.vbbClickSelector) {
    try {
      document.querySelector(el.dataset.vbbClickSelector)?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    } catch (err) {
      // A hand-typed selector may be invalid.
    }
  }
};
const onKey = e => {
  if (('Enter' === e.key || ' ' === e.key) && e.target.closest?.('[data-vbb-click]') && !e.target.closest('a, button')) {
    e.preventDefault();
    onClick(e);
  }
};

/* ---------- Boot ---------- */

const initSection = (section, observer) => {
  if (section._vbbLayersInit) return;
  section._vbbLayersInit = true;
  const entries = ownLayers(section, '[data-vbb-entry]');
  const counts = ownLayers(section, '.vbb-count');

  // Keyboard reach for click layers that are not already links or buttons.
  ownLayers(section, '[data-vbb-click]').forEach(el => {
    if (el.matches('a, button') || el.querySelector('a, button')) return;
    el.setAttribute('role', 'button');
    el.setAttribute('tabindex', '0');
  });
  if (!entries.length && !counts.length) return;
  if (prefersReducedMotion()) {
    // Content stays visible and still; counters show their final figure, with prefix / suffix and a full ring.
    counts.forEach(finishCount);
    return;
  }
  section.classList.add(READY);
  counts.forEach(resetCount);
  entries.forEach(el => {
    if (el.classList.contains('vbb-words')) splitWords(el);
    el.classList.add(PENDING);
  });
  section._vbbLayers = {
    entries,
    counts
  };
  observer.observe(section);
};
const onIntersect = changes => {
  changes.forEach(({
    target: section,
    isIntersecting
  }) => {
    const {
      entries = [],
      counts = []
    } = section._vbbLayers || {};
    if (isIntersecting) {
      entries.forEach(playEntry);
      counts.forEach(runCount);
      return;
    }

    // Leaving: only 'every' layers reset, so they can play again next time.
    entries.filter(el => 'every' === el.dataset.vbbPlay).forEach(armLayer);
  });
};
const initLayers = () => {
  const sections = document.querySelectorAll(SECTION);
  if (!sections.length) return;
  if (!('IntersectionObserver' in window)) {
    // Without the observer nothing is ever hidden, so content simply shows.
    return;
  }
  const observer = new IntersectionObserver(onIntersect, {
    threshold: 0,
    rootMargin: '0px 0px -10% 0px'
  });
  sections.forEach(section => initSection(section, observer));
  if (!document.documentElement._vbbClickBound) {
    document.documentElement._vbbClickBound = true;
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
  }
};
if ('loading' === document.readyState) {
  document.addEventListener('DOMContentLoaded', initLayers);
} else {
  initLayers();
}

/***/ },

/***/ "./src/Layers/utils.js"
/*!*****************************!*\
  !*** ./src/Layers/utils.js ***!
  \*****************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   cssColor: () => (/* binding */ cssColor),
/* harmony export */   fontUrls: () => (/* binding */ fontUrls),
/* harmony export */   isEffectName: () => (/* binding */ isEffectName),
/* harmony export */   num: () => (/* binding */ num),
/* harmony export */   sanitizeHref: () => (/* binding */ sanitizeHref)
/* harmony export */ });
/** Shared helpers for the layer system (editor and frontend). */

/** Effect names become class names, so only plain identifiers are accepted. */
const isEffectName = value => 'string' === typeof value && /^[A-Za-z][A-Za-z0-9]{0,40}$/.test(value);

/** Only safe link protocols and relative URLs; anything else becomes '#'. */
const sanitizeHref = url => {
  if (!url) return '#';
  const raw = String(url).trim();
  const lowered = raw.toLowerCase();
  if (lowered.startsWith('javascript:') || lowered.startsWith('data:') || lowered.startsWith('vbscript:')) {
    return '#';
  }
  if (lowered.startsWith('http://') || lowered.startsWith('https://') || lowered.startsWith('mailto:') || lowered.startsWith('tel:') || raw.startsWith('/') || raw.startsWith('#')) {
    return raw;
  }

  // "www.example.com" typed without a protocol.
  if (/^www\.[^\s]+$/i.test(raw)) {
    return `https://${raw}`;
  }
  return '#';
};
const hex2 = n => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');

/**
 * rgb()/rgba() → #rrggbb / #rrggbbaa, anywhere in the string (also inside gradients).
 * WordPress' wp_kses_post() strips inline declarations whose value uses rgba(), so colours from the
 * colour picker would vanish on the published page; hex survives.
 */
const cssColor = value => {
  if ('string' !== typeof value) return value;
  return value.replace(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*(?:,\s*([\d.]+)(%?)\s*)?\)/gi, (match, r, g, b, a, pct) => {
    const alpha = undefined === a ? 1 : Math.max(0, Math.min(1, parseFloat(a) / (pct ? 100 : 1)));
    return `#${hex2(+r)}${hex2(+g)}${hex2(+b)}${1 === alpha ? '' : hex2(alpha * 255)}`;
  });
};

/** Google Fonts stylesheet URLs for a Typography value: the family (regular) plus the chosen weight/italic,
 * each as its own URL so a variant the font lacks cannot break the others. PHP twin: VBB\Layers::fontUrls(). */
const fontUrls = typo => {
  const family = typo?.fontFamily;
  if (!family || 'Default' === family || false === typo?.isUploadFont || !/^[A-Za-z][A-Za-z0-9 -]{0,50}$/.test(family)) {
    return [];
  }
  const name = family.split(' ').join('+');
  const variant = String(typo.fontVariant ?? typo.fontWeight ?? 400);
  const weight = Math.min(900, Math.max(100, parseInt(variant, 10) || 400));
  const italic = /i$/.test(variant) || 'italic' === typo.fontStyle;
  const urls = [`https://fonts.googleapis.com/css2?family=${name}&display=swap`];
  if (400 !== weight) urls.push(`https://fonts.googleapis.com/css2?family=${name}:wght@${weight}&display=swap`);
  if (italic) urls.push(`https://fonts.googleapis.com/css2?family=${name}:ital,wght@1,${weight}&display=swap`);
  return urls;
};

/** A finite number or undefined. */
const num = value => {
  if ('' === value || null === value || undefined === value) return undefined;
  const n = Number(value);
  return Number.isFinite(n) ? n : undefined;
};

/***/ },

/***/ "./node_modules/animate.css/animate.css"
/*!**********************************************!*\
  !*** ./node_modules/animate.css/animate.css ***!
  \**********************************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ "./src/Layers/style.scss"
/*!*******************************!*\
  !*** ./src/Layers/style.scss ***!
  \*******************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ },

/***/ "./src/style.scss"
/*!************************!*\
  !*** ./src/style.scss ***!
  \************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Check if module exists (development only)
/******/ 		if (__webpack_modules__[moduleId] === undefined) {
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry needs to be wrapped in an IIFE because it needs to be isolated against other modules in the chunk.
(() => {
/*!*********************!*\
  !*** ./src/view.js ***!
  \*********************/
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var animate_css__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! animate.css */ "./node_modules/animate.css/animate.css");
/* harmony import */ var _style_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./style.scss */ "./src/style.scss");
/* harmony import */ var _Layers_style_scss__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./Layers/style.scss */ "./src/Layers/style.scss");
/* harmony import */ var _Layers_runtime__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./Layers/runtime */ "./src/Layers/runtime.js");




const getDevice = () => {
  const width = window.innerWidth || document.documentElement.clientWidth;
  if (width <= 767) return "mobile";
  if (width <= 1024) return "tablet";
  return "desktop";
};

// Fallback order for per-device values: mobile → tablet → desktop, tablet → desktop.
const deviceChain = device => device === "mobile" ? ["Mobile", "Tablet", "Desktop"] : device === "tablet" ? ["Tablet", "Desktop"] : ["Desktop"];
const pickForDevice = (dataset, prefix, device) => {
  for (const d of deviceChain(device)) {
    if (dataset[`${prefix}${d}`]) return dataset[`${prefix}${d}`];
  }
  return "";
};
const prefersReducedMotion = () => {
  return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
};
const getYouTubeId = url => {
  if (!url) return "";
  if (url.includes("youtu.be/")) return url.split("youtu.be/")[1].split(/[?&]/)[0];
  if (url.includes("v=")) return url.split("v=")[1].split("&")[0];
  if (url.includes("/embed/")) return url.split("/embed/")[1].split(/[?&]/)[0];
  return "";
};
const getVimeoId = url => {
  if (!url) return "";
  const parts = url.split("/");
  for (let i = parts.length - 1; i >= 0; i--) {
    if (/^\d+$/.test(parts[i])) return parts[i];
  }
  return "";
};
const getYouTubeEmbed = (url, noCookie) => {
  const id = getYouTubeId(url);
  if (!id) return "";
  const base = noCookie ? "https://www.youtube-nocookie.com/embed/" : "https://www.youtube.com/embed/";
  const params = `autoplay=1&mute=1&loop=1&controls=0&playsinline=1&modestbranding=1&rel=0&playlist=${id}`;
  return `${base}${id}?${params}`;
};
const getVimeoEmbed = url => {
  const id = getVimeoId(url);
  if (!id) return "";
  return `https://player.vimeo.com/video/${id}?autoplay=1&muted=1&loop=1&background=1&dnt=1`;
};
const applyDominantColor = (block, posterUrl) => {
  const auto = block.dataset.posterAuto === "1";
  const color = block.dataset.posterColor || "";
  if (!auto || !posterUrl) {
    if (color) block.style.setProperty("--vbb-poster-color", color);
    return;
  }
  const setFallback = () => {
    if (color) block.style.setProperty("--vbb-poster-color", color);
  };
  const img = new Image();
  img.crossOrigin = "anonymous";
  img.onerror = setFallback;
  img.onload = () => {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    canvas.width = 16;
    canvas.height = 16;
    let data;
    try {
      ctx.drawImage(img, 0, 0, 16, 16);
      ({
        data
      } = ctx.getImageData(0, 0, 16, 16));
    } catch (e) {
      setFallback();
      return;
    }
    let r = 0,
      g = 0,
      b = 0,
      count = 0;
    for (let i = 0; i < data.length; i += 4) {
      r += data[i];
      g += data[i + 1];
      b += data[i + 2];
      count++;
    }
    r = Math.round(r / count);
    g = Math.round(g / count);
    b = Math.round(b / count);
    block.style.setProperty("--vbb-poster-color", `rgb(${r}, ${g}, ${b})`);
  };
  img.src = posterUrl;
};
const applyResponsiveSources = block => {
  if (prefersReducedMotion()) {
    block.classList.add("vbbReducedMotion");
    return;
  }
  const device = getDevice();
  const posterUrl = pickForDevice(block.dataset, "poster", device);
  // `:scope >` keeps a section to its own layers when another section is nested inside it.
  const posterLayer = block.querySelector(":scope > .vbbPosterLayer");
  if (posterLayer && posterUrl) {
    posterLayer.style.backgroundImage = `url(${posterUrl})`;
  }
  applyDominantColor(block, posterUrl);
  const video = block.querySelector(":scope > video.vbbVideoPlayer");
  if (video) {
    const rawPlaybackRate = parseFloat(block.dataset.playbackRate || "1");
    const playbackRate = Number.isFinite(rawPlaybackRate) && rawPlaybackRate > 0 ? rawPlaybackRate : 1;
    const muted = block.dataset.muted === "1";
    const volume = parseFloat(block.dataset.volume || "1");
    const audioOnClick = block.dataset.audioOnClick === "1";
    const applyPlaybackRate = () => {
      video.playbackRate = playbackRate;
    };
    applyPlaybackRate();
    video.muted = audioOnClick ? true : muted;
    video.volume = Math.max(0, Math.min(1, volume));
    const sources = video.querySelectorAll("source[data-src-desktop]");
    const lastDevice = video.dataset.vbbDevice || "";
    let didSourceChange = lastDevice !== device;
    sources.forEach(source => {
      const nextSrc = pickForDevice(source.dataset, "src", device);
      const currentSrc = source.getAttribute("src") || "";
      if (nextSrc && nextSrc !== currentSrc) {
        source.src = nextSrc;
        didSourceChange = true;
      }
    });
    const poster = posterUrl || block.dataset.posterDesktop || "";
    if (poster) video.setAttribute("poster", poster);
    if (!video.dataset.vbbInitDone || didSourceChange) {
      video.load();
      video.addEventListener("loadedmetadata", applyPlaybackRate, {
        once: true
      });
      video.addEventListener("canplay", applyPlaybackRate, {
        once: true
      });
      video.dataset.vbbInitDone = "1";
      video.dataset.vbbDevice = device;
    }
    const start = parseFloat(block.dataset.startTime || "0");
    const end = parseFloat(block.dataset.endTime || "0");
    if (start > 0 && !video.dataset.startBound) {
      const onLoaded = () => {
        video.currentTime = start;
      };
      video.addEventListener("loadedmetadata", onLoaded, {
        once: true
      });
      video.dataset.startBound = "1";
    }
    if ((start > 0 || end > 0) && !video.dataset.segmentBound) {
      const onTimeUpdate = () => {
        if (!end || !Number.isFinite(end)) return;
        if (video.currentTime >= end) {
          video.currentTime = start || 0;
          video.play();
        }
      };
      video.addEventListener("timeupdate", onTimeUpdate);
      video.dataset.segmentBound = "1";
    }
    if (audioOnClick && !block.dataset.audioClickBound) {
      const onClick = () => {
        video.muted = false;
        video.volume = Math.max(0, Math.min(1, volume));
        video.play();
        block.removeEventListener("click", onClick);
        block.dataset.audioClickBound = "1";
      };
      block.addEventListener("click", onClick);
    }
  }
  const iframe = block.querySelector(":scope > iframe.vbbVideoEmbed");
  if (iframe) {
    const type = block.dataset.embedType;
    const noCookie = block.dataset.ytNoCookie === "1";
    const url = pickForDevice(block.dataset, `${type}Url`, device);
    const embed = type === "youtube" ? getYouTubeEmbed(url, noCookie) : getVimeoEmbed(url);
    // Only when the URL really changes: assigning src (even the same URL) reloads the embed and restarts the video.
    if (embed && iframe.getAttribute("src") !== embed) iframe.src = embed;
  }
};
let observer;
const initVideoBackgrounds = () => {
  const blocks = document.querySelectorAll(".wp-block-vbb-video-bg");
  if (observer) observer.disconnect();
  observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const block = entry.target;
      if (entry.isIntersecting) {
        applyResponsiveSources(block);
        const video = block.querySelector(":scope > video.vbbVideoPlayer");
        if (video && !prefersReducedMotion()) {
          const isMuted = block.dataset.audioOnClick === "1" || block.dataset.muted === "1";
          video.muted = isMuted;
          video.defaultMuted = isMuted;
          if (isMuted) {
            video.setAttribute("muted", "");
          }
          video.setAttribute("autoplay", "");
          video.setAttribute("playsinline", "");
          video.setAttribute("webkit-playsinline", "");
          video.setAttribute("loop", "");
          const playPromise = video.play();
          if (playPromise && typeof playPromise.catch === "function") {
            playPromise.catch(() => {});
          }
        }
      } else {
        const video = block.querySelector(":scope > video.vbbVideoPlayer");
        if (video) video.pause();
      }
    });
  }, {
    threshold: 0.2
  });
  blocks.forEach(block => observer.observe(block));
};
const debounce = (fn, delay) => {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), delay);
  };
};
const isElementInViewport = el => {
  const rect = el.getBoundingClientRect();
  return rect.bottom > 0 && rect.right > 0 && rect.top < (window.innerHeight || document.documentElement.clientHeight) && rect.left < (window.innerWidth || document.documentElement.clientWidth);
};
window.addEventListener("load", initVideoBackgrounds);
window.addEventListener("resize", debounce(() => {
  const blocks = document.querySelectorAll(".wp-block-vbb-video-bg");
  blocks.forEach(block => {
    if (isElementInViewport(block)) applyResponsiveSources(block);
  });
}, 200));
})();

/******/ })()
;
//# sourceMappingURL=view.js.map