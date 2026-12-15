const fs = require('fs'); const postcss = require('postcss');
const [oldF, newF] = process.argv.slice(2);
const parse = f => postcss.parse(fs.readFileSync(f, 'utf8'));
const O = parse(oldF), N = parse(newF);
const kf = root => { const m = {}; root.walkAtRules(/keyframes$/, a => { m[a.params] = a.nodes.map(n => n.toString().replace(/\s+/g, '')).join('|'); }); return m; };
const ok = kf(O), nk = kf(N);
const EFF = ['bounce','bounceIn','fadeIn','fadeInDown','fadeInLeft','fadeInRight','fadeInUp','flash','flipInX','headShake','pulse','slideInDown','slideInLeft','slideInRight','slideInUp','swing','zoomIn'];
let bad = 0;
for (const e of EFF) { const same = ok[e] && ok[e] === nk['vbb-' + e]; if (!same) { bad++; console.log('KEYFRAME DIFF', e, !!ok[e], !!nk['vbb-' + e]); } }
// vbb* keyframes from the plugin's own style must be byte-identical.
for (const k of Object.keys(ok).filter(k => /^vbb/.test(k))) if (ok[k] !== nk[k]) { bad++; console.log('VBB KEYFRAME DIFF', k); }
// Declarations of each .animate__X class (old global vs new scoped).
const decls = (root, sel) => { const out = []; root.walkRules(r => { const parts = r.selectors.map(s => s.replace(/:where\(\.wp-block-vbb-video-bg\)\s*/, '')); if (parts.includes(sel)) r.walkDecls(d => out.push(`${d.prop}:${d.value}`)); }); return out; };
const norm = a => a.map(s => s.replace(/var\(--animate-(duration|delay|repeat)(,[^)]*)?\)/g, 'var(--animate-$1)').replace(/\b(vbb-)/g, '')).sort().join(';');
for (const e of [...EFF, 'animated']) { const o = norm(decls(O, `.animate__${e}`)), n = norm(decls(N, `.animate__${e}`)); if (o !== n) { bad++; console.log('CLASS DIFF', e, '\n old', o, '\n new', n); } }
for (const m of ['animate__infinite','animate__repeat-1','animate__repeat-2','animate__repeat-3','animate__delay-1s','animate__delay-2s','animate__faster','animate__fast','animate__slow','animate__slower']) { const o = norm(decls(O, '.' + m)), n = norm(decls(N, '.' + m)); console.log('modifier', m, o === n ? 'same' : `old[${o}] new[${n}]`); }
// Rules that are not animate.css must be unchanged.
const other = root => { const s = []; root.walkRules(r => { if (r.parent.type === 'atrule' && /keyframes/.test(r.parent.name)) return; if (/animate__/.test(r.selector)) return; s.push(r.toString().replace(/\s+/g, '')); }); return s; };
const oo = other(O), nn = other(N); const setN = new Set(nn), setO = new Set(oo);
console.log('non-animate rules old', oo.length, 'new', nn.length, 'missing-in-new', oo.filter(x => !setN.has(x)).length, 'extra-in-new', nn.filter(x => !setO.has(x)).length);
console.log(oo.filter(x => !setN.has(x)).slice(0, 5).join('\n'));
console.log(nn.filter(x => !setO.has(x)).slice(0, 5).join('\n'));
console.log('animate keyframes in old not kept:', Object.keys(ok).filter(k => !/^vbb/.test(k) && !EFF.includes(k)).length, 'bad', bad);
