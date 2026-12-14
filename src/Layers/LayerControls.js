import { __ } from '@wordpress/i18n';
import { addFilter } from '@wordpress/hooks';
import { createHigherOrderComponent } from '@wordpress/compose';
import { useSelect } from '@wordpress/data';
import { InspectorControls } from '@wordpress/block-editor';
import { ToggleControl } from '@wordpress/components';

import { AccordionGroup, PanelBody } from './AccordionPanel';
import { canCarryCounter, canCarryLayer, canCarryTypography, WORD_STAGGER_BLOCKS } from './allowedLayerBlocks';
import TypographyPanel from './Panels/TypographyPanel';
import AnimationPanel from './Panels/AnimationPanel';
import LoopPanel from './Panels/LoopPanel';
import WordStaggerPanel from './Panels/WordStaggerPanel';
import CountPanel from './Panels/CountPanel';
import InteractivityPanel from './Panels/InteractivityPanel';
import PositionPanel from './Panels/PositionPanel';
import ResponsivePanel from './Panels/ResponsivePanel';

/** Layer panels, shown only on blocks that sit (at any depth) inside a `vbb/video-bg` section. */
const withLayerControls = createHigherOrderComponent(BlockEdit => props => {
	const { name, clientId, attributes, setAttributes, isSelected } = props;

	const { isInsideSection, device } = useSelect(select => {
		const inside = canCarryLayer(name) && select('core/block-editor').getBlockParentsByBlockName(clientId, 'vbb/video-bg').length > 0;

		return {
			isInsideSection: inside,
			device: inside ? (select('core/editor')?.getDeviceType?.() || 'Desktop').toLowerCase() : 'desktop'
		};
	}, [name, clientId]);

	if (!isInsideSection) {
		return <BlockEdit {...props} />;
	}

	const layer = attributes?.vbbLayer || {};

	// Free plugin: free controls are in the panels, Pro ones are replaced by an AdvertiseCard.
	const badge = __('New', 'video-background-block');

	/** `replace` for controls that return their whole value (Typography), where cleared means absent. */
	const update = (section, changes, replace = false) => setAttributes({
		vbbLayer: { ...layer, [section]: replace ? changes : { ...(layer[section] || {}), ...changes } }
	});

	const panelProps = { layer, update, blockName: name, clientId, device };

	return <>
		<BlockEdit {...props} />

		{/* Only while selected, or every block's panels would pile into the sidebar. */}
		{isSelected && <InspectorControls>
			<AccordionGroup>
				{canCarryTypography(name) && <PanelBody title={__('Typography', 'video-background-block')} initialOpen={false} badge={badge}>
					<TypographyPanel {...panelProps} />
				</PanelBody>}

				<PanelBody title={__('Animation', 'video-background-block')} initialOpen={false} badge={badge}>
					<AnimationPanel {...panelProps} />
				</PanelBody>

				<PanelBody title={__('Loop Animation', 'video-background-block')} initialOpen={false} badge={badge}>
					<LoopPanel {...panelProps} />
				</PanelBody>

				{WORD_STAGGER_BLOCKS.includes(name) && <PanelBody title={__('Word by Word', 'video-background-block')} initialOpen={false} badge={badge}>
					<WordStaggerPanel {...panelProps} />
				</PanelBody>}

				{canCarryCounter(name) && <PanelBody title={__('Number Counter', 'video-background-block')} initialOpen={false} badge={badge}>
					<CountPanel {...panelProps} />
				</PanelBody>}

				<PanelBody title={__('Hover & Click', 'video-background-block')} initialOpen={false} badge={badge}>
					<InteractivityPanel {...panelProps} />
				</PanelBody>

				<PanelBody title={__('Layout & Sizing', 'video-background-block')} initialOpen={false} badge={badge}>
					<ToggleControl
						label={__('Fit to Content', 'video-background-block')}
						checked={Boolean(layer.fitContent)}
						onChange={val => update('fitContent', val, true)}
						help={__('Shrinks the block to hug its content instead of stretching full width.', 'video-background-block')}
					/>
				</PanelBody>

				<PanelBody title={__('Position', 'video-background-block')} initialOpen={false} badge={badge}>
					<PositionPanel {...panelProps} />
				</PanelBody>

				<PanelBody title={__('Responsive', 'video-background-block')} initialOpen={false} badge={badge}>
					<ResponsivePanel {...panelProps} />
				</PanelBody>
			</AccordionGroup>
		</InspectorControls>}

	</>;
}, 'withVbbLayerControls');

addFilter('editor.BlockEdit', 'vbb/layer-controls', withLayerControls);
