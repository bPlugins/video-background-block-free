<?php
/**
 * Plugin Name: Video Background Block
 * Description: Use video as background in section.
 * Version: 3.0.2
 * Requires at least: 6.5
 * Requires PHP:      7.4
 * Author: bPlugins
 * Author URI: https://bplugins.com
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain: video-background-block
 */

// ABS PATH
if ( ! defined( 'ABSPATH' ) ) { exit; }

// When Video Background Block Pro is active it replaces this free plugin, so the free code does not load.
// Every name declared here carries the full plugin prefix (VIDEO_BACKGROUND_BLOCK_* constants, the VideoBackgroundBlock
// namespace, Video_Background_Block_* classes), so none of them clashes with Pro's own (VBB_*) names while Pro is
// being activated next to this plugin.
if ( ! ( in_array( 'video-background-block-pro/index.php', (array) get_option( 'active_plugins', [] ), true ) || ( is_multisite() && array_key_exists( 'video-background-block-pro/index.php', (array) get_site_option( 'active_sitewide_plugins', [] ) ) ) ) ) {

	// Constant
	define( 'VIDEO_BACKGROUND_BLOCK_VERSION', '3.0.2' );
	define( 'VIDEO_BACKGROUND_BLOCK_DIR_URL', plugin_dir_url( __FILE__ ) );
	define( 'VIDEO_BACKGROUND_BLOCK_DIR_PATH', plugin_dir_path( __FILE__ ) );

	// Required files
	require_once VIDEO_BACKGROUND_BLOCK_DIR_PATH . 'includes/GetCSS.php';
	require_once VIDEO_BACKGROUND_BLOCK_DIR_PATH . 'includes/Render.php';
	require_once VIDEO_BACKGROUND_BLOCK_DIR_PATH . 'includes/Layers.php';
	require_once VIDEO_BACKGROUND_BLOCK_DIR_PATH . 'includes/Templates/Templates.php';
	require_once VIDEO_BACKGROUND_BLOCK_DIR_PATH . 'includes/adminMenu.php';


	// Declared directly (no class_exists() wrapper): the name carries this plugin's full prefix, and the Pro plugin uses its own class (VBBPlugin).
	class Video_Background_Block_Plugin {
		public function __construct() {
			add_action( 'init', array( $this, 'onInit' ) );
			add_action( 'enqueue_block_editor_assets', array( $this, 'enqueueTemplateLibrary' ) );

			add_filter( 'plugin_action_links', [$this, 'pluginActionLinks'], 10, 2 );
			add_filter( 'default_title', [$this, 'defaultTitle'], 10, 2 );
			add_filter( 'default_content', [$this, 'defaultContent'], 10, 2 );

			// "Delete data on uninstall" (dashboard → Settings) is handled by uninstall.php.
		}


		public function onInit() {
			register_block_type( __DIR__ . '/build' );
		}

		/** "Video Background Templates" header button (src/template-library, includes/Templates/Templates.php). */
		public function enqueueTemplateLibrary() {
			if ( ! current_user_can( 'edit_posts' ) ) {
				return;
			}

			$assetFile = VIDEO_BACKGROUND_BLOCK_DIR_PATH . 'build/template-library.asset.php';

			if ( ! file_exists( $assetFile ) ) {
				return;
			}

			$asset = require $assetFile;

			wp_enqueue_script(
				'video-background-block-template-library',
				VIDEO_BACKGROUND_BLOCK_DIR_URL . 'build/template-library.js',
				array_merge( $asset['dependencies'], [ 'wp-util' ] ),
				$asset['version'],
				false
			);

			wp_enqueue_style(
				'video-background-block-template-library',
				VIDEO_BACKGROUND_BLOCK_DIR_URL . 'build/template-library.css',
				[],
				$asset['version']
			);
			wp_style_add_data( 'video-background-block-template-library', 'rtl', 'replace' );

			wp_set_script_translations( 'video-background-block-template-library', 'video-background-block', VIDEO_BACKGROUND_BLOCK_DIR_PATH . 'languages' );

			// The nonce, and the Template Library's connection state (nothing is requested from the template server
			// until an administrator clicks Connect; see includes/Templates/Templates.php).
			wp_add_inline_script(
				'video-background-block-template-library',
				'window.videoBackgroundBlockTemplateLibrary = ' . wp_json_encode( [
					'nonce'   => wp_create_nonce( 'video_background_block_template' ),
					'consent' => [
						'granted'  => \VideoBackgroundBlock\Templates\Templates::has_consent(),
						'canGrant' => current_user_can( 'manage_options' ),
					],
				] ) . ';',
				'before'
			);
		}

		// phpcs:disable WordPress.Security.NonceVerification.Recommended -- Read-only prefill of a new, unsaved page; values are sanitised, content needs edit_pages, and nothing is stored until the user saves.
		function defaultTitle( $title, $post ) {
			if ( 'page' === $post->post_type && isset( $_GET['title'] ) ) {
				return sanitize_text_field( wp_unslash( $_GET['title'] ) );
			}
			return $title;
		}

		function defaultContent( $content, $post ) {
			if ( 'page' === $post->post_type && isset( $_GET['content'] ) && is_string( $_GET['content'] ) && current_user_can( 'edit_pages' ) ) {
				return wp_kses_post( wp_unslash( $_GET['content'] ) );
			}
			return $content;
		}
		// phpcs:enable WordPress.Security.NonceVerification.Recommended

		function pluginActionLinks( $links, $file ) {
			if( plugin_basename( __FILE__ ) === $file ) {
				$goProLink = 'https://bplugins.com/products/video-background-block/pricing/?utm_source=admin&utm_medium=plugins&utm_campaign=bfcm2026';

				$links['help-and-demos'] = sprintf(
					'<a href="%s" target="_blank" rel="noopener noreferrer" style="%s">%s</a>',
					esc_url( $goProLink ),
					'color:#d63638;font-weight:bold;',
					esc_html__( 'Upgrade to Pro', 'video-background-block' )
				);
			}

			return $links;
		}
	}
	new Video_Background_Block_Plugin;
}
