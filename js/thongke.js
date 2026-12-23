/* PandaSchool – thống kê học tập cho Góc phụ huynh: biểu đồ theo tuần và những dạng bài con hay sai.
   p.tk = { d: { 'yyyy-mm-dd': { môn: [đúng, tổng, lượt, giây] } },            giữ 84 ngày
            k: { 'lớp|môn|tên dạng': { h: '1011', l: ngày, r: [ci, li] | 'adv:id' | 'lt', e: [[câu, đáp án, con chọn]] } } }  tối đa 120 dạng
   Chỉ ghi bài học, đề thi, Nâng cao, Luyện thi; trò chơi không tính. */
'use strict';
(() => {
  const DAYS = 84, KINDS = 120, LAST = 12, WEAK = .7, MIN = 3;
  const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const addD = (s, n) => { const [y, m, d] = s.split('-').map(Number); return iso(new Date(y, m - 1, d + n)); };
  const monday = s => { const [y, m, d] = s.split('-').map(Number); return addD(s, -((new Date(y, m - 1, d).getDay() + 6) % 7)); };
  const vn = s => s.slice(8) + '/' + s.slice(5, 7);
  const data = p => { const t = p.tk || (p.tk = {}); t.d = t.d || {}; t.k = t.k || {}; return t; };
  const cut = (h, n) => { const t = window.BAOLOI ? BAOLOI.plain(h, n + 40) : String(h).replace(/<[^>]+>/g, ' '); const x = t.replace(/\s+/g, ' ').trim(); return x.length > n ? x.slice(0, n - 1) + '…' : x; };

  /** tên dạng của một câu + chỗ để luyện lại */
  function kindOf(A, q) {
    const s = A.s, src = q.src && q.src[1] === s ? q.src : null, adv = /^adv\|/.test(A.key || '');
    const T = src && topicsOf(src[0], s)[src[2]], les = !adv && A.mode === 'lesson' && (A.key || '').split('|').slice(2).map(Number),
      go = src ? [src[2], src[3]] : adv ? 'adv:' + A.key.split('|')[3] : q.adv ? 'adv:' + q.adv : les && les.length === 2 && !les.some(isNaN) ? les : null, g = src ? src[0] : A.g;
    if (adv) return { g, go, n: A.title };
    if (q.pass && ['tv', 'van', 'en'].includes(s)) return { g, go, n: 'Đọc hiểu' };
    if (q.sk) return { g, go, n: q.sk };
    if (src) return { g, go, n: s === 'en' ? T.t : src[3] < 0 ? T.t : T.l[src[3]] };
    if (q.ins) { const m = [[/Đặt tính|^Tính\./, 'Đặt tính rồi tính'], [/biểu thức/i, 'Tính giá trị biểu thức'], [/bài toán/, 'Giải bài toán có lời văn'], [/Vận dụng/, 'Bài vận dụng (mức 3)'], [/Đúng ghi/, 'Câu Đúng / Sai']].find(x => x[0].test(q.ins)); if (m) return { g, go, n: m[1] }; if (!/^(Khoanh|Chọn|Số|Đọc|Làm bài|Nối|Sắp)/.test(q.ins)) return { g, go, n: q.ins.replace(/[.:]$/, '') }; }
    if (/^lt\|/.test(A.key || '')) return { g, go: 'lt', n: 'Luyện thi: ' + A.title.replace(/ · Lớp \d+$/, '') };
    if (s === 'en' && q.sec) { const m = [[/listen/i, 'Nghe'], [/read/i, 'Đọc'], [/writ/i, 'Viết câu'], [/language|vocab|grammar/i, 'Từ vựng, ngữ pháp']].find(x => x[0].test(q.sec)); if (m) return { g, go, n: m[1] + ' (đề thi)' }; }
    return { g, go, n: q.sec ? String(q.sec).replace(/^[A-Z]+\. /, '').replace(/ \(.*?điểm\)$/, '') : A.title };
  }

  /** items: [{ q, ok, ans, mine, skip }] ; skip = chưa làm (hết giờ, bỏ trống): vẫn tính vào tổng câu, không tính vào dạng */
  function log(p, A, items, secs) {
    if (!items.length) return;
    const t = data(p), today = todayStr(), D = t.d[today] || (t.d[today] = {}), r = D[A.s] || (D[A.s] = [0, 0, 0, 0]);
    r[0] += items.filter(x => x.ok).length; r[1] += items.length; r[2]++; r[3] += Math.round(Math.min(secs, items.length * 180));
    items.forEach(x => { if (!x.skip) mark(t, A.s, x.k || kindOf(A, x.q), x.ok, x, today); });
    trim(t, today);
  }
  function mark(t, s, k, ok, x, today) {
    const key = `${k.g}|${s}|${k.n}`, o = t.k[key] || (t.k[key] = { h: '' });
    o.h = (o.h + (ok ? 1 : 0)).slice(-LAST); o.l = today; if (k.go) o.r = k.go;
    if (!ok) o.e = [[cut(x.q.q, 170), cut(x.ans, 70), cut(x.mine ?? '', 70)], ...(o.e || [])].slice(0, 2);
    else if (o.e && acc(o.h) >= .85) delete o.e;
  }
  const acc = h => h ? [...h].filter(c => c === '1').length / h.length : 1;
  function trim(t, today) {
    const old = addD(today, -DAYS); Object.keys(t.d).forEach(d => { if (d < old) delete t.d[d]; });
    const K = Object.keys(t.k); if (K.length > KINDS) K.sort((a, b) => t.k[a].l < t.k[b].l ? -1 : 1).slice(0, K.length - KINDS).forEach(k => delete t.k[k]);
  }
  /** Luyện thi: một vòng gồm nhiều bài, mỗi bài có tỉ lệ đúng và danh sách câu sai */
  function logRound(p, A, stages, secs) {
    const items = [];
    stages.forEach(({ st, pct, wrong }) => {
      const n = (st.items || st.qs || []).length || 10, ok = Math.round(pct / 100 * n), k = { g: A.g, go: 'lt', n: 'Luyện thi: ' + st.title };
      for (let i = 0; i < n; i++) { const w = i >= ok ? wrong[i - ok] || {} : {}; items.push({ k, ok: i < ok, q: { q: w.q || st.title }, ans: w.ans || '', mine: w.mine || '' }); }
    });
    log(p, A, items, secs);
  }
  /** các dạng con đang hay sai, nặng nhất trước */
  function weak(p) {
    const t = data(p), out = [];
    Object.entries(t.k).forEach(([key, o]) => { const [g, s, ...n] = key.split('|'), a = acc(o.h); if (o.h.length >= MIN && a < WEAK) out.push({ g: +g, s, n: n.join('|'), a, bad: [...o.h].filter(c => c === '0').length, o }); });
    return out.sort((x, y) => (y.g === p.grade) - (x.g === p.grade) || y.bad * (1 - y.a) - x.bad * (1 - x.a));
  }
  const sum = (t, from, n) => { const r = { ok: 0, n: 0, l: 0, s: 0, days: 0, by: {} }; for (let i = 0; i < n; i++) { const D = t.d[addD(from, i)]; if (!D) continue; r.days++; Object.entries(D).forEach(([s, x]) => { const b = r.by[s] || (r.by[s] = [0, 0, 0, 0]); x.forEach((v, j) => b[j] += v); r.ok += x[0]; r.n += x[1]; r.l += x[2]; r.s += x[3]; }); } return r; };
  const pc = (a, b) => b ? Math.round(a / b * 100) + '%' : '–', min = s => s ? Math.max(1, Math.round(s / 60)) + ' phút' : '–';
  const nice = m => { for (const x of [10, 20, 40, 60, 80, 100, 150, 200, 300, 400, 600, 800, 1000]) if (m <= x) return x; return Math.ceil(m / 500) * 500; };

  function panel(box, p, back) {
    const t = data(p), today = todayStr(), from = addD(monday(today), -7 * back), W = sum(t, from, 7), P = sum(t, addD(from, -7), 7), first = Object.keys(t.d).sort()[0];
    const sj = s => SUBJECTS(p.grade).find(x => x.id === s) || SUBJECTS(p.grade > 5 ? 5 : 6).find(x => x.id === s) || { name: s, icon: '📘' };
    if (!first) { box.innerHTML = '<h3>📊 Con học theo tuần</h3><p class="muted">Chưa có số liệu. Từ hôm nay, mỗi bài học, đề thi, bài Nâng cao, Luyện thi con làm xong sẽ được ghi vào đây.</p>'; return; }
    const days = Array.from({ length: 7 }, (_, i) => { const d = addD(from, i); return { d, i, r: sum(t, d, 1) }; }), top = nice(Math.max(1, ...days.map(x => x.r.n))), nm = i => i < 6 ? 'T' + (i + 2) : 'CN';
    const diff = W.n - P.n, canBack = from > monday(first);
    const say = x => `<b>${x.i < 6 ? 'Thứ ' + (x.i + 2) : 'Chủ nhật'}, ${vn(x.d)}</b>: ` + (x.r.n ? `${x.r.n} câu, đúng ${x.r.ok} (${pc(x.r.ok, x.r.n)}) · ${x.r.l} lượt · ${min(x.r.s)}<br>${Object.entries(x.r.by).map(([s, b]) => `${sj(s).icon} ${sj(s).name} ${b[0]}/${b[1]}`).join(' · ')}` : 'con không học.');
    const pick0 = days.filter(x => x.r.n && x.d <= today).pop() || days[0];
    box.innerHTML = `<h3>📊 Con học theo tuần</h3>
      <div class="tk-nav"><button class="btn ghost sm" data-w="1" ${canBack ? '' : 'disabled'} aria-label="Tuần trước">‹</button><b>${back === 0 ? 'Tuần này' : back === 1 ? 'Tuần trước' : 'Tuần'} (${vn(from)} – ${vn(addD(from, 6))})</b><button class="btn ghost sm" data-w="-1" ${back ? '' : 'disabled'} aria-label="Tuần sau">›</button></div>
      <div class="tk-tiles"><div><small>Số câu đã làm</small><b>${W.n}</b>${P.n ? `<small>${diff > 0 ? '▲ hơn' : diff < 0 ? '▼ ít hơn' : 'bằng'} tuần trước đó${diff ? ' ' + Math.abs(diff) + ' câu' : ''}</small>` : ''}</div><div><small>Tỉ lệ đúng</small><b>${pc(W.ok, W.n)}</b>${P.n ? `<small>tuần trước đó ${pc(P.ok, P.n)}</small>` : ''}</div><div><small>Ngày có học</small><b>${W.days}/7</b></div><div><small>Thời gian</small><b>${min(W.s)}</b></div></div>
      <div class="tk-leg"><span><i class="ok"></i>Câu đúng</span><span><i class="no"></i>Câu chưa đúng</span></div>
      <div class="tk-plot" role="group" aria-label="Số câu mỗi ngày trong tuần"><div class="tk-grid"><span>${top}</span><span>${top / 2}</span><span>0</span></div>
        ${days.map(x => `<button class="tk-col ${x === pick0 ? 'on' : ''}" data-i="${x.i}" aria-label="${esc(say(x).replace(/<[^>]+>/g, ' '))}"><span class="tk-bar">${x.r.n ? `<em>${x.r.n}</em>` : ''}${x.r.n - x.r.ok ? `<i class="no" style="height:${(x.r.n - x.r.ok) / top * 140}px"></i>` : ''}${x.r.ok ? `<i class="ok" style="height:${x.r.ok / top * 140}px"></i>` : ''}</span><small>${nm(x.i)}<br>${vn(x.d)}</small></button>`).join('')}</div>
      <p class="tk-say" aria-live="polite">${say(pick0)}</p>
      ${W.n ? `<table class="tbl"><tr><th>Môn trong tuần</th><th>Lượt</th><th>Câu</th><th>Đúng</th></tr>${Object.entries(W.by).sort((a, b) => b[1][1] - a[1][1]).map(([s, b]) => `<tr><td>${sj(s).icon} ${sj(s).name}</td><td>${b[2]}</td><td>${b[1]}</td><td>${pc(b[0], b[1])}</td></tr>`).join('')}</table>` : ''}
      <details class="tk-more"><summary>Xem 8 tuần gần đây</summary><table class="tbl"><tr><th>Tuần</th><th>Ngày học</th><th>Câu</th><th>Đúng</th><th>Thời gian</th></tr>${Array.from({ length: 8 }, (_, i) => addD(monday(today), -7 * i)).filter(d => d >= monday(first)).map(d => { const r = sum(t, d, 7); return `<tr><td>${vn(d)} – ${vn(addD(d, 6))}</td><td>${r.days}</td><td>${r.n}</td><td>${pc(r.ok, r.n)}</td><td>${min(r.s)}</td></tr>`; }).join('')}</table></details>
      <p class="muted"><small>Ghi từ ngày ${vn(first)}. Không tính trò chơi.</small></p>`;
    box.querySelectorAll('[data-w]').forEach(b => b.onclick = () => panel(box, p, back + +b.dataset.w));
    box.querySelectorAll('.tk-col').forEach(b => { const f = () => { box.querySelectorAll('.tk-col').forEach(x => x.classList.toggle('on', x === b)); box.querySelector('.tk-say').innerHTML = say(days[+b.dataset.i]); }; b.onclick = f; b.onpointerenter = f; b.onfocus = f; });
  }

  function weakPanel(box, p) {
    const L = weak(p), t = data(p); let all = false;
    const draw = () => {
      const S = all ? L : L.slice(0, 6);
      box.innerHTML = `<h3>🎯 Dạng bài con hay sai</h3>` + (!L.length ? `<p class="muted">${Object.keys(t.k).length ? 'Hiện chưa có dạng nào con sai nhiều. 👏' : 'Chưa có số liệu. Con làm vài bài là có.'}</p>` :
        `<p class="muted">Tính trên tối đa ${LAST} câu gần nhất của mỗi dạng, dưới 70% đúng thì hiện ở đây. Con làm tốt lên thì dạng đó tự mất khỏi danh sách.</p>
        ${S.map((x, i) => { const sb = SUBJECTS(x.g).find(y => y.id === x.s) || { icon: '📘', name: x.s }; return `<div class="tk-w"><div class="tk-wh"><div><b>${esc(x.n)}</b><small>${sb.icon} ${sb.name}${x.g !== p.grade ? ' · Lớp ' + x.g : ''} · làm gần nhất ${vn(x.o.l)}</small></div><span class="pill r">sai ${x.bad}/${x.o.h.length}</span></div>
          <div class="tk-dots" aria-hidden="true">${[...x.o.h].map(c => c === '1' ? '<i class="g">✓</i>' : '<i class="b">✗</i>').join('')}</div>
          ${x.o.e ? `<details><summary>Xem câu con làm sai</summary>${x.o.e.map(e => `<div class="tk-e"><div>${esc(e[0])}</div>${e[1] ? `<div>Đáp án: <b>${esc(e[1])}</b></div>` : ''}${e[2] ? `<div class="muted">Con trả lời: ${esc(e[2])}</div>` : ''}</div>`).join('')}</details>` : ''}
          ${x.o.r ? `<button class="btn sm" data-re="${i}">🔁 Cho con luyện lại</button>` : ''}</div>`; }).join('')}
        ${L.length > 6 ? `<button class="btn ghost sm" id="tkAll">${all ? 'Thu gọn' : `Xem cả ${L.length} dạng`}</button>` : ''}`);
      box.querySelectorAll('[data-re]').forEach(b => b.onclick = () => redo(S[+b.dataset.re]));
      const m = box.querySelector('#tkAll'); if (m) m.onclick = () => { all = !all; draw(); };
    };
    draw();
  }
  function redo(x) {
    const r = x.o.r;
    if (Array.isArray(r)) startLesson({ g: x.g, s: x.s, ci: r[0], li: r[1] });
    else if (r === 'lt') go('luyenthi', { s: x.s, g: x.g });
    else startAdv(x.g, x.s, r.slice(4));
  }

  const old = SCREENS.parent;
  SCREENS.parent = (v, A) => {
    old(v, A); if (!A.ok) return; const p = me();
    const a = document.createElement('div'), b = document.createElement('div'); a.className = b.className = 'card'; a.id = 'tkWeek'; b.id = 'tkWeak';
    v.querySelector('.card').after(a, b); panel(a, p, 0); weakPanel(b, p);
  };
  window.TK = { log, logRound, weak, sum, data, kindOf, addD, monday };
})();
