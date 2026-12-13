// Fixture content that old users can have in post_content. Hand-written block comments, so they do not depend on
// the current editor code. `media` maps the uploaded test file name to its URL on the test site.
export function buildCases(media) {
	const U = k => media[k].url;
	const m = url => ({ id: null, url, alt: '', title: '' });
	const E = m('');
	const blk = (a, inner) => `<!-- wp:vbb/video-bg ${JSON.stringify(a)} -->\n${inner}\n<!-- /wp:vbb/video-bg -->`;
	const p = t => `<!-- wp:paragraph -->\n<p>${t}</p>\n<!-- /wp:paragraph -->`;
	const yt = 'https://www.youtube.com/watch?v=aqz-KE-bpKQ';
	const dev = (d, t, mo) => ({ desktop: { mp4: d, webm: E, ogg: E }, tablet: { mp4: t, webm: E, ogg: E }, mobile: { mp4: mo, webm: E, ogg: E } });

	return {
		// 1.0.x shape: legacy video/poster objects + cId, no videoSources.
		legacy1x: blk({ cId: 'abc123', video: m(U('vbbtest-red.mp4')), poster: m(U('vbbtest-poster-red.jpg')), bgOverlay: { color: '#ff000080' }, minHeight: '400px', padding: { vertical: '40px', horizontal: '10px' }, verticalAlign: 'flex-end', textAlign: 'right' }, p('Legacy 1.x content')),
		// Wrong types (never released, but must not fatal).
		legacyString: blk({ video: U('vbbtest-red.mp4'), poster: U('vbbtest-poster-red.jpg'), bgOverlay: '#00ff0080' }, p('String-typed video/poster/bgOverlay')),
		// Exactly what the Free sidebar saves today (desktop MP4 + WebM, desktop poster, alignment).
		freeUi: blk({ videoSources: { desktop: { mp4: m(U('vbbtest-red.mp4')), webm: m(U('vbbtest-green.mp4')), ogg: E }, tablet: { mp4: E, webm: E, ogg: E }, mobile: { mp4: E, webm: E, ogg: E } }, posterSources: { desktop: m(U('vbbtest-poster-red.jpg')), tablet: E, mobile: E }, video: m(U('vbbtest-red.mp4')), poster: m(U('vbbtest-poster-red.jpg')), verticalAlign: 'flex-start', textAlign: 'left' }, p('Free UI output')),
		// Pro-saved, every section option.
		proSelfFull: blk({
			videoSources: dev(m(U('vbbtest-red.mp4')), m(U('vbbtest-green.mp4')), m(U('vbbtest-blue.mp4'))), video: m(U('vbbtest-red.mp4')),
			posterSources: { desktop: m(U('vbbtest-poster-red.jpg')), tablet: m(U('vbbtest-poster-green.jpg')), mobile: m(U('vbbtest-poster-blue.jpg')) }, poster: m(U('vbbtest-poster-red.jpg')),
			posterOptions: { show: true, blur: true, blurAmount: 6, dominantColor: '#123456', dominantAuto: false },
			videoFit: 'contain', focusPoint: { x: 20, y: 80 }, startTime: 1, endTime: 3, playbackRate: 2, muted: false, volume: 0.5, audioOnClick: true,
			bgOverlay: { type: 'gradient', gradient: 'linear-gradient(135deg, #ff000080, #0000ff80)' }, overlayOpacity: 0.6, overlayBlendMode: 'multiply', overlayPattern: 'dots', overlayPatternOpacity: 0.5, overlayAnimate: true, overlayNoise: true, overlayVignette: true,
			minHeight: '600px', minHeightTablet: '500px', minHeightMobile: '300px',
			padding: { vertical: '50px', horizontal: '60px' }, paddingTablet: { vertical: '30px', horizontal: '20px' }, paddingMobile: { vertical: '10px', horizontal: '5px' }
		}, p('Pro self-hosted, every option')),
		// Remaining overlay / poster / playback branches, one section each.
		overlayVariants: [
			blk({ overlayPattern: 'grid', overlayBlendMode: 'screen', bgOverlay: { color: '#0000ff66' }, minHeight: '260px', align: 'wide', className: 'my-custom-class' }, p('grid + screen + wide + custom class')),
			blk({ overlayPattern: 'diagonal', overlayPatternOpacity: 0.8, overlayAnimate: true, minHeight: '260px', videoFit: 'fill' }, p('diagonal + animated + fill')),
			blk({ posterSources: { desktop: m(U('vbbtest-poster-blue.jpg')), tablet: E, mobile: E }, posterOptions: { show: false, blur: false, blurAmount: 12, dominantColor: '#ff00ff', dominantAuto: true }, minHeight: '260px', muted: false }, p('poster hidden + unmuted')),
			blk({ bgOverlay: { type: 'gradient', gradient: 'linear-gradient(90deg,#ff000099,#00ff0099)' }, overlayOpacity: 0.3, minHeight: '50vh', padding: { vertical: '5em', horizontal: '10%' } }, p('gradient overlay, vh/em/% units'))
		].join('\n\n'),
		proYoutube: blk({ sourceType: 'youtube', youtubeUrl: `${yt}&t=5`, youtubeUrlMobile: 'https://youtu.be/ScMzIvxBSi4?si=x', ytNoCookie: false }, p('Pro YouTube')),
		ytTablet: blk({ sourceType: 'youtube', youtubeUrl: yt, youtubeUrlTablet: 'https://youtu.be/ScMzIvxBSi4' }, p('YouTube with tablet URL only')),
		proVimeo: blk({ sourceType: 'vimeo', vimeoUrl: 'https://vimeo.com/76979871', vimeoUrlTablet: 'https://player.vimeo.com/video/22439234' }, p('Pro Vimeo')),
		badEmbeds: [blk({ sourceType: 'youtube', youtubeUrl: 'not a url', minHeight: '200px' }, p('Bad YouTube URL')), blk({ sourceType: 'vimeo', vimeoUrl: '', minHeight: '200px' }, p('Empty Vimeo URL'))].join('\n\n'),
		tabletOnly: blk({ videoSources: dev(m(U('vbbtest-red.mp4')), m(U('vbbtest-green.mp4')), E), video: m(U('vbbtest-red.mp4')), posterSources: { desktop: m(U('vbbtest-poster-red.jpg')), tablet: m(U('vbbtest-poster-green.jpg')), mobile: E }, minHeight: '500px', minHeightTablet: '400px', padding: { vertical: '40px', horizontal: '40px' }, paddingTablet: { vertical: '20px', horizontal: '20px' } }, p('Tablet values only')),
		multiNested: blk({ video: m(U('vbbtest-red.mp4')), videoSources: dev(m(U('vbbtest-red.mp4')), E, E), minHeight: '300px' },
			`<!-- wp:heading {"vbbLayer":{"entry":{"effect":"fadeInUp"}}} -->\n<h2 class="wp-block-heading vbb-layer" data-vbb-entry="fadeInUp">Outer</h2>\n<!-- /wp:heading -->\n` +
			blk({ minHeight: '200px', bgOverlay: { color: '#0000ff80' }, align: 'wide' }, `<!-- wp:paragraph {"vbbLayer":{"entry":{"effect":"zoomIn"}}} -->\n<p class="vbb-layer" data-vbb-entry="zoomIn">Inner nested</p>\n<!-- /wp:paragraph -->`))
			+ '\n\n' + blk({ minHeight: '250px', bgOverlay: { color: '#00800080' } }, p('Second sibling section')),
		kses: blk({ minHeight: '300px' }, p('inside') + `\n<!-- wp:embed {"url":"${yt}","type":"video","providerNameSlug":"youtube","responsive":true} -->\n<figure class="wp-block-embed is-type-video is-provider-youtube wp-block-embed-youtube"><div class="wp-block-embed__wrapper">\n${yt}\n</div></figure>\n<!-- /wp:embed -->\n<!-- wp:search {"label":"Search","buttonText":"Search"} /-->\n<!-- wp:html -->\n<form action="/"><input type="text" name="s"></form>\n<!-- /wp:html -->`),
		hostile: blk({ minHeight: '700px;}</style><script>alert(1)</script>', minHeightTablet: 'calc(100vh - 10px)', textAlign: 'left;color:red', verticalAlign: 'center}', videoFit: 'cover;x', bgOverlay: { color: 'red;}body{display:none' }, posterSources: { desktop: m('http://x.test/a.jpg) no-repeat;}'), tablet: E, mobile: E }, padding: { vertical: '1px;}h1{', horizontal: '2px' }, posterOptions: { show: true, blur: true, blurAmount: '5;}', dominantColor: 'url(javascript:1)', dominantAuto: false }, youtubeUrl: "x' onload='alert(1)" }, p('Hostile values')),
		emptyBlock: '<!-- wp:vbb/video-bg /-->'
	};
}
