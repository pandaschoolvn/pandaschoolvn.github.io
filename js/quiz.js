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
function qBody(q) {
  return `${q.pass ? `<div class="passage">📖 ${q.pass}</div>` : ''}<div class="qt">${q.q}</div>
  ${q.say ? `<button class="say" data-say="${esc(q.say)}"${q.lang ? ` data-lang="${q.lang}"` : ''}>🔊 Nghe</button>` : ''}${q.art ? `<div class="art">${q.art}</div>` : ''}`;
}
function answerView(q) {
  if (q.type === 'input') return `<div class="inp-wrap"><div class="inp-box" id="inpBox"><span id="inpVal"></span><i class="caret"></i></div>${q.unit ? `<span class="unit">${q.unit}</span>` : ''}</div>
    <div class="keypad">${['7', '8', '9', '⌫', '4', '5', '6', '−', '1', '2', '3', ',', '0', '00'].map(k => `<button class="key" data-k="${k}">${k}</button>`).join('')}</div>`;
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
  const qs = buildQs(r.gen, n + 1), demo = qs.pop();
  addHard(qs, g, s, r.kind === 'mixed' ? T.t + ' ' + r.title : r.title);
  go('quiz', { mode: 'lesson', g, s, title: r.title, topic: T.t, qs, demo, key: lessonKey(g, s, ci, li), kind: r.kind, back: { g, s, ci } });
}
/** thay 2 câu cuối bài học bằng câu nâng cao cùng mạch kiến thức (kho Violympic / Trạng Nguyên / IOE) */
function addHard(qs, g, s, title) {
  let L = s === 'toan' ? (window.VIO ? VIO.forLesson(g, title) : []) : window.THI ? THI.forLesson(s, g, title) : [];
  if (!L.length && window.THI && s === 'tv' && g >= 2) L = THI.tvFor(g, 3);
  if (!L.length && s === 'en') L = window.THI && g >= 2 && g <= 6 ? THI.enFor(g, 3) : [];
  if (!L.length && s === 'en' && g >= 6) L = advTopics(g, 'en').filter(t => ['grammarmix', 'error', 'wordform', 'prep', 'resp'].includes(t.id));
  if (!L.length || qs.length < 6) return;
  const tag = '<span class="vio-hard">🔥 Câu nâng cao</span>';
  for (let k = 1; k <= 2; k++) { let q; try { q = pick(L).gen(g); } catch (e) { continue; } if (q) qs[qs.length - k] = Object.assign(q, { q: tag + q.q }); }
}
function startExam({ g, s, title, gen, n = 12, minutes = 40, key = null }) {
  const qs = buildQs(gen, n);
  go('quiz', { mode: 'exam', g, s, title, qs, minutes, key });
}

SCREENS.quiz = (v, A) => {
  const Z = { i: 0, right: 0, wrong: [], answers: [], picked: null, done: false, input: '' };
  const isExamMode = A.mode === 'exam';
  if (!A.qs.length) { v.innerHTML = '<p>Không tạo được câu hỏi.</p>'; return; }

  // thẻ mở đầu cho bài học
  if (A.mode === 'lesson' && !A._started) {
    const intro = A.kind === 'mixed' ? 'Bài ôn tập: các câu hỏi trộn từ những bài con đã học trong chủ đề này.' : `Hôm nay mình học: <b>${A.title}</b>.`;
    v.innerHTML = `${quizTop(0, A.qs.length + 2, 'Thẻ 1')}
    <div class="card lesson-card"><div class="tag">${esc(A.topic)}</div><h2>${esc(A.title)}</h2>
      <div class="owl-line">${panda(90, 'bob')}<div class="bubble">${intro}<br>Xem ví dụ mẫu trước, rồi luyện ${A.qs.length} câu nhé! Đúng từ 8/10 là gấu được ăn một bữa 🍙</div></div>${tipsHTML(A)}</div>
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
  if (isExamMode) { endAt = Date.now() + A.minutes * 60000; timerId = every(() => { const t = Math.max(0, endAt - Date.now()); const el = $('#timer'); if (el) el.textContent = `⏱ ${String(Math.floor(t / 60000)).padStart(2, '0')}:${String(Math.floor(t / 1000) % 60).padStart(2, '0')}`; if (t <= 0) finish(); }, 1000); }

  function render() {
    const q = A.qs[Z.i]; Z.picked = isExamMode ? Z.answers[Z.i] ?? null : null; Z.done = false; Z.input = isExamMode && q.type === 'input' ? (Z.answers[Z.i] || '') : '';
    v.innerHTML = `${quizTop(Z.i, A.qs.length, isExamMode ? `Câu ${Z.i + 1}/${A.qs.length}` : `${Z.i + 1}/${A.qs.length}`)}
      <div class="card">${isExamMode ? `<div class="tag">${esc(A.title)}${q.sec ? ' · ' + q.sec : ''}</div>` : ''}${qBody(q)}</div>
      ${answerView(q)}
      <div class="tools">${isExamMode ? '' : '<button class="btn ghost sm" id="hint">💡 Xem lời giải</button>'}<button class="btn ghost sm" id="scratch">✏️ Nháp</button></div>
      <div class="nav-bottom">${isExamMode ? `<button class="btn ghost" id="prev" ${Z.i ? '' : 'disabled'}>← Câu trước</button><button class="btn" id="next">${Z.i < A.qs.length - 1 ? 'Câu sau →' : 'Nộp bài'}</button>` : `<button class="btn big" id="check" disabled>Kiểm tra</button>`}</div>
      ${isExamMode ? `<div class="exam-dots">${A.qs.map((_, i) => `<button class="dot ${i === Z.i ? 'cur' : ''} ${Z.answers[i] != null && Z.answers[i] !== '' ? 'done' : ''}" data-j="${i}">${i + 1}</button>`).join('')}</div>` : ''}`;
    if (isExamMode && Z.picked != null && q.type !== 'input') v.querySelector(`.ch[data-i="${Z.picked}"]`)?.classList.add('sel');
    if (q.type === 'input') $('#inpVal').textContent = Z.input;
    if (q.say && !isExamMode) setTimeout(() => speak(q.say, q.lang), 300);
    bind(q);
  }
  function bind(q) {
    v.querySelectorAll('.ch').forEach(b => b.onclick = () => { if (Z.done) return; SND.tap(); v.querySelectorAll('.ch').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); Z.picked = +b.dataset.i; if (isExamMode) Z.answers[Z.i] = Z.picked; else $('#check').disabled = false; });
    v.querySelectorAll('.key').forEach(b => b.onclick = () => {
      if (Z.done) return; SND.tap(); const k = b.dataset.k;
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
    else { ok = !gaveUp && Z.picked === q.a; v.querySelectorAll('.ch').forEach((b, k) => { b.disabled = true; if (k === q.a) b.classList.add('ok'); else if (k === Z.picked) b.classList.add('no'); else b.classList.add('dim'); }); }
    if (q.type === 'input') $('#inpBox').classList.add(ok ? 'ok' : 'no');
    const ans = q.type === 'input' ? fmt(+q.ans) + (q.unit ? ' ' + q.unit : '') : q.ch[q.a];
    if (ok) { Z.right++; SND.ok(); } else { SND.no(); Z.wrong.push({ q: q.q, ans, ex: q.ex }); }
    const fb = $('#fb'); fb.className = 'feedback show ' + (ok ? 'good' : 'bad');
    fb.innerHTML = `<div class="in">${panda(56, ok ? 'hop' : 'shake')}<div class="msg"><b>${ok ? pick(PRAISE) : gaveUp ? 'Cùng xem lời giải nhé!' : pick(CHEER)}</b>
      <span>${ok ? '' : `Đáp án đúng: <u>${ans}</u>. `}${q.ex || ''}</span></div><button class="btn ${ok ? '' : 'red'}" id="go">${Z.i < A.qs.length - 1 ? 'Tiếp tục' : 'Xem kết quả'}</button></div>`;
    $('#go').onclick = () => { fb.className = 'feedback'; if (Z.i < A.qs.length - 1) { Z.i++; render(); } else finish(); };
  }
  function finish() {
    if (Z.finished) return; Z.finished = true;
    $('#fb').className = 'feedback';
    if (isExamMode) {
      Z.right = 0; Z.wrong = [];
      A.qs.forEach((q, i) => {
        const a = Z.answers[i]; const ok = q.type === 'input' ? a != null && sameAnswer(a, q.ans) : a === q.a;
        if (ok) Z.right++; else Z.wrong.push({ q: q.q, ans: q.type === 'input' ? fmt(+q.ans) + (q.unit ? ' ' + q.unit : '') : q.ch[q.a], ex: q.ex, mine: a == null || a === '' ? '(bỏ trống)' : q.type === 'input' ? a : q.ch[a] });
      });
    }
    const p = me(), n = A.qs.length, pct = Z.right / n, st = starOf(pct);
    if (A.key) { const r = p.lessons[A.key] || (p.lessons[A.key] = { best: 0, pct: 0, plays: 0, right: 0, total: 0 }); r.plays++; r.right += Z.right; r.total += n; r.best = Math.max(r.best, st); r.pct = Math.max(r.pct, pct); r.last = todayStr(); }
    if (isExamMode) p.exams.unshift({ date: todayStr(), g: A.g, s: A.s, title: A.title, score: Math.round(pct * 100) / 10 });
    const rewards = giveRewards(p, Z.right, n, isExamMode ? 'exam' : 'lesson');
    if (st >= 2) { confetti(); SND.win(); } else SND.ok();
    const score10 = Math.round(pct * 100) / 10;
    v.innerHTML = `<div class="result">${panda(130, st ? 'hop' : 'shake')}
      <h2>${st === 3 ? 'Xuất sắc!' : st === 2 ? 'Giỏi lắm!' : st === 1 ? 'Khá tốt! Luyện thêm chút nữa nhé!' : 'Đừng buồn, mình làm lại nhé!'}</h2>
      ${isExamMode ? `<div class="score10">${fmt(score10)}<small>/10 điểm</small></div>` : `<div class="bigstars">${[0, 1, 2].map(i => `<i class="${i < st ? 'on' : ''}">★</i>`).join('')}</div>`}
      <div class="score">Đúng <b>${Z.right}</b>/${n} câu · ${esc(A.title)}</div>
      <div class="rewards">${rewards.map(r => `<span class="rw">${r}</span>`).join('')}</div>
      <div class="actions"><button class="btn" id="again">🔁 Làm lại</button>${A.back ? `<button class="btn ghost" id="toMap">🗺️ Về bản đồ</button>` : ''}${A.backTo ? `<button class="btn ghost" id="toAdv">${A.backTo[0] === 'exams' ? '📝 Về Phòng thi' : A.backTo[0] === 'luyenthi' ? '🏅 Về Luyện thi' : '🚀 Về Nâng cao'}</button>` : ''}<button class="btn ghost" data-go="home">🏡 Về làng</button></div>
      ${A.after || ''}
      ${Z.wrong.length ? `<div class="review"><h3>📌 Xem lại câu sai</h3><ol>${Z.wrong.map(w => `<li><div>${w.q}</div>${w.mine ? `<div class="mine">Con chọn: ${w.mine}</div>` : ''}<div class="right">Đáp án: <b>${w.ans}</b></div>${w.ex ? `<div class="ex">${w.ex}</div>` : ''}</li>`).join('')}</ol></div>` : ''}</div>`;
    $('#again').onclick = () => { if (A.again) A.again(); else if (A.mode === 'lesson') { const [g, s, ci, li] = A.key.split('|'); startLesson({ g: +g, s, ci: +ci, li: +li }); } else go('exams'); };
    if (A.backTo) $('#toAdv').onclick = () => go(...A.backTo);
    if (A.back) $('#toMap').onclick = () => go('map', { s: A.back.s, g: A.back.g, open: A.back.ci });
  }
  render();
};
function tipsHTML(A) {
  const t = A.tips || (A.kind === 'lesson' ? (A.s === 'toan' ? mathTipsFor(A.g, A.title) : A.s === 'tv' && window.tvTipsFor ? tvTipsFor(A.g, A.title) : A.s === 'van' && window.vanTipsFor ? vanTipsFor(A.g, A.title) : null) : null);
  if (!t) return '';
  return `<div class="tips"><h4>🎯 Trọng tâm</h4><ul>${t[0].map(x => `<li>${x}</li>`).join('')}</ul>${t[1] ? `<div class="oops"><b>⚠️ Con hay nhầm:</b> ${t[1]}</div>` : ''}</div>`;
}
function quizTop(i, n, label) {
  return `<div class="qtop"><button class="round" id="quit" aria-label="Thoát" onclick="if(confirm('Thoát bài này? Kết quả sẽ không được lưu.'))go(ROUTE.args.back?'map':'home',ROUTE.args.back?{s:ROUTE.args.back.s,g:ROUTE.args.back.g,open:ROUTE.args.back.ci}:{})">✕</button>
  <div class="pbar"><i style="width:${i / n * 100}%"></i></div><div class="cnt">${label}</div><div id="timer" class="timer"></div></div>`;
}
