<?php

namespace VideoBackgroundBlock\Templates;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

require_once VIDEO_BACKGROUND_BLOCK_DIR_PATH . 'includes/Templates/Image.php';

class Templates {

	const PLUGIN_SLUG = 'video-background-block';

	const API = 'https://templates.bplugins.com/wp-json/gutenberg-templates/v1';

	const TIMEOUT = 8;

	/**
	 * The plugin's options array. Its `template_consent` flag records that an administrator connected the Template
	 * Library; until then nothing is requested from the template server (WordPress.org guideline 7).
	 */
	const OPTIONS_KEY = 'vbbOptions';

	public function __construct() {
		add_action( 'wp_ajax_video_background_block_templates_main', [ $this, 'templatesMain' ] );
		add_action( 'wp_ajax_video_background_block_templates', [ $this, 'templates' ] );
		add_action( 'wp_ajax_video_background_block_template_import', [ $this, 'templateImport' ] );
		add_action( 'wp_ajax_video_background_block_template_counts', [ $this, 'templateCounts' ] );
		add_action( 'wp_ajax_video_background_block_template_favorites', [ $this, 'templateFavorites' ] );
		add_action( 'wp_ajax_video_background_block_template_consent', [ $this, 'templateConsent' ] );
	}

	/** Whether an administrator connected the Template Library on this site. A missing key means "not connected". */
	public static function has_consent() {
		return ! empty( ( (array) get_option( self::OPTIONS_KEY, [] ) )['template_consent'] );
	}

	/** Connect (allow=1) or disconnect (allow=0) the Template Library. Administrators only. */
	public function templateConsent() {
		if ( ! check_ajax_referer( 'video_background_block_template', '_wpnonce', false ) ) {
			wp_send_json_error( __( 'Invalid Request', 'video-background-block' ) );
		}

		if ( ! current_user_can( 'manage_options' ) ) {
			wp_send_json_error( __( 'Only an administrator can connect the Template Library.', 'video-background-block' ) );
		}

		$options = (array) get_option( self::OPTIONS_KEY, [] );
		$options['template_consent'] = '1' === sanitize_text_field( wp_unslash( $_POST['allow'] ?? '' ) );
		update_option( self::OPTIONS_KEY, $options );

		wp_send_json_success( [ 'granted' => self::has_consent() ] );
	}

	/** The user agent of every request to the template server: WordPress's default one contains the site URL. */
	public static function userAgent() {
		return 'VideoBackgroundBlock/' . VIDEO_BACKGROUND_BLOCK_VERSION;
	}

	const MAX_PER_PAGE = 50;

	const MAX_FAVORITES = 200;

	/** Per-category template counts for VBB only, filled by pluginCategories(). */
	private static $catCounts = [];

	/** @param bool $remote The handler contacts the template server, so it refuses until the library is connected. */
	private static function guard( $remote = false ) {
		$nonce = sanitize_text_field( wp_unslash( $_POST['_wpnonce'] ?? '' ) );

		if ( ! wp_verify_nonce( $nonce, 'video_background_block_template' ) ) {
			wp_send_json_error( 'Invalid Request' );
		}

		if ( ! current_user_can( 'edit_posts' ) ) {
			wp_send_json_error( 'Insufficient Permissions' );
		}

		if ( $remote && ! self::has_consent() ) {
			wp_send_json_error( 'The Template Library is not connected.' );
		}
	}

	private static function type() {
		// phpcs:ignore WordPress.Security.NonceVerification.Missing -- Verified in guard().
		$type = sanitize_text_field( wp_unslash( $_POST['type'] ?? 'patterns' ) );

		return 'pages' === $type ? 'pages' : 'patterns';
	}

	private static function api() {
		$api = (string) apply_filters( 'video_background_block_template_library_api', self::API );

		// The filter's 3.0.1 name still works, with a deprecation notice.
		// phpcs:ignore WordPress.NamingConventions.PrefixAllGlobals.NonPrefixedHooknameFound -- Old name of the filter above, kept so code that uses it keeps working.
		$api = (string) apply_filters_deprecated( 'vbb_template_library_api', [ $api ], '3.0.2', 'video_background_block_template_library_api' );

		return untrailingslashit( $api );
	}

	private static function get( $path, $query = [] ) {
		if ( ! self::has_consent() ) {
			return new \WP_Error( 'video_background_block_template_consent', 'The Template Library is not connected.' );
		}

		$api  = self::api();
		$rest = untrailingslashit( rest_url() );

		if ( 0 === strpos( $api, $rest ) ) {
			$route   = '/' . trim( substr( $api, strlen( $rest ) ), '/' ) . $path;
			$request = new \WP_REST_Request( 'GET', $route );
			$request->set_query_params( $query );
			$response = rest_do_request( $request );

			if ( $response->is_error() ) {
				return $response->as_error();
			}

			return json_decode( wp_json_encode( rest_get_server()->response_to_data( $response, false ) ) );
		}

		$response = wp_remote_get( add_query_arg( $query, $api . $path ), [
			'timeout'    => self::TIMEOUT,
			'user-agent' => self::userAgent(),
		] );

		if ( is_wp_error( $response ) ) {
			return $response;
		}

		return json_decode( wp_remote_retrieve_body( $response ) );
	}

	public function templatesMain() {
		self::guard( true );

		$type       = self::type();
		$typeFilter = 'patterns' === $type ? 'patterns-category' : 'pages-category';

		// Remote template server first (templates.bplugins.com, same as B Slider).
		$body = self::get( "/taxonomy/taxonomies/plugin,type,{$typeFilter}" );
		$mine = $this->pluginCategories( $type );

		if ( ! is_wp_error( $body ) && $body && isset( $body->{$typeFilter} ) && ! empty( $mine ) ) {
			// Keep only VBB's own categories. 'free'/'pro' are access filters, not categories: the
			// sidebar adds their server-wide count (shared by every bPlugins product) to "All".
			$body->{$typeFilter} = array_values( array_filter( $body->{$typeFilter}, function ( $cat ) use ( $mine ) {
				return in_array( $cat->name, $mine, true ) && 'free' !== $cat->name && 'pro' !== $cat->name;
			} ) );

			// Term counts on the server include other plugins' templates — use VBB's own counts so the
			// first-load "All" total matches the real number before the access counts arrive.
			foreach ( $body->{$typeFilter} as $cat ) {
				if ( isset( self::$catCounts[ $cat->name ] ) ) {
					$cat->count = self::$catCounts[ $cat->name ];
				}
			}

			if ( ! empty( $body->{$typeFilter} ) ) {
				wp_send_json_success( $body );
			}
		}

		wp_send_json_error( 'Failed to load template categories' );
	}

	private function pluginCategories( $type ) {
		$plugin = self::PLUGIN_SLUG;

		$body = self::get( '/blocks', [
			'type'   => $type,
			'start'  => 0,
			'end'    => 10000,
			'plugin' => $plugin,
			'fields' => 'category',
			'limit'  => 1000,
		] );

		if ( ! is_wp_error( $body ) && $body && isset( $body->patterns ) && ! empty( $body->patterns ) ) {
			$categories = [];
			foreach ( $body->patterns as $pattern ) {
				if ( isset( $pattern->category ) && is_array( $pattern->category ) ) {
					$categories = array_merge( $categories, $pattern->category );
				}
			}
			self::$catCounts = array_count_values( $categories );
			return array_unique( $categories );
		}

		return [];
	}

	public function templates() {
		self::guard( true );

		$type       = self::type();
		// phpcs:ignore WordPress.Security.NonceVerification.Missing -- Verified in guard().
		$category   = sanitize_text_field( wp_unslash( $_POST['category'] ?? 'all' ) );
		// phpcs:ignore WordPress.Security.NonceVerification.Missing -- Verified in guard().
		$pageNumber = max( 1, absint( wp_unslash( $_POST['pageNumber'] ?? 1 ) ) );
		// phpcs:ignore WordPress.Security.NonceVerification.Missing -- Verified in guard().
		$perPage    = min( self::MAX_PER_PAGE, max( 1, absint( wp_unslash( $_POST['perPage'] ?? 9 ) ) ) );
		// phpcs:ignore WordPress.Security.NonceVerification.Missing -- Verified in guard().
		$search     = sanitize_text_field( wp_unslash( $_POST['search'] ?? '' ) );
		$start      = $pageNumber - 1;
		$plugin     = self::PLUGIN_SLUG;

		$body = self::get( '/blocks', [
			'type'     => $type,
			'start'    => $start,
			'end'      => $pageNumber,
			'limit'    => $perPage,
			'plugin'   => $plugin,
			'category' => rawurlencode( $category ),
			'keywords' => rawurlencode( $search ),
			'fields'   => 'ID,category,keywords,original_content,thumbnail,title,type,url,preview_url',
		] );

		if ( ! is_wp_error( $body ) && $body && isset( $body->patterns ) && ! empty( $body->patterns ) ) {
			wp_send_json_success( self::withoutProContent( $body ) );
		}

		wp_send_json_error( 'Failed to load templates' );
	}

	/** Pro templates are listed so users can see them; their content comes with the Pro plugin and is not sent to the free plugin. */
	private static function withoutProContent( $body ) {
		if ( ! $body || ! isset( $body->patterns ) || ! is_array( $body->patterns ) ) {
			return $body;
		}

		foreach ( $body->patterns as $pattern ) {
			if ( isset( $pattern->category ) && is_array( $pattern->category ) && in_array( 'pro', $pattern->category, true ) ) {
				$pattern->original_content = '';
			}
		}

		return $body;
	}

	public function templateImport() {
		self::guard( true ); // copies the template's images from the template host into the media library

		try {
			// The nonce is verified in guard(); the content is filtered below.
			$content = isset( $_POST['original_content'] ) && is_string( $_POST['original_content'] ) ? wp_unslash( $_POST['original_content'] ) : ''; // phpcs:ignore WordPress.Security.NonceVerification.Missing, WordPress.Security.ValidatedSanitizedInput.InputNotSanitized

			// The same filter WordPress applies when this user saves a post: users without unfiltered_html get
			// wp_kses_post() (it keeps the block comments), users with it keep the markup as it is.
			if ( ! current_user_can( 'unfiltered_html' ) ) {
				$content = wp_kses_post( $content );
			}

			$data = current_user_can( 'upload_files' ) ? Image::instance()->maybe_import_images( $content ) : $content;

			wp_send_json_success( $data );
		} catch ( \Throwable $th ) {
			wp_send_json_error( $th->getMessage() );
		}
	}

	public function templateCounts() {
		self::guard( true );

		$type   = self::type();
		$plugin = self::PLUGIN_SLUG;

		$body = self::get( '/blocks', [
			'type'   => $type,
			'plugin' => $plugin,
			'fields' => 'ID,category',
			'limit'  => 10000,
			'start'  => 0,
			'end'    => 10000,
		] );

		if ( ! is_wp_error( $body ) && $body && isset( $body->patterns ) && ! empty( $body->patterns ) ) {
			wp_send_json_success( self::computeCounts( $body->patterns ) );
		}

		wp_send_json_error( 'Failed to fetch templates' );
	}

	private static function computeCounts( $patterns ) {
		$counts = [
			'all'        => 0,
			'free'       => 0,
			'pro'        => 0,
			'categories' => [],
		];

		foreach ( $patterns as $template ) {
			$cats  = isset( $template->category ) && is_array( $template->category ) ? $template->category : [];
			$isPro = in_array( 'pro', $cats, true );

			$counts['all']++;
			$counts[ $isPro ? 'pro' : 'free' ]++;

			foreach ( $cats as $cat ) {
				if ( 'free' === $cat || 'pro' === $cat ) {
					continue;
				}

				if ( ! isset( $counts['categories'][ $cat ] ) ) {
					$counts['categories'][ $cat ] = [ 'total' => 0, 'free' => 0, 'pro' => 0 ];
				}

				$counts['categories'][ $cat ]['total']++;
				$counts['categories'][ $cat ][ $isPro ? 'pro' : 'free' ]++;
			}
		}

		return $counts;
	}

	public function templateFavorites() {
		self::guard();

		$optionKey = 'vbbFavoritesTemplates';

		// phpcs:ignore WordPress.Security.NonceVerification.Missing -- Verified in guard().
		if ( isset( $_POST['favorites'] ) ) {
			// phpcs:ignore WordPress.Security.NonceVerification.Missing, WordPress.Security.ValidatedSanitizedInput.InputNotSanitized -- Verified in guard(); a JSON string, and every decoded value is hard-cast through absint() below.
			$raw = json_decode( wp_unslash( $_POST['favorites'] ), true );

			$favorites = [
				'patterns' => array_slice( array_values( array_unique( array_map( 'absint', (array) ( $raw['patterns'] ?? [] ) ) ) ), 0, self::MAX_FAVORITES ),
				'pages'    => array_slice( array_values( array_unique( array_map( 'absint', (array) ( $raw['pages'] ?? [] ) ) ) ), 0, self::MAX_FAVORITES ),
			];

			update_option( $optionKey, $favorites, false );
		}

		wp_send_json_success( get_option( $optionKey, [ 'patterns' => [], 'pages' => [] ] ) );
	}
}

new Templates();
