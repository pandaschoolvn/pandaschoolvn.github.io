/* PandaSchool – các màn hình: hồ sơ, làng gấu trúc, bản đồ học, phòng thi, phiếu in, tủ sticker, nhà gấu, phụ huynh */
'use strict';
const COLORS = { green: '#66bb6a', blue: '#42a5f5', pink: '#f06292', orange: '#ffa726', purple: '#ab47bc', teal: '#26a69a' };

/* ---------- chọn / tạo hồ sơ ---------- */
SCREENS.profiles = v => {
  v.innerHTML = `<div class="center-col">${panda(150, 'bob')}<h1 class="brand">Panda<span>School</span></h1>
  <p class="muted">Ai đang học cùng Gấu Trúc hôm nay?</p>
  <div class="prof-list">${DB.profiles.map(p => `<button class="prof" data-id="${p.id}" style="--c:${COLORS[p.color] || COLORS.green}"><span class="av">${p.name.slice(0, 1).toUpperCase()}</span><b>${esc(p.name)}</b><small>Lớp ${p.grade} · 🎋 ${p.bamboo}</small></button>`).join('')}
  <button class="prof add" id="addP"><span class="av">＋</span><b>Thêm bé</b><small>Mỗi bé có tiến độ riêng</small></button></div>
  <form id="pf" class="card hidden"><h3>Bé mới</h3>
    <label>Tên gọi ở nhà<input class="txt" name="n" maxlength="16" placeholder="Ví dụ: Bin" required></label>
    <div class="lbl">Bé học lớp mấy?</div><div class="grade-pick">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(g => `<label><input type="radio" name="g" value="${g}" ${g === 3 ? 'checked' : ''}><span>Lớp ${g}</span></label>`).join('')}</div>
    <div class="lbl">Màu yêu thích</div><div class="color-pick">${Object.entries(COLORS).map(([k, c], i) => `<label><input type="radio" name="c" value="${k}" ${i ? '' : 'checked'}><span style="background:${c}"></span></label>`).join('')}</div>
    <button class="btn big" type="submit">Vào học thôi! 🐼</button></form></div>`;
  v.querySelectorAll('.prof[data-id]').forEach(b => b.onclick = () => { DB.current = b.dataset.id; save(); SND.tap(); go('home'); });
  $('#addP').onclick = () => { $('#pf').classList.remove('hidden'); $('#pf [name=n]').focus(); };
  $('#pf').onsubmit = e => { e.preventDefault(); const f = new FormData(e.target); newProfile(f.get('n').trim(), +f.get('g'), f.get('c')); SND.win(); go('home'); };
};

/* ---------- làng gấu trúc (trang chủ) ---------- */
SCREENS.home = v => {
  const p = me(), d = dayDone(p), subs = SUBJECTS(p.grade), lv = PANDA_LEVELS[p.level];
  const nx = nextLesson(p, 'toan') || nextLesson(p, subs[1].id) || nextLesson(p, 'en');
  const h = new Date().getHours(), hi = h < 11 ? 'Chào buổi sáng' : h < 18 ? 'Chào' : 'Chào buổi tối';
  const houses = [
    { go: 'map', a: { s: 'toan' }, ic: '🔢', t: 'Lớp Toán', c: '#ff8a65', sub: progressText(p, 'toan') },
    { go: 'map', a: { s: subs[1].id }, ic: '📖', t: 'Lớp ' + subs[1].name, c: '#4fc3f7', sub: progressText(p, subs[1].id) },
    { go: 'map', a: { s: 'en' }, ic: '🔤', t: 'Lớp Tiếng Anh', c: '#ba68c8', sub: progressText(p, 'en') },
    { go: 'games', ic: '🎮', t: 'Khu vui chơi', c: '#ffca28', sub: `11 trò · 🎟️ ${p.tickets} vé` },
    { go: 'exams', ic: '📝', t: 'Phòng thi', c: '#ef5350', sub: 'Đề ôn giữa kì, cuối kì' },
    { go: 'pandahome', ic: '🐼', t: 'Nhà Gấu Trúc', c: '#8d6e63', sub: `${lv.badge} ${lv.name}` },
    { go: 'stickers', ic: '🎒', t: 'Tủ sticker', c: '#26a69a', sub: `${p.stickers.length}/${STICKERS.length} bạn` },
    { go: 'worksheet', ic: '🖨️', t: 'Phiếu bài tập', c: '#78909c', sub: 'In ra giấy' },
  ];
  v.innerHTML = `
  <header class="home-top"><button class="me" data-go="profiles" style="--c:${COLORS[p.color] || COLORS.green}"><span class="av">${esc(p.name.slice(0, 1).toUpperCase())}</span><span><b>${esc(p.name)}</b><small>Lớp ${p.grade} · đổi bạn</small></span></button>
    <div class="chips"><span class="chip">🔥 ${p.streak} ngày</span><span class="chip">🎋 ${p.bamboo}</span><span class="chip">🎟️ ${p.tickets}</span></div></header>
  <section class="hero">
    <div class="hero-txt"><h1>${hi}, ${esc(p.name)}!</h1><p>Hôm nay học ${d}/${DAILY_GOAL} lượt. ${d >= DAILY_GOAL ? 'Hoàn thành mục tiêu rồi, giỏi quá! 🎉' : 'Cố lên nào!'}</p>
      <div class="goal">${Array.from({ length: DAILY_GOAL }, (_, i) => `<i class="${i < d ? 'on' : ''}">🎋</i>`).join('')}</div>
      ${nx ? `<button class="btn big next-btn" id="next"><small>HỌC TIẾP · ${esc(subjName(nx.g, nx.s))}</small>▶ ${esc(nx.title)}</button>` : ''}</div>
    <div class="hero-panda">${panda(170, 'bob')}<div class="speech">${pick(['Học đều mỗi ngày, gấu lớn nhanh lắm!', 'Hôm nay mình chinh phục bài mới nhé!', 'Gấu đói rồi, cho gấu ăn bằng điểm cao nha!', 'Làm xong bài là có vé vào khu vui chơi đó!'])}</div></div>
  </section>
  <div class="village">${houses.map(x => `<button class="house" style="--c:${x.c}" data-go="${x.go}" ${x.a ? `data-args='${JSON.stringify(x.a)}'` : ''}><span class="roof"></span><span class="ic">${x.ic}</span><b>${x.t}</b><small>${x.sub}</small></button>`).join('')}</div>
  <footer class="foot"><button data-go="parent">👨‍👩‍👧 Góc phụ huynh</button><button id="snd">${DB.sound ? '🔊 Âm thanh: bật' : '🔇 Âm thanh: tắt'}</button></footer>`;
  if (nx) $('#next').onclick = () => startLesson(nx);
  $('#snd').onclick = () => { DB.sound = !DB.sound; save(); go('home'); };
};
function progressText(p, s) {
  let done = 0, tot = 0;
  topicsOf(p.grade, s).forEach((T, ci) => (T.l.length ? T.l : [T.t]).forEach((t, li) => { tot++; const r = p.lessons[lessonKey(p.grade, s, ci, T.l.length ? li : -1)]; if (r && r.best >= 2) done++; }));
  return `${done}/${tot} bài vững`;
}

/* ---------- bản đồ học (các hòn đảo) ---------- */
const ISLAND_ICONS = ['🏝️', '🌋', '🏔️', '🌳', '🏕️', '🌾', '🎪', '🏯', '🌸', '🍄', '🗻', '🌴', '🏰', '🌻', '⛲', '🎡'];
SCREENS.map = (v, A) => {
  const p = me(), g = A.g || p.grade, s = A.s || 'toan', subj = SUBJECTS(g).find(x => x.id === s) || SUBJECTS(g)[0];
  const tops = topicsOf(g, subj.id);
  v.innerHTML = `${topbar(`${subj.icon} ${subj.name} · Lớp ${g}`)}
  <div class="grade-row">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(x => `<button class="gchip ${x === g ? 'on' : ''}" data-g="${x}">Lớp ${x}</button>`).join('')}</div>
  ${subj.id === 'toan' || subj.id === 'en' ? `<button class="adv-btn" id="toAdvanced">🚀 <b>${subj.id === 'toan' ? 'Toán' : 'Tiếng Anh'} nâng cao</b><small>Luyện thi học sinh giỏi · ${advTopics(g, subj.id).length} dạng bài</small></button>` : ''}
  <div class="path">${tops.map((T, ci) => {
    const items = T.l.length ? T.l : [T.t]; let done = 0;
    items.forEach((t, li) => { const r = p.lessons[lessonKey(g, subj.id, ci, T.l.length ? li : -1)]; if (r && r.best >= 2) done++; });
    const exam = isExam(T.t);
    return `<button class="island ${ci % 2 ? 'r' : 'l'} ${exam ? 'exam' : ''}" data-ci="${ci}"><span class="isl">${exam ? '🏆' : ISLAND_ICONS[ci % ISLAND_ICONS.length]}</span><span class="it"><b>${esc(T.t)}</b><small>${done}/${items.length} bài</small><span class="mini-bar"><i style="width:${done / items.length * 100}%"></i></span></span></button>`;
  }).join('')}<div class="path-end">${panda(90)}<small>Về đích!</small></div></div>
  <div class="sheet" id="sheet"></div>`;
  v.querySelectorAll('.gchip').forEach(b => b.onclick = () => go('map', { s: s === 'tv' || s === 'van' ? (+b.dataset.g <= 5 ? 'tv' : 'van') : s, g: +b.dataset.g }));
  v.querySelectorAll('.island').forEach(b => b.onclick = () => openTopic(+b.dataset.ci));
  const ab = v.querySelector('#toAdvanced'); if (ab) ab.onclick = () => go('advanced', { g, s: subj.id });
  function openTopic(ci) {
    const T = tops[ci], sh = $('#sheet');
    const rows = (T.l.length ? T.l.map((t, li) => [t, li]) : [[T.t, -1]]).map(([t, li]) => {
      const r = resolveLesson(g, subj.id, ci, li), rec = p.lessons[lessonKey(g, subj.id, ci, li)];
      const ic = !r.gen ? '⏳' : r.kind === 'exam' ? '🏆' : r.kind === 'mixed' ? '🔁' : '📘';
      let wk = ''; if (r.kind === 'lesson' && li >= 0) { const nxt = T.l.slice(li).find(x => /Tuần \d+/.test(x)); if (nxt) wk = `<span class="wk">· ${nxt.match(/Tuần \d+/)[0]}</span>`; }
      return `<button class="lrow ${r.gen ? '' : 'soon'}" data-li="${li}"><span class="lic">${ic}</span><span class="lt">${esc(t)}${wk}${r.gen ? '' : '<small>Gấu đang soạn</small>'}</span>${rec ? starsHTML(rec.best) : ''}</button>`;
    }).join('');
    sh.innerHTML = `<div class="sheet-in"><div class="sheet-head"><b>${esc(T.t)}</b><button class="round" id="closeSheet">✕</button></div>${rows}</div>`;
    sh.classList.add('show');
    $('#closeSheet').onclick = () => sh.classList.remove('show');
    sh.onclick = e => { if (e.target === sh) sh.classList.remove('show'); };
    sh.querySelectorAll('.lrow').forEach(b => b.onclick = () => { if (b.classList.contains('soon')) return toast('🐼 Bài này Gấu đang soạn nhé!'); startLesson({ g, s: subj.id, ci, li: +b.dataset.li }); });
  }
  if (A.open != null && tops[A.open]) { setTimeout(() => { v.querySelector(`.island[data-ci="${A.open}"]`)?.scrollIntoView({ block: 'center' }); openTopic(A.open); }, 50); }
};

/* ---------- phòng thi ---------- */
SCREENS.exams = v => {
  const p = me(), g = p.grade, list = [];
  SUBJECTS(g).forEach(sj => topicsOf(g, sj.id).forEach((T, ci) => {
    const items = T.l.length ? T.l.map((t, li) => [t, li]) : [[T.t, -1]];
    items.forEach(([t, li]) => { if (/Đề thi|Đề kiểm tra|kiểm tra (Giữa|Cuối)|^Test/i.test(t) && !/Sách/.test(t)) { const r = resolveLesson(g, sj.id, ci, li); if (r.gen) list.push({ sj, ci, li, t: t === 'Đề thi' || /^Test/.test(t) ? T.t + ' – ' + t : t }); } });
  }));
  v.innerHTML = `${topbar('📝 Phòng thi')}
  <p class="muted">Đề mới mỗi lần làm, câu hỏi trộn từ các bài đã học, chấm thang điểm 10. Làm như thi thật: có đồng hồ, làm xong mới xem kết quả.</p>
  <div class="exam-list">${list.map((x, i) => `<button class="exam-card" data-i="${i}" style="--c:${x.sj.color}"><span>${x.sj.icon}</span><b>${esc(x.t)}</b><small>${x.sj.name} · ${x.sj.id === 'toan' ? 12 : 14} câu · 40 phút</small></button>`).join('') || '<p>Chưa có đề cho lớp này.</p>'}
  <button class="exam-card" id="quick" style="--c:#ffa726"><span>⚡</span><b>Đề tổng hợp nhanh</b><small>Toán · 10 câu · 15 phút</small></button></div>
  ${p.exams.length ? `<h3>Kết quả gần đây</h3><table class="tbl"><tr><th>Ngày</th><th>Đề</th><th>Điểm</th></tr>${p.exams.slice(0, 8).map(e => `<tr><td>${e.date}</td><td>${esc(e.title)}</td><td><b>${fmt(e.score)}</b></td></tr>`).join('')}</table>` : ''}`;
  v.querySelectorAll('.exam-card[data-i]').forEach(b => b.onclick = () => { const x = list[+b.dataset.i]; startLesson({ g, s: x.sj.id, ci: x.ci, li: x.li }); });
  $('#quick').onclick = () => { const gens = gensInRange(g, 'toan', 0, topicsOf(g, 'toan').length); if (!gens.length) return toast('Chưa có nội dung'); startExam({ g, s: 'toan', title: 'Đề tổng hợp nhanh', gen: () => pick(gens)(), n: 10, minutes: 15 }); };
};

/* ---------- nhà gấu trúc (thú nuôi) ---------- */
SCREENS.pandahome = v => {
  const p = me(), lv = PANDA_LEVELS[p.level], next = PANDA_LEVELS[p.level + 1];
  v.innerHTML = `${topbar('🐼 Nhà Gấu Trúc')}
  <div class="pet card"><div class="pet-scene"><div class="bamboo l">🎋</div>${panda(Math.round(200 * lv.size), 'bob pet-panda')}<div class="bamboo r">🎋</div><div class="badge">${lv.badge}</div></div>
  <h2>${lv.name}</h2>
  ${next ? `<p>Cho gấu ăn đủ ${MEALS_PER_LEVEL} bữa để lớn thành <b>${next.name}</b> ${next.badge}</p><div class="meals">${Array.from({ length: MEALS_PER_LEVEL }, (_, i) => `<i class="${i < p.meals ? 'on' : ''}">🍙</i>`).join('')}</div>` : '<p>Gấu đã trở thành Giáo sư! Bạn thật tuyệt vời! 🏆</p>'}
  <p class="muted">Mỗi lượt học đạt từ 80% trở lên = 1 bữa cho gấu.</p>
  <div class="actions"><button class="btn" id="feed">🎋 Cho gấu ăn thêm lá tre (10 lá)</button><button class="btn ghost" id="pet">🤗 Vuốt ve gấu</button></div></div>
  <div class="levels">${PANDA_LEVELS.map((l, i) => `<div class="lv ${i <= p.level ? 'on' : ''}"><span>${l.badge}</span><small>${l.name}</small></div>`).join('')}</div>`;
  $('#pet').onclick = () => { const im = v.querySelector('.pet-panda'); im.classList.remove('hop'); void im.offsetWidth; im.classList.add('hop'); SND.note(ri(0, 5)); toast(pick(['Gấu thích lắm! 🥰', 'Hihi, nhột quá!', 'Gấu thương bạn!'])); };
  $('#feed').onclick = () => {
    if (p.bamboo < 10) return toast('Cần 10 lá tre. Học thêm bài để có lá tre nhé!');
    p.bamboo -= 10; p.meals++; let msg = 'Gấu ăn ngon lành! 🍙';
    if (p.meals >= MEALS_PER_LEVEL && p.level < PANDA_LEVELS.length - 1) { p.meals = 0; p.level++; msg = `🎉 Gấu lớn lên: ${PANDA_LEVELS[p.level].name}!`; confetti(); SND.win(); } else SND.ok();
    save(); toast(msg); go('pandahome');
  };
};

/* ---------- tủ sticker ---------- */
SCREENS.stickers = v => {
  const p = me(), have = new Set(p.stickers);
  v.innerHTML = `${topbar(`🎒 Tủ sticker · ${have.size}/${STICKERS.length}`)}<p class="muted">Mỗi lượt học đúng từ 7/10 câu trở lên, con nhận một sticker mới.</p>
  <div class="stk-grid">${STICKERS.map((s, i) => `<div class="stk ${have.has(i) ? 'on' : ''}"><span>${have.has(i) ? s[0] : '❔'}</span><small>${have.has(i) ? s[1] : '???'}</small></div>`).join('')}</div>`;
};

/* ---------- phiếu bài tập in ra giấy ---------- */
SCREENS.worksheet = (v, A) => {
  const p = me(), g = A.g || p.grade, s = A.s || 'toan', tops = topicsOf(g, s);
  v.innerHTML = `${topbar('🖨️ Phiếu bài tập')}<div class="card no-print">
    <p class="muted">Chọn bài, Gấu tạo phiếu mới để in ra cho bé làm trên giấy. Có đáp án ở trang cuối.</p>
    <div class="form-row"><label>Lớp <select id="wg">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(x => `<option ${x === g ? 'selected' : ''}>${x}</option>`).join('')}</select></label>
    <label>Môn <select id="ws">${SUBJECTS(g).map(x => `<option value="${x.id}" ${x.id === s ? 'selected' : ''}>${x.name}</option>`).join('')}</select></label>
    <label>Số câu <select id="wn"><option>10</option><option selected>15</option><option>20</option></select></label></div>
    <label class="full">Bài / chủ đề <select id="wl">${tops.map((T, ci) => `<optgroup label="${esc(T.t)}">${(T.l.length ? T.l.map((t, li) => [t, li]) : [[T.t, -1]]).map(([t, li]) => resolveLesson(g, s, ci, li).gen ? `<option value="${ci}|${li}">${esc(t)}</option>` : '').join('')}</optgroup>`).join('')}</select></label>
    <button class="btn big" id="mk">Tạo phiếu</button></div><div id="sheetOut"></div>`;
  $('#wg').onchange = () => go('worksheet', { g: +$('#wg').value, s: $('#ws').value === 'tv' || $('#ws').value === 'van' ? (+$('#wg').value <= 5 ? 'tv' : 'van') : $('#ws').value });
  $('#ws').onchange = () => go('worksheet', { g, s: $('#ws').value });
  $('#mk').onclick = () => {
    const [ci, li] = $('#wl').value.split('|').map(Number), r = resolveLesson(g, s, ci, li), qs = buildQs(r.gen, +$('#wn').value);
    const letter = 'ABCD';
    $('#sheetOut').innerHTML = `<div class="ws"><div class="ws-head"><img src="assets/panda-t.png" width="60"><div><b>PandaSchool – Phiếu bài tập</b><br>${esc(subjName(g, s))} lớp ${g} · ${esc(r.title)}</div><div class="ws-name">Họ tên: ……………………<br>Ngày: ………………</div></div>
      <ol class="ws-q">${qs.map(q => `<li>${q.pass ? `<div class="passage">${q.pass}</div>` : ''}<div>${q.q.replace(/🔊[^<]*/, '')}</div>${q.art ? `<div class="art">${q.art}</div>` : ''}${q.type === 'input' ? `<div class="ws-line">Đáp số: ……………………… ${q.unit || ''}</div>` : `<div class="ws-ch">${q.ch.map((c, i) => `<span>${letter[i]}. ${c}</span>`).join('')}</div>`}</li>`).join('')}</ol>
      <div class="ws-ans"><h3>Đáp án</h3><ol>${qs.map(q => `<li>${q.type === 'input' ? fmt(+q.ans) + ' ' + (q.unit || '') : letter[q.a] + '. ' + q.ch[q.a]}</li>`).join('')}</ol></div></div>
      <div class="actions no-print"><button class="btn" onclick="window.print()">🖨️ In phiếu</button></div>`;
  };
};

/* ---------- góc phụ huynh ---------- */
SCREENS.parent = (v, A) => {
  const p = me();
  if (!A.ok) {
    const a = ri(6, 9), b = ri(6, 9);
    v.innerHTML = `${topbar('👨‍👩‍👧 Góc phụ huynh')}<div class="card center-col"><p>Dành cho ba mẹ. Vui lòng trả lời: <b>${a} × ${b} = ?</b></p><input class="txt" id="pin" inputmode="numeric" autocomplete="off"><button class="btn" id="ok">Vào</button></div>`;
    const t = () => { if (+$('#pin').value === a * b) go('parent', { ok: 1 }); else toast('Chưa đúng'); };
    $('#ok').onclick = t; $('#pin').onkeydown = e => { if (e.key === 'Enter') t(); };
    return;
  }
  const stats = SUBJECTS(p.grade).map(sj => {
    let done = 0, tot = 0, played = 0, r = 0, n = 0; const weak = [];
    topicsOf(p.grade, sj.id).forEach((T, ci) => (T.l.length ? T.l : [T.t]).forEach((t, li) => { tot++; const rec = p.lessons[lessonKey(p.grade, sj.id, ci, T.l.length ? li : -1)]; if (rec) { played++; r += rec.right; n += rec.total; if (rec.best >= 2) done++; if (rec.right / rec.total < .7) weak.push(t); } }));
    return { sj, done, tot, played, acc: n ? Math.round(r / n * 100) : null, weak };
  });
  v.innerHTML = `${topbar('👨‍👩‍👧 Góc phụ huynh')}
  <div class="card"><h3>${esc(p.name)} · Lớp ${p.grade}</h3><p>Chuỗi ngày học: <b>${p.streak}</b> · Lá tre: <b>${p.bamboo}</b> · Sticker: <b>${p.stickers.length}</b> · Gấu: <b>${PANDA_LEVELS[p.level].name}</b></p>
  <table class="tbl"><tr><th>Môn</th><th>Bài đã học</th><th>Bài vững</th><th>Tỉ lệ đúng</th></tr>${stats.map(x => `<tr><td>${x.sj.icon} ${x.sj.name}</td><td>${x.played}</td><td>${x.done}/${x.tot}</td><td>${x.acc == null ? '–' : `<span class="pill ${x.acc >= 70 ? 'g' : 'r'}">${x.acc}%</span>`}</td></tr>`).join('')}</table>
  ${stats.some(x => x.weak.length) ? `<h4>💡 Nên ôn thêm</h4><div>${stats.flatMap(x => x.weak.slice(0, 6).map(w => `<span class="pill r">${x.sj.icon} ${esc(w)}</span>`)).join(' ')}</div>` : ''}
  ${p.exams.length ? `<h4>📝 Điểm thi thử gần đây</h4><table class="tbl">${p.exams.slice(0, 6).map(e => `<tr><td>${e.date}</td><td>${esc(e.title)}</td><td><b>${fmt(e.score)}</b></td></tr>`).join('')}</table>` : ''}
  <h4>🎮 Điểm cao trò chơi</h4><div>${Object.entries(p.games).map(([k, s]) => `<span class="pill g">${(GAMES.find(x => x.id === k) || {}).name || k}: ${s}</span>`).join(' ') || '<span class="muted">Chưa chơi</span>'}</div></div>
  <div class="card"><h3>Cài đặt</h3>
    <label class="row"><input type="checkbox" id="free" ${DB.freePlay ? 'checked' : ''}> Cho chơi trò chơi tự do (không cần vé)</label>
    <label class="row">Lớp của bé: <select id="grade">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(g => `<option ${g === p.grade ? 'selected' : ''}>${g}</option>`).join('')}</select></label>
    <div class="actions" style="justify-content:flex-start"><button class="btn ghost sm" id="rename">✏️ Đổi tên</button><button class="btn ghost sm" id="export">💾 Sao lưu dữ liệu</button><button class="btn ghost sm" id="import">📂 Khôi phục</button><button class="btn red sm" id="del">🗑️ Xóa hồ sơ bé</button></div></div>`;
  $('#free').onchange = e => { DB.freePlay = e.target.checked; save(); };
  $('#grade').onchange = e => { p.grade = +e.target.value; save(); toast('Đã đổi sang lớp ' + p.grade); };
  $('#rename').onclick = () => { const n = prompt('Tên của bé:', p.name); if (n && n.trim()) { p.name = n.trim().slice(0, 16); save(); go('parent', { ok: 1 }); } };
  $('#export').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(DB)], { type: 'application/json' })); a.download = 'pandaschool-' + todayStr() + '.json'; a.click(); };
  $('#import').onclick = () => { const i = document.createElement('input'); i.type = 'file'; i.accept = '.json'; i.onchange = async () => { try { const d = JSON.parse(await i.files[0].text()); if (!d.profiles) throw 0; Object.assign(DB, d); save(); toast('Đã khôi phục'); go('profiles'); } catch (e) { toast('Tệp không hợp lệ'); } }; i.click(); };
  $('#del').onclick = () => { if (confirm(`Xóa toàn bộ tiến độ của ${p.name}? Không thể khôi phục.`)) { DB.profiles = DB.profiles.filter(x => x.id !== p.id); DB.current = DB.profiles[0]?.id || null; save(); go('profiles'); } };
};
