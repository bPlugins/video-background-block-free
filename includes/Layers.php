<?php
namespace VBB; // phpcs:ignore WordPress.NamingConventions.PrefixAllGlobals.NonPrefixedNamespaceFound -- VBB is this plugin's prefix (vbb/video-bg); the Pro plugin and saved sites rely on it.

if ( ! defined( 'ABSPATH' ) ) { exit; }

/**
 * Server side of the layer system (src/Layers): blocks inside a Video Background section can carry
 * a `vbbLayer` attribute with animation, typography, hover/click, position and responsive settings.
 *
 * The settings are written into each block's saved HTML by the editor (classes, data-*, inline
 * custom properties), so PHP only has to (1) register the attribute and (2) load Google fonts.
 */
class Layers {
	/** Mirrors LAYER_INCAPABLE_BLOCKS in src/Layers/allowedLayerBlocks.js — keep in sync. */
	const INCAPABLE_BLOCKS = [ 'vbb/video-bg', 'core/shortcode', 'core/html', 'core/freeform', 'core/missing' ];

	/** "Load Google Fonts" setting (dashboard → Settings). 1 = fonts chosen in a layer's Typography load from Google. */
	const GOOGLE_FONTS_OPTION = 'video_background_block_google_fonts';

	public static function init() {
		add_filter( 'register_block_type_args', [ __CLASS__, 'addAttribute' ], 10, 2 );

		// Google Fonts setting (off by default): first value, dashboard toggle, and the flag for the editor script
		add_action( 'init', [ __CLASS__, 'maybeAddGoogleFontsOption' ], 5 );
		add_action( 'wp_ajax_video_background_block_save_google_fonts', [ __CLASS__, 'saveGoogleFonts' ] );
		add_action( 'enqueue_block_editor_assets', [ __CLASS__, 'printEditorGoogleFonts' ] );
	}

	/** Whether fonts chosen in a layer's Typography load from Google (fonts.googleapis.com). Off unless an administrator turned it on. */
	public static function googleFonts() {
		return (bool) get_option( self::GOOGLE_FONTS_OPTION, false );
	}

	/**
	 * Runs until the option exists, i.e. once per site. A new site starts with Google Fonts off.
	 * A site that used this plugin before the setting existed and already shows a Google font in a layer keeps it on,
	 * so its pages look the same after the update. The setting can be changed in the dashboard's Settings.
	 */
	public static function maybeAddGoogleFontsOption() {
		if ( null !== get_option( self::GOOGLE_FONTS_OPTION, null ) ) {
			return;
		}

		add_option( self::GOOGLE_FONTS_OPTION, self::siteShowsGoogleFont() ? 1 : 0 );
	}

	/** True when a saved section (post, page, Shortcode, pattern, template or block widget) loads a Google font for a layer. */
	private static function siteShowsGoogleFont() {
		global $wpdb;

		// One-time scan for the first value of the setting; only IDs of posts that contain the block are read.
		// phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching
		$ids = $wpdb->get_col( $wpdb->prepare( "SELECT ID FROM {$wpdb->posts} WHERE post_type <> 'revision' AND post_status NOT IN ('trash', 'auto-draft') AND post_content LIKE %s", '%' . $wpdb->esc_like( '<!-- wp:vbb/video-bg' ) . '%' ) );

		foreach ( $ids as $id ) {
			$post = get_post( $id );
			if ( $post && self::blocksShowGoogleFont( parse_blocks( $post->post_content ) ) ) {
				return true;
			}
		}

		foreach ( (array) get_option( 'widget_block', [] ) as $widget ) {
			if ( is_array( $widget ) && ! empty( $widget['content'] ) && is_string( $widget['content'] ) && self::blocksShowGoogleFont( parse_blocks( $widget['content'] ) ) ) {
				return true;
			}
		}

		return false;
	}

	/** Same test as enqueueFonts(): a block inside a section whose layer Typography gives at least one Google Fonts URL. */
	private static function blocksShowGoogleFont( $blocks ) {
		foreach ( (array) $blocks as $block ) {
			if ( isset( $block['blockName'] ) && 'vbb/video-bg' === $block['blockName'] && ! empty( $block['innerBlocks'] ) ) {
				$urls = [];
				self::collectFonts( $block['innerBlocks'], $urls );
				if ( $urls ) {
					return true;
				}
			}

			if ( ! empty( $block['innerBlocks'] ) && self::blocksShowGoogleFont( $block['innerBlocks'] ) ) {
				return true;
			}
		}

		return false;
	}

	/** Editor flag, printed before the block's editor script. The settings URL only for users who can change the setting. */
	public static function printEditorGoogleFonts() {
		$enabled = self::googleFonts();

		wp_add_inline_script( 'vbb-video-bg-editor-script', 'window.videoBackgroundBlockGoogleFonts = ' . wp_json_encode( [
			'enabled'     => $enabled,
			'settingsUrl' => ! $enabled && current_user_can( 'manage_options' ) ? admin_url( 'admin.php?page=video-background-block-dashboard#/settings' ) : '',
		] ) . ';', 'before' );
	}

	/** Saves the dashboard "Load Google Fonts" toggle: reads $_POST['nonce'] and $_POST['enabled']. */
	public static function saveGoogleFonts() {
		$nonce = sanitize_text_field( wp_unslash( $_POST['nonce'] ?? '' ) );

		if ( ! wp_verify_nonce( $nonce, 'video_background_block_save_google_fonts' ) ) {
			wp_send_json_error( [ 'message' => __( 'Invalid security token.', 'video-background-block' ) ], 403 );
		}

		if ( ! current_user_can( 'manage_options' ) ) {
			wp_send_json_error( [ 'message' => __( 'You do not have permission to perform this action.', 'video-background-block' ) ], 403 );
		}

		$raw_enabled = isset( $_POST['enabled'] ) ? sanitize_text_field( wp_unslash( $_POST['enabled'] ) ) : '';
		$enabled     = ( 'true' === $raw_enabled || '1' === $raw_enabled );

		update_option( self::GOOGLE_FONTS_OPTION, $enabled ? 1 : 0 );

		wp_send_json_success( [
			'enabled' => $enabled,
			'message' => $enabled
				? __( 'Google Fonts are on. Fonts chosen in a layer now load from Google.', 'video-background-block' )
				: __( 'Google Fonts are off. Nothing is loaded from Google.', 'video-background-block' ),
		] );
	}

	/** Same attribute the editor adds in src/Layers/layerAttributes.js, so REST and dynamic blocks accept it. */
	public static function addAttribute( $args, $name ) {
		if ( in_array( $name, self::INCAPABLE_BLOCKS, true ) ) {
			return $args;
		}

		if ( ! isset( $args['attributes'] ) || ! is_array( $args['attributes'] ) ) {
			$args['attributes'] = [];
		}

		if ( ! isset( $args['attributes']['vbbLayer'] ) ) {
			$args['attributes']['vbbLayer'] = [
				'type'    => 'object',
				'default' => [],
			];
		}

		return $args;
	}

	/**
	 * Inner content of a section, just before render.php passes it through wp_kses_post().
	 * Blocks saved by the first build of the layer system kept hover colours as rgb()/rgba(), which kses
	 * strips from inline styles; they are turned into hex here (only inside --vbb-hover-* declarations), so
	 * those pages look right without being re-saved. Content without such values is returned untouched.
	 */
	public static function prepareContent( $content ) {
		if ( ! is_string( $content ) || false === strpos( $content, '--vbb-hover-' ) || false === stripos( $content, 'rgb' ) ) {
			return $content;
		}

		return preg_replace_callback(
			'/(--vbb-hover-(?:color|bg|bg-image)\s*:\s*)([^;"\']+)/i',
			function ( $m ) {
				return $m[1] . self::hexColors( $m[2] );
			},
			$content
		);
	}

	/** rgb()/rgba() → #rrggbb / #rrggbbaa inside a CSS value. Twin of cssColor() in src/Layers/utils.js. */
	public static function hexColors( $value ) {
		return preg_replace_callback(
			'/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*(?:,\s*([\d.]+)(%?)\s*)?\)/i',
			function ( $m ) {
				$hex   = function ( $n ) {
					return str_pad( dechex( (int) max( 0, min( 255, round( (float) $n ) ) ) ), 2, '0', STR_PAD_LEFT );
				};
				$alpha = isset( $m[4] ) && '' !== $m[4] ? max( 0, min( 1, (float) $m[4] / ( empty( $m[5] ) ? 1 : 100 ) ) ) : 1;
				return '#' . $hex( $m[1] ) . $hex( $m[2] ) . $hex( $m[3] ) . ( 1.0 === (float) $alpha ? '' : $hex( $alpha * 255 ) );
			},
			$value
		);
	}

	/** Enqueues the Google fonts chosen in the Typography panel of any block inside this section (only while Google Fonts are on). */
	public static function enqueueFonts( $block ) {
		if ( ! self::googleFonts() || ! ( $block instanceof \WP_Block ) || empty( $block->parsed_block['innerBlocks'] ) ) {
			return;
		}

		$urls = [];
		self::collectFonts( $block->parsed_block['innerBlocks'], $urls );

		foreach ( array_unique( $urls ) as $url ) {
			// One handle per URL, so a weight the font lacks fails alone and never blocks the regular face.
			$handle = 'vbb-font-' . sanitize_title( preg_replace( '/^.*family=|&display=swap$/', '', $url ) );

			if ( ! wp_style_is( $handle, 'registered' ) ) {
				// phpcs:ignore WordPress.WP.EnqueuedResourceParameters.MissingVersion -- Google Fonts URL: a ?ver= query is not needed and Google versions the files itself.
				wp_register_style( $handle, $url, [], null );
			}

			wp_enqueue_style( $handle );
		}
	}

	/**
	 * Google Fonts URLs for one Typography value: the family (regular) plus the chosen weight / italic.
	 * Twin of fontUrls() in src/Layers/utils.js — keep in sync. Nothing when "Load Google Font" is off.
	 */
	public static function fontUrls( $typo ) {
		$family = is_array( $typo ) ? ( $typo['fontFamily'] ?? '' ) : '';

		if ( ! is_string( $family ) || 'Default' === $family || ( isset( $typo['isUploadFont'] ) && false === $typo['isUploadFont'] ) || ! preg_match( '/^[A-Za-z][A-Za-z0-9 \-]{0,50}$/', $family ) ) {
			return [];
		}

		$name    = str_replace( ' ', '+', $family );
		$variant = (string) ( $typo['fontVariant'] ?? ( $typo['fontWeight'] ?? 400 ) );
		$weight  = min( 900, max( 100, (int) $variant ?: 400 ) );
		$italic  = ( '' !== $variant && 'i' === substr( $variant, -1 ) ) || ( isset( $typo['fontStyle'] ) && 'italic' === $typo['fontStyle'] );

		$urls = [ 'https://fonts.googleapis.com/css2?family=' . $name . '&display=swap' ];
		if ( 400 !== $weight ) {
			$urls[] = 'https://fonts.googleapis.com/css2?family=' . $name . ':wght@' . $weight . '&display=swap';
		}
		if ( $italic ) {
			$urls[] = 'https://fonts.googleapis.com/css2?family=' . $name . ':ital,wght@1,' . $weight . '&display=swap';
		}

		return $urls;
	}

	private static function collectFonts( $blocks, &$urls ) {
		foreach ( (array) $blocks as $inner ) {
			$typo = $inner['attrs']['vbbLayer']['typo'] ?? null;

			if ( is_array( $typo ) ) {
				foreach ( self::fontUrls( $typo ) as $url ) {
					$urls[] = $url;
				}
			}

			if ( ! empty( $inner['innerBlocks'] ) ) {
				self::collectFonts( $inner['innerBlocks'], $urls );
			}
		}
	}
}

Layers::init();
