/* PandaSchool – bàn ghép khối lệnh: hộp khối, vùng ghép (kéo thả hoặc bấm), sân khấu, danh sách nhân vật.
   KHUI.mount(hộp, dự án, { ops: Set | null (tất cả), free: tự thêm nhân vật / phông / biến, onChange(dự án) }) → { P, run, stop, cur }. Máy chạy ở khoi.js. */
'use strict';
(() => {
  const { CAT, DEF, LIST, O } = KH, W = 480, H = 360;
  const INK = { 'đỏ': '#e53935', 'cam': '#fb8c00', 'vàng': '#fdd835', 'xanh lá': '#43a047', 'xanh dương': '#1e88e5', 'tím': '#8e24aa', 'hồng': '#ec407a', 'đen': '#263238' };
  const FRIENDS = ['🐱 Mèo', '🐶 Chó', '🐰 Thỏ', '🐭 Chuột', '🐸 Ếch', '🐠 Cá', '🦋 Bướm', '🐔 Gà', '🦆 Vịt', '👧 Bạn nữ', '👦 Bạn nam', '👻 Ma', '🤖 Rô bốt', '🚗 Ô tô', '🚀 Tên lửa', '⚽ Bóng', '🍎 Táo', '🧺 Giỏ', '⭐ Sao', '🌞 Mặt trời', '🎋 Tre', '🏠 Nhà', '🎈 Bóng bay'];
  const SOUND = { 'bíp': () => tone(880, 0, .12), 'chuông': () => { tone(1047, 0, .4, 'sine', .15); tone(1319, .15, .5, 'sine', .12); }, 'vui': () => [523, 659, 784].forEach((f, i) => tone(f, i * .09, .15)), 'buồn': () => [392, 330, 262].forEach((f, i) => tone(f, i * .16, .22)), 'trống': () => tone(90, 0, .18, 'square', .2) };
  let img = null; // nạp khi mở bàn ghép khối
  const calm = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- vẽ sân khấu ---- */
  function backdrop(c, b) {
    const grd = (a, z, h = H) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, a); g.addColorStop(1, z); return g; }, em = (t, x, y, s) => { c.font = `${s}px sans-serif`; c.fillText(t, x, y); };
    c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff'; c.fillRect(0, 0, W, H);
    if (b === 'đồng cỏ') { c.fillStyle = grd('#81d4fa', '#e1f5fe'); c.fillRect(0, 0, W, H); c.fillStyle = '#9ccc65'; c.beginPath(); c.ellipse(120, 330, 300, 110, 0, 0, 7); c.fill(); c.fillStyle = '#7cb342'; c.beginPath(); c.ellipse(390, 350, 300, 110, 0, 0, 7); c.fill(); em('☁️', 90, 60, 44); em('☁️', 350, 45, 34); em('🌳', 440, 225, 54); }
    else if (b === 'biển') { c.fillStyle = grd('#4fc3f7', '#01579b'); c.fillRect(0, 0, W, H); c.fillStyle = '#ffe0a3'; c.fillRect(0, 335, W, 25); em('🪸', 60, 320, 44); em('🌿', 420, 318, 40); em('🫧', 330, 90, 28); }
    else if (b === 'đêm sao') { c.fillStyle = grd('#0d1b4c', '#3b3f8c'); c.fillRect(0, 0, W, H); c.fillStyle = '#fff'; for (let i = 0; i < 46; i++) c.fillRect(i * 97 % W, i * 53 % 250, i % 3 ? 2 : 3, i % 3 ? 2 : 3); em('🌙', 410, 60, 44); c.fillStyle = '#26366b'; c.fillRect(0, 310, W, 50); }
    else if (b === 'lớp học') { c.fillStyle = '#fff3e0'; c.fillRect(0, 0, W, H); c.fillStyle = '#8d6e63'; c.fillRect(75, 25, 330, 135); c.fillStyle = '#2e7d5b'; c.fillRect(83, 33, 314, 119); c.fillStyle = '#d7a86e'; c.fillRect(0, 300, W, 60); em('📚', 440, 285, 40); }
    else if (b === 'thành phố') { c.fillStyle = grd('#ffe0b2', '#fff8e1'); c.fillRect(0, 0, W, H);[[10, 120], [80, 180], [150, 100], [230, 200], [310, 140], [390, 170]].forEach(([x, h], i) => { c.fillStyle = ['#90a4ae', '#a1887f', '#7986cb'][i % 3]; c.fillRect(x, 300 - h, 62, h); c.fillStyle = '#fff59d'; for (let y = 300 - h + 14; y < 280; y += 26) for (let k = 0; k < 3; k++) c.fillRect(x + 9 + k * 17, y, 9, 12); }); c.fillStyle = '#78909c'; c.fillRect(0, 300, W, 60); }
    else if (b === 'lưới') { c.fillStyle = '#e8f5e9'; c.fillRect(0, 0, W, H); c.strokeStyle = '#a5d6a7'; c.lineWidth = 2; for (let x = 30; x < W; x += O) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); } for (let y = 30; y < H; y += O) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); } }
  }
  function sprite(c, s, arrow) {
    const x = W / 2 + s.x, y = H / 2 - s.y, z = 56 * s.z / 100; c.save(); c.translate(x, y);
    if (s.i === 'panda') { if (s.c % 2) c.scale(-1, 1); if (img.complete && img.naturalWidth) { const h = z * 1.25, w = h * img.naturalWidth / img.naturalHeight; c.drawImage(img, -w / 2, -h / 2, w, h); } else { c.font = z + 'px sans-serif'; c.fillText('🐼', 0, 0); } }
    else { c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#000'; if (s.i.length === 1 && s.c % 2) c.scale(-1, 1); c.font = z + 'px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif'; c.fillText(s.i[s.c % s.i.length], 0, z * .05); }
    c.restore();
    if (arrow) { c.save(); c.translate(x, y); c.rotate((s.d - 90) * Math.PI / 180); const r = z * .62; c.fillStyle = '#ff7043'; c.strokeStyle = '#fff'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(r + 12, 0); c.lineTo(r, -7); c.lineTo(r, 7); c.closePath(); c.fill(); c.stroke(); c.restore(); }
  }
  function bubble(c, s) {
    c.font = '700 16px Nunito, sans-serif'; const L = []; let ln = ''; String(s.say).slice(0, 160).split(' ').forEach(w => { if (ln && c.measureText(ln + ' ' + w).width > 170) { L.push(ln); ln = w; } else ln = ln ? ln + ' ' + w : w; }); L.push(ln);
    const w = Math.min(300, Math.max(...L.map(t => c.measureText(t).width)) + 22), h = L.length * 20 + 14, z = 30 * s.z / 100; let x = W / 2 + s.x + z * .7, y = H / 2 - s.y - z - h; const left = x + w > W - 4; if (left) x = W / 2 + s.x - z * .7 - w; x = Math.max(4, Math.min(W - w - 4, x)); y = Math.max(4, Math.min(H - h - 14, y));
    c.fillStyle = '#fff'; c.strokeStyle = '#78909c'; c.lineWidth = 2; c.beginPath(); if (c.roundRect) c.roundRect(x, y, w, h, 12); else c.rect(x, y, w, h); c.fill(); c.stroke(); const tx = left ? x + w - 24 : x + 14; c.beginPath(); if (s.th) { c.arc(tx, y + h + 5, 4, 0, 7); c.fill(); c.stroke(); } else { c.moveTo(tx, y + h - 1); c.lineTo(tx + (left ? 14 : -4), y + h + 10); c.lineTo(tx + 12, y + h - 1); c.fill(); c.stroke(); }
    c.fillStyle = '#263238'; c.textAlign = 'left'; c.textBaseline = 'middle'; L.forEach((t, i) => c.fillText(t, x + 11, y + 17 + i * 20));
  }
  function draw(cv, vm, P) {
    const d = Math.min(2, window.devicePixelRatio || 1); if (cv.width !== W * d) { cv.width = W * d; cv.height = H * d; } const c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0); backdrop(c, vm.bg); c.lineCap = 'round';
    vm.lines.forEach(([a, b, x, y, m, w]) => { c.strokeStyle = INK[m] || m; c.lineWidth = w; c.beginPath(); c.moveTo(W / 2 + a, H / 2 - b); c.lineTo(W / 2 + x, H / 2 - y); c.stroke(); });
    const turns = cv._turn; vm.sp.forEach(s => { if (!s.h) sprite(c, s, turns.has(s.n)); }); vm.sp.forEach(s => { if (!s.h && s.say !== '') bubble(c, s); });
    P.v.forEach((v, i) => { const t = `${v}: ${KH.text(vm.vars[v] ?? 0)}`; c.font = '800 14px Nunito, sans-serif'; const w = c.measureText(t).width + 16; c.fillStyle = '#ff8c1a'; c.fillRect(6, 6 + i * 26, w, 22); c.fillStyle = '#3e1f00'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(t, 14, 17 + i * 26); });
  }

  /* ---- khối thành HTML ---- */
  const shape = o => DEF[o][3], isVal = o => /^[rb]$/.test(shape(o));
  const fresh = o => { const n = { o, a: DEF[o][2].slice() }; if (/^c/.test(shape(o))) n.s = []; if (shape(o) === 'ce') n.e = []; return n; };
  function mount(box, P, opt = {}) {
    if (!img) { img = new Image(); img.src = 'assets/panda-t.png'; }
    const SP = () => P.sp[cur], undo = []; let cur = Math.max(0, P.sp.findIndex(s => s.sc.some(c => c.length > 1))), cat = null, sel = null, vm = new KH.VM(P), slow = false, on = false, dead = false;
    const opts = (k, s) => { const L = k === 'tin' ? P.t : k === 'bien' ? P.v : k === 'vat' ? ['cạnh', 'con trỏ chuột', ...P.sp.filter(x => x !== s).map(x => x.n)] : LIST[k] || []; return L; };
    const allowed = o => (!opt.ops || opt.ops.has(o)) && (opt.free || !/^(phai|trai|len|xuong)$/.test(o) || (opt.ops && opt.ops.has(o))) && !(opt.free && !opt.ops && /^(phai|trai|len|xuong)$/.test(o)) && (P.v.length || !/^(bv|dat|tang)$/.test(o));
    const CATS = () => Object.keys(CAT).filter(k => Object.keys(DEF).some(o => DEF[o][0] === k && allowed(o)) || (k === 'bi' && opt.free));
    box.innerHTML = `<div class="kh"><div class="kh-l"><div class="kh-cats" role="tablist"></div><div class="kh-pal"></div></div>
      <div class="kh-m"><div class="kh-tb"><b class="kh-who"></b><span></span><button data-x="undo" title="Hoàn tác">↩️</button><button data-x="dup" title="Nhân đôi khối đang chọn">📋</button><button data-x="del" title="Xóa khối đang chọn">🗑️</button></div><div class="kh-ws"></div></div>
      <div class="kh-r"><div class="kh-st"><canvas class="kh-cv" role="img" aria-label="Sân khấu"></canvas><form class="kh-ask hidden"><input autocomplete="off" aria-label="Câu trả lời"><button class="btn sm">✓</button></form></div>
        <div class="kh-ctl"><button class="btn sm" data-x="run">🏁 Chạy</button><button class="btn sm red" data-x="stop">⏹ Dừng</button><button class="btn sm ghost" data-x="slow" aria-pressed="false">🐢 Chạy chậm</button></div>
        <div class="kh-keys hidden">${[['trái', '◀'], ['lên', '▲'], ['xuống', '▼'], ['phải', '▶'], ['cách', 'Phím cách']].map(([k, t]) => `<button data-key="${k}" aria-label="Phím ${k}">${t}</button>`).join('')}</div><div class="kh-sps"></div><div class="kh-free"></div></div></div>`;
    const q = s => box.querySelector(s), ws = q('.kh-ws'), pal = q('.kh-pal'), cv = q('.kh-cv'), ask = q('.kh-ask');

    function html(n, inPal) {
      const [c, lab, , sh] = DEF[n.o]; let i = 0;
      const lb = lab.replace(/%([nsbd])(:\w+)?/g, (_, t, k) => {
        const j = i++, v = n.a[j]; if (v && typeof v === 'object') return `<span class="ks" data-j="${j}" data-t="${t}">${html(v, inPal)}</span>`;
        if (t === 'b') return `<span class="ks kb" data-j="${j}" data-t="b"></span>`; const dis = inPal ? 'disabled tabindex="-1"' : '';
        if (t === 'd') { const L = opts(k.slice(1), SP()); return `<select data-j="${j}" ${dis} aria-label="Chọn">${(L.includes(v) ? L : [v, ...L]).map(x => `<option ${x === v ? 'selected' : ''}>${esc(String(x))}</option>`).join('')}</select>`; }
        return `<span class="ks" data-j="${j}" data-t="${t}"><input class="ki ${t}" data-j="${j}" ${dis} value="${esc(String(v ?? '')).replace(/"/g, '&quot;')}" ${t === 'n' ? 'inputmode="text"' : ''} maxlength="60" style="width:${Math.max(t === 'n' ? 3 : 3, String(v ?? '').length + 1.5)}ch" autocomplete="off" aria-label="Ô nhập"></span>`;
      });
      const st = `--c:${CAT[c][1]};--k:${CAT[c][2] || '#fff'}`; if (isVal(n.o)) return `<span class="kv k${sh}" style="${st}">${lb}</span>`;
      const body = (k, l) => `<div class="kl" data-l="${k}">${inPal ? '' : (l || []).map(x => html(x)).join('')}</div>`;
      return `<div class="kn k-${sh}" style="${st}"><div class="kh1">${lb}</div>${n.s ? body('s', n.s) : ''}${n.e ? `<div class="kh2">nếu không thì</div>${body('e', n.e)}` : ''}${n.s ? '<div class="kft"></div>' : ''}</div>`;
    }
    /** gắn khối thật vào phần tử HTML (theo đúng thứ tự vẽ) */
    function bind(el, n, L, i, par) {
      el._n = n; el._L = L; el._i = i; el._p = par; const own = x => x.closest('.kn,.kv') === el;
      el.querySelectorAll('.ks').forEach(s => { if (!own(s)) return; const j = +s.dataset.j; s._n = n; s._j = j; const v = n.a[j]; if (v && typeof v === 'object') bind(s.firstElementChild, v, null, j, n); });
      el.querySelectorAll('.ki, select').forEach(x => { if (own(x)) x._n = n; });
      [...el.children].filter(x => x.classList.contains('kl')).forEach(k => { k._L = n[k.dataset.l]; [...k.children].forEach((c, m) => bind(c, k._L[m], k._L, m, n)); });
    }
    function render() {
      const s = SP(); q('.kh-who').textContent = `Lệnh của ${s.n}`;
      ws.innerHTML = s.sc.map(L => `<div class="ksc kl">${L.map(n => html(n)).join('')}</div>`).join('') || `<p class="kh-nil">Kéo khối lệnh vào đây, hoặc bấm vào khối để thêm.<br>Bắt đầu bằng khối “khi bấm vào 🏁” nhé!</p>`;
      ws.querySelectorAll('.ksc').forEach((k, i) => { k._L = s.sc[i]; [...k.children].forEach((c, m) => bind(c, s.sc[i][m], s.sc[i], m, null)); if (s.sc[i][0] && shape(s.sc[i][0].o) !== 'hat') k.classList.add('loose'); });
      if (sel) { let f = null; ws.querySelectorAll('.kn,.kv').forEach(e => { if (e._n === sel) f = e; }); if (f) f.classList.add('sel'); else sel = null; }
    }
    function palette() {
      const C = CATS(); if (!C.includes(cat)) cat = C[0];
      q('.kh-cats').innerHTML = C.map(k => `<button role="tab" aria-selected="${k === cat}" class="${k === cat ? 'on' : ''}" data-c="${k}" style="--c:${CAT[k][1]}"><i></i>${CAT[k][0]}</button>`).join('');
      const list = Object.keys(DEF).filter(o => DEF[o][0] === cat && allowed(o)); const mk = o => { const n = fresh(o); if (/^(bv|dat|tang)$/.test(o) && !P.v.includes(n.a[0])) n.a[0] = P.v[0]; return n; };
      pal.innerHTML = list.map(o => `<div class="kp">${html(mk(o), true)}</div>`).join('') + (cat === 'bi' && opt.free ? '<button class="btn sm ghost" data-newvar>➕ Tạo biến</button>' : ''); pal.querySelectorAll('.kp').forEach((k, i) => { k._o = () => mk(list[i]); });
      q('.kh-cats').querySelectorAll('[data-c]').forEach(b => b.onclick = () => { cat = b.dataset.c; palette(); });
      const nv = pal.querySelector('[data-newvar]'); if (nv) nv.onclick = () => { if (P.v.length >= 6) return toast('Đủ 6 biến rồi'); nv.outerHTML = '<form class="kh-nv"><input maxlength="12" placeholder="Tên biến" aria-label="Tên biến"><button class="btn sm">✓</button></form>'; const f = pal.querySelector('.kh-nv'); f.firstChild.focus(); f.onsubmit = e => { e.preventDefault(); const t = f.firstChild.value.trim(); if (t && !P.v.includes(t)) { P.v.push(t); reset(); changed(); } palette(); }; };
    }
    const snap = () => { undo.push(JSON.stringify(P.sp.map(s => s.sc))); if (undo.length > 40) undo.shift(); };
    const clean = () => { SP().sc = SP().sc.filter(L => L.length); };
    const changed = () => { clean(); render(); keysShow(); turnSet(); if (opt.onChange) opt.onChange(P); };
    const keysShow = () => { let h = false; P.sp.forEach(s => KH.walk(s.sc, n => { if (n.o === 'phim' || n.o === 'phimb') h = true; })); q('.kh-keys').classList.toggle('hidden', !h); };
    const turnSet = () => { cv._turn = new Set(P.sp.filter(s => { let h = false; KH.walk(s.sc, n => { if (/^(xp|xt|huong)$/.test(n.o)) h = true; }); return h; }).map(s => s.n)); };

    /* ---- bấm để thêm ---- */
    function tapAdd(n) {
      snap(); const s = SP();
      if (isVal(n.o)) {
        const want = shape(n.o) === 'b' ? 'b' : 'ns'; let slot = null; if (sel) { const find = x => { const D = (DEF[x.o][1].match(/%[nsbd]/g) || []); D.forEach((t, j) => { if (slot || !want.includes(t[1])) return; const v = x.a[j]; if (v && typeof v === 'object') find(v); else slot = [x, j]; }); D.forEach((t, j) => { if (!slot && x.a[j] && typeof x.a[j] === 'object') find(x.a[j]); }); }; find(sel); }
        if (!slot) { undo.pop(); return toast('Kéo khối này thả vào ô trống của khối khác nhé'); } slot[0].a[slot[1]] = n; sel = n; return changed();
      }
      if (shape(n.o) === 'hat') { s.sc.push([n]); sel = n; return changed(); }
      let at = null; const seek = L => L.forEach((x, i) => { if (x === sel) at = [L, i]; (x.s ? [x.s, x.e || []] : []).forEach(seek); }); if (sel) s.sc.forEach(seek);
      if (at && sel.s && !sel.s.length) sel.s.push(n); else if (at && sel.e && !sel.e.length) sel.e.push(n); else if (at && !DEF[sel.o][4] && !(DEF[n.o][4] && at[0][at[1] + 1])) at[0].splice(at[1] + 1, 0, n);
      else { const L = s.sc[s.sc.length - 1], z = L && L[L.length - 1]; if (L && z && !DEF[z.o][4] && !isVal(z.o) && !at) L.push(n); else s.sc.push([n]); }
      sel = n; changed();
    }

    /* ---- kéo thả ---- */
    let dr = null;
    const down = e => {
      if (e.button || dr) return; const kp = e.target.closest('.kp'), b = e.target.closest('.kn,.kv'); if (!b || (!kp && /^(INPUT|SELECT|OPTION)$/.test(e.target.tagName))) return;
      dr = { id: e.pointerId, x: e.clientX, y: e.clientY, kp, el: kp ? kp.firstElementChild : b, n: kp ? kp._o() : b._n };
      window.addEventListener('pointermove', move, { passive: false }); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', drop0);
    };
    const drop0 = () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', drop0); if (dr) { if (dr.gh) dr.gh.remove(); if (dr.mk) dr.mk.remove(); ws.querySelectorAll('.src,.over').forEach(x => x.classList.remove('src', 'over')); document.body.classList.remove('kh-drag'); q('.kh-l').classList.remove('bin'); } dr = null; };
    function start() {
      const r = dr.el.getBoundingClientRect(); dr.dx = dr.x - r.left; dr.dy = dr.y - r.top; const g = dr.gh = document.createElement('div'); g.className = 'kh-gh'; dr.val = isVal(dr.n.o); dr.src = [dr.el];
      if (!dr.kp && dr.el._L) { dr.src = [...dr.el.parentElement.children].slice(dr.el._i); } g.innerHTML = dr.src.map(x => x.outerHTML).join(''); document.body.appendChild(g); if (!dr.kp) { dr.src.forEach(x => x.classList.add('src')); q('.kh-l').classList.add('bin'); } document.body.classList.add('kh-drag');
      const last = dr.kp ? dr.n : (dr.el._L || [dr.n]).slice(-1)[0]; dr.cap = !!DEF[last.o][4]; dr.hat = shape(dr.n.o) === 'hat';
    }
    function target(x, y) {
      const inWs = ws.getBoundingClientRect(); if (x + 30 < inWs.left || x > inWs.right || y + 20 < inWs.top || y > inWs.bottom + 40) return null; let best = null, bd = 1e9;
      if (dr.val) { const b = shape(dr.n.o) === 'b'; ws.querySelectorAll('.ks').forEach(s => { if (s.closest('.src') || (s.dataset.t === 'b') !== b) return; const r = s.getBoundingClientRect(), dx = Math.max(r.left - x - 12, 0, x - r.right), dy = Math.abs((r.top + r.bottom) / 2 - y - 12), d = dx + dy * 1.4 - (s.querySelector('.ks') ? 0 : 4); if (d < 46 && d < bd) { bd = d; best = { slot: s }; } }); return best || { ws: 1 }; }
      if (dr.hat) return { ws: 1 };
      ws.querySelectorAll('.kl').forEach(k => { if (k.closest('.src')) return; const ch = [...k.children].filter(c => c.classList.contains('kn') && !c.classList.contains('src')), kr = k.getBoundingClientRect(); if (k.classList.contains('ksc') && k.querySelector(':scope>.kv')) return;
        const pt = (i, px, py) => { const d = Math.abs(py - y) * 1.2 + Math.abs(px - x) * .5; if (d < 90 && d < bd) { bd = d; best = { L: k._L, k, i, py, px }; } };
        ch.forEach((c, i) => { const r = c.getBoundingClientRect(); if (!(i === 0 && shape(c._n.o) === 'hat') && !dr.cap) pt(i, r.left, r.top); }); const z = ch[ch.length - 1]; if (!z) { if (!k.classList.contains('ksc')) pt(0, kr.left, kr.top); } else if (!DEF[z._n.o][4]) { const r = z.getBoundingClientRect(); pt(ch.length, r.left, r.bottom); } });
      return best || { ws: 1 };
    }
    function move(e) {
      if (!dr || e.pointerId !== dr.id) return; if (!dr.gh) { if (Math.hypot(e.clientX - dr.x, e.clientY - dr.y) < 6) return; start(); } e.preventDefault(); const x = e.clientX - dr.dx, y = e.clientY - dr.dy; dr.gh.style.transform = `translate(${x}px,${y}px)`;
      const inP = q('.kh-l').getBoundingClientRect(); dr.bin = !dr.kp && e.clientX > inP.left && e.clientX < inP.right && e.clientY > inP.top && e.clientY < inP.bottom; const t = dr.t = dr.bin ? null : target(x, y); ws.querySelectorAll('.over').forEach(s => s.classList.remove('over')); if (dr.mk) { dr.mk.remove(); dr.mk = null; }
      if (t && t.slot) t.slot.classList.add('over'); else if (t && t.L) { const m = dr.mk = document.createElement('div'); m.className = 'kh-mk'; m.style.cssText = `left:${t.px}px;top:${t.py - 3}px`; document.body.appendChild(m); }
      const w = ws.getBoundingClientRect(); if (e.clientY > w.bottom - 24) ws.scrollTop += 8; else if (e.clientY < w.top + 24) ws.scrollTop -= 8;
    }
    function up(e) {
      if (!dr || e.pointerId !== dr.id) return; const d = dr;
      if (!d.gh) { drop0(); if (d.kp) { SND.tap(); tapAdd(d.n); } else { sel = sel === d.n ? null : d.n; render(); } return; }
      const t = d.t; drop0(); if (!t && !d.bin) return render(); snap(); let ns = [d.n];
      if (!d.kp) { if (d.el._L) ns = d.el._L.splice(d.el._i); else if (d.el._p) d.el._p.a[d.el._i] = DEF[d.el._p.o][2][d.el._i]; } // gỡ khỏi chỗ cũ
      if (t && t.slot) { const old = t.slot._n.a[t.slot._j]; t.slot._n.a[t.slot._j] = d.n; if (old && typeof old === 'object' && old !== d.n) SP().sc.push([old]); } else if (t && t.L) t.L.splice(t.i, 0, ...ns); else if (t) SP().sc.push(ns);
      if (!d.bin) SND.tap(); sel = d.bin ? null : d.n; changed();
    }
    pal.addEventListener('pointerdown', down); ws.addEventListener('pointerdown', down);
    ws.addEventListener('click', e => { if (e.target === ws && sel) { sel = null; render(); } });
    ws.addEventListener('input', e => { const x = e.target; if (x.classList.contains('ki')) x.style.width = Math.max(3, x.value.length + 1.5) + 'ch'; });
    ws.addEventListener('change', e => { const x = e.target, n = x._n; if (!n) return; snap(); const j = +x.dataset.j; let v = x.value; if (x.classList.contains('n')) { const t = v.replace(',', '.').replace('−', '-').trim(); v = t === '' ? '' : isNaN(Number(t)) ? DEF[n.o][2][j] : Number(t); if (t !== '' && isNaN(Number(t))) toast('Ô này cần một số'); } else if (x.classList.contains('s') && /^-?\d+([.,]\d+)?$/.test(v.trim()) && v.trim().length < 12) v = Number(v.replace(',', '.')); n.a[j] = v; keysShow(); if (opt.onChange) opt.onChange(P); x.value = v; });
    ws.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.classList.contains('ki')) e.target.blur(); });

    /* ---- nhân vật ---- */
    const face = s => s.i === 'panda' ? '<img src="assets/panda-t.png" alt="">' : s.i[0];
    function sprites() {
      const B = q('.kh-sps'); B.innerHTML = P.sp.map((s, i) => `<button data-s="${i}" class="${i === cur ? 'on' : ''}"><span>${face(s)}</span>${esc(s.n)}</button>`).join('') + (opt.free && P.sp.length < 6 ? '<button data-add><span>➕</span>Thêm</button>' : '');
      B.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { cur = +b.dataset.s; sel = null; SND.tap(); sprites(); render(); palette(); });
      const F = q('.kh-free'); if (!opt.free) return; const s = SP(); F.innerHTML = `<label>Phông nền <select data-f="bg">${LIST.nen.map(x => `<option ${x === P.bg ? 'selected' : ''}>${x}</option>`).join('')}</select></label><label>Cỡ <select data-f="z">${[40, 60, 80, 100, 130, 160, 200].concat([40, 60, 80, 100, 130, 160, 200].includes(s.z || 100) ? [] : [s.z]).map(x => `<option value="${x}" ${x === (s.z || 100) ? 'selected' : ''}>${x}%</option>`).join('')}</select></label>${P.sp.length > 1 ? `<button data-rm>🗑️ Bỏ ${esc(s.n)}</button>` : ''}<small>Kéo nhân vật trên sân khấu để đổi chỗ đứng ban đầu.</small><div class="kh-fr hidden">${FRIENDS.map((f, i) => `<button data-fr="${i}" title="${f.split(' ').slice(1).join(' ')}">${f.split(' ')[0]}</button>`).join('')}<button data-fr="-1" title="Gấu">🐼</button></div>`;
      const add = B.querySelector('[data-add]'); if (add) add.onclick = () => F.querySelector('.kh-fr').classList.toggle('hidden');
      F.querySelectorAll('[data-fr]').forEach(b => b.onclick = () => { const f = FRIENDS[+b.dataset.fr], nm = f ? f.split(' ').slice(1).join(' ') : 'Gấu'; let n = nm, k = 2; while (P.sp.some(x => x.n === n) || n === 'cạnh') n = nm + ' ' + k++; P.sp.push({ n, i: f ? [f.split(' ')[0]] : 'panda', x: ri(-120, 120), y: ri(-80, 80), sc: [] }); cur = P.sp.length - 1; sel = null; undo.length = 0; reset(); sprites(); changed(); });
      F.querySelectorAll('[data-f]').forEach(x => x.onchange = () => { if (x.dataset.f === 'bg') P.bg = x.value; else SP().z = +x.value; reset(); if (opt.onChange) opt.onChange(P); });
      const rm = F.querySelector('[data-rm]'); if (rm) rm.onclick = () => { if (!rm.dataset.sure) { rm.dataset.sure = 1; rm.textContent = 'Bỏ thật nhé?'; return; } P.sp.splice(cur, 1); cur = 0; sel = null; undo.length = 0; reset(); sprites(); changed(); };
    }

    /* ---- chạy ---- */
    function reset() { on = false; vm = new KH.VM(P, { sound: s => { if (DB.sound !== false && SOUND[s]) SOUND[s](); } }); vm.o.slow = slow; paintNow(); }
    const paintNow = () => { if (cv.isConnected || !dead) draw(cv, vm, P); };
    function run() { const old = vm.vars; reset(); P.v.forEach(v => { if (old[v] !== undefined) vm.vars[v] = old[v]; }); on = true; vm.flag(); if (!P.sp.some(s => s.sc.some(L => L[0] && shape(L[0].o) === 'hat'))) toast('Chưa có khối “khi bấm vào 🏁” ở đầu, nên chưa chạy được'); }
    let t0 = 0, acc = 0, lit = '';
    function loop(t) {
      if (!cv.isConnected) { dead = true; bye(); return; } const dt = Math.min(.1, (t - t0) / 1000 || 0); t0 = t;
      if (on) { acc += dt; let k = 0; while (acc >= 1 / 30 && k++ < 4) { vm.tick(); acc -= 1 / 30; } if (k) draw(cv, vm, P); const a = vm.asks[0]; if (a && ask.classList.contains('hidden')) { ask.classList.remove('hidden'); ask.firstChild.value = ''; ask.firstChild.focus({ preventScroll: true }); } else if (!a) ask.classList.add('hidden');
        if (slow) { const c = vm.busy() && (vm.sp[cur] || {}).cur; if (c !== lit) { lit = c; ws.querySelectorAll('.run').forEach(x => x.classList.remove('run')); if (c) ws.querySelectorAll('.kn').forEach(x => { if (x._n === c) x.classList.add('run'); }); } } q('[data-x="run"]').classList.toggle('live', vm.busy()); }
      requestAnimationFrame(loop);
    }
    ask.onsubmit = e => { e.preventDefault(); vm.reply(ask.firstChild.value); ask.classList.add('hidden'); };
    const stop = () => { vm.stop(); vm.keys.clear(); ask.classList.add('hidden'); ws.querySelectorAll('.run').forEach(x => x.classList.remove('run')); draw(cv, vm, P); };
    const X = { run: () => { run(); }, stop, slow: b => { slow = !slow; vm.o.slow = slow; b.setAttribute('aria-pressed', slow); b.classList.toggle('on', slow); if (!slow) ws.querySelectorAll('.run').forEach(x => x.classList.remove('run')); },
      undo: () => { const u = undo.pop(); if (!u) return toast('Chưa có gì để hoàn tác'); JSON.parse(u).forEach((sc, i) => { if (P.sp[i]) P.sp[i].sc = sc; }); sel = null; changed(); },
      dup: () => { if (!sel) return toast('Bấm chọn một khối trước đã'); const c = JSON.parse(JSON.stringify(sel)); let at = null; const seek = L => L.forEach((x, i) => { if (x === sel) at = [L, i]; (x.s ? [x.s, x.e || []] : []).forEach(seek); }); SP().sc.forEach(seek); snap(); if (at && !isVal(c.o) && shape(c.o) !== 'hat' && !DEF[c.o][4]) at[0].splice(at[1] + 1, 0, c); else SP().sc.push([c]); sel = c; changed(); },
      del: () => { if (!sel) return toast('Bấm chọn một khối trước đã'); snap(); let done = false; const val = n => n.a.forEach((v, j) => { if (v === sel) { n.a[j] = DEF[n.o][2][j]; done = true; } else if (v && typeof v === 'object') val(v); }), seek = L => { const i = L.indexOf(sel); if (i >= 0) { L.splice(i, 1); done = true; return; } L.forEach(x => { val(x); [x.s, x.e].forEach(y => y && seek(y)); }); }; SP().sc.forEach(seek); if (done) { sel = null; changed(); } } };
    box.querySelectorAll('[data-x]').forEach(b => b.onclick = () => X[b.dataset.x](b));
    const KEY = { ' ': 'cách', ArrowRight: 'phải', ArrowLeft: 'trái', ArrowUp: 'lên', ArrowDown: 'xuống' }, typing = e => /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName);
    const kd = e => { const k = KEY[e.key]; if (!k || typing(e) || !on) return; e.preventDefault(); if (!e.repeat || k !== 'cách') vm.key(k, true); }, ku = e => { const k = KEY[e.key]; if (k) vm.key(k, false); };
    document.addEventListener('keydown', kd); document.addEventListener('keyup', ku); const bye = () => { document.removeEventListener('keydown', kd); document.removeEventListener('keyup', ku); drop0(); };
    box.querySelectorAll('[data-key]').forEach(b => { const k = b.dataset.key; let r = 0; b.onpointerdown = e => { e.preventDefault(); if (!on) run(); vm.key(k, true); clearInterval(r); r = setInterval(() => { if (!b.isConnected) return clearInterval(r); vm.key(k, true); }, 160); }; b.onpointerup = b.onpointerleave = b.onpointercancel = () => { clearInterval(r); vm.key(k, false); }; });
    const pos = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * W - W / 2, H / 2 - (e.clientY - r.top) / r.height * H]; }; let hold = null;
    cv.onpointerdown = e => { const [x, y] = pos(e), s = vm.sp.slice().reverse().find(s => !s.h && Math.hypot(s.x - x, s.y - y) < vm.r(s) * 1.15); if (!s) return; if (!on || !vm.busy() && opt.free && !P.sp.find(p => p.n === s.n).sc.some(L => L[0] && L[0].o === 'bam')) { if (opt.free) { if (on) reset(); hold = P.sp.find(p => p.n === s.n); cv.setPointerCapture(e.pointerId); return; } } if (!on) { reset(); on = true; } vm.click(vm.get(s.n)); };
    cv.onpointermove = e => { const [x, y] = pos(e); vm.mouse = [x, y]; if (hold) { hold.x = Math.round(Math.max(-230, Math.min(230, x))); hold.y = Math.round(Math.max(-170, Math.min(170, y))); const s = vm.get(hold.n); s.x = hold.x; s.y = hold.y; draw(cv, vm, P); } }; cv.onpointerup = cv.onpointercancel = () => { if (hold) { hold = null; if (opt.onChange) opt.onChange(P); } };
    turnSet(); palette(); render(); sprites(); keysShow(); reset(); if (!img.complete) img.addEventListener('load', () => { if (cv.isConnected) paintNow(); }); requestAnimationFrame(loop);
    return { P, run, stop, load(np) { P.sp = np.sp; P.v = np.v; P.t = np.t; P.bg = np.bg; cur = 0; sel = null; undo.length = 0; turnSet(); palette(); sprites(); changed(); reset(); }, get vm() { return vm; } };
  }
  window.KHUI = { mount, FRIENDS };
})();
