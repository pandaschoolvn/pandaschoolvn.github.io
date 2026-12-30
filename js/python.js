/* PandaSchool – khu Python (không chia theo lớp): Lộ trình 7 chặng, Thử thách, Sân chơi viết mã, Sổ tay, Cho bố mẹ.
   Dữ liệu: PYD (pydata.js, pybai.js). Chạy mã: PY (pyrun.js). Tiến độ: p.py = { l: { mã bài: { g, q: [1|0], t: [1 tự làm | 2 đã xem lời giải], ok } }, c: { mã thử thách: 1 }, s: [{ n, c }] }.
   Bài viết dở lưu riêng trên máy (pandaschool_py), không đồng bộ. Thưởng một lần khi xong bài / thử thách. */
'use strict';
(() => {
  const D = p => { p.py = p.py || {}; ['l', 'c'].forEach(k => p.py[k] = p.py[k] || {}); p.py.s = p.py.s || []; return p.py; };
  const ALL = PYD.STAGES.flatMap(S => S.l.map(l => ({ ...l, S }))), LV = ['', 'Dễ', 'Vừa', 'Khó'], LEAF = [0, 5, 8, 12];
  const doneN = p => ALL.filter(l => (((p.py || {}).l || {})[l.id] || {}).ok).length, chN = p => Object.keys((p.py || {}).c || {}).length;
  const rec = (p, id) => { const d = D(p); return d.l[id] = d.l[id] || { q: [], t: [] }; };
  const say = s => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');

  /* ---- bài viết dở ---- */
  const DK = 'pandaschool_py'; let DR = null;
  const drafts = () => { if (!DR) try { DR = JSON.parse(localStorage.getItem(DK) || '{}') || {}; } catch (e) { DR = {}; } return DR; };
  const draft = (k, v) => { const d = drafts(), id = DB.current + '|' + k; if (v === undefined) return d[id]; delete d[id]; if (v !== null) d[id] = v.slice(0, 6000); const ks = Object.keys(d); if (ks.length > 120) delete d[ks[0]]; try { localStorage.setItem(DK, JSON.stringify(d)); } catch (e) { } };

  /* ================= ô viết mã ================= */
  const KWS = new Set(PY.KW), BIS = new Set(PY.BI);
  const paint = s => { let o = '', i = 0; s.replace(/(#[^\n]*)|([fFrR]{0,2}"""[\s\S]*?(?:"""|$)|[fFrR]{0,2}(?:"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?))|(\d[\d_.]*)|([\p{L}_][\p{L}\p{M}\p{N}_]*)/gu, (m, c, t, n, w, at) => { o += esc(s.slice(i, at)); i = at + m.length; const k = c ? 'c' : t ? 's' : n ? 'n' : KWS.has(w) ? 'k' : BIS.has(w) ? 'b' : ''; o += k ? `<i class="${k}">${esc(m)}</i>` : esc(m); }); return o + esc(s.slice(i)); };
  const KEYS = [['⇥', '    '], '(', ')', '"', ':', '=', '+', '-', '*', '/', '%', '<', '>', '[', ']', '{', '}', '#', '_', ','];
  function editor(box, code, onChange) {
    box.innerHTML = `<div class="py-ed"><div class="py-gut" aria-hidden="true"></div><div class="py-wrap"><pre class="py-hl" aria-hidden="true"></pre><textarea class="py-ta" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off" aria-label="Ô viết mã Python"></textarea></div></div><div class="py-keys">${KEYS.map((k, i) => `<button data-k="${i}" tabindex="-1">${esc(Array.isArray(k) ? k[0] : k)}</button>`).join('')}</div>`;
    const ta = box.querySelector('textarea'), hl = box.querySelector('.py-hl'), gut = box.querySelector('.py-gut'); let bad = 0;
    const draw = () => { const n = ta.value.split('\n').length; hl.innerHTML = paint(ta.value) + '\n'; gut.innerHTML = Array.from({ length: n }, (_, i) => `<span class="${i + 1 === bad ? 'bad' : ''}">${i + 1}</span>`).join(''); ta.style.height = 'auto'; ta.style.height = Math.max(ta.scrollHeight, 78) + 'px'; };
    const put = s => { ta.focus(); let ok = false; try { ok = document.execCommand('insertText', false, s); } catch (e) { } if (!ok) { ta.setRangeText(s, ta.selectionStart, ta.selectionEnd, 'end'); ta.dispatchEvent(new Event('input')); } };
    ta.value = code; ta.oninput = () => { if (/[“”‘’]/.test(ta.value)) { const a = ta.selectionStart; ta.value = ta.value.replace(/[“”]/g, '"').replace(/[‘’]/g, "'"); ta.setSelectionRange(a, a); } bad = 0; draw(); onChange && onChange(ta.value); };
    ta.onscroll = () => { hl.scrollLeft = ta.scrollLeft; };
    ta.onkeydown = e => {
      if (e.isComposing) return; const a = ta.selectionStart, b = ta.selectionEnd, v = ta.value, ls = v.lastIndexOf('\n', a - 1) + 1, before = v.slice(ls, a);
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); api.onRun && api.onRun(); }
      else if (e.key === 'Enter') { e.preventDefault(); const ind = before.match(/^ */)[0]; put('\n' + (/:\s*(#.*)?$/.test(before) ? ind + '    ' : /^\s*(break|continue|return\b.*|pass)\s*$/.test(before) ? ind.slice(4) : ind)); }
      else if (e.key === 'Escape') ta.blur(); // để rời ô bằng bàn phím, vì Tab dùng để thụt lề
      else if (e.key === 'Tab') { e.preventDefault(); if (a !== b && v.slice(a, b).includes('\n') || e.shiftKey) { const end = v.indexOf('\n', b), to = end < 0 ? v.length : end, t = v.slice(ls, to).split('\n').map(x => e.shiftKey ? x.replace(/^ {1,4}/, '') : '    ' + x).join('\n'); ta.setSelectionRange(ls, to); put(t); ta.setSelectionRange(a === b ? Math.max(ls, a - 4) : ls, a === b ? Math.max(ls, a - 4) : ls + t.length); } else put(' '.repeat(4 - (a - ls) % 4)); }
      else if (e.key === 'Backspace' && a === b && before && /^ +$/.test(before)) { e.preventDefault(); ta.setSelectionRange(a - ((before.length - 1) % 4 + 1), a); let ok = false; try { ok = document.execCommand('delete'); } catch (er) { } if (!ok) { ta.setRangeText(''); ta.dispatchEvent(new Event('input')); } }
    };
    box.querySelectorAll('[data-k]').forEach(b => { b.onpointerdown = e => e.preventDefault(); b.onclick = () => { const k = KEYS[+b.dataset.k]; put(Array.isArray(k) ? k[1] : k); }; });
    const api = { get: () => ta.value, set: s => { ta.value = s; bad = 0; draw(); onChange && onChange(s); }, mark: n => { bad = n || 0; draw(); }, focus: () => ta.focus(), redraw: draw }; draw(); return api;
  }

  /* ================= tranh rùa ================= */
  function turtleDraw(cv, cmds) {
    const W = 420, H = 420, dpr = Math.min(2, window.devicePixelRatio || 1), tok = cv._t = {}; cv.width = W * dpr; cv.height = H * dpr;
    let mx = 100; cmds.forEach(d => { if (d.t) mx = Math.max(mx, Math.abs(d.t.x), Math.abs(d.t.y)); if (d.k === 'dot') mx = Math.max(mx, Math.abs(d.x) + d.d / 2, Math.abs(d.y) + d.d / 2); });
    const k = Math.min(1.4, (W / 2 - 14) / mx), X = x => W / 2 + x * k, Y = y => H / 2 - y * k, off = document.createElement('canvas'); off.width = cv.width; off.height = cv.height;
    const g = off.getContext('2d'), G = cv.getContext('2d'); g.scale(dpr, dpr); G.scale(dpr, dpr); let bg = '#ffffff', T = [{ id: 0, x: 0, y: 0, h: 0, on: true, c: 'black' }];
    const line = (c, d, x, y) => { c.strokeStyle = d.c; c.lineWidth = Math.max(1, d.w * k); c.lineCap = c.lineJoin = 'round'; c.beginPath(); c.moveTo(X(d.a), Y(d.b)); c.lineTo(X(x), Y(y)); c.stroke(); };
    const body = (c, t) => { c.save(); c.translate(X(t.x), Y(t.y)); c.rotate(-t.h * Math.PI / 180); c.lineWidth = 1.5; c.strokeStyle = '#1b5e20'; c.fillStyle = '#9ccc65';[[7, 6], [7, -6], [-6, 6], [-6, -6]].forEach(([a, b]) => { c.beginPath(); c.arc(a, b, 3, 0, 7); c.fill(); c.stroke(); }); c.beginPath(); c.arc(12, 0, 4, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#43a047'; c.beginPath(); c.ellipse(0, 0, 9.5, 7.5, 0, 0, 7); c.fill(); c.stroke(); c.restore(); };
    const step = (d, i) => {
      if (d.t) T[d.t.id] = d.t;
      if (d.k === 'line') line(g, d, d.x, d.y); else if (d.k === 'bg') bg = d.c; else if (d.k === 'clear') g.clearRect(0, 0, W, H); else if (d.k === 'stamp') body(g, d);
      else if (d.k === 'dot') { g.fillStyle = d.c; g.beginPath(); g.arc(X(d.x), Y(d.y), d.d / 2 * k, 0, 7); g.fill(); }
      else if (d.k === 'text') { g.fillStyle = d.c; g.font = `${Math.max(9, d.z * k * 1.3)}px Nunito, sans-serif`; g.textAlign = d.al === 'center' ? 'center' : d.al === 'right' ? 'right' : 'left'; g.fillText(d.s, X(d.x), Y(d.y)); }
      else if (d.k === 'fill') { g.fillStyle = d.c; g.beginPath(); d.p.forEach(([x, y], j) => j ? g.lineTo(X(x), Y(y)) : g.moveTo(X(x), Y(y))); g.closePath(); g.fill('evenodd'); for (let j = d.from; j < i; j++) if (cmds[j].k === 'line') line(g, cmds[j], cmds[j].x, cmds[j].y); }
    };
    const show = part => { G.fillStyle = bg; G.fillRect(0, 0, W, H); G.drawImage(off, 0, 0, W, H); if (part) line(G, part[0], part[1], part[2]); T.forEach((t, i) => { if (t && t.on && !(part && part[0].t.id === i)) body(G, t); }); if (part && part[0].t.on) body(G, { ...part[0].t, x: part[1], y: part[2] }); };
    const cost = cmds.map(d => d.k === 'line' || d.k === 'move' ? 1 : d.k === 'turn' ? .35 : 0), sum = cost.reduce((a, b) => a + b, 0), ms = Math.min(sum * 260, cmds.fast ? 1600 : 6000);
    const calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches; let i = 0, acc = 0, t0 = 0;
    const end = () => { while (i < cmds.length) { step(cmds[i], i); i++; } show(); };
    if (!ms || calm || document.hidden) return end();
    show(); const fr = t => { if (cv._t !== tok || !cv.isConnected) return; t0 = t0 || t; const at = (t - t0) / ms * sum; while (i < cmds.length && acc + cost[i] <= at) { acc += cost[i]; step(cmds[i], i); i++; } if (i >= cmds.length) return show(); const d = cmds[i], f = cost[i] ? (at - acc) / cost[i] : 1; show(d.k === 'line' ? [d, d.a + (d.x - d.a) * f, d.b + (d.y - d.b) * f] : null); requestAnimationFrame(fr); }; requestAnimationFrame(fr);
  }

  /* ================= màn hình kết quả ================= */
  const errBox = e => `<div class="py-err"><b>${esc(e.type)}${e.line ? ` · dòng ${e.line}` : ''}</b><p>${say(e.vi)}</p></div>`;
  /** gắn nút Chạy: chạy mã, hỏi input ngay trong màn hình kết quả */
  function runner(ed, out, after) {
    return () => {
      const code = ed.get(), inputs = [], seed = Math.floor(Math.random() * 1e9); SND.tap();
      const turn = () => {
        const r = PY.run(code, { inputs, seed }), art = r.draw.length > 0; ed.mark(r.err && r.err.line);
        out.innerHTML = `<div class="py-screen${art && !r.out.length && r.need === null ? ' hidden' : ''}" aria-live="polite">${r.out.map(([k, s]) => `<span class="${k}">${esc(s)}</span>`).join('')}${r.need !== null ? '<input class="py-in" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Nhập dữ liệu rồi bấm Enter"><button class="btn sm py-send">↵</button>' : ''}${!r.out.length && !r.err && r.need === null && !art ? '<span class="nil">(Chương trình chạy xong, không in ra gì)</span>' : ''}</div>${r.err ? errBox(r.err) : ''}${art ? '<canvas class="py-cv" role="img" aria-label="Tranh rùa vẽ"></canvas>' : ''}`;
        if (r.need !== null) { const i = out.querySelector('.py-in'), ok = () => { inputs.push(i.value); turn(); }; i.onkeydown = e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); ok(); } }; out.querySelector('.py-send').onclick = ok; i.focus({ preventScroll: true }); }
        else if (after) after(r); if (art) turtleDraw(out.querySelector('.py-cv'), r.draw);
        const sc = out.querySelector('.py-screen'); sc.scrollTop = sc.scrollHeight;
      }; turn();
    };
  }
  const show = s => /\n/.test(s) || /[()=\[\]{}"#*]/.test(s) || /^ | $/.test(s) ? `<pre>${esc(s)}</pre>` : esc(s);

  /* ================= bài tự viết (dùng cho bài học và thử thách) ================= */
  function task(box, t, key, title, st, onOk) {
    box.innerHTML = `<div class="py-task ${st ? 'ok' : ''}"><h3>${title}<span class="py-st">${st === 1 ? '✅ Xong' : st === 2 ? '👀 Đã xem lời giải' : ''}</span></h3><div class="py-d">${t.d}</div><div class="py-edbox"></div>
      <div class="py-act"><button class="btn sm ghost" data-a="run">▶ Chạy thử</button><button class="btn sm" data-a="chk">✅ Chấm bài</button><button class="btn sm ghost" data-a="hint">💡 Gợi ý</button><button class="btn sm ghost hidden" data-a="sol">👀 Lời giải</button><button class="btn sm ghost" data-a="new">↺ Viết lại</button></div><div class="py-msg" aria-live="polite"></div><div class="py-out"></div></div>`;
    const $b = s => box.querySelector(s), msg = $b('.py-msg'), ed = editor($b('.py-edbox'), draft(key) ?? (t.c || ''), v => draft(key, v)), run = runner(ed, $b('.py-out')); let miss = 0, seen = st === 2, won = !!st; ed.onRun = run;
    const A = a => $b(`[data-a="${a}"]`); if (st) A('sol').classList.remove('hidden');
    A('run').onclick = run; A('new').onclick = () => { ed.set(t.c || ''); draft(key, null); msg.innerHTML = ''; $b('.py-out').innerHTML = ''; ed.focus(); };
    A('hint').onclick = () => { msg.innerHTML = `<div class="py-tip">💡 ${esc(t.h)}</div>`; };
    A('sol').onclick = () => { if (!won) seen = true; msg.innerHTML = `<div class="py-tip"><b>Một cách làm:</b><pre class="py-code">${paint(t.s)}</pre>Con đọc kĩ, tự gõ lại vào ô rồi bấm Chấm bài nhé.</div>`; };
    A('chk').onclick = () => {
      const r = PYD.check(t, ed.get()); ed.mark(r.err && r.err.line);
      if (r.ok) { SND.ok(); msg.innerHTML = `<div class="py-good">🎉 Đúng rồi!${r.n ? ` Chương trình chạy đúng cả ${r.n} bộ thử.` : ''}</div>`; if (!t.t) run(); if (!won) { won = true; $b('.py-task').classList.add('ok'); $b('.py-st').textContent = seen ? '👀 Đã xem lời giải' : '✅ Xong'; A('sol').classList.remove('hidden'); onOk(seen ? 2 : 1); } return; }
      SND.no(); if (++miss >= 2) A('sol').classList.remove('hidden');
      msg.innerHTML = `<div class="py-no">${r.err ? errBox(r.err) : `<b>${say(r.vi)}</b>`}${r.exp !== undefined ? `<div class="py-cmp">${r.inp.length ? `<div><small>Khi nhập</small><pre>${esc(r.inp.join('\n'))}</pre></div>` : ''}<div><small>Cần in ra</small><pre>${esc(r.exp)}</pre></div><div><small>Con in ra</small><pre>${esc(r.got) || '(chưa có gì)'}</pre></div></div>` : r.got ? `<div class="py-cmp"><div><small>Con in ra</small><pre>${esc(r.got)}</pre></div></div>` : ''}</div>`;
    };
    return ed;
  }

  /* ================= trang chính ================= */
  const TABS = [['way', '🗺️ Lộ trình'], ['ch', '🏆 Thử thách'], ['play', '🎨 Sân chơi'], ['note', '📒 Sổ tay'], ['info', '👨‍👩‍👧 Cho bố mẹ']];
  SCREENS.python = (v, A = {}) => {
    const p = me(), tab = A.tab || 'way', d = D(p), nx = ALL.find(l => !(d.l[l.id] || {}).ok);
    v.innerHTML = `${topbar('🐍 Học Python')}<div class="seg py-seg">${TABS.map(([k, n]) => `<button class="${k === tab ? 'on' : ''}" data-t="${k}">${n}</button>`).join('')}</div><div id="pyB"></div>`;
    v.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { SND.tap(); go('python', { tab: b.dataset.t }); }); const B = $('#pyB');
    if (tab === 'way') {
      B.innerHTML = `<div class="card py-hero">${panda(96)}<div><h2>Viết chương trình đầu tiên của con</h2><p>7 chặng, ${ALL.length} bài, học theo thứ tự, không chia theo lớp. Con đã xong <b>${doneN(p)}/${ALL.length}</b> bài.</p>${nx ? `<button class="btn" data-l="${nx.id}">▶ ${doneN(p) ? 'Học tiếp' : 'Bắt đầu'}: ${nx.t}</button>` : '<b>🏅 Con đã học hết lộ trình. Sang Thử thách thôi!</b>'}</div></div>
      ${PYD.STAGES.map((S, i) => { const n = S.l.filter(l => (d.l[l.id] || {}).ok).length; return `<section class="card py-stage" style="--c:${S.c}"><h3><span>${S.ic}</span> Chặng ${i + 1}. ${S.t}<em>${n}/${S.l.length}</em></h3><p class="muted">${S.d}</p><div class="py-ls">${S.l.map(l => { const r = d.l[l.id] || {}; return `<button data-l="${l.id}" class="${r.ok ? 'ok' : nx && nx.id === l.id ? 'nx' : ''}"><span>${r.ok ? '✅' : l.ic}</span>${l.t}</button>`; }).join('')}</div></section>`; }).join('')}`;
      B.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { SND.tap(); go('pylesson', { id: b.dataset.l, s: 'py' }); });
    } else if (tab === 'ch') {
      B.innerHTML = `<p class="muted">Đề kiểu thi lập trình: đọc dữ liệu bằng input(), in đúng kết quả, máy chấm bằng nhiều bộ thử. Đã giải <b>${chN(p)}/${PYD.CH.length}</b>. Nên học xong chặng 5 trước.</p>${[1, 2, 3].map(m => `<section class="card py-stage" style="--c:${['', '#43a047', '#fb8c00', '#e53935'][m]}"><h3>${'⭐'.repeat(m)} ${LV[m]}<em>+${LEAF[m]} 🎋 mỗi bài</em></h3><div class="py-ls">${PYD.CH.filter(c => c.m === m).map(c => `<button data-c="${c.id}" class="${d.c[c.id] ? 'ok' : ''}"><span>${d.c[c.id] ? '✅' : '🧩'}</span>${c.name}</button>`).join('')}</div></section>`).join('')}`;
      B.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { SND.tap(); go('pych', { id: b.dataset.c, s: 'py' }); });
    } else if (tab === 'note') {
      B.innerHTML = PYD.NOTE.map(([t, c]) => `<div class="card py-note"><h3>${t}</h3><pre class="py-code">${paint(c)}</pre></div>`).join('') + `<div class="card py-note"><h3>🔍 Tên lỗi thường gặp</h3><div class="py-tb"><table class="hb-t"><tr><th>Tên lỗi</th><th>Nghĩa là</th><th>Cách sửa</th></tr>${PYD.ERRS.map(r => `<tr><td><code>${r[0]}</code></td><td>${r[1]}</td><td>${esc(r[2])}</td></tr>`).join('')}</table></div></div><div class="actions no-print"><button class="btn ghost" id="pyPr">🖨️ In sổ tay</button></div>`; $('#pyPr').onclick = () => window.print();
    } else if (tab === 'info') B.innerHTML = `<div class="card py-info">${PYD.INFO}</div>`;
    else play(B, p, d, A);
  };

  /* ---- sân chơi ---- */
  function play(B, p, d) {
    B.innerHTML = `<p class="muted">Viết gì cũng được! Chọn một mẫu rồi sửa số, đổi màu xem sao. Bấm Ctrl + Enter để chạy nhanh.</p><div class="py-ls py-tpl">${PYD.PLAY.map((x, i) => `<button data-i="${i}"><span>${x.ic}</span>${x.n}</button>`).join('')}</div>
      <div class="card"><div class="py-edbox"></div><div class="py-act"><button class="btn" id="pyRun">▶ Chạy</button><input id="pyName" maxlength="30" placeholder="Tên chương trình" aria-label="Tên chương trình"><button class="btn sm ghost" id="pySave">💾 Lưu</button></div><div class="py-out"></div></div><div class="card"><h3>💾 Chương trình của con</h3><div id="pyMine"></div></div>`;
    const ed = editor(B.querySelector('.py-edbox'), draft('play') ?? PYD.PLAY[0].c, v => draft('play', v)), out = B.querySelector('.py-out'), run = runner(ed, out); ed.onRun = run; $('#pyRun').onclick = run;
    const load = (c, n) => { ed.set(c); out.innerHTML = ''; $('#pyName').value = n || ''; SND.tap(); };
    B.querySelectorAll('[data-i]').forEach(b => b.onclick = () => load(PYD.PLAY[+b.dataset.i].c));
    const mine = () => { $('#pyMine').innerHTML = d.s.length ? d.s.map((x, i) => `<div class="py-my"><button data-o="${i}">📄 ${esc(x.n)}</button><button data-x="${i}" aria-label="Xóa ${esc(x.n)}">🗑️</button></div>`).join('') : '<p class="muted">Chưa lưu chương trình nào.</p>'; $('#pyMine').querySelectorAll('[data-o]').forEach(b => b.onclick = () => { const x = d.s[+b.dataset.o]; load(x.c, x.n); }); $('#pyMine').querySelectorAll('[data-x]').forEach(b => b.onclick = () => { if (b.dataset.sure) { d.s.splice(+b.dataset.x, 1); save(); mine(); } else { b.dataset.sure = 1; b.textContent = 'Xóa?'; } }); };
    $('#pySave').onclick = () => {
      const c = ed.get(), n = $('#pyName').value.trim() || 'Bài ' + (d.s.length + 1), old = d.s.find(x => x.n === n); if (!c.trim()) return toast('Chưa có gì để lưu'); if (c.length > 4000) return toast('Chương trình dài quá, không lưu được');
      if (old) old.c = c; else if (d.s.length >= 12) return toast('Đã đủ 12 chương trình, con xóa bớt nhé'); else d.s.push({ n, c }); save(); mine(); toast('💾 Đã lưu ' + esc(n));
    }; mine();
  }

  /* ================= một bài học ================= */
  SCREENS.pylesson = (v, A) => {
    const p = me(), k = Math.max(0, ALL.findIndex(l => l.id === A.id)), Z = ALL[k], r = rec(p, Z.id), nx = ALL[k + 1], NQ = Z.q.length, NB = Z.b.length;
    v.innerHTML = `${topbar(`${Z.ic} ${Z.t}`, 'python')}<div class="py-steps" id="pySt"></div>
      <section class="card py-sec"><h2>1. Đọc</h2>${Z.r.map(x => `<div class="py-p">${x}</div>`).join('')}<div class="py-warn">⚠️ <b>Con hay nhầm:</b> ${Z.k}</div></section>
      <section class="card py-sec"><h2>2. Đoán rồi chạy</h2><p>${Z.p.q}</p><pre class="py-code" id="pyS">${paint(Z.c)}</pre><div class="py-ops" id="pyG"></div><div id="pyTry" class="hidden"><p class="muted">Giờ con chạy thử, rồi sửa mã xem kết quả thay đổi thế nào.</p><div class="py-edbox"></div><div class="py-act"><button class="btn" id="pyR">▶ Chạy</button><button class="btn sm ghost" id="pyRe">↺ Mã ban đầu</button></div><div class="py-out"></div></div></section>
      <section class="card py-sec"><h2>3. Câu hỏi</h2><div id="pyQ"></div></section>
      <section class="card py-sec"><h2>4. Tự viết</h2>${Z.b.map((_, i) => `<div id="pyB${i}"></div>`).join('')}</section><div id="pyEnd"></div>`;
    const steps = () => { const a = [r.g !== undefined, Z.q.every((_, i) => r.q[i] !== undefined), Z.b.every((_, i) => r.t[i])]; $('#pySt').innerHTML = [['Đoán', a[0]], [`Câu hỏi ${r.q.filter(x => x != null).length}/${NQ}`, a[1]], [`Tự viết ${r.t.filter(Boolean).length}/${NB}`, a[2]]].map(([n, o]) => `<span class="${o ? 'ok' : ''}">${o ? '✅' : '⬜'} ${n}</span>`).join(''); return a.every(Boolean); };
    const foot = rw => { $('#pyEnd').innerHTML = r.ok ? `<div class="card center-col">${panda(100, 'bob')}<h2>🎉 Xong bài “${Z.t}”!</h2><p>Câu hỏi đúng ngay lần đầu: ${r.q.filter(x => x === 1).length}/${NQ} · Tự viết: ${r.t.filter(x => x === 1).length}/${NB}</p>${rw ? `<div class="rewards">${rw.map(x => `<span class="rw">${x}</span>`).join('')}</div>` : ''}<div class="actions">${nx ? '<button class="btn big" id="pyN">Bài tiếp ▶</button>' : '<button class="btn big" id="pyC">🏆 Sang Thử thách</button>'}<button class="btn ghost" data-go="python">🗺️ Lộ trình</button></div></div>` : ''; const n = $('#pyN'), c = $('#pyC'); if (n) n.onclick = () => go('pylesson', { id: nx.id, s: 'py' }); if (c) c.onclick = () => go('python', { tab: 'ch' }); };
    const tick = () => {
      const all = steps(); let rw = null;
      if (all && !r.ok) { r.ok = todayStr(); const sc = (r.g ? 1 : 0) + r.q.filter(x => x === 1).length + r.t.reduce((s, x) => s + (x === 1 ? 2 : x === 2 ? 1 : 0), 0); if (window.NK) NK.add(p, { s: 'py', n: 'Python: ' + Z.t, k: 'bai', d: Math.round(sc / (1 + NQ + 2 * NB) * 100) / 10 }); save(); rw = giveRewards(p, Math.round(sc / (1 + NQ + 2 * NB) * 10), 10, 'lesson'); SND.win(); confetti(); foot(rw); $('#pyEnd').scrollIntoView({ behavior: 'smooth', block: 'center' }); }
      save();
    };
    const opts = (box, q, was, pickd) => { // was: undefined = chưa trả lời
      const L = shuf([q.a, ...q.w]); box.innerHTML = L.map((x, i) => `<button data-i="${i}">${show(x)}</button>`).join(''); const bs = [...box.querySelectorAll('button')], lock = c => bs.forEach((b, i) => { b.disabled = true; if (L[i] === q.a) b.classList.add('good'); else if (i === c) b.classList.add('bad'); });
      if (was !== undefined && was !== null) lock(-1); else bs.forEach((b, i) => b.onclick = () => { const ok = L[i] === q.a; ok ? SND.ok() : SND.no(); lock(i); pickd(ok ? 1 : 0); });
    };
    const open = () => { const T = $('#pyTry'); if (!T.classList.contains('hidden')) return; T.classList.remove('hidden'); $('#pyS').classList.add('hidden'); const ed = editor(T.querySelector('.py-edbox'), Z.c), run = runner(ed, T.querySelector('.py-out')); ed.onRun = run; $('#pyR').onclick = run; $('#pyRe').onclick = () => { ed.set(Z.c); T.querySelector('.py-out').innerHTML = ''; }; };
    opts($('#pyG'), Z.p, r.g, x => { r.g = x; open(); tick(); }); if (r.g !== undefined) open();
    $('#pyQ').innerHTML = Z.q.map((q, i) => `<div class="py-q"><p><b>Câu ${i + 1}.</b> ${q.q}</p>${q.c ? `<pre class="py-code">${paint(q.c)}</pre>` : ''}<div class="py-ops" data-q="${i}"></div><div class="py-ex ${r.q[i] == null ? 'hidden' : ''}">📘 ${esc(q.e)}</div></div>`).join('');
    Z.q.forEach((q, i) => { const b = $(`[data-q="${i}"]`); opts(b, q, r.q[i], x => { r.q[i] = x; b.nextElementSibling.classList.remove('hidden'); tick(); }); });
    Z.b.forEach((t, i) => task($('#pyB' + i), t, Z.id + '.' + i, `Bài ${i + 1}`, r.t[i], x => { r.t[i] = x; tick(); }));
    steps(); foot();
  };

  SCREENS.pych = (v, A) => {
    const p = me(), d = D(p), k = Math.max(0, PYD.CH.findIndex(c => c.id === A.id)), c = PYD.CH[k], nx = PYD.CH.slice(k + 1).find(x => !d.c[x.id]);
    v.innerHTML = `${topbar(`🏆 ${c.name}`, 'python')}<div class="card py-sec"><div id="pyT"></div><p class="muted">Ví dụ: khi nhập</p><div class="py-cmp"><div><small>Nhập</small><pre>${esc(c.t[0][0].join('\n'))}</pre></div><div><small>In ra</small><pre>${esc(c.t[0][1])}</pre></div></div></div><div class="actions">${nx ? '<button class="btn" id="pyN">Thử thách khác ▶</button>' : ''}<button class="btn ghost" id="pyL">🏆 Danh sách</button></div>`;
    task($('#pyT'), c, 'ch.' + c.id, `${'⭐'.repeat(c.m)} ${LV[c.m]}`, d.c[c.id], x => { d.c[c.id] = x; if (window.NK) NK.add(p, { s: 'py', n: 'Thử thách Python: ' + c.name, k: 'th' }); const n = x === 1 ? LEAF[c.m] : 2; p.bamboo += n; save(); confetti(40); toast(`🎋 +${n} lá tre`); });
    if (nx) $('#pyN').onclick = () => go('pych', { id: nx.id, s: 'py' }); $('#pyL').onclick = () => go('python', { tab: 'ch' });
  };

  /* gộp tiến độ hai máy (cloud.js): giữ phần đã làm của cả hai */
  function mix(a, b) {
    if (!a || !b) return a || b; const r = JSON.parse(JSON.stringify(a)); r.l = r.l || {}; r.c = r.c || {}; r.s = r.s || [];
    for (const i in b.l || {}) { const x = r.l[i], y = b.l[i]; if (!x || (!x.ok && y.ok)) r.l[i] = y; else if (!x.ok) { if (x.g === undefined && y.g !== undefined) x.g = y.g; ['q', 't'].forEach(k => (y[k] || []).forEach((z, j) => { if (x[k][j] == null) x[k][j] = z; })); } }
    for (const i in b.c || {}) if (!r.c[i] || b.c[i] < r.c[i]) r.c[i] = b.c[i]; (b.s || []).forEach(x => { if (!r.s.some(y => y.n === x.n) && r.s.length < 12) r.s.push(x); }); return r;
  }
  if (window.HERO) HERO.BADGES.push(['py1', '🐍', 'Lập trình viên nhí', 'Xong 1 bài Python', p => [doneN(p), 1]], ['py2', '🐢', 'Họa sĩ rùa', 'Xong 9 bài Python', p => [doneN(p), 9]], ['py3', '💻', 'Bậc thầy Python', `Xong cả ${ALL.length} bài Python`, p => [doneN(p), ALL.length]], ['py4', '🧩', 'Thợ giải đố', 'Giải 10 thử thách Python', p => [chN(p), 10]]);
  window.PYUI = { mix, doneN, total: ALL.length, ALL };
})();
