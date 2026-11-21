import { __ } from '@wordpress/i18n';
import { Button, SelectControl } from '@wordpress/components';
import { AdvertiseCard } from '../../../../bpl-tools/ProControls';
import { entryDelayOpt, entryEffectOpt, PLAN_LINK, PRO_ENTRY_EFFECTS } from '../options';
import { isEffectName } from '../utils';

/** The block's element on the editor canvas (iframed or not). */
const getCanvasBlock = clientId => {
	const selector = `[data-block="${clientId}"]`;
	const canvas = document.querySelector('iframe[name="editor-canvas"]');

	return canvas?.contentDocument?.querySelector(selector) || document.querySelector(selector);
};

/** Plays the entry once on the canvas; the canvas otherwise keeps everything still so it stays editable. */
const previewEntry = (clientId, effect) => {
	const el = getCanvasBlock(clientId);
	if (!el || !isEffectName(effect)) return;

	// Finish any earlier preview first, so its listener and safety timer cannot cut this one short.
	el._vbbPreviewDone?.();

	const classes = ['vbb-previewing', 'animate__animated', `animate__${effect}`];
	el.classList.remove(...classes);
	void el.offsetWidth;
	el.classList.add(...classes);

	let timer = null;
	const done = () => {
		clearTimeout(timer);
		el.classList.remove(...classes);
		el.removeEventListener('animationend', onEnd);
		if (el._vbbPreviewDone === done) el._vbbPreviewDone = null;
	};
	const onEnd = e => {
		if (e.target === el) done();
	};

	el._vbbPreviewDone = done;
	el.addEventListener('animationend', onEnd);
	// Safety net if the animation never fires (e.g. reduced motion).
	timer = setTimeout(done, 12000);
};

const PRESET_DELAYS = entryDelayOpt.map(o => o.value);

/** Free version: the basic effects (plays once), "Start after" presets and Preview. Pro options → AdvertiseCard. */
const freeEntryEffectOpt = entryEffectOpt.filter(o => !PRO_ENTRY_EFFECTS.includes(o.value));

const AnimationPanel = ({ layer, update, clientId }) => {
	const entry = layer.entry || {};

	return <>
		<SelectControl
			label={__('Entry animation', 'video-background')}
			value={entry.effect || ''}
			options={freeEntryEffectOpt}
			onChange={val => update('entry', { effect: val })}
			help={entry.effect ? __('Plays once, when the section scrolls into view.', 'video-background') : undefined}
		/>

		{entry.effect && <>
			<SelectControl
				className='mt15'
				label={__('Start after', 'video-background')}
				value={String(PRESET_DELAYS.includes(entry.delay) ? entry.delay : 0)}
				options={entryDelayOpt.map(o => ({ ...o, value: String(o.value) }))}
				onChange={val => update('entry', { delay: parseFloat(val) || undefined })}
			/>

			<Button className='mt15' variant='secondary' onClick={() => previewEntry(clientId, entry.effect)}>
				{__('Preview animation', 'video-background')}
			</Button>

			<p className='vbbHint'>{__('Animations play on the published page. The editor stays still so the block remains editable.', 'video-background')}</p>
		</>}

		<AdvertiseCard className='mt15' planLink={PLAN_LINK} />
	</>;
};

export default AnimationPanel;
