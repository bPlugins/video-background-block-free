<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }

class Video_Background_Block_Admin_Menu {
	private $post_type = 'vbb';

	public function __construct() {
		add_action( 'admin_menu', [ $this, 'adminMenu' ] );
		add_action( 'admin_enqueue_scripts', [ $this, 'adminEnqueueScripts' ] );
		add_action( 'init', [ $this, 'onInit' ] );
		add_action( 'wp_ajax_video_background_block_save_uninstall_option', [ $this, 'saveUninstallOption' ] );
		add_shortcode( 'vbb', [ $this, 'onAddShortcode' ] );
		add_filter( 'manage_vbb_posts_columns', [ $this, 'managePostsColumns' ], 10 );
		add_action( 'manage_vbb_posts_custom_column', [ $this, 'managePostsCustomColumns' ], 10, 2 );
		add_filter( 'use_block_editor_for_post', [ $this, 'useBlockEditorForPost' ], 999, 2 );
	}

	public function adminMenu() {
		$cap  = 'manage_options';
		$slug = 'video-background-block-dashboard';

		add_menu_page(
			__( 'Video Background Block', 'video-background-block' ),
			__( 'Video Background', 'video-background-block' ),
			$cap,
			$slug,
			[ $this, 'renderDashboardPage' ],
			'dashicons-format-video',
			26
		);

		add_submenu_page(
			$slug,
			__( 'Help and Demos', 'video-background-block' ),
			__( 'Help and Demos', 'video-background-block' ),
			$cap,
			$slug,
			[ $this, 'renderDashboardPage' ]
		);
	}

	public function renderDashboardPage() { ?>
		<div
			id="video-background-block-dashboard"
			data-info="<?php echo esc_attr( wp_json_encode( [
				'version'   => ( function_exists( 'get_plugin_data' ) ? get_plugin_data( dirname( __DIR__ ) . '/index.php', false, false )['Version'] : '' ) ?: '3.0.2',
				'adminUrl'  => admin_url(),
				'pluginUrl' => VIDEO_BACKGROUND_BLOCK_DIR_URL,
				'deleteDataOnUninstall' => (bool) get_option( 'vbbDeleteDataOnUninstall', false ),
				'uninstallNonce' => wp_create_nonce( 'video_background_block_save_uninstall_option' ),
				'googleFonts' => \VideoBackgroundBlock\Layers::googleFonts(),
				'googleFontsNonce' => wp_create_nonce( 'video_background_block_save_google_fonts' ),

			] ) ); ?>"
		></div>
	<?php }

	// Persist the dashboard "delete data on uninstall" toggle.
	// Contract matches bpl-tools/Admin/Settings: reads $_POST['nonce'] and $_POST['enabled'].
	public function saveUninstallOption() {
		$nonce = sanitize_text_field( wp_unslash( $_POST['nonce'] ?? '' ) );

		if ( ! wp_verify_nonce( $nonce, 'video_background_block_save_uninstall_option' ) ) {
			wp_send_json_error( [ 'message' => __( 'Invalid security token.', 'video-background-block' ) ], 403 );
		}

		if ( ! current_user_can( 'manage_options' ) ) {
			wp_send_json_error( [ 'message' => __( 'You do not have permission to perform this action.', 'video-background-block' ) ], 403 );
		}

		$raw_enabled = isset( $_POST['enabled'] ) ? sanitize_text_field( wp_unslash( $_POST['enabled'] ) ) : '';
		$enabled     = ( 'true' === $raw_enabled || '1' === $raw_enabled );

		update_option( 'vbbDeleteDataOnUninstall', $enabled );

		wp_send_json_success( [
			'enabled' => $enabled,
			'message' => $enabled
				? __( 'Data deletion enabled.', 'video-background-block' )
				: __( 'Data will be preserved on uninstall.', 'video-background-block' ),
		] );
	}

	public function onInit() {
		register_post_type( $this->post_type, [
			'labels' => [
				'name'          => __( 'Shortcodes', 'video-background-block' ),
				'singular_name' => __( 'Shortcode', 'video-background-block' ),
				'add_new'       => __( 'Add New', 'video-background-block' ),
				'add_new_item'  => __( 'Add New Shortcode', 'video-background-block' ),
				'edit_item'     => __( 'Edit Shortcode', 'video-background-block' ),
				'new_item'      => __( 'New Shortcode', 'video-background-block' ),
				'view_item'     => __( 'View Shortcode', 'video-background-block' ),
				'search_items'  => __( 'Search Shortcodes', 'video-background-block' ),
				'not_found'     => __( 'No Shortcodes found.', 'video-background-block' ),
			],
			'public'              => false,
			'show_ui'             => true,
			'show_in_rest'        => true,
			'publicly_queryable'  => false,
			'exclude_from_search' => true,
			'has_archive'         => false,
			'hierarchical'        => false,
			'show_in_menu'        => 'video-background-block-dashboard',
			'menu_position'       => 14,
			'capability_type'     => 'page',
			'supports'            => [ 'title', 'editor' ],
			'template'            => [ [ 'vbb/video-bg' ] ],
			'template_lock'       => 'all',
		] );
	}

	public function onAddShortcode( $atts ) {
		$atts = shortcode_atts( [ 'id' => 0 ], $atts, 'vbb' );
		$post_id = absint( $atts['id'] );
		if ( ! $post_id ) {
			return '';
		}
		$post = get_post( $post_id );
		if ( ! $post || $post->post_type !== $this->post_type ) {
			return '';
		}
		if ( post_password_required( $post ) ) {
			return get_the_password_form( $post );
		}
		$status = get_post_status( $post );
		if ( 'publish' === $status ) {
			return $this->displayContent( $post );
		}
		if ( 'private' === $status ) {
			return current_user_can( 'read_post', $post_id ) ? $this->displayContent( $post ) : '';
		}
		if ( in_array( $status, [ 'draft', 'pending', 'future' ], true ) ) {
			return current_user_can( 'edit_post', $post_id ) ? $this->displayContent( $post ) : '';
		}
		return '';
	}

	private function displayContent( $post ) {
		if ( empty( $post->post_content ) ) {
			return '';
		}
		$old_post        = $GLOBALS['post'] ?? null;
		$GLOBALS['post'] = $post;
		setup_postdata( $post );
		$content = apply_filters( 'the_content', $post->post_content ); // phpcs:ignore WordPress.NamingConventions.PrefixAllGlobals.NonPrefixedHooknameFound -- WordPress core filter.
		wp_reset_postdata();
		$GLOBALS['post'] = $old_post;
		return $content;
	}

	public function managePostsColumns( $defaults ) {
		unset( $defaults['date'] );
		$defaults['shortcode'] = __( 'Shortcode', 'video-background-block' );
		$defaults['date']      = __( 'Date', 'video-background-block' );
		return $defaults;
	}

	public function managePostsCustomColumns( $column_name, $post_ID ) {
		if ( 'shortcode' === $column_name ) {
			$sc = sprintf( '[vbb id="%d"]', (int) $post_ID );
			echo '<div class="bPlAdminShortcode" id="bPlAdminShortcode-' . esc_attr( $post_ID ) . '">
				<input readonly value="' . esc_attr( $sc ) . '" onclick="videoBackgroundBlockCopyShortcode(\'' . esc_attr( $post_ID ) . '\')">
				<span class="tooltip">' . esc_html__( 'Copy To Clipboard', 'video-background-block' ) . '</span>
			</div>';
		}
	}

	public function useBlockEditorForPost( $use, $post ) {
		if ( is_object( $post ) && isset( $post->post_type ) && $this->post_type === $post->post_type ) {
			return true;
		}
		return $use;
	}

	public function adminEnqueueScripts( $hook ) {
		if ( false !== strpos( $hook, 'video-background-block-dashboard' ) ) {
			if ( file_exists( VIDEO_BACKGROUND_BLOCK_DIR_PATH . 'build/admin-dashboard.asset.php' ) ) {
				$asset = include VIDEO_BACKGROUND_BLOCK_DIR_PATH . 'build/admin-dashboard.asset.php';
				$deps  = array_unique( array_merge( $asset['dependencies'], [ 'wp-util' ] ) );
				wp_enqueue_style( 'video-background-block-admin-dashboard', VIDEO_BACKGROUND_BLOCK_DIR_URL . 'build/admin-dashboard.css', [], $asset['version'] );
				wp_style_add_data( 'video-background-block-admin-dashboard', 'rtl', 'replace' );
				wp_enqueue_script( 'video-background-block-admin-dashboard', VIDEO_BACKGROUND_BLOCK_DIR_URL . 'build/admin-dashboard.js', $deps, $asset['version'], true );
				wp_set_script_translations( 'video-background-block-admin-dashboard', 'video-background-block', VIDEO_BACKGROUND_BLOCK_DIR_PATH . 'languages' );
			}
			return;
		}

		$screen = function_exists( 'get_current_screen' ) ? get_current_screen() : null;
		if ( ! $screen || $screen->post_type !== $this->post_type ) {
			return;
		}

		if ( in_array( $hook, [ 'edit.php', 'post.php', 'post-new.php' ], true ) ) {
			$asset = file_exists( VIDEO_BACKGROUND_BLOCK_DIR_PATH . 'build/admin-post.asset.php' )
				? include VIDEO_BACKGROUND_BLOCK_DIR_PATH . 'build/admin-post.asset.php'
				: [ 'dependencies' => [], 'version' => VIDEO_BACKGROUND_BLOCK_VERSION ];
			wp_enqueue_style( 'video-background-block-admin-post', VIDEO_BACKGROUND_BLOCK_DIR_URL . 'build/admin-post.css', [], $asset['version'] );
			wp_style_add_data( 'video-background-block-admin-post', 'rtl', 'replace' );
			wp_enqueue_script( 'video-background-block-admin-post', VIDEO_BACKGROUND_BLOCK_DIR_URL . 'build/admin-post.js', $asset['dependencies'], $asset['version'], true );
			wp_set_script_translations( 'video-background-block-admin-post', 'video-background-block', VIDEO_BACKGROUND_BLOCK_DIR_PATH . 'languages' );
		}
	}
}

new Video_Background_Block_Admin_Menu(); 
