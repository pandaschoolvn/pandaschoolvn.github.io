/* PandaSchool – Phiêu lưu của Gấu: bản đồ 8 vùng, mỗi vùng 5 quái + 1 Boss. Trả lời đúng để đánh quái.
   Câu hỏi lấy từ chương trình lớp của bé (Toán, Tiếng Việt / Ngữ văn, Tiếng Anh), vùng sau ứng với phần sau của năm học.
   Có trang bị (vũ khí, áo giáp, thú cưng), kỹ năng mở theo level, bảng xếp hạng các bé trong nhà.
   Dữ liệu: p.journey = { g: {lớp: {chặng: sao}}, eq: {w, a, p}, bag: [mã đồ], kill, boss, win, lose }. Nạp sau levels.js. */
'use strict';
(() => {
  const LANDS = [
    { name: 'Rừng Tre Xanh', icon: '🌳', bg: 'linear-gradient(#c8e6c9,#f1f8e9)', mon: [['🐛', 'Sâu Róm'], ['🕷️', 'Nhện Tơ'], ['🦇', 'Dơi Đêm'], ['🐍', 'Rắn Lục'], ['🐗', 'Lợn Rừng']], boss: ['🦍', 'Khỉ Đột Gầm Gừ'] },
    { name: 'Sa Mạc Cát Vàng', icon: '🏜️', bg: 'linear-gradient(#ffe0b2,#fff8e1)', mon: [['🦎', 'Thằn Lằn'], ['🌵', 'Xương Rồng Gai'], ['🦂', 'Bọ Cạp'], ['🐫', 'Lạc Đà Cáu'], ['🦅', 'Kền Kền']], boss: ['🦂', 'Vua Bọ Cạp'] },
    { name: 'Biển Xanh Thẳm', icon: '🌊', bg: 'linear-gradient(#b3e5fc,#e1f5fe)', mon: [['🦀', 'Cua Kìm'], ['🐡', 'Cá Nóc'], ['🐙', 'Bạch Tuộc'], ['🦈', 'Cá Mập'], ['🐊', 'Cá Sấu']], boss: ['🦑', 'Mực Khổng Lồ'] },
    { name: 'Núi Băng', icon: '🏔️', bg: 'linear-gradient(#e3f2fd,#ffffff)', mon: [['⛄', 'Người Tuyết'], ['🦭', 'Hải Cẩu'], ['🐺', 'Sói Tuyết'], ['🦉', 'Cú Tuyết'], ['🐻‍❄️', 'Gấu Băng']], boss: ['🐲', 'Rồng Băng'] },
    { name: 'Núi Lửa Đỏ', icon: '🌋', bg: 'linear-gradient(#ffccbc,#fff3e0)', mon: [['🔥', 'Đốm Lửa'], ['🦎', 'Kỳ Nhông Lửa'], ['🦏', 'Tê Giác'], ['🦖', 'Khủng Long'], ['🐃', 'Trâu Lửa']], boss: ['🐉', 'Rồng Lửa'] },
    { name: 'Lâu Đài Bóng Đêm', icon: '🏰', bg: 'linear-gradient(#d1c4e9,#f3e5f5)', mon: [['👻', 'Ma Nhỏ'], ['💀', 'Bộ Xương'], ['🦇', 'Dơi Ma'], ['🕸️', 'Lưới Nhện Ma'], ['🧙', 'Phù Thủy']], boss: ['👹', 'Quỷ Đỏ'] },
    { name: 'Đảo Mây Sấm', icon: '☁️', bg: 'linear-gradient(#cfd8dc,#eceff1)', mon: [['🌪️', 'Lốc Xoáy'], ['⚡', 'Tia Sét'], ['🦅', 'Đại Bàng'], ['🐝', 'Ong Bão'], ['🌩️', 'Mây Đen']], boss: ['🦁', 'Sư Tử Sấm'] },
    { name: 'Thiên Hà Xa Xôi', icon: '🌌', bg: 'linear-gradient(#c5cae9,#e8eaf6)', mon: [['☄️', 'Thiên Thạch'], ['👾', 'Quái Không Gian'], ['🛸', 'Đĩa Bay'], ['🤖', 'Robot Sắt'], ['🪐', 'Hành Tinh Quậy']], boss: ['👽', 'Vua Ngân Hà'] },
  ];
  const NL = LANDS.length, NS = 6; // 5 quái + Boss

  /* trang bị: [mã, ô, biểu tượng, tên, chỉ số, vùng rơi] ; ô w = vũ khí (+công), a = áo giáp (+máu), p = thú cưng */
  const GEAR = [
    ['w0', 'w', '🎋', 'Gậy Tre', 0, -1], ['w1', 'w', '🪃', 'Boomerang', 4, 0], ['w2', 'w', '🏹', 'Cung Tên', 8, 1], ['w3', 'w', '🗡️', 'Kiếm Gỗ', 12, 2],
    ['w4', 'w', '🔨', 'Búa Thần', 16, 3], ['w5', 'w', '⚔️', 'Song Kiếm', 20, 4], ['w6', 'w', '🔱', 'Đinh Ba', 25, 5], ['w7', 'w', '🪄', 'Đũa Phép Sao', 30, 6], ['w8', 'w', '☄️', 'Kiếm Sao Băng', 36, 7],
    ['a0', 'a', '👕', 'Áo Vải', 0, -1], ['a1', 'a', '🧢', 'Mũ Lưỡi Trai', 10, 0], ['a2', 'a', '🧥', 'Áo Khoác Dày', 20, 1], ['a3', 'a', '🦺', 'Giáp Lá Tre', 30, 2],
    ['a4', 'a', '🛡️', 'Khiên Đồng', 40, 3], ['a5', 'a', '🥋', 'Võ Phục', 50, 4], ['a6', 'a', '⛑️', 'Mũ Sắt', 60, 5], ['a7', 'a', '👘', 'Áo Rồng', 75, 6], ['a8', 'a', '👑', 'Vương Miện Sao', 90, 7],
    ['p1', 'p', '🐣', 'Gà Con', 'crit10', 0], ['p2', 'p', '🐰', 'Thỏ Ngọc', 'heal4', 1], ['p3', 'p', '🐢', 'Rùa Già', 'def20', 2], ['p4', 'p', '🦊', 'Cáo Lửa', 'crit20', 3],
    ['p5', 'p', '🦉', 'Cú Thông Thái', 'heal6', 4], ['p6', 'p', '🦄', 'Kỳ Lân', 'crit25', 5], ['p7', 'p', '🐲', 'Rồng Con', 'def30', 6], ['p8', 'p', '🐼', 'Gấu Trúc Thần', 'all', 7],
  ];
  const gear = id => GEAR.find(x => x[0] === id);
  const PET_TXT = { crit10: '10% đánh chí mạng (x2)', crit20: '20% đánh chí mạng (x2)', crit25: '25% đánh chí mạng (x2)', heal4: 'Mỗi câu đúng hồi 4 máu', heal6: 'Mỗi câu đúng hồi 6 máu', def20: 'Đỡ 20% sát thương', def30: 'Đỡ 30% sát thương', all: '20% chí mạng, hồi 5 máu, đỡ 20%' };
  const petFx = id => { const g = id && gear(id); if (!g) return { crit: 0, heal: 0, def: 0 }; const k = g[4]; return k === 'all' ? { crit: .2, heal: 5, def: .2 } : { crit: /crit/.test(k) ? +k.slice(4) / 100 : 0, heal: /heal/.test(k) ? +k.slice(4) : 0, def: /def/.test(k) ? +k.slice(3) / 100 : 0 }; };
  const gearTxt = g => g[1] === 'w' ? `+${g[4]} sức đánh` : g[1] === 'a' ? `+${g[4]} máu` : PET_TXT[g[4]];

  /* kỹ năng: mở theo level của Hành trình; mỗi trận dùng mỗi kỹ năng 1 lần */
  const SKILLS = [
    ['bolt', '⚡', 'Đòn sấm sét', 1, 'Câu đúng tiếp theo đánh gấp đôi'],
    ['heal', '💚', 'Lá tre hồi sức', 3, 'Hồi ngay 35 máu'],
    ['half', '💡', 'Mắt thần', 6, 'Loại bỏ 2 đáp án sai của câu này'],
    ['shield', '🛡️', 'Khiên tre', 10, 'Chặn hoàn toàn một lần quái đánh'],
    ['combo', '🌪️', 'Lốc xoáy liên hoàn', 20, 'Đánh ngay 40 sát thương, không cần trả lời'],
  ];

  const J = p => {
    const j = p.journey || (p.journey = { g: {}, eq: { w: 'w0', a: 'a0', p: '' }, bag: ['w0', 'a0'], kill: 0, boss: 0, win: 0, lose: 0 });
    if (!j.g[p.grade]) j.g[p.grade] = {};
    return j;
  };
  const prog = p => J(p).g[p.grade];
  const sid = (L, k) => L * NS + k;
  const cleared = (p, L, k) => (prog(p)[sid(L, k)] || 0) > 0;
  const unlocked = (p, L, k) => DB.freePlay || (L === 0 && k === 0) || (k > 0 ? cleared(p, L, k - 1) : cleared(p, L - 1, NS - 1));
  const landsDone = p => LANDS.filter((_, L) => cleared(p, L, NS - 1)).length;
  const heroLv = p => window.HERO ? HERO.H(p).lv : 1;
  function stats(p) {
    const j = J(p), lv = heroLv(p), w = gear(j.eq.w), a = gear(j.eq.a);
    return { atk: 18 + Math.floor(lv / 3) + (w ? w[4] : 0), hp: 100 + lv + (a ? a[4] : 0), pet: petFx(j.eq.p), lv };
  }
  const power = p => { const s = stats(p); return s.atk * 5 + s.hp; };
  function foe(L, k) {
    const boss = k === NS - 1, [ic, name] = boss ? LANDS[L].boss : LANDS[L].mon[k];
    const hp = Math.round((60 + L * 22 + k * 8) * (boss ? 1.8 : 1)), atk = Math.round((12 + L * 4 + k) * (boss ? 1.15 : 1));
    return { ic, name, hp, atk, boss, hue: boss && L === 3 ? 160 : 0 };
  }

  /* câu hỏi: vùng L ứng với phần L/8 của mục lục mỗi môn trong lớp; quái thứ k nghiêng về một môn, Boss trộn cả ba */
  const GEN_CACHE = {};
  function landGens(g, L) {
    const key = g + '|' + L; if (GEN_CACHE[key]) return GEN_CACHE[key];
    const out = {};
    SUBJECTS(g).forEach(({ id }) => {
      const n = topicsOf(g, id).length; if (!n) return;
      const a = Math.floor(L * n / NL), b = Math.max(a + 1, Math.floor((L + 1) * n / NL));
      let gens = gensInRange(g, id, a, b);
      if (!gens.length) gens = gensInRange(g, id, 0, b);
      if (gens.length) out[id] = gens;
    });
    return GEN_CACHE[key] = out;
  }
  const mcOnly = q => {
    if (!q) return null;
    if (q.type !== 'input') return q.ch && q.ch.length >= 2 ? q : null;
    const c = +q.ans; if (isNaN(c)) return null;
    const f = x => fmt(x) + (q.unit ? ' ' + q.unit : '');
    return Object.assign(Q(q.q, f(c), nearN(c, 0).map(f), q.ex, q.art), q.pass ? { pass: q.pass } : {});
  };
  function questionMaker(g, L, k) {
    const G = landGens(g, L), subs = Object.keys(G); if (!subs.length) return null;
    const boss = k === NS - 1, seen = new Set();
    return () => {
      for (let t = 0; t < 40; t++) {
        const s = boss ? pick(subs) : (Math.random() < .7 ? subs[k % subs.length] : pick(subs));
        let q; try { q = mcOnly(pick(G[s])()); } catch (e) { q = null; }
        if (!q || seen.has(q.q + q.ch.join())) continue;
        seen.add(q.q + q.ch.join()); q._s = s; return q;
      }
      return null;
    };
  }

  /* ================= trang Phiêu lưu ================= */
  SCREENS.adventure = (v, A = {}) => {
    const p = me(), j = J(p), st = stats(p), tab = A.tab || 'map';
    const L = A.land != null ? A.land : Math.min(NL - 1, landsDone(p));
    const tabs = [['map', '🗺️ Bản đồ'], ['bag', '🎒 Trang bị'], ['skill', '✨ Kỹ năng'], ['rank', '🏆 Xếp hạng']];
    v.innerHTML = `${topbar('⚔️ Phiêu lưu của Gấu')}
      <div class="card adv-hero"><div class="ah-pic">${panda(84)}<span class="ah-gear">${gear(j.eq.w)[2]}${gear(j.eq.a)[2]}${j.eq.p ? gear(j.eq.p)[2] : ''}</span></div>
        <div class="ah-txt"><b>${esc(p.name)} · Level ${st.lv}</b><div class="ah-st"><span>⚔️ Sức đánh <b>${st.atk}</b></span><span>❤️ Máu <b>${st.hp}</b></span><span>💪 Lực chiến <b>${fmt(power(p))}</b></span></div>
        <small class="muted">Đã qua ${landsDone(p)}/${NL} vùng (lớp ${p.grade}) · Hạ ${j.kill} quái, ${j.boss} Boss</small></div></div>
      <div class="seg adv-tabs">${tabs.map(([k, t]) => `<button data-tab="${k}" class="${k === tab ? 'on' : ''}">${t}</button>`).join('')}</div>
      <div id="advBody"></div>`;
    v.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => go('adventure', { tab: b.dataset.tab, land: L }));
    const body = $('#advBody');
    if (tab === 'map') mapView(body, p, L);
    if (tab === 'bag') bagView(body, p);
    if (tab === 'skill') skillView(body, p);
    if (tab === 'rank') rankView(body, p);
  };

  function mapView(el, p, L) {
    const land = LANDS[L], open0 = unlocked(p, L, 0);
    el.innerHTML = `<div class="lands">${LANDS.map((x, i) => { const ok = unlocked(p, i, 0); return `<button class="land ${i === L ? 'on' : ''} ${ok ? '' : 'lock'}" data-l="${i}"><span>${ok ? x.icon : '🔒'}</span><small>${i + 1}. ${x.name}</small>${cleared(p, i, NS - 1) ? '<i>✓</i>' : ''}</button>`; }).join('')}</div>
      <div class="card adv-map" style="background:${land.bg}"><h3>${land.icon} Vùng ${L + 1}: ${land.name}</h3>
      <p class="muted">${open0 ? `Câu hỏi lấy từ phần ${L + 1}/${NL} chương trình lớp ${p.grade}: Toán, ${p.grade <= 5 ? 'Tiếng Việt' : 'Ngữ văn'}, Tiếng Anh. Thắng quái để mở chặng sau, hạ Boss để sang vùng mới.` : '🔒 Hạ Boss của vùng trước để mở vùng này nhé!'}</p>
      <div class="trail">${Array.from({ length: NS }, (_, k) => {
        const f = foe(L, k), ok = unlocked(p, L, k), s = prog(p)[sid(L, k)] || 0;
        return `<button class="stage ${k % 2 ? 'r' : 'l'} ${f.boss ? 'boss' : ''} ${ok ? '' : 'lock'} ${s ? 'done' : ''}" data-k="${k}" ${ok ? '' : 'disabled'}>
          <span class="st-ic" ${f.hue ? `style="filter:hue-rotate(${f.hue}deg)"` : ''}>${ok ? f.ic : '🔒'}</span>
          <span class="st-t"><b>${f.boss ? '👑 BOSS · ' : `Chặng ${k + 1} · `}${f.name}</b><small>❤️ ${f.hp} · ⚔️ ${f.atk}</small>${s ? starsHTML(s) : ''}</span></button>`;
      }).join('')}</div></div>`;
    el.querySelectorAll('[data-l]').forEach(b => b.onclick = () => go('adventure', { tab: 'map', land: +b.dataset.l }));
    el.querySelectorAll('.stage').forEach(b => b.onclick = () => startBattle(L, +b.dataset.k));
  }

  function bagView(el, p) {
    const j = J(p), slots = [['w', '⚔️ Vũ khí'], ['a', '🛡️ Áo giáp'], ['p', '🐾 Thú cưng']];
    el.innerHTML = slots.map(([s, name]) => `<div class="card"><h3>${name}</h3><div class="gear-grid">${GEAR.filter(g => g[1] === s && g[5] >= 0 || g[1] === s && j.bag.includes(g[0])).map(g => {
      const have = j.bag.includes(g[0]), on = j.eq[s] === g[0];
      return `<button class="gear ${have ? '' : 'lock'} ${on ? 'on' : ''}" data-id="${g[0]}" ${have ? '' : 'disabled'}><span>${have ? g[2] : '❔'}</span><b>${have ? g[3] : '???'}</b><small>${have ? gearTxt(g) : `Rơi ở vùng ${g[5] + 1}`}</small>${on ? '<em>Đang dùng</em>' : ''}</button>`;
    }).join('')}</div></div>`).join('') + `<p class="muted center-col">Trang bị rơi ra khi đánh quái (Boss chắc chắn rơi đồ). Vùng càng xa, đồ càng mạnh.</p>`;
    el.querySelectorAll('.gear:not(.lock)').forEach(b => b.onclick = () => {
      const g = gear(b.dataset.id); j.eq[g[1]] = j.eq[g[1]] === g[0] && g[1] === 'p' ? '' : g[0]; save(); SND.tap(); go('adventure', { tab: 'bag' });
    });
  }

  function skillView(el, p) {
    const lv = heroLv(p);
    el.innerHTML = `<div class="card"><h3>✨ Kỹ năng của Gấu</h3><p class="muted">Mỗi trận dùng mỗi kỹ năng một lần. Lên level ở Hành trình của Gấu (học bài, làm đề) để mở thêm kỹ năng.</p>
      <div class="skill-list">${SKILLS.map(([id, ic, name, need, txt]) => `<div class="skl ${lv >= need ? 'on' : ''}"><span>${lv >= need ? ic : '🔒'}</span><div><b>${name}</b><small>${txt}</small></div><em>${lv >= need ? 'Đã mở' : `Level ${need}`}</em></div>`).join('')}</div></div>`;
  }

  function rankView(el, p) {
    const rows = DB.profiles.map(x => {
      const h = window.HERO ? HERO.H(x) : { lv: 1, xp: 0 }, j = J(x);
      const lands = Object.values(j.g).reduce((m, pg) => Math.max(m, LANDS.filter((_, L) => (pg[sid(L, NS - 1)] || 0) > 0).length), 0);
      return { x, lv: h.lv, xp: h.xp, pw: power(x), boss: j.boss, kill: j.kill, lands };
    }).sort((a, b) => b.lv - a.lv || b.xp - a.xp || b.pw - a.pw);
    const medal = ['🥇', '🥈', '🥉'];
    el.innerHTML = `<div class="card"><h3>🏆 Bảng xếp hạng nhà mình</h3><p class="muted">Xếp theo level, rồi tới XP và lực chiến. Cùng cố gắng nhé!</p>
      <div class="rank-tbl">${rows.map((r, i) => `<div class="rk ${r.x.id === p.id ? 'me' : ''}"><span class="rk-n">${medal[i] || i + 1}</span><div class="rk-who"><b>${esc(r.x.name)}</b><small>Lớp ${r.x.grade}</small></div>
        <div class="rk-st"><span>⭐ Lv <b>${r.lv}</b></span><span>💪 <b>${fmt(r.pw)}</b></span><span>👑 <b>${r.boss}</b> Boss</span><span>🗺️ <b>${r.lands}</b>/${NL} vùng</span></div></div>`).join('')}</div>
      ${rows.length < 2 ? '<p class="muted">Thêm hồ sơ cho anh chị em ở trang chọn bạn để cùng thi đua.</p>' : ''}</div>`;
  }

  /* ================= trận đánh ================= */
  function startBattle(L, k) {
    const p = me(); if (!unlocked(p, L, k)) return;
    const next = questionMaker(p.grade, L, k); if (!next) return toast('Lớp này chưa có câu hỏi cho vùng này');
    go('advfight', { L, k, next });
  }
  SCREENS.advfight = (v, A) => {
    const p = me(), j = J(p), st = stats(p), f = foe(A.L, A.k), lv = st.lv, land = LANDS[A.L];
    const F = { me: st.hp, foe: f.hp, right: 0, wrong: 0, used: {}, bolt: false, shield: false, q: null, lock: false, sub: {} };
    const skillBtns = () => SKILLS.filter(s => lv >= s[3]).map(([id, ic, name]) => `<button class="btn sm ${F.used[id] ? 'ghost' : ''} ${(id === 'bolt' && F.bolt) || (id === 'shield' && F.shield) ? 'glow' : ''}" data-sk="${id}" ${F.used[id] ? 'disabled' : ''} title="${name}">${ic} ${name}</button>`).join('');
    const bar = (n, m) => `<div class="hp"><i style="width:${Math.max(0, n / m * 100)}%"></i></div>`;
    function render() {
      const q = F.q = A.next(); F.lock = false;
      if (!q) return finish();
      v.innerHTML = `<div class="qtop"><button class="round" id="flee" aria-label="Rút lui">✕</button><div class="cnt">${land.icon} ${f.boss ? '👑 BOSS' : `Chặng ${A.k + 1}`} · ${f.name}</div></div>
        <div class="arena-field adv-field" style="background:${land.bg}">
          <div class="fighter mine">${bar(F.me, st.hp)}${panda(96, 'f-me')}<b>${esc(p.name)}</b><small>❤️ ${F.me}/${st.hp}</small></div>
          <div class="vs">VS</div>
          <div class="fighter bot">${bar(F.foe, f.hp)}<span class="foe-ic f-bot ${f.boss ? 'big' : ''}" ${f.hue ? `style="filter:hue-rotate(${f.hue}deg)"` : ''}>${f.ic}</span><b>${f.name}</b><small>❤️ ${F.foe}/${f.hp}</small></div></div>
        <div class="tools adv-skills">${skillBtns()}</div>
        <div class="card">${qBody(q)}</div>${answerView(q)}`;
      $('#flee').onclick = () => { if (confirm('Rút lui khỏi trận này?')) go('adventure', { land: A.L }); };
      v.querySelectorAll('.ch').forEach(b => b.onclick = () => answer(+b.dataset.i));
      v.querySelectorAll('[data-sk]').forEach(b => b.onclick = () => skill(b.dataset.sk));
    }
    function float(sel, txt, cls) {
      const el = v.querySelector(sel); if (!el) return;
      const d = document.createElement('span'); d.className = 'dmg ' + (cls || ''); d.textContent = txt; el.parentElement.appendChild(d); setTimeout(() => d.remove(), 1100);
    }
    function refresh() {
      const m = v.querySelector('.mine'), b = v.querySelector('.bot');
      if (m) { m.querySelector('.hp i').style.width = Math.max(0, F.me / st.hp * 100) + '%'; m.querySelector('small').textContent = `❤️ ${F.me}/${st.hp}`; }
      if (b) { b.querySelector('.hp i').style.width = Math.max(0, F.foe / f.hp * 100) + '%'; b.querySelector('small').textContent = `❤️ ${F.foe}/${f.hp}`; }
      const sk = v.querySelector('.adv-skills'); if (sk) { sk.innerHTML = skillBtns(); sk.querySelectorAll('[data-sk]').forEach(b => b.onclick = () => skill(b.dataset.sk)); }
    }
    function anim(side) { const t = v.querySelector(side === 'foe' ? '.f-bot' : '.f-me'), a = v.querySelector(side === 'foe' ? '.f-me' : '.f-bot'); [t, a].forEach(x => x && x.classList.remove('hurt', 'atk')); void (t && t.offsetWidth); t?.classList.add('hurt'); a?.classList.add('atk'); }
    function skill(id) {
      if (F.used[id] || F.lock) return; SND.tap();
      if (id === 'bolt') { F.bolt = true; toast('⚡ Câu đúng tiếp theo đánh gấp đôi!'); }
      if (id === 'heal') { const h = Math.min(35, st.hp - F.me); F.me += h; float('.f-me', `+${h}`, 'heal'); }
      if (id === 'shield') { F.shield = true; toast('🛡️ Khiên tre sẽ chặn lần đánh tới'); }
      if (id === 'half') { const q = F.q, bad = shuf(q.ch.map((_, i) => i).filter(i => i !== q.a)).slice(0, Math.max(0, q.ch.length - 2)); bad.forEach(i => { const b = v.querySelector(`.ch[data-i="${i}"]`); if (b) { b.disabled = true; b.classList.add('dim'); } }); }
      if (id === 'combo') { F.foe = Math.max(0, F.foe - 40); anim('foe'); float('.f-bot', '−40'); SND.ok(); }
      F.used[id] = true; refresh();
      if (F.foe <= 0) after(finish, 700);
    }
    function answer(i) {
      if (F.lock) return; F.lock = true;
      const q = F.q, ok = i === q.a;
      v.querySelectorAll('.ch').forEach((b, k) => { b.disabled = true; if (k === q.a) b.classList.add('ok'); else if (k === i) b.classList.add('no'); else b.classList.add('dim'); });
      let msg;
      if (ok) {
        F.right++; F.sub[q._s] = (F.sub[q._s] || 0) + 1;
        const crit = Math.random() < st.pet.crit; let d = st.atk + ri(-2, 3);
        if (crit) d *= 2; if (F.bolt) { d *= 2; F.bolt = false; }
        F.foe = Math.max(0, F.foe - d); anim('foe'); float('.f-bot', `−${d}`, crit ? 'crit' : '');
        if (st.pet.heal && F.me < st.hp) { const h = Math.min(st.pet.heal, st.hp - F.me); F.me += h; }
        msg = `💥 ${pick(PRAISE)} ${f.name} mất ${d} máu${crit ? ' (chí mạng!)' : ''}.`; SND.ok();
      } else {
        F.wrong++;
        if (F.shield) { F.shield = false; msg = `🛡️ Khiên tre đã chặn đòn của ${f.name}!`; }
        else { const d = Math.max(3, Math.round((f.atk + ri(-2, 2)) * (1 - st.pet.def))); F.me = Math.max(0, F.me - d); anim('me'); float('.f-me', `−${d}`); msg = `😵 ${f.name} đánh trúng! Gấu mất ${d} máu.`; }
        SND.no();
      }
      refresh();
      const end = F.me <= 0 || F.foe <= 0, fb = $('#fb');
      fb.className = 'feedback show ' + (ok ? 'good' : 'bad');
      fb.innerHTML = `<div class="in"><div class="msg"><b>${msg}</b><span>${ok ? '' : `Đáp án đúng: <u>${q.ch[q.a]}</u>. `}${q.ex || ''}</span></div><button class="btn ${ok ? '' : 'red'}" id="goOn">${end ? 'Xem kết quả' : 'Đánh tiếp ⚔️'}</button></div>`;
      $('#goOn').onclick = () => { fb.className = 'feedback'; if (end) finish(); else render(); };
    }
    function finish() {
      if (F.done) return; F.done = true; $('#fb').className = 'feedback';
      const win = F.foe <= 0 && F.me > 0, key = sid(A.L, A.k), first = !(prog(p)[key] > 0);
      const stars = win ? (F.wrong === 0 ? 3 : F.wrong <= 2 ? 2 : 1) : 0, out = [];
      if (win) {
        prog(p)[key] = Math.max(prog(p)[key] || 0, stars); j.win++; j.kill++; if (f.boss) j.boss++;
        const leaf = Math.round((f.boss ? 30 : 8) * (first ? 1 : .5) + A.L * 2); p.bamboo += leaf; out.push(`🎋 +${leaf} lá tre`);
        const drop = rollDrop(j, A.L, f.boss, first); if (drop) out.push(`🎁 Nhặt được: ${drop[2]} ${drop[3]} (${gearTxt(drop)})`);
        if (f.boss && first && A.L < NL - 1) out.push(`🗺️ Mở vùng mới: ${LANDS[A.L + 1].icon} ${LANDS[A.L + 1].name}`);
      } else j.lose++;
      // XP: mỗi câu đúng 8 XP, thắng thêm thưởng; đánh lại chặng đã qua thì ít hơn; học nhiều trong ngày thì giảm một nửa
      if (window.HERO) {
        const h = HERO.H(p); h.day.runs++;
        let xp = F.right * 8 + (win ? (f.boss ? 60 : 20) * (first ? 1 : .5) : 0); if (h.day.runs > HERO.TIRED_AFTER) xp /= 2;
        const map = { toan: 'tt', tv: 'nt', van: 'nt', en: 'nn' }, subs = Object.entries(F.sub);
        subs.slice(1).forEach(([s, n]) => h.st[map[s]] += n);
        out.unshift(...HERO.gain(p, xp, subs.length ? map[subs[0][0]] : null, subs.length ? subs[0][1] : 0, n => { n.n.adv = (n.n.adv || 0) + 1; }));
      }
      save();
      if (win) { confetti(f.boss ? 120 : 60); SND.win(); }
      const nk = A.k < NS - 1 ? [A.L, A.k + 1] : A.L < NL - 1 ? [A.L + 1, 0] : null;
      v.innerHTML = `<div class="result adv-result">${win ? `<div class="foe-ic big dead">${f.ic}</div>` : panda(120, 'shake')}
        <h2>${win ? (f.boss ? `👑 Hạ gục Boss ${f.name}!` : `🏆 Thắng ${f.name}!`) : `${f.name} mạnh quá, luyện thêm rồi quay lại nhé!`}</h2>
        ${win ? `<div class="bigstars">${[0, 1, 2].map(i => `<i class="${i < stars ? 'on' : ''}">★</i>`).join('')}</div>` : ''}
        <div class="score">Đúng <b>${F.right}</b> · Sai <b>${F.wrong}</b> · Máu còn ${F.me}/${st.hp}</div>
        <div class="rewards">${out.map(r => `<span class="rw">${r}</span>`).join('')}</div>
        ${!win ? '<p class="muted">Mẹo: ôn lại bài trong phần học, lên level để mở kỹ năng, mặc trang bị mạnh hơn ở mục 🎒 Trang bị.</p>' : ''}
        <div class="actions">${win && nk && unlocked(p, ...nk) ? `<button class="btn" id="nextSt">⚔️ Đánh tiếp</button>` : `<button class="btn" id="retry">🔁 ${win ? 'Đánh lại' : 'Thử lại'}</button>`}
          <button class="btn ghost" id="toMap">🗺️ Về bản đồ</button><button class="btn ghost" data-go="home">🏡 Về làng</button></div></div>`;
      $('#toMap').onclick = () => go('adventure', { land: nk && win && A.k === NS - 1 ? nk[0] : A.L });
      const n = $('#nextSt'); if (n) n.onclick = () => startBattle(...nk);
      const r = $('#retry'); if (r) r.onclick = () => startBattle(A.L, A.k);
    }
    render();
  };
  function rollDrop(j, L, boss, first) {
    const pool = GEAR.filter(g => g[5] >= 0 && g[5] <= L && !j.bag.includes(g[0]));
    if (!pool.length || !(boss || Math.random() < (first ? .3 : .12))) return null;
    const top = pool.filter(g => g[5] === L), g = boss && top.length ? pick(top) : pick(pool);
    j.bag.push(g[0]);
    const cur = gear(j.eq[g[1]]);
    if (!cur || g[1] !== 'p' && g[4] > cur[4] || g[1] === 'p' && !j.eq.p) j.eq[g[1]] = g[0]; // tự mặc nếu mạnh hơn
    return g;
  }

  /* huy hiệu mới cho Hành trình */
  if (window.HERO) HERO.BADGES.push(
    ['adv1', '🗡️', 'Dũng sĩ nhí', 'Thắng 1 trận phiêu lưu', p => [J(p).win, 1]],
    ['boss1', '👑', 'Hạ Boss đầu tiên', 'Hạ gục 1 Boss', p => [J(p).boss, 1]],
    ['land8', '🌌', 'Chinh phục 8 vùng', 'Qua cả 8 vùng của một lớp', p => [Math.max(0, ...Object.values(J(p).g).map(pg => LANDS.filter((_, L) => (pg[sid(L, NS - 1)] || 0) > 0).length)), NL]],
    ['gear12', '🎒', 'Nhà sưu tầm', 'Có 12 món trang bị', p => [J(p).bag.length, 12]],
  );

  /* nhà Phiêu lưu ở làng + nút ở bản đồ bài học + nút ở trang Hành trình */
  const oldHome = SCREENS.home;
  SCREENS.home = (v, A) => {
    oldHome(v, A);
    const p = me(), d = landsDone(p), L = LANDS[Math.min(NL - 1, d)];
    const vil = v.querySelector('.village');
    vil?.insertAdjacentHTML('afterbegin', `<button class="house" style="--c:#e53935" data-go="adventure"><span class="roof"></span><span class="ic">⚔️</span><b>Phiêu lưu</b><small>${L.icon} Vùng ${Math.min(NL, d + 1)}: ${L.name}</small></button>`);
  };
  const oldMap = SCREENS.map;
  SCREENS.map = (v, A) => {
    oldMap(v, A);
    const p = me(), d = landsDone(p), L = LANDS[Math.min(NL - 1, d)];
    v.querySelector('.grade-row')?.insertAdjacentHTML('afterend', `<button class="adv-btn quest-btn" data-go="adventure">⚔️ <b>Phiêu lưu đánh quái</b><small>${L.icon} Vùng ${Math.min(NL, d + 1)}: ${L.name} · trả lời đúng để đánh quái, hạ Boss</small></button>`);
  };
  const oldHero = SCREENS.hero;
  SCREENS.hero = (v, A) => {
    oldHero(v, A);
    v.querySelector('.hero-main')?.insertAdjacentHTML('afterend', `<button class="adv-btn quest-btn" data-go="adventure">⚔️ <b>Phiêu lưu đánh quái</b><small>Bản đồ 8 vùng, Boss, trang bị, kỹ năng, bảng xếp hạng</small></button>`);
  };

  window.ADVENTURE = { LANDS, GEAR, SKILLS, foe, stats, questionMaker, landGens, J };
})();
