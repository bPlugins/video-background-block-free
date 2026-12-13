// Compares two captures. Usage: node diff.mjs <before.json> <after.json>
// Prints "NO DIFFERENCES" or, per page/device, the first HTML difference, changed computed styles, videos,
// iframes, plugin assets, console messages, and editor validity / dirty state / canvas values.
// Site-specific values (upload paths, post ids, WordPress' "-1" file suffixes) are normalised first, so a
// capture taken after re-creating the fixtures (or on another site) still compares.
import fs from 'fs';

const [a, b] = process.argv.slice(2).map(f => JSON.parse(fs.readFileSync(f, 'utf8')));
const N = s => String(s ?? '')
	.replace(/https?:\/\/[^/'"\s)]+\/wp-content\/uploads\/\d{4}\/\d{2}\//g, 'UPLOADS/')
	.replace(/vbbtest-([a-z-]+?)(?:-\d+)?\.(mp4|jpg)/g, 'vbbtest-$1.$2')
	.replace(/\b(post|postid|page-id|attachment_id)-\d+/g, '$1-N')
	.replace(/([?&](?:page_id|p|preview_id|preview_nonce)=)\w+/g, '$1N')
	.replace(/\[vbb id="\d+"\]/g, '[vbb id="N"]')
	.replace(/ver=[^&'"\s]+/g, 'ver=*');
const norm = h => N(h).replace(/<([a-zA-Z][\w-]*)((?:\s+[^\s=>]+(?:="[^"]*")?)+)\s*(\/?)>/g, (m, tag, attrs, sl) => '<' + tag + ' ' + (attrs.match(/[^\s=>]+(?:="[^"]*")?/g) || []).sort().join(' ') + sl + '>');
const firstDiff = (x, y) => { let i = 0; while (i < x.length && x[i] === y[i]) i++; return `…${x.slice(Math.max(0, i - 80), i + 120)}…\n   ⇢ …${y.slice(Math.max(0, i - 80), i + 120)}…`; };
// Warnings caused by the test scripts themselves, not by the plugin.
const NOISE = /interface scope is deprecated/;
const J = v => N(JSON.stringify(Array.isArray(v) ? v.filter(x => !NOISE.test(String(x))) : v));

const report = [];
console.log(`before: ${JSON.stringify(a.meta || {})}\nafter:  ${JSON.stringify(b.meta || {})}\n`);
for (const k of new Set([...Object.keys(a.front), ...Object.keys(b.front)])) {
	if (!a.front[k] || !b.front[k]) { report.push(`## ${k}: only in ${a.front[k] ? 'before' : 'after'}`); continue; }
	for (const dev of Object.keys(a.front[k])) {
		const A = a.front[k][dev], B = b.front[k][dev];
		if (!B) { report.push(`${k}/${dev}: missing in after`); continue; }
		const d = [];
		const ha = norm(A.html), hb = norm(B.html);
		if (ha !== hb) d.push('HTML differs: ' + firstDiff(ha, hb));
		const ca = Object.fromEntries(Object.entries(A.css).map(([e, v]) => [N(e), v]));
		const cb = Object.fromEntries(Object.entries(B.css).map(([e, v]) => [N(e), v]));
		let n = 0;
		for (const e of new Set([...Object.keys(ca), ...Object.keys(cb)])) {
			if (!ca[e] || !cb[e]) { if (n++ < 6) d.push(`element ${ca[e] ? 'removed' : 'added'}: ${e.slice(0, 160)}`); continue; }
			const ch = Object.keys(ca[e]).filter(p => N(ca[e][p]) !== N(cb[e][p]));
			if (ch.length && n++ < 12) d.push(`css ${e.slice(-110)}: ` + ch.map(p => `${p} ${ca[e][p]} → ${cb[e][p]}`).join('; '));
		}
		if (n > 12) d.push(`… ${n - 12} more element differences`);
		for (const f of ['videos', 'iframes', 'assets', 'logs']) if (A[f] && J(A[f]) !== J(B[f])) d.push(`${f} ${JSON.stringify(A[f])} → ${JSON.stringify(B[f])}`);
		if (d.length) report.push(`## ${k} / ${dev}\n - ` + d.join('\n - '));
	}
	const EA = a.editor[k], EB = b.editor[k];
	for (const f of ['validity', 'dirty', 'Desktop', 'Tablet', 'Mobile', 'logs']) {
		if (EA?.[f] === undefined || EB?.[f] === undefined) continue;
		if (J(EA[f]) !== J(EB[f])) report.push(`## ${k} / editor ${f}\n - ${JSON.stringify(EA[f])}\n   ⇢ ${JSON.stringify(EB[f])}`);
	}
}
console.log(report.length ? report.join('\n') : 'NO DIFFERENCES');
