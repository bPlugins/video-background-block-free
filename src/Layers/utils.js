/** Shared helpers for the layer system (editor and frontend). */

/** Effect names become class names, so only plain identifiers are accepted. */
export const isEffectName = value => 'string' === typeof value && /^[A-Za-z][A-Za-z0-9]{0,40}$/.test(value);

/** Only safe link protocols and relative URLs; anything else becomes '#'. */
export const sanitizeHref = url => {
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
export const cssColor = value => {
	if ('string' !== typeof value) return value;

	return value.replace(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*(?:,\s*([\d.]+)(%?)\s*)?\)/gi, (match, r, g, b, a, pct) => {
		const alpha = undefined === a ? 1 : Math.max(0, Math.min(1, parseFloat(a) / (pct ? 100 : 1)));
		return `#${hex2(+r)}${hex2(+g)}${hex2(+b)}${1 === alpha ? '' : hex2(alpha * 255)}`;
	});
};

/** Google Fonts stylesheet URLs for a Typography value: the family (regular) plus the chosen weight/italic,
 * each as its own URL so a variant the font lacks cannot break the others. PHP twin: VBB\Layers::fontUrls(). */
export const fontUrls = typo => {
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
export const num = value => {
	if ('' === value || null === value || undefined === value) return undefined;
	const n = Number(value);
	return Number.isFinite(n) ? n : undefined;
};

/** The premium flag injected by index.php before the editor script. */
export const isPremiumActive = () => {
	// eslint-disable-next-line no-undef
	return 'undefined' !== typeof vbbpipecheck && Boolean(vbbpipecheck);
};
