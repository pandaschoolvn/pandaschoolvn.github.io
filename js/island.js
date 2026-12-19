/* PandaSchool – ĐẢO GẤU: thế giới khối vuông để bé tự xây.
   Học bài, làm đề, luyện thi → nhận khối (Toán: đá, gạch; Tiếng Việt / Ngữ văn: gỗ, lá; Tiếng Anh: kính, cát).
   Làm tốt được khối hiếm (hoa, đèn lồng, vàng, kim cương). Trò chơi không cho khối. Mỗi ngày tối đa ISL_DAY khối.
   Bé đặt khối lên lưới 10 × 10 (chồng tối đa 6 tầng), xem đảo dạng nổi 3D, xoay đảo, xây công trình mẫu để nhận thưởng,
   xem đảo của anh chị em trong nhà. Dữ liệu: p.island = {inv, g, done, day, got}. Nạp sau adventure.js. */
'use strict';
(() => {
  const N = 10, HMAX = 6, ISL_DAY = 30, TW = 44, TH = 22, BZ = 24;
  // [tên, màu mặt trên, cạnh trái, cạnh phải, độ đục]
  const BL = {
    co: ['Cỏ', '#7cb342', '#6d4c41', '#5d4037'], dat: ['Đất', '#8d6e63', '#6d4c41', '#5d4037'], go: ['Gỗ', '#c8a165', '#a0783f', '#86622f'],
    la: ['Lá cây', '#43a047', '#2e7d32', '#1b5e20'], da: ['Đá', '#9e9e9e', '#7b7b7b', '#616161'], gach: ['Gạch', '#d0613c', '#a84b2c', '#8c3d23'],
    kinh: ['Kính', '#b3e5fc', '#81d4fa', '#4fc3f7', .55], cat: ['Cát', '#f3dd9b', '#dcc27c', '#c8ad66'], nuoc: ['Nước', '#42a5f5', '#1e88e5', '#1565c0', .82],
    hoa: ['Hoa', '#f48fb1', '#43a047', '#2e7d32'], den: ['Đèn lồng', '#ffd54f', '#e53935', '#c62828'], vang: ['Vàng', '#ffd700', '#e6b800', '#c9a000'],
    kc: ['Kim cương', '#80deea', '#26c6da', '#00acc1'], tuyet: ['Tuyết', '#ffffff', '#e0e0e0', '#cfd8dc'],
    // khối mùa lễ (chỉ rơi trong mùa, giữ mãi)
    thong: ['Cây thông Noel', '#2e7d32', '#1b5e20', '#14501a'], qua: ['Hộp quà', '#e53935', '#ffd54f', '#c62828'],
    mai: ['Hoa mai', '#ffd600', '#8d6e63', '#6d4c41'], phao: ['Câu đối đỏ', '#d32f2f', '#b71c1c', '#ffca28'],
    banh: ['Bánh trung thu', '#d7a35a', '#b9853f', '#9c6b2a'], dua: ['Dừa biển', '#8bc34a', '#795548', '#5d4037'],
  };
  /* mùa lễ: [mã, tên, biểu tượng, từ (tháng, ngày), đến, khối] */
  const SEASON = [['noel', 'Giáng sinh', '🎄', [12, 1], [12, 31], ['thong', 'qua']], ['tet', 'Tết', '🧧', [1, 15], [2, 25], ['mai', 'phao']],
    ['trungthu', 'Trung thu', '🏮', [9, 1], [10, 10], ['banh', 'den']], ['he', 'Mùa hè', '🏖️', [6, 1], [8, 20], ['dua', 'cat']]];
  const season = () => { const d = new Date(), n = (d.getMonth() + 1) * 100 + d.getDate(); return SEASON.find(x => n >= x[3][0] * 100 + x[3][1] && n <= x[4][0] * 100 + x[4][1]) || null; };
  const SEASON_BL = new Set(['thong', 'qua', 'mai', 'phao', 'banh', 'dua']);
  /* đảo lớn dần theo level ở Hành trình của Gấu */
  const SIZES = [[1, 10], [10, 12], [20, 14], [35, 16]];
  const sizeFor = p => { const lv = window.HERO ? HERO.H(p).lv : 1; return SIZES.filter(x => lv >= x[0]).pop()[1]; };
  const nextSize = p => { const lv = window.HERO ? HERO.H(p).lv : 1; return SIZES.find(x => x[0] > lv) || null; };
  const ORDER = ['co', 'dat', 'go', 'la', 'da', 'gach', 'kinh', 'cat', 'nuoc', 'tuyet', 'hoa', 'den', 'vang', 'kc', 'thong', 'qua', 'mai', 'phao', 'banh', 'dua'];
  const RARE = new Set(['hoa', 'den', 'vang', 'kc', 'thong', 'qua', 'mai', 'phao', 'banh', 'dua']);
  const BY_SUBJ = { toan: ['da', 'gach', 'da'], tv: ['go', 'la', 'go'], van: ['go', 'la', 'go'], en: ['kinh', 'cat', 'nuoc'] };
  const today = () => new Date().toISOString().slice(0, 10);

  function I(p) {
    if (!p.island) p.island = { inv: { co: 12, dat: 4, go: 8, da: 6, la: 4, nuoc: 4 }, g: Array(N * N).fill(''), done: [], day: { d: '', n: 0 }, got: 0 };
    const s = p.island; if (s.day.d !== today()) s.day = { d: today(), n: 0 };
    if (!s.n) s.n = N;
    const want = sizeFor(p);
    if (want > s.n) { // mở rộng: giữ đảo cũ ở giữa đảo mới
      const o = s.n, d = Math.floor((want - o) / 2), g = Array(want * want).fill('');
      for (let y = 0; y < o; y++) for (let x = 0; x < o; x++) g[(y + d) * want + x + d] = s.g[y * o + x];
      s.g = g; s.n = want; s.grew = want;
    }
    return s;
  }
  const col = (s, i) => s.g[i] ? s.g[i].split(',') : [];
  const setCol = (s, i, c) => { s.g[i] = c.join(','); };

  /* ====================== nhận khối khi học ====================== */
  function earn(p, right, total, kind) {
    const s = I(p), A = ROUTE.args || {}, pct = total ? right / total : 0, out = [];
    let n = pct >= .5 ? 1 : 0; if (pct >= .8) n++; if (right === total && total) n++; if (kind === 'exam' && pct >= .8) n++;
    if (!n) return out;
    const room = ISL_DAY - s.day.n; if (room <= 0) { out.push('🏝️ Hôm nay đảo Gấu đã nhận đủ khối, mai học tiếp nhé'); return out; }
    n = Math.min(n, room);
    const pool = BY_SUBJ[A.s] || ['co', 'dat', 'go', 'da'], got = {};
    for (let k = 0; k < n; k++) { const b = Math.random() < .25 ? pick(['co', 'dat', 'co', 'tuyet']) : pick(pool); got[b] = (got[b] || 0) + 1; }
    if (right === total && total >= 8) { const b = pick(['hoa', 'hoa', 'den']); got[b] = (got[b] || 0) + 1; }
    if ((kind === 'exam' || ROUTE.name === 'ltround') && pct >= .9) got.vang = (got.vang || 0) + 1;
    if (ROUTE.name === 'ltround' && (A.r || 0) >= 7 && pct >= .9 || kind === 'exam' && right === total && total >= 15) got.kc = (got.kc || 0) + 1;
    const se = season(); if (se && pct >= .7 && Math.random() < .5) { const b = pick(se[5]); got[b] = (got[b] || 0) + 1; }
    let tot = 0; for (const [b, c] of Object.entries(got)) { s.inv[b] = (s.inv[b] || 0) + c; tot += c; }
    s.day.n += n; s.got += tot;
    out.push(`🧱 Đảo Gấu +${tot} khối: ${Object.entries(got).map(([b, c]) => `${BL[b][0]}${c > 1 ? ' ×' + c : ''}`).join(', ')}`);
    return out;
  }
  const oldGive = giveRewards;
  giveRewards = function (p, right, total, kind) { const out = oldGive(p, right, total, kind); try { out.push(...earn(p, right, total, kind)); save(); } catch (e) { console.warn(e); } return out; };

  /* ====================== vẽ khối nổi (isometric) ====================== */
  const shade = (hex, k) => { const v = parseInt(hex.slice(1), 16), f = c => Math.max(0, Math.min(255, Math.round(c * k))); return `rgb(${f(v >> 16)},${f(v >> 8 & 255)},${f(v & 255)})`; };
  // họa tiết pixel cho từng loại khối (cố định, không ngẫu nhiên)
  function patterns(px) {
    let out = '';
    for (const b of ORDER) [1, 2, 3].forEach(f => {
      const base = BL[b][f], cells = [];
      for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { const h = ((x * 7 + y * 13 + f * 5 + b.length * 3) % 9) / 9; if (h > .55) cells.push(`<rect x="${x * px}" y="${y * px}" width="${px}" height="${px}" fill="${shade(base, h > .8 ? .86 : 1.1)}"/>`); }
      out += `<pattern id="pt-${b}${f}" width="${4 * px}" height="${4 * px}" patternUnits="userSpaceOnUse"><rect width="${4 * px}" height="${4 * px}" fill="${base}"/>${cells.join('')}</pattern>`;
    });
    return `<defs>${out}<pattern id="pt-sea" width="24" height="12" patternUnits="userSpaceOnUse"><rect width="24" height="12" fill="#4fc3f7"/><path d="M0 8 q6 -4 12 0 t12 0" stroke="#b3e5fc" stroke-width="1.5" fill="none" opacity=".7"/></pattern></defs>`;
  }
  /** SVG của các cột khối. cols: mảng N*N (mỗi phần tử là mảng loại khối); rot: 0–3; n: kích thước lưới */
  function isoSVG(cols, rot = 0, n = N, opt = {}) {
    const tw = opt.tw || TW, th = tw / 2, bz = opt.bz || tw * BZ / TW, hmax = Math.max(opt.bare ? 1 : 2, ...cols.map(c => c.length));
    const W = n * tw + 20, Hh = n * th + (hmax + 1) * bz + 24, ox = W / 2, oy = hmax * bz + 10;
    const P = (x, y, z) => `${(ox + (x - y) * tw / 2).toFixed(1)},${(oy + (x + y) * th / 2 - z * bz).toFixed(1)}`;
    const toStore = (x, y) => rot === 0 ? [x, y] : rot === 1 ? [y, n - 1 - x] : rot === 2 ? [n - 1 - x, n - 1 - y] : [n - 1 - y, x];
    const cube = (x, y, z, b, i, top) => {
      const op = BL[b][4] ? ` fill-opacity="${BL[b][4]}"` : '', d = i >= 0 ? ` data-i="${i}"` : '', st = 'stroke="rgba(0,0,0,.25)" stroke-width=".8"';
      let s = `<polygon points="${P(x, y + 1, z + 1)} ${P(x + 1, y + 1, z + 1)} ${P(x + 1, y + 1, z)} ${P(x, y + 1, z)}" fill="url(#pt-${b}2)"${op} ${st}${d}/>`
        + `<polygon points="${P(x + 1, y, z + 1)} ${P(x + 1, y + 1, z + 1)} ${P(x + 1, y + 1, z)} ${P(x + 1, y, z)}" fill="url(#pt-${b}3)"${op} ${st}${d}/>`
        + `<polygon class="${top ? 'top' : ''}" points="${P(x, y, z + 1)} ${P(x + 1, y, z + 1)} ${P(x + 1, y + 1, z + 1)} ${P(x, y + 1, z + 1)}" fill="url(#pt-${b}1)"${op} ${st}${d}/>`;
      if (b === 'hoa') { const [cx, cy] = P(x + .5, y + .5, z + 1).split(',').map(Number); s += `<circle cx="${cx}" cy="${cy - 3}" r="${tw / 9}" fill="#ec407a"/><circle cx="${cx}" cy="${cy - 3}" r="${tw / 22}" fill="#fff59d"/>`; }
      if (b === 'thong') { const [cx, cy] = P(x + .5, y + .5, z + 1).split(',').map(Number); s += `<polygon points="${cx},${cy - tw * .55} ${cx - tw * .22},${cy - 2} ${cx + tw * .22},${cy - 2}" fill="#388e3c"/><circle cx="${cx}" cy="${cy - tw * .58}" r="${tw / 16}" fill="#ffd54f"/>`; }
      if (b === 'mai') { const [cx, cy] = P(x + .5, y + .5, z + 1).split(',').map(Number); [[-.18, -.08], [.16, -.12], [0, -.24]].forEach(([dx, dy]) => { s += `<circle cx="${cx + dx * tw}" cy="${cy + dy * tw}" r="${tw / 12}" fill="#ffeb3b" stroke="#f9a825" stroke-width=".6"/>`; }); }
      if (b === 'qua') { const [cx, cy] = P(x + .5, y + .5, z + 1).split(',').map(Number); s += `<ellipse cx="${cx}" cy="${cy - 2}" rx="${tw / 7}" ry="${tw / 14}" fill="#ffd54f"/>`; }
      if (b === 'dua') { const [cx, cy] = P(x + .5, y + .5, z + 1).split(',').map(Number); s += `<path d="M${cx} ${cy} q${-tw * .3} ${-tw * .3} ${-tw * .45} ${-tw * .1} M${cx} ${cy} q${tw * .3} ${-tw * .3} ${tw * .45} ${-tw * .1} M${cx} ${cy} q0 ${-tw * .4} ${-tw * .05} ${-tw * .5}" stroke="#43a047" stroke-width="${tw / 14}" fill="none" stroke-linecap="round"/>`; }
      if (b === 'den') { const [cx, cy] = P(x + .5, y + .5, z + .5).split(',').map(Number); s += `<circle cx="${cx}" cy="${cy}" r="${tw / 5}" fill="#fff59d" opacity=".35"/>`; }
      return s;
    };
    let body = opt.bare ? '' : `<polygon points="${P(-.6, -.6, -1)} ${P(n + .6, -.6, -1)} ${P(n + .6, n + .6, -1)} ${P(-.6, n + .6, -1)}" fill="url(#pt-sea)"/>`;
    const cells = [];
    for (let x = 0; x < n; x++) for (let y = 0; y < n; y++) cells.push([x, y]);
    cells.sort((a, b) => a[0] + a[1] - b[0] - b[1] || a[0] - b[0]);
    for (const [x, y] of cells) {
      const [sx, sy] = toStore(x, y), i = sy * n + sx, c = cols[i] || [];
      if (!opt.bare) body += cube(x, y, -1, 'co', opt.ro ? -1 : i, !c.length);
      c.forEach((b, z) => { body += cube(x, y, z, b, opt.ro ? -1 : i, z === c.length - 1); });
    }
    return `<svg class="isl-svg" viewBox="0 0 ${W} ${Hh}" xmlns="http://www.w3.org/2000/svg">${patterns(Math.max(2, tw / 11))}${body}</svg>`;
  }
  const cubeIcon = (b, w = 30) => isoSVG([[b]], 0, 1, { tw: w, ro: 1, bare: 1 });

  /* ====================== công trình mẫu ====================== */
  // [id, tên, biểu tượng, thưởng lá tre, [[dx, dy, 'khối dưới,…,khối trên']]]
  const BP = [
    ['cay', 'Cây xanh', '🌳', 10, [[0, 0, 'go,go,la,la']]],
    ['vuonhoa', 'Vườn hoa', '🌸', 15, [[0, 0, 'hoa'], [1, 0, 'hoa'], [0, 1, 'hoa'], [1, 1, 'hoa']]],
    ['ao', 'Ao cá', '🐟', 15, [[0, 0, 'nuoc'], [1, 0, 'nuoc'], [2, 0, 'nuoc'], [0, 1, 'nuoc'], [1, 1, 'nuoc'], [2, 1, 'nuoc']]],
    ['tuong', 'Bức tường đá', '🧱', 15, [[0, 0, 'da,da'], [1, 0, 'da,da'], [2, 0, 'da,da'], [3, 0, 'da,da']]],
    ['bien', 'Bãi biển', '🏖️', 15, [[0, 0, 'cat'], [1, 0, 'cat'], [2, 0, 'nuoc'], [0, 1, 'cat'], [1, 1, 'cat'], [2, 1, 'nuoc']]],
    ['thap', 'Tháp canh', '🗼', 20, [[0, 0, 'da,da,da,da,den']]],
    ['pho', 'Phố đèn lồng', '🏮', 20, [[0, 0, 'go,go,den'], [2, 0, 'go,go,den'], [4, 0, 'go,go,den']]],
    ['nha', 'Nhà gỗ của Gấu', '🏠', 30, [[0, 0, 'go,go,gach'], [1, 0, 'go,kinh,gach'], [2, 0, 'go,go,gach'], [0, 1, 'go,go,gach'], [1, 1, 'go,go,gach'], [2, 1, 'go,go,gach']]],
    ['nuitruyet', 'Núi tuyết', '🏔️', 25, [[1, 1, 'da,da,da,tuyet'], [0, 1, 'da,da,tuyet'], [2, 1, 'da,da,tuyet'], [1, 0, 'da,da,tuyet'], [1, 2, 'da,da,tuyet']]],
    ['khobau', 'Kho báu', '💰', 30, [[0, 0, 'da,vang'], [1, 0, 'da,kc'], [2, 0, 'da,vang']]],
    ['thapvang', 'Tháp vàng kim cương', '👑', 50, [[0, 0, 'gach,gach,vang,vang,kc']]],
    ['noel', 'Góc Giáng sinh', '🎄', 40, [[0, 0, 'tuyet,thong'], [1, 0, 'tuyet,qua'], [0, 1, 'tuyet,qua'], [1, 1, 'tuyet']]],
    ['tet', 'Sân nhà ngày Tết', '🧧', 40, [[0, 0, 'dat,mai'], [1, 0, 'gach,phao'], [2, 0, 'dat,mai']]],
    ['trungthu', 'Đêm hội trăng rằm', '🏮', 40, [[0, 0, 'go,den'], [1, 0, 'banh'], [2, 0, 'go,den']]],
    ['dao', 'Đảo dừa mùa hè', '🏝️', 40, [[0, 0, 'cat,dua'], [1, 0, 'cat'], [0, 1, 'cat'], [1, 1, 'nuoc']]],
  ];
  const BP_SEASON = { noel: 'thong', tet: 'mai', trungthu: 'banh', dao: 'dua' };
  const rotPts = (pts, r) => pts.map(([x, y, c]) => r === 0 ? [x, y, c] : r === 1 ? [-y, x, c] : r === 2 ? [-x, -y, c] : [y, -x, c]);
  function bpFound(s, pts) {
    for (let r = 0; r < 4; r++) {
      const R = rotPts(pts, r), mx = Math.min(...R.map(q => q[0])), my = Math.min(...R.map(q => q[1])), Q = R.map(([x, y, c]) => [x - mx, y - my, c]);
      const n = s.n || N;
      for (let ox = 0; ox < n; ox++) for (let oy = 0; oy < n; oy++) if (Q.every(([x, y, c]) => x + ox < n && y + oy < n && s.g[(y + oy) * n + x + ox] === c)) return true;
    }
    return false;
  }
  function checkBP(p) {
    const s = I(p), out = [];
    for (const [id, name, ic, rw, pts] of BP) if (!s.done.includes(id) && bpFound(s, pts)) { s.done.push(id); p.bamboo += rw; out.push([ic, name, rw]); }
    return out;
  }
  const bpCols = pts => { const n = Math.max(...pts.map(q => Math.max(q[0], q[1]))) + 1, c = Array(n * n).fill(0).map(() => []); pts.forEach(([x, y, t]) => { c[y * n + x] = t.split(','); }); return [c, n]; };
  const bpNeed = pts => { const m = {}; pts.forEach(q => q[2].split(',').forEach(b => { m[b] = (m[b] || 0) + 1; })); return m; };

  /* ====================== chụp ảnh đảo (tải về file PNG) ====================== */
  function snapPhoto(p, cols, n) {
    const svg = isoSVG(cols, UI.rot, n, { ro: 1, tw: 56 }).replace('<svg ', '<svg width="__W" height="__H" ');
    const m = svg.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/), W = Math.ceil(+m[1]), H = Math.ceil(+m[2]);
    const img = new Image(), url = URL.createObjectURL(new Blob([svg.replace('__W', W).replace('__H', H)], { type: 'image/svg+xml' }));
    img.onload = () => {
      const pad = 24, foot = 46, c = document.createElement('canvas'); c.width = W + pad * 2; c.height = H + pad * 2 + foot;
      const x = c.getContext('2d'), gr = x.createLinearGradient(0, 0, 0, c.height); gr.addColorStop(0, '#e1f5fe'); gr.addColorStop(1, '#b3e5fc');
      x.fillStyle = gr; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, pad, pad, W, H); URL.revokeObjectURL(url);
      x.fillStyle = '#00695c'; x.font = 'bold 22px Nunito, sans-serif'; x.textAlign = 'center';
      x.fillText(`🏝️ Đảo Gấu của ${p.name} · ${new Date().toLocaleDateString('vi-VN')}`, c.width / 2, c.height - 18);
      c.toBlob(b => {
        if (!b) return toast('Máy này chưa chụp ảnh được 😢');
        const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `dao-gau-${todayStr()}.png`;
        document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
        SND.win(); toast('📸 Đã lưu ảnh đảo vào máy!');
      }, 'image/png');
    };
    img.onerror = () => { URL.revokeObjectURL(url); toast('Máy này chưa chụp ảnh được 😢'); };
    img.src = url;
  }

  /* ====================== màn hình ====================== */
  const UI = { sel: 'co', rot: 0, dig: false };
  SCREENS.island = (v, A) => {
    const p0 = me(), viewOther = A.pid && A.pid !== p0.id ? DB.profiles.find(x => x.id === A.pid) : null, p = viewOther || p0, s = I(p);
    const cols = s.g.map(x => x ? x.split(',') : []), used = cols.reduce((a, c) => a + c.length, 0);
    const others = DB.profiles.filter(x => x.id !== p0.id && x.island);
    if (viewOther) {
      v.innerHTML = `${topbar('🏝️ Đảo của ' + esc(p.name), 'island')}<div class="card isl-view">${isoSVG(cols, UI.rot, s.n, { ro: 1 })}</div>
        <div class="isl-tools"><button class="btn sm ghost" id="rotL">↺ Xoay</button><button class="btn sm ghost" id="rotR">Xoay ↻</button></div>
        <p class="muted center">${used} khối · ${s.done.length}/${BP.length} công trình: ${s.done.map(id => BP.find(b => b[0] === id)?.[2] || '').join(' ')}</p>`;
      $('#rotL').onclick = () => { UI.rot = (UI.rot + 3) % 4; go('island', A); }; $('#rotR').onclick = () => { UI.rot = (UI.rot + 1) % 4; go('island', A); };
      return;
    }
    const inv = ORDER.filter(b => (s.inv[b] || 0) > 0 || b === UI.sel), se = season(), nx = nextSize(p);
    if (s.grew) { const g = s.grew; after(() => { confetti(); SND.win(); toast(`🏝️ Gấu lên level, đảo rộng ra ${g} × ${g} ô!`); }, 200); delete s.grew; save(); }
    v.innerHTML = `${topbar('🏝️ Đảo Gấu')}
      <p class="muted isl-intro">Học bài để nhận khối: <b>Toán</b> → đá, gạch · <b>Tiếng Việt</b> → gỗ, lá · <b>Tiếng Anh</b> → kính, cát, nước. Làm thật tốt sẽ có <b>hoa, đèn lồng, vàng, kim cương</b>. Hôm nay đã nhận ${s.day.n}/${ISL_DAY} khối.</p>
      <p class="isl-size">📐 Đảo ${s.n} × ${s.n} ô${nx ? ` · lên <b>level ${nx[0]}</b> ở Hành trình để đảo rộng ${nx[1]} × ${nx[1]}` : ' · đảo rộng nhất rồi!'}${se ? `<br>${se[2]} <b>Mùa ${se[1]}</b>: học tốt có thể nhận khối ${se[5].map(b => BL[b][0]).join(', ')}` : ''}</p>
      <div class="card isl-view" id="islView">${isoSVG(cols, UI.rot, s.n)}</div>
      <div class="isl-tools"><button class="btn sm ghost" id="rotL">↺ Xoay</button><button class="btn sm ${UI.dig ? '' : 'ghost'}" id="dig">⛏️ ${UI.dig ? 'Đang đào' : 'Đào khối'}</button><button class="btn sm ghost" id="rotR">Xoay ↻</button><button class="btn sm ghost" id="snap">📸 Chụp ảnh</button></div>
      <p class="muted center isl-hint">${UI.dig ? 'Chạm vào cột để lấy khối trên cùng ra (khối quay lại túi).' : `Chọn khối bên dưới rồi chạm vào ô trên đảo để đặt (tối đa ${HMAX} tầng).`}</p>
      <div class="isl-inv">${inv.length ? inv.map(b => `<button class="isl-blk ${UI.sel === b && !UI.dig ? 'on' : ''} ${RARE.has(b) ? 'rare' : ''}" data-b="${b}">${cubeIcon(b)}<b>${BL[b][0]}</b><small>×${s.inv[b] || 0}</small></button>`).join('') : '<p class="muted">Túi hết khối rồi. Học bài để nhận thêm nhé!</p>'}</div>
      <details class="card isl-grid-box"><summary>🗺️ Lưới phẳng (dễ chọn ô bị che)</summary><div class="isl-grid" style="grid-template-columns:repeat(${s.n},1fr)">${s.g.map((x, i) => { const c = x ? x.split(',') : [], t = c[c.length - 1]; return `<button data-i="${i}" style="${t ? `background:${BL[t][1]}` : ''}">${c.length || ''}</button>`; }).join('')}</div></details>
      <h3 class="adv-mang">🏗️ Công trình mẫu <small>${s.done.length}/${BP.length}</small></h3>
      <div class="isl-bp">${BP.filter(b => !BP_SEASON[b[0]] || s.done.includes(b[0]) || (s.inv[BP_SEASON[b[0]]] || 0) > 0 || se && se[5].includes(BP_SEASON[b[0]])).map(([id, name, ic, rw, pts]) => { const [c, n] = bpCols(pts), need = bpNeed(pts), ok = s.done.includes(id);
        return `<div class="isl-bpc ${ok ? 'done' : ''} ${BP_SEASON[id] ? 'season' : ''}">${isoSVG(c, 0, n, { tw: 26, ro: 1 })}<b>${ic} ${name}</b><small>${Object.entries(need).map(([b, k]) => `${BL[b][0]} ×${k}`).join(' · ')}</small><span>${ok ? '✅ Đã xây' : `Thưởng 🎋 ${rw}`}</span></div>`; }).join('')}</div>
      <p class="muted">Xây đúng hình mẫu ở bất kì chỗ nào trên đảo (xoay hướng nào cũng được) là nhận thưởng.</p>
      ${others.length ? `<h3 class="adv-mang">👀 Đảo của anh chị em</h3><div class="isl-others">${others.map(o => `<button class="btn ghost" data-pid="${o.id}">🏝️ ${esc(o.name)} · ${o.island.done.length} công trình</button>`).join('')}</div>` : ''}`;
    const redraw = () => go('island', {});
    const place = i => {
      const c = col(s, i);
      if (UI.dig) { if (!c.length) return toast('Ô này chưa có khối'); const b = c.pop(); s.inv[b] = (s.inv[b] || 0) + 1; setCol(s, i, c); SND.tap(); save(); return redraw(); }
      if (!(s.inv[UI.sel] > 0)) return toast(`Hết khối ${BL[UI.sel][0]} rồi, học bài để nhận thêm nhé!`);
      if (c.length >= HMAX) return toast(`Cột này đã cao ${HMAX} tầng rồi`);
      c.push(UI.sel); s.inv[UI.sel]--; setCol(s, i, c); SND.ok();
      const done = checkBP(p); save();
      if (done.length) { confetti(); SND.win(); done.forEach(([ic, name, rw]) => toast(`${ic} Xây xong ${name}! +${rw} lá tre`)); }
      redraw();
    };
    v.querySelectorAll('#islView [data-i], .isl-grid [data-i]').forEach(el => el.addEventListener('click', () => place(+el.dataset.i)));
    v.querySelectorAll('.isl-blk').forEach(b => b.onclick = () => { UI.sel = b.dataset.b; UI.dig = false; SND.tap(); redraw(); });
    $('#dig').onclick = () => { UI.dig = !UI.dig; redraw(); };
    $('#snap').onclick = () => snapPhoto(p, cols, s.n);
    $('#rotL').onclick = () => { UI.rot = (UI.rot + 3) % 4; redraw(); }; $('#rotR').onclick = () => { UI.rot = (UI.rot + 1) % 4; redraw(); };
    v.querySelectorAll('[data-pid]').forEach(b => b.onclick = () => go('island', { pid: b.dataset.pid }));
    const gb = v.querySelector('.isl-grid-box'); if (UI.gridOpen) gb.open = true; gb.ontoggle = () => { UI.gridOpen = gb.open; };
  };

  /* ====================== lối vào ở làng ====================== */
  const oldHome = SCREENS.home;
  SCREENS.home = (v, A) => {
    oldHome(v, A);
    const p = me(); if (!p) return; const s = I(p), total = Object.values(s.inv).reduce((a, b) => a + b, 0);
    v.querySelector('.village')?.insertAdjacentHTML('afterbegin', `<button class="house" style="--c:#26a69a" data-go="island"><span class="roof"></span><span class="ic">🏝️</span><b>Đảo Gấu</b><small>Xây bằng khối · ${total} khối trong túi</small></button>`);
  };
  window.ISLAND = { BL, BP, BP_SEASON, I, earn, checkBP, bpFound, bpCols, bpNeed, isoSVG, N, cubeIcon, season, ISL_DAY, HMAX, nextSize };
})();
