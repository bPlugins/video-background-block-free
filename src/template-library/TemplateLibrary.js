import { __ } from '@wordpress/i18n';
import { useState, useRef, useLayoutEffect, useEffect } from '@wordpress/element';
import { Modal } from '@wordpress/components';

import BPLTemplateLibrary from '../../../bpl-tools/TemplateLibrary';
import { AdvertiseCard } from '../../../bpl-tools/ProControls/AdvertiseCard';

import { videoBGIcon } from '../utils/icons';

/**
 * Wiring for bpl-tools TemplateLibrary; `prefix` must match the vbb_* AJAX actions and option in Templates.php.
 *
 * Free plugin: Pro is hard-locked. `isPremium` is always false here, so Pro templates show "Get Pro" instead of
 * "Import", and the server (Templates::lockPro) never sends their content. Clicking a Pro template opens the
 * AdvertiseCard instead of leaving the editor.
 */

const PLAN_LINK = 'admin.php?page=video-background-block-dashboard#/pricing';

/** A lookalike button until clicked: the shared component fetches on mount, so it only mounts on demand. */
const TemplateLibrary = () => {
	const [opened, setOpened] = useState(false);

	if (!opened) {
		return <button className='bPlTemplatesButton' onClick={() => setOpened(true)}>
			{videoBGIcon}
			{__('Video Background Templates', 'video-background-block')}
		</button>;
	}

	return <Library />;
};

/** Mounts the real library and presses its button once (layout effect, so there is no flash). */
const Library = () => {
	// eslint-disable-next-line no-undef
	const nonce = 'undefined' !== typeof vbbtemplatenonce ? vbbtemplatenonce : '';
	// Printed by VBBPlugin::enqueueTemplateLibrary(): is the library connected, and may this user connect it?
	const { consent = {} } = window.vbbTemplateLibrary || {};
	const ref = useRef();
	const [showAd, setShowAd] = useState(false);

	useLayoutEffect(() => {
		ref.current?.querySelector('.bPlTemplatesButton')?.click();
	}, []);

	// A Pro template's "Get Pro" button (rendered by bpl-tools in a portal) opens the AdvertiseCard.
	useEffect(() => {
		const onClick = e => {
			if (e.target.closest?.('.templateImportBtn.isPro')) {
				e.preventDefault();
				e.stopPropagation();
				setShowAd(true);
			}
		};

		document.addEventListener('click', onClick, true);

		return () => document.removeEventListener('click', onClick, true);
	}, []);

	return <div ref={ref} style={{ display: 'contents' }}>
		<BPLTemplateLibrary
			prefix='vbb'
			logo={videoBGIcon}
			buttonLabel={__('Video Background Templates', 'video-background-block')}
			modalTitle={__('Video Background Templates', 'video-background-block')}

			// One tab: each template is one Video Background section.
			types={['patterns']}
			perPage={9}

			pricingUrl={PLAN_LINK}

			ajaxActionMain='vbb_templates_main'
			ajaxActionTemplates='vbb_templates'
			ajaxActionImport='vbb_template_import'
			ajaxActionCounts='vbb_template_counts'

			nonce={nonce}
			isPremium={false}

			// Connect screen: nothing is requested from the template server until an administrator connects.
			consent={{
				granted: !!consent.granted,
				canGrant: !!consent.canGrant,
				ajaxAction: 'vbb_template_consent',
				host: 'templates.bplugins.com',
				termsUrl: 'https://bplugins.com/terms-of-service/',
				privacyUrl: 'https://bplugins.com/privacy-policy/'
			}}
		/>

		{showAd && <Modal
			className='vbbTemplateProModal'
			title={__('Pro Template', 'video-background-block')}
			onRequestClose={() => setShowAd(false)}
			size='small'
		>
			<AdvertiseCard planLink={PLAN_LINK} />
		</Modal>}
	</div>;
};

export default TemplateLibrary;
