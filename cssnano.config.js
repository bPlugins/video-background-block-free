// cssnano settings for the production build (@wordpress/scripts picks this file up).
// Same as the wp-scripts default (default preset, all comments removed), except that gradients are kept as written:
// minifyGradients rewrites colour-stop positions (e.g. "0, … 1px, transparent 1px" to "…, transparent 0"),
// which renders the same but changes the computed style of the overlay noise and lines that old pages show.
module.exports = {
	preset: [
		'default',
		{
			discardComments: { removeAll: true },
			minifyGradients: false,
		},
	],
};
