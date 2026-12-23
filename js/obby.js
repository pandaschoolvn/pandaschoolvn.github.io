/* PandaSchool – VƯỢT CHƯỚNG NGẠI: Gấu chạy qua một đường đầy chướng ngại. Mỗi bước là một câu hỏi có giờ đếm ngược:
   trả lời đúng kịp giờ thì Gấu nhảy qua, sai hoặc hết giờ thì Gấu rơi về cờ 🚩 gần nhất và mất 1 trái tim (có 3 tim).
   16 đường (đường 9–16 là hạng KHÓ, thêm 23/12), đường sau dài hơn, ít giờ hơn; qua đường trước mới mở đường sau. Câu hỏi lấy từ chương trình lớp của bé.
   Dữ liệu: p.obby = { best: {đường: sao}, tm: {đường: giây nhanh nhất}, runs, fall }. Nạp sau adventure.js. */
'use strict';
(() => {
  // [tên, biểu tượng, nền, số bước, giây mỗi câu, chướng ngại]
  const COURSES = [
    ['Cầu tre qua suối', '🎋', 'linear-gradient(#b2ebf2,#dcedc8)', 10, 25, ['🪵', '🌊', '🪨', '🦀']],
    ['Đầm lầy ếch xanh', '🐸', 'linear-gradient(#c5e1a5,#a5d6a7)', 12, 22, ['🐸', '🪷', '🐊', '🍄']],
    ['Hang dơi tối', '🦇', 'linear-gradient(#9fa8da,#d1c4e9)', 12, 20, ['🦇', '🕸️', '🪨', '💧']],
    ['Núi lửa phun', '🌋', 'linear-gradient(#ffab91,#ffe0b2)', 14, 18, ['🔥', '🌋', '🪨', '💨']],
    ['Sông băng trơn', '🧊', 'linear-gradient(#e1f5fe,#b3e5fc)', 14, 16, ['🧊', '❄️', '⛄', '🐧']],
    ['Cầu vồng trên mây', '🌈', 'linear-gradient(#f8bbd0,#e1bee7,#bbdefb)', 16, 14, ['☁️', '⚡', '🌪️', '🦅']],
    ['Đảo bay đêm sao', '🌌', 'linear-gradient(#5c6bc0,#b39ddb,#fff9c4)', 18, 13, ['⭐', '🌙', '🛸', '☄️']],
    ['Lâu đài rồng lửa', '🏰', 'linear-gradient(#ffcc80,#ef9a9a,#b0bec5)', 20, 12, ['🐉', '🔥', '🏰', '🗡️']],
    // hạng KHÓ (từ đường 9): vật cản mới, bục xa và nhỏ hơn, có câu hỏi khó, rơi nhiều thì mất tim
    ['Xưởng bánh răng', '⚙️', 'linear-gradient(#cfd8dc,#ffcc80)', 20, 24, ['⚙️', '🔩', '🧲', '🛠️']],
    ['Sân băng ma thuật', '⛸️', 'linear-gradient(#b2ebf2,#d1c4e9)', 20, 24, ['⛸️', '🧊', '❄️', '🐧']],
    ['Cối xay gió khổng lồ', '🎡', 'linear-gradient(#c8e6c9,#fff59d)', 20, 23, ['🎡', '🌀', '🌾', '💨']],
    ['Thành phố nhấp nháy', '🌃', 'linear-gradient(#5e35b1,#f06292)', 22, 23, ['🚦', '💡', '🌃', '🚕']],
    ['Rừng gai bóng đêm', '🌵', 'linear-gradient(#33691e,#8d6e63)', 22, 22, ['🌵', '🦔', '🕸️', '🌑']],
    ['Tháp đồng hồ', '🕰️', 'linear-gradient(#ffe082,#a1887f)', 22, 22, ['🕰️', '⏳', '🔔', '⚙️']],
    ['Bão vũ trụ', '☄️', 'linear-gradient(#1a237e,#ad1457)', 24, 21, ['☄️', '🛸', '🌠', '🪐']],
    ['Đấu trường huyền thoại', '👑', 'linear-gradient(#ffd54f,#e53935,#4a148c)', 24, 20, ['👑', '🔥', '⚡', '🗡️']],
  ];
  const HARD_FROM = 8;
  const CP = 4, HEARTS = 3;
  const O = p => { if (!p.obby) p.obby = { best: {}, runs: 0, fall: 0 }; return p.obby; };
  const mmss = s => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;
  const open = (p, i) => DB.freePlay || i === 0 || O(p).best[i - 1] > 0;

  function makeQ(p, ci) {
    if (!window.ADVENTURE) return null;
    const makers = [];
    for (let L = 0; L <= Math.min(7, ci + 2); L++) for (let k = 0; k < 3; k++) { const f = ADVENTURE.questionMaker(p.grade, L, k); if (f) makers.push(f); }
    const base = makers.length ? () => { for (let t = 0; t < 6; t++) { const q = pick(makers)(); if (q) return q; } return null; } : null;
    return base && ci >= HARD_FROM && ADVENTURE.mixHard ? ADVENTURE.mixHard(base, p.grade, .3 + .05 * (ci - HARD_FROM)) : base;
  }

  SCREENS.obby = (v) => {
    const p = me(), o = O(p);
    v.innerHTML = `${topbar('🏃 Vượt chướng ngại')}
      <p class="muted">🎮 <b>Đường 3D:</b> con điều khiển Gấu chạy, nhảy qua các bục trên không (bục di chuyển, bục sụp, dung nham, bệ bật nhảy). Rơi xuống thì quay về cờ 🚩 gần nhất. Tới mỗi <b>cổng ❓</b> phải trả lời đúng câu hỏi (có giờ đếm ngược) mới mở cổng; sai hoặc hết giờ mất 1 ❤️, hết 3 tim là phải chạy lại. Mỗi lượt chạy dùng 1 vé 🎟️ (đang có ${p.tickets} vé).</p>
      <div class="ob-list">${COURSES.map(([name, ic, bg, n, sec], i) => { const ok = open(p, i), b = o.best[i] || 0, tm = (o.tm || {})[i];
        const rec = DB.profiles.map(x => [((x.obby || {}).tm || {})[i], x.name]).filter(x => x[0]).sort((a, b) => a[0] - b[0])[0];
        return `${i === HARD_FROM ? '<h3 class="ob-h">🔥 Hạng KHÓ: vật cản mới, câu hỏi khó hơn. Cứ rơi 6 lần thì mất 1 tim!</h3>' : ''}<button class="ob-c ${ok ? '' : 'lock'}" data-i="${i}" style="background:${bg}" ${ok ? '' : 'disabled'}><span class="ob-ic">${ok ? ic : '🔒'}</span>
          <span class="ob-t"><b>${i + 1}. ${name}</b><small>${window.OBBY3D ? OBBY3D.buildCourse(i).gates.length + ' cổng câu hỏi' : n + ' bước'} · ${sec + (window.OBBY3D ? 6 : 0)} giây mỗi câu</small>${tm ? `<small>⏱️ Nhanh nhất của con: ${mmss(tm)}${rec && DB.profiles.length > 1 ? ` · 🏅 Nhà mình: ${esc(rec[1])} ${mmss(rec[0])}` : ''}</small>` : ''}${b ? starsHTML(b) : ok ? '<small>Chưa vượt qua</small>' : '<small>Vượt đường trước để mở</small>'}</span></button>`; }).join('')}</div>
      <p class="muted center">Đã chạy ${o.runs} lượt · ngã ${o.fall} lần · vượt ${Object.keys(o.best).length}/${COURSES.length} đường</p>`;
    v.querySelectorAll('.ob-c').forEach(b => b.onclick = () => {
      const i = +b.dataset.i, next = makeQ(p, i); if (!next) return toast('Lớp này chưa có câu hỏi');
      if (!useTicket(p, 'chạy')) return;
      go('obrun', { ci: i, next });
    });
  };

  SCREENS.obrun = (v, A) => {
    const p = me(), o = O(p), [name, ic, bg, N, SEC, obs] = COURSES[A.ci];
    const R = { pos: 0, cp: 0, hearts: HEARTS, right: 0, wrong: 0, lock: false, sub: {}, t0: 0 };
    const tiles = Array.from({ length: N + 1 }, (_, i) => i === 0 ? '🏁' : i === N ? '🏆' : i % CP === 0 ? '🚩' : obs[(i * 7 + A.ci) % obs.length]);
    function track(anim) {
      return `<div class="ob-track" style="background:${bg}">${tiles.map((t, i) => `<div class="ob-tile ${i < R.pos ? 'past' : ''} ${i === R.pos ? 'here' : ''} ${i % CP === 0 && i ? 'cp' : ''}">
        <span class="ob-ob">${i === R.pos ? '' : t}</span>${i === R.pos ? `<span class="ob-me ${anim || ''}">${panda(46)}</span>` : ''}</div>`).join('')}</div>`;
    }
    function render(anim) {
      if (R.pos >= N) return finish(true);
      const q = R.q = A.next(); R.lock = false;
      if (!q) return finish(false);
      v.innerHTML = `<div class="qtop"><button class="round" id="quit" aria-label="Thoát">✕</button><div class="pbar"><i id="tbar" style="width:100%"></i></div>
        <div class="cnt">${'❤️'.repeat(R.hearts)}${'🤍'.repeat(HEARTS - R.hearts)}</div></div>
        <div class="ob-head">${ic} <b>${name}</b> · bước ${R.pos + 1}/${N} · chướng ngại: ${tiles[R.pos + 1]}</div>
        ${track(anim)}
        <div class="card">${qBody(q)}</div>${answerView(q)}`;
      v.querySelector('.ob-tile.here')?.scrollIntoView({ inline: 'center', block: 'nearest' });
      $('#quit').onclick = () => { if (confirm('Dừng chạy đường này?')) go('obby'); };
      v.querySelectorAll('.ch').forEach(b => b.onclick = () => answer(+b.dataset.i));
      R.t0 = Date.now();
      R.tick = every(() => {
        const el = (Date.now() - R.t0) / 1000, tb = $('#tbar');
        if (tb) { tb.style.width = Math.max(0, 100 - el / SEC * 100) + '%'; tb.style.background = el > SEC * .7 ? '#ef5350' : ''; }
        if (el >= SEC) answer(-1);
      }, 200);
    }
    function answer(k) {
      if (R.lock) return; R.lock = true; clearInterval(R.tick);
      const q = R.q, ok = k === q.a;
      v.querySelectorAll('.ch').forEach((b, j) => { b.disabled = true; if (j === q.a) b.classList.add('ok'); else if (j === k) b.classList.add('no'); else b.classList.add('dim'); });
      let msg, anim;
      if (ok) { R.right++; R.sub[q._s] = (R.sub[q._s] || 0) + 1; R.pos++; if (R.pos % CP === 0) R.cp = R.pos; msg = R.pos % CP === 0 && R.pos < N ? `🚩 ${pick(PRAISE)} Tới cờ mới, rơi sẽ quay lại đây!` : `🦘 ${pick(PRAISE)} Gấu nhảy qua!`; anim = 'jump'; SND.ok(); }
      else { R.wrong++; R.hearts--; o.fall++; R.pos = R.cp; msg = k < 0 ? '⏰ Hết giờ! Gấu trượt chân rơi xuống!' : '😵 Gấu trượt chân rơi xuống!'; anim = 'fall'; SND.no(); }
      const fb = $('#fb'), end = R.hearts <= 0 || R.pos >= N;
      fb.className = 'feedback show ' + (ok ? 'good' : 'bad');
      fb.innerHTML = `<div class="in"><div class="msg"><b>${msg}</b><span>${ok ? '' : `Đáp án đúng: <u>${q.ch[q.a]}</u>. ${q.ex || ''} ${R.hearts > 0 ? `Quay lại bước ${R.cp + 1}.` : ''}`}</span></div><button class="btn ${ok ? '' : 'red'}" id="goOn">${end ? 'Xem kết quả' : 'Chạy tiếp 🏃'}</button></div>`;
      $('#goOn').onclick = () => { fb.className = 'feedback'; if (R.hearts <= 0) finish(false); else render(anim); };
    }
    function finish(win) {
      if (R.done) return; R.done = true; $('#fb').className = 'feedback'; stopTimers();
      o.runs++;
      const first = win && !o.best[A.ci], stars = win ? R.hearts : 0, out = [];
      if (win) {
        o.best[A.ci] = Math.max(o.best[A.ci] || 0, stars);
        const leaf = first ? 40 + 20 * A.ci : 10 + 3 * A.ci; p.bamboo += leaf; out.push(`🎋 +${leaf} lá tre`);
        if (first) { p.bamboo += 20; out.push('🎋 Lần đầu vượt đường: +20 lá tre'); }
        if (first && A.ci < COURSES.length - 1) out.push(`🔓 Mở đường mới: ${COURSES[A.ci + 1][1]} ${COURSES[A.ci + 1][0]}`);
        if (window.ISLAND && stars === HEARTS) { const s = ISLAND.I(p); s.inv.vang = (s.inv.vang || 0) + 1; out.push('🧱 Không ngã lần nào: +1 khối Vàng cho Đảo Gấu'); }
      }
      if (window.HERO) {
        const h = HERO.H(p); h.day.runs++; let xp = R.right * 6 + (win ? 30 : 0); if (h.day.runs > HERO.TIRED_AFTER) xp /= 2;
        const map = { toan: 'tt', tv: 'nt', van: 'nt', en: 'nn' }, subs = Object.entries(R.sub);
        subs.slice(1).forEach(([s, n]) => h.st[map[s]] += n);
        out.unshift(...HERO.gain(p, xp, subs.length ? map[subs[0][0]] : null, subs.length ? subs[0][1] : 0));
      }
      save(); if (win) { confetti(90); SND.win(); }
      v.innerHTML = `<div class="result">${win ? `<div class="ob-win">${ic}🏆</div>` : panda(120, 'shake')}
        <h2>${win ? `Vượt qua ${name}!` : `Hết tim rồi! Gấu đã tới bước ${Math.max(R.cp, R.pos)}/${N}.`}</h2>
        ${win ? `<div class="bigstars">${[0, 1, 2].map(i => `<i class="${i < stars ? 'on' : ''}">★</i>`).join('')}</div>` : ''}
        <div class="score">Đúng <b>${R.right}</b> · Sai <b>${R.wrong}</b></div>
        <div class="rewards">${out.map(r => `<span class="rw">${r}</span>`).join('')}</div>
        <div class="actions">${win && A.ci < COURSES.length - 1 ? '<button class="btn" id="nx">➡️ Đường tiếp theo (1 🎟️)</button>' : ''}<button class="btn ${win ? 'ghost' : ''}" id="again">🔁 Chạy lại (1 🎟️)</button><button class="btn ghost" data-go="obby">🗺️ Các đường</button></div></div>`;
      $('#again').onclick = () => { if (useTicket(p, 'chạy')) go('obrun', { ci: A.ci, next: makeQ(p, A.ci) }); };
      if ($('#nx')) $('#nx').onclick = () => { if (useTicket(p, 'chạy')) go('obrun', { ci: A.ci + 1, next: makeQ(p, A.ci + 1) }); };
    }
    render();
  };

  const oldHome = SCREENS.home;
  SCREENS.home = (v, A) => {
    oldHome(v, A);
    const p = me(); if (!p) return; const o = O(p);
    v.querySelector('.village')?.insertAdjacentHTML('beforeend', `<button class="house" style="--c:#7e57c2" data-go="obby"><span class="roof"></span><span class="ic">🏃</span><b>Vượt chướng ngại</b><small>${Object.keys(o.best).length}/${COURSES.length} đường · trả lời nhanh để nhảy</small></button>`);
  };
  if (window.HERO) HERO.BADGES.push(['obby6', '🌈', 'Vua vượt rào', 'Vượt 6 đường chướng ngại', p => [p.obby ? Object.keys(p.obby.best).length : 0, 6]]);
  if (window.HERO) HERO.BADGES.push(['obby16', '👑', 'Huyền thoại vượt rào', 'Vượt cả 16 đường chướng ngại', p => [p.obby ? Object.keys(p.obby.best).length : 0, 16]]);
  window.OBBY = { COURSES, O, makeQ, HARD_FROM, mmss };
})();
