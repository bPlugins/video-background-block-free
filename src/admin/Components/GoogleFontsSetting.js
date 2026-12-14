import { useState, useEffect } from 'react';
import { __ } from '@wordpress/i18n';

import useWPAjax from '../../../../bpl-tools/hooks/useWPAjax';

/**
 * "Load Google Fonts" card on the dashboard Settings page (shown above the Danger Zone of bpl-tools Admin/Settings).
 * Off by default: fonts chosen in a layer's Typography load from Google only after an administrator turns this on.
 * Saved by the AJAX action video_background_block_save_google_fonts (includes/Layers.php, saveGoogleFonts).
 * Uses the Settings page's classes.
 */
const GoogleFontsSetting = ({ googleFonts = false, googleFontsNonce = '' }) => {
	const [enabled, setEnabled] = useState(true === googleFonts);
	const [notice, setNotice] = useState('');

	const { data, saveData, isLoading, error } = useWPAjax('video_background_block_save_google_fonts', { nonce: googleFontsNonce }, false);

	useEffect(() => {
		if (data) {
			setEnabled(true === data.enabled);
			setNotice(data.message || '');
		}
	}, [data]);

	useEffect(() => {
		if (error) {
			setNotice(__('Failed to save setting.', 'video-background-block'));
		}
	}, [error]);

	const toggle = () => {
		if (isLoading) {
			return;
		}
		setNotice('');
		saveData({ enabled: String(!enabled) });
	};

	return <section className='settingsCard'>
		<header className='settingsCardHead'>
			<div>
				<h2>{__('Load Google Fonts', 'video-background-block')}</h2>
				<p>{__('When this is on, a Google font chosen in the Typography of a block inside a Video Background section is loaded from Google Fonts (fonts.googleapis.com and fonts.gstatic.com) on the pages that show it and in the editor. Each visitor\'s browser then sends its IP address and the requested font to Google. When it is off, nothing is loaded from Google and the text uses the font only if the theme or the visitor\'s device has it.', 'video-background-block')}</p>
			</div>
		</header>

		<footer className='settingsCardFoot'>
			<div className='toggleRow'>
				<label className='settingsToggle'>
					<input type='checkbox' checked={enabled} onChange={toggle} disabled={isLoading} aria-label={__('Load Google Fonts', 'video-background-block')} />
					<span className='toggleSlider' />
				</label>

				<div className='toggleLabel'>
					<strong>{enabled ? __('Google Fonts are ON', 'video-background-block') : __('Google Fonts are OFF', 'video-background-block')}</strong>
					<span>{notice || (enabled ? __('Chosen fonts load from Google', 'video-background-block') : __('Nothing is loaded from Google', 'video-background-block'))}</span>
				</div>
			</div>

			{isLoading && <span className='settingsSaving'>{__('Saving…', 'video-background-block')}</span>}
		</footer>
	</section>;
};

export default GoogleFontsSetting;
