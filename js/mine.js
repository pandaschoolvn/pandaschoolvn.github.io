/* PandaSchool – HẦM MỎ KIẾN THỨC: chạm vào một ô đá, trả lời đúng câu hỏi để đập vỡ, nhặt khoáng sản, hóa thạch, rương báu.
   Tìm cầu thang để xuống tầng sâu hơn (câu hỏi lấy phần sau của chương trình lớp). Mỗi ngày có một số lượt cuốc:
   10 lượt + 3 lượt cho mỗi lượt học bài trong ngày (tối đa 40). Khoáng sản đổi thành lá tre và khối cho Đảo Gấu.
   Dữ liệu: p.mine = { f: tầng đang ở, deep: tầng sâu nhất, cells: [...], day: {d, n}, ores: {}, fos: [mã hóa thạch] }. Nạp sau adventure.js, island.js. */
'use strict';
(() => {
  const COLS = 5, ROWS = 4, BASE = 10, PER_LESSON = 3, MAXP = 40;
  // [mã, hình, tên, thưởng lá tre, khối đảo, số khối]
  const ORE = {
    dat: ['🟫', 'Đất mềm', 1, null, 0], da: ['🪨', 'Đá cuội', 1, 'da', 1], than: ['⚫', 'Than đá', 3, null, 0], sat: ['🔩', 'Quặng sắt', 2, 'da', 2],
    dong: ['🟠', 'Quặng đồng', 4, 'gach', 1], vang: ['🟡', 'Vàng', 6, 'vang', 1], ngoc: ['🔴', 'Hồng ngọc', 15, null, 0], kc: ['💎', 'Kim cương', 10, 'kc', 1],
    fos: ['🦴', 'Hóa thạch', 5, null, 0], ruong: ['🎁', 'Rương báu', 0, null, 0], thang: ['🪜', 'Cầu thang xuống', 0, null, 0],
  };
  const FOSSILS = [
    ['f1', '🦴', 'Xương khủng long', 'Khủng long sống trên Trái Đất từ rất lâu, trước cả loài người hàng chục triệu năm.'],
    ['f2', '🐚', 'Cúc đá', 'Cúc đá là con vật có vỏ xoắn ốc, sống ở biển vào thời khủng long.'],
    ['f3', '🦕', 'Khủng long cổ dài', 'Khủng long cổ dài ăn cây cỏ. Có loài dài hơn cả ba chiếc xe buýt nối nhau.'],
    ['f4', '🦖', 'Khủng long bạo chúa', 'Khủng long bạo chúa đi bằng hai chân sau, có hàm răng rất to và sắc.'],
    ['f5', '🪸', 'San hô cổ', 'San hô là những con vật nhỏ xíu sống thành đàn, cùng nhau xây nên rạn san hô.'],
    ['f6', '🦷', 'Răng cá mập khổng lồ', 'Ngày xưa có loài cá mập khổng lồ to hơn cá mập trắng bây giờ rất nhiều.'],
    ['f7', '🪲', 'Bọ trong hổ phách', 'Hổ phách là nhựa cây cứng lại, giữ con bọ bên trong gần như nguyên vẹn.'],
    ['f8', '🌿', 'Lá dương xỉ', 'Cây dương xỉ có từ trước thời khủng long và ngày nay vẫn còn.'],
    ['f9', '🐢', 'Rùa cổ', 'Rùa đã có từ thời khủng long, là một trong những loài bò sát lâu đời nhất.'],
    ['f10', '🥚', 'Trứng khủng long', 'Khủng long đẻ trứng, giống như chim và rùa ngày nay.'],
    ['f11', '🦣', 'Voi ma mút', 'Voi ma mút có bộ lông dày và cặp ngà cong, sống ở vùng rất lạnh.'],
    ['f12', '🐟', 'Cá vây tay', 'Cá vây tay từng bị tưởng đã tuyệt chủng, rồi người ta lại bắt gặp chúng còn sống ở biển sâu.'],
  ];
  const LAYERS = [[1, 'Tầng đất mềm', '#a1887f', '#8d6e63'], [4, 'Tầng đá xám', '#90a4ae', '#78909c'], [7, 'Hang pha lê', '#9575cd', '#7e57c2'], [11, 'Lõi dung nham', '#ff7043', '#d84315']];
  const layer = f => LAYERS.filter(x => f >= x[0]).pop();

  function M(p) {
    if (!p.mine) p.mine = { f: 1, deep: 1, cells: null, day: { d: '', n: 0 }, ores: {}, fos: [] };
    const m = p.mine; if (m.day.d !== todayStr()) m.day = { d: todayStr(), n: 0 };
    if (!m.cells) m.cells = genFloor(m.f, m);
    return m;
  }
  const picksMax = p => Math.min(MAXP, BASE + PER_LESSON * dayDone(p));
  const picksLeft = p => DB.freePlay ? 99 : Math.max(0, picksMax(p) - M(p).day.n);

  function genFloor(f, m) {
    const n = COLS * ROWS, cells = [], hard = f >= 6;
    const w = { dat: Math.max(2, 12 - f), da: 8, than: 6, sat: 3 + Math.min(4, f), dong: f >= 3 ? 3 : 0, vang: f >= 4 ? 2 + Math.floor(f / 4) : 0, ngoc: f >= 7 ? 1.5 : 0, kc: f >= 5 ? 1 + f / 8 : 0 };
    const bag = Object.entries(w), tot = bag.reduce((a, x) => a + x[1], 0);
    const roll = () => { let r = Math.random() * tot; for (const [k, x] of bag) { r -= x; if (r < 0) return k; } return 'da'; };
    for (let i = 0; i < n; i++) {
      let t = roll();
      if (Math.random() < .07 && (m.fos || []).length < FOSSILS.length) t = 'fos';
      else if (Math.random() < .05) t = 'ruong';
      cells.push({ t, hp: hard && t !== 'dat' && Math.random() < .35 ? 2 : 1, open: false });
    }
    const s = ri(COLS, n - 1); cells[s] = { t: 'thang', hp: 1, open: false }; // cầu thang không nằm ở hàng đầu
    return cells;
  }

  /* câu hỏi: tầng càng sâu càng lấy phần sau của chương trình lớp */
  const QM = {};
  function nextQ(p, f) {
    if (!window.ADVENTURE) return null;
    const L = Math.min(7, Math.floor((f - 1) / 2)), key = p.grade + '|' + L;
    if (!QM[key]) QM[key] = [0, 1, 2, 3, 4].map(k => ADVENTURE.questionMaker(p.grade, L, k)).filter(Boolean);
    return QM[key].length ? pick(QM[key])() : null;
  }

  function collect(p, m, c) {
    const o = ORE[c.t], s = window.ISLAND ? ISLAND.I(p) : null, out = [];
    if (c.t === 'fos') {
      const left = FOSSILS.filter(x => !m.fos.includes(x[0]));
      if (left.length) { const x = pick(left); m.fos.push(x[0]); c.fid = x[0]; out.push(`${x[1]} Hóa thạch mới: ${x[2]}!`); after(() => toast(`📖 ${x[3]}`), 1300); }
      else { p.bamboo += 10; out.push('🦴 Hóa thạch trùng, đổi thành 10 lá tre'); }
      return out;
    }
    if (c.t === 'ruong') {
      const leaf = ri(20, 40) + m.f * 2; p.bamboo += leaf; p.tickets++; out.push(`🎁 Rương báu: +${leaf} lá tre, +1 vé chơi`);
      if (s && Math.random() < .5) { const b = pick(['vang', 'kc', 'hoa', 'den']); s.inv[b] = (s.inv[b] || 0) + 1; out.push(`🧱 +1 khối ${ISLAND.BL[b][0]}`); }
      return out;
    }
    if (c.t === 'thang') return ['🪜 Tìm thấy cầu thang! Bấm "Xuống tầng" để đi sâu hơn'];
    m.ores[c.t] = (m.ores[c.t] || 0) + 1;
    if (o[2]) p.bamboo += o[2];
    let line = `${o[0]} ${o[1]}${o[2] ? ` +${o[2]} lá tre` : ''}`;
    if (o[3] && s) { s.inv[o[3]] = (s.inv[o[3]] || 0) + o[4]; line += ` · +${o[4]} khối ${ISLAND.BL[o[3]][0]}`; }
    out.push(line); return out;
  }

  const UI = { i: -1, q: null, lock: false, log: [] };
  SCREENS.mine = (v, A = {}) => {
    const p = me(), m = M(p), Ly = layer(m.f), left = picksLeft(p), stairs = m.cells.find(c => c.t === 'thang' && c.open);
    v.innerHTML = `${topbar('⛏️ Hầm mỏ kiến thức')}
      <div class="card mine-head" style="--l1:${Ly[2]};--l2:${Ly[3]}"><div class="mh-f"><small>Tầng</small><b>${m.f}</b></div>
        <div class="mh-t"><b>${Ly[1]}</b><small>Sâu nhất: tầng ${m.deep} · Hóa thạch ${m.fos.length}/${FOSSILS.length}</small></div>
        <div class="mh-p"><b>⛏️ ${DB.freePlay ? '∞' : left}</b><small>lượt cuốc</small></div></div>
      ${left <= 0 ? `<div class="card center-col"><p>Hết lượt cuốc hôm nay rồi! Mỗi lượt học bài được thêm <b>${PER_LESSON} lượt cuốc</b> (tối đa ${MAXP} lượt mỗi ngày).</p><button class="btn" data-go="home">📚 Đi học bài</button></div>` : ''}
      <div class="mine-grid" style="--l1:${Ly[2]};--l2:${Ly[3]}">${m.cells.map((c, i) => `<button class="mc ${c.open ? 'open t-' + c.t : ''} ${UI.i === i ? 'sel' : ''} ${c.hp > 1 && !c.open ? 'hard' : ''}" data-i="${i}" ${c.open && c.t !== 'thang' ? 'disabled' : ''}>${c.open ? (c.fid ? FOSSILS.find(x => x[0] === c.fid)[1] : ORE[c.t][0]) : c.crack ? '💥' : ''}</button>`).join('')}</div>
      ${stairs ? `<div class="center"><button class="btn big" id="down">🪜 Xuống tầng ${m.f + 1}</button></div>` : '<p class="muted center">Chạm vào một ô đá, trả lời đúng để đập vỡ. Đá có vết nứt 💪 phải trả lời đúng 2 lần. Tìm 🪜 cầu thang để xuống sâu hơn: càng sâu càng nhiều vàng và kim cương!</p>'}
      <div id="mineQ"></div>
      ${UI.log.length ? `<div class="rewards">${UI.log.map(r => `<span class="rw">${r}</span>`).join('')}</div>` : ''}
      <details class="card"><summary><b>🏛️ Bảo tàng hóa thạch ${m.fos.length}/${FOSSILS.length}</b></summary><div class="fos-grid">${FOSSILS.map(x => m.fos.includes(x[0]) ? `<div class="fos on"><span>${x[1]}</span><b>${x[2]}</b><small>${x[3]}</small></div>` : '<div class="fos"><span>❔</span><b>???</b></div>').join('')}</div></details>
      <details class="card"><summary><b>💰 Kho khoáng sản</b></summary><div class="ore-row">${Object.entries(ORE).filter(([k]) => !['fos', 'ruong', 'thang'].includes(k)).map(([k, o]) => `<span>${o[0]} ${o[1]}: <b>${m.ores[k] || 0}</b></span>`).join('')}</div>
        <p class="muted">Than, ngọc đổi ngay ra lá tre. Đá, sắt, đồng, vàng, kim cương được gửi sang túi khối của Đảo Gấu.</p></details>`;
    v.querySelectorAll('.mc').forEach(b => b.onclick = () => tap(+b.dataset.i));
    if ($('#down')) $('#down').onclick = () => { m.f++; m.deep = Math.max(m.deep, m.f); m.cells = genFloor(m.f, m); UI.i = -1; UI.q = null; UI.log = [`⬇️ Xuống tầng ${m.f}: ${layer(m.f)[1]}`]; save(); SND.win(); go('mine'); };
    if (UI.q) showQ();
    function tap(i) {
      const c = m.cells[i]; if (c.open || UI.lock) return;
      if (picksLeft(p) <= 0) return toast('Hết lượt cuốc rồi, học bài để có thêm nhé!');
      const q = nextQ(p, m.f); if (!q) return toast('Lớp này chưa có câu hỏi');
      UI.i = i; UI.q = q; SND.tap(); go('mine');
    }
    function showQ() {
      const q = UI.q, box = $('#mineQ');
      box.innerHTML = `<div class="card mine-q"><div class="mq-h">⛏️ Trả lời đúng để đập ô đá!</div>${qBody(q)}</div>${answerView(q)}`;
      box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      box.querySelectorAll('.ch').forEach(b => b.onclick = () => answer(+b.dataset.i));
    }
    function answer(k) {
      if (UI.lock) return; UI.lock = true;
      const q = UI.q, ok = k === q.a, c = m.cells[UI.i];
      $('#mineQ').querySelectorAll('.ch').forEach((b, j) => { b.disabled = true; if (j === q.a) b.classList.add('ok'); else if (j === k) b.classList.add('no'); else b.classList.add('dim'); });
      if (!DB.freePlay) m.day.n++;
      let msg, lines = [];
      if (ok) {
        c.hp--; SND.ok();
        if (c.hp <= 0) { c.open = true; delete c.crack; lines = collect(p, m, c); msg = `💥 ${pick(PRAISE)} Đập vỡ rồi!`; }
        else { c.crack = true; msg = '💪 Đá cứng quá, nứt rồi! Trả lời thêm 1 câu nữa là vỡ.'; }
        if (window.HERO) { const s = { toan: 'tt', tv: 'nt', van: 'nt', en: 'nn' }[q._s]; HERO.gain(p, 4, s, 1).filter(x => /level|Huy hiệu|Danh hiệu/.test(x)).forEach(x => after(() => toast(x), 900)); }
      } else { SND.no(); msg = '😵 Cuốc trượt rồi!'; }
      save();
      const fb = $('#fb'); fb.className = 'feedback show ' + (ok ? 'good' : 'bad');
      fb.innerHTML = `<div class="in"><div class="msg"><b>${msg}</b><span>${lines.join(' · ')}${ok ? '' : `Đáp án đúng: <u>${q.ch[q.a]}</u>. ${q.ex || ''}`}</span></div><button class="btn ${ok ? '' : 'red'}" id="goOn">Tiếp tục ⛏️</button></div>`;
      $('#goOn').onclick = () => { fb.className = 'feedback'; UI.q = null; UI.lock = false; if (lines.length) UI.log = [...lines, ...UI.log].slice(0, 6); if (c.open) UI.i = -1; go('mine'); };
    }
  };

  /* lối vào ở làng */
  const oldHome = SCREENS.home;
  SCREENS.home = (v, A) => {
    oldHome(v, A);
    const p = me(); if (!p) return; const m = M(p);
    v.querySelector('.village')?.insertAdjacentHTML('beforeend', `<button class="house" style="--c:#6d4c41" data-go="mine"><span class="roof"></span><span class="ic">⛏️</span><b>Hầm mỏ</b><small>Tầng ${m.f} · ⛏️ ${picksLeft(p)} lượt cuốc</small></button>`);
  };

  if (window.HERO) HERO.BADGES.push(['mine10', '⛏️', 'Thợ mỏ nhí', 'Xuống tới tầng 10 Hầm mỏ', p => [(p.mine && p.mine.deep) || 0, 10]], ['fos12', '🦕', 'Nhà khảo cổ', 'Tìm đủ 12 hóa thạch', p => [(p.mine && p.mine.fos.length) || 0, 12]]);
  window.MINE = { M, genFloor, nextQ, FOSSILS, ORE, picksLeft };
})();
