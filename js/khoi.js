/* PandaSchool – máy chạy khối lệnh kiểu Scratch (tự viết, không dùng mã hay hình của Scratch).
   Dự án: { sp: [{ n tên, i 'panda' | [biểu tượng], x, y, d hướng, z cỡ %, h ẩn, sc: [đoạn lệnh] }], v: [biến], t: [tin nhắn], bg: phông nền }
   Đoạn lệnh = mảng khối; khối = { o: mã, a: [ô nhập: số | chữ | khối], s: [thân], e: [thân “nếu không thì”] }.
   KH.parse(chữ) đọc cách viết tắt dùng trong thdata.js: mỗi dòng một khối “mã ô ô”, thụt 1 dấu cách = nằm trong khối trên, “khac” = nếu không thì, “@Tên” = đổi nhân vật.
   KH.VM: chạy từng khung hình (30 khung/giây). KH.test(dự án, kịch bản) chạy nhanh không cần màn hình để chấm bài. */
'use strict';
(() => {
  // nhóm: [tên, màu, chữ]
  const CAT = { cd: ['Chuyển động', '#3d79cc'], ht: ['Hiển thị', '#8054d6'], at: ['Âm thanh', '#b04bb0'], sk: ['Sự kiện', '#ffbf00', '#3e2f00'], dk: ['Điều khiển', '#ffab19', '#3e2700'], cb: ['Cảm biến', '#2f7f9f'], pt: ['Phép toán', '#3b8a3b'], bi: ['Biến số', '#c65d00'], bv: ['Bút vẽ', '#0b8566'] };
  // khối: [nhóm, nhãn, ô mặc định, kiểu]; kiểu: hat (đầu), st (lệnh), c (có thân), ce (hai thân), r (giá trị), b (đúng/sai); cờ 1 ở cuối: không ghép tiếp phía dưới
  const DEF = {
    co: ['sk', 'khi bấm vào 🏁', [], 'hat'], phim: ['sk', 'khi bấm phím %d:key', ['cách'], 'hat'], bam: ['sk', 'khi bấm vào nhân vật này', [], 'hat'], nhan: ['sk', 'khi nhận tin %d:tin', ['tin 1'], 'hat'], phat: ['sk', 'phát tin %d:tin', ['tin 1'], 'st'],
    phai: ['cd', 'sang phải %n ô', [1], 'st'], trai: ['cd', 'sang trái %n ô', [1], 'st'], len: ['cd', 'lên trên %n ô', [1], 'st'], xuong: ['cd', 'xuống dưới %n ô', [1], 'st'],
    di: ['cd', 'di chuyển %n bước', [10], 'st'], xp: ['cd', 'xoay ↻ %n độ', [15], 'st'], xt: ['cd', 'xoay ↺ %n độ', [15], 'st'], huong: ['cd', 'đặt hướng bằng %n', [90], 'st'], den: ['cd', 'đi tới điểm x: %n y: %n', [0, 0], 'st'], luot: ['cd', 'lướt trong %n giây tới điểm x: %n y: %n', [1, 0, 0], 'st'],
    tx: ['cd', 'thay đổi x một lượng %n', [10], 'st'], dx: ['cd', 'đặt x bằng %n', [0], 'st'], ty: ['cd', 'thay đổi y một lượng %n', [10], 'st'], dy: ['cd', 'đặt y bằng %n', [0], 'st'], bien: ['cd', 'nếu chạm cạnh thì bật lại', [], 'st'], vx: ['cd', 'tọa độ x', [], 'r'], vy: ['cd', 'tọa độ y', [], 'r'],
    noi: ['ht', 'nói %s trong %n giây', ['Xin chào!', 2], 'st'], noim: ['ht', 'nói %s', ['Xin chào!'], 'st'], nghi: ['ht', 'suy nghĩ %s trong %n giây', ['Hmm…', 2], 'st'], tp: ['ht', 'chuyển sang trang phục kế tiếp', [], 'st'], nen: ['ht', 'đổi phông nền thành %d:nen', ['đồng cỏ'], 'st'], kt: ['ht', 'thay đổi kích thước một lượng %n', [10], 'st'], dkt: ['ht', 'đặt kích thước thành %n %', [100], 'st'], hien: ['ht', 'hiện', [], 'st'], an: ['ht', 'ẩn', [], 'st'],
    am: ['at', 'phát âm thanh %d:am', ['bíp'], 'st'],
    doi: ['dk', 'đợi %n giây', [1], 'st'], lap: ['dk', 'lặp lại %n lần', [10], 'c'], mai: ['dk', 'liên tục', [], 'c', 1], neu: ['dk', 'nếu %b thì', [null], 'c'], neukhac: ['dk', 'nếu %b thì', [null], 'ce'], doiden: ['dk', 'đợi đến khi %b', [null], 'st'], lapden: ['dk', 'lặp lại cho đến khi %b', [null], 'c'], dung: ['dk', 'dừng tất cả', [], 'st', 1],
    cham: ['cb', 'đang chạm %d:vat ?', ['cạnh'], 'b'], phimb: ['cb', 'phím %d:key được bấm?', ['cách'], 'b'], hoi: ['cb', 'hỏi %s và đợi', ['Bạn tên gì?'], 'st'], traloi: ['cb', 'trả lời', [], 'r'],
    '+': ['pt', '%n + %n', ['', ''], 'r'], '-': ['pt', '%n − %n', ['', ''], 'r'], '*': ['pt', '%n × %n', ['', ''], 'r'], '/': ['pt', '%n : %n', ['', ''], 'r'], nn: ['pt', 'lấy ngẫu nhiên từ %n đến %n', [1, 10], 'r'], du: ['pt', '%n chia lấy dư cho %n', ['', ''], 'r'], ket: ['pt', 'kết hợp %s và %s', ['táo ', 'chuối'], 'r'],
    '>': ['pt', '%s > %s', ['', 50], 'b'], '<': ['pt', '%s < %s', ['', 50], 'b'], '=': ['pt', '%s = %s', ['', 50], 'b'], va: ['pt', '%b và %b', [null, null], 'b'], hoac: ['pt', '%b hoặc %b', [null, null], 'b'], khong: ['pt', 'không phải %b', [null], 'b'],
    bv: ['bi', '%d:bien', ['Điểm'], 'r'], dat: ['bi', 'đặt %d:bien thành %s', ['Điểm', 0], 'st'], tang: ['bi', 'thay đổi %d:bien một lượng %n', ['Điểm', 1], 'st'],
    xoa: ['bv', 'xóa tất cả nét vẽ', [], 'st'], but: ['bv', 'đặt bút xuống', [], 'st'], nhac: ['bv', 'nhấc bút lên', [], 'st'], mau: ['bv', 'đặt màu bút thành %d:mau', ['đỏ'], 'st'], net: ['bv', 'đặt cỡ bút thành %n', [3], 'st'],
  };
  const LIST = { key: ['cách', 'phải', 'trái', 'lên', 'xuống'], am: ['bíp', 'chuông', 'vui', 'buồn', 'trống'], nen: ['đồng cỏ', 'biển', 'đêm sao', 'lớp học', 'thành phố', 'trắng'], mau: ['đỏ', 'cam', 'vàng', 'xanh lá', 'xanh dương', 'tím', 'hồng', 'đen'] };
  const O = 60; // một ô lưới

  /* ---- đọc cách viết tắt ---- */
  function parse(txt) {
    const out = {}; let sp = null, st = [];
    const args = s => {
      const tk = s.match(/"[^"]*"|\(|\)|[^\s()]+/g) || []; let i = 0;
      const one = () => { const t = tk[i++]; if (t === '(') { const o = tk[i++], a = []; while (tk[i] !== ')') { if (i >= tk.length) throw Error('thiếu ) : ' + s); a.push(one()); } i++; if (!DEF[o]) throw Error('khối lạ ' + o); return { o, a }; } if (t[0] === '"') return t.slice(1, -1); return t === '_' ? null : /^-?\d+(\.\d+)?$/.test(t) ? +t : t; };
      const r = []; while (i < tk.length) r.push(one()); return r;
    };
    txt.split('\n').forEach(raw => {
      if (!raw.trim()) { st = []; return; } const ln = raw.trim();
      if (ln[0] === '@') { sp = out[ln.slice(1)] = out[ln.slice(1)] || []; st = []; return; }
      const d = raw.length - raw.trimStart().length; if (!sp) sp = out[''] = [];
      if (ln === 'khac') { st[d].n.e = st[d].n.e || []; st[d].in = st[d].n.e; st.length = d + 1; return; }
      const [o, ...r] = args(ln); if (!DEF[o]) throw Error('khối lạ ' + o); const n = { o, a: r.length ? r : DEF[o][2].slice() }; if (/^c/.test(DEF[o][3])) n.s = []; if (DEF[o][3] === 'ce') n.e = [];
      if (n.a.length !== DEF[o][2].length) throw Error('sai số ô: ' + ln);
      if (d === 0) { if (!st.length || DEF[o][3] === 'hat') { st = []; sp.push(st.L = []); } st.L.push(n); } else st[d - 1].in.push(n);
      const L = st.L; st = st.slice(0, d); st.L = L; st[d] = { n, in: n.s };
    });
    return out;
  }
  const make = (base, txt) => { const P = JSON.parse(JSON.stringify(base)), m = typeof txt === 'string' ? parse(txt) : txt || {}; P.sp.forEach((s, i) => { s.sc = m[s.n] || (i === 0 && m['']) || []; }); P.v = P.v || []; P.t = P.t || ['tin 1']; P.bg = P.bg || 'trắng'; return P; };
  /** duyệt mọi khối */
  const walk = (L, f) => L.forEach(function go(n) { if (Array.isArray(n)) return n.forEach(go); if (!n || typeof n !== 'object') return; f(n); (n.a || []).forEach(go); (n.s || []).forEach(go); (n.e || []).forEach(go); });

  /* ---- máy chạy ---- */
  const num = v => { if (typeof v === 'string') v = v.trim().replace(',', '.'); const n = Number(v); return isNaN(n) ? 0 : n; }, isN = v => v !== '' && v !== null && String(v).trim() !== '' && !isNaN(Number(String(v).replace(',', '.')));
  const cmp = (a, b) => { if (isN(a) && isN(b)) return num(a) - num(b); const x = String(a).trim().normalize('NFC').toLowerCase(), y = String(b).trim().normalize('NFC').toLowerCase(); return x < y ? -1 : x > y ? 1 : 0; };
  const text = v => typeof v === 'number' ? String(Math.round(v * 100) / 100) : v === true ? 'đúng' : v === false ? 'sai' : String(v ?? '');
  class VM {
    constructor(P, o = {}) {
      this.P = P; this.o = o; this.time = 0; this.th = []; this.vars = {}; this.keys = new Set(); this.mouse = [999, 999]; this.answer = ''; this.asks = []; this.lines = []; this.seed = o.seed || Math.floor(Math.random() * 1e9);
      this.tr = { say: [], snd: [], lines: [], pos: {}, bg: [], ask: [] }; P.v.forEach(v => { this.vars[v] = 0; }); this.reset();
    }
    rnd() { let t = this.seed += 0x6D2B79F5; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }
    reset() { this.bg = this.P.bg; this.lines = []; this.sp = this.P.sp.map(s => ({ n: s.n, i: s.i, x: s.x || 0, y: s.y || 0, d: s.d ?? 90, z: s.z || 100, h: !!s.h, c: 0, say: '', pen: false, pc: 'xanh dương', pw: 3, sc: s.sc })); this.sp.forEach(s => { this.tr.pos[s.n] = this.tr.pos[s.n] || []; }); }
    get(n) { return this.sp.find(s => s.n === n); }
    r(s) { return 26 * s.z / 100; }
    flag() { this.stop(); this.reset(); this.fire('co'); }
    stop() { this.th = []; this.asks = []; this.sp.forEach(s => { s.say = ''; }); }
    fire(o, arg, only) { this.sp.forEach(s => { if (only && s !== only) return; s.sc.forEach(L => { if (!L[0] || L[0].o !== o || (arg !== undefined && L[0].a[0] !== arg)) return; this.th = this.th.filter(t => t.L !== L); this.th.push({ L, s, g: this.run(s, L.slice(1)) }); }); }); }
    key(k, down) { if (down) { this.keys.add(k); this.fire('phim', k); } else this.keys.delete(k); }
    click(s) { this.fire('bam', undefined, s); }
    reply(t) { const q = this.asks.shift(); if (q) { this.answer = t; q.ok = true; q.s.say = ''; } }
    busy() { return this.th.length > 0; }
    tick() {
      this.time += 1 / 30;
      for (const t of this.th.slice()) { if (!this.th.includes(t)) continue; if (t.g.next().done) this.th = this.th.filter(x => x !== t); }
      if (this.o.trace) this.sp.forEach(s => this.tr.pos[s.n].push([s.x, s.y, s.h]));
    }
    move(s, x, y) { const R = 240 + this.r(s) - 12, S = 180 + this.r(s) - 12; x = Math.max(-R, Math.min(R, x)); y = Math.max(-S, Math.min(S, y)); if (s.pen && (x !== s.x || y !== s.y)) { const l = [s.x, s.y, x, y, s.pc, s.pw]; this.lines.push(l); this.tr.lines.push(l); if (this.lines.length > 6000) this.lines.shift(); } s.x = x; s.y = y; }
    touch(s, k) {
      if (s.h) return false; const r = this.r(s); if (k === 'cạnh') return Math.abs(s.x) + r >= 240 || Math.abs(s.y) + r >= 180; if (k === 'con trỏ chuột') return Math.hypot(s.x - this.mouse[0], s.y - this.mouse[1]) < r;
      const o = this.get(k); return !!o && !o.h && Math.hypot(s.x - o.x, s.y - o.y) < (r + this.r(o)) * .85;
    }
    ev(s, x) {
      if (x === null || x === undefined) return ''; if (typeof x !== 'object') return x; const a = x.a, E = i => this.ev(s, a[i]), N = i => num(E(i)), B = i => E(i) === true;
      switch (x.o) {
        case 'vx': return s.x; case 'vy': return s.y; case 'traloi': return this.answer; case 'bv': return this.vars[a[0]] ?? 0; case 'cham': return this.touch(s, a[0]); case 'phimb': return this.keys.has(a[0]);
        case '+': return +(N(0) + N(1)).toFixed(10); case '-': return +(N(0) - N(1)).toFixed(10); case '*': return +(N(0) * N(1)).toFixed(10); case '/': return N(1) === 0 ? 'Vô cực' : N(0) / N(1); case 'du': { const m = N(1); return m === 0 ? 'NaN' : ((N(0) % m) + m) % m; }
        case 'nn': { let l = N(0), h = N(1); if (l > h) [l, h] = [h, l]; return Number.isInteger(l) && Number.isInteger(h) ? l + Math.floor(this.rnd() * (h - l + 1)) : l + this.rnd() * (h - l); }
        case 'ket': return text(E(0)) + text(E(1)); case '>': return cmp(E(0), E(1)) > 0; case '<': return cmp(E(0), E(1)) < 0; case '=': return cmp(E(0), E(1)) === 0; case 'va': return B(0) && B(1); case 'hoac': return B(0) || B(1); case 'khong': return !B(0);
      } return '';
    }
    *wait(sec) { const t = this.time + sec - 1e-6; do yield; while (this.time < t); }
    *step(s, dx, dy, n) { const k = Math.min(50, Math.round(Math.abs(n))), sg = n < 0 ? -1 : 1; for (let i = 0; i < k; i++) { const x = s.x, y = s.y; for (let j = 1; j <= 9; j++) { this.move(s, x + dx * O * sg * j / 9, y + dy * O * sg * j / 9); yield; } } yield* this.wait(.1); }
    *run(s, L) {
      for (const n of L) {
        const E = i => this.ev(s, n.a[i]), N = i => num(E(i)); this.cur = n; if (this.o.slow) { s.cur = n; yield* this.wait(.45); }
        switch (n.o) {
          case 'phat': this.fire('nhan', n.a[0]); break;
          case 'phai': yield* this.step(s, 1, 0, N(0)); break; case 'trai': yield* this.step(s, -1, 0, N(0)); break; case 'len': yield* this.step(s, 0, 1, N(0)); break; case 'xuong': yield* this.step(s, 0, -1, N(0)); break;
          case 'di': { const r = s.d * Math.PI / 180, k = N(0); this.move(s, +(s.x + Math.sin(r) * k).toFixed(6), +(s.y + Math.cos(r) * k).toFixed(6)); break; }
          case 'xp': s.d += N(0); break; case 'xt': s.d -= N(0); break; case 'huong': s.d = N(0); break; case 'den': this.move(s, N(0), N(1)); break;
          case 'luot': { const t0 = this.time, T = Math.max(.01, N(0)), x = s.x, y = s.y, X = N(1), Y = N(2); let f; do { yield; f = Math.min(1, (this.time - t0) / T); this.move(s, x + (X - x) * f, y + (Y - y) * f); } while (f < 1); break; }
          case 'tx': this.move(s, s.x + N(0), s.y); break; case 'dx': this.move(s, N(0), s.y); break; case 'ty': this.move(s, s.x, s.y + N(0)); break; case 'dy': this.move(s, s.x, N(0)); break;
          case 'bien': { const r = this.r(s), a = s.d * Math.PI / 180; let dx = Math.sin(a), dy = Math.cos(a), hit = false; if (s.x + r >= 240) { dx = -Math.abs(dx); hit = true; } else if (s.x - r <= -240) { dx = Math.abs(dx); hit = true; } if (s.y + r >= 180) { dy = -Math.abs(dy); hit = true; } else if (s.y - r <= -180) { dy = Math.abs(dy); hit = true; } if (hit) { s.d = Math.atan2(dx, dy) * 180 / Math.PI; this.move(s, Math.max(-240 + r, Math.min(240 - r, s.x)), Math.max(-180 + r, Math.min(180 - r, s.y))); } break; }
          case 'noi': case 'nghi': { const v = text(E(0)); s.say = v; s.th = n.o === 'nghi'; const e = { t: this.time, s: s.n, v, to: 0 }; this.tr.say.push(e); yield* this.wait(N(1)); e.to = this.time; if (s.say === v) s.say = ''; break; }
          case 'noim': { const v = text(E(0)); if (v !== s.say) this.tr.say.push({ t: this.time, s: s.n, v, to: Infinity }); s.say = v; s.th = false; break; }
          case 'tp': s.c++; break; case 'nen': this.bg = n.a[0]; this.tr.bg.push({ t: this.time, v: n.a[0] }); break; case 'kt': s.z = Math.max(5, Math.min(500, s.z + N(0))); break; case 'dkt': s.z = Math.max(5, Math.min(500, N(0))); break; case 'hien': s.h = false; break; case 'an': s.h = true; break;
          case 'am': this.tr.snd.push({ t: this.time, s: s.n, v: n.a[0], x: s.x, y: s.y }); if (this.o.sound) this.o.sound(n.a[0]); break;
          case 'doi': yield* this.wait(N(0)); break;
          case 'lap': { const k = Math.round(N(0)); for (let i = 0; i < k; i++) { yield* this.run(s, n.s); yield; } break; }
          case 'mai': for (;;) { yield* this.run(s, n.s); yield; }
          case 'neu': if (E(0) === true) yield* this.run(s, n.s); break; case 'neukhac': yield* this.run(s, E(0) === true ? n.s : n.e || []); break;
          case 'doiden': while (this.ev(s, n.a[0]) !== true) yield; break; case 'lapden': while (this.ev(s, n.a[0]) !== true) { yield* this.run(s, n.s); yield; } break; case 'dung': this.stop(); return;
          case 'hoi': { const q = { s, q: text(E(0)), ok: false }; this.asks.push(q); this.tr.ask.push(q.q); while (!q.ok) { if (this.asks[0] === q && !s.h) s.say = q.q; yield; } break; }
          case 'dat': this.vars[n.a[0]] = E(1); break; case 'tang': this.vars[n.a[0]] = +(num(this.vars[n.a[0]]) + N(1)).toFixed(10); break;
          case 'xoa': this.lines = []; this.tr.lines = []; break; case 'but': s.pen = true; break; case 'nhac': s.pen = false; break; case 'mau': s.pc = n.a[0]; break; case 'net': s.pw = Math.max(1, Math.min(60, N(0))); break;
        }
      }
    }
  }
  /** chạy để chấm. k: { secs, ans: [..] | (vm, câu hỏi) => …, ev: [[giây, 'key', phím, giữ bao lâu] | [giây, 'click', tên] | [giây, 'flag']], each: vm => …, seed, hide: [tên] } */
  function test(P, k = {}) {
    P = JSON.parse(JSON.stringify(P)); (k.hide || []).forEach(n => { P.sp.find(s => s.n === n).h = true; }); if (k.init) k.init(P);
    const vm = new VM(P, { trace: true, seed: k.seed || 7 }), ev = []; let ai = 0;
    (k.ev || []).forEach(([t, w, a, d]) => { if (w === 'key') { ev.push([t, () => vm.key(a, true)], [t + (d || .1), () => vm.key(a, false)]); } else ev.push([t, () => w === 'click' ? vm.click(vm.get(a)) : vm.flag()]); }); ev.sort((a, b) => a[0] - b[0]);
    vm.flag(); const N = Math.round((k.secs || 12) * 30);
    for (let i = 0; i < N; i++) { while (ev.length && ev[0][0] <= vm.time + 1e-9) ev.shift()[1](); if (k.each) k.each(vm); vm.tick(); if (vm.asks.length) { const v = typeof k.ans === 'function' ? k.ans(vm, vm.asks[0].q) : (k.ans || [])[ai++]; if (v === undefined) { vm.end = 'hỏi'; break; } vm.reply(String(v)); } if (!ev.length && !vm.busy()) { vm.end = 'xong'; break; } }
    vm.says = vm.tr.say.map(x => x.v); return vm;
  }
  /** xem khối của dự án: has(mã, nhân vật), n(nhân vật), all(mã); chỉ tính đoạn có khối đầu (đoạn rời không chạy) */
  function look(P) { const L = s => P.sp.filter(x => !s || x.n === s).flatMap(x => x.sc.filter(c => c[0] && DEF[c[0].o][3] === 'hat')), all = (o, s) => { const r = []; walk(L(s), n => { if (!o || n.o === o) r.push(n); }); return r; }; return { has: (o, s) => all(o, s).length > 0, all, n: s => { let k = 0; walk(L(s), n => { if (!/^[rb]$/.test(DEF[n.o][3])) k++; }); return k; }, scripts: s => L(s) }; }
  window.KH = { CAT, DEF, LIST, parse, make, walk, VM, test, look, text, O };
})();
