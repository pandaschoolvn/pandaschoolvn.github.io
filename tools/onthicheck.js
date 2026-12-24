// Kiểm tra Lộ trình ôn thi (js/onthi.js), lớp 1–9, cuối kì 1 và cuối năm. Chạy: node tools/onthicheck.js . [show <lớp>]
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = process.argv[2] || '.', show = process.argv[3] === 'show' ? +process.argv[4] || 3 : 0;
const el = () => ({ innerHTML: '', className: '', classList: { add() { }, remove() { }, toggle() { }, contains() { } }, style: {}, querySelector: () => el(), querySelectorAll: () => [], appendChild() { }, insertAdjacentHTML() { }, after() { }, onclick: null });
let shift = 0; class D extends Date { constructor(...a) { a.length ? super(...a) : super(Date.now() + shift * 864e5); } static now() { return Date.now() + shift * 864e5; } }
const ctx = { DOMParser: class { parseFromString(h) { return { body: { textContent: h.replace(/<[^>]+>/g, ' ') }, querySelectorAll: () => [] }; } }, console, Math, JSON, Date: D, Set, Map, String, Number, Array, Object, RegExp, parseFloat, parseInt, isNaN, isFinite, setTimeout, clearTimeout, setInterval, clearInterval, performance,
  document: { querySelector: () => el(), querySelectorAll: () => [], addEventListener() { }, createElement: () => el(), body: el() }, localStorage: { getItem: () => null, setItem() { } } };
ctx.window = ctx; ctx.nextDay = n => { shift += n; }; ctx.SHOW = show; vm.createContext(ctx);
const files = [...fs.readFileSync(path.join(root, 'index.html'), 'utf8').matchAll(/<script src="([^"]+)"/g)].map(m => m[1]).filter(f => f !== 'js/cloud.js');
for (const f of files) vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
const r = vm.runInContext(`(() => {
  let ok = 0, nq = 0; const bad = [], out = [], T = (n, c, i) => { c ? ok++ : bad.push(n + (i != null ? ' ' + JSON.stringify(i).slice(0, 240) : '')); }, O = ONTHI;
  for (let g = 1; g <= 9; g++) for (const term of ['ck1', 'ck2']) {
    const p = newProfile('T' + g + term, g, 'green'); O.begin(p, term);
    for (const { id: s } of SUBJECTS(g)) {
      const w = [g, s, term].join(' '), L = O.scope(g, s, term), P = O.parts(g, s, term), main = O.mains(g).includes(s);
      T(w + ' có bài', L.length >= (main ? 8 : 2), L.length); if (!P) { bad.push(w + ' không có phần'); continue; }
      if (term === 'ck2') { const a = new Set(O.scope(g, s, 'ck1').map(x => x.ci + '|' + x.li)); T(w + ' không lẫn học kì 1', !L.some(x => a.has(x.ci + '|' + x.li))); }
      if (!main) { const m = O.questions(g, s, L, 10); T(w + ' môn khác đủ câu', m.qs.length === 10 && m.demo, m.qs.length); continue; }
      T(w + ' 8 phần', P.length === 8 && P.every(x => x.length)); T(w + ' phủ hết bài', new Set(P.flat()).size >= L.length);
      P.forEach((x, i) => {
        const nm = O.nameOf(x); T(w + ' tên phần', nm && nm.length < 200 && !/undefined|null/.test(nm), nm);
        const { qs, demo } = O.questions(g, s, x, 10); nq += qs.length; T(w + ' m' + i + ' đủ 10 câu', qs.length === 10 && !!demo, qs.length);
        T(w + ' m' + i + ' dạng câu', qs.every(q => ['mc', 'input', 'pair'].includes(q.type || 'mc') && (q.type === 'input' || q.type === 'pair' || (q.ch && q.ch[q.a] != null)))); T(w + ' ví dụ mẫu', demo && demo.type !== 'pair' && (demo.type === 'input' || demo.ch));
        const inside = new Set(x.map(y => y.ci + '|' + y.li)); T(w + ' m' + i + ' đúng phạm vi', qs.every(q => !q.src || inside.has(q.src[2] + '|' + q.src[3])));
        if (SHOW === g) out.push(w + ' m' + i + ': ' + nm + ' [' + x.length + ' bài] ' + (O.tipsOf(g, s, x) || [['–']])[0].length + ' ý · ' + qs.slice(0, 2).map(q => q.q.replace(/<[^>]+>/g, ' ').slice(0, 70)).join(' / '));
      });
      T(w + ' chỗ yếu', O.weakOf(p, g, s, term).L.length >= 5);
      for (let i = 0; i < 4; i++) { const d = DETHI.buildDe(g, s, term, O.deNo(O.st(p, term), s, i)); T(w + ' đề ' + i, d && d.qs.length); }
    }
    // mọi việc của môn khác có mặt đúng một lần
    const X = O.STEPS.flatMap((_, k) => O.tasks(g, k)).filter(t => t.extra); T(g + ' môn khác', X.length === 2 * O.extras(g).length && new Set(X.map(t => t.s + t.id)).size === X.length, X);
  }
  // tiến độ và nhịp ôn
  const p = newProfile('Tiến độ', 3, 'green'); p.lessons['de|3|toan|ck1|1'] = { best: 3, pct: 1, last: '2020-01-01' };
  T('chưa bắt đầu', !O.progress(p, 'ck1').o); const o = O.begin(p, 'ck1'); T('ưu tiên đề chưa làm', o.de.toan.join() === '2,3,4,5', o.de.toan);
  const fin = k => O.tasks(3, k).filter(t => !t.extra).forEach(t => { p.lessons[t.id[0] === 'd' ? 'de|3|' + t.s + '|ck1|' + O.deNo(o, t.s, +t.id[1]) : O.otKey(3, t.s, 'ck1', t.id)] = { best: 2, pct: .8, right: 8, total: 10, last: todayStr() }; });
  let P = O.progress(p, 'ck1'); T('ngày đầu 1 chặng', P.done === 0 && P.need === 1 && P.next.join() === '0'); fin(0); P = O.progress(p, 'ck1'); T('xong chặng 1', P.done === 1 && P.need === 0);
  nextDay(1); T('hôm sau chặng 2', O.progress(p, 'ck1').next.join() === '1'); o.exam = TK.addD(todayStr(), 7); P = O.progress(p, 'ck1'); T('7 ngày, 13 chặng: 2 chặng một ngày', P.per === 2 && P.need === 2 && P.days === 7, P);
  fin(1); T('làm 1 còn 1', O.progress(p, 'ck1').need === 1); for (let k = 2; k < 14; k++) fin(k); P = O.progress(p, 'ck1'); T('xong cả lộ trình', P.done === 14 && P.left === 0 && P.need === 0);
  p.grade = 4; T('lên lớp thì lộ trình mới', !O.progress(p, 'ck1').o);
  T('gộp hai máy', O.mix({ ck1: { t: 1, g: 3 } }, { ck1: { t: 5, g: 3, exam: 'x' }, ck2: { t: 2 } }).ck1.exam === 'x' && O.mix(null, undefined) == null);
  return { ok, bad, nq, out };
})()`, ctx);
r.out.forEach(x => console.log(x)); r.bad.slice(0, 40).forEach(b => console.log('SAI', b)); console.log('câu đã sinh', r.nq, '· đạt', r.ok, 'sai', r.bad.length); process.exit(r.bad.length ? 1 : 0);
