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
import { isEffectName, sanitizeHref } from './utils';

const SECTION = '.wp-block-vbb-video-bg';
const ANIMATED = 'animate__animated';
const READY = 'vbb-anim-ready';
const PENDING = 'vbb-anim-pending';
const AGAIN = 'vbb-anim-again';

const prefersReducedMotion = () => Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

/** Layers that belong to this section, not to a Video Background section nested inside it. */
const ownLayers = (section, selector) => [...section.querySelectorAll(selector)].filter(el => el.closest(SECTION) === section);

const removeAnimationClasses = el => {
	[...el.classList]
		.filter(name => ANIMATED === name || name.startsWith('animate__'))
		.forEach(name => el.classList.remove(name));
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
		acceptNode: node => (node.parentElement?.closest('svg, script, style, .vbb-word') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT)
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
	if (!isEffectName(loop)) return;
	el.classList.add(ANIMATED, 'vbb-loop', `animate__${loop}`);
};

/** One run of the entry animation; `onEnd` fires when the element (or every word) has finished. */
const runEntry = (el, onEnd) => {
	const effect = el.dataset.vbbEntry;
	if (!isEffectName(effect)) return;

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
		acceptNode: node => (node.parentElement?.closest('svg') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT)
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
		const href = sanitizeHref(el.dataset.vbbClickUrl);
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
			document.querySelector(el.dataset.vbbClickSelector)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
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

	section._vbbLayers = { entries, counts };
	observer.observe(section);
};

const onIntersect = changes => {
	changes.forEach(({ target: section, isIntersecting }) => {
		const { entries = [], counts = [] } = section._vbbLayers || {};

		if (isIntersecting) {
			entries.forEach(playEntry);
			counts.forEach(runCount);
			return;
		}

		// Leaving: only 'every' layers reset, so they can play again next time.
		entries.filter(el => 'every' === el.dataset.vbbPlay).forEach(armLayer);
	});
};

export const initLayers = () => {
	const sections = document.querySelectorAll(SECTION);
	if (!sections.length) return;

	if (!('IntersectionObserver' in window)) {
		// Without the observer nothing is ever hidden, so content simply shows.
		return;
	}

	const observer = new IntersectionObserver(onIntersect, { threshold: 0, rootMargin: '0px 0px -10% 0px' });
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
