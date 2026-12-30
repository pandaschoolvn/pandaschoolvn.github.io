/* PandaSchool – trình học bài & làm đề */
'use strict';
const PRAISE = ['Giỏi quá!', 'Chính xác!', 'Tuyệt vời!', 'Đúng rồi!', 'Siêu ghê!', 'Gấu tự hào về bạn!'];
const CHEER = ['Chưa đúng, thử nghĩ lại nhé!', 'Không sao, mình xem lời giải nào!', 'Gần đúng rồi!', 'Sai là để học thêm mà!'];
const starOf = pct => pct >= .9 ? 3 : pct >= .7 ? 2 : pct >= .5 ? 1 : 0;
const starsHTML = (n, tot = 3) => `<span class="stars">${Array.from({ length: tot }, (_, i) => `<i class="${i < n ? 'on' : ''}">★</i>`).join('')}</span>`;
function sameAnswer(user, ans) {
  const nu = s => String(s).trim().replace(/\s+/g, '').replace(/−/g, '-').replace(/,/g, '.');
  const a = nu(user), b = nu(ans);
  if (a === b) return true;
  const x = parseFloat(a), y = parseFloat(b);
  return !isNaN(x) && !isNaN(y) && /^-?[\d.]+$/.test(a) && Math.abs(x - y) < 1e-9;
}
/** tỉ lệ đúng của một câu (0..1), dùng cho đề thi có câu nhiều ý */
function fracOf(q, a) {
  if (a == null || a === '') return 0;
  if (q.type === 'input') return sameAnswer(a, q.ans) ? 1 : 0;
  if (q.type === 'ds') { const n = q.items.filter((it, k) => a[k] === it.ok).length; return q.ladder ? [0, .1, .25, .5, 1][n] : n / q.items.length; }
  if (q.type === 'match' || q.type === 'pair') return q.ans.filter((x, k) => a[k] === x).length / q.ans.length;
  if (q.type === 'multi') return q.parts.filter((p, k) => a[k] != null && a[k] !== '' && sameAnswer(a[k], p.ans)).length / q.parts.length;
  if (q.type === 'order') { const nz = t => t.replace(/\s+([.?!,])/g, '$1').trim().toLowerCase(); return a.length && nz(a.map(j => q.tiles[j]).join(' ')) === nz(q.ans) ? 1 : 0; }
  return a === q.a ? 1 : 0;
}
function ansOf(q) {
  if (q.type === 'input') return fmt(+q.ans) + (q.unit ? ' ' + q.unit : '');
  if (q.type === 'ds') return q.items.map((it, k) => `${'abcd'[k]}) ${it.ok ? 'Đ' : 'S'}`).join('; ');
  if (q.type === 'multi') return q.parts.map((p, k) => `${'abcd'[k]}) ${p.q} = ${fmt(+p.ans)}`).join('; ');
  if (q.type === 'order') return q.full;
  if (q.type === 'match' || q.type === 'pair') return q.left.map((l, k) => `${l} → ${q.right[q.ans[k]]}`).join('; ');
  return q.ch[q.a];
}
function mineOf(q, a) {
  if (a == null || a === '' || (Array.isArray(a) && !a.some(x => x != null && x !== ''))) return '(bỏ trống)';
  if (q.type === 'input') return a;
  if (q.type === 'ds') return q.items.map((it, k) => `${'abcd'[k]}) ${a[k] == null ? '…' : a[k] ? 'Đ' : 'S'}`).join('; ');
  if (q.type === 'multi') return q.parts.map((p, k) => `${'abcd'[k]}) ${a[k] || '…'}`).join('; ');
  if (q.type === 'match' || q.type === 'pair') return q.left.map((l, k) => `${q.type === 'pair' ? l : 'abcd'[k]} → ${a[k] == null ? '…' : q.right[a[k]]}`).join('; ');
  if (q.type === 'order') return a.map(j => q.tiles[j]).join(' ');
  return q.ch[a];
}
/** đã trả lời đủ mọi ý (bài học, lượt ôn: mới cho bấm Kiểm tra) */
const allFilled = (q, a) => { const n = (q.items || q.parts || q.left || []).length; return filled(a) && (!n || Array.from({ length: n }, (_, k) => a[k]).every(x => x != null && x !== '')); };
const filled = a => a != null && a !== '' && !(Array.isArray(a) && !a.some(x => x != null && x !== ''));
/** thời gian cho một bài học (giây) */
function lessonSecs(A) { const per = { toan: 75, tv: 60, van: 60, en: 45 }[A.s] || 60; return A.qs.length * (per + (A.g <= 2 ? 20 : 0)); }
function qBody(q) {
  return `${q.pass ? `<div class="passage">📖 ${q.pass}</div>` : ''}<div class="qt">${q.q}</div>
  ${q.say ? `<button class="say" data-say="${esc(q.say)}"${q.lang ? ` data-lang="${q.lang}"` : ''}>🔊 Nghe</button>` : ''}${q.art ? `<div class="art">${q.art}</div>` : ''}${window.BAOLOI ? BAOLOI.btn(q) : ''}`;
}
const KEYPAD = () => `<div class="keypad">${['7', '8', '9', '⌫', '4', '5', '6', '−', '1', '2', '3', ',', '0', '00'].map(k => `<button class="key" data-k="${k}">${k}</button>`).join('')}</div>`;
function answerView(q) {
  if (q.type === 'input') return `<div class="inp-wrap"><div class="inp-box" id="inpBox"><span id="inpVal"></span><i class="caret"></i></div>${q.unit ? `<span class="unit">${q.unit}</span>` : ''}</div>${KEYPAD()}`;
  if (q.type === 'ds') return `<div class="ds-list">${q.items.map((it, k) => `<div class="ds-row"><span class="ds-s">${'abcd'[k]}) ${it.s}</span><button class="ds-b" data-k="${k}" data-v="1">Đ</button><button class="ds-b" data-k="${k}" data-v="0">S</button></div>`).join('')}</div>`;
  if (q.type === 'multi') return `<div class="mp-list">${q.parts.map((p, k) => `<div class="mp-row"><span class="mp-q">${'abcd'[k]}) ${p.q} =</span><div class="inp-box mp-box" data-k="${k}"><span></span></div></div>`).join('')}</div>${KEYPAD()}`;
  if (q.type === 'match') return `<div class="mt-list">${q.left.map((l, k) => `<div class="mt-row"><span class="mt-l">${'abcd'[k]}) ${l}</span><select class="mt-sel" data-k="${k}"><option value="">— chọn —</option>${q.right.map((r, i) => `<option value="${i}">${r}</option>`).join('')}</select></div>`).join('')}</div>`;
  if (q.type === 'pair') return `<div class="pr-wrap"><div class="pr-col">${q.left.map((l, k) => `<button class="pr-b pic" data-l="${k}">${l}</button>`).join('')}</div><div class="pr-col">${q.right.map((r, k) => `<button class="pr-b" data-r="${k}">${r}</button>`).join('')}</div></div>`;
  if (q.type === 'order') return `<div class="lt-row" id="ordRow"></div><div class="lt-pool" id="ordPool"></div><div class="tools"><button class="btn ghost sm" id="ordClr">Xóa hết</button></div>`;
  return `<div class="choices ${q.ch.some(c => String(c).length > 28) ? 'one' : ''}">${q.ch.map((c, i) => `<button class="ch" data-i="${i}"><span class="k">${'ABCD'[i]}</span><span>${c}</span></button>`).join('')}</div>`;
}
document.addEventListener('click', e => { const s = e.target.closest('[data-say]'); if (s) speak(s.dataset.say, s.dataset.lang); });

/* ---------- Nháp (vẽ tay) ---------- */
function openScratch() {
  const o = document.createElement('div'); o.className = 'scratch';
  o.innerHTML = `<div class="scr-bar"><b>✏️ Giấy nháp</b><button class="btn sm ghost" id="scClear">Xóa</button><button class="btn sm" id="scClose">Đóng</button></div><canvas></canvas>`;
  document.body.appendChild(o);
  const c = o.querySelector('canvas'), ctx = c.getContext('2d');
  const fit = () => { c.width = o.clientWidth; c.height = o.clientHeight - 56; ctx.lineWidth = 3; ctx.lineCap = 'round'; ctx.strokeStyle = '#1b5e20'; };
  fit(); let down = false;
  const pos = e => { const r = c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  c.onpointerdown = e => { down = true; ctx.beginPath(); ctx.moveTo(...pos(e)); c.setPointerCapture(e.pointerId); };
  c.onpointermove = e => { if (down) { ctx.lineTo(...pos(e)); ctx.stroke(); } };
  c.onpointerup = () => down = false;
  o.querySelector('#scClear').onclick = () => ctx.clearRect(0, 0, c.width, c.height);
  o.querySelector('#scClose').onclick = () => o.remove();
}

/* ---------- Bài học: thẻ giới thiệu → ví dụ mẫu → luyện tập ---------- */
function startLesson({ g, s, ci, li }) {
  const r = resolveLesson(g, s, ci, li), T = topicsOf(g, s)[ci];
  if (!r.gen) { toast('🐼 Bài này Gấu đang soạn, bạn học bài khác trước nhé!'); return; }
  if (r.kind === 'exam') return startExam({ g, s, title: r.title, gen: r.gen, n: s === 'toan' ? 12 : 14, minutes: 40, key: lessonKey(g, s, ci, li) });
  const n = r.kind === 'mixed' ? 10 : 8;
  // Tiếng Việt lớp 2–5: bài học theo tuần mở đầu bằng 3 câu về một bài đọc riêng (docthem.js)
  const doc = s === 'tv' && r.kind === 'lesson' && window.DOC ? DOC.lessonQs(g, T.t, li, 3) : [];
  const qs = buildQs(doc.length ? () => { const q = r.gen(); return q && q.pass ? null : q; } : r.gen, n + 1 - doc.length), demo = qs.pop();
  qs.unshift(...doc);
  if (s === 'en' && g <= 2 && window.EN12) for (const k of [2, 5]) if (qs[k]) qs[k] = EN12.pairQ(g, T.t + ' ' + r.title);
  if (s === 'en' && window.EN35) for (const k of [2, 5]) { const o = qs[k] && EN35.order(g, T.t + ' ' + r.title); if (o && !qs.some(x => x.ans === o.ans && x.type === 'order')) qs[k] = o; } // câu xếp từ (en35.js)
  if (s === 'tv' && window.VIET && /Tuần \d/.test(T.t) && qs.length > 5) { const v = VIET.layoutQ(g, T.t); if (v) qs[4] = Object.assign(v, { sk: 'Bố cục đoạn văn' }); } // câu về bố cục đoạn văn
  addHard(qs, g, s, r.kind === 'mixed' ? T.t + ' ' + r.title : r.title);
  go('quiz', { mode: 'lesson', g, s, title: r.title, topic: T.t, qs, demo, key: lessonKey(g, s, ci, li), kind: r.kind, back: { g, s, ci }, after: s === 'tv' && window.VIET ? VIET.card(g, T.t) : s === 'tin' && window.THUI && li >= 0 ? THUI.card(g, T.l[li]) : '' });
}
/** thay 2 câu cuối bài học bằng câu nâng cao cùng mạch kiến thức (kho Violympic / Trạng Nguyên / IOE) */
function addHard(qs, g, s, title) {
  let L = s === 'toan' ? (window.VIO ? VIO.forLesson(g, title) : []) : window.THI ? THI.forLesson(s, g, title) : [];
  if (!L.length && window.THI && s === 'tv' && g >= 2) L = THI.tvFor(g, 3);
  if (!L.length && s === 'en') L = window.THI && g >= 2 && g <= 6 ? THI.enFor(g, 3) : [];
  if (!L.length && s === 'en' && g >= 6) L = advTopics(g, 'en').filter(t => ['grammarmix', 'error', 'wordform', 'prep', 'resp'].includes(t.id));
  if (!L.length && s === 'van') L = advTopics(g, 'van').filter(t => t.id !== 'vn_thongdiep');
  if (!L.length || qs.length < 6) return;
  const tag = '<span class="vio-hard">🔥 Câu nâng cao</span>';
  for (let k = 1; k <= 2; k++) { const t = pick(L); let q; try { q = t.gen(g); } catch (e) { continue; } if (q) qs[qs.length - k] = Object.assign(q, { q: tag + q.q, sk: t.name ? 'Nâng cao: ' + t.name : 'Câu nâng cao', adv: advList(s).some(x => x.id === t.id) ? t.id : null }); }
}
function startExam({ g, s, title, gen, n = 12, minutes = 40, key = null }) {
  const qs = buildQs(gen, n);
  go('quiz', { mode: 'exam', g, s, title, qs, minutes, key });
}

SCREENS.quiz = (v, A) => {
  const Z = { i: 0, right: 0, wrong: [], answers: [], picked: null, done: false, input: '', log: [], t0: Date.now() };
  const isExamMode = A.mode === 'exam';
  if (!A.qs.length) { v.innerHTML = '<p>Không tạo được câu hỏi.</p>'; return; }

  // thẻ mở đầu cho bài học
  if (A.mode === 'lesson' && !A._started) {
    const intro = A.kind === 'mixed' ? 'Bài ôn tập: các câu hỏi trộn từ những bài con đã học trong chủ đề này.' : `Hôm nay mình học: <b>${A.title}</b>.`;
    v.innerHTML = `${quizTop(0, A.qs.length + 2, 'Thẻ 1')}
    <div class="card lesson-card"><div class="tag">${esc(A.topic)}</div><h2>${esc(A.title)}</h2>
      <div class="owl-line">${panda(90, 'bob')}<div class="bubble">${intro}<br>Xem ví dụ mẫu trước, rồi luyện ${A.qs.length} câu nhé! Đúng từ 8/10 là gấu được ăn một bữa 🍙<br><small>🎋 10/10: +15 lá · 8–9 điểm: +8 · 6–7 điểm: +3 · từ 5 điểm trở xuống: không có lá</small></div></div>${tipsHTML(A)}</div>
    <div class="nav-bottom"><button class="btn big" id="toDemo">Xem ví dụ mẫu →</button></div>`;
    $('#toDemo').onclick = () => {
      const q = A.demo;
      const ans = q.type === 'input' ? fmt(+q.ans) + (q.unit ? ' ' + q.unit : '') : q.ch[q.a];
      v.innerHTML = `${quizTop(1, A.qs.length + 2, 'Thẻ 2')}<div class="card"><div class="tag">Ví dụ mẫu</div>${qBody(q)}
        ${columnHTML(q.q, q.type === 'input' ? fmt(+q.ans) : String(q.ch[q.a]))}<div class="demo-ans">✅ Đáp án: <b>${ans}</b></div><div class="explain"><b>Cách làm:</b> ${q.ex || ''}</div></div>
        <div class="nav-bottom"><button class="btn big" id="toPractice">Bắt đầu luyện tập →</button></div>`;
      $('#toPractice').onclick = () => { A._started = true; SCREENS.quiz(v, A); };
    };
    return;
  }

  let timerId = null, endAt = 0;
  const timed = isExamMode || (A.mode === 'lesson' && !DB.noTimer && !A.noTime);
  if (timed) { endAt = Date.now() + (isExamMode ? A.minutes * 60 : lessonSecs(A)) * 1000; timerId = every(() => { const t = Math.max(0, endAt - Date.now()); const el = $('#timer'); if (el) { el.textContent = `⏱ ${String(Math.floor(t / 60000)).padStart(2, '0')}:${String(Math.floor(t / 1000) % 60).padStart(2, '0')}`; el.classList.toggle('low', t < 30000); } if (t <= 0) { Z.timeUp = true; toast('⏰ Hết giờ!'); finish(); } }, 1000); }

  function render() {
    const q = A.qs[Z.i]; Z.picked = isExamMode ? Z.answers[Z.i] ?? null : null; Z.done = false; Z.input = isExamMode && q.type === 'input' ? (Z.answers[Z.i] || '') : '';
    if (['ds', 'multi', 'order', 'match', 'pair'].includes(q.type) && !Array.isArray(Z.answers[Z.i])) Z.answers[Z.i] = [];
    Z.mk = 0;
    const head = isExamMode && q.pt ? `<div class="ins"><b>Câu ${Z.i + 1}</b> <span class="pt">(${fmt(Math.round(q.pt * 100) / 100)} điểm)</span>${q.ins ? ' · ' + q.ins : ''}</div>` : '';
    v.innerHTML = `${quizTop(Z.i, A.qs.length, isExamMode ? `Câu ${Z.i + 1}/${A.qs.length}` : `${Z.i + 1}/${A.qs.length}`)}
      <div class="card">${isExamMode ? `<div class="tag">${esc(A.title)}${q.sec ? ' · ' + q.sec : ''}</div>` : ''}${head}${qBody(q)}</div>
      ${answerView(q)}
      <div class="tools">${isExamMode ? '' : '<button class="btn ghost sm" id="hint">💡 Xem lời giải</button>'}<button class="btn ghost sm" id="scratch">✏️ Nháp</button></div>
      <div class="nav-bottom">${isExamMode ? `<button class="btn ghost" id="prev" ${Z.i ? '' : 'disabled'}>← Câu trước</button><button class="btn" id="next">${Z.i < A.qs.length - 1 ? 'Câu sau →' : 'Nộp bài'}</button>` : `<button class="btn big" id="check" disabled>Kiểm tra</button>`}</div>
      ${isExamMode ? `<div class="exam-dots">${A.qs.map((_, i) => `<button class="dot ${i === Z.i ? 'cur' : ''} ${filled(Z.answers[i]) ? 'done' : ''}" data-j="${i}">${i + 1}</button>`).join('')}</div>` : ''}`;
    if (isExamMode && Z.picked != null && q.type !== 'input') v.querySelector(`.ch[data-i="${Z.picked}"]`)?.classList.add('sel');
    if (q.type === 'input') $('#inpVal').textContent = Z.input;
    if (q.type === 'ds') Z.answers[Z.i].forEach((x, k) => { if (x != null) v.querySelector(`.ds-b[data-k="${k}"][data-v="${x ? 1 : 0}"]`)?.classList.add('sel'); });
    if (q.type === 'multi') { const a = Z.answers[Z.i]; Z.mk = Math.max(0, q.parts.findIndex((_, k) => !a[k])); drawMulti(q); }
    if (q.type === 'order') drawOrder(q);
    if (q.type === 'match') v.querySelectorAll('.mt-sel').forEach(x => { const a = Z.answers[Z.i][+x.dataset.k]; if (a != null) x.value = a; });
    if (q.type === 'pair') bindPair(q);
    if (q.say && !isExamMode) setTimeout(() => speak(q.say, q.lang), 300);
    bind(q);
  }
  function drawMulti(q) {
    const a = Z.answers[Z.i];
    v.querySelectorAll('.mp-box').forEach(b => { const k = +b.dataset.k; b.querySelector('span').textContent = a[k] || ''; b.classList.toggle('act', k === Z.mk); });
  }
  function drawOrder(q) {
    const a = Z.answers[Z.i];
    $('#ordRow').innerHTML = a.map((j, k) => `<button class="lt-tile in" data-r="${k}">${q.tiles[j]}</button>`).join('') || '<span class="muted">Chạm các ô bên dưới theo thứ tự…</span>';
    $('#ordPool').innerHTML = q.tiles.map((t, j) => `<button class="lt-tile ${a.includes(j) ? 'used' : ''}" data-j="${j}">${t}</button>`).join('');
    v.querySelectorAll('#ordPool [data-j]').forEach(b => b.onclick = () => { const j = +b.dataset.j; if (a.includes(j)) return; SND.tap(); a.push(j); drawOrder(q); markDot(); });
    v.querySelectorAll('#ordRow [data-r]').forEach(b => b.onclick = () => { a.splice(+b.dataset.r, 1); drawOrder(q); markDot(); });
  }
  /** nối tranh với từ: chạm một bên rồi chạm bên kia; chạm lại để bỏ nối */
  function bindPair(q) {
    const a = Z.answers[Z.i]; let l = null, r = null;
    const draw = () => {
      v.querySelectorAll('.pr-b').forEach(b => { const isL = b.dataset.l != null, k = +(isL ? b.dataset.l : b.dataset.r), n = isL ? (a[k] != null ? k : -1) : a.indexOf(k); b.className = `pr-b ${isL ? 'pic' : ''} ${n >= 0 ? 'c' + n : ''} ${(isL ? l : r) === k ? 'sel' : ''}`; });
      if (!isExamMode) $('#check').disabled = q.left.some((_, k) => a[k] == null); markDot();
    };
    v.querySelectorAll('.pr-b').forEach(b => b.onclick = () => {
      if (Z.done) return; SND.tap();
      if (b.dataset.l != null) { const k = +b.dataset.l; if (a[k] != null) a[k] = null; l = l === k ? null : k; }
      else { const k = +b.dataset.r, j = a.indexOf(k); if (j >= 0) a[j] = null; r = r === k ? null : k; if (q.rsay) speak(q.right[k], 'en-US'); }
      if (l != null && r != null) { a[l] = r; l = r = null; }
      draw();
    });
    draw();
  }
  const markDot = () => {
    v.querySelector(`.dot[data-j="${Z.i}"]`)?.classList.toggle('done', filled(Z.answers[Z.i]));
    if (!isExamMode && $('#check')) $('#check').disabled = Z.done || !allFilled(A.qs[Z.i], Z.answers[Z.i]);
  };
  function bind(q) {
    v.querySelectorAll('.ds-b').forEach(b => b.onclick = () => { SND.tap(); const k = +b.dataset.k; Z.answers[Z.i][k] = b.dataset.v === '1'; v.querySelectorAll(`.ds-b[data-k="${k}"]`).forEach(x => x.classList.toggle('sel', x === b)); markDot(); });
    v.querySelectorAll('.mt-sel').forEach(x => x.onchange = () => { SND.tap(); Z.answers[Z.i][+x.dataset.k] = x.value === '' ? null : +x.value; markDot(); });
    v.querySelectorAll('.mp-box').forEach(b => b.onclick = () => { Z.mk = +b.dataset.k; drawMulti(q); });
    if ($('#ordClr')) $('#ordClr').onclick = () => { Z.answers[Z.i].length = 0; drawOrder(q); markDot(); };
    v.querySelectorAll('.ch').forEach(b => b.onclick = () => { if (Z.done) return; SND.tap(); v.querySelectorAll('.ch').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); Z.picked = +b.dataset.i; if (isExamMode) Z.answers[Z.i] = Z.picked; else $('#check').disabled = false; });
    v.querySelectorAll('.key').forEach(b => b.onclick = () => {
      if (Z.done) return; SND.tap(); const k = b.dataset.k;
      if (q.type === 'multi') { const a = Z.answers[Z.i]; let x = a[Z.mk] || ''; if (k === '⌫') x = x.slice(0, -1); else if (k === '−') x = x.startsWith('−') ? x.slice(1) : '−' + x; else if (x.length < 12) x += k; a[Z.mk] = x; drawMulti(q); markDot(); return; }
      if (k === '⌫') Z.input = Z.input.slice(0, -1); else if (k === '−') Z.input = Z.input.startsWith('−') ? Z.input.slice(1) : '−' + Z.input; else if (Z.input.length < 12) Z.input += k;
      $('#inpVal').textContent = Z.input; if (isExamMode) Z.answers[Z.i] = Z.input; else $('#check').disabled = !Z.input;
    });
    $('#scratch').onclick = openScratch;
    if (isExamMode) {
      $('#next').onclick = () => { if (Z.i < A.qs.length - 1) { Z.i++; render(); } else if (confirm('Nộp bài nhé?')) finish(); };
      $('#prev').onclick = () => { if (Z.i) { Z.i--; render(); } };
      v.querySelectorAll('.dot').forEach(d => d.onclick = () => { Z.i = +d.dataset.j; render(); });
    } else {
      $('#check').onclick = () => check(q, false);
      $('#hint').onclick = () => check(q, true);
    }
  }
  function check(q, gaveUp) {
    if (Z.done) return; Z.done = true;
    $('#check').disabled = true; $('#hint').disabled = true;
    let ok;
    if (q.type === 'input') ok = !gaveUp && sameAnswer(Z.input, q.ans);
    else if (q.type === 'pair') { const a = Z.answers[Z.i]; ok = !gaveUp && fracOf(q, a) === 1; v.querySelectorAll('.pr-b').forEach(b => { b.disabled = true; const n = b.dataset.l != null ? +b.dataset.l : q.ans.indexOf(+b.dataset.r); b.className = `pr-b ${b.dataset.l != null ? 'pic' : ''} c${n}`; }); }
    else if (['ds', 'multi', 'order', 'match'].includes(q.type)) { ok = !gaveUp && fracOf(q, Z.answers[Z.i]) === 1; v.querySelectorAll('.ds-b, .mt-sel, .mp-box, .key, .lt-tile, #ordClr').forEach(b => { b.disabled = true; b.style.pointerEvents = 'none'; }); } // câu nhiều ý, gặp khi ôn câu sai
    else { ok = !gaveUp && Z.picked === q.a; v.querySelectorAll('.ch').forEach((b, k) => { b.disabled = true; if (k === q.a) b.classList.add('ok'); else if (k === Z.picked) b.classList.add('no'); else b.classList.add('dim'); }); }
    if (q.type === 'input') $('#inpBox').classList.add(ok ? 'ok' : 'no');
    const ans = ansOf(q);
    Z.log.push({ q, ok, ans, mine: gaveUp ? '(xem lời giải)' : q.type === 'input' ? Z.input : !q.ch ? mineOf(q, Z.answers[Z.i]) : q.ch[Z.picked] });
    if (ok) { Z.right++; SND.ok(); } else { SND.no(); Z.wrong.push({ q: q.q, ans, ex: q.ex, ch: q.ch, art: q.art, pass: q.pass }); }
    const fb = $('#fb'); fb.className = 'feedback show ' + (ok ? 'good' : 'bad');
    fb.innerHTML = `<div class="in">${panda(56, ok ? 'hop' : 'shake')}<div class="msg"><b>${ok ? pick(PRAISE) : gaveUp ? 'Cùng xem lời giải nhé!' : pick(CHEER)}</b>
      <span>${ok ? '' : `Đáp án đúng: <u>${ans}</u>. `}${q.ex || ''}</span></div><button class="btn ${ok ? '' : 'red'}" id="go">${Z.i < A.qs.length - 1 ? 'Tiếp tục' : 'Xem kết quả'}</button></div>`;
    $('#go').onclick = () => { fb.className = 'feedback'; if (Z.i < A.qs.length - 1) { Z.i++; render(); } else finish(); };
  }
  function finish() {
    if (Z.finished) return; Z.finished = true;
    $('#fb').className = 'feedback';
    let got = 0, max = 0;
    if (isExamMode) {
      Z.right = 0; Z.wrong = [];
      A.qs.forEach((q, i) => {
        const a = Z.answers[i], f = fracOf(q, a), w = q.pt || 1; Z.log.push({ q, ok: f === 1, ans: ansOf(q), mine: mineOf(q, a), skip: !filled(a) }); got += f * w; max += w;
        if (f === 1) Z.right++; else Z.wrong.push({ q: q.q + (q.type === 'order' ? `<br><i>${q.tiles.join(' / ')}</i>` : q.type === 'match' ? `<br>${q.left.join(' · ')}` : q.type === 'ds' ? `<br>${q.items.map((it, k) => `${'abcd'[k]}) ${it.s}`).join('<br>')}` : ''), ans: ansOf(q), ex: q.ex, ch: q.ch, art: q.art, pass: q.pass, mine: mineOf(q, a) + (f > 0 ? ` (đúng ${Math.round(f * 100)}%)` : '') });
      });
    } else if (Z.timeUp) {
      for (let i = Z.i + (Z.done ? 1 : 0); i < A.qs.length; i++) { const q = A.qs[i]; Z.wrong.push({ q: q.q, ans: ansOf(q), ex: q.ex, ch: q.ch, art: q.art, pass: q.pass, mine: '(hết giờ, chưa làm)' }); Z.log.push({ q, ok: false, skip: true }); }
    }
    const paperMax = (A.paper || []).reduce((t, x) => t + x.max, 0);
    const p = me(), n = A.qs.length, pct = isExamMode ? got / (max + paperMax) : Z.right / n, st = starOf(isExamMode && paperMax ? got / max : pct);
    if (A.key) { const r = p.lessons[A.key] || (p.lessons[A.key] = { best: 0, pct: 0, plays: 0, right: 0, total: 0 }); r.plays++; r.right += Z.right; r.total += n; r.best = Math.max(r.best, st); r.pct = Math.max(r.pct, pct); r.last = todayStr(); }
    if (window.TK && p && !A.finish) TK.log(p, A, Z.log, (Date.now() - Z.t0) / 1000);
    const kept = window.ONSAI && p && !A.finish ? ONSAI.take(p, A, Z.log) : 0; // câu sai quay lại để ôn (onsai.js)
    const ent = isExamMode ? { date: todayStr(), g: A.g, s: A.s, title: A.title, score: Math.round(pct * 100) / 10 } : null;
    if (ent && paperMax) ent.pending = 1;
    if (ent) p.exams.unshift(ent);
    const nkT = window.NK ? NK.add(p, { s: A.s === 'on' ? null : A.s, g: A.g, n: A.title, k: isExamMode ? 'de' : A.kind === 'review' ? 'on' : 'bai', r: Z.right, m: n, d: Math.round(pct * 100) / 10, sec: Math.min((Date.now() - Z.t0) / 1000, n * 180), ...(ent && paperMax ? { pd: 1 } : {}) }, Z.log.filter(x => !x.ok).map(x => ({ ...x, ans: x.ans ?? ansOf(x.q) }))) : 0; // nhật ký cho bố mẹ (nhatky.js)
    const rewards = A.finish ? A.finish(p, A, Z.log, (Date.now() - Z.t0) / 1000) : isExamMode ? giveRewards(p, Math.floor(got / max * 10 + 1e-9), 10, 'exam') : giveRewards(p, Z.right, n, 'lesson');
    if (kept) rewards.push(`🔁 ${kept} câu sai sẽ quay lại để ôn từ ngày mai`);
    if (st >= 2) { confetti(); SND.win(); } else SND.ok();
    const score10 = Math.round(pct * 100) / 10;
    const steps = m => { const st = m <= 2 ? .25 : .5, r = []; for (let x = 0; x <= m + 1e-9; x += st) r.push(+x.toFixed(2)); return r; };
    const paperHTML = paperMax ? `<div class="de-write paper"><h3>✍️ Phần bố mẹ chấm (${fmt(paperMax)} điểm)</h3><p class="muted">Phần máy chấm: <b>${fmt(Math.round(got * 100) / 100)}/${fmt(Math.round(max * 100) / 100)}</b> điểm. Con làm các phần dưới đây trên giấy hoặc đọc to cho bố mẹ nghe, bố mẹ chọn điểm rồi bấm Lưu.</p>
      <ol>${A.paper.map((x, k) => `<li><b>${x.name}</b> <small>(tối đa ${fmt(x.max)} điểm)</small><div class="pp-task">${x.html}${x.key ? `<div class="pp-key"><b>Gợi ý chấm:</b> ${x.key}</div>` : ''}${window.BAOLOI ? BAOLOI.btn({ q: x.name + '<br>' + x.html, ans: x.key || '' }) : ''}</div><div class="pp-pick">${steps(x.max).map(v2 => `<button class="pp" data-k="${k}" data-v="${v2}">${fmt(v2)}</button>`).join('')}</div></li>`).join('')}</ol>
      ${A.half ? '<p class="muted">Điểm Tiếng Việt = (điểm Đọc + điểm Viết) : 2.</p>' : ''}<div class="actions"><button class="btn" id="ppSave">💾 Lưu điểm bố mẹ chấm</button></div></div>` : '';
    v.innerHTML = `<div class="result">${panda(130, st ? 'hop' : 'shake')}
      <h2>${st === 3 ? 'Xuất sắc!' : st === 2 ? 'Giỏi lắm!' : st === 1 ? 'Khá tốt! Luyện thêm chút nữa nhé!' : 'Đừng buồn, mình làm lại nhé!'}</h2>
      ${Z.timeUp && !isExamMode ? '<div class="timeup">⏰ Hết giờ! Lần sau con làm nhanh hơn một chút nhé.</div>' : ''}
      ${isExamMode ? `<div class="score10" id="sc10">${fmt(score10)}<small>/10 điểm${paperMax ? ' (chưa gồm phần bố mẹ chấm)' : ''}</small></div>` : `<div class="bigstars">${[0, 1, 2].map(i => `<i class="${i < st ? 'on' : ''}">★</i>`).join('')}</div>`}
      <div class="score">Đúng <b>${Z.right}</b>/${n} câu · ${esc(A.title)}</div>
      <div class="rewards">${rewards.map(r => `<span class="rw">${r}</span>`).join('')}</div>
      <div class="actions">${A.againText && !A.againText() ? '' : `<button class="btn" id="again">${A.againText ? A.againText() : '🔁 Làm lại'}</button>`}${A.back ? `<button class="btn ghost" id="toMap">🗺️ Về bản đồ</button>` : ''}${A.backTo ? `<button class="btn ghost" id="toAdv">${A.backTo[0] === 'onthi' ? '📅 Về lộ trình ôn' : A.backTo[0] === 'exams' ? '📝 Về Phòng thi' : A.backTo[0] === 'luyenthi' ? '🏅 Về Luyện thi' : '🚀 Về Nâng cao'}</button>` : ''}<button class="btn ghost" data-go="home">🏡 Về làng</button></div>
      ${A.after || ''}${paperHTML}
      ${Z.wrong.length ? `<div class="review"><h3>📌 Xem lại câu sai</h3><ol>${Z.wrong.map(w => `<li><div>${w.q}</div>${w.mine ? `<div class="mine">Con chọn: ${w.mine}</div>` : ''}<div class="right">Đáp án: <b>${w.ans}</b></div>${w.ex ? `<div class="ex">${w.ex}</div>` : ''}${window.BAOLOI ? BAOLOI.btn(w) : ''}</li>`).join('')}</ol></div>` : ''}</div>`;
    if ($('#again')) $('#again').onclick = () => { if (A.again) A.again(); else if (A.mode === 'lesson') { const [g, s, ci, li] = A.key.split('|'); startLesson({ g: +g, s, ci: +ci, li: +li }); } else go('exams'); };
    if (A.backTo) $('#toAdv').onclick = () => go(...A.backTo);
    if (paperMax) {
      const pp = A.paper.map(() => null);
      const total = () => Math.round((got + pp.reduce((t, x) => t + (x || 0), 0)) / (max + paperMax) * 1000) / 100;
      v.querySelectorAll('.pp').forEach(b => b.onclick = () => { const k = +b.dataset.k; pp[k] = +b.dataset.v; v.querySelectorAll(`.pp[data-k="${k}"]`).forEach(x => x.classList.toggle('sel', x === b));
        $('#sc10').innerHTML = `${fmt(total())}<small>/10 điểm${pp.includes(null) ? ' (còn phần chưa chấm)' : ''}</small>`; });
      $('#ppSave').onclick = () => { if (pp.includes(null) && !confirm('Còn phần chưa chấm (tính 0 điểm). Vẫn lưu?')) return;
        ent.score = total(); delete ent.pending; if (window.NK) NK.grade(p, nkT, ent.score); if (A.key) { const r = p.lessons[A.key]; if (r) r.pct = Math.max(r.pct, ent.score / 10); } save(); toast('Đã lưu điểm: ' + fmt(ent.score)); $('#ppSave').disabled = true; };
    }
    if (A.back) $('#toMap').onclick = () => go('map', { s: A.back.s, g: A.back.g, open: A.back.ci });
  }
  render();
};
function tipsHTML(A) {
  const t = A.tips || (A.kind === 'lesson' || (A.s === 'en' && A.kind === 'mixed') ? (A.s === 'toan' ? mathTipsFor(A.g, A.title) : A.s === 'tv' && window.tvTipsFor ? tvTipsFor(A.g, A.title) : A.s === 'van' && window.vanTipsFor ? vanTipsFor(A.g, A.title) : A.s === 'en' && window.EN35 ? EN35.tipsFor(A.g, A.topic + ' ' + A.title) : window.MK ? MK.tipsFor(A.g, A.s, A.title) : null) : null);
  if (!t) return '';
  return `<div class="tips"><h4>🎯 Trọng tâm</h4><ul>${t[0].map(x => `<li>${x}</li>`).join('')}</ul>${t[1] ? `<div class="oops"><b>⚠️ Con hay nhầm:</b> ${t[1]}</div>` : ''}</div>`;
}
function quizTop(i, n, label) {
  return `<div class="qtop"><button class="round" id="quit" aria-label="Thoát" onclick="if(confirm('Thoát bài này? Kết quả sẽ không được lưu.'))go(ROUTE.args.back?'map':'home',ROUTE.args.back?{s:ROUTE.args.back.s,g:ROUTE.args.back.g,open:ROUTE.args.back.ci}:{})">✕</button>
  <div class="pbar"><i style="width:${i / n * 100}%"></i></div><div class="cnt">${label}</div><div id="timer" class="timer"></div></div>`;
}
