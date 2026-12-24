// Kiểm tra Ôn câu sai (js/onsai.js): lịch ôn, thưởng, câu cùng kiểu khác số, gộp hai máy. Chạy: node tools/onsaicheck.js .
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = process.argv[2] || '.';
const el = () => ({ innerHTML: '', className: '', classList: { add() { }, remove() { }, toggle() { }, contains() { } }, style: {}, querySelector: () => el(), querySelectorAll: () => [], appendChild() { }, insertAdjacentHTML() { }, after() { }, onclick: null });
let shift = 0; class D extends Date { constructor(...a) { a.length ? super(...a) : super(Date.now() + shift * 864e5); } static now() { return Date.now() + shift * 864e5; } }
const ctx = { DOMParser: class { parseFromString(h) { return { body: { textContent: h.replace(/<[^>]+>/g, ' '), querySelectorAll: () => [] }, querySelectorAll: () => [] }; } }, console, Math, JSON, Date: D, Set, Map, String, Number, Array, Object, RegExp, parseFloat, parseInt, isNaN, isFinite, setTimeout, clearTimeout, setInterval, clearInterval, performance,
  document: { querySelector: () => el(), querySelectorAll: () => [], addEventListener() { }, createElement: () => el(), body: el() }, localStorage: { getItem: () => null, setItem() { } } };
ctx.window = ctx; ctx.nextDay = n => { shift += n; }; vm.createContext(ctx);
const files = [...fs.readFileSync(path.join(root, 'index.html'), 'utf8').matchAll(/<script src="([^"]+)"/g)].map(m => m[1]).filter(f => f !== 'js/cloud.js');
for (const f of files) vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
const r = vm.runInContext(`(() => {
  let ok = 0; const bad = [], T = (n, c, i) => { c ? ok++ : bad.push(n + (i ? ' ' + JSON.stringify(i).slice(0, 300) : '')); };
  const S = ONSAI, p = newProfile('Thử', 3, 'green'), A = { g: 3, s: 'toan', key: '3|toan|0|0', mode: 'lesson', title: 'x' }; ROUTE.name = 'quiz'; ROUTE.args = { s: 'on' };
  const Qs = Array.from({ length: 6 }, (_, i) => ({ type: 'mc', q: 'Câu ' + i + ' ?', ch: ['đ' + i, 's1', 's2', 's3'], a: 0, ex: '' }));
  const review = good => { const L = S.due(p), qs = L.slice(0, 10).map(S.ask); return S.finish(p, { meta: Object.fromEntries(L.map(x => [x.id, { s: x.s, g: x.g }])) }, qs.map(q => ({ q, ok: good, ans: '', mine: '' })), 60); };
  T('ghi 6 câu', S.take(p, A, Qs.map(q => ({ q, ok: false }))) === 6); S.take(p, A, [{ q: { ...Qs[0], q: 'y' }, ok: true }, { q: { ...Qs[0], q: 'z' }, ok: false, skip: true }]);
  T('câu đúng, câu bỏ trống không ghi', p.on.q.length === 6); T('hôm nay chưa ôn', S.due(p).length === 0);
  S.take(p, A, [{ q: Qs[0], ok: false }]); T('sai lại không ghi trùng', p.on.q.length === 6 && p.on.q[0].w === 2);
  nextDay(1); T('mai ôn đủ', S.due(p).length === 6); const t0 = p.tickets, d0 = p.day.done; let out = review(true);
  T('thưởng như bài học', p.tickets === t0 + 2 && out.some(x => /\\+15 lá/.test(x)), out); T('không tính nhiệm vụ môn', !p.quest.done.toan && !p.quest.done.tv && !p.quest.done.en);
  T('số liệu phụ huynh', p.tk.d[todayStr()].toan[1] === 6); T('hết câu', S.due(p).length === 0);
  nextDay(2); T('2 ngày chưa tới', S.due(p).length === 0); nextDay(1); T('3 ngày tới lần 2', S.due(p).length === 6);
  S.take(p, A, [{ q: Qs[1], ok: false }]); T('sai lại thì lùi về ngày mai', p.on.q.find(x => x.q.q === Qs[1].q).n === 0 && S.due(p).length === 5); review(true);
  nextDay(7); review(true); T('đúng 3 lần là thuộc', p.on.k === 5 && p.on.q.length === 1, p.on.q);
  nextDay(3); const b = p.bamboo, t1 = p.tickets; review(false); T('ôn sai: ngày mai ôn lại', p.on.q.length === 1 && p.on.q[0].n === 0 && S.due(p).length === 0);
  T('lượt ít câu không có vé', p.tickets === t1 && p.bamboo === b);
  // nhiều câu: có giới hạn
  S.take(p, A, Array.from({ length: 90 }, (_, i) => ({ q: { type: 'input', q: 'n' + i, ans: i, ex: '' }, ok: false }))); T('tối đa ' + S.MAX, p.on.q.length === S.MAX);
  nextDay(1); review(true); const t2 = p.tickets; review(true); T('mỗi ngày thưởng một lượt', p.tickets === t2);
  // gộp hai máy
  const x = (id, t) => ({ id, t, n: 0, w: 1, q: {}, due: '2026-01-01' }), n = Date.now(), m = S.mix({ q: [x('a', n), x('b', n)], ok: { c: n + 5 }, k: 1 }, { q: [x('a', n + 9), x('c', n), x('d', n)], ok: { b: n + 1 }, k: 3 });
  T('gộp', m.q.map(y => y.id).join() === 'a,d' && m.q[0].t === n + 9 && m.k === 3, m); T('gộp một bên trống', S.mix(null, m) === m && S.mix(m, undefined) === m);
  // câu thật: mọi bài lớp 3, 5
  let real = 0, sim = 0, tot = 0, big = 0; const type = {}, bigs = {};
  const test = (q, s, g) => {
    const z = { on: {} }, k = S.take(z, { s, g }, [{ q, ok: false }]); real++; type[q.type] = (type[q.type] || 0) + 1; if (!k) { big++; const w = s + g + ':' + (q.sk || q.q.slice(0, 40)); bigs[w] = (bigs[w] || 0) + 1; return; }
    const i = z.on.q[0], a = S.ask(i); if (q.ch) T('đáp án sau khi đảo', String(a.ch[a.a]) === String(q.ch[q.a]), q);
    else if (q.type !== 'input') T('giữ câu nhiều ý', JSON.stringify([a.items, a.parts, a.left, a.tiles, a.ans]) === JSON.stringify([q.items, q.parts, q.left, q.tiles, q.ans]), q);
    if (s === 'toan' && q.src && /\\d/.test(q.q)) { tot++; i.n = 1; const y = S.similar(i); if (y) { sim++; T('câu tương tự khác câu cũ', S.idOf(y) !== i.id); } }
  };
  const end = Date.now() + 45000;
  for (const g of [3, 5]) SUBJECTS(g).forEach(({ id: s }) => topicsOf(g, s).forEach((t, ci) => t.l.forEach((_, li) => { if (Date.now() > end) return; const r = resolveLesson(g, s, ci, li); if (r.gen) for (let i = 0; i < 6; i++) { const q = r.gen(); if (q) test(q, s, g); } })));
  for (const g of [3, 5]) SUBJECTS(g).forEach(({ id: s }) => DETHI.TERMS.forEach(([t]) => { for (let k = 1; k <= 3; k++) { const d = DETHI.buildDe(g, s, t, k); if (d) d.qs.forEach(q => { test(q, s, g); if (/listen|nghe/i.test(q.sec || '')) T('câu nghe có tiếng', q.say || q.pass || q.art, q); }); } }));
  return { ok, bad, bigs, real, big, sim, tot, type, hết_giờ: Date.now() > end };
})()`, ctx);
console.log('câu thật', r.real, JSON.stringify(r.type), '· quá dài không lưu', r.big, JSON.stringify(r.bigs), '· có câu cùng kiểu', r.sim + '/' + r.tot, r.hết_giờ ? '· DỪNG SỚM' : '');
r.bad.slice(0, 15).forEach(b => console.log('SAI', b)); console.log('đạt', r.ok, 'sai', r.bad.length); process.exit(r.bad.length ? 1 : 0);
