<?php
namespace VBB; // phpcs:ignore WordPress.NamingConventions.PrefixAllGlobals.NonPrefixedNamespaceFound -- VBB is this plugin's prefix (vbb/video-bg); the Pro plugin and saved sites rely on it.

if ( ! defined( 'ABSPATH' ) ) { exit; }

/**
 * Helpers for the block's render.php (src/render.php, copied to build/render.php).
 *
 * render.php runs once per section on a page, so these live in a class that is loaded once (index.php)
 * instead of functions declared inside render.php. Same logic as the vbb_*() functions of 3.0.1.
 */
class Render {
	/** Whether a padding value has at least one side set. */
	public static function hasSpaceValue( $space ) {
		if ( empty( $space ) || ! is_array( $space ) ) {
			return false;
		}
		$keys = [ 'vertical', 'horizontal', 'top', 'right', 'bottom', 'left' ];
		foreach ( $keys as $key ) {
			if ( ! empty( $space[ $key ] ) ) {
				return true;
			}
		}
		return false;
	}

	/** The padding of one device, or the next larger device's when it has none. */
	public static function resolveSpace( $space, $fallback ) {
		return self::hasSpaceValue( $space ) ? $space : $fallback;
	}

	public static function youtubeId( $url ) {
		if ( empty( $url ) ) {
			return '';
		}
		if ( strpos( $url, 'youtu.be/' ) !== false ) {
			$parts = explode( 'youtu.be/', $url );
			return explode( '?', end( $parts ) )[0];
		}
		$parsed = wp_parse_url( $url );
		if ( ! empty( $parsed['query'] ) ) {
			parse_str( $parsed['query'], $query );
			if ( ! empty( $query['v'] ) ) {
				return $query['v'];
			}
		}
		if ( ! empty( $parsed['path'] ) && strpos( $parsed['path'], '/embed/' ) !== false ) {
			$parts = explode( '/embed/', $parsed['path'] );
			return end( $parts );
		}
		return '';
	}

	public static function vimeoId( $url ) {
		if ( empty( $url ) ) {
			return '';
		}
		$parsed = wp_parse_url( $url );
		$path = $parsed['path'] ?? '';
		$segments = array_values( array_filter( explode( '/', $path ) ) );
		$segments = array_reverse( $segments );
		foreach ( $segments as $seg ) {
			if ( ctype_digit( $seg ) ) {
				return $seg;
			}
		}
		return '';
	}

	/** Embed URL for a YouTube background (sections saved with YouTube as the source). */
	public static function youtubeEmbed( $url, $no_cookie = true ) {
		$id = self::youtubeId( $url );
		if ( ! $id ) {
			return '';
		}
		$base = $no_cookie ? 'https://www.youtube-nocookie.com/embed/' : 'https://www.youtube.com/embed/';
		$params = 'autoplay=1&mute=1&loop=1&controls=0&playsinline=1&modestbranding=1&rel=0&playlist=' . $id;
		return $base . $id . '?' . $params;
	}

	/** Embed URL for a Vimeo background (sections saved with Vimeo as the source). */
	public static function vimeoEmbed( $url ) {
		$id = self::vimeoId( $url );
		if ( ! $id ) {
			return '';
		}
		return 'https://player.vimeo.com/video/' . $id . '?autoplay=1&muted=1&loop=1&background=1&dnt=1';
	}
}
