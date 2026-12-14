import { addFilter } from '@wordpress/hooks';
import { canCarryLayer } from './allowedLayerBlocks';

/**
 * Adds `vbbLayer` to every block type. Empty by default, so every existing block (inside or outside
 * a Video Background section) saves exactly what it did before. PHP twin: VideoBackgroundBlock\Layers::addAttribute()
 * (for core blocks WordPress has usually merged the PHP attribute in already, before this filter runs).
 *
 * Also appends one deprecation per block type with a static save: the same save, but marked
 * `supports.vbbLegacyColors` so layerSaveProps.js rebuilds the layer markup as the first build saved it
 * (hover colours as rgba() instead of hex). WordPress only tries it when a block fails validation,
 * then upgrades the block to the current markup on the next save. Never remove it once shipped.
 *
 * WordPress also runs this filter on every deprecation entry (and keeps only its standard keys), so
 * the attribute is added there too, which lets older core deprecations parse blocks that carry a layer.
 */
addFilter('blocks.registerBlockType', 'vbb/layer-attributes', (settings, name) => {
	if (!canCarryLayer(name)) {
		return settings;
	}

	const attributes = settings?.attributes?.vbbLayer
		? settings.attributes
		: { ...settings.attributes, vbbLayer: { type: 'object', default: {} } };

	const next = attributes === settings.attributes ? { ...settings } : { ...settings, attributes };

	const deprecated = Array.isArray(settings.deprecated) ? settings.deprecated : [];
	const hasLegacy = deprecated.some(entry => entry?.supports?.vbbLegacyColors);

	if ('function' === typeof settings.save && !hasLegacy) {
		next.deprecated = [
			...deprecated,
			{
				attributes,
				// WordPress keeps only standard keys on a deprecation, so the marker rides inside `supports`.
				supports: { ...(settings.supports || {}), vbbLegacyColors: true },
				save: settings.save
			}
		];
	}

	return next;
});
