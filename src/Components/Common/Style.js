import { getBackgroundCSS, getSpaceCSS } from '../../../../bpl-tools/utils/getCSS';

// Mirrors the sanitizers in includes/GetCSS.php: a valid value is returned unchanged, otherwise the fallback.
const isEmpty = v => v === '' || v === null || v === undefined;
const sanitizeValue = (v, d) => isEmpty(v) ? v : (('string' === typeof v || 'number' === typeof v) && /^[a-z0-9#%.,\s()+\-*/_!]+$/i.test(String(v)) && !/(url|expression)\s*\(/i.test(String(v)) && String(v).split('(').length === String(v).split(')').length) ? v : d;
const sanitizeColor = (v, d) => { const s = sanitizeValue(v, d); return isEmpty(s) || /^(#[0-9a-f]{3,8}|[a-z]+|[a-z-]+\(.*\))$/is.test(String(s)) ? s : d; };
const sanitizeLength = (v, d) => { const s = sanitizeValue(v, d); return isEmpty(s) || /^(-?(\d+|\d*\.\d+)(px|em|rem|%|vh|vw|vmin|vmax|svh|lvh|dvh|svw|lvw|dvw|ch|ex|pt|pc|cm|mm|in|q)?|auto|none|inherit|initial|unset|revert|fit-content|min-content|max-content|(calc|min|max|clamp|var)\(.*\))$/is.test(String(s)) ? s : d; };
const sanitizeKeyword = (v, d) => isEmpty(v) || ('string' === typeof v && /^[a-z-]+$/i.test(v)) ? v : d;
const sanitizeUrl = v => isEmpty(v) || ('string' === typeof v && !/[\s()'"\\<>{}]/.test(v) && (!/^[a-z][a-z0-9+.-]*:/i.test(v) || /^https?:/i.test(v))) ? v : '';
const sanitizeSpace = space => space && 'object' === typeof space ? { ...space, ...Object.fromEntries(['vertical', 'horizontal', 'top', 'right', 'bottom', 'left'].map(k => [k, sanitizeLength(space[k], undefined)])) } : space;
// Same fallbacks as GetCSS::getBackgroundCSS(): a missing or invalid colour becomes #000000b3 (the site shows that, so the editor must too).
const sanitizeBg = bg => bg && 'object' === typeof bg ? { ...bg, color: sanitizeColor(bg.color ?? '#000000b3', '#000000b3'), gradient: sanitizeColor(bg.gradient, undefined), overlayColor: sanitizeColor(bg.overlayColor, undefined), position: sanitizeValue(bg.position, undefined), size: sanitizeValue(bg.size, undefined), repeat: sanitizeValue(bg.repeat, undefined), attachment: sanitizeValue(bg.attachment, undefined) } : bg;

const Style = ({ attributes, id }) => {
	let {
		verticalAlign,
		textAlign,
		bgOverlay,
		minHeight,
		minHeightTablet,
		minHeightMobile,
		padding,
		paddingTablet,
		paddingMobile,
		videoFit,
		focusPoint,
		posterSources,
		poster,
		posterOptions
	} = attributes;
	let {
		overlayOpacity,
		overlayBlendMode,
		overlayPattern,
		overlayPatternOpacity,
		overlayAnimate,
		overlayNoise,
		overlayVignette
	} = attributes;

	verticalAlign = sanitizeKeyword(verticalAlign, 'center');
	textAlign = sanitizeKeyword(textAlign, 'center');
	// Side margins that line a layer "Fit to Content" block up with the text alignment (src/Layers/style.scss).
	const [fitMl, fitMr] = { left: ['0', 'auto'], right: ['auto', '0'] }[textAlign] || ['auto', 'auto'];
	bgOverlay = sanitizeBg(bgOverlay);
	minHeight = sanitizeLength(minHeight, '700px');
	minHeightTablet = sanitizeLength(minHeightTablet, minHeight);
	minHeightMobile = sanitizeLength(minHeightMobile, minHeightTablet || minHeight);
	padding = sanitizeSpace(padding);
	paddingTablet = sanitizeSpace(paddingTablet);
	paddingMobile = sanitizeSpace(paddingMobile);
	videoFit = sanitizeKeyword(videoFit, 'cover');
	overlayOpacity = sanitizeLength(overlayOpacity, 1);
	overlayBlendMode = sanitizeKeyword(overlayBlendMode, 'normal');
	overlayPatternOpacity = sanitizeLength(overlayPatternOpacity, 0.2);

	const mainSl = `#${id}`;
	const posterDesktop = sanitizeUrl(posterSources?.desktop?.url || poster?.url || '');
	const posterTablet = sanitizeUrl(posterSources?.tablet?.url || '');
	const posterMobile = sanitizeUrl(posterSources?.mobile?.url || '');

	const hasSpaceValue = space => {
		if (!space) return false;
		const { vertical, horizontal, top, right, bottom, left } = space;
		return !!(vertical || horizontal || top || right || bottom || left);
	};

	const resolveSpace = (space, fallback) => (hasSpaceValue(space) ? space : fallback);
	const resolvedTabletPadding = resolveSpace(paddingTablet, padding);
	// Mobile falls back to tablet, then desktop (same as render.php).
	const resolvedMobilePadding = resolveSpace(paddingMobile, resolvedTabletPadding);
	const resolvedMinHeightTablet = minHeightTablet || minHeight;
	const resolvedMinHeightMobile = minHeightMobile || resolvedMinHeightTablet;

	const posterBlur = posterOptions?.blur ? `${sanitizeLength(posterOptions?.blurAmount ?? 12, 12)}px` : '0px';
	const posterDisplay = posterOptions?.show === false ? 'none' : 'block';
	const posterColor = sanitizeColor(posterOptions?.dominantColor || '#000000', '#000000');
	const focusX = sanitizeLength(focusPoint?.x ?? 50, 50);
	const focusY = sanitizeLength(focusPoint?.y ?? 50, 50);
	const pattern = overlayPattern || 'none';
	const patternCss = pattern === 'dots'
		? 'radial-gradient(rgba(255,255,255,0.35) 1px, transparent 1px)'
		: pattern === 'grid'
			? 'linear-gradient(rgba(255,255,255,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.25) 1px, transparent 1px)'
			: pattern === 'diagonal'
				? 'repeating-linear-gradient(45deg, rgba(255,255,255,0.25) 0, rgba(255,255,255,0.25) 1px, transparent 1px, transparent 8px)'
				: 'none';


	return <style dangerouslySetInnerHTML={{
		__html: `
		${mainSl}{
			min-height: ${minHeight};
			--vbb-video-fit: ${videoFit || 'cover'};
			--vbb-overlay-opacity: ${overlayOpacity ?? 1};
			--vbb-overlay-blend: ${overlayBlendMode || 'normal'};
			--vbb-overlay-pattern: ${patternCss};
			--vbb-overlay-pattern-opacity: ${overlayPatternOpacity ?? 0.2};
			--vbb-overlay-noise: ${overlayNoise ? 1 : 0};
			--vbb-overlay-vignette: ${overlayVignette ? 1 : 0};
			--vbb-overlay-float: ${overlayAnimate ? 'vbbOverlayFloat 16s linear infinite' : 'none'};
			--vbb-overlay-pulse: ${overlayAnimate ? 'vbbOverlayPulse 12s ease-in-out infinite' : 'none'};
		}
		${mainSl} .vbbPosterLayer{
			display: ${posterDisplay};
			background-image: url(${posterDesktop});
			background-color: var(--vbb-poster-color, ${posterColor});
			background-position: ${focusX}% ${focusY}%;
			filter: blur(${posterBlur});
		}
		${mainSl} .vbbVideoPlayer{
			object-fit: ${videoFit || 'cover'};
			object-position: ${focusX}% ${focusY}%;
		}
		${mainSl} .vbbVideoContent{
			justify-content: ${verticalAlign};
			text-align: ${textAlign};
			--vbb-fit-ml: ${fitMl};
			--vbb-fit-mr: ${fitMr};
			min-height: ${minHeight};
			padding: ${getSpaceCSS(padding)};
		}
		${mainSl} .vbbVideoOverlay{
			${getBackgroundCSS(bgOverlay)}
		}
		@media (max-width: 1024px){
			${mainSl}{
				min-height: ${resolvedMinHeightTablet};
			}
			${mainSl} .vbbVideoContent{
				min-height: ${resolvedMinHeightTablet};
				padding: ${getSpaceCSS(resolvedTabletPadding)};
			}
			${mainSl} .vbbPosterLayer{
				background-image: url(${posterTablet || posterDesktop});
			}
		}
		@media (max-width: 767px){
			${mainSl}{
				min-height: ${resolvedMinHeightMobile};
			}
			${mainSl} .vbbVideoContent{
				min-height: ${resolvedMinHeightMobile};
				padding: ${getSpaceCSS(resolvedMobilePadding)};
			}
			${mainSl} .vbbPosterLayer{
				background-image: url(${posterMobile || posterTablet || posterDesktop});
			}
		}
		`.replace(/\s+/g, ' ')
	}} />
}
export default Style;
