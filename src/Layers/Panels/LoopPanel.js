import { __ } from '@wordpress/i18n';
import { SelectControl } from '@wordpress/components';
import { AdvertiseCard } from '../../../../bpl-tools/ProControls';
import { loopEffectOpt, loopSpeedOpt, PLAN_LINK, PRO_LOOP_EFFECTS } from '../options';

/** Free version: Pulse, Bounce and Speed. Pro options (more effects, loop count) → AdvertiseCard. */
const freeLoopEffectOpt = loopEffectOpt.filter(o => !PRO_LOOP_EFFECTS.includes(o.value));

const LoopPanel = ({ layer, update }) => {
	const loop = layer.loop || {};
	const entry = layer.entry || {};
	const repeatsForever = 'repeat' === entry.play && !(entry.repeat > 0);

	return <>
		<SelectControl
			label={__('Loop animation', 'video-background')}
			value={loop.effect || ''}
			options={freeLoopEffectOpt}
			onChange={val => update('loop', { effect: val })}
		/>

		{loop.effect && <>
			<SelectControl
				className='mt15'
				label={__('Speed', 'video-background')}
				value={String(loop.speed ?? 2)}
				options={loopSpeedOpt.map(o => ({ ...o, value: String(o.value) }))}
				onChange={val => update('loop', { speed: parseFloat(val) })}
			/>

			{entry.effect && <p className='vbbHint'>
				{repeatsForever
					? __('The entry animation repeats forever, so this loop never gets its turn. Set a repeat count, or change Play.', 'video-background')
					: __('Starts after the entry animation finishes.', 'video-background')}
			</p>}
		</>}

		<AdvertiseCard className='mt15' planLink={PLAN_LINK} />
	</>;
};

export default LoopPanel;
