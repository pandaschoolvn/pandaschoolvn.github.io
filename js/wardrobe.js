/* PandaSchool – TỦ ĐỒ CỦA GẤU + XƯỞNG HUY HIỆU PIXEL.
   Tủ đồ: Gấu đội mũ, đeo kính, quàng khăn, cầm đồ, có bạn đồng hành và hiệu ứng. Mua bằng lá tre; một số món mở khi đạt thành tích
   (level, Boss tuần, Hầm mỏ, Vượt chướng ngại) hoặc chỉ bán trong mùa lễ. Đồ đang mặc hiện ở mọi chỗ có Gấu của bé.
   Xưởng huy hiệu pixel: bé tự tô huy hiệu 12 × 12 ô, có màu mở thêm theo số huy hiệu ở Hành trình, ghim một huy hiệu để đeo.
   Dữ liệu: p.ward = { own: [mã], on: {chỗ: mã}, px: [{n: tên, d: chuỗi 144 kí tự}], pin: số thứ tự | null }. Nạp sau island.js. */
'use strict';
(() => {
  const SLOTS = [['hat', '🎩 Mũ'], ['face', '🕶️ Kính'], ['neck', '🎀 Cổ'], ['hand', '🎈 Tay cầm'], ['buddy', '🐥 Bạn đồng hành'], ['fx', '✨ Hiệu ứng']];
  // vị trí trên ảnh Gấu (tỉ lệ theo cạnh ảnh): [x, y, cỡ chữ]
  const POS = { hat: [.5, .09, .4], face: [.5, .44, .36], neck: [.5, .63, .2], hand: [.73, .64, .26], buddy: [.93, .86, .26] };
  const season = () => window.ISLAND && ISLAND.season ? ISLAND.season() : null;
  const lvOf = p => window.HERO ? HERO.H(p).lv : 1;
  // điều kiện mở: p => [đang có, cần, lời mô tả]
  const C = {
    lv: n => p => [lvOf(p), n, `Đạt level ${n}`],
    wk: n => p => [(p.journey && p.journey.wkWins) || 0, n, `Hạ ${n} Boss tuần`],
    boss: n => p => [(p.journey && p.journey.boss) || 0, n, `Hạ ${n} Boss ở Phiêu lưu`],
    mine: n => p => [(p.mine && p.mine.deep) || 0, n, `Đào tới tầng ${n} Hầm mỏ`],
    fos: n => p => [(p.mine && p.mine.fos && p.mine.fos.length) || 0, n, `Tìm ${n} hóa thạch`],
    obby: n => p => [p.obby ? Object.keys(p.obby.best || {}).length : 0, n, `Vượt ${n} đường chướng ngại`],
    xu: id => p => [((p.obby || {}).got || []).includes(id) ? 1 : 0, 1, 'Đổi bằng xu 🪙 ở Vượt chướng ngại'],
    badge: n => p => [window.HERO ? Object.keys(HERO.H(p).b).length : 0, n, `Có ${n} huy hiệu`],
    isl: n => p => [(p.island && p.island.done.length) || 0, n, `Xây ${n} công trình ở Đảo Gấu`],
  };
  // [mã, chỗ, hình, tên, giá lá tre, điều kiện, mùa]
  const ITEMS = [
    ['h1', 'hat', '🧢', 'Mũ lưỡi trai', 60], ['h2', 'hat', '👒', 'Mũ rơm', 80], ['h3', 'hat', '🎀', 'Nơ cài tóc', 50], ['h4', 'hat', '🤠', 'Mũ cao bồi', 120],
    ['h5', 'hat', '🎩', 'Mũ ảo thuật', 160], ['h6', 'hat', '⛑️', 'Mũ thợ mỏ', 0, C.mine(5)], ['h7', 'hat', '🪖', 'Mũ chiến binh', 0, C.obby(3)],
    ['h8', 'hat', '👑', 'Vương miện', 300, C.lv(30)], ['h9', 'hat', '🔥', 'Mũ lửa Boss', 0, C.wk(1)], ['h10', 'hat', '🎅', 'Mũ Noel', 100, null, 'noel'], ['h11', 'hat', '🏮', 'Mũ đèn lồng', 100, null, 'trungthu'],
    ['f1', 'face', '👓', 'Kính cận', 50], ['f2', 'face', '🕶️', 'Kính râm', 90], ['f3', 'face', '🥽', 'Kính bơi', 110], ['f4', 'face', '🤿', 'Kính lặn', 0, C.isl(5)],
    ['n1', 'neck', '🎀', 'Nơ xinh', 40], ['n2', 'neck', '🧣', 'Khăn len', 70], ['n3', 'neck', '📿', 'Vòng hạt', 90], ['n4', 'neck', '🌺', 'Vòng hoa', 110],
    ['n5', 'neck', '🏅', 'Huy chương vàng', 0, C.badge(10)], ['n6', 'neck', '🔔', 'Chuông Noel', 80, null, 'noel'], ['px', 'neck', '🖼️', 'Huy hiệu pixel của con', 0, p => [W(p).pin != null ? 1 : 0, 1, 'Ghim một huy hiệu ở Xưởng pixel']],
    ['t1', 'hand', '🎋', 'Cành tre', 30], ['t2', 'hand', '🍭', 'Kẹo mút', 40], ['t3', 'hand', '🎈', 'Bóng bay', 50], ['t4', 'hand', '🍦', 'Kem ốc quế', 50],
    ['t5', 'hand', '🌂', 'Chiếc ô', 80], ['t6', 'hand', '🪄', 'Đũa phép', 160], ['t7', 'hand', '⛏️', 'Cuốc vàng', 0, C.fos(4)], ['t8', 'hand', '🗡️', 'Kiếm dũng sĩ', 0, C.boss(3)],
    ['t9', 'hand', '🧧', 'Bao lì xì', 80, null, 'tet'], ['t10', 'hand', '🪁', 'Cánh diều', 80, null, 'he'],
    ['b1', 'buddy', '🐥', 'Gà con', 100], ['b2', 'buddy', '🐱', 'Mèo mướp', 150], ['b3', 'buddy', '🐶', 'Cún con', 150], ['b4', 'buddy', '🐰', 'Thỏ trắng', 150],
    ['b5', 'buddy', '🦜', 'Vẹt biết nói', 220], ['b6', 'buddy', '🐲', 'Rồng nhỏ', 300, C.lv(20)], ['b7', 'buddy', '🦄', 'Kỳ lân', 0, C.obby(6)], ['b8', 'buddy', '🦕', 'Khủng long con', 0, C.fos(12)],
    ['x1', 'fx', '✨', 'Lấp lánh', 120], ['x2', 'fx', '💖', 'Tim bay', 120], ['x3', 'fx', '🫧', 'Bong bóng', 100], ['x4', 'fx', '🌸', 'Hoa rơi', 150], ['x5', 'fx', '⭐', 'Sao vàng', 0, C.lv(10)], ['x6', 'fx', '❄️', 'Tuyết rơi', 100, null, 'noel'],
    // đổi bằng xu nhặt ở Vượt chướng ngại (XU_SHOP trong obby.js)
    ['o1', 'neck', '🧦', 'Tất may mắn', 0, C.xu('o1')], ['o2', 'hand', '🥏', 'Đĩa bay', 0, C.xu('o2')], ['o3', 'fx', '🪽', 'Đôi cánh', 0, C.xu('o3')], ['o4', 'hand', '🛹', 'Ván trượt', 0, C.xu('o4')],
    ['o5', 'buddy', '🐿️', 'Sóc chuột', 0, C.xu('o5')], ['o6', 'buddy', '🚀', 'Tên lửa mini', 0, C.xu('o6')], ['o7', 'fx', '🌈', 'Vệt cầu vồng', 0, C.xu('o7')], ['o8', 'hand', '🏆', 'Cúp vượt rào', 0, C.xu('o8')],
  ].map(([id, slot, ic, name, price, cond, se]) => ({ id, slot, ic, name, price, cond, se }));
  const item = id => ITEMS.find(x => x.id === id);
  window.WARD_GIVE = (p, id) => { const w = W(p); if (item(id) && !w.own.includes(id)) w.own.push(id); };
  function W(p) { if (!p.ward) p.ward = { own: [], on: {}, px: [], pin: null }; return p.ward; }

  /* ================= vẽ Gấu mặc đồ ================= */
  const PAL = ['', '#000000', '#ffffff', '#e53935', '#fb8c00', '#fdd835', '#43a047', '#1e88e5', '#8e24aa', // 8 màu đầu có sẵn
    '#f48fb1', '#80deea', '#a1887f', '#9e9e9e', '#c0ca33', '#ffb300', '#00897b', '#3949ab', '#d81b60', '#6d4c41', '#26c6da', '#ffd54f', '#b39ddb', '#ff7043', '#1b5e20', '#ffd700'];
  const PX = 12, KEYS = '0123456789abcdefghijklmnop';
  function pxSVG(d, size = 48, grid = false) {
    let r = '';
    for (let i = 0; i < PX * PX; i++) { const k = KEYS.indexOf(d[i] || '0'); if (k > 0) r += `<rect x="${i % PX}" y="${Math.floor(i / PX)}" width="1.02" height="1.02" fill="${PAL[k]}"/>`; }
    return `<svg class="pxb" viewBox="0 0 ${PX} ${PX}" width="${size}" height="${size}" shape-rendering="crispEdges">${grid ? `<rect width="${PX}" height="${PX}" fill="#fff"/>` : ''}${r}</svg>`;
  }
  function dressHTML(p, px, on) {
    let s = '';
    for (const [slot, [x, y, f]] of Object.entries(POS)) {
      const id = on[slot]; if (!id) continue;
      if (id === 'px') { const d = W(p).px[W(p).pin]; if (d) s += `<span class="dr-x dr-px" style="left:${x * 100}%;top:${y * 100}%">${pxSVG(d.d, Math.round(px * .2))}</span>`; continue; }
      const it = item(id); if (it) s += `<span class="dr-x dr-${slot}" style="left:${x * 100}%;top:${y * 100}%;font-size:${Math.round(px * f)}px">${it.ic}</span>`;
    }
    const fx = on.fx && item(on.fx);
    if (fx) [[.12, .2], [.86, .26], [.08, .62], [.9, .58], [.5, -.02]].forEach(([x, y], i) => { s += `<span class="dr-x dr-fx" style="left:${x * 100}%;top:${y * 100}%;font-size:${Math.round(px * .14)}px;animation-delay:${i * .37}s">${fx.ic}</span>`; });
    return s;
  }
  /** mặc đồ cho ảnh Gấu (img.panda) của bé đang học */
  function dress(img, onOverride) {
    if (img.dataset.dr || img.closest('.bot-skin,.no-dress') || img.classList.contains('f-bot')) return;
    img.dataset.dr = 1;
    const p = me(); if (!p || ROUTE.name === 'profiles') return;
    const on = onOverride || W(p).on; if (!Object.values(on).some(Boolean)) return;
    const px = +img.getAttribute('width') || 120, wrap = document.createElement('span');
    const keep = [...img.classList].filter(c => c !== 'panda');
    wrap.className = 'dress ' + keep.join(' '); keep.forEach(c => img.classList.remove(c));
    wrap.style.width = wrap.style.height = px + 'px';
    img.replaceWith(wrap); wrap.appendChild(img); wrap.insertAdjacentHTML('beforeend', dressHTML(p, px, on));
  }
  const scan = root => (root.querySelectorAll ? root.querySelectorAll('img.panda:not([data-dr])') : []).forEach(i => dress(i));
  if (window.MutationObserver) new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => { if (n.nodeType !== 1) return; if (n.matches && n.matches('img.panda:not([data-dr])')) dress(n); else scan(n); })))
    .observe(document.body, { childList: true, subtree: true });

  /* ================= màn hình Tủ đồ ================= */
  const okCond = (p, it) => !it.cond || (() => { const [c, n] = it.cond(p); return c >= n; })();
  const inSeason = it => !it.se || (season() && season()[0] === it.se);
  SCREENS.wardrobe = (v, A = {}) => {
    const p = me(), w = W(p), tab = A.tab || 'hat';
    if (tab === 'px') return studio(v, A);
    const tryOn = A.try ? item(A.try) : null, on = Object.assign({}, w.on, tryOn ? { [tryOn.slot]: tryOn.id } : {});
    const list = ITEMS.filter(x => x.slot === tab && (inSeason(x) || w.own.includes(x.id)));
    v.innerHTML = `${topbar('👗 Tủ đồ của Gấu', 'pandahome')}
      <div class="card wd-stage"><div class="wd-pan" id="wdPan"></div>
        <p class="muted center">${tryOn ? `Đang thử: <b>${tryOn.ic} ${tryOn.name}</b>` : 'Chạm một món để mặc thử cho Gấu.'}</p>
        ${tryOn ? (() => { const own = w.own.includes(tryOn.id), ok = okCond(p, tryOn), cd = tryOn.cond ? tryOn.cond(p) : null;
          return `<div class="actions">${own ? `<button class="btn" id="wear">${w.on[tryOn.slot] === tryOn.id ? '✔ Đang mặc' : '👕 Mặc món này'}</button>`
            : !ok ? `<span class="wd-lock">🔒 ${cd[2]} (${fmt(Math.min(cd[0], cd[1]))}/${fmt(cd[1])})</span>`
            : `<button class="btn" id="buy">${tryOn.price ? `Mua 🎋 ${tryOn.price}` : '🎁 Nhận miễn phí'}</button>`}<button class="btn ghost" id="cancel">Thôi</button></div>`; })() : ''}</div>
      <div class="seg wd-tabs">${SLOTS.map(([k, n]) => `<button data-tab="${k}" class="${k === tab ? 'on' : ''}">${n}</button>`).join('')}<button data-tab="px">🖌️ Huy hiệu pixel</button></div>
      <div class="card"><div class="wd-grid">${list.map(x => {
        const own = w.own.includes(x.id), worn = w.on[x.slot] === x.id, ok = okCond(p, x), cd = x.cond ? x.cond(p) : null;
        return `<button class="wd-it ${worn ? 'on' : ''} ${tryOn && tryOn.id === x.id ? 'try' : ''} ${!own && !ok ? 'lock' : ''}" data-id="${x.id}">
          <span>${x.id === 'px' && w.pin != null && w.px[w.pin] ? pxSVG(w.px[w.pin].d, 40) : x.ic}</span><b>${x.name}</b>
          <small>${own ? (worn ? '✔ Đang mặc' : 'Đã có') : !ok ? `🔒 ${cd[2]}` : x.price ? `🎋 ${x.price}` : '🎁 Miễn phí'}</small>${x.se ? '<em>Mùa lễ</em>' : ''}</button>`; }).join('')}
        ${w.on[tab] ? `<button class="wd-it" data-off="${tab}"><span>🚫</span><b>Cởi ra</b><small>&nbsp;</small></button>` : ''}</div>
        <p class="muted">Đồ có 🔒 mở khi con đạt thành tích. Đồ mùa lễ chỉ bán trong mùa, mua rồi giữ mãi.</p></div>`;
    const pan = $('#wdPan'); pan.innerHTML = panda(200, 'bob'); dress(pan.querySelector('img'), on);
    v.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => go('wardrobe', { tab: b.dataset.tab }));
    v.querySelectorAll('.wd-it[data-id]').forEach(b => b.onclick = () => { SND.tap(); go('wardrobe', { tab, try: b.dataset.id }); });
    v.querySelectorAll('[data-off]').forEach(b => b.onclick = () => { delete w.on[b.dataset.off]; save(); go('wardrobe', { tab }); });
    if ($('#cancel')) $('#cancel').onclick = () => go('wardrobe', { tab });
    if ($('#wear')) $('#wear').onclick = () => { w.on[tryOn.slot] = tryOn.id; save(); SND.ok(); go('wardrobe', { tab }); };
    if ($('#buy')) $('#buy').onclick = () => {
      if (p.bamboo < tryOn.price) return toast(`Còn thiếu ${tryOn.price - p.bamboo} lá tre. Học thêm bài nhé! 🎋`);
      p.bamboo -= tryOn.price; w.own.push(tryOn.id); w.on[tryOn.slot] = tryOn.id; save(); confetti(50); SND.win(); toast(`Gấu có ${tryOn.ic} ${tryOn.name} rồi!`); go('wardrobe', { tab });
    };
  };

  /* ================= Xưởng huy hiệu pixel ================= */
  const TPL = {
    'Khiên': ['............', '.1111111111.', '.1222222221.', '.1222222221.', '.1222222221.', '.1222222221.', '.1222222221.', '..12222221..', '..12222221..', '...122221...', '....1221....', '.....11.....'],
    'Ngôi sao': ['.....11.....', '.....11.....', '....1221....', '....1221....', '111122221111', '.1222222221.', '..12222221..', '..12222221..', '.1222112221.', '.12211..1221', '.111.....111', '............'],
    'Trái tim': ['............', '..111..111..', '.12221122221', '122222222221', '122222222221', '122222222221', '.1222222221.', '..12222221..', '...122221...', '....1221....', '.....11.....', '............'],
    'Huy chương': ['..33....33..', '...33..33...', '....3333....', '....1111....', '..11222211..', '.1222222221.', '.1222222221.', '.1222222221.', '.1222222221.', '..12222221..', '...111111...', '............'],
    'Trống': Array(12).fill('............'),
  };
  const tplData = (name, a, b, c) => TPL[name].join('').split('').map(ch => ch === '1' ? a : ch === '2' ? b : ch === '3' ? c : '0').join('');
  const nColors = p => Math.min(PAL.length - 1, 8 + (window.HERO ? Object.keys(HERO.H(p).b).length : 0));
  const MAXD = 6;
  const PS = { d: null, col: 1, tool: 'pen', name: '', idx: null };
  function studio(v, A) {
    const p = me(), w = W(p), nc = nColors(p);
    if (!PS.d || A.fresh) { PS.d = tplData('Khiên', '1', '5', '3'); PS.idx = null; PS.name = ''; }
    v.innerHTML = `${topbar('🖌️ Xưởng huy hiệu pixel', 'pandahome')}
      <div class="seg wd-tabs">${SLOTS.map(([k, n]) => `<button data-tab="${k}">${n}</button>`).join('')}<button class="on">🖌️ Huy hiệu pixel</button></div>
      <div class="card px-wrap"><div class="px-board" id="pxB">${PS.d.split('').map((k, i) => `<i data-i="${i}" style="background:${KEYS.indexOf(k) > 0 ? PAL[KEYS.indexOf(k)] : ''}"></i>`).join('')}</div>
        <div class="px-side"><div class="px-tools">
          <button class="btn sm ${PS.tool === 'pen' ? '' : 'ghost'}" data-tool="pen">✏️ Tô</button><button class="btn sm ${PS.tool === 'fill' ? '' : 'ghost'}" data-tool="fill">🪣 Đổ màu</button><button class="btn sm ${PS.tool === 'era' ? '' : 'ghost'}" data-tool="era">🧽 Tẩy</button></div>
          <div class="px-pal">${PAL.slice(1).map((c, k) => k + 1 <= nc ? `<button data-c="${k + 1}" class="${PS.col === k + 1 ? 'on' : ''}" style="background:${c}"></button>` : `<button disabled title="Có thêm huy hiệu ở Hành trình để mở màu">🔒</button>`).join('')}</div>
          <small class="muted">Có ${nc}/${PAL.length - 1} màu. Mỗi huy hiệu ở Hành trình mở thêm 1 màu.</small>
          <div class="px-tpl"><b>Khung mẫu:</b> ${Object.keys(TPL).map(t => `<button class="btn sm ghost" data-tpl="${t}">${t}</button>`).join('')}</div>
          <input class="txt" id="pxName" maxlength="20" placeholder="Đặt tên huy hiệu" value="${esc(PS.name)}">
          <div class="actions"><button class="btn" id="pxSave">💾 Lưu${PS.idx != null ? ' (ghi đè)' : ''}</button>${PS.idx != null ? '<button class="btn ghost" id="pxNew">＋ Huy hiệu mới</button>' : ''}</div></div></div>
      <div class="card"><h3>🎖️ Huy hiệu của con <small class="muted">${w.px.length}/${MAXD}</small></h3>
        <div class="px-list">${w.px.map((x, i) => `<div class="px-item ${w.pin === i ? 'pin' : ''}">${pxSVG(x.d, 64)}<b>${esc(x.n)}</b>
          <div><button class="btn sm ghost" data-edit="${i}">Sửa</button><button class="btn sm ${w.pin === i ? '' : 'ghost'}" data-pin="${i}">${w.pin === i ? '📌 Đang đeo' : '📌 Đeo'}</button><button class="btn sm ghost" data-del="${i}">🗑️</button></div></div>`).join('') || '<p class="muted">Chưa có huy hiệu nào. Tô một cái rồi bấm Lưu nhé!</p>'}</div>
        <p class="muted">Huy hiệu đang đeo hiện cạnh tên con ở làng. Muốn Gấu đeo trên cổ: vào Tủ đồ → 🎀 Cổ → "Huy hiệu pixel của con".</p></div>`;
    const B = $('#pxB'), cells = [...B.children];
    const setCell = (i, k) => { const a = PS.d.split(''); a[i] = KEYS[k]; PS.d = a.join(''); cells[i].style.background = k ? PAL[k] : ''; };
    const fill = (i0, k) => { const from = PS.d[i0], to = KEYS[k]; if (from === to) return; const st = [i0], seen = new Set();
      while (st.length) { const i = st.pop(); if (seen.has(i) || PS.d[i] !== from) continue; seen.add(i); setCell(i, k); const x = i % PX, y = Math.floor(i / PX);
        if (x > 0) st.push(i - 1); if (x < PX - 1) st.push(i + 1); if (y > 0) st.push(i - PX); if (y < PX - 1) st.push(i + PX); } };
    const act = i => { if (PS.tool === 'fill') fill(i, PS.col); else setCell(i, PS.tool === 'era' ? 0 : PS.col); };
    let down = false;
    const cellAt = e => { const el = document.elementFromPoint(e.clientX, e.clientY); return el && el.parentElement === B ? +el.dataset.i : -1; };
    B.onpointerdown = e => { e.preventDefault(); down = true; const i = cellAt(e); if (i >= 0) act(i); };
    B.onpointermove = e => { if (!down || PS.tool === 'fill') return; const i = cellAt(e); if (i >= 0) act(i); };
    window.addEventListener('pointerup', () => { down = false; }, { once: true });
    B.onpointerup = () => { down = false; };
    v.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => go('wardrobe', { tab: b.dataset.tab }));
    v.querySelectorAll('[data-tool]').forEach(b => b.onclick = () => { PS.tool = b.dataset.tool; PS.name = $('#pxName').value; go('wardrobe', { tab: 'px' }); });
    v.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { PS.col = +b.dataset.c; if (PS.tool === 'era') PS.tool = 'pen'; PS.name = $('#pxName').value; go('wardrobe', { tab: 'px' }); });
    v.querySelectorAll('[data-tpl]').forEach(b => b.onclick = () => { PS.d = tplData(b.dataset.tpl, '1', KEYS[PS.col === 1 ? 5 : PS.col], '3'); PS.name = $('#pxName').value; go('wardrobe', { tab: 'px' }); });
    $('#pxSave').onclick = () => {
      if (!/[^0]/.test(PS.d)) return toast('Tô vài ô trước đã nhé!');
      const n = $('#pxName').value.trim() || `Huy hiệu ${w.px.length + 1}`;
      if (PS.idx != null && w.px[PS.idx]) w.px[PS.idx] = { n, d: PS.d };
      else { if (w.px.length >= MAXD) return toast(`Tối đa ${MAXD} huy hiệu. Xóa bớt một cái nhé`); w.px.push({ n, d: PS.d }); PS.idx = w.px.length - 1; if (w.pin == null) w.pin = PS.idx; }
      PS.name = n; save(); SND.win(); toast('💾 Đã lưu huy hiệu!'); go('wardrobe', { tab: 'px' });
    };
    if ($('#pxNew')) $('#pxNew').onclick = () => go('wardrobe', { tab: 'px', fresh: 1 });
    v.querySelectorAll('[data-edit]').forEach(b => b.onclick = () => { const i = +b.dataset.edit; PS.d = w.px[i].d; PS.name = w.px[i].n; PS.idx = i; go('wardrobe', { tab: 'px' }); });
    v.querySelectorAll('[data-pin]').forEach(b => b.onclick = () => { const i = +b.dataset.pin; w.pin = w.pin === i ? null : i; if (w.pin == null && w.on.neck === 'px') delete w.on.neck; save(); SND.ok(); go('wardrobe', { tab: 'px' }); });
    v.querySelectorAll('[data-del]').forEach(b => b.onclick = () => {
      const i = +b.dataset.del; if (!confirm(`Xóa huy hiệu "${w.px[i].n}"?`)) return;
      w.px.splice(i, 1); if (w.pin === i) { w.pin = null; if (w.on.neck === 'px') delete w.on.neck; } else if (w.pin > i) w.pin--;
      if (PS.idx === i) PS.idx = null; else if (PS.idx > i) PS.idx--; save(); go('wardrobe', { tab: 'px' });
    });
  }

  /* ================= lối vào ================= */
  const oldHome = SCREENS.home;
  SCREENS.home = (v, A) => {
    oldHome(v, A);
    const p = me(); if (!p) return; const w = W(p);
    v.querySelector('.village')?.insertAdjacentHTML('beforeend', `<button class="house" style="--c:#ec407a" data-go="wardrobe"><span class="roof"></span><span class="ic">👗</span><b>Tủ đồ của Gấu</b><small>${w.own.length} món · huy hiệu pixel</small></button>`);
    const d = w.pin != null && w.px[w.pin]; if (d) v.querySelector('.home-top .me')?.insertAdjacentHTML('beforeend', `<span class="me-pin" title="${esc(d.n)}">${pxSVG(d.d, 34)}</span>`);
  };
  const oldPH = SCREENS.pandahome;
  SCREENS.pandahome = (v, A) => { oldPH(v, A); v.querySelector('.pet .actions')?.insertAdjacentHTML('beforeend', '<button class="btn ghost" data-go="wardrobe">👗 Tủ đồ</button>'); };

  if (window.HERO) HERO.BADGES.push(['ward5', '👗', 'Gấu điệu đà', 'Có 5 món trong Tủ đồ', p => [W(p).own.length, 5]], ['pix1', '🖌️', 'Họa sĩ pixel', 'Tự tô 1 huy hiệu pixel', p => [W(p).px.length, 1]]);
  window.WARDROBE = { ITEMS, W, pxSVG, dress, PAL };
})();
