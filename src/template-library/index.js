/**
 * Template Library: a header-toolbar button that opens the shared bpl-tools library modal
 * (same setup as B Slider's src/template-library/index.js). Built as its own webpack entry (build/template-library.js)
 * and enqueued by VBBPlugin::enqueueTemplateLibrary() in index.php. Backend: includes/Templates/Templates.php.
 */
import { subscribe } from '@wordpress/data';
import domReady from '@wordpress/dom-ready';
// `@wordpress/element`, not `react-dom/client`, which would bundle a second React.
import { createRoot } from '@wordpress/element';

import './style.scss';
import TemplateLibrary from './TemplateLibrary';

/** Header toolbars across editor versions; the button is re-placed whenever the header re-renders. */
const TOOLBARS = [
	'.editor-document-tools',
	'.editor-header__toolbar',
	'.edit-post-header-toolbar',
	'.editor-header__center',
	'.editor-header',
	'.edit-post-header'
];

/** The shared component needs the `wp.ajax` global (wp-util, enqueued by Templates.php). */
const whenAjaxReady = run => {
	if (window.wp?.ajax) {
		run();
		return;
	}

	let waited = 0;
	const timer = setInterval(() => {
		waited += 100;

		if (window.wp?.ajax || waited >= 10000) {
			clearInterval(timer);
			run();
		}
	}, 100);
};

const mountTemplateLibrary = () => {
	// Only in a full block editor with a header (not, for example, the widgets screen).
	if (!document.querySelector('#editor, .block-editor, .edit-post-layout, .editor-editor-interface') && !window.wp?.editPost && !window.wp?.editor) {
		return;
	}

	const wrap = document.createElement('div');
	wrap.classList.add('vbbTemplateLibrary');
	whenAjaxReady(() => createRoot(wrap).render(<TemplateLibrary />));

	const place = () => {
		if (wrap.isConnected) return;

		// The header toolbar is a WordPress "accessible toolbar": every focusable element in it must carry
		// data-toolbar-item, otherwise WordPress logs a deprecation warning and turns off arrow-key navigation for
		// the whole toolbar. WordPress checks only when elements are added, so the button is marked before insertion.
		const button = wrap.querySelector('.bPlTemplatesButton');
		if (!button) return;
		button.setAttribute('data-toolbar-item', 'true');

		for (const selector of TOOLBARS) {
			const toolbar = document.querySelector(selector);
			if (toolbar) {
				toolbar.appendChild(wrap);
				return;
			}
		}
	};

	new MutationObserver(place).observe(document.body, { childList: true, subtree: true });
	new MutationObserver(place).observe(wrap, { childList: true, subtree: true }); // the button is rendered while `wrap` is detached
	subscribe(place);
	place();
};

domReady(mountTemplateLibrary);
