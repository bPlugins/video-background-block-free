import { cssColor, isEffectName, num, sanitizeHref } from './utils';

/** Nothing set on this layer, so its block must save exactly what it always did. */
export const isEmptyLayer = layer => !layer || 'object' !== typeof layer || 0 === Object.keys(layer).length;

/** A CSS length the position controls may write ("20px", "-5%", "3rem"); anything else is dropped. */
const cssLength = value => {
	if ('number' === typeof value && Number.isFinite(value)) return `${value}px`;
	if ('string' !== typeof value) return '';
	const v = value.trim();
	return /^-?\d*\.?\d+(px|%|em|rem|vw|vh)?$/.test(v) ? (/[a-z%]$/.test(v) ? v : `${v}px`) : '';
};

const withUnit = size => ('number' === typeof size ? `${size}px` : cssLength(size || ''));

const isFontFamily = value => 'string' === typeof value && /^[A-Za-z][A-Za-z0-9 -]{0,50}$/.test(value);

/**
 * The class, inline style and data attributes one layer's settings come to.
 *
 * Used by both `blocks.getSaveContent.extraProps` (what is written into post_content) and
 * `editor.BlockListBlock` (what the canvas shows), so the editor and the site cannot drift.
 *
 * Must stay a PURE function of `layer`: extraProps runs again during block validation on every
 * editor load, and output that differs from what was saved marks the block invalid.
 * Defaults emit nothing, so an untouched block keeps byte-identical markup.
 *
 * `legacyColors` reproduces markup saved before hover colours were converted to hex (rgba() kept);
 * only the deprecation in layerAttributes.js uses it, so such blocks still validate.
 */
export const buildLayerProps = (layer, { legacyColors = false } = {}) => {
	if (isEmptyLayer(layer)) {
		return { className: '', style: {}, dataAttrs: {} };
	}

	const { entry = {}, loop = {}, words = {}, count = {}, hover = {}, click = {}, visibility = {}, typo = {}, position = {}, fitContent } = layer;

	const classNames = ['vbb-layer'];
	const style = {};
	const dataAttrs = {};

	if (fitContent) {
		classNames.push('vbb-fit-content');
	}

	// Entry animation, played by Layers/runtime.js when the section scrolls into view.
	const hasEntry = isEffectName(entry.effect);

	if (hasEntry) {
		dataAttrs['data-vbb-entry'] = entry.effect;

		const duration = num(entry.duration);
		const delay = num(entry.delay);
		const distance = num(entry.distance);

		if (duration) style['--vbb-anim-duration'] = `${duration}s`;
		if (delay) style['--vbb-anim-delay'] = `${delay}s`;
		if (distance) style['--vbb-anim-distance'] = `${distance}px`;

		// 'once' is the default and is not written.
		if ('every' === entry.play || 'repeat' === entry.play) {
			dataAttrs['data-vbb-play'] = entry.play;
		}

		if ('repeat' === entry.play) {
			const repeat = num(entry.repeat);
			const gap = num(entry.gap);

			// 0 (or unset) means forever, which is the runtime default.
			if (repeat && repeat > 0) dataAttrs['data-vbb-repeat'] = String(Math.round(repeat));
			if (gap) dataAttrs['data-vbb-repeat-gap'] = String(gap);
		}
	}

	// Loop animation.
	if (isEffectName(loop.effect)) {
		const speed = num(loop.speed);
		const loopCount = num(loop.count);

		if (speed) style['--vbb-loop-duration'] = `${speed}s`;
		if (loopCount && loopCount > 0) style['--vbb-loop-count'] = String(Math.round(loopCount));

		if (hasEntry) {
			// Both need `animation-name` on the same element, so the runtime starts the loop once the entry ends.
			dataAttrs['data-vbb-loop'] = loop.effect;
		} else {
			// Nothing to wait for: pure CSS, which also works where the script never runs.
			classNames.push('animate__animated', 'vbb-loop', `animate__${loop.effect}`);
		}
	}

	// Word by word: only a class + the spacing are saved. The runtime splits the words into spans on the
	// frontend, so the block's own text is never changed (spans saved into the HTML would be read back as
	// part of the text on the next editor load and get stuck there).
	if (hasEntry && words.enabled) {
		classNames.push('vbb-words');

		const offset = num(words.offset);
		if (offset) style['--vbb-word-offset'] = `${offset}s`;
	}

	// Number counter. The class is what the runtime keys on; the end figure stays in the text.
	if (count.enabled) {
		classNames.push('vbb-count');

		const duration = num(count.duration);
		const delay = num(count.delay);

		if (duration) dataAttrs['data-vbb-count-duration'] = String(duration);
		if (delay) dataAttrs['data-vbb-count-delay'] = String(delay);
		// Written even when empty: empty means "no prefix", absent means "read it from the text".
		if (undefined !== count.prefix) dataAttrs['data-vbb-count-prefix'] = String(count.prefix);
		if (undefined !== count.suffix) dataAttrs['data-vbb-count-suffix'] = String(count.suffix);

		if (count.ring?.enabled) {
			classNames.push('vbb-count-ring');

			const { value, size, thickness, color, trackColor } = count.ring;

			if (undefined !== value && '' !== value && undefined !== num(value)) dataAttrs['data-vbb-ring-value'] = String(num(value));
			if (num(size)) dataAttrs['data-vbb-ring-size'] = String(num(size));
			if (num(thickness)) dataAttrs['data-vbb-ring-thickness'] = String(num(thickness));
			if (color) dataAttrs['data-vbb-ring-color'] = String(color);
			if (trackColor) dataAttrs['data-vbb-ring-track'] = String(trackColor);
		}
	}

	// Hover: plain CSS transitions; these carry only the numbers.
	if (['scale', 'lift', 'fade'].includes(hover.effect)) {
		classNames.push(`vbb-hover--${hover.effect}`);

		const amount = num(hover.amount);
		if (undefined !== amount) style['--vbb-hover-amount'] = String(amount);
	}

	if (hover.colorOn) {
		const { color, bgType, bg, gradient } = hover.colors || {};
		const isGradient = 'gradient' === bgType;
		const background = isGradient ? gradient : bg;

		if (color) {
			style['--vbb-hover-color'] = legacyColors ? String(color) : cssColor(String(color));
			classNames.push('vbb-hover--has-color');
		}

		if (background) {
			style[isGradient ? '--vbb-hover-bg-image' : '--vbb-hover-bg'] = legacyColors ? String(background) : cssColor(String(background));
			classNames.push('vbb-hover--has-bg');
		}

		if (color || background) classNames.push('vbb-hover--colour');
	}

	const hoverSpeed = num(hover.speed);
	if (hoverSpeed && (hover.effect || hover.colorOn)) {
		style['--vbb-hover-speed'] = `${hoverSpeed}s`;
	}

	// Click action, handled by one delegated listener in the runtime.
	if ('url' === click.action || 'scroll' === click.action) {
		classNames.push('vbb-click');
		dataAttrs['data-vbb-click'] = click.action;

		if ('url' === click.action && click.url) {
			dataAttrs['data-vbb-click-url'] = sanitizeHref(click.url);
			if (click.newTab) dataAttrs['data-vbb-click-newtab'] = 'true';
		}

		if ('scroll' === click.action && click.selector) {
			dataAttrs['data-vbb-click-selector'] = String(click.selector);
		}
	}

	// Position: absolute inside the section, per device. Breakpoints are VBB's (1024 / 767).
	if (position.absolute) {
		classNames.push('vbb-pos-abs');

		[['desktop', ''], ['tablet', '-t'], ['mobile', '-m']].forEach(([device, suffix]) => {
			const x = cssLength(position[device]?.x);
			const y = cssLength(position[device]?.y);

			if (x) style[`--vbb-pos-x${suffix}`] = x;
			if (y) style[`--vbb-pos-y${suffix}`] = y;
		});

		const z = num(position.z);
		if (undefined !== z) style['--vbb-pos-z'] = String(Math.round(z));
	}

	// Responsive: hide written only when true, "still" only when explicitly false.
	const { hideOn = {}, stillOn = {} } = visibility;

	['desktop', 'tablet', 'mobile'].forEach(device => {
		if (hideOn[device]) classNames.push(`vbb-hide-${device}`);
		if (false === stillOn[device]) classNames.push(`vbb-still-${device}`);
	});

	// Typography as inline style (a layer has no selector of its own); smaller screens via custom properties.
	const { fontFamily, fontCategory = 'sans-serif', fontWeight, fontSize, fontStyle, textTransform, textDecoration, lineHeight, letterSpace } = typo;

	if (isFontFamily(fontFamily) && 'Default' !== fontFamily) {
		style.fontFamily = `'${fontFamily}', ${/^[a-z-]{1,20}$/.test(fontCategory) ? fontCategory : 'sans-serif'}`;
	}

	if (fontWeight) style.fontWeight = String(fontWeight);
	if (fontStyle) style.fontStyle = String(fontStyle);
	if (textTransform) style.textTransform = String(textTransform);
	if (textDecoration) style.textDecoration = String(textDecoration);
	if (lineHeight) style.lineHeight = String(lineHeight);
	if (letterSpace) style.letterSpacing = withUnit(letterSpace) || String(letterSpace);

	const sizes = 'object' === typeof fontSize && null !== fontSize ? fontSize : { desktop: fontSize };

	if (withUnit(sizes.desktop)) style.fontSize = withUnit(sizes.desktop);
	if (withUnit(sizes.tablet)) style['--vbb-font-size-tablet'] = withUnit(sizes.tablet);
	if (withUnit(sizes.mobile)) style['--vbb-font-size-mobile'] = withUnit(sizes.mobile);

	if (style['--vbb-font-size-tablet'] || style['--vbb-font-size-mobile']) {
		classNames.push('vbb-layer-typo');
	}

	return { className: classNames.join(' '), style, dataAttrs };
};
