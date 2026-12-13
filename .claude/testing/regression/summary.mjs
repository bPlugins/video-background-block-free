// Prints a Markdown summary of one capture: per page and device, the section's height, padding, overlay, poster,
// video / iframe, alignment; plus editor validity and console messages. Usage: node summary.mjs <capture.json>
import fs from 'fs';

const c = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const short = s => String(s ?? '').replace(/https?:\/\/[^'")\s]+\/(vbbtest-[\w-]+?)(?:-\d+)?\.(mp4|jpg)/g, '$1.$2').replace(/https:\/\/www\.(youtube(?:-nocookie)?\.com|player\.vimeo\.com)\/(?:embed|video)\/([\w-]+)\?.*/, '$1/$2');
const rows = [];
for (const [k, devs] of Object.entries(c.front)) {
	for (const [dev, s] of Object.entries(devs)) {
		const secs = Object.entries(s.css).filter(([p]) => /div#vbbVideoBG-\d+\.[^>]*$/.test(p));
		const val = (p, sel) => { const e = Object.entries(s.css).find(([q]) => q.startsWith(p) && q.endsWith(sel)); return e ? e[1] : {}; };
		const sections = secs.map(([p, v]) => {
			const base = p.replace(/^\d+:/, '');
			const find = suffix => Object.entries(s.css).find(([q]) => q.replace(/^\d+:/, '').startsWith(base + '>') && q.replace(/^\d+:/, '').slice(base.length + 1).startsWith(suffix) && !q.replace(/^\d+:/, '').slice(base.length + 1).includes('>'))?.[1] || {};
			const content = find('div.vbbVideoContent'), overlay = find('div.vbbVideoOverlay'), poster = find('div.vbbPosterLayer');
			return `${base.match(/#(vbbVideoBG-\d+)[^#]*$/)[1]}: h ${v.box.split('x')[1]} · pad ${content.paddingTop || '-'}/${content.paddingLeft || '-'} · ${content.justifyContent || '-'}/${content.textAlign || '-'} · overlay ${overlay.backgroundColor || ''}${overlay.backgroundImage && overlay.backgroundImage !== 'none' ? ' + ' + overlay.backgroundImage.slice(0, 40) : ''} op ${overlay.opacity || '-'} ${overlay.mixBlendMode && overlay.mixBlendMode !== 'normal' ? overlay.mixBlendMode : ''} · poster ${short(poster.backgroundImage).replace(/url\("?(.*?)"?\)/, '$1') || '-'} ${poster.display === 'none' ? '(hidden)' : ''}`;
		});
		rows.push(`| ${k} | ${dev} | ${sections.join('<br>') || '—'} | ${s.videos.map(v => `${v.src}${v.muted ? '' : ' 🔊'}${v.rate !== 1 ? ' ×' + v.rate : ''}`).join(', ') || '—'} | ${s.iframes.map(short).join(', ') || '—'} | ${s.logs.length ? s.logs.map(l => l.slice(0, 60)).join('; ') : 'clean'} |`);
	}
}
console.log(`Capture ${c.meta?.label} · plugin ${c.meta?.pluginCommit}${c.meta?.pluginDirty ? ` (+${c.meta.pluginDirty} uncommitted files)` : ''} · bpl-tools ${c.meta?.bplToolsCommit} · ${c.meta?.when}\n`);
console.log('| Page | Device | Sections (height · padding top/left · vertical/text align · overlay · poster) | Video | Iframe | Console |\n|---|---|---|---|---|---|');
console.log(rows.join('\n'));
console.log('\n| Page | Editor validity | Dirty on open | Console |\n|---|---|---|---|');
for (const [k, e] of Object.entries(c.editor)) {
	const invalid = (e.validity || []).filter(l => l.includes('INVALID'));
	const NOISE = /interface scope is deprecated/;
	console.log(`| ${k} | ${invalid.length ? invalid.map(s => s.trim()).join(', ') : `all valid (${(e.validity || []).length} blocks)`} | ${e.dirty ? 'yes' : 'no'} | ${(e.logs || []).filter(l => !NOISE.test(l)).map(l => l.slice(9, 70)).join('; ') || 'clean'} |`);
}
