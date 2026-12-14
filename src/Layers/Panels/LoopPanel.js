import { __ } from '@wordpress/i18n';
import { SelectControl } from '@wordpress/components';
import { AdvertiseCard } from '../../../../bpl-tools/ProControls/AdvertiseCard';
import { loopEffectOpt, loopSpeedOpt, PLAN_LINK } from '../options';

/** Loop effect and speed, then the upgrade card. */
const LoopPanel = ({ layer, update }) => {
	const loop = layer.loop || {};
	const entry = layer.entry || {};

	return <>
		<SelectControl
			label={__('Loop animation', 'video-background-block')}
			value={loop.effect || ''}
			options={loopEffectOpt}
			onChange={val => update('loop', { effect: val })}
		/>

		{loop.effect && <>
			<SelectControl
				className='mt15'
				label={__('Speed', 'video-background-block')}
				value={String(loop.speed ?? 2)}
				options={loopSpeedOpt.map(o => ({ ...o, value: String(o.value) }))}
				onChange={val => update('loop', { speed: parseFloat(val) })}
			/>

			{entry.effect && <p className='vbbHint'>
				{__('Starts after the entry animation finishes.', 'video-background-block')}
			</p>}
		</>}

		<AdvertiseCard className='mt15' planLink={PLAN_LINK} />
	</>;
};

export default LoopPanel;
