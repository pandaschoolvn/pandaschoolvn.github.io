// Kiểm tra luật mở khu vui chơi (js/hub.js) và nhật ký từng ngày (js/nhatky.js). Chạy: node tools/nkcheck.js .
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = process.argv[2] || '.';
const el = () => ({ innerHTML: '', className: '', classList: { add() { }, remove() { }, toggle() { }, contains() { } }, style: {}, querySelector: () => el(), querySelectorAll: () => [], appendChild() { }, insertAdjacentHTML() { }, after() { }, onclick: null });
let shift = 0; class D extends Date { constructor(...a) { a.length ? super(...a) : super(Date.now() + shift * 864e5); } static now() { return Date.now() + shift * 864e5; } }
const ctx = { DOMParser: class { parseFromString(h) { return { body: { textContent: h.replace(/<[^>]+>/g, ' '), querySelectorAll: () => [] }, querySelectorAll: () => [] }; } }, console, Math, JSON, Date: D, Set, Map, String, Number, Array, Object, RegExp, parseFloat, parseInt, isNaN, isFinite, setTimeout, clearTimeout, setInterval, clearInterval, performance,
  document: { querySelector: () => el(), querySelectorAll: () => [], addEventListener() { }, createElement: () => el(), body: el() }, localStorage: { getItem: () => null, setItem() { } } };
ctx.window = ctx; ctx.nextDay = n => { shift += n; }; ctx.pass = sec => { shift += sec / 86400; }; vm.createContext(ctx);
const files = [...fs.readFileSync(path.join(root, 'index.html'), 'utf8').matchAll(/<script src="([^"]+)"/g)].map(m => m[1]).filter(f => f !== 'js/cloud.js');
for (const f of files) vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
const r = vm.runInContext(`(() => {
  let ok = 0; const bad = [], T = (n, c, i) => { c ? ok++ : bad.push(n + (i !== undefined ? ' ' + JSON.stringify(i).slice(0, 300) : '')); };
  nextDay((12 - new Date().getHours()) / 24); // giữa trưa, để thử không vắt qua nửa đêm
  const p = newProfile('Thử', 5, 'green'), H = HUB, go0 = go; let went = ''; go = (n, a) => { went = n; ROUTE = { name: n, args: a || {} }; };
  const de = (s, pct, o = {}) => { ROUTE = { name: o.r ? 'ltround' : 'quiz', args: { s, g: 5, key: o.key || 'x', r: o.r } }; NK.add(p, { s, g: 5, n: 'Đề ' + s, k: 'de', r: pct * 10, m: 10, d: pct * 10, sec: 60 }, [{ q: { q: '1 + 1 = ?', art: '<svg></svg>' }, ans: '2', mine: '3' }, { q: 'x', ans: 'y', skip: true }]); return giveRewards(p, pct * 10, 10, o.r ? 'lesson' : o.kind || 'exam'); };
  const play = (sec, scr = 'adventure') => { ROUTE = { name: scr, args: {} }; went = ''; H.tick(); for (let i = 0; i < sec && !went; i++) { pass(1); H.tick(); } };
  T('đầu ngày khóa', !H.learned(p));
  de('toan', .4); T('dưới 5 điểm không tính', H.V(p).n === 0 && !NK.sum(p, todayStr()).L[0].q);
  de('toan', .8, { kind: 'lesson' }); T('bài học thường không tính', H.V(p).n === 0);
  de('toan', .8); de('toan', .9); de('tv', .5); T('thiếu Anh và đề khó', !H.learned(p) && H.V(p).n === 3, H.V(p));
  de('en', 1, { r: 7 }); T('vòng 7 chưa phải đề khó', !H.learned(p) && !H.V(p).hard, H.V(p));
  let o = de('en', 1, { r: 8 }); T('có đề khó thì mở 60 phút', H.learned(p) && H.left(p) === 3600 && o.some(x => /mở 60 phút/.test(x)), o); T('đánh dấu đề khó', NK.data(p).d[todayStr()].pop().h === 1);
  pass(1800); ROUTE.name = 'home'; H.tick(); T('không ở khu vui chơi thì không trừ giờ', H.left(p) === 3600);
  play(600); T('chơi 10 phút', Math.abs(H.left(p) - 3000) <= 2 && !went, H.left(p)); play(3); ROUTE.name = 'quiz'; H.tick();
  o = de('toan', 1); T('làm đề khi còn giờ thì không cộng thêm', H.left(p) < 3000 && H.V(p).open === 1 && o.some(x => /Giờ chơi còn/.test(x)), o);
  const tk = p.tickets; play(3100, 'advfight'); T('hết 60 phút thì khóa', went === 'hetgio' && !H.learned(p) && p.tickets === tk + 1, [went, H.left(p)]);
  T('ghi giờ chơi', Math.abs(NK.sum(p, todayStr()).play - 3600) < 3, NK.sum(p, todayStr()).play);
  de('toan', .4); T('đề dưới 5 không mở lại', !H.learned(p)); de('kh', .6); T('thêm 1 đề mở 30 phút', H.left(p) === 1800 && H.V(p).open === 2);
  play(2000); T('hết 30 phút lại khóa', !H.learned(p)); de('en', .7); de('en', .7); T('làm liền 2 đề vẫn 30 phút', H.left(p) === 1800 && H.V(p).open === 3);
  T('câu cho bố mẹ', /Đang mở lần 3, còn 30 phút/.test(H.status(p)), H.status(p)); const y = todayStr(), S = NK.sum(p, y);
  T('nhật ký đủ bài', S.L.length === 11 && S.sai === S.L.length * 2, [S.L.length, S.sai]); T('câu sai', S.L[0].w[0].join('|') === '1 + 1 = ? [có hình]|2|3' && S.L[0].w[1][2] === '', S.L[0].w);
  nextDay(1); T('sang ngày mới khóa lại', !H.learned(p) && H.V(p).n === 0); T('ngày cũ còn nguyên', NK.sum(p, y).L.length === 11 && NK.sum(p, todayStr()).L.length === 0);
  de('van', .9, { key: 'lt|5|tv|tinh' }); T('Ngữ văn tính như Tiếng Việt, cấp tỉnh là khó', H.V(p).tv === 1 && H.V(p).hard === 1); de('en', .9); de('toan', .9); T('đúng 3 đề là mở', H.V(p).n === 3 && H.left(p) === 3600);
  const t = NK.add(p, { s: 'toan', n: 'a', k: 'de', d: 3, pd: 1 }); T('chờ chấm không tính trung bình', NK.sum(p, todayStr()).avg === 9); NK.grade(p, t, 7); T('chấm xong', NK.sum(p, todayStr()).avg === 8.5, NK.sum(p, todayStr()).avg);
  // hai máy
  const d = todayStr(), v = (x) => Object.assign({ d, toan: 0, tv: 0, en: 0, n: 0, hard: 0, open: 0, u: 0, lim: 0 }, x);
  let m = H.mix(v({ toan: 1, hard: 1, n: 1 }), v({ tv: 1, en: 1, n: 2 })); T('gộp hai máy thành đủ đề', m.open === 1 && m.lim === 3600, m); m = H.mix(v({ open: 1, u: 900, lim: 3600 }), v({ open: 1, u: 3600, lim: 3600 })); T('giờ đã chơi lấy số lớn', m.u === 3600); m = H.mix(v({ open: 2, u: 5, lim: 1800 }), v({ open: 1, u: 3600, lim: 3600 })); T('lần mở mới hơn', m.open === 2 && m.u === 5); T('khác ngày', H.mix(v({ d: '2020-01-01', open: 1 }), v({})).d === d);
  const a = { d: { [d]: [{ t: 1, pd: 1, d: 2 }, { t: 2 }] }, v: { [d]: 5 } }, b = { d: { [d]: [{ t: 1, d: 8 }, { t: 3 }] }, v: { [d]: 9 } }, n = NK.mix(a, b); T('gộp nhật ký', n.d[d].length === 3 && n.d[d][0].d === 8 && !n.d[d][0].pd && n.v[d] === 9, n);
  nextDay(20); NK.add(p, { s: 'toan', n: 'a', k: 'bai', d: 9 }); const L = NK.sum(p, y); T('sau 14 ngày bỏ câu sai, giữ điểm', L.L.length === 11 && !L.L[0].w && L.sai === 22, L.sai); nextDay(60); NK.add(p, { s: 'toan', n: 'a', k: 'bai', d: 9 }); T('sau 60 ngày bỏ hẳn', NK.sum(p, y).L.length === 0);
  // trọn một bài qua màn hình câu hỏi: dung lượng một ngày học nhiều
  NK.data(p).d = {}; for (let i = 0; i < 10; i++) NK.add(p, { s: 'tv', g: 5, n: 'Đề Tiếng Việt cuối học kì 1 số ' + i, k: 'de', r: 10, m: 20, d: 5 }, Array.from({ length: 10 }, () => ({ q: 'câu hỏi dài '.repeat(30), ans: 'đáp án '.repeat(20), mine: 'con chọn '.repeat(20) }))); const kb = JSON.stringify(p.nk).length / 1024; T('một ngày rất nhiều câu sai vẫn dưới 80 KB', kb < 80, kb);
  DB.freePlay = true; T('chơi tự do', H.learned(p) && /tự do/.test(H.status(p))); DB.freePlay = false; go = go0;
  return { ok, bad };
})()`, ctx);
r.bad.forEach(x => console.log('SAI', x)); console.log('đạt', r.ok, 'sai', r.bad.length); process.exit(r.bad.length ? 1 : 0);
