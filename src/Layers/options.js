import { __ } from '@wordpress/i18n';

/** Effect names are animate.css names without the `animate__` prefix, or `vbb*` keyframes from Layers/style.scss. */
export const entryEffectOpt = [
	{ label: __('None', 'video-background'), value: '' },
	{ label: __('Fade In', 'video-background'), value: 'fadeIn' },
	{ label: __('Fade In Up', 'video-background'), value: 'fadeInUp' },
	{ label: __('Fade In Down', 'video-background'), value: 'fadeInDown' },
	{ label: __('Fade In Left', 'video-background'), value: 'fadeInLeft' },
	{ label: __('Fade In Right', 'video-background'), value: 'fadeInRight' },
	{ label: __('Zoom In', 'video-background'), value: 'zoomIn' },
	{ label: __('Slide In Up', 'video-background'), value: 'slideInUp' },
	{ label: __('Slide In Down', 'video-background'), value: 'slideInDown' },
	{ label: __('Slide In Left', 'video-background'), value: 'slideInLeft' },
	{ label: __('Slide In Right', 'video-background'), value: 'slideInRight' },
	{ label: __('Bounce In', 'video-background'), value: 'bounceIn' },
	{ label: __('Flip In', 'video-background'), value: 'flipInX' },
	{ label: __('Rotate In Top Left', 'video-background'), value: 'vbbRotateInTopLeft' },
	{ label: __('Rotate In Top Right', 'video-background'), value: 'vbbRotateInTopRight' },
	{ label: __('Rotate In Bottom Left', 'video-background'), value: 'vbbRotateInBottomLeft' },
	{ label: __('Rotate In Bottom Right', 'video-background'), value: 'vbbRotateInBottomRight' },
	{ label: __('Spin In Up', 'video-background'), value: 'vbbSpinInUp' },
	{ label: __('Flip In Right', 'video-background'), value: 'vbbFlipInRight' }
];

/** Effects that travel, so a Distance control means something. */
export const DIRECTIONAL_ENTRY_EFFECTS = ['fadeInUp', 'fadeInDown', 'fadeInLeft', 'fadeInRight', 'slideInUp', 'slideInDown', 'slideInLeft', 'slideInRight', 'vbbSpinInUp'];

/*
 * Free / Pro split, matching B Slider 2.2.5 (checked on an unlicensed site, 2026-11-14).
 * Free: the basic entry effects, "Start after" presets, Pulse/Bounce loops, loop speed, hover effects, click actions,
 * Typography, Fit to Content, Position, Responsive. Pro: the effects below, Fine-tune timing, Word by Word, Number
 * Counter, hover colours. VBB-only controls follow the same rule: "Once" is free; every-time/repeat and loop count are Pro.
 */
export const PRO_ENTRY_EFFECTS = ['vbbRotateInTopLeft', 'vbbRotateInTopRight', 'vbbRotateInBottomLeft', 'vbbRotateInBottomRight', 'vbbSpinInUp', 'vbbFlipInRight'];
export const PRO_LOOP_EFFECTS = ['vbbFloat', 'flash', 'headShake', 'swing'];
export const PRO_PLAY_MODES = ['every', 'repeat'];

/** Free delay presets; exact delay / duration / distance are behind Pro "Fine-tune timing". */
export const entryDelayOpt = [
	{ label: __('None', 'video-background'), value: 0 },
	{ label: '0.2s', value: 0.2 },
	{ label: '0.5s', value: 0.5 },
	{ label: '1s', value: 1 }
];

export const playModeOpt = [
	{ label: __('Once, when it scrolls into view', 'video-background'), value: 'once' },
	{ label: __('Every time it scrolls into view', 'video-background'), value: 'every' },
	{ label: __('Repeat', 'video-background'), value: 'repeat' }
];

export const loopEffectOpt = [
	{ label: __('None', 'video-background'), value: '' },
	{ label: __('Pulse', 'video-background'), value: 'pulse' },
	{ label: __('Bounce', 'video-background'), value: 'bounce' },
	{ label: __('Float', 'video-background'), value: 'vbbFloat' },
	{ label: __('Flash', 'video-background'), value: 'flash' },
	{ label: __('Shake', 'video-background'), value: 'headShake' },
	{ label: __('Swing', 'video-background'), value: 'swing' }
];

export const loopSpeedOpt = [
	{ label: __('Slow', 'video-background'), value: 3 },
	{ label: __('Normal', 'video-background'), value: 2 },
	{ label: __('Fast', 'video-background'), value: 1.2 }
];

export const hoverEffectOpt = [
	{ label: __('None', 'video-background'), value: '' },
	{ label: __('Grow', 'video-background'), value: 'scale' },
	{ label: __('Lift', 'video-background'), value: 'lift' },
	{ label: __('Fade', 'video-background'), value: 'fade' }
];

/** What each hover effect's number means, and its sensible range. */
export const HOVER_RANGE = {
	scale: { label: __('Amount', 'video-background'), min: 1, max: 1.4, step: 0.01, initial: 1.05 },
	lift: { label: __('Distance (px)', 'video-background'), min: 2, max: 24, step: 1, initial: 6 },
	fade: { label: __('Opacity', 'video-background'), min: 0.2, max: 1, step: 0.05, initial: 0.7 }
};

export const clickActionOpt = [
	{ label: __('Nothing', 'video-background'), value: '' },
	{ label: __('Open a link', 'video-background'), value: 'url' },
	{ label: __('Scroll to a section', 'video-background'), value: 'scroll' }
];

export const DEVICES = [
	{ key: 'desktop', label: __('Desktop', 'video-background') },
	{ key: 'tablet', label: __('Tablet', 'video-background') },
	{ key: 'mobile', label: __('Mobile', 'video-background') }
];

/** Free plugin: where the AdvertiseCard's "Get Pro Access" button goes (same link as the block's own cards). */
export const PLAN_LINK = '/wp-admin/admin.php?page=video-background-block-dashboard#/pricing';
