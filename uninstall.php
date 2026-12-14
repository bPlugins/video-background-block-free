<?php
/**
 * Runs when the plugin is deleted from the Plugins screen (WordPress loads this file instead of the plugin).
 *
 * Removes the plugin's own settings only when an administrator turned on "Delete data on uninstall"
 * (dashboard → Settings, option vbbDeleteDataOnUninstall). Pages, posts, "Shortcodes" (vbb) posts and media
 * are always kept. Nothing is removed while Video Background Block Pro is active, because Pro uses the same options.
 *
 * This file replaces the old uninstall callback, so a callback that an earlier version (or its SDK) saved in the
 * uninstall_plugins option is no longer called.
 */

if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
	exit;
}

/** Whether Video Background Block Pro is active on the current site (or network-wide). */
function video_background_block_uninstall_pro_active() {
	$pro = 'video-background-block-pro/index.php';

	return in_array( $pro, (array) get_option( 'active_plugins', [] ), true ) || ( is_multisite() && array_key_exists( $pro, (array) get_site_option( 'active_sitewide_plugins', [] ) ) );
}

/** Deletes this site's plugin options when the site asked for it. */
function video_background_block_uninstall_site() {
	if ( ! get_option( 'vbbDeleteDataOnUninstall', false ) || video_background_block_uninstall_pro_active() ) {
		return;
	}

	delete_option( 'vbbFavoritesTemplates' );
	delete_option( 'vbbOptions' ); // Template Library connection (template_consent)
	delete_option( 'video_background_block_google_fonts' );
	delete_option( 'vbbDeleteDataOnUninstall' );
}

if ( is_multisite() ) {
	foreach ( get_sites( [ 'fields' => 'ids', 'number' => 0 ] ) as $video_background_block_site_id ) {
		switch_to_blog( $video_background_block_site_id );
		video_background_block_uninstall_site();
		restore_current_blog();
	}
} else {
	video_background_block_uninstall_site();
}
