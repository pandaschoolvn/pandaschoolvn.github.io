/* PandaSchool – làm cho bé ham học: nhà Gấu trang trí, Đấu trường với Gấu máy, nhiệm vụ hằng ngày + rương quà,
   vòng quay, mùa lễ. Nạp sau screens.js / dethi.js / handbook.js. */
'use strict';
(() => {
  /* ================= MÙA LỄ ================= */
  const SEASONS = [
    { id: 'noel', name: 'Mùa Giáng sinh', from: [12, 1], to: [12, 25], icon: '🎄', end: [12, 25],
      stk: [['🎅', 'Ông Già Noel'], ['🦌', 'Tuần Lộc'], ['⛄', 'Người Tuyết'], ['🎁', 'Hộp Quà'], ['🔔', 'Chuông Bạc'], ['❄️', 'Bông Tuyết'], ['🧦', 'Tất Noel'], ['🍪', 'Bánh Gừng']] },
    { id: 'tet', name: 'Mùa Tết', from: [1, 15], to: [2, 25], icon: '🧧', end: null,
      stk: [['🧧', 'Lì Xì'], ['🌸', 'Hoa Mai'], ['🎆', 'Pháo Hoa'], ['🐉', 'Rồng Vàng'], ['🍊', 'Quất Vàng'], ['🏮', 'Đèn Lồng Đỏ'], ['🥮', 'Bánh Chưng'], ['🎋', 'Cây Nêu']] },
    { id: 'he', name: 'Mùa hè', from: [6, 1], to: [8, 20], icon: '🏖️', end: null,
      stk: [['🏖️', 'Bãi Biển'], ['🍦', 'Kem Mát'], ['🐚', 'Vỏ Sò'], ['🦀', 'Cua Nhỏ'], ['🌴', 'Cây Dừa'], ['🪁', 'Cánh Diều'], ['🍹', 'Nước Dừa'], ['⛱️', 'Ô Che Nắng']] },
    { id: 'trungthu', name: 'Mùa Trung thu', from: [9, 1], to: [10, 10], icon: '🏮', end: null,
      stk: [['🥮', 'Bánh Nướng'], ['🏮', 'Đèn Ông Sao'], ['🌕', 'Chị Hằng'], ['🐇', 'Thỏ Ngọc'], ['🦁', 'Múa Lân'], ['⭐', 'Sao Năm Cánh'], ['🎑', 'Ngắm Trăng'], ['🪅', 'Đèn Kéo Quân']] },
  ];
  const md = d => (d.getMonth() + 1) * 100 + d.getDate();
  const curSeason = () => { const n = md(new Date()); return SEASONS.find(s => n >= s.from[0] * 100 + s.from[1] && n <= s.to[0] * 100 + s.to[1]) || null; };
  // sticker mùa lễ nối thêm vào cuối STICKERS; ghi nhớ chỉ số đầu của từng mùa
  SEASONS.forEach(s => { s.base = STICKERS.length; s.stk.forEach(x => STICKERS.push([x[0], x[1], s.id])); });
  const BASE_N = SEASONS[0].base;

  /* ================= NHIỆM VỤ HẰNG NGÀY ================= */
  const QUESTS = [
    ['toan', '🔢', 'Làm 1 đề Toán (đề thi hoặc Luyện thi, kể cả mức dễ, đạt từ 5/10)'], ['tv', '📖', 'Làm 1 đề Tiếng Việt / Ngữ văn (đề thi hoặc Luyện thi, đạt từ 5/10)'], ['en', '🔤', 'Làm 1 đề Tiếng Anh (đề thi hoặc Luyện thi, đạt từ 5/10)'],
    ['good', '⭐', 'Đạt từ 8/10 trong một lượt'], ['big', '🏆', 'Làm 1 đề thi hoặc 1 trận Đấu trường'],
  ];
  const qday = p => { const t = todayStr(); if (!p.quest || p.quest.date !== t) p.quest = { date: t, done: {}, chest: {} }; return p.quest; };
  function markQuest(p, k) { const q = qday(p); if (q.done[k]) return null; q.done[k] = 1; return QUESTS.find(x => x[0] === k); }
  const CHESTS = [[3, 'silver', '🎁 Rương bạc', 30, 1], [5, 'gold', '👑 Rương vàng', 80, 2]];

  /* ================= THƯỞNG (thay giveRewards cũ) ================= */
  giveRewards = function (p, right, total, kind) {
    const pct = right / total, out = [], A = ROUTE.args || {};
    bumpStreak(p); dayDone(p); p.day.done++;
    if ((kind === 'lesson' || kind === 'exam') && ROUTE.name !== 'rcv') { // luật lá tre theo điểm: dưới 5 không có lá (không bị trừ), 10/10 được nhiều nhất
      const [lv, why] = leafRule(pct), k = kind === 'exam' ? 2 : 1, d = lv * k;
      if (d < 0) { const lost = Math.min(p.bamboo, -d); p.bamboo -= lost; out.push(`🥀 −${lost} lá tre (${why})`); }
      else { p.bamboo += d; out.push(`🎋 +${d} lá tre (${why})`); }
    } else { const leaves = right; p.bamboo += leaves; out.push(`🎋 +${leaves} lá tre`); }
    if (kind !== 'game' && kind !== 'arena') { const t = pct >= .8 ? 2 : 1; p.tickets += t; out.push(`🎟️ +${t} vé khu vui chơi`); }
    if (pct >= .8) {
      p.meals++; out.push('🍙 Gấu được ăn 1 bữa');
      if (p.meals >= MEALS_PER_LEVEL && p.level < PANDA_LEVELS.length - 1) { p.meals = 0; p.level++; out.push(`🎉 Gấu lớn lên: ${PANDA_LEVELS[p.level].name}!`); }
    }
    if (pct >= .7) { const i = newSticker(p); if (i != null) out.push(`${STICKERS[i][0]} Sticker mới: ${STICKERS[i][1]}`); }
    // nhiệm vụ
    const s = A.s === 'van' ? 'tv' : A.s, done = [];
    if ((kind === 'exam' || ROUTE.name === 'ltround') && pct >= .5 && ['toan', 'tv', 'en'].includes(s)) done.push(markQuest(p, s)); // 19/12 user dặn: phải là đề kiểm tra, không phải 1 bài học
    if (pct >= .8 && kind !== 'game') done.push(markQuest(p, 'good'));
    if (kind === 'exam' || kind === 'arena') done.push(markQuest(p, 'big'));
    done.filter(Boolean).forEach(q => out.push(`✅ Nhiệm vụ: ${q[2]}`));
    save(); return out;
  };
  /** [số lá, lí do] theo tỉ lệ đúng; bài thi được gấp đôi */
  function leafRule(pct) {
    if (pct >= 1) return [15, '10/10 điểm tuyệt đối'];
    if (pct >= .8) return [8, 'từ 8 điểm'];
    if (pct >= .6) return [3, '6–7 điểm'];
    if (pct >= .5) return [0, '5 điểm, chưa được lá'];
    return [0, 'dưới 5 điểm, không được lá'];
  }
  window.LEAF_RULE = leafRule;
  function newSticker(p) {
    const have = new Set(p.stickers), se = curSeason();
    const baseLeft = STICKERS.map((s, i) => i).filter(i => i < BASE_N && !have.has(i));
    const seLeft = se ? se.stk.map((_, k) => se.base + k).filter(i => !have.has(i)) : [];
    const pool = seLeft.length && (Math.random() < .6 || !baseLeft.length) ? seLeft : baseLeft;
    if (!pool.length) return null; const i = pick(pool); p.stickers.push(i); return i;
  }

  /* ================= ĐỒ TRANG TRÍ NHÀ GẤU ================= */
  const RAR = { 1: ['Thường', '#90a4ae'], 2: ['Hiếm', '#42a5f5'], 3: ['Siêu hiếm', '#ab47bc'], 4: ['Huyền thoại', '#ffa000'] };
  const PRICE = { 1: 40, 2: 120, 3: 300, 4: 700 };
  const SLOTS = [['sky', '🌤️ Bầu trời'], ['side', '🌳 Cây cối'], ['hang', '🏮 Đồ treo'], ['floor', '🟫 Mặt đất'], ['bed', '🛏️ Ổ nằm'], ['toy', '🧸 Đồ chơi']];
  // [id, chỗ, tên, hình (emoji hoặc màu nền), độ hiếm, mùa]
  const ITEMS = [
    ['sky0', 'sky', 'Trời xanh', 'linear-gradient(#bbdefb,#e3f2fd 60%,#f1f8e9)', 0], ['sky1', 'sky', 'Bình minh', 'linear-gradient(#ffccbc,#ffe0b2 50%,#fff8e1)', 1], ['sky2', 'sky', 'Chiều tím', 'linear-gradient(#b39ddb,#f8bbd0 60%,#fff3e0)', 2],
    ['sky3', 'sky', 'Đêm sao', 'radial-gradient(circle at 20% 20%,#fff 1px,transparent 2px) 0 0/40px 40px,linear-gradient(#1a237e,#3949ab)', 3], ['sky4', 'sky', 'Cực quang', 'linear-gradient(160deg,#004d40,#00bfa5 40%,#7c4dff 70%,#1a237e)', 4], ['sky5', 'sky', 'Mưa tuyết', 'radial-gradient(circle,#fff 2px,transparent 3px) 0 0/30px 30px,linear-gradient(#90a4ae,#eceff1)', 3, 'noel'],
    ['side0', 'side', 'Bụi tre', '🎋', 0], ['side1', 'side', 'Cây thông', '🌲', 1], ['side2', 'side', 'Cây hoa anh đào', '🌸', 2], ['side3', 'side', 'Cây xương rồng', '🌵', 1], ['side4', 'side', 'Cây cọ', '🌴', 2], ['side5', 'side', 'Cây thần kì', '🌳✨', 4], ['side6', 'side', 'Cây thông Noel', '🎄', 3, 'noel'], ['side7', 'side', 'Cành mai', '🌼', 3, 'tet'],
    ['hang1', 'hang', 'Đèn lồng', '🏮', 1], ['hang2', 'hang', 'Chuông gió', '🎐', 1], ['hang3', 'hang', 'Dây cờ', '🎏', 2], ['hang4', 'hang', 'Bóng bay', '🎈🎈', 2], ['hang5', 'hang', 'Cầu vồng', '🌈', 3], ['hang6', 'hang', 'Mặt trăng', '🌙', 3], ['hang7', 'hang', 'Sao băng', '🌠', 4], ['hang8', 'hang', 'Chuông Noel', '🔔', 2, 'noel'],
    ['floor1', 'floor', 'Thảm cỏ', '#a5d6a7', 1], ['floor2', 'floor', 'Sàn gỗ', '#bcaaa4', 1], ['floor3', 'floor', 'Bãi cát', '#ffe082', 2], ['floor4', 'floor', 'Thảm hoa', 'repeating-linear-gradient(90deg,#f8bbd0 0 20px,#c5e1a5 20px 40px)', 3], ['floor5', 'floor', 'Sân tuyết', '#eceff1', 2, 'noel'], ['floor6', 'floor', 'Thảm vàng', 'linear-gradient(90deg,#ffd54f,#ffb300,#ffd54f)', 4],
    ['bed1', 'bed', 'Ổ rơm', '🪺', 1], ['bed2', 'bed', 'Gối êm', '🛏️', 2], ['bed3', 'bed', 'Ổ mây', '☁️', 3], ['bed4', 'bed', 'Ngai vàng', '🪑👑', 4],
    ['toy1', 'toy', 'Quả bóng', '⚽', 1], ['toy2', 'toy', 'Gấu bông', '🧸', 1], ['toy3', 'toy', 'Xe đồ chơi', '🚗', 2], ['toy4', 'toy', 'Giá sách', '📚', 2], ['toy5', 'toy', 'Cây đàn', '🎸', 3], ['toy6', 'toy', 'Kính thiên văn', '🔭', 3], ['toy7', 'toy', 'Tên lửa', '🚀', 4], ['toy8', 'toy', 'Hộp quà Noel', '🎁', 2, 'noel'], ['toy9', 'toy', 'Bánh chưng', '🟩', 2, 'tet'],
  ].map(([id, slot, name, look, r, season]) => ({ id, slot, name, look, r, season, price: r ? PRICE[r] : 0 }));
  const item = id => ITEMS.find(x => x.id === id);
  const deco = p => { if (!p.deco) p.deco = { own: ['sky0', 'side0'], put: { sky: 'sky0', side: 'side0' } }; return p.deco; };
  const isEmoji = s => !/^(#|linear|radial|repeating)/.test(s);
  function sceneHTML(p, put, size) {
    const g = k => put[k] ? item(put[k]) : null, sky = g('sky'), side = g('side'), hang = g('hang'), floor = g('floor'), bed = g('bed'), toy = g('toy'), lv = PANDA_LEVELS[p.level];
    return `<div class="nest" style="background:${sky ? sky.look : ITEMS[0].look}">
      ${floor ? `<div class="n-floor" style="background:${floor.look}"></div>` : '<div class="n-floor"></div>'}
      ${side ? `<div class="n-side l">${side.look}</div><div class="n-side r">${side.look}</div>` : ''}
      ${hang ? `<div class="n-hang">${hang.look}</div>` : ''}
      ${bed ? `<div class="n-bed">${bed.look}</div>` : ''}
      ${toy ? `<div class="n-toy">${toy.look}</div>` : ''}
      <button class="n-panda" id="tapPanda" aria-label="Chạm vào gấu">${panda(Math.round((size || 190) * lv.size), 'bob pet-panda')}</button>
      <div class="n-badge">${lv.badge}</div><div class="n-say" id="pandaSay"></div></div>`;
  }
  const HELLO = () => { const h = new Date().getHours(); return h < 6 ? 'Khuya lắm rồi, mình đi ngủ thôi 😴' : h < 11 ? 'Chào buổi sáng! Học một bài cho tỉnh táo nào ☀️' : h < 14 ? 'Ăn trưa xong nghỉ chút rồi học nhé 🍙' : h < 18 ? 'Chiều rồi, cùng học một bài nha!' : h < 21 ? 'Tối nay học nhẹ một bài rồi chơi nhé 🌙' : 'Khuya rồi, học nhẹ một bài rồi đi ngủ nha 😴'; };
  const TAP = ['Hihi, nhột quá!', 'Gấu thương bạn lắm! 🥰', 'Cho gấu ăn đi mà 🍙', 'Học xong bài là gấu vui nhất!', 'Ôm cái nào 🤗', 'Gấu đang lớn đó, thấy không?', 'Bạn giỏi ghê!'];

  SCREENS.pandahome = (v, A = {}) => {
    const p = me(), d = deco(p), lv = PANDA_LEVELS[p.level], next = PANDA_LEVELS[p.level + 1];
    const tab = A.tab || 'sky', tryOn = A.try || null, put = Object.assign({}, d.put, tryOn ? { [item(tryOn).slot]: tryOn } : {});
    const se = curSeason();
    const list = ITEMS.filter(x => x.slot === tab && (!x.season || (se && se.id === x.season) || d.own.includes(x.id)));
    v.innerHTML = `${topbar('🐼 Nhà Gấu Trúc')}
    <div class="pet card">${sceneHTML(p, put)}
      <h2>${lv.badge} ${lv.name}</h2>
      ${next ? `<p>Cho gấu ăn đủ ${MEALS_PER_LEVEL} bữa để lớn thành <b>${next.name}</b> ${next.badge}</p><div class="meals">${Array.from({ length: MEALS_PER_LEVEL }, (_, i) => `<i class="${i < p.meals ? 'on' : ''}">🍙</i>`).join('')}</div>` : '<p>Gấu đã trở thành Giáo sư! Bạn thật tuyệt vời! 🏆</p>'}
      <p class="muted">Mỗi lượt học đạt từ 80% = 1 bữa. Lá tre dùng để cho gấu ăn thêm hoặc mua đồ trang trí.</p>
      <div class="actions"><button class="btn" id="feed">🍙 Cho ăn (10 lá tre)</button><button class="btn ghost" data-go="spin">🎡 Vòng quay ${p.spins ? `(${p.spins})` : ''}</button></div></div>
    <div class="card shop"><h3>🛍️ Cửa hàng trang trí <small class="muted">🎋 ${p.bamboo} lá tre</small></h3>
      <div class="shop-tabs">${SLOTS.map(([k, n]) => `<button class="${k === tab ? 'on' : ''}" data-tab="${k}">${n}</button>`).join('')}</div>
      <p class="muted">Chạm một món để <b>bày thử</b>, ưng thì bấm Mua. ${se ? `${se.icon} Đồ ${se.name.toLowerCase()} chỉ bán trong mùa!` : ''}</p>
      <div class="shop-grid">${list.map(x => { const own = d.own.includes(x.id), on = d.put[x.slot] === x.id, R = RAR[x.r] || ['Có sẵn', '#9e9e9e'];
        return `<button class="it ${tryOn === x.id ? 'try' : ''} ${on ? 'on' : ''}" data-id="${x.id}" style="--rc:${R[1]}"><span class="it-look" style="${isEmoji(x.look) ? '' : `background:${x.look}`}">${isEmoji(x.look) ? x.look : ''}</span><b>${x.name}</b><small style="color:${R[1]}">${x.season ? '🎉 ' : ''}${R[0]}</small><small>${own ? (on ? '✔ Đang dùng' : 'Đã có') : `🎋 ${x.price}`}</small></button>`; }).join('')}
        ${d.put[tab] && tab !== 'sky' ? `<button class="it" data-off="${tab}"><span class="it-look">🚫</span><b>Cất đi</b><small>&nbsp;</small></button>` : ''}</div>
      ${tryOn ? (() => { const x = item(tryOn), own = d.own.includes(x.id); return `<div class="try-bar">Đang bày thử: <b>${x.name}</b> ${own ? `<button class="btn" id="useIt">Dùng món này</button>` : `<button class="btn" id="buyIt">Mua 🎋 ${x.price}</button>`}<button class="btn ghost" id="cancelTry">Thôi</button></div>`; })() : ''}</div>
    <div class="levels">${PANDA_LEVELS.map((l, i) => `<div class="lv ${i <= p.level ? 'on' : ''}"><span>${l.badge}</span><small>${l.name}</small></div>`).join('')}</div>`;
    const say = t => { const s = $('#pandaSay'); s.textContent = t; s.classList.remove('show'); void s.offsetWidth; s.classList.add('show'); };
    after(() => say(HELLO()), 300);
    $('#tapPanda').onclick = () => { const im = v.querySelector('.pet-panda'); im.classList.remove('hop', 'spin'); void im.offsetWidth; im.classList.add(pick(['hop', 'spin'])); SND.note(ri(0, 5)); say(pick(TAP)); };
    $('#feed').onclick = () => {
      if (p.bamboo < 10) return toast('Cần 10 lá tre. Học thêm bài để có lá tre nhé!');
      p.bamboo -= 10; p.meals++; let msg = 'Gấu ăn ngon lành! 🍙';
      if (p.meals >= MEALS_PER_LEVEL && p.level < PANDA_LEVELS.length - 1) { p.meals = 0; p.level++; msg = `🎉 Gấu lớn lên: ${PANDA_LEVELS[p.level].name}!`; confetti(); SND.win(); } else SND.ok();
      save(); toast(msg); go('pandahome', { tab });
    };
    v.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => go('pandahome', { tab: b.dataset.tab }));
    v.querySelectorAll('.it[data-id]').forEach(b => b.onclick = () => go('pandahome', { tab, try: b.dataset.id }));
    v.querySelectorAll('[data-off]').forEach(b => b.onclick = () => { delete d.put[b.dataset.off]; save(); go('pandahome', { tab }); });
    const keepScroll = () => { const y = window.scrollY; return () => window.scrollTo(0, y); };
    if ($('#cancelTry')) $('#cancelTry').onclick = () => go('pandahome', { tab });
    if ($('#useIt')) $('#useIt').onclick = () => { d.put[item(tryOn).slot] = tryOn; save(); SND.ok(); go('pandahome', { tab }); };
    if ($('#buyIt')) $('#buyIt').onclick = () => { const x = item(tryOn); if (p.bamboo < x.price) return toast(`Còn thiếu ${x.price - p.bamboo} lá tre. Học thêm bài nhé! 🎋`); p.bamboo -= x.price; d.own.push(x.id); d.put[x.slot] = x.id; save(); confetti(40); SND.win(); toast(`Đã mua ${x.name}! 🎉`); go('pandahome', { tab }); };
    if (A.try) { const r = keepScroll(); after(() => v.querySelector('.shop')?.scrollIntoView({ block: 'start' }), 20); }
  };

  /* ================= VÒNG QUAY ================= */
  const PRIZES = [['🎋 10 lá tre', p => { p.bamboo += 10; }], ['🎋 25 lá tre', p => { p.bamboo += 25; }], ['🎟️ 2 vé chơi', p => { p.tickets += 2; }], ['🌟 Sticker mới', p => { const i = newSticker(p); if (i == null) p.bamboo += 30; return i == null ? 'Đủ sticker rồi, đổi thành 30 lá tre' : `${STICKERS[i][0]} ${STICKERS[i][1]}`; }],
    ['🎋 50 lá tre', p => { p.bamboo += 50; }], ['🍙 1 bữa cho gấu', p => { p.meals++; if (p.meals >= MEALS_PER_LEVEL && p.level < PANDA_LEVELS.length - 1) { p.meals = 0; p.level++; } }], ['🎁 Đồ trang trí', p => { const d = deco(p), left = ITEMS.filter(x => x.r && x.r <= 2 && !x.season && !d.own.includes(x.id)); if (!left.length) { p.bamboo += 40; return 'Đã có hết, đổi thành 40 lá tre'; } const x = pick(left); d.own.push(x.id); return `${isEmoji(x.look) ? x.look : '🎨'} ${x.name}`; }], ['🎋 15 lá tre', p => { p.bamboo += 15; }]];
  const W = [18, 10, 14, 14, 5, 12, 9, 18];
  SCREENS.spin = v => {
    const p = me(), n = PRIZES.length, cols = ['#ffcc80', '#a5d6a7', '#90caf9', '#f48fb1', '#ffe082', '#ce93d8', '#80cbc4', '#ffab91'];
    const grad = cols.map((c, i) => `${c} ${i * 360 / n}deg ${(i + 1) * 360 / n}deg`).join(',');
    v.innerHTML = `${topbar('🎡 Vòng quay may mắn', 'pandahome')}
    <div class="card center-col"><p>Bạn có <b>${p.spins || 0}</b> lượt quay. Mở rương nhiệm vụ hằng ngày để nhận thêm lượt nhé!</p>
    <div class="wheel-wrap"><div class="wheel-pin">▼</div><div class="wheel" id="wheel" style="background:conic-gradient(${grad})">${PRIZES.map((x, i) => `<span style="transform:rotate(${(i + .5) * 360 / n}deg) translateY(-118px) rotate(${-(i + .5) * 360 / n}deg)">${x[0].split(' ')[0]}<small>${x[0].split(' ').slice(1).join(' ')}</small></span>`).join('')}</div></div>
    <button class="btn big" id="spinBtn" ${p.spins ? '' : 'disabled'}>🎡 Quay!</button></div>`;
    $('#spinBtn').onclick = () => {
      if (!p.spins) return; p.spins--; save(); $('#spinBtn').disabled = true;
      let r = Math.random() * W.reduce((a, b) => a + b), k = 0; while ((r -= W[k]) > 0) k++;
      const deg = 360 * 6 + (360 - (k + .5) * 360 / n); const wh = $('#wheel'); wh.style.transition = 'transform 4s cubic-bezier(.17,.67,.2,1)'; wh.style.transform = `rotate(${deg}deg)`;
      for (let i = 0; i < 12; i++) after(() => SND.tap(), i * 300);
      after(() => { const extra = PRIZES[k][1](p); save(); confetti(); SND.win(); toast(`🎉 Trúng: ${extra || PRIZES[k][0]}`); after(() => go('spin'), 1600); }, 4200);
    };
  };

  /* ================= ĐẤU TRƯỜNG ================= */
  const RANKS = [[0, 'Gấu Con', '🐾'], [1080, 'Gấu Đồng', '🥉'], [1160, 'Gấu Bạc', '🥈'], [1240, 'Gấu Vàng', '🥇'], [1330, 'Gấu Bạch Kim', '💠'], [1420, 'Gấu Kim Cương', '💎'], [1520, 'Kiện Tướng', '⚔️'], [1650, 'Huyền Thoại', '👑']];
  const rankOf = pw => { let r = 0; RANKS.forEach((x, i) => { if (pw >= x[0]) r = i; }); return r; };
  const BOTS = ['Gấu Mập', 'Gấu Nâu', 'Gấu Tuyết', 'Gấu Ninja', 'Gấu Thông Thái', 'Gấu Robot', 'Gấu Phù Thủy', 'Gấu Rồng'];
  const arena = p => { if (!p.arena) p.arena = { power: 1000, win: 0, lose: 0, date: '', n: 0 }; if (p.arena.date !== todayStr()) { p.arena.date = todayStr(); p.arena.n = 0; } return p.arena; };
  const DAILY_FIGHTS = 10, NQ = 12, QSEC = 25;
  function arenaGen(g, s) {
    const p = me(), gens = [];
    Object.keys(p.lessons).forEach(k => { const [gg, ss, ci, li] = k.split('|'); if (+gg === g && ss === s && p.lessons[k].best >= 1) { try { const r = resolveLesson(g, s, +ci, +li); if (r.kind === 'lesson' && r.gen) gens.push(r.gen); } catch (e) { } } });
    if (gens.length < 3) { const tops = topicsOf(g, s); gens.push(...gensInRange(g, s, 0, Math.max(1, Math.ceil(tops.length / 2)))); }
    return gens.length ? () => pick(gens)() : null;
  }
  const mcOnly = q => { if (!q) return null; if (q.type !== 'input') return q.ch && q.ch.length >= 2 ? q : null; const c = +q.ans; if (isNaN(c)) return null; const f = x => fmt(x) + (q.unit ? ' ' + q.unit : ''); return Object.assign(Q(q.q, f(c), nearN(c, 0).map(f), q.ex, q.art), q.pass ? { pass: q.pass } : {}); };

  SCREENS.arena = (v, A = {}) => {
    const p = me(), a = arena(p), rk = rankOf(a.power), subs = SUBJECTS(p.grade), learned = dayDone(p) > 0 || DB.freePlay;
    v.innerHTML = `${topbar('⚔️ Đấu trường Gấu Trúc')}
    <div class="card arena-head"><div class="ar-rank">${RANKS[rk][2]}</div><div><b>${RANKS[rk][1]}</b><small>Sức mạnh ${a.power} · Thắng ${a.win} · Thua ${a.lose}</small>
      ${RANKS[rk + 1] ? `<div class="pbar"><i style="width:${Math.min(100, (a.power - RANKS[rk][0]) / (RANKS[rk + 1][0] - RANKS[rk][0]) * 100)}%"></i></div><small>Còn ${RANKS[rk + 1][0] - a.power} sức mạnh để lên ${RANKS[rk + 1][1]} ${RANKS[rk + 1][2]}</small>` : '<small>Bậc cao nhất! 👑</small>'}</div>
      <div class="ar-today">Hôm nay<br><b>${a.n}/${DAILY_FIGHTS}</b> trận</div></div>
    ${!learned ? `<div class="card center-col"><p>🔒 Học xong <b>1 bài</b> hoặc làm <b>1 đề</b> hôm nay để mở Đấu trường nha!</p><button class="btn" data-go="home">Đi học bài nào</button></div>`
      : a.n >= DAILY_FIGHTS ? '<div class="card center-col"><p>Hôm nay đấu đủ 10 trận rồi. Mai quay lại nhé! 🌙</p></div>'
      : `<div class="card"><h3>Chọn môn đấu</h3><div class="seg">${subs.map(x => `<button data-s="${x.id}">${x.icon} ${x.name}</button>`).join('')}</div>
        <p class="muted">Câu hỏi lấy từ những bài con đã học. Đối thủ là Gấu máy mạnh ngang sức con. Trả lời <b>đúng và nhanh hơn</b> thì gấu của con tấn công!</p></div>`}
    <div class="card"><h3>📜 Luật chơi</h3><ul class="rules"><li>Mỗi trận ${NQ} câu, mỗi câu ${QSEC} giây. Mỗi gấu có 100 máu.</li><li>Con đúng trước (hoặc Gấu máy sai): Gấu máy mất máu. Gấu máy đúng mà con sai hoặc chậm hơn: gấu của con mất máu.</li><li>⭐ <b>Ngôi sao hi vọng</b>: mỗi trận dùng 1 lần, bấm trước khi trả lời. Đúng trước thì đánh gấp đôi; sai thì gấu của con tự mất 10 máu.</li><li>Thắng: +sức mạnh, +20 lá tre. Thua: −sức mạnh. Lên bậc từ Gấu Con tới Huyền Thoại.</li></ul>
      <div class="rank-row">${RANKS.map((r, i) => `<span class="${i <= rk ? 'on' : ''}">${r[2]}<small>${r[1]}</small></span>`).join('')}</div></div>`;
    v.querySelectorAll('[data-s]').forEach(b => b.onclick = () => startFight(p.grade, b.dataset.s));
  };

  function startFight(g, s) {
    const gen = arenaGen(g, s); if (!gen) return toast('Chưa có bài để đấu môn này');
    const qs = []; const seen = new Set(); let guard = 0;
    while (qs.length < NQ && guard++ < 300) { let q; try { q = mcOnly(gen()); } catch (e) { q = null; } if (q && !seen.has(q.q)) { seen.add(q.q); qs.push(q); } }
    if (qs.length < 5) return toast('Chưa đủ câu hỏi, học thêm bài nhé');
    const a = arena(me()), rk = rankOf(a.power);
    const bot = { name: BOTS[Math.min(BOTS.length - 1, rk)], acc: Math.min(.93, .6 + rk * .045 + Math.random() * .05), spd: Math.max(5, 15 - rk * 1.3), hue: ri(0, 360) };
    go('fight', { g, s, qs, bot });
  }
  SCREENS.fight = (v, A) => {
    const p = me(), F = { i: 0, me: 100, bot: 100, star: true, starOn: false, lock: false };
    const field = () => `<div class="arena-field">
      <div class="fighter mine"><div class="hp"><i style="width:${F.me}%"></i></div>${panda(110, 'f-me')}<b>${esc(p.name)}</b><small>${F.me}/100</small></div>
      <div class="vs">VS</div>
      <div class="fighter bot"><div class="hp"><i style="width:${F.bot}%"></i></div><span class="bot-skin" style="filter:hue-rotate(${A.bot.hue}deg) saturate(1.4)">${panda(110, 'f-bot')}</span><b>${A.bot.name}</b><small>${F.bot}/100</small></div></div>`;
    function render() {
      const q = A.qs[F.i]; F.lock = false; F.t0 = Date.now();
      const botOk = Math.random() < A.bot.acc, botT = Math.max(2.5, A.bot.spd + (Math.random() * 6 - 3)); F.bOk = botOk; F.bT = botT;
      v.innerHTML = `<div class="qtop"><button class="round" onclick="if(confirm('Bỏ trận này? Tính là thua nhé.'))go('arena')">✕</button><div class="pbar"><i id="tbar" style="width:100%"></i></div><div class="cnt">Câu ${F.i + 1}/${A.qs.length}</div></div>
        ${field()}<div class="card">${qBody(q)}</div>${answerView(q)}
        <div class="tools"><button class="btn ${F.starOn ? '' : 'ghost'} sm" id="star" ${F.star ? '' : 'disabled'}>⭐ Ngôi sao hi vọng${F.star ? '' : ' (đã dùng)'}</button><span id="botSt" class="muted">🤔 ${A.bot.name} đang nghĩ…</span></div>`;
      const tick = every(() => { const el = (Date.now() - F.t0) / 1000; const tb = $('#tbar'); if (tb) tb.style.width = Math.max(0, 100 - el / QSEC * 100) + '%'; if (el >= F.bT && !F.botShown) { F.botShown = true; const bs = $('#botSt'); if (bs) bs.textContent = `⚡ ${A.bot.name} đã trả lời!`; } if (el >= QSEC) resolve(null); }, 200);
      F.botShown = false; F.tick = tick;
      $('#star').onclick = () => { if (!F.star) return; F.starOn = !F.starOn; $('#star').classList.toggle('ghost', !F.starOn); SND.tap(); };
      v.querySelectorAll('.ch').forEach(b => b.onclick = () => resolve(+b.dataset.i));
    }
    function hit(side, dmg) {
      if (side === 'bot') F.bot = Math.max(0, F.bot - dmg); else F.me = Math.max(0, F.me - dmg);
      const el = v.querySelector(side === 'bot' ? '.f-bot' : '.f-me'); el?.classList.add('hurt');
      const atk = v.querySelector(side === 'bot' ? '.f-me' : '.f-bot'); atk?.classList.add('atk');
    }
    function resolve(pickI) {
      if (F.lock) return; F.lock = true; clearInterval(F.tick);
      const q = A.qs[F.i], t = (Date.now() - F.t0) / 1000, ok = pickI === q.a, botFirst = F.bOk && F.bT < t;
      v.querySelectorAll('.ch').forEach((b, k) => { b.disabled = true; if (k === q.a) b.classList.add('ok'); else if (k === pickI) b.classList.add('no'); });
      const base = 20 + (ok ? Math.max(0, Math.round((QSEC - t) / 3)) : 0); let msg;
      const used = F.starOn; if (used) { F.star = false; F.starOn = false; }
      if (ok && !botFirst) { const d = used ? base * 2 : base; hit('bot', d); msg = `💥 Đúng và nhanh! ${A.bot.name} mất ${d} máu${used ? ' (sao hi vọng x2!)' : ''}.`; SND.ok(); }
      else if (F.bOk && (!ok || botFirst)) { const d = 20 + (used && !ok ? 10 : 0); hit('me', d); msg = ok ? `⚡ Con đúng nhưng ${A.bot.name} nhanh hơn! Gấu của con mất ${d} máu.` : `😵 ${A.bot.name} trả lời đúng. Gấu của con mất ${d} máu.`; SND.no(); }
      else { if (used && !ok) hit('me', 10); msg = ok ? '' : `Cả hai đều chưa đúng.${used ? ' Sao hi vọng làm gấu mất 10 máu.' : ''}`; SND.no(); }
      const fb = $('#fb'); fb.className = 'feedback show ' + (ok ? 'good' : 'bad');
      const end = F.me <= 0 || F.bot <= 0 || F.i >= A.qs.length - 1;
      fb.innerHTML = `<div class="in"><div class="msg"><b>${msg}</b><span>${ok ? '' : `Đáp án đúng: <u>${q.ch[q.a]}</u>. `}${q.ex || ''}</span></div><button class="btn" id="goOn">${end ? 'Xem kết quả' : 'Câu tiếp ⚔️'}</button></div>`;
      const hpM = v.querySelector('.mine .hp i'), hpB = v.querySelector('.bot .hp i'); if (hpM) hpM.style.width = F.me + '%'; if (hpB) hpB.style.width = F.bot + '%';
      const sm = v.querySelector('.mine small'), sb = v.querySelector('.bot small'); if (sm) sm.textContent = F.me + '/100'; if (sb) sb.textContent = F.bot + '/100';
      const bs = $('#botSt'); if (bs) bs.textContent = F.bOk ? `${A.bot.name} trả lời đúng sau ${F.bT.toFixed(1)} giây` : `${A.bot.name} trả lời sai`;
      $('#goOn').onclick = () => { fb.className = 'feedback'; if (end) finish(); else { F.i++; render(); } };
    }
    function finish() {
      const a = arena(p), win = F.bot < F.me, draw = F.bot === F.me, before = rankOf(a.power);
      a.n++; let gain = 0;
      if (win) { gain = 25 + Math.round((F.me - F.bot) / 10); a.power += gain; a.win++; p.bamboo += 20; }
      else if (!draw) { gain = -15; a.power = Math.max(900, a.power - 15); a.lose++; }
      const rew = giveRewards(p, win ? 8 : 4, 10, 'arena'); const up = rankOf(a.power) > before; save();
      if (win) { confetti(); SND.win(); }
      v.innerHTML = `<div class="result">${panda(130, win ? 'hop' : 'shake')}<h2>${win ? '🏆 Thắng rồi!' : draw ? '🤝 Hòa!' : 'Thua mất rồi, lần sau sẽ thắng!'}</h2>
        <div class="score">Máu còn lại: con ${F.me} – ${A.bot.name} ${F.bot}</div>
        <div class="rewards"><span class="rw">💪 Sức mạnh ${gain >= 0 ? '+' : ''}${gain} → ${a.power}</span>${win ? '<span class="rw">🎋 +20 lá tre</span>' : ''}${rew.filter(x => /Nhiệm vụ|Sticker|lớn lên/.test(x)).map(x => `<span class="rw">${x}</span>`).join('')}</div>
        ${up ? `<h3>🎉 Lên bậc ${RANKS[rankOf(a.power)][1]} ${RANKS[rankOf(a.power)][2]}!</h3>` : ''}
        <div class="actions"><button class="btn" data-go="arena">⚔️ Đấu tiếp</button><button class="btn ghost" data-go="home">🏡 Về làng</button></div></div>`;
    }
    render();
  };

  /* ================= TRANG CHỦ: nhiệm vụ, rương, mùa lễ, nhà Đấu trường ================= */
  const oldHome = SCREENS.home;
  SCREENS.home = (v, A) => {
    oldHome(v, A);
    const p = me(), q = qday(p), n = Object.keys(q.done).length, se = curSeason();
    const chest = CHESTS.map(([need, k, name, leaf, spins]) => { const st = q.chest[k] ? 'opened' : n >= need ? 'ready' : 'lock'; return `<button class="chest ${st}" data-chest="${k}">${st === 'opened' ? '📭' : name.split(' ')[0]}<small>${name.slice(3)}<br>${st === 'opened' ? 'Đã mở' : st === 'ready' ? 'Mở ngay!' : `Cần ${need} nhiệm vụ`}</small></button>`; }).join('');
    const box = `<section class="card quests"><div class="q-head"><h3>🎯 Nhiệm vụ hôm nay <small>${n}/${QUESTS.length}</small></h3>${p.streak ? `<span class="streak">🔥 Chuỗi ${p.streak} ngày${p.last === todayStr() ? '' : ' – học 1 bài để giữ chuỗi!'}</span>` : ''}</div>
      <div class="q-list">${QUESTS.map(([k, ic, t]) => `<div class="q ${q.done[k] ? 'done' : ''}"><span>${q.done[k] ? '✅' : ic}</span>${t}</div>`).join('')}</div><div class="chests">${chest}</div></section>`;
    const sb = se ? `<section class="season" ><b>${se.icon} ${se.name}</b> ${se.end ? (() => { const e = new Date(new Date().getFullYear(), se.end[0] - 1, se.end[1]), dd = Math.ceil((e - new Date()) / 864e5); return dd > 0 ? `· còn ${dd} ngày tới Giáng sinh` : '· Giáng sinh vui vẻ!'; })() : ''}<small>Bộ sticker ${se.name.toLowerCase()} ${se.stk.filter((_, k) => p.stickers.includes(se.base + k)).length}/${se.stk.length} · học bài dễ ra sticker mùa lễ hơn, nhà Gấu có đồ trang trí mùa lễ.</small><span class="season-fly">${se.stk.slice(0, 4).map(x => x[0]).join(' ')}</span></section>` : '';
    v.querySelector('.hero')?.insertAdjacentHTML('afterend', sb + box);
    const vil = v.querySelector('.village'); const a = arena(p);
    vil?.insertAdjacentHTML('beforeend', `<button class="house" style="--c:#7e57c2" data-go="arena"><span class="roof"></span><span class="ic">⚔️</span><b>Đấu trường</b><small>${RANKS[rankOf(a.power)][2]} ${RANKS[rankOf(a.power)][1]}</small></button>`);
    v.querySelectorAll('[data-chest]').forEach(b => b.onclick = () => {
      const c = CHESTS.find(x => x[1] === b.dataset.chest), qq = qday(p);
      if (qq.chest[c[1]]) return toast('Rương này mở rồi, mai có rương mới nhé!');
      if (Object.keys(qq.done).length < c[0]) return toast(`Làm đủ ${c[0]} nhiệm vụ để mở ${c[2]} nhé!`);
      qq.chest[c[1]] = 1; p.bamboo += c[3]; p.spins = (p.spins || 0) + c[4]; save(); confetti(); SND.win();
      toast(`${c[2]}: 🎋 +${c[3]} lá tre, 🎡 +${c[4]} lượt quay!`); go('home');
    });
  };

  /* tủ sticker: thêm các bộ mùa lễ */
  const oldStk = SCREENS.stickers;
  SCREENS.stickers = (v, A) => {
    const p = me(), have = new Set(p.stickers), se = curSeason();
    const base = STICKERS.slice(0, BASE_N);
    v.innerHTML = `${topbar('🎒 Tủ sticker')}<p class="muted">Học bài đạt từ 70% là có thể nhận sticker mới. Có ${p.stickers.filter(i => i < BASE_N).length}/${BASE_N} bạn thường${se ? `, đang ${se.name.toLowerCase()}: sticker mùa lễ dễ ra hơn!` : ''}</p>
      <div class="stk-grid">${base.map((s, i) => `<div class="stk ${have.has(i) ? 'on' : ''}"><span>${have.has(i) ? s[0] : '❔'}</span><small>${have.has(i) ? s[1] : '???'}</small></div>`).join('')}</div>
      ${SEASONS.map(S => `<h3 class="stk-h">${S.icon} Bộ ${S.name.toLowerCase()} ${S.stk.filter((_, k) => have.has(S.base + k)).length}/${S.stk.length} ${se && se.id === S.id ? '<small class="hot">Đang mở</small>' : '<small class="muted">Chỉ có trong mùa</small>'}</h3>
        <div class="stk-grid">${S.stk.map((s, k) => `<div class="stk ${have.has(S.base + k) ? 'on' : ''}"><span>${have.has(S.base + k) ? s[0] : '❔'}</span><small>${have.has(S.base + k) ? s[1] : '???'}</small></div>`).join('')}</div>`).join('')}`;
  };
  window.FUN = { SEASONS, curSeason, ITEMS, RANKS, QUESTS, arenaGen };
})();
