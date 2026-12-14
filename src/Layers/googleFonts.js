import { setGoogleFonts, isGoogleFontsOn } from '../../../bpl-tools/utils/googleFonts';

/**
 * Google Fonts follow the "Load Google Fonts" setting (Video Background > Help and Demos > Settings),
 * which is off unless an administrator turned it on (WordPress.org guideline 7). A site that already
 * showed a Google font in a layer before the setting existed starts with it on (see includes/Layers.php,
 * maybeAddGoogleFontsOption), so its pages look the same after the update.
 *
 * includes/Layers.php prints window.videoBackgroundBlockGoogleFonts before the editor script ({ enabled, settingsUrl }).
 * Where it is missing, Google Fonts stay off. While off, loadEditorFont() adds no fonts.googleapis.com link and the
 * bpl-tools Typography shows a note instead of the "Load Google Font" toggle; the chosen font-family is still applied.
 *
 * src/index.js imports this file before the layer code.
 */
const { enabled = false, settingsUrl = '' } = ('undefined' !== typeof window && window.videoBackgroundBlockGoogleFonts) || {};

setGoogleFonts({
	enabled: true === enabled,
	settingsUrl: 'string' === typeof settingsUrl ? settingsUrl : ''
});

export { isGoogleFontsOn };
