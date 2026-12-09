import fs from 'fs';
const M = JSON.parse(fs.readFileSync('media.json'));
const U = k => M[k].url;
const media = url => ({ id: null, url, alt: '', title: '' });
const empty = media('');
const blk = (attrs, inner) => `<!-- wp:vbb/video-bg ${JSON.stringify(attrs)} -->\n${inner}\n<!-- /wp:vbb/video-bg -->`;
const para = t => `<!-- wp:paragraph -->\n<p>${t}</p>\n<!-- /wp:paragraph -->`;
export const cases = {
  legacy1x: blk({ cId: 'abc123', video: media(U('vbbtest-red.mp4')), poster: media(U('vbbtest-poster-red.jpg')), bgOverlay: { color: '#ff000080' }, minHeight: '400px', padding: { vertical: '40px', horizontal: '10px' }, verticalAlign: 'flex-end', textAlign: 'right' }, para('Legacy 1.x content')),
  legacyString: blk({ video: U('vbbtest-red.mp4'), poster: U('vbbtest-poster-red.jpg'), bgOverlay: '#00ff0080' }, para('String-typed video/poster/bgOverlay')),
  proSelfFull: blk({
    videoSources: { desktop: { mp4: media(U('vbbtest-red.mp4')), webm: empty, ogg: empty }, tablet: { mp4: media(U('vbbtest-green.mp4')), webm: empty, ogg: empty }, mobile: { mp4: media(U('vbbtest-blue.mp4')), webm: empty, ogg: empty } },
    video: media(U('vbbtest-red.mp4')),
    posterSources: { desktop: media(U('vbbtest-poster-red.jpg')), tablet: media(U('vbbtest-poster-green.jpg')), mobile: media(U('vbbtest-poster-blue.jpg')) },
    poster: media(U('vbbtest-poster-red.jpg')),
    posterOptions: { show: true, blur: true, blurAmount: 6, dominantColor: '#123456', dominantAuto: false },
    videoFit: 'contain', focusPoint: { x: 20, y: 80 }, startTime: 1, endTime: 3, playbackRate: 2, muted: false, volume: 0.5, audioOnClick: true,
    bgOverlay: { type: 'gradient', gradient: 'linear-gradient(135deg, #ff000080, #0000ff80)' }, overlayOpacity: 0.6, overlayBlendMode: 'multiply', overlayPattern: 'dots', overlayPatternOpacity: 0.5, overlayAnimate: true, overlayNoise: true, overlayVignette: true,
    minHeight: '600px', minHeightTablet: '500px', minHeightMobile: '300px',
    padding: { vertical: '50px', horizontal: '60px' }, paddingTablet: { vertical: '30px', horizontal: '20px' }, paddingMobile: { vertical: '10px', horizontal: '5px' }
  }, para('Pro self-hosted, every option')),
  proYoutube: blk({ sourceType: 'youtube', youtubeUrl: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ&t=5', youtubeUrlMobile: 'https://youtu.be/ScMzIvxBSi4?si=x', ytNoCookie: false }, para('Pro YouTube')),
  proVimeo: blk({ sourceType: 'vimeo', vimeoUrl: 'https://vimeo.com/76979871', vimeoUrlTablet: 'https://player.vimeo.com/video/22439234' }, para('Pro Vimeo')),
  multiNested: blk({ video: media(U('vbbtest-red.mp4')), videoSources: { desktop: { mp4: media(U('vbbtest-red.mp4')), webm: empty, ogg: empty }, tablet: { mp4: empty, webm: empty, ogg: empty }, mobile: { mp4: empty, webm: empty, ogg: empty } }, minHeight: '300px' },
      `<!-- wp:heading {"vbbLayer":{"entry":{"effect":"fadeInUp"}}} -->\n<h2 class="wp-block-heading vbb-layer" data-vbb-entry="fadeInUp">Outer</h2>\n<!-- /wp:heading -->\n` +
      blk({ minHeight: '200px', bgOverlay: { color: '#0000ff80' }, align: 'wide' }, `<!-- wp:paragraph {"vbbLayer":{"entry":{"effect":"zoomIn"}}} -->\n<p class="vbb-layer" data-vbb-entry="zoomIn">Inner nested</p>\n<!-- /wp:paragraph -->`))
    + '\n\n' + blk({ minHeight: '250px', bgOverlay: { color: '#00800080' } }, para('Second sibling section')),
  hostile: blk({ minHeight: '700px;}</style><script>alert(1)</script>', minHeightTablet: 'calc(100vh - 10px)', textAlign: 'left;color:red', verticalAlign: 'center}', videoFit: 'cover;x', bgOverlay: { color: 'red;}body{display:none' }, posterSources: { desktop: media('http://x.test/a.jpg) no-repeat;}'), tablet: empty, mobile: empty }, padding: { vertical: '1px;}h1{', horizontal: '2px' }, posterOptions: { show: true, blur: true, blurAmount: '5;}', dominantColor: 'url(javascript:1)', dominantAuto: false }, youtubeUrl: "x' onload='alert(1)" }, para('Hostile values')),
  emptyBlock: `<!-- wp:vbb/video-bg /-->`,
};
// legacy rgba layer: built in browser (needs serialize)
