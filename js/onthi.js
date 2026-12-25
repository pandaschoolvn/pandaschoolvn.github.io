/* PandaSchool – LỘ TRÌNH ÔN CUỐI KÌ 1 và ÔN CUỐI NĂM (lớp 1–9).
   Mỗi lộ trình 14 chặng: 8 chặng ôn theo mạch kiến thức, 2 chặng "chỗ con còn yếu", 4 chặng làm đề thử của Phòng thi.
   Mỗi chặng 3 việc: Toán, Tiếng Việt / Ngữ văn, Tiếng Anh; lớp 3, 5 có thêm các môn khác (làm thêm, không bắt buộc để qua chặng).
   p.ot = { ck1 | ck2: { g, start, exam: ngày thi, de: { môn: [số đề] }, t } }. Kết quả bài ôn: p.lessons['ot|g|s|kì|mã'], đề: 'de|g|s|kì|số';
   một việc tính là xong khi làm từ ngày bắt đầu lộ trình trở đi. Nạp sau onsai.js, trước cloud.js. */
'use strict';
(() => {
  const STEPS = ['m0', 'm1', 'm2', 'm3', 'd0', 'm4', 'm5', 'm6', 'm7', 'd1', 'w0', 'w1', 'd2', 'd3'], NM = 8, NQ = 10;
  const NAME = { ck1: 'Ôn cuối học kì 1', ck2: 'Ôn cuối năm' }, SEASON = { ck1: [[1201, 1231], [101, 120]], ck2: [[415, 605]] };
  const WEEKS = { ck1: [1, 17], ck2: [19, 34] };
  const md = () => +todayStr().slice(5).replace('-', '');
  const inSeason = t => SEASON[t].some(([a, b]) => md() >= a && md() <= b);
  const nowTerm = () => { const m = +todayStr().slice(5, 7); return m >= 2 && m <= 8 ? 'ck2' : 'ck1'; };
  const dayNo = d => { const [y, m, n] = d.split('-').map(Number); return Math.round(Date.UTC(y, m - 1, n) / 864e5); };
  const vn = d => d.slice(8) + '/' + d.slice(5, 7);
  const icon = (g, s) => (SUBJECTS(g).find(x => x.id === s) || { icon: '📘' }).icon;
  const mains = g => SUBJECTS(g).filter(x => !x.extra).map(x => x.id), extras = g => SUBJECTS(g).filter(x => x.extra).map(x => x.id);

  /* ---------- phạm vi: các bài của từng kì, chia thành 8 phần ---------- */
  const memo = {};
  function scope(g, s, term) {
    const k = [g, s, term].join('|'); if (memo[k]) return memo[k];
    const tops = topicsOf(g, s), out = [], put = (ci, li) => { const title = li < 0 ? tops[ci].t : tops[ci].l[li]; if (lessonKind(title) !== 'lesson') return; const gen = rawGen(g, s, ci, li); if (gen) out.push({ ci, li, title, topic: tops[ci].t, gen }); };
    const mk = window.MK && MK.has(g, s) ? new Set(MK.lessonsOf(g, s, term).map(l => 'Bài ' + l.no + '. ' + l.title)) : null;
    const [a, b] = mk ? [0, tops.length] : s === 'tv' && g >= 2 ? [WEEKS[term][0], WEEKS[term][1] + 1] : DETHI.cuts(g, s)[term];
    for (let ci = a; ci < Math.min(b, tops.length); ci++) {
      if (/khảo sát|Đề cương|hàng ngày|buổi học thứ 2|THỰC HÀNH TRẢI NGHIỆM/i.test(tops[ci].t)) continue;
      if (!tops[ci].l.length) put(ci, -1); else tops[ci].l.forEach((t, li) => { if (!mk || mk.has(t)) put(ci, li); });
    }
    return memo[k] = out;
  }
  function split(L, n) { // nhiều chủ đề đều nhau (tuần, Unit) thì chia theo chủ đề; còn lại chia theo số bài
    const T = [...new Set(L.map(x => x.ci))], r = Array.from({ length: n }, () => []);
    if (T.length >= n) L.forEach(x => r[Math.floor(T.indexOf(x.ci) * n / T.length)].push(x)); else L.forEach((x, i) => r[Math.floor(i * n / L.length)].push(x));
    r.forEach((x, i) => { if (i && x.length && r[i - 1].filter(y => y.ci === x[0].ci).length >= 2) x.cont = x[0].topic; });
    return r.map((x, i) => x.length ? x : r.find((y, j) => j < i && y.length) || L);
  }
  const partMemo = {};
  function parts(g, s, term) {
    const k = [g, s, term].join('|'); if (partMemo[k]) return partMemo[k];
    const L = scope(g, s, term); if (!L.length) return partMemo[k] = null;
    if (term === 'ck1') return partMemo[k] = split(L, NM);
    const old = scope(g, s, 'ck1'); // cuối năm: 7 phần học kì 2, phần 8 nhắc lại học kì 1
    return partMemo[k] = old.length ? [...split(L, NM - 1), Object.assign([...old], { recap: 1 })] : split(L, NM);
  }
  const low = t => t === t.toUpperCase() ? t.toLowerCase().replace(/(^|\. )(.)/g, (m, a, b) => a + b.toUpperCase()) : t;
  function nameOf(L) {
    if (L.recap) return 'Nhắc lại học kì 1';
    const T = [...new Set(L.map(x => x.topic))], num = T.map(t => /^(Tuần|Unit) (\d+)/.exec(t));
    if (num.every(Boolean)) return `${num[0][1]} ${num[0][2]}${T.length > 1 ? '–' + num[T.length - 1][2] : ''}`;
    const cnt = t => L.filter(x => x.topic === t).length, big = T.filter(t => cnt(t) >= 2), show = big.length ? big : T; // bỏ tên chủ đề chỉ góp 1 bài
    return show.map(t => (L.cont === t ? 'Tiếp: ' : '') + low(t.replace(/^(chủ đề|chương)\s+[\dIVX]+\s*[.:]\s*/i, ''))).join(' · ');
  }
  const lessonsText = L => { const t = [...new Set(L.map(x => x.title.replace(/^Bài \d+\. /, '')))]; return L.recap || /^(Unit|Tuần)/.test(L[0].topic) ? '' : t.slice(0, 5).join('; ') + (t.length > 5 ? '…' : ''); };

  /* ---------- trạng thái ---------- */
  const st = (p, term) => { const o = p.ot && p.ot[term]; return o && o.g === p.grade ? o : null; };
  const deKey = (g, s, term, k) => `de|${g}|${s}|${term}|${k}`, otKey = (g, s, term, id) => `ot|${g}|${s}|${term}|${id}`;
  function begin(p, term) {
    const g = p.grade, o = st(p, term); if (o) return o;
    const de = {}; SUBJECTS(g).forEach(({ id: s }) => { // ưu tiên những đề con chưa làm
      const all = Array.from({ length: DETHI.nDe(g, s) }, (_, i) => i + 1), fresh = all.filter(k => !p.lessons[deKey(g, s, term, k)]); de[s] = [...fresh, ...all.filter(k => !fresh.includes(k))].slice(0, 4); });
    p.ot = p.ot || {}; p.ot[term] = { g, start: todayStr(), exam: '', de, t: Date.now() }; save(); return p.ot[term];
  }
  const deNo = (o, s, i) => o && o.de && o.de[s] && o.de[s][i] || i + 1;
  /** các việc của chặng k: [{ s, id, extra }] */
  function tasks(g, k) {
    const out = mains(g).map(s => ({ s, id: STEPS[k] })), X = extras(g), free = STEPS.map((x, i) => i).filter(i => STEPS[i][0] !== 'd');
    const all = [...X.map(s => ({ s, id: 'x0', extra: 1 })), ...X.map(s => ({ s, id: 'd0', extra: 1 }))], at = free.indexOf(k);
    if (at >= 0 && all.length) all.forEach((x, i) => { if (Math.floor(i * free.length / all.length) === at) out.push(x); });
    return out;
  }
  const recOf = (p, term, t) => { const o = st(p, term); if (!o) return null; const r = p.lessons[t.id[0] === 'd' ? deKey(p.grade, t.s, term, deNo(o, t.s, +t.id[1])) : otKey(p.grade, t.s, term, t.id)]; return r && r.last >= o.start ? r : null; };
  function progress(p, term) {
    const o = st(p, term), today = todayStr(), S = STEPS.map((_, k) => { const R = tasks(p.grade, k).filter(t => !t.extra && usable(p.grade, t.s, term)).map(t => recOf(p, term, t)); return { k, done: R.length > 0 && R.every(Boolean), last: R.every(Boolean) ? R.map(r => r.last).sort().pop() : '' }; });
    const done = S.filter(x => x.done).length, left = S.length - done, now = S.filter(x => x.done && x.last === today).length, days = o && o.exam ? dayNo(o.exam) - dayNo(today) : null;
    const per = days == null ? 1 : Math.ceil((left + now) / Math.max(1, days)), need = Math.min(left, Math.max(0, per - now));
    return { o, S, done, left, now, days, per, need, over: days != null && days < 0, next: S.filter(x => !x.done).slice(0, need).map(x => x.k) };
  }
  const usable = (g, s, term) => !!parts(g, s, term);

  /* ---------- câu hỏi cho một lượt ôn ---------- */
  /** chỗ con còn yếu trong phạm vi của kì: dạng hay sai (thongke.js) rồi tới phần ôn điểm thấp */
  function weakOf(p, g, s, term) {
    const all = [...scope(g, s, term), ...(term === 'ck2' ? scope(g, s, 'ck1') : [])], P = parts(g, s, term), out = [], has = new Set();
    const put = x => { if (x && !has.has(x)) { has.add(x); out.push(x); } };
    if (window.TK) TK.weak(p).forEach(w => { if (w.g === g && w.s === s && Array.isArray(w.o.r)) put(all.find(x => x.ci === w.o.r[0] && x.li === w.o.r[1])); });
    const n = out.length;
    P.map((L, i) => ({ L, r: p.lessons[otKey(g, s, term, 'm' + i)] })).filter(x => x.r && x.r.total).map(x => ({ L: x.L, a: x.r.right / x.r.total })).sort((a, b) => a.a - b.a).slice(0, 2).forEach(x => sample(x.L, 5).forEach(put));
    if (out.length < 5) sample(all, 8).forEach(put);
    return { L: out.slice(0, 10), n: Math.min(n, 10) };
  }
  function questions(g, s, L, n) {
    const order = shuf(L); let i = 0; const gen = () => order[i++ % order.length].gen();   // lần lượt qua các bài để ôn đủ phần
    let doc = [];
    if (s === 'tv' && window.DOC && g >= 2) { const D = shuf(L.filter(x => x.li >= 0)); for (const x of D.slice(0, 6)) { doc = DOC.lessonQs(g, x.topic, x.li, 3) || []; if (doc.length) break; } }
    const qs = buildQs(doc.length ? () => { const q = gen(); return q && q.pass ? null : q; } : gen, n + 1 - doc.length), demo = qs.pop();
    return { qs: [...doc, ...qs], demo };
  }
  function tipsOf(g, s, L) {
    const f = s === 'toan' ? mathTipsFor : s === 'tv' ? window.tvTipsFor : s === 'van' ? window.vanTipsFor : s === 'en' ? window.EN35 && EN35.tipsFor : window.MK && MK.has(g, s) ? (x, t) => MK.tipsFor(x, s, t) : null, A = new Set(), W = new Set();
    if (f) shuf(L).forEach(x => { const t = f(g, s === 'en' ? x.topic : x.title); if (!t || !t[0]) return; if (A.size < 5) A.add(s === 'en' ? (g <= 2 ? t[0][t[0].length - 1] : pick(t[0])) : t[0][0]); if (t[1]) W.add(t[1]); });
    return A.size ? [[...A], [...W][0] || ''] : null;
  }
  function run(term, t) {
    const p = me(), g = p.grade, o = begin(p, term), { s, id } = t, back = ['onthi', { term }];
    if (id[0] === 'd') return DETHI.startDe(g, s, term, deNo(o, s, +id[1]), back);
    const P = parts(g, s, term); if (!P) return toast('🐼 Phần này Gấu đang soạn, con làm phần khác trước nhé!');
    let L, title;
    if (id[0] === 'm') { L = P[+id[1]]; title = nameOf(L); } else if (id[0] === 'x') { L = scope(g, s, term); title = 'Ôn cả học kì'; } else { L = weakOf(p, g, s, term).L; title = 'Chỗ con còn yếu'; }
    const { qs, demo } = questions(g, s, L, NQ); if (!qs.length || !demo) return toast('🐼 Phần này Gấu đang soạn, con làm phần khác trước nhé!');
    go('quiz', { mode: 'lesson', g, s, title: `${title}`, topic: `${NAME[term]} · ${subjName(g, s)}`, qs, demo, tips: tipsOf(g, s, L), kind: 'mixed', key: otKey(g, s, term, id), again: () => run(term, t), backTo: back });
  }

  /* ---------- màn hình lộ trình ---------- */
  const paceText = (P, term) => {
    const { o, days, left, per, need, now } = P;
    if (!left) return '🎉 Con đã đi hết lộ trình. Trước ngày thi, con xem lại câu sai và ngủ đủ giấc nhé!';
    if (!o || days == null) return `Mỗi ngày làm 1 chặng, 14 ngày là xong.${o ? ' Bố mẹ điền ngày thi để Gấu tính mỗi ngày cần làm mấy chặng.' : ''}${o && !need ? ' <b>Hôm nay con xong chặng rồi!</b>' : ''}`;
    if (days < 0) return 'Ngày thi đã qua. Con vẫn có thể làm tiếp để ôn lại.';
    if (days === 0) return '🍀 Hôm nay thi rồi, chúc con làm bài thật tốt!';
    const head = `Còn <b>${days} ngày</b> tới ngày thi (${vn(o.exam)}), còn ${left} chặng. `;
    if (per > 2) return head + 'Không kịp làm hết thì ưu tiên các chặng <b>đề thử</b> và <b>chỗ con còn yếu</b>, mỗi ngày 1–2 chặng là vừa sức.';
    return head + (need ? `Hôm nay con làm <b>${need} chặng</b>${now ? ' nữa' : ''} là kịp.` : '<b>Hôm nay con đã làm đủ!</b>');
  };
  SCREENS.onthi = (v, A = {}) => {
    const p = me(), g = p.grade, term = NAME[A.term] ? A.term : nowTerm(), P = progress(p, term), o = P.o;
    const todo = new Set(P.per > 2 ? P.next.slice(0, 2) : P.next), cur = P.S.find(x => !x.done), open = new Set([...todo, cur ? cur.k : -1]);
    const label = t => t.id[0] === 'd' ? [`Đề thử số ${deNo(o, t.s, +t.id[1])}`, 'Đề của Phòng thi, chấm thang điểm 10'] : t.id[0] === 'x' ? ['Ôn cả học kì', `${NQ} câu`] : t.id[0] === 'w' ? ['Chỗ con còn yếu', (n => n ? `${NQ} câu từ những dạng con hay sai` : `${NQ} câu, ưu tiên phần con làm thấp điểm`)(o ? weakOf(p, g, t.s, term).n : 0)] : (L => [nameOf(L), lessonsText(L) || `${NQ} câu`])(parts(g, t.s, term)[+t.id[1]]);
    const stepName = k => ({ m: 'Ôn kiến thức', d: 'Làm đề thử', w: 'Chỗ con còn yếu' })[STEPS[k][0]];
    v.innerHTML = `${topbar('📅 Lộ trình ôn thi')}
      <div class="seg">${Object.keys(NAME).map(t => `<button class="${t === term ? 'on' : ''}" data-t="${t}">${NAME[t]}</button>`).join('')}</div>
      <div class="card ot-head"><div class="ot-row"><h2>${NAME[term]} · Lớp ${g}</h2><span class="pill g">${P.done}/${STEPS.length} chặng</span></div>
        <div class="pbar"><i style="width:${P.done / STEPS.length * 100}%"></i></div><p>${paceText(P, term)}</p>
        ${o ? `<label class="ot-date">Ngày thi: <input type="date" id="otDate" value="${esc(o.exam || '')}"></label> <button class="btn ghost sm" id="otReset">↺ Đi lại từ đầu</button>` : `<button class="btn big" id="otStart">🚩 Bắt đầu lộ trình</button>`}</div>
      <div class="ot-list">${P.S.map(({ k, done }) => `<details class="ot-step ${done ? 'done' : ''} ${o && todo.has(k) ? 'ot-now' : ''}" ${open.has(k) ? 'open' : ''}><summary><i>${done ? '✓' : k + 1}</i><b>${stepName(k)}</b>${o && todo.has(k) ? '<span class="pill">Hôm nay</span>' : ''}</summary>
        ${tasks(g, k).map((t, i) => { if (!usable(g, t.s, term)) return ''; const r = recOf(p, term, t), [a, b] = label(t); return `<button class="ot-task ${r ? 'done' : ''}" data-k="${k}" data-i="${i}"><span class="ot-ic">${icon(g, t.s)}</span><span><small>${subjName(g, t.s)}${t.extra ? ' · làm thêm' : ''}</small><b>${esc(a)}</b><small>${esc(b)}</small></span><em>${r ? fmt(Math.round(r.pct * 100) / 10) + ' điểm' : 'Làm ▶'}</em></button>`; }).join('')}</details>`).join('')}</div>
      <p class="muted">Phạm vi: ${term === 'ck1' ? 'các bài học kì 1' : 'các bài học kì 2, có một chặng nhắc lại học kì 1'}. Câu con làm sai sẽ vào phần Ôn câu sai. Phần viết, đọc to trong đề thử do bố mẹ chấm.</p>`;
    v.querySelectorAll('.seg button').forEach(b => b.onclick = () => go('onthi', { term: b.dataset.t }));
    v.querySelectorAll('.ot-task').forEach(b => b.onclick = () => { SND.tap(); run(term, tasks(g, +b.dataset.k)[+b.dataset.i]); });
    if ($('#otStart')) $('#otStart').onclick = () => { begin(p, term); SND.win(); go('onthi', { term }); };
    if ($('#otDate')) $('#otDate').onchange = e => { o.exam = e.target.value; o.t = Date.now(); save(); go('onthi', { term }); };
    if ($('#otReset')) $('#otReset').onclick = () => { if (!confirm('Đi lại lộ trình từ chặng 1? Điểm các đề trong Phòng thi vẫn giữ.')) return; const ex = o.exam; Object.keys(p.lessons).forEach(k => { if (k.startsWith('ot|') && k.split('|')[3] === term) delete p.lessons[k]; }); delete p.ot[term]; begin(p, term).exam = ex; save(); go('onthi', { term }); };
  };
  function mix(a, b) { if (!a || !b) return a || b; const r = { ...a }; for (const k in b) if (!r[k] || (b[k].t || 0) > (r[k].t || 0)) r[k] = b[k]; return r; }

  /* ---------- lối vào: trang chủ, Phòng thi, Góc phụ huynh ---------- */
  const active = p => ['ck1', 'ck2'].find(t => { const o = st(p, t); return o && (!o.exam || o.exam >= todayStr()) && progress(p, t).left && (inSeason(t) || TK.addD(o.t ? o.start : todayStr(), 45) >= todayStr()); }) || ['ck1', 'ck2'].find(t => inSeason(t) && !st(p, t));
  const oldHome = SCREENS.home;
  SCREENS.home = (v, A) => {
    oldHome(v, A); const p = me(), at = v.querySelector('section.hero'); if (!p || !at) return;
    const t = active(p); if (!t) return; const P = progress(p, t);
    at.insertAdjacentHTML('afterend', `<button class="os-card ot-card" id="otGo"><span class="os-ic">📅</span><span><b>${NAME[t]}${P.o ? `: ${P.done}/${STEPS.length} chặng` : ''}</b><small>${!P.o ? 'Lộ trình 14 chặng: ôn từng phần rồi làm đề thử.' : `${P.days != null ? `Còn ${P.days} ngày tới ngày thi. ` : ''}${P.need ? `Hôm nay còn ${Math.min(P.need, 2)} chặng.` : 'Hôm nay con đã làm đủ!'}`}</small></span><i>${P.o ? 'Ôn tiếp ▶' : 'Xem ▶'}</i></button>`);
    $('#otGo').onclick = () => { SND.tap(); go('onthi', { term: t }); };
  };
  const oldExams = SCREENS.exams;
  SCREENS.exams = (v, A = {}) => {
    oldExams(v, A); const p = me(), at = v.querySelector('.grade-row'); if (!at || (A.g || p.grade) !== p.grade) return;
    at.insertAdjacentHTML('afterend', `<div class="ot-links">${Object.keys(NAME).map(t => `<button class="btn ghost" data-ot="${t}">📅 Lộ trình ${NAME[t].toLowerCase()}</button>`).join('')}</div>`);
    v.querySelectorAll('[data-ot]').forEach(b => b.onclick = () => go('onthi', { term: b.dataset.ot }));
  };
  const oldParent = SCREENS.parent;
  SCREENS.parent = (v, A) => {
    oldParent(v, A); if (!A.ok) return; const p = me(), g = p.grade, box = document.createElement('div'); box.className = 'card'; box.id = 'otBox';
    (v.querySelector('#osBox') || v.querySelector('.card')).after(box);
    const T = Object.keys(NAME).filter(t => st(p, t));
    box.innerHTML = `<h3>📅 Lộ trình ôn thi</h3>${T.length ? T.map(t => { const P = progress(p, t), sc = s => STEPS.filter(x => x[0] === 'd').map(id => recOf(p, t, { s, id })).map(r => r ? fmt(Math.round(r.pct * 100) / 10) : '–'); return `<h4>${NAME[t]}: ${P.done}/${STEPS.length} chặng</h4><p>${paceText(P, t)}</p><table class="tbl"><tr><th>Đề thử</th><th>1</th><th>2</th><th>3</th><th>4</th></tr>${mains(g).map(s => `<tr><td>${icon(g, s)} ${subjName(g, s)}</td>${sc(s).map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`; }).join('') : '<p class="muted">Con chưa bắt đầu lộ trình nào.</p>'}
      <div class="actions" style="justify-content:flex-start"><button class="btn sm" id="otP">${T.length ? 'Xem lộ trình, điền ngày thi' : 'Mở lộ trình'}</button></div>`;
    $('#otP').onclick = () => go('onthi', { term: active(p) || nowTerm() });
  };
  window.ONTHI = { STEPS, NAME, scope, parts, nameOf, tasks, progress, begin, questions, weakOf, tipsOf, run, mix, recOf, otKey, active, st, mains, extras, deNo };
})();
