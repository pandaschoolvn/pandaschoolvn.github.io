/* PandaSchool – ÔN CÂU SAI: câu con làm sai tự quay lại để ôn cho đến khi nhớ.
   Sai hôm nay → ôn lại ngày mai; đúng thì 3 ngày sau, rồi 7 ngày sau; đúng đủ 3 lần thì coi như đã thuộc. Sai lại thì bắt đầu lại từ ngày mai.
   Câu Toán gắn với bài học: từ lần ôn thứ hai đổi sang câu cùng kiểu, khác số, để con không chỉ nhớ đáp án.
   p.on = { q: [{ id, s môn, g lớp, q câu hỏi, n số lần đúng liên tiếp, w số lần sai, due ngày ôn, t giờ sửa }],   tối đa MAX câu
            ok: { id: giờ } câu đã thuộc / bố mẹ bỏ (để gộp hai máy không sống lại), k: số câu đã thuộc, run: { date, n } }
   Lấy câu từ bài học, đề thi, Nâng cao, Luyện thi (dạng trắc nghiệm). Câu chưa làm (bỏ trống, hết giờ) không tính. Nạp sau thongke.js, trước cloud.js. */
'use strict';
(() => {
  const GAP = [1, 3, 7], MAX = 40, PER = 10, FULL = 5, BIG = 16000, BYTES = 90000, KEEP = 60 * 864e5;
  const add = (d, n) => TK.addD(d, n), vn = d => d.slice(8) + '/' + d.slice(5, 7);
  const O = p => { const o = p.on || (p.on = {}); o.q = o.q || []; o.ok = o.ok || {}; o.k = o.k || 0; return o; };
  const hash = t => { let h = 5381, g = 7; for (let i = 0; i < t.length; i++) { const c = t.charCodeAt(i); h = (h * 33 ^ c) >>> 0; g = (g * 131 + c) >>> 0; } return h.toString(36) + g.toString(36); };
  const right = q => q.type === 'input' ? String(q.ans) : q.ch ? String(q.ch[q.a]) : JSON.stringify([q.ans, q.items, q.parts]);
  const idOf = q => hash(q.q + '|' + right(q) + '|' + (q.art || '').length + '|' + (q.pass || '').length);
  const TYPES = ['mc', 'input', 'ds', 'multi', 'order', 'match', 'pair'];
  const FIELDS = ['type', 'q', 'ch', 'a', 'ans', 'unit', 'ex', 'art', 'pass', 'say', 'lang', 'items', 'parts', 'left', 'right', 'tiles', 'full', 'rsay', 'ins', 'sk', 'src'];
  const pack = q => { const o = {}; FIELDS.forEach(k => { if (q[k] != null) o[k] = q[k]; }); if (!o.type) o.type = 'mc'; return JSON.parse(JSON.stringify(o)); };

  /** ghi các câu sai của một lượt; trả về số câu vừa ghi */
  function take(p, A, items) {
    const o = O(p), today = todayStr(), now = Date.now(); let n = 0;
    items.forEach(x => {
      const q = x.q; if (x.ok || x.skip || !q || !TYPES.includes(q.type || (q.ch ? 'mc' : ''))) return;
      const id = idOf(q), c = o.q.find(y => y.id === id);
      if (c) { c.n = 0; c.w++; c.due = add(today, GAP[0]); c.t = now; n++; return; }
      const k = pack(q); if (JSON.stringify(k).length > BIG) return;
      delete o.ok[id]; o.q.push({ id, s: q.src ? q.src[1] : A.s, g: q.src ? q.src[0] : A.g, q: k, n: 0, w: 1, due: add(today, GAP[0]), t: now }); n++;
    });
    trim(o); return n;
  }
  /** quá nhiều thì bỏ bớt câu con đã nhớ hơn, rồi tới câu cũ nhất */
  function trim(o) {
    const drop = () => { let j = 0; o.q.forEach((x, i) => { const y = o.q[j]; if (x.n > y.n || (x.n === y.n && x.t < y.t)) j = i; }); o.q.splice(j, 1); };
    while (o.q.length > MAX) drop();
    while (o.q.length > 1 && JSON.stringify(o.q).length > BYTES) drop();
    const old = Date.now() - KEEP; Object.keys(o.ok).forEach(i => { if (o.ok[i] < old) delete o.ok[i]; });
  }
  const due = p => { const t = todayStr(); return O(p).q.filter(x => x.due <= t).sort((a, b) => a.due < b.due ? -1 : a.due > b.due ? 1 : b.w - a.w); };
  const drop = (o, id) => { o.q = o.q.filter(x => x.id !== id); o.ok[id] = Date.now(); };

  /* câu cùng kiểu (đề giống nhau khi bỏ hết số), khác số */
  const shape = q => q.type + '|' + String(q.q).replace(/<[^>]+>/g, '').replace(/[\d.,]*\d/g, '#');
  function similar(x) {
    const q = x.q; if (x.s !== 'toan' || !q.src || !/\d/.test(q.q)) return null;
    try {
      const f = resolveLesson(...q.src).gen || rawGen(...q.src), me0 = shape(q); if (!f) return null;
      for (let i = 0, end = Date.now() + 120; i < 400 && Date.now() < end; i++) { const c = f(); if (c && shape(c) === me0 && idOf(c) !== x.id) return c; }
    } catch (e) { console.warn(e); }
    return null;
  }
  const FIXED = /(cả|đáp án|câu|ý) [A-D]\b|tất cả|cả (hai|ba|bốn)|both|all of|none of/i;
  function ask(x) {
    const like = x.n > 0 ? similar(x) : null, q = Object.assign({}, like ? pack(like) : JSON.parse(JSON.stringify(x.q)));
    if (q.ch && !q.ch.some(c => FIXED.test(c)) && !FIXED.test(q.ex || '')) { const r = q.ch[q.a]; q.ch = shuf(q.ch); q.a = q.ch.indexOf(r); }
    const sj = SUBJECTS(x.g).find(s => s.id === x.s) || { icon: '📘', name: x.s };
    q.q = `<span class="os-tag">${sj.icon} ${sj.name} · ${like ? 'câu cùng kiểu, khác số' : `con từng sai ${x.w} lần`}</span>${q.ins ? `<div class="ins">${q.ins}</div>` : ''}${q.q}`;
    q.oid = x.id; return q;
  }

  function start() {
    const p = me(), L = due(p).slice(0, PER);
    if (!L.length) return toast('🐼 Hôm nay không có câu nào cần ôn lại!');
    go('quiz', { mode: 'lesson', _started: true, noTime: true, g: p.grade, s: 'on', title: 'Ôn câu sai', topic: '', kind: 'review', qs: shuf(L).map(ask), meta: Object.fromEntries(L.map(x => [x.id, { s: x.s, g: x.g }])), key: null, again: () => due(me()).length ? start() : go('home'), againText: () => due(me()).length ? `🔁 Ôn tiếp ${Math.min(PER, due(me()).length)} câu` : '', finish });
  }
  /** kết thúc lượt ôn: dời lịch từng câu, trả thưởng */
  function finish(p, A, log, secs) {
    const o = O(p), today = todayStr(), now = Date.now(); let won = 0, back = 0;
    log.forEach(({ q, ok }) => {
      const x = o.q.find(y => y.id === q.oid); if (!x) return;
      x.t = now;
      if (!ok) { x.n = 0; x.w++; x.due = add(today, GAP[0]); back++; }
      else if (++x.n >= GAP.length) { drop(o, x.id); o.k++; won++; }
      else x.due = add(today, GAP[x.n]);
    });
    // số liệu Góc phụ huynh: ghi theo từng môn
    const by = {}; log.forEach(l => { const x = A.meta[l.q.oid]; if (x) (by[x.s + '|' + x.g] = by[x.s + '|' + x.g] || []).push({ ...l, q: { ...l.q, q: l.q.q.replace(/^<span class="os-tag">.*?<\/span>/, '') } }); });
    Object.entries(by).forEach(([k, l]) => { const [s, g] = k.split('|'); TK.log(p, { s, g: +g, mode: 'review', key: '', title: 'Ôn câu sai' }, l, secs * l.length / log.length); });
    const r = log.filter(l => l.ok).length, first = !(o.run && o.run.date === today && o.run.full);
    let out;
    if (first && log.length >= FULL) { o.run = { date: today, full: 1 }; out = giveRewards(p, r, log.length, 'lesson'); } // mỗi ngày một lượt từ 5 câu được thưởng như một bài học
    else { bumpStreak(p); p.bamboo += r; out = [`🎋 +${r} lá tre`]; }
    if (won) out.push(`🧠 Đã thuộc ${won} câu`);
    if (back) out.push(`📅 ${back} câu sẽ ôn lại ngày mai`);
    save(); return out;
  }

  /* gộp hai máy: mỗi câu giữ bản sửa sau cùng; câu đã thuộc ở một máy thì bỏ ở cả hai */
  function mix(a, b) {
    if (!a || !b) return a || b;
    const M = new Map(), ok = {}, r = { ...a };
    [a, b].forEach(o => { Object.entries(o.ok || {}).forEach(([i, t]) => { ok[i] = Math.max(ok[i] || 0, t); }); (o.q || []).forEach(x => { const y = M.get(x.id); if (!y || x.t > y.t) M.set(x.id, x); }); });
    r.q = [...M.values()].filter(x => !(ok[x.id] >= x.t)); r.ok = ok; r.k = Math.max(a.k || 0, b.k || 0);
    r.run = !a.run || (b.run && b.run.date > a.run.date) ? b.run : a.run; if (!r.run) delete r.run;
    trim(r); return r;
  }

  /* ---- trang chủ ---- */
  const oldHome = SCREENS.home;
  SCREENS.home = (v, A) => {
    oldHome(v, A); const p = me(); if (!p || !p.on) return;
    const n = due(p).length; if (!n) return;
    const at = v.querySelector('section.hero'); if (!at) return;
    at.insertAdjacentHTML('afterend', `<button class="os-card" id="osGo"><span class="os-ic">🔁</span><span><b>Ôn câu sai: ${n} câu</b><small>Làm lại những câu con từng sai, đúng 3 lần là thuộc.${n >= FULL ? ' Được thưởng như một bài học.' : ''}</small></span><i>Ôn ngay ▶</i></button>`);
    $('#osGo').onclick = () => { SND.tap(); start(); };
  };

  /* ---- Góc phụ huynh ---- */
  const oldParent = SCREENS.parent;
  SCREENS.parent = (v, A) => {
    oldParent(v, A); if (!A.ok) return;
    const p = me(), box = document.createElement('div'); box.className = 'card'; box.id = 'osBox';
    (v.querySelector('#tkWeak') || v.querySelector('.card')).after(box);
    let all = false;
    const draw = () => {
      const o = O(p), d = due(p).length, L = [...o.q].sort((a, b) => a.due < b.due ? -1 : a.due > b.due ? 1 : 0), today = todayStr(), S = all ? L : L.slice(0, 5);
      box.innerHTML = `<h3>🔁 Ôn câu sai</h3><p class="muted">Câu con làm sai tự quay lại sau 1 ngày, 3 ngày, 7 ngày. Đúng cả 3 lần thì tính là đã thuộc.</p>
        <div class="tk-tiles"><div><small>Cần ôn hôm nay</small><b>${d}</b></div><div><small>Đang theo dõi</small><b>${L.length}</b></div><div><small>Đã thuộc</small><b>${o.k}</b></div></div>
        ${d ? '<button class="btn sm" id="osRun">🔁 Cho con ôn ngay</button>' : ''}
        ${S.map(x => { const sj = SUBJECTS(x.g).find(s => s.id === x.s) || { icon: '📘', name: x.s }, q = x.q; return `<div class="tk-w"><div class="tk-wh"><div><small>${sj.icon} ${sj.name} · ${x.due <= today ? 'cần ôn hôm nay' : 'ôn ngày ' + vn(x.due)} · đúng ${x.n}/${GAP.length} lần</small></div><span class="pill r">sai ${x.w} lần</span></div>
          <details><summary>${esc(BAOLOI.plain(q.q, 110))}</summary>${q.pass ? `<div class="passage">📖 ${q.pass}</div>` : ''}<div>${q.q}</div>${q.art ? `<div class="art">${q.art}</div>` : ''}<div>Đáp án: <b>${ansOf(q)}</b></div>${q.ex ? `<div class="ex">${q.ex}</div>` : ''}<button class="btn ghost sm" data-osx="${x.id}">Bỏ câu này</button></details></div>`; }).join('')}
        ${L.length > 5 ? `<button class="btn ghost sm" id="osAll">${all ? 'Thu gọn' : `Xem cả ${L.length} câu`}</button>` : ''}`;
      const r = box.querySelector('#osRun'), m = box.querySelector('#osAll');
      if (r) r.onclick = start; if (m) m.onclick = () => { all = !all; draw(); };
      box.querySelectorAll('[data-osx]').forEach(b => b.onclick = () => { drop(O(p), b.dataset.osx); save(); draw(); });
    };
    draw();
  };
  window.ONSAI = { take, due, start, finish, mix, ask, similar, idOf, trim, GAP, MAX };
})();
