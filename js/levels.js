/* PandaSchool – Hành trình của Gấu: điểm kinh nghiệm (XP), level 1–100, danh hiệu, chỉ số theo môn, huy hiệu.
   Hai cột trái / phải trên màn hình rộng (ẩn khi bé đang làm bài, chơi trò). Nạp sau fun.js, luyenthi.js. */
'use strict';
(() => {
  const MAX_LV = 100;
  const need = L => 50 + 15 * L;                       // XP để từ level L lên L+1
  const TIRED_AFTER = 12;                              // sau 12 lượt học trong ngày: XP còn một nửa (nhắc bé nghỉ)
  const GAME_XP_DAY = 40;                              // XP từ trò chơi tối đa mỗi ngày: muốn lên level phải học

  /* danh hiệu: mỗi 10 level một bậc */
  const TITLES = [
    [1, '🌱', 'Gấu Tập Sự', '#81c784'], [10, '🧭', 'Gấu Thám Hiểm', '#4fc3f7'], [20, '📘', 'Gấu Chăm Học', '#5c6bc0'],
    [30, '🛡️', 'Hiệp Sĩ Tre', '#26a69a'], [40, '🦉', 'Gấu Thông Thái', '#8d6e63'], [50, '🔮', 'Pháp Sư Tri Thức', '#ab47bc'],
    [60, '⭐', 'Hiệp Sĩ Ánh Sao', '#ffb300'], [70, '🦸', 'Gấu Anh Hùng', '#ef5350'], [80, '🐉', 'Đại Sư Gấu', '#00897b'], [90, '👑', 'Gấu Huyền Thoại', '#ff8f00'],
  ];
  const titleOf = lv => TITLES.filter(t => lv >= t[0]).pop();
  const nextTitle = lv => TITLES.find(t => t[0] > lv);

  /* chỉ số sức mạnh */
  const STATS = [['tt', '🧮', 'Trí tuệ', 'Toán', '#ff8a65'], ['nt', '📖', 'Ngôn từ', 'Tiếng Việt, Ngữ văn', '#4fc3f7'], ['nn', '🌍', 'Ngoại ngữ', 'Tiếng Anh', '#ba68c8'], ['px', '⚡', 'Phản xạ', 'Trò chơi, Đấu trường', '#ffca28']];
  const statOf = s => s === 'toan' ? 'tt' : s === 'tv' || s === 'van' ? 'nt' : s === 'en' ? 'nn' : null;

  function H(p) {
    if (!p.hero) {
      // lần đầu: quy đổi những gì bé đã học thành XP ban đầu
      const h = p.hero = { xp: 0, lv: 1, st: { tt: 0, nt: 0, nn: 0, px: 0 }, n: { les: 0, perf: 0, exam: 0, lt: 0, game: 0, arena: 0, goal: 0, streak: p.streak || 0 }, b: {}, day: { date: '', xp: 0, game: 0, runs: 0 } };
      let xp = 0;
      Object.entries(p.lessons || {}).forEach(([k, r]) => {
        const parts = k.split('|'), s = parts[0] === 'adv' ? parts[2] : parts[1], st = statOf(s);
        if (st) h.st[st] += r.right || 0;
        h.n.les += r.plays || 0; xp += (r.right || 0) * 10;
      });
      h.n.exam = (p.exams || []).length;
      h.n.game = Object.keys(p.games || {}).length;
      h.st.px += h.n.game * 10; xp += h.n.game * 10;
      addXP(h, xp);
    }
    const h = p.hero, t = todayStr();
    if (h.day.date !== t) h.day = { date: t, xp: 0, game: 0, runs: 0 };
    return h;
  }
  function addXP(h, xp) {
    const before = h.lv; h.xp += xp;
    while (h.lv < MAX_LV && h.xp >= need(h.lv)) { h.xp -= need(h.lv); h.lv++; }
    if (h.lv >= MAX_LV) h.xp = 0;
    return h.lv - before;
  }

  /* huy hiệu: [id, icon, tên, mô tả, (p, h) => [đang có, cần]] */
  const totalRight = h => h.st.tt + h.st.nt + h.st.nn;
  const BADGES = [
    ['first', '🐣', 'Bước đầu tiên', 'Học xong bài đầu tiên', (p, h) => [h.n.les, 1]],
    ['les20', '📗', 'Chăm chỉ', 'Học 20 lượt bài', (p, h) => [h.n.les, 20]],
    ['les100', '📚', 'Mọt sách nhí', 'Học 100 lượt bài', (p, h) => [h.n.les, 100]],
    ['les300', '🏛️', 'Thư viện biết đi', 'Học 300 lượt bài', (p, h) => [h.n.les, 300]],
    ['perf1', '💯', 'Điểm tuyệt đối', 'Đúng hết một lượt bài', (p, h) => [h.n.perf, 1]],
    ['perf20', '🌟', 'Bậc thầy chính xác', '20 lượt đúng hết', (p, h) => [h.n.perf, 20]],
    ['str3', '🔥', 'Lửa nhỏ', 'Học 3 ngày liền', (p, h) => [h.n.streak, 3]],
    ['str7', '☄️', 'Một tuần bền bỉ', 'Học 7 ngày liền', (p, h) => [h.n.streak, 7]],
    ['str30', '🌋', 'Không bỏ cuộc', 'Học 30 ngày liền', (p, h) => [h.n.streak, 30]],
    ['goal10', '🎯', 'Đúng hẹn', '10 ngày học đủ mục tiêu', (p, h) => [h.n.goal, 10]],
    ['tt100', '🧮', 'Nhà toán học nhí', '100 câu Toán đúng', (p, h) => [h.st.tt, 100]],
    ['tt1000', '📐', 'Thần đồng Toán', '1.000 câu Toán đúng', (p, h) => [h.st.tt, 1000]],
    ['nt100', '✏️', 'Cây bút nhỏ', '100 câu Tiếng Việt đúng', (p, h) => [h.st.nt, 100]],
    ['nt1000', '📜', 'Nhà văn nhí', '1.000 câu Tiếng Việt đúng', (p, h) => [h.st.nt, 1000]],
    ['nn100', '🔤', 'Hello bạn mới', '100 câu Tiếng Anh đúng', (p, h) => [h.st.nn, 100]],
    ['nn1000', '🗽', 'Nói tiếng Anh như gió', '1.000 câu Tiếng Anh đúng', (p, h) => [h.st.nn, 1000]],
    ['all50', '🌈', 'Toàn diện', 'Mỗi môn đúng 50 câu', (p, h) => [Math.min(h.st.tt, h.st.nt, h.st.nn), 50]],
    ['exam1', '📝', 'Dũng cảm đi thi', 'Làm 1 đề thi', (p, h) => [h.n.exam, 1]],
    ['exam10', '🎓', 'Sĩ tử', 'Làm 10 đề thi', (p, h) => [h.n.exam, 10]],
    ['lt5', '🏅', 'Đấu sĩ Luyện thi', 'Thi 5 vòng Luyện thi', (p, h) => [h.n.lt, 5]],
    ['arena5', '⚔️', 'Võ sĩ', '5 trận Đấu trường', (p, h) => [h.n.arena, 5]],
    ['game10', '🎮', 'Tay chơi khéo', 'Chơi 10 lượt trò chơi', (p, h) => [h.n.game, 10]],
    ['lv10', '🧭', 'Nhà thám hiểm', 'Đạt level 10', (p, h) => [h.lv, 10]],
    ['lv30', '🛡️', 'Hiệp sĩ', 'Đạt level 30', (p, h) => [h.lv, 30]],
    ['lv60', '⭐', 'Ngôi sao', 'Đạt level 60', (p, h) => [h.lv, 60]],
    ['lv100', '👑', 'Huyền thoại', 'Đạt level 100', (p, h) => [h.lv, 100]],
    ['right5k', '🏔️', 'Leo đỉnh tri thức', '5.000 câu đúng', (p, h) => [totalRight(h), 5000]],
  ];
  function checkBadges(p, h) {
    const got = [];
    BADGES.forEach(b => { if (h.b[b[0]]) return; const [c, n] = b[4](p, h); if (c >= n) { h.b[b[0]] = todayStr(); got.push(b); } });
    return got;
  }

  /** cộng XP sau một lượt; trả về các dòng thưởng để hiện ở màn hình kết quả */
  function gain(p, xp, stat, statAdd, count) {
    const h = H(p), out = [];
    h.n.streak = Math.max(h.n.streak, p.streak || 0);
    if (count) count(h);
    if (stat) h.st[stat] += statAdd;
    xp = Math.round(xp);
    if (xp > 0) {
      h.day.xp += xp;
      const t0 = titleOf(h.lv), up = addXP(h, xp), t1 = titleOf(h.lv);
      out.push(`⭐ +${xp} XP`);
      if (up) out.push(`🆙 Lên level ${h.lv}!`);
      if (t1 !== t0) out.push(`🎖️ Danh hiệu mới: ${t1[1]} ${t1[2]}`);
    }
    checkBadges(p, h).forEach(b => out.push(`${b[1]} Huy hiệu: ${b[2]}`));
    return out;
  }

  /* ---- gắn vào thưởng sau mỗi lượt học / thi / luyện thi / đấu trường ---- */
  const oldGive = giveRewards;
  giveRewards = function (p, right, total, kind) {
    const out = oldGive(p, right, total, kind), A = ROUTE.args || {}, h = H(p);
    const pct = total ? right / total : 0;
    h.day.runs++;
    let xp = right * (kind === 'exam' ? 15 : 10) + (pct >= .8 ? 20 : 0) + (right === total ? 30 : 0);
    const tired = h.day.runs > TIRED_AFTER; if (tired) xp /= 2;
    const stat = kind === 'arena' ? 'px' : statOf(A.s);
    const goalHit = p.day && p.day.done === DAILY_GOAL;
    const extra = gain(p, xp, stat, right, n => {
      if (kind === 'arena') n.n.arena++; else if (kind === 'exam') n.n.exam++; else if (ROUTE.name === 'ltround') n.n.lt++; else n.n.les++;
      if (right === total && kind !== 'arena') n.n.perf++;
      if (goalHit) n.n.goal++;
    });
    if (tired) extra.push('😴 Gấu hơi mệt: XP còn một nửa, nghỉ ngơi rồi học tiếp nhé');
    out.push(...extra); save(); return out;
  };
  /* trò chơi: ít XP, có trần mỗi ngày */
  const oldEnd = gameEnd;
  gameEnd = function (area, id, score, msg) {
    oldEnd(area, id, score, msg);
    const p = me(), h = H(p), room = Math.max(0, GAME_XP_DAY - h.day.game), xp = Math.min(room, 10, Math.max(2, Math.round(score / 10)));
    h.day.game += xp;
    const out = gain(p, xp, 'px', Math.max(1, Math.round(score / 10)), n => n.n.game++);
    if (!room) out.push('🎮 Hôm nay trò chơi đã đủ XP, học bài để lên level nhé');
    save();
    area.querySelector('.rewards')?.insertAdjacentHTML('beforeend', out.map(r => `<span class="rw">${r}</span>`).join(''));
    renderSides();
  };

  /* ---------- giao diện ---------- */
  const auraPanda = (h, px) => { const t = titleOf(h.lv); return `<div class="aura" style="--ac:${t[3]};width:${px + 30}px;height:${px + 30}px">${panda(px)}<span class="aura-badge">${t[1]}</span></div>`; };
  const xpBar = h => h.lv >= MAX_LV ? `<div class="xpbar max"><i style="width:100%"></i><span>Level tối đa!</span></div>`
    : `<div class="xpbar"><i style="width:${Math.min(100, h.xp / need(h.lv) * 100)}%"></i><span>${h.xp}/${need(h.lv)} XP</span></div>`;
  const statBars = h => { const mx = Math.max(50, ...STATS.map(s => h.st[s[0]])); return `<div class="stats">${STATS.map(([k, ic, name, , c]) => `<div class="stat"><span title="${name}">${ic}</span><div class="sbar"><i style="width:${h.st[k] / mx * 100}%;background:${c}"></i></div><b>${fmt(h.st[k])}</b></div>`).join('')}</div>`; };
  function nearBadges(p, h, k) {
    return BADGES.filter(b => !h.b[b[0]]).map(b => { const [c, n] = b[4](p, h); return [b, c, n, c / n]; }).sort((a, b) => b[3] - a[3]).slice(0, k);
  }
  const badgeRow = ([b, c, n]) => `<div class="nb"><span>${b[1]}</span><div><b>${b[2]}</b><small>${b[3]}</small><div class="sbar"><i style="width:${Math.min(100, c / n * 100)}%"></i></div></div><em>${fmt(Math.min(c, n))}/${fmt(n)}</em></div>`;

  // màn hình có hai cột bên: chỉ các trang chọn bài; khi đang làm bài / chơi thì ẩn để bé tập trung
  const SIDE_ON = ['home', 'map', 'advanced', 'luyenthi', 'exams', 'games', 'handbook', 'stickers', 'pandahome', 'arena', 'adventure', 'mine', 'wardrobe', 'obby'];
  function renderSides() {
    let L = $('#sideL'), R = $('#sideR');
    if (!L) { document.body.insertAdjacentHTML('beforeend', '<aside id="sideL" class="side"></aside><aside id="sideR" class="side"></aside>'); L = $('#sideL'); R = $('#sideR'); }
    const p = me(), on = p && SIDE_ON.includes(ROUTE.name);
    document.body.classList.toggle('with-sides', !!on);
    if (!on) { L.innerHTML = R.innerHTML = ''; return; }
    const h = H(p), t = titleOf(h.lv), nt = nextTitle(h.lv), got = BADGES.filter(b => h.b[b[0]]);
    L.innerHTML = `<div class="side-card hero-side" style="--ac:${t[3]}">
      ${auraPanda(h, 96)}
      <div class="lv-big">Level <b>${h.lv}</b></div><div class="title-tag">${t[1]} ${t[2]}</div>
      ${xpBar(h)}
      <small class="muted">${nt ? `Còn ${nt[0] - h.lv} level nữa thành ${nt[1]} ${nt[2]}` : 'Danh hiệu cao nhất rồi!'}</small>
      <h4>Chỉ số sức mạnh</h4>${statBars(h)}
      <button class="btn sm" data-go="hero">🌟 Xem hành trình</button></div>`;
    R.innerHTML = `<div class="side-card">
      <h4>☀️ Hôm nay</h4><div class="today"><b>+${h.day.xp}</b> XP · ${h.day.runs} lượt học</div>
      ${h.day.runs > TIRED_AFTER ? '<small class="muted">😴 Học nhiều rồi, nghỉ mắt một chút nhé!</small>' : ''}
      <h4>🎯 Huy hiệu sắp đạt</h4>${nearBadges(p, h, 3).map(badgeRow).join('') || '<small>Đã có đủ huy hiệu!</small>'}
      <h4>🏅 Bộ sưu tập <small>${got.length}/${BADGES.length}</small></h4>
      <div class="mini-badges">${got.slice(-12).map(b => `<span title="${esc(b[2])}">${b[1]}</span>`).join('') || '<small class="muted">Học bài để nhận huy hiệu đầu tiên!</small>'}</div></div>`;
  }
  const oldGo = go;
  go = function (name, args) { oldGo(name, args); renderSides(); };

  /* thanh level gọn trên trang chủ (màn hình hẹp không có cột bên) */
  const oldHome = SCREENS.home;
  SCREENS.home = (v, A) => {
    oldHome(v, A);
    const p = me(), h = H(p), t = titleOf(h.lv);
    v.querySelector('.home-top')?.insertAdjacentHTML('afterend', `<button class="hero-strip" data-go="hero" style="--ac:${t[3]}"><span class="hs-ic">${t[1]}</span><span class="hs-txt"><b>Level ${h.lv} · ${t[2]}</b>${xpBar(h)}</span><span class="hs-go">▶</span></button>`);
    const ph = v.querySelector('.village [data-go="pandahome"]');
    ph?.insertAdjacentHTML('beforebegin', `<button class="house" style="--c:#ffa000" data-go="hero"><span class="roof"></span><span class="ic">🌟</span><b>Hành trình</b><small>Level ${h.lv} · ${Object.keys(h.b).length} huy hiệu</small></button>`);
  };

  /* biểu đồ mạng nhện 4 chỉ số */
  function radar(h) {
    const mx = Math.max(50, ...STATS.map(s => h.st[s[0]])), c = 110, R = 80;
    const pt = (i, r) => { const a = -Math.PI / 2 + i * Math.PI / 2; return [c + r * Math.cos(a), c + r * Math.sin(a)]; };
    const ring = f => STATS.map((_, i) => pt(i, R * f).join(',')).join(' ');
    const val = STATS.map((s, i) => pt(i, R * Math.max(.06, h.st[s[0]] / mx)).join(',')).join(' ');
    return `<svg viewBox="0 0 220 220" class="radar">${[.25, .5, .75, 1].map(f => `<polygon points="${ring(f)}" class="rg"/>`).join('')}
      ${STATS.map((_, i) => { const [x, y] = pt(i, R); return `<line x1="${c}" y1="${c}" x2="${x}" y2="${y}" class="rg"/>`; }).join('')}
      <polygon points="${val}" class="rv"/>
      ${STATS.map((s, i) => { const [x, y] = pt(i, R + 20); return `<text x="${x}" y="${y + 6}" text-anchor="middle">${s[1]}</text>`; }).join('')}</svg>`;
  }

  /* trang Hành trình của Gấu */
  SCREENS.hero = v => {
    const p = me(), h = H(p), t = titleOf(h.lv), nt = nextTitle(h.lv);
    v.innerHTML = `${topbar('🌟 Hành trình của Gấu')}
    <section class="card hero-main" style="--ac:${t[3]}">
      ${auraPanda(h, 140)}
      <div class="hm-txt"><div class="lv-big">Level <b>${h.lv}</b><small>/${MAX_LV}</small></div><div class="title-tag">${t[1]} ${t[2]}</div>
        ${xpBar(h)}<p class="muted">${nt ? `Còn <b>${nt[0] - h.lv}</b> level nữa để thành <b>${nt[1]} ${nt[2]}</b>.` : 'Gấu đã là Huyền Thoại! Giỏi quá!'}</p></div>
    </section>
    <section class="card"><h3>🗺️ Con đường danh hiệu</h3><div class="titles">${TITLES.map(x => `<div class="ti ${h.lv >= x[0] ? 'on' : ''}" style="--ac:${x[3]}"><span>${h.lv >= x[0] ? x[1] : '🔒'}</span><b>${x[2]}</b><small>Level ${x[0]}</small></div>`).join('')}</div></section>
    <section class="card stat-card"><h3>💪 Chỉ số sức mạnh</h3><div class="stat-wrap">${radar(h)}
      <div class="stat-list">${STATS.map(([k, ic, name, from, c]) => `<div class="sl" style="--c:${c}"><span>${ic}</span><div><b>${name}: ${fmt(h.st[k])}</b><small>Tăng khi học ${from}</small></div></div>`).join('')}
      <p class="muted">${(() => { const lo = STATS.slice(0, 3).reduce((a, b) => h.st[a[0]] <= h.st[b[0]] ? a : b); return `Gợi ý: luyện thêm <b>${lo[3]}</b> để Gấu mạnh đều hơn nhé!`; })()}</p></div></div></section>
    <section class="card"><h3>🏅 Huy hiệu <small>${Object.keys(h.b).length}/${BADGES.length}</small></h3>
      <div class="badges">${BADGES.map(b => { const ok = h.b[b[0]], [c, n] = b[4](p, h); return `<div class="bd ${ok ? 'on' : ''}"><span>${ok ? b[1] : '❔'}</span><b>${b[2]}</b><small>${b[3]}</small>${ok ? `<em>✓ ${ok.split('-').reverse().join('/')}</em>` : `<div class="sbar"><i style="width:${Math.min(100, c / n * 100)}%"></i></div>`}</div>`; }).join('')}</div></section>
    <section class="card how"><h3>❓ Nhận XP thế nào?</h3><ul>
      <li>Mỗi câu đúng khi học bài: <b>+10 XP</b>; khi làm đề thi: <b>+15 XP</b>.</li>
      <li>Đạt từ 8/10: thêm <b>+20 XP</b>. Đúng hết cả lượt: thêm <b>+30 XP</b>.</li>
      <li>Trò chơi chỉ cho ít XP (tối đa ${GAME_XP_DAY} XP mỗi ngày): muốn lên level nhanh thì phải học bài!</li>
      <li>Sau ${TIRED_AFTER} lượt học trong một ngày, Gấu mệt nên XP còn một nửa. Học vừa đủ, nghỉ ngơi là giỏi nhất.</li></ul></section>`;
  };

  window.HERO = { H, need, TITLES, BADGES, titleOf, renderSides, gain, TIRED_AFTER };
  renderSides();
})();
