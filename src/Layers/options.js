import { __ } from '@wordpress/i18n';

/** Effect names are animate.css names without the `animate__` prefix, or `vbb*` keyframes from Layers/style.scss. */
export const entryEffectOpt = [
	{ label: __('None', 'video-background-block'), value: '' },
	{ label: __('Fade In', 'video-background-block'), value: 'fadeIn' },
	{ label: __('Fade In Up', 'video-background-block'), value: 'fadeInUp' },
	{ label: __('Fade In Down', 'video-background-block'), value: 'fadeInDown' },
	{ label: __('Fade In Left', 'video-background-block'), value: 'fadeInLeft' },
	{ label: __('Fade In Right', 'video-background-block'), value: 'fadeInRight' },
	{ label: __('Zoom In', 'video-background-block'), value: 'zoomIn' },
	{ label: __('Slide In Up', 'video-background-block'), value: 'slideInUp' },
	{ label: __('Slide In Down', 'video-background-block'), value: 'slideInDown' },
	{ label: __('Slide In Left', 'video-background-block'), value: 'slideInLeft' },
	{ label: __('Slide In Right', 'video-background-block'), value: 'slideInRight' },
	{ label: __('Bounce In', 'video-background-block'), value: 'bounceIn' },
	{ label: __('Flip In', 'video-background-block'), value: 'flipInX' }
];

/** "Start after" presets. */
export const entryDelayOpt = [
	{ label: __('None', 'video-background-block'), value: 0 },
	{ label: '0.2s', value: 0.2 },
	{ label: '0.5s', value: 0.5 },
	{ label: '1s', value: 1 }
];

export const loopEffectOpt = [
	{ label: __('None', 'video-background-block'), value: '' },
	{ label: __('Pulse', 'video-background-block'), value: 'pulse' },
	{ label: __('Bounce', 'video-background-block'), value: 'bounce' }
];

export const loopSpeedOpt = [
	{ label: __('Slow', 'video-background-block'), value: 3 },
	{ label: __('Normal', 'video-background-block'), value: 2 },
	{ label: __('Fast', 'video-background-block'), value: 1.2 }
];

export const hoverEffectOpt = [
	{ label: __('None', 'video-background-block'), value: '' },
	{ label: __('Grow', 'video-background-block'), value: 'scale' },
	{ label: __('Lift', 'video-background-block'), value: 'lift' },
	{ label: __('Fade', 'video-background-block'), value: 'fade' }
];

/** What each hover effect's number means, and its sensible range. */
export const HOVER_RANGE = {
	scale: { label: __('Amount', 'video-background-block'), min: 1, max: 1.4, step: 0.01, initial: 1.05 },
	lift: { label: __('Distance (px)', 'video-background-block'), min: 2, max: 24, step: 1, initial: 6 },
	fade: { label: __('Opacity', 'video-background-block'), min: 0.2, max: 1, step: 0.05, initial: 0.7 }
};

export const clickActionOpt = [
	{ label: __('Nothing', 'video-background-block'), value: '' },
	{ label: __('Open a link', 'video-background-block'), value: 'url' },
	{ label: __('Scroll to a section', 'video-background-block'), value: 'scroll' }
];

export const DEVICES = [
	{ key: 'desktop', label: __('Desktop', 'video-background-block') },
	{ key: 'tablet', label: __('Tablet', 'video-background-block') },
	{ key: 'mobile', label: __('Mobile', 'video-background-block') }
];

/** Free plugin: where the AdvertiseCard's "Get Pro Access" button goes (same link as the block's own cards). */
export const PLAN_LINK = 'admin.php?page=video-background-block-dashboard#/pricing';
