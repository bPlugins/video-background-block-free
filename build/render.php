<?php
// phpcs:disable WordPress.NamingConventions.PrefixAllGlobals.NonPrefixedVariableFound -- Block render template: WordPress includes this file inside a function (WP_Block::render()), so these variables are local, not global.
if ( ! defined( 'ABSPATH' ) ) { exit; }

$id = wp_unique_id( 'vbbVideoBG-' );

// The block's attributes (src/block.json). WordPress has already filled in the defaults; an attribute without one may be missing.
$sourceType = $attributes['sourceType'] ?? null;
$ytNoCookie = $attributes['ytNoCookie'] ?? null;
$videoSources = $attributes['videoSources'] ?? [];
$posterSources = $attributes['posterSources'] ?? [];
$youtubeUrl = $attributes['youtubeUrl'] ?? null;
$youtubeUrlTablet = $attributes['youtubeUrlTablet'] ?? null;
$youtubeUrlMobile = $attributes['youtubeUrlMobile'] ?? null;
$vimeoUrl = $attributes['vimeoUrl'] ?? null;
$vimeoUrlTablet = $attributes['vimeoUrlTablet'] ?? null;
$vimeoUrlMobile = $attributes['vimeoUrlMobile'] ?? null;
$video = $attributes['video'] ?? null;
$poster = $attributes['poster'] ?? null;
$verticalAlign = $attributes['verticalAlign'] ?? null;
$textAlign = $attributes['textAlign'] ?? null;
$bgOverlay = $attributes['bgOverlay'] ?? null;
$overlayOpacity = $attributes['overlayOpacity'] ?? null;
$overlayBlendMode = $attributes['overlayBlendMode'] ?? null;
$overlayPattern = $attributes['overlayPattern'] ?? null;
$overlayPatternOpacity = $attributes['overlayPatternOpacity'] ?? null;
$overlayAnimate = $attributes['overlayAnimate'] ?? null;
$overlayNoise = $attributes['overlayNoise'] ?? null;
$overlayVignette = $attributes['overlayVignette'] ?? null;
$posterOptions = $attributes['posterOptions'] ?? [];
$videoFit = $attributes['videoFit'] ?? null;
$focusPoint = $attributes['focusPoint'] ?? null;
$startTime = $attributes['startTime'] ?? null;
$endTime = $attributes['endTime'] ?? null;
$playbackRate = $attributes['playbackRate'] ?? null;
$muted = $attributes['muted'] ?? null;
$volume = $attributes['volume'] ?? null;
$audioOnClick = $attributes['audioOnClick'] ?? null;
$minHeight = $attributes['minHeight'] ?? null;
$minHeightTablet = $attributes['minHeightTablet'] ?? null;
$minHeightMobile = $attributes['minHeightMobile'] ?? null;
$padding = $attributes['padding'] ?? null;
$paddingTablet = $attributes['paddingTablet'] ?? null;
$paddingMobile = $attributes['paddingMobile'] ?? null;

// Google fonts picked in the Typography panel of blocks inside this section (src/Layers).
if ( isset( $block ) && class_exists( 'VideoBackgroundBlock\Layers' ) ) {
	VideoBackgroundBlock\Layers::enqueueFonts( $block );
}

if ( ! is_array( $video ) && is_string( $video ) ) {
	$video = [ 'id' => null, 'url' => $video, 'alt' => '', 'title' => '' ];
}
if ( ! is_array( $poster ) && is_string( $poster ) ) {
	$poster = [ 'id' => null, 'url' => $poster, 'alt' => '', 'title' => '' ];
}

if ( empty( $videoSources['desktop']['mp4']['url'] ) && ! empty( $video['url'] ) ) {
	$videoSources['desktop']['mp4'] = [
		'id' => $video['id'] ?? null,
		'url' => $video['url'] ?? '',
		'alt' => $video['alt'] ?? '',
		'title' => $video['title'] ?? ''
	];
}
if ( empty( $posterSources['desktop']['url'] ) && ! empty( $poster['url'] ) ) {
	$posterSources['desktop'] = [
		'id' => $poster['id'] ?? null,
		'url' => $poster['url'] ?? '',
		'alt' => $poster['alt'] ?? '',
		'title' => $poster['title'] ?? ''
	];
}

if ( ! is_array( $bgOverlay ) ) {
	$bgOverlay = is_string( $bgOverlay ) ? [ 'color' => $bgOverlay ] : [ 'color' => '#000000b3' ];
}

$posterDesktop = $posterSources['desktop']['url'] ?? ( $poster['url'] ?? '' );
$posterTablet = $posterSources['tablet']['url'] ?? '';
$posterMobile = $posterSources['mobile']['url'] ?? '';

// Each device falls back to the next larger one: mobile → tablet → desktop (same order as the poster rules below and view.js).
$minHeightTablet = $minHeightTablet ?: $minHeight;
$minHeightMobile = $minHeightMobile ?: $minHeightTablet;
$resolvedPaddingTablet = VideoBackgroundBlock\Render::resolveSpace( $paddingTablet ?? [], $padding ?? [] );
$resolvedPaddingMobile = VideoBackgroundBlock\Render::resolveSpace( $paddingMobile ?? [], $resolvedPaddingTablet );

$posterBlur = ! empty( $posterOptions['blur'] ) ? (int) ( $posterOptions['blurAmount'] ?? 12 ) : 0;
$posterDisplay = isset( $posterOptions['show'] ) && ! $posterOptions['show'] ? 'none' : 'block';
$posterColor = $posterOptions['dominantColor'] ?? '#000000';
$posterAuto = ! empty( $posterOptions['dominantAuto'] );
$overlayOpacity = isset( $overlayOpacity ) ? (float) $overlayOpacity : 1;
$overlayBlendMode = $overlayBlendMode ?? 'normal';
$overlayPattern = $overlayPattern ?? 'none';
$overlayPatternOpacity = isset( $overlayPatternOpacity ) ? (float) $overlayPatternOpacity : 0.2;
$overlayAnimate = ! empty( $overlayAnimate );
$overlayNoise = ! empty( $overlayNoise );
$overlayVignette = ! empty( $overlayVignette );
$videoFit = $videoFit ?? 'cover';
$focusPoint = $focusPoint ?? [ 'x' => 50, 'y' => 50 ];
$focusX = isset( $focusPoint['x'] ) ? (int) $focusPoint['x'] : 50;
$focusY = isset( $focusPoint['y'] ) ? (int) $focusPoint['y'] : 50;
$startTime = isset( $startTime ) ? (float) $startTime : 0;
$endTime = isset( $endTime ) ? (float) $endTime : 0;
$playbackRate = isset( $playbackRate ) ? (float) $playbackRate : 1;
$muted = isset( $muted ) ? (bool) $muted : true;
$volume = isset( $volume ) ? (float) $volume : 1;
$audioOnClick = ! empty( $audioOnClick );

// Sanitize values printed into the inline <style> and overlay style attribute.
$minHeight = VideoBackgroundBlock\GetCSS::sanitizeLength( $minHeight, '700px' );
$minHeightTablet = VideoBackgroundBlock\GetCSS::sanitizeLength( $minHeightTablet, $minHeight );
$minHeightMobile = VideoBackgroundBlock\GetCSS::sanitizeLength( $minHeightMobile, $minHeightTablet );
$videoFit = VideoBackgroundBlock\GetCSS::sanitizeKeyword( $videoFit, 'cover' );
$overlayBlendMode = VideoBackgroundBlock\GetCSS::sanitizeKeyword( $overlayBlendMode, 'normal' );
$verticalAlign = VideoBackgroundBlock\GetCSS::sanitizeKeyword( $verticalAlign, 'center' );
$textAlign = VideoBackgroundBlock\GetCSS::sanitizeKeyword( $textAlign, 'center' );
// Side margins that line a layer "Fit to Content" block up with the text alignment (src/Layers/style.scss).
$fitMargins = [ 'left' => [ '0', 'auto' ], 'right' => [ 'auto', '0' ] ][ (string) $textAlign ] ?? [ 'auto', 'auto' ];
$posterColor = VideoBackgroundBlock\GetCSS::sanitizeColor( $posterColor, '#000000' );
$cssPosterDesktop = VideoBackgroundBlock\GetCSS::sanitizeUrl( $posterDesktop );
$cssPosterTablet = VideoBackgroundBlock\GetCSS::sanitizeUrl( $posterTablet );
$cssPosterMobile = VideoBackgroundBlock\GetCSS::sanitizeUrl( $posterMobile );

$mainSl = '#' . sanitize_html_class( $id );
$styles = "$mainSl{
	min-height: $minHeight;
	--vbb-video-fit: $videoFit;
	--vbb-overlay-opacity: $overlayOpacity;
	--vbb-overlay-blend: $overlayBlendMode;
	--vbb-overlay-pattern: " . ( 'none' !== $overlayPattern ? ( $overlayPattern === 'dots'
		? 'radial-gradient(rgba(255,255,255,0.35) 1px, transparent 1px)'
		: ( $overlayPattern === 'grid'
			? 'linear-gradient(rgba(255,255,255,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.25) 1px, transparent 1px)'
			: 'repeating-linear-gradient(45deg, rgba(255,255,255,0.25) 0, rgba(255,255,255,0.25) 1px, transparent 1px, transparent 8px)' ) ) : 'none' ) . ";
	--vbb-overlay-pattern-opacity: $overlayPatternOpacity;
	--vbb-overlay-noise: " . ( $overlayNoise ? '1' : '0' ) . ";
	--vbb-overlay-vignette: " . ( $overlayVignette ? '1' : '0' ) . ";
	--vbb-overlay-float: " . ( $overlayAnimate ? 'vbbOverlayFloat 16s linear infinite' : 'none' ) . ";
	--vbb-overlay-pulse: " . ( $overlayAnimate ? 'vbbOverlayPulse 12s ease-in-out infinite' : 'none' ) . ";
}
$mainSl .vbbPosterLayer{
	display: $posterDisplay;
	background-image: url($cssPosterDesktop);
	background-color: var(--vbb-poster-color, $posterColor);
	background-position: {$focusX}% {$focusY}%;
	filter: blur({$posterBlur}px);
}
$mainSl .vbbVideoPlayer{
	object-fit: $videoFit;
	object-position: {$focusX}% {$focusY}%;
}
$mainSl .vbbVideoContent{
	justify-content: $verticalAlign;
	text-align: $textAlign;
	--vbb-fit-ml: {$fitMargins[0]};
	--vbb-fit-mr: {$fitMargins[1]};
	min-height: $minHeight;
	padding: " . VideoBackgroundBlock\GetCSS::getSpaceCSS( $padding ) . ";
}
$mainSl .vbbVideoOverlay{
	" . VideoBackgroundBlock\GetCSS::getBackgroundCSS( $bgOverlay ) . "
}
@media (max-width: 1024px){
	$mainSl{
		min-height: $minHeightTablet;
	}
	$mainSl .vbbVideoContent{
		min-height: $minHeightTablet;
		padding: " . VideoBackgroundBlock\GetCSS::getSpaceCSS( $resolvedPaddingTablet ) . ";
	}
	$mainSl .vbbPosterLayer{
		background-image: url(" . ( $cssPosterTablet ?: $cssPosterDesktop ) . ");
	}
}
@media (max-width: 767px){
	$mainSl{
		min-height: $minHeightMobile;
	}
	$mainSl .vbbVideoContent{
		min-height: $minHeightMobile;
		padding: " . VideoBackgroundBlock\GetCSS::getSpaceCSS( $resolvedPaddingMobile ) . ";
	}
	$mainSl .vbbPosterLayer{
		background-image: url(" . ( $cssPosterMobile ?: ( $cssPosterTablet ?: $cssPosterDesktop ) ) . ");
	}
}";

$sourceType = $sourceType ?? 'self';

$overlayPatternCss = 'none';
if ( 'dots' === $overlayPattern ) {
	$overlayPatternCss = 'radial-gradient(rgba(255,255,255,0.35) 1px, transparent 1px)';
} elseif ( 'grid' === $overlayPattern ) {
	$overlayPatternCss = 'linear-gradient(rgba(255,255,255,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.25) 1px, transparent 1px)';
} elseif ( 'diagonal' === $overlayPattern ) {
	$overlayPatternCss = 'repeating-linear-gradient(45deg, rgba(255,255,255,0.25) 0, rgba(255,255,255,0.25) 1px, transparent 1px, transparent 8px)';
}
$overlayFloat = $overlayAnimate ? 'vbbOverlayFloat 16s linear infinite' : 'none';
$overlayPulse = $overlayAnimate ? 'vbbOverlayPulse 12s ease-in-out infinite' : 'none';
$overlayStyle = sprintf(
	'--vbb-overlay-opacity:%s; --vbb-overlay-blend:%s; --vbb-overlay-pattern:%s; --vbb-overlay-pattern-opacity:%s; --vbb-overlay-vignette:%s; --vbb-overlay-float:%s; --vbb-overlay-pulse:%s;',
	esc_attr( (string) $overlayOpacity ),
	esc_attr( $overlayBlendMode ),
	esc_attr( $overlayPatternCss ),
	esc_attr( (string) $overlayPatternOpacity ),
	esc_attr( $overlayVignette ? '1' : '0' ),
	esc_attr( $overlayFloat ),
	esc_attr( $overlayPulse )
);

$videoDesktopMp4 = $videoSources['desktop']['mp4']['url'] ?? ( $video['url'] ?? '' );
$videoDesktopWebm = $videoSources['desktop']['webm']['url'] ?? '';
$videoDesktopOgg = $videoSources['desktop']['ogg']['url'] ?? '';
$videoTabletMp4 = $videoSources['tablet']['mp4']['url'] ?? '';
$videoTabletWebm = $videoSources['tablet']['webm']['url'] ?? '';
$videoTabletOgg = $videoSources['tablet']['ogg']['url'] ?? '';
$videoMobileMp4 = $videoSources['mobile']['mp4']['url'] ?? '';
$videoMobileWebm = $videoSources['mobile']['webm']['url'] ?? '';
$videoMobileOgg = $videoSources['mobile']['ogg']['url'] ?? '';

$youtubeUrl = $youtubeUrl ?? '';
$youtubeUrlTablet = $youtubeUrlTablet ?? '';
$youtubeUrlMobile = $youtubeUrlMobile ?? '';
$vimeoUrl = $vimeoUrl ?? '';
$vimeoUrlTablet = $vimeoUrlTablet ?? '';
$vimeoUrlMobile = $vimeoUrlMobile ?? '';
$ytNoCookie = ! empty( $ytNoCookie );

?>
<div
	<?php echo get_block_wrapper_attributes( [ 'class' => $overlayNoise ? 'vbbOverlayNoise' : '' ] ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped by get_block_wrapper_attributes() ?>
	id='<?php echo esc_attr( $id ); ?>'
	data-poster-desktop='<?php echo esc_url( $posterDesktop ); ?>'
	data-poster-tablet='<?php echo esc_url( $posterTablet ); ?>'
	data-poster-mobile='<?php echo esc_url( $posterMobile ); ?>'
	data-poster-color='<?php echo esc_attr( $posterColor ); ?>'
	data-poster-auto='<?php echo $posterAuto ? '1' : '0'; ?>'
	data-video-fit='<?php echo esc_attr( $videoFit ); ?>'
	data-focus-x='<?php echo esc_attr( (string) $focusX ); ?>'
	data-focus-y='<?php echo esc_attr( (string) $focusY ); ?>'
	data-start-time='<?php echo esc_attr( (string) $startTime ); ?>'
	data-end-time='<?php echo esc_attr( (string) $endTime ); ?>'
	data-playback-rate='<?php echo esc_attr( (string) $playbackRate ); ?>'
	data-muted='<?php echo $muted ? '1' : '0'; ?>'
	data-volume='<?php echo esc_attr( (string) $volume ); ?>'
	data-audio-on-click='<?php echo $audioOnClick ? '1' : '0'; ?>'
	data-embed-type='<?php echo esc_attr( $sourceType ); ?>'
	data-yt-no-cookie='<?php echo $ytNoCookie ? '1' : '0'; ?>'
	data-youtube-url-desktop='<?php echo esc_url( $youtubeUrl ); ?>'
	data-youtube-url-tablet='<?php echo esc_url( $youtubeUrlTablet ); ?>'
	data-youtube-url-mobile='<?php echo esc_url( $youtubeUrlMobile ); ?>'
	data-vimeo-url-desktop='<?php echo esc_url( $vimeoUrl ); ?>'
	data-vimeo-url-tablet='<?php echo esc_url( $vimeoUrlTablet ); ?>'
	data-vimeo-url-mobile='<?php echo esc_url( $vimeoUrlMobile ); ?>'
>
	<style>
		<?php echo esc_html( $styles ); ?>
	</style>

	<div class='vbbPosterLayer'></div>

	<?php if ( 'self' === $sourceType ) : ?>
		<video
			autoplay
			<?php echo $audioOnClick ? 'muted' : ( $muted ? 'muted' : '' ); ?>
			loop
			playsinline
			class='vbbVideoPlayer'
			poster='<?php echo esc_url( $posterDesktop ); ?>'
			data-audio-on-click='<?php echo $audioOnClick ? '1' : '0'; ?>'
			data-volume='<?php echo esc_attr( (string) $volume ); ?>'
		>
			<?php if ( $videoDesktopWebm || $videoTabletWebm || $videoMobileWebm ) : ?>
				<source type='video/webm' src='<?php echo esc_url( current( array_filter( [ $videoDesktopWebm, $videoTabletWebm, $videoMobileWebm ] ) ) ); ?>' data-src-desktop='<?php echo esc_url( $videoDesktopWebm ); ?>' data-src-tablet='<?php echo esc_url( $videoTabletWebm ); ?>' data-src-mobile='<?php echo esc_url( $videoMobileWebm ); ?>' />
			<?php endif; ?>
			<?php if ( $videoDesktopOgg || $videoTabletOgg || $videoMobileOgg ) : ?>
				<source type='video/ogg' src='<?php echo esc_url( current( array_filter( [ $videoDesktopOgg, $videoTabletOgg, $videoMobileOgg ] ) ) ); ?>' data-src-desktop='<?php echo esc_url( $videoDesktopOgg ); ?>' data-src-tablet='<?php echo esc_url( $videoTabletOgg ); ?>' data-src-mobile='<?php echo esc_url( $videoMobileOgg ); ?>' />
			<?php endif; ?>
			<?php if ( $videoDesktopMp4 || $videoTabletMp4 || $videoMobileMp4 ) : ?>
				<source type='video/mp4' src='<?php echo esc_url( current( array_filter( [ $videoDesktopMp4, $videoTabletMp4, $videoMobileMp4 ] ) ) ); ?>' data-src-desktop='<?php echo esc_url( $videoDesktopMp4 ); ?>' data-src-tablet='<?php echo esc_url( $videoTabletMp4 ); ?>' data-src-mobile='<?php echo esc_url( $videoMobileMp4 ); ?>' />
			<?php endif; ?>
			Your browser does not support HTML5 video.
		</video>
	<?php endif; ?>

<?php if ( 'youtube' === $sourceType ) : ?>
		<?php $yt_embed = VideoBackgroundBlock\Render::youtubeEmbed( $youtubeUrl, $ytNoCookie ); ?>
		<?php if ( $yt_embed ) : ?>
			<iframe
				class='vbbVideoEmbed'
				title='YouTube background video'
				src='<?php echo esc_url( $yt_embed ); ?>'
				frameborder='0'
				allow='autoplay; fullscreen; picture-in-picture'
				allowfullscreen
			></iframe>
		<?php endif; ?>
	<?php endif; ?>

	<?php if ( 'vimeo' === $sourceType ) : ?>
		<?php $vimeo_embed = VideoBackgroundBlock\Render::vimeoEmbed( $vimeoUrl ); ?>
		<?php if ( $vimeo_embed ) : ?>
			<iframe
				class='vbbVideoEmbed'
				title='Vimeo background video'
				src='<?php echo esc_url( $vimeo_embed ); ?>'
				frameborder='0'
				allow='autoplay; fullscreen; picture-in-picture'
				allowfullscreen
			></iframe>
		<?php endif; ?>
	<?php endif; ?>

	<div class='vbbVideoOverlay' style='<?php echo esc_attr( $overlayStyle ); ?>'></div>

	<div class='vbbVideoContent'>
		<?php
		// $content is the rendered inner blocks. Their HTML was already filtered by WordPress when the post was saved
		// (according to the author's unfiltered_html capability), so it is printed as-is, like core/group does.
		// A second wp_kses_post() here removed the <style> of nested sections and embeds/forms (iframe, form, input, svg).
		echo class_exists( 'VideoBackgroundBlock\Layers' ) ? VideoBackgroundBlock\Layers::prepareContent( $content ) : $content; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped
		?>
	</div>
</div>

