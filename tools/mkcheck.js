// Soát ngân hàng môn khác (MK): số câu mỗi bài, câu trùng, đáp án đúng dài lộ. Chạy: node tools/mkcheck.js . [pairs]
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = process.argv[2];
const el = () => ({ innerHTML: '', className: '', classList: { add() { }, remove() { } }, style: {}, querySelector: () => el(), querySelectorAll: () => [], appendChild() { }, onclick: null });
const ctx = { window: {}, console, Math, JSON, Date, Set, Map, String, Number, Array, Object, RegExp, parseFloat, parseInt, isNaN, setTimeout, clearTimeout, setInterval, clearInterval,
  document: { querySelector: () => el(), querySelectorAll: () => [], addEventListener() { }, createElement: () => el(), body: el() }, localStorage: { getItem: () => null, setItem() { } } };
ctx.window = ctx; vm.createContext(ctx);
for (const f of ['data/curriculum.js', 'js/core.js', 'js/math.js', 'js/math2.js', 'js/math35.js', 'js/toan3.js', 'js/toan5.js', 'js/toanthem.js', 'js/toanthem2.js', 'js/toanthem3.js', 'js/toanthem4.js', 'js/toanthem5.js', 'js/toanthem6.js', 'js/toanthem7.js', 'js/lang.js', 'js/english.js', 'js/nghe.js', 'js/en12.js', 'js/en35.js', 'js/entips.js', 'js/tiengviet.js', 'js/docthem.js', 'js/tiengviet1.js', 'js/docthem2.js', 'js/nguvan.js', 'js/vanthem.js', 'js/vanthem2.js', 'js/vande.js', 'js/advvan.js', 'js/advanced.js', 'js/advmath2.js', 'js/advmath3.js', 'js/advmath4.js', 'js/advmath5.js', 'js/advhard.js', 'js/vio.js', 'js/vio2.js', 'js/advtv.js', 'js/advtv2.js', 'js/content.js', 'js/monkhac.js', 'js/mk3.js', 'js/mk5.js', 'js/mk5b.js', 'js/mk4.js', 'js/mk4b.js', 'js/mk4c.js', 'js/mkdd.js', 'js/mk12.js', 'js/tin67.js', 'js/tin89.js', 'js/gdcd.js', 'js/cn69.js', 'js/khtn6.js', 'js/khtn7.js', 'js/khtn8.js', 'js/khtn9.js', 'js/lsdl6.js', 'js/lsdl7.js', 'js/lsdl8.js', 'js/lsdl9.js', 'js/mkthem3.js', 'js/mkthem5.js', 'js/mkthem5b.js', 'js/quiz.js', 'js/screens.js', 'js/dethi.js', 'js/games.js', 'js/tntv.js', 'js/khothem.js', 'js/thibank.js'])
  vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
const B = vm.runInContext('MK.BANK', ctx), nz = s => s.toLowerCase().replace(/[^\p{L}\d*/+−$<>=-]+/gu, ' ').trim();
let bad = 0, long = 0, tot = 0, min = 99; const say = (...a) => { bad++; console.log(...a); };
for (const k in B) for (const n of B[k].list) {
  const l = B[k].les[n]; if (!l.mc.length && !l.ds.length) continue;
  const t = l.mc.length + l.ds.length + (new Set(l.pairs.map(p => p[1])).size >= 3 ? l.pairs.length : 0); min = Math.min(min, t); if (t < (+k[0] <= 2 ? 14 : 15)) say('ÍT', k, n, t);
  const seen = new Map();
  l.mc.forEach(m => {
    tot++; if (m.w.length !== 3) say('SỐ ĐÁP ÁN', k, n, m.q, m.w.length);
    if (new Set([m.c, ...m.w].map(nz)).size !== m.w.length + 1 && !/[+\-*/^×:()°,]/.test(m.c + m.w)) say('TRÙNG ĐÁP ÁN', k, n, m.q);
    const q = nz(m.q); if (seen.has(q)) say('TRÙNG CÂU', k, n, m.q); seen.set(q, 1);
    if (m.c.length > 25 && m.c.length > 1.9 * Math.max(...m.w.map(x => x.length))) { long++; if (process.argv[3] === 'long') console.log('DÀI', k, n, '|', m.q, '|', m.c, '|', m.w.join(' / ')); }
    // hai câu hỏi rất giống nhau
    for (const o of l.mc) if (o !== m && o.q < m.q) { const a = new Set(nz(o.q).split(' ')), b = new Set(q.split(' ')), c = [...a].filter(x => b.has(x)).length; if (c / Math.min(a.size, b.size) > .8 && nz(o.c) === nz(m.c)) say('GẦN TRÙNG', k, n, '|', o.q, '|', m.q, '|', m.c); }
  });
  const S = l.ds.map(x => nz(x.s)); S.forEach((x, i) => { if (S.indexOf(x) !== i) say('TRÙNG Đ/S', k, n, x); });
  const P = new Map(); l.pairs.forEach(([a, b]) => { if (P.has(nz(a))) say('TRÙNG CẶP', k, n, a, '=', b, '/', P.get(nz(a))); P.set(nz(a), b); });
  if (process.argv[3] === 'pairs') console.log(k, n, '::', l.pairs.map(p => p.join(' = ')).join(' ; '));
}
// đề cấp 2 cần 2 câu tự luận mỗi đề; đòi từ 4 câu mỗi kì để các đề khác nhau
for (const k in B) { const [g, s] = k.split('|'); if (+g < 6 || s === 'tin') continue; for (const term of ['gk1', 'ck1', 'gk2', 'ck2']) { const L = ctx.MK.lessonsOf(+g, s, term), n = L.flatMap(l => l.tl).length; if (s === 'lsdl' && ['L', 'D'].some(c => L.filter(l => l.no[0] === c).flatMap(l => l.tl).length < 2)) say('LỆCH SỬ / ĐỊA', k, term); if (n < (s === 'gdcd' ? 3 : 4)) say('THIẾU TỰ LUẬN', k, term, n, '| bài chưa có:', L.filter(l => !l.tl.length).map(l => l.no + ' ' + l.title).join('; ')); } }
console.log('câu trắc nghiệm:', tot, '· bài ít nhất:', min, '· đáp án đúng dài trội:', long, '· lỗi:', bad);
