// Kiểm tra phòng thực hành Tin học: máy khối lệnh (js/khoi.js), bài khối lệnh (js/thkhoi.js), bài thực hành khác (js/thdata.js).
// Chạy: node tools/thcheck.js .
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = process.argv[2] || '.', ctx = { console, Math, Date, JSON }; ctx.window = ctx; vm.createContext(ctx);
const has = f => fs.existsSync(path.join(root, f));
for (const f of ['js/khoi.js', 'js/thkhoi.js', 'js/thdata.js']) if (has(f)) vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
const { KH, THK, TH } = ctx, bad = []; let ok = 0; const T = (n, c, i) => { if (c) ok++; else bad.push(n + (i !== undefined ? '  → ' + (typeof i === 'string' ? i : JSON.stringify(i)).slice(0, 400) : '')); };
const tryk = (P, t) => { const L = KH.look(P); return t.k.map(([n, f]) => { try { return !!f(k => KH.test(P, k), L); } catch (e) { return 'LỖI ' + e.message; } }); };
/* máy khối lệnh */
const run = (src, k, b) => KH.test(KH.make({ sp: [{ n: 'A', i: ['🐱'] }], v: ['x'], ...b }, src), k), near = (a, b) => Math.abs(a - b) < .01;
{ let v = run('co\ndi 50\nxp 90\ndi 20'); T('di, xoay', near(v.sp[0].x, 50) && near(v.sp[0].y, -20), v.sp[0]);
  v = run('co\nlap 5\n tang x 2'); T('lặp', v.vars.x === 10); v = run('co\nlapden (> (bv x) 6)\n tang x 1'); T('lặp đến khi', v.vars.x === 7);
  v = run('co\nneukhac (> 3 5)\n dat x 1\nkhac\n dat x 2'); T('nếu không thì', v.vars.x === 2); v = run('co\nneu (= "Hà Nội" "hà nội")\n dat x 1'); T('so sánh chữ', v.vars.x === 1); v = run('co\nneu (< 9 10)\n dat x 1'); T('so sánh số', v.vars.x === 1);
  v = run('co\ndat x (du -3 5)'); T('chia lấy dư', v.vars.x === 2); v = run('co\ndat x (+ 0.1 0.2)'); T('cộng thập phân', v.vars.x === .3); v = run('co\nhoi "?"\nnoi (ket "Chào " (traloi)) 1', { ans: ['An'] }); T('hỏi, kết hợp', v.says[0] === 'Chào An');
  v = run('co\nphat m\ndi 5\n\nnhan m\ndat x 9'); T('phát tin', v.vars.x === 9); v = run('co\nmai\n tang x 1', { secs: 2 }); T('liên tục', v.busy() && v.vars.x > 50); v = run('co\nmai\n tang x 1\n neu (= (bv x) 5)\n  dung', { secs: 5 }); T('dừng tất cả', v.vars.x === 5);
  v = run('co\ndoi 1\ndat x 1'); T('đợi 1 giây', Math.abs(v.time - 1) < .1, v.time); v = run('co\nluot 1 100 50'); T('lướt', near(v.sp[0].x, 100) && near(v.sp[0].y, 50)); v = run('co\nlap 900\n di 7\n bien', { secs: 30 }, { sp: [{ n: 'A', i: ['x'], d: 37 }] }); T('bật lại không ra ngoài', v.tr.pos.A.every(q => Math.abs(q[0]) <= 226 && Math.abs(q[1]) <= 166)); }
/* bài khối lệnh */
const ids = new Set(); let nk = 0;
THK.T.forEach(t => {
  const w = t.id + ' ' + t.t; T(w + ' trùng mã', !ids.has(t.id)); ids.add(t.id); T(w + ' đủ phần', t.d && t.h && t.k.length >= 2);
  let a, b; try { a = KH.make(t.b, t.c0); b = KH.make(t.b, t.s); } catch (e) { return T(w, false, e.message); }
  const s = tryk(b, t); nk += s.length; T(w + ' lời giải đạt', s.every(x => x === true), s); const z = tryk(a, t); T(w + ' lúc đầu chưa đạt', z.some(x => x !== true), z); T(w + ' không lỗi khi trống', !z.some(x => typeof x === 'string') && !tryk(KH.make(t.b, ''), t).every(x => x === true) && !tryk(KH.make(t.b, ''), t).some(x => typeof x === 'string'), tryk(KH.make(t.b, ''), t));
  if (t.p !== '*') { const p = new Set(t.p.split(' ')); p.forEach(o => T(w + ' khối lạ ' + o, KH.DEF[o])); [a, b].forEach(P => P.sp.forEach(x => KH.walk(x.sc, n => T(w + ' thiếu khối ' + n.o, p.has(n.o))))); }
  const names = new Set([...t.b.sp.map(x => x.n), 'cạnh', 'con trỏ chuột']); b.sp.forEach(x => KH.walk(x.sc, n => { if (n.o === 'cham') T(w + ' chạm vật lạ', names.has(n.a[0]), n.a[0]); if (/^(bv|dat|tang)$/.test(n.o)) T(w + ' biến lạ', b.v.includes(n.a[0]), n.a[0]); const d = KH.DEF[n.o][1].match(/%[nsbd](:\w+)?/g) || []; T(w + ' số ô ' + n.o, d.length === KH.DEF[n.o][2].length); d.forEach((q, i) => { const l = KH.LIST[q.slice(3)]; if (l) T(w + ' chọn lạ ' + n.a[i], l.includes(n.a[i])); }); }));
});
THK.MAU.forEach(m => { try { const v = KH.test(KH.make(m.b, m.c), { secs: 5 }); T('mẫu ' + m.n, v); } catch (e) { T('mẫu ' + m.n, false, e.message); } });
console.log('bài khối lệnh', THK.T.length, '· tiêu chí', nk);
if (TH && TH.check) TH.check(T, console);
if (bad.length) console.log(bad.join('\n')); console.log('đạt', ok, 'sai', bad.length); process.exit(bad.length ? 1 : 0);
