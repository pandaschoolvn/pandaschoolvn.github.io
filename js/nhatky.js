/* PandaSchool – NHẬT KÝ TỪNG NGÀY cho bố mẹ (30/12): mỗi ngày con làm những bài, đề nào, mấy điểm, sai câu nào, chơi bao lâu.
   p.nk = { d: { 'yyyy-mm-dd': [bài, …] },     giữ 60 ngày; câu sai giữ 14 ngày cho nhẹ
            v: { 'yyyy-mm-dd': giây đã chơi } }
   bài = { t: lúc xong (ms), s: môn, g: lớp, n: tên, k: 'de' đề | 'bai' bài học | 'on' ôn câu sai | 'th' thực hành | 'viet' | 'rcv',
           r, m: đúng / tổng câu, d: điểm thang 10, sec, w: [[câu, đáp án, con chọn]], pd: 1 = chờ bố mẹ chấm, h: 1 = đề khó, q: 1 = tính là đề mở khu vui chơi }
   quiz.js, luyenthi.js, rcv.js, thtin.js, python.js, viet.js gọi NK.add; hub.js gọi NK.mark. Nạp sau onthi.js. */
'use strict';
(() => {
  const KEEP = 60, KEEPW = 14, MAXW = 40, MAXD = 60;
  const N = p => { const x = p.nk || (p.nk = {}); x.d = x.d || {}; x.v = x.v || {}; return x; };
  const cut = (h, n) => { const t = (window.BAOLOI ? BAOLOI.plain(String(h ?? ''), n + 60) : String(h ?? '').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim(); return t.length > n ? t.slice(0, n - 1) + '…' : t; };
  /** một câu sai: câu hỏi (kèm lời máy đọc, có hình hay không), đáp án, con chọn */
  const wrongOf = x => { const q = x.q && typeof x.q === 'object' ? x.q : { q: x.q }; const it = q.type === 'ds' && q.items ? ' ' + q.items.map((x2, k) => `${'abcd'[k]}) ${x2.s}`).join('; ') : ''; return [cut(q.q, 220) + (it ? ' ' + cut(it, 260) : '') + (q.say ? ` [máy đọc: ${cut(q.say, 90)}]` : '') + (q.art ? ' [có hình]' : ''), cut(x.ans, 170), x.skip ? '' : cut(x.mine, 130)]; };
  let last = null;
  function add(p, e, wrong = []) {
    if (!p) return 0; const x = N(p), day = todayStr(), L = x.d[day] || (x.d[day] = []);
    let t = Date.now(); while (L.some(y => y.t === t)) t++;
    const o = Object.assign({ t }, e); if (o.sec != null) o.sec = Math.round(o.sec); if (wrong.length) o.w = wrong.slice(0, MAXW).map(wrongOf);
    L.push(o); if (L.length > MAXD) L.shift(); last = o; trim(x, day); return t;
  }
  function trim(x, day) {
    const a = TK.addD(day, -KEEP), b = TK.addD(day, -KEEPW);
    for (const d in x.d) if (d < a) delete x.d[d]; else if (d < b) x.d[d].forEach(e => { if (e.w) { e.nw = e.w.length; delete e.w; } });
    for (const d in x.v) if (d < a) delete x.v[d];
  }
  /** hub.js: bài vừa ghi được tính là một đề mở khu vui chơi */
  const mark = hard => { if (last && Date.now() - last.t < 5000) { last.q = 1; if (hard) last.h = 1; } };
  /** bố mẹ chấm xong phần tự luận */
  const grade = (p, t, d) => { for (const L of Object.values(N(p).d)) { const e = L.find(y => y.t === t); if (e) { e.d = d; delete e.pd; } } };
  const played = (p, s) => { const v = N(p).v, d = todayStr(); v[d] = (v[d] || 0) + s; };
  function mix(a, b) {
    if (!a || !b) return a || b; const r = JSON.parse(JSON.stringify(a)); r.d = r.d || {}; r.v = r.v || {};
    for (const d in b.d || {}) { const L = r.d[d] = r.d[d] || []; b.d[d].forEach(e => { const y = L.find(z => z.t === e.t); if (!y) L.push(e); else if (y.pd && !e.pd) { y.d = e.d; delete y.pd; } }); L.sort((x, y) => x.t - y.t); }
    for (const d in b.v || {}) r.v[d] = Math.max(r.v[d] || 0, b.v[d]);
    return r;
  }

  /* ---------- thẻ ở Góc phụ huynh ---------- */
  const KIND = { de: 'Đề', bai: 'Bài học', on: 'Ôn câu sai', th: 'Thực hành', viet: 'Luyện viết', rcv: 'Rung chuông vàng' };
  const sum = (p, day) => {
    const L = N(p).d[day] || [], sc = L.filter(e => e.d != null && !e.pd);
    return { L, de: L.filter(e => e.k === 'de').length, bai: L.filter(e => e.k !== 'de').length, avg: sc.length ? Math.round(sc.reduce((a, e) => a + e.d, 0) / sc.length * 10) / 10 : null, sai: L.reduce((a, e) => a + (e.w ? e.w.length : e.nw || 0), 0), sec: L.reduce((a, e) => a + (e.sec || 0), 0), play: N(p).v[day] || 0 };
  };
  const mins = s => s ? Math.max(1, Math.round(s / 60)) + ' phút' : '0 phút';
  const dayName = d => { const [y, m, n] = d.split('-').map(Number), t = todayStr(), w = new Date(y, m - 1, n).getDay(); return (d === t ? 'Hôm nay, ' : d === TK.addD(t, -1) ? 'Hôm qua, ' : '') + (w ? 'thứ ' + (w + 1) : 'chủ nhật') + ', ' + n + '/' + m; };
  const cap = s => s[0].toUpperCase() + s.slice(1);
  function subj(p, e) { const s = e.s === 'py' ? { icon: '🐍', name: 'Python' } : SUBJECTS(e.g || p.grade).find(x => x.id === e.s); return s || (e.k === 'rcv' ? { icon: '🔔', name: 'Hiểu biết chung' } : { icon: '📘', name: '' }); }
  function row(p, e, open) {
    const s = subj(p, e), t = new Date(e.t), hm = t.getHours() + ':' + String(t.getMinutes()).padStart(2, '0'), n = e.w ? e.w.length : 0, tot = n || e.nw || 0;
    const sc = e.pd ? `<b class="nk-d wait">chờ chấm</b>` : e.d != null ? `<b class="nk-d ${e.d >= 8 ? 'g' : e.d >= 5 ? 'y' : 'r'}">${fmt(e.d)}<small>/10</small></b>` : `<b class="nk-d wait">${e.k === 'viet' ? 'bố mẹ chấm' : 'xong'}</b>`;
    const info = [hm, KIND[e.k], s.name, e.g && e.g !== p.grade ? 'Lớp ' + e.g : '', e.m ? `đúng ${e.r}/${e.m} câu` : '', e.sec ? mins(e.sec) : ''].filter(Boolean).join(' · ');
    const head = `<span class="nk-ic">${s.icon}</span><span class="nk-t"><b>${esc(e.n)}</b><small>${info}${e.h ? ' · 🔥 đề khó' : ''}${e.k === 'de' && !e.q ? ' · dưới 5 điểm, chưa tính để mở khu vui chơi' : ''}</small>${tot ? `<small class="nk-x">✗ Sai ${tot} câu${n ? ', bấm để xem' : ' (chi tiết chỉ giữ ' + KEEPW + ' ngày)'}</small>` : e.m ? '<small class="nk-o">✓ Đúng hết</small>' : ''}</span>${sc}`;
    return n ? `<details class="nk-r" ${open ? 'open' : ''}><summary>${head}</summary><ol class="nk-w">${e.w.map(w => `<li><div>${esc(w[0])}</div><div>Con trả lời: <span class="nk-mine">${w[2] ? esc(w[2]) : 'chưa làm'}</span></div>${w[1] ? `<div>Đáp án: <b>${esc(w[1])}</b></div>` : ''}</li>`).join('')}</ol></details>` : `<div class="nk-r nk-s">${head}</div>`;
  }
  function panel(box, p, day) {
    const today = todayStr(), S = sum(p, day), old = !S.L.length && p.tk && p.tk.d && p.tk.d[day], kids = DB.profiles;
    const first = [...Object.keys(N(p).d), ...Object.keys((p.tk || {}).d || {})].sort()[0] || today, lim = TK.addD(today, -KEEP), from = first > lim ? first : lim;
    const vui = day === today && window.HUB ? HUB.status(p) : '';
    box.innerHTML = `<h3>📅 Con làm gì trong ngày</h3>
      ${kids.length > 1 ? `<div class="nk-kids">${kids.map(k => { const x = sum(k, day); return `<button data-kid="${k.id}" class="${k.id === p.id ? 'on' : ''}"><b>${esc(k.name)}</b><small>${x.L.length ? `${x.L.length} bài${x.avg != null ? ' · TB ' + fmt(x.avg) : ''}` : 'chưa làm bài'}</small></button>`; }).join('')}</div>` : ''}
      <div class="tk-nav"><button class="btn ghost sm" data-d="-1" ${day > from ? '' : 'disabled'} aria-label="Ngày trước">‹</button><b>${cap(dayName(day))}</b><button class="btn ghost sm" data-d="1" ${day < today ? '' : 'disabled'} aria-label="Ngày sau">›</button></div>
      <div class="tk-tiles nk-tiles"><div><small>Đã làm</small><b>${S.L.length} bài</b><small>${S.de} đề, ${S.bai} bài khác</small></div><div><small>Điểm trung bình</small><b>${S.avg == null ? '–' : fmt(S.avg)}</b><small>thang điểm 10</small></div><div><small>Câu sai</small><b>${S.sai}</b></div><div><small>Thời gian học</small><b>${mins(S.sec)}</b><small>chơi ${mins(S.play)}</small></div></div>
      ${vui ? `<p class="nk-vui">🎪 ${vui}</p>` : ''}
      ${S.L.length ? S.L.slice().reverse().map(e => row(p, e)).join('') : old ? `<p>Ngày này con làm ${Object.values(old).reduce((a, x) => a + x[2], 0)} lượt, đúng ${Object.values(old).reduce((a, x) => a + x[0], 0)}/${Object.values(old).reduce((a, x) => a + x[1], 0)} câu. Chi tiết từng bài chỉ có từ khi web thêm phần này.</p>` : `<p class="muted">${day === today ? 'Hôm nay con chưa làm bài nào.' : 'Ngày này con không làm bài.'}</p>`}
      <p class="muted"><small>Bài con thoát giữa chừng không được ghi. Câu sai xem lại được trong ${KEEPW} ngày, điểm trong ${KEEP} ngày.</small></p>`;
    box.querySelectorAll('[data-d]').forEach(b => b.onclick = () => panel(box, p, TK.addD(day, +b.dataset.d)));
    box.querySelectorAll('[data-kid]').forEach(b => b.onclick = () => { if (b.dataset.kid === p.id) return; DB.current = b.dataset.kid; save(); go('parent', { ok: 1, day }); });
  }
  const old = SCREENS.parent;
  SCREENS.parent = (v, A) => { old(v, A); if (!A.ok) return; const box = document.createElement('div'); box.className = 'card'; box.id = 'nkBox'; v.querySelector('.card').before(box); panel(box, me(), A.day || todayStr()); };
  window.NK = { add, mark, grade, played, mix, sum, trim, data: N };
})();
