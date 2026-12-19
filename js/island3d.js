/* PandaSchool – ĐẢO GẤU 3D. Gấu trúc khối đi bộ, chạy, nhảy trên hòn đảo của bé; đặt và đào khối ngay tại chỗ.
   Có ngày – đêm theo giờ thật (đêm thì đèn lồng sáng, đom đóm bay), biển, mây, các đảo nhỏ xa xa, chụp ảnh.
   Dùng lại dữ liệu của island.js (p.island: túi khối, lưới cột khối, công trình) nên đảo 2D và 3D là một.
   Máy không có WebGL thì dùng bản 2D cũ. Xem đảo của anh chị em: chỉ ngắm (không đặt / đào).
   Nạp sau obby3d.js (dùng Three.js và Gấu khối ở đó). */
'use strict';
(() => {
  if (!window.ISLAND || !window.OBBY3D || !OBBY3D.makePanda) return;
  const { BL, BP, BP_SEASON, I, checkBP, season, isoSVG, cubeIcon, bpCols, bpNeed, ISL_DAY, HMAX } = ISLAND;
  const old2D = SCREENS.island;
  const ORDER = Object.keys(BL);
  const COMMON = new Set(['co', 'dat', 'go', 'la', 'da', 'gach', 'kinh', 'cat', 'nuoc', 'tuyet']);
  const G = 26, JUMP = 8.8, SPEED = 5.2, R = .3, REACH = 10, SEA = -1.15, DAY_SECS = 360;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const mix = (T, a, b, k) => new T.Color(a).lerp(new T.Color(b), clamp(k, 0, 1));

  /* ---------- hình khối ---------- */
  const texCache = {};
  function tex(T, hex, seed, extra) {
    const key = hex + '|' + seed + '|' + (extra || ''); if (texCache[key]) return texCache[key];
    const c = document.createElement('canvas'); c.width = c.height = 16; const x = c.getContext('2d');
    x.fillStyle = hex; x.fillRect(0, 0, 16, 16);
    let s = seed * 7919 + 13;
    for (let i = 0; i < 44; i++) {
      s = (s * 9301 + 49297) % 233280; const px = s % 16; s = (s * 9301 + 49297) % 233280; const py = s % 16; s = (s * 9301 + 49297) % 233280;
      x.fillStyle = s % 2 ? 'rgba(255,255,255,.16)' : 'rgba(0,0,0,.16)'; x.fillRect(px, py, 1 + s % 2, 1);
    }
    if (extra && extra[0] === 'f') { x.fillStyle = extra.slice(1); x.fillRect(0, 0, 16, 4); [2, 6, 11, 14].forEach(i => x.fillRect(i, 4, 2, 2)); }
    if (extra === 'hoa') { [[3, 3, '#ec407a'], [10, 5, '#ffeb3b'], [6, 11, '#ec407a'], [12, 12, '#fff59d']].forEach(([a, b, col]) => { x.fillStyle = col; x.fillRect(a, b, 2, 2); }); }
    x.strokeStyle = 'rgba(0,0,0,.3)'; x.lineWidth = 1; x.strokeRect(.5, .5, 15, 15);
    const t = new T.CanvasTexture(c); t.magFilter = T.NearestFilter; t.minFilter = T.NearestFilter; t.colorSpace = T.SRGBColorSpace;
    return texCache[key] = t;
  }
  function blockMats(T, b, glow) {
    const d = BL[b], op = d[4];
    const top = tex(T, d[1], 1, b === 'hoa' ? 'hoa' : ''), side = tex(T, d[2], 2, b === 'co' ? 'f' + d[1] : ''), bot = tex(T, d[3], 3);
    const mk = t => {
      const m = new T.MeshLambertMaterial({ map: t, transparent: !!op, opacity: op || 1 });
      if (b === 'den' || b === 'vang' || b === 'kc') { m.emissive = new T.Color(0xffffff); m.emissiveMap = t; m.emissiveIntensity = .3; glow.push([b, m]); }
      return m;
    };
    return [side, side, top, bot, side, side].map(mk); // +x −x +y −y +z −z
  }
  function tree(T, g, x, z, y, s = 1) {
    const wood = new T.MeshLambertMaterial({ color: 0x8d6e63 }), leaf = new T.MeshLambertMaterial({ color: 0x43a047 }), leaf2 = new T.MeshLambertMaterial({ color: 0x66bb6a });
    const add = (w, h, d, m, px, py, pz) => { const o = new T.Mesh(new T.BoxGeometry(w * s, h * s, d * s), m); o.position.set(x + px * s, y + py * s, z + pz * s); o.castShadow = true; g.add(o); };
    add(.4, 1.5, .4, wood, 0, .75, 0); add(1.8, 1.1, 1.8, leaf, 0, 1.9, 0); add(1.1, .9, 1.1, leaf2, 0, 2.8, 0);
  }

  /* ---------- màn hình ---------- */
  SCREENS.island = (v, A) => {
    if (window.ISL_FLAT || !OBBY3D.webgl()) {
      old2D(v, A);
      const t = OBBY3D.webgl() && v.querySelector('.isl-tools');
      if (t) { t.insertAdjacentHTML('afterbegin', '<button class="btn sm" id="to3d">🎮 Chơi 3D</button>'); $('#to3d').onclick = () => { window.ISL_FLAT = false; go('island', A); }; }
      return;
    }
    v.innerHTML = `<div class="o3-load">${panda(90, 'bob')}<p>Gấu đang dựng đảo 3D…</p></div>`;
    OBBY3D.loadThree().then(T => { if (ROUTE.name === 'island' && ROUTE.args === A) play(v, A, T); }).catch(() => { window.ISL_FLAT = true; old2D(v, A); });
  };

  function play(v, A, T) {
    const p0 = me(), other = A.pid && A.pid !== p0.id ? DB.profiles.find(x => x.id === A.pid) : null, p = other || p0, view = !!other;
    const s = I(p), n = s.n, se = season(), nx = ISLAND.nextSize(p);
    const cols = Array.from({ length: n * n }, (_, i) => s.g[i] ? s.g[i].split(',') : []);
    const S = { sel: 'co', dig: false, t: 0, tod: ((new Date().getHours() + new Date().getMinutes() / 60) % 24), done: false, yaw: .6, pitch: .55, dist: 10, tdist: 10 };
    const others = DB.profiles.filter(x => x.id !== p0.id && x.island);
    if (!view && s.grew) { const g = s.grew; after(() => { confetti(); SND.win(); toast(`🏝️ Gấu lên level, đảo rộng ra ${g} × ${g} ô!`); }, 300); delete s.grew; save(); }

    v.innerHTML = `${topbar(view ? '🏝️ Đảo của ' + esc(p.name) : '🏝️ Đảo Gấu 3D')}
      <div class="o3"><div class="o3-q" id="i3dlg" hidden></div><div class="o3-stage i3-stage" id="i3s"><div class="i3-hud"><span id="i3t">☀️ 12:00</span><span id="i3q"></span></div><div class="i3-cross" id="i3c"></div></div>
      <div class="i3-tools">${view ? '' : `<button class="btn sm" id="i3m">🧱 Đang đặt khối</button>`}<button class="btn sm ghost" id="i3l" aria-label="Xoay trái">↺</button><button class="btn sm ghost" id="i3r" aria-label="Xoay phải">↻</button><button class="btn sm ghost" id="i3z1">🔍＋</button><button class="btn sm ghost" id="i3z2">🔍－</button><button class="btn sm ghost" id="i3tm">🕒 Đổi giờ</button><button class="btn sm ghost" id="i3p">📸 Chụp ảnh</button><button class="btn sm ghost" id="i3f">🗺️ Bản 2D</button></div>
      ${view ? `<p class="muted center">Đang ngắm đảo của ${esc(p.name)}: đi dạo thoải mái nhưng không đặt hay đào được nhé.</p>` : `<div class="isl-inv i3-bar" id="i3bar"></div>`}
      <div class="o3-pad"><div class="o3-dir"><button data-k="up">▲</button><button data-k="left">◀</button><button data-k="down">▼</button><button data-k="right">▶</button></div><button class="o3-jump" data-k="jump">⤒<small>Nhảy</small></button></div>
      <p class="muted center o3-tip">Máy tính: W A S D hoặc phím mũi tên để đi, phím cách (Space) để nhảy, Q E xoay máy quay, kéo chuột để nhìn quanh, lăn chuột để zoom. Bấm chuột trái để ${view ? 'xem' : 'đặt khối, bấm chuột phải để đào'}.</p></div>
      ${view ? '' : `<p class="muted isl-intro">Học bài để nhận khối: <b>Toán</b> → đá, gạch · <b>Tiếng Việt</b> → gỗ, lá · <b>Tiếng Anh</b> → kính, cát, nước. Làm thật tốt có <b>hoa, đèn lồng, vàng, kim cương</b>. Hôm nay đã nhận ${s.day.n}/${ISL_DAY} khối.</p>
      <p class="isl-size">📐 Đảo ${n} × ${n} ô${nx ? ` · lên <b>level ${nx[0]}</b> ở Hành trình để đảo rộng ${nx[1]} × ${nx[1]}` : ' · đảo rộng nhất rồi!'}${se ? `<br>${se[2]} <b>Mùa ${se[1]}</b>: học tốt có thể nhận khối ${se[5].map(b => BL[b][0]).join(', ')}` : ''}</p>`}
      <h3 class="adv-mang">🏗️ Công trình mẫu <small id="i3n"></small></h3><div class="isl-bp" id="i3bp"></div>
      <p class="muted">Xây đúng hình mẫu ở bất kì chỗ nào trên đảo (xoay hướng nào cũng được) là nhận thưởng.</p>
      ${!view && others.length ? `<h3 class="adv-mang">👀 Đảo của anh chị em</h3><div class="isl-others">${others.map(o => `<button class="btn ghost" data-pid="${o.id}">🏝️ ${esc(o.name)} · ${o.island.done.length} công trình</button>`).join('')}</div>` : ''}`;
    const stage = $('#i3s');
    v.querySelectorAll('[data-pid]').forEach(b => b.onclick = () => go('island', { pid: b.dataset.pid }));
    $('#i3f').onclick = () => { window.ISL_FLAT = true; go('island', A); };

    /* --- cảnh --- */
    const ren = new T.WebGLRenderer({ antialias: (window.devicePixelRatio || 1) < 2, powerPreference: 'high-performance' }); ren.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    ren.shadowMap.enabled = true; stage.appendChild(ren.domElement);
    const scene = new T.Scene(), cam = new T.PerspectiveCamera(60, 1, .1, 400);
    scene.background = new T.Color(0x8fd3ff); scene.fog = new T.Fog(0x8fd3ff, 45, 150);
    const hemi = new T.HemisphereLight(0xffffff, 0x777777, .85), sun = new T.DirectionalLight(0xffffff, .9), lamp = new T.PointLight(0xffe0a0, 0, 14);
    sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -18, right: 18, top: 18, bottom: -18, near: 1, far: 70 });
    scene.add(hemi, sun, sun.target, lamp);
    const cx0 = n / 2, cz0 = n / 2;
    // biển
    const wc = document.createElement('canvas'); wc.width = wc.height = 64; { const x = wc.getContext('2d'); x.fillStyle = '#1e88e5'; x.fillRect(0, 0, 64, 64); x.strokeStyle = 'rgba(255,255,255,.35)'; x.lineWidth = 2; for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(0, 8 + i * 16); x.quadraticCurveTo(16, 2 + i * 16, 32, 8 + i * 16); x.quadraticCurveTo(48, 14 + i * 16, 64, 8 + i * 16); x.stroke(); } }
    const wt = new T.CanvasTexture(wc); wt.wrapS = wt.wrapT = T.RepeatWrapping; wt.repeat.set(90, 90); wt.colorSpace = T.SRGBColorSpace;
    const sea = new T.Mesh(new T.PlaneGeometry(600, 600), new T.MeshLambertMaterial({ map: wt, transparent: true, opacity: .88 })); sea.rotation.x = -Math.PI / 2; sea.position.set(cx0, SEA, cz0); sea.receiveShadow = true; scene.add(sea);
    // trời: mặt trời, mặt trăng, sao
    const sunM = new T.Mesh(new T.BoxGeometry(9, 9, 2), new T.MeshBasicMaterial({ color: 0xfff176, fog: false })), moonM = new T.Mesh(new T.BoxGeometry(7, 7, 2), new T.MeshBasicMaterial({ color: 0xe8eaf6, fog: false }));
    scene.add(sunM, moonM);
    const sg = new T.BufferGeometry(), sp = []; for (let i = 0; i < 400; i++) { const a = Math.random() * Math.PI * 2, b = Math.random() * 1.3 + .1, r = 180; sp.push(Math.cos(a) * Math.cos(b) * r, Math.sin(b) * r, Math.sin(a) * Math.cos(b) * r); }
    sg.setAttribute('position', new T.Float32BufferAttribute(sp, 3));
    const stars = new T.Points(sg, new T.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, fog: false, transparent: true, opacity: 0 })); scene.add(stars);
    // mây
    const clouds = [], cm = new T.MeshLambertMaterial({ color: 0xffffff, transparent: true, opacity: .88 });
    for (let i = 0; i < 16; i++) { const c = new T.Mesh(new T.BoxGeometry(4 + Math.random() * 5, 1.2, 2.5 + Math.random() * 3), cm); c.position.set(cx0 + (Math.random() - .5) * 220, 16 + Math.random() * 12, cz0 + (Math.random() - .5) * 220); scene.add(c); clouds.push(c); }
    // đảo nhỏ trang trí
    const deco = new T.Group(); scene.add(deco); const islets = [];
    [[-1, -.6, 7], [1.1, -.9, 9], [-.7, 1.2, 8], [.9, 1, 6], [0, -1.6, 10], [-1.7, .1, 9]].forEach(([dx, dz, sz], i) => {
      const d = n / 2 + 12 + i * 3, X = cx0 + dx * d, Z = cz0 + dz * d;
      const top = new T.Mesh(new T.BoxGeometry(sz, 1, sz), new T.MeshLambertMaterial({ color: i % 3 === 2 ? 0xf3dd9b : 0x7cb342 })), bot = new T.Mesh(new T.BoxGeometry(sz - 1, 2, sz - 1), new T.MeshLambertMaterial({ color: 0x8d6e63 }));
      top.position.set(X, SEA + .1, Z); bot.position.set(X, SEA - 1.4, Z); top.receiveShadow = true; deco.add(top, bot); islets.push({ x: X, z: Z, sz, top, y: SEA + .6, i });
      if (i % 3 !== 2) tree(T, deco, X, Z, SEA + .6, .9 + i % 2 * .3);
    });
    // đom đóm
    const FF = 36, ffBase = [], ffG = new T.BufferGeometry(); for (let i = 0; i < FF; i++) ffBase.push([Math.random() * n, .6 + Math.random() * 2.4, Math.random() * n, Math.random() * 6]);
    ffG.setAttribute('position', new T.Float32BufferAttribute(new Float32Array(FF * 3), 3));
    const ffM = new T.PointsMaterial({ color: 0xffff88, size: 5, sizeAttenuation: false, transparent: true, opacity: 0, fog: false }), ff = new T.Points(ffG, ffM); ff.frustumCulled = false; scene.add(ff);

    /* --- khối --- */
    const geo = new T.BoxGeometry(1, 1, 1), glow = [], meshes = {}, cap = (n + 2) * (n + 2) * (HMAX + 2), mtx = new T.Matrix4();
    const meshOf = b => {
      if (meshes[b]) return meshes[b];
      const m = new T.InstancedMesh(geo, blockMats(T, b, glow), cap); m.frustumCulled = false; m.castShadow = !BL[b][4]; m.receiveShadow = true; m.userData.cells = []; scene.add(m); return meshes[b] = m;
    };
    function rebuild() {
      const lists = {}, add = (b, x, z, L) => (lists[b] || (lists[b] = [])).push([x, z, L]);
      for (let z = -1; z <= n; z++) for (let x = -1; x <= n; x++) {
        const inside = x >= 0 && z >= 0 && x < n && z < n;
        add(inside ? 'co' : 'cat', x, z, -1); add(inside ? 'dat' : 'cat', x, z, -2);
        if (inside) cols[z * n + x].forEach((b, L) => add(b, x, z, L));
      }
      for (const b of Object.keys(meshes)) if (!lists[b]) { meshes[b].count = 0; meshes[b].userData.cells = []; }
      for (const [b, arr] of Object.entries(lists)) {
        const m = meshOf(b); m.count = arr.length; m.userData.cells = arr;
        arr.forEach(([x, z, L], i) => { mtx.makeTranslation(x + .5, L + .5, z + .5); m.setMatrixAt(i, mtx); });
        m.instanceMatrix.needsUpdate = true; if (m.computeBoundingSphere) m.computeBoundingSphere();
      }
    }
    rebuild();
    const colTop = (x, z) => {
      if (x < 0 || z < 0 || x >= n || z >= n) { if (x >= -1 && z >= -1 && x <= n && z <= n) return 0; for (const f of extraGround) { const h = f(x + .5, z + .5); if (h != null) return h; } return -Infinity; }
      const c = cols[z * n + x]; let h = c.length; while (h > 0 && c[h - 1] === 'nuoc') h--; return h; // nước không chặn đường
    };
    const extraGround = []; // các móc ngoài (đảo phụ) trả về độ cao mặt đất hoặc null
    const groundAt = (x, z) => Math.max(colTop(Math.floor(x - R), Math.floor(z - R)), colTop(Math.floor(x + R), Math.floor(z - R)), colTop(Math.floor(x - R), Math.floor(z + R)), colTop(Math.floor(x + R), Math.floor(z + R)));
    const inWater = () => { const x = Math.floor(pos.x), z = Math.floor(pos.z); if (x < 0 || z < 0 || x >= n || z >= n) return false; const c = cols[z * n + x]; return c.length > 0 && c[c.length - 1] === 'nuoc'; };

    /* --- Gấu --- */
    const bear = OBBY3D.makePanda(T); scene.add(bear);
    const spawnY = () => Math.max(0, groundAt(cx0, cz0));
    const pos = { x: cx0, y: spawnY() + .05, z: cz0 }, vel = { y: 0 }; let ground = true, face = 0, coyote = 0, jumpBuf = 0;
    const respawn = why => { pos.x = cx0; pos.z = cz0; pos.y = spawnY() + .05; vel.y = 0; toast(why); SND.tap(); };
    const resize = () => { const w = stage.clientWidth || 360, h = stage.clientHeight || 400; ren.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); };
    resize(); window.addEventListener('resize', resize);

    /* --- túi khối, công trình --- */
    const bar = () => {
      if (view) return;
      const inv = ORDER.filter(b => (s.inv[b] || 0) > 0 || b === S.sel);
      $('#i3bar').innerHTML = inv.length ? inv.map(b => `<button class="isl-blk ${S.sel === b && !S.dig ? 'on' : ''} ${COMMON.has(b) ? '' : 'rare'}" data-b="${b}">${cubeIcon(b)}<b>${BL[b][0]}</b><small>×${s.inv[b] || 0}</small></button>`).join('') : '<p class="muted">Túi hết khối rồi. Học bài để nhận thêm nhé!</p>';
      $('#i3bar').querySelectorAll('.isl-blk').forEach(b => b.onclick = () => { S.sel = b.dataset.b; S.dig = false; mode(); SND.tap(); bar(); });
    };
    const mode = () => { if (view) return; $('#i3m').textContent = S.dig ? '⛏️ Đang đào khối' : '🧱 Đang đặt khối'; $('#i3m').className = 'btn sm' + (S.dig ? ' red' : ''); };
    const bpList = () => {
      $('#i3n').textContent = `${s.done.length}/${BP.length}`;
      $('#i3bp').innerHTML = BP.filter(b => !BP_SEASON[b[0]] || s.done.includes(b[0]) || (s.inv[BP_SEASON[b[0]]] || 0) > 0 || se && se[5].includes(BP_SEASON[b[0]])).map(([id, name, ic, rw, pts]) => {
        const [c, k] = bpCols(pts), need = bpNeed(pts), ok = s.done.includes(id);
        return `<div class="isl-bpc ${ok ? 'done' : ''} ${BP_SEASON[id] ? 'season' : ''}">${isoSVG(c, 0, k, { tw: 26, ro: 1 })}<b>${ic} ${name}</b><small>${Object.entries(need).map(([b, q]) => `${BL[b][0]} × ${q}`).join(' · ')}</small><span>${ok ? '✅ Đã xây' : `Thưởng 🎋 ${rw}`}</span></div>`;
      }).join('');
    };
    if (!view) { if (!(s.inv[S.sel] > 0)) S.sel = ORDER.find(b => s.inv[b] > 0) || 'co'; mode(); bar(); $('#i3m').onclick = () => { S.dig = !S.dig; mode(); bar(); SND.tap(); }; }
    bpList();
    const hudq = () => { $('#i3q').textContent = view ? '' : `🧱 hôm nay ${s.day.n}/${ISL_DAY}`; };
    hudq();

    /* --- đặt / đào --- */
    const debris = [];
    const pop = (b, x, y, z) => { for (let i = 0; i < 7; i++) { const m = new T.Mesh(new T.BoxGeometry(.16, .16, .16), new T.MeshLambertMaterial({ color: BL[b][1] })); m.position.set(x, y, z); scene.add(m); debris.push({ m, vx: (Math.random() - .5) * 4, vy: 2 + Math.random() * 3, vz: (Math.random() - .5) * 4, life: .7 }); } };
    function playerInCell(x, z, topAfter) {
      const x0 = Math.floor(pos.x - R), x1 = Math.floor(pos.x + R), z0 = Math.floor(pos.z - R), z1 = Math.floor(pos.z + R);
      return x >= x0 && x <= x1 && z >= z0 && z <= z1 && pos.y < topAfter - .02;
    }
    function act(hit, dig) {
      if (view) return toast(`Đây là đảo của ${p.name}, chỉ ngắm thôi nhé 👀`);
      const [cx, cz, L] = hit.object.userData.cells[hit.instanceId], nr = hit.face.normal;
      if (dig) {
        if (L < 0) return toast('Đất của đảo không đào được, đào khối do Gấu đặt thôi');
        const c = cols[cz * n + cx]; if (!c.length) return;
        const b = c.pop(); s.g[cz * n + cx] = c.join(','); s.inv[b] = (s.inv[b] || 0) + 1; pop(b, cx + .5, c.length + .5, cz + .5); SND.tap(); save(); rebuild(); bar(); return;
      }
      let tx = cx, tz = cz;
      if (Math.abs(nr.y) < .5) { tx = cx + Math.round(nr.x); tz = cz + Math.round(nr.z); } else if (nr.y < 0) return;
      if (tx < 0 || tz < 0 || tx >= n || tz >= n) return toast('Ngoài mép đảo rồi, xây trên cỏ nhé 🌱');
      if (!(s.inv[S.sel] > 0)) return toast(`Hết khối ${BL[S.sel][0]} rồi, học bài để nhận thêm nhé!`);
      const c = cols[tz * n + tx]; if (c.length >= HMAX) return toast(`Cột này đã cao ${HMAX} tầng rồi`);
      if (playerInCell(tx, tz, c.length + 1)) return toast('Gấu đang đứng ở đây, bước ra rồi đặt nhé 🐼');
      c.push(S.sel); s.g[tz * n + tx] = c.join(','); s.inv[S.sel]--; SND.ok(); rebuild();
      const done = checkBP(p); save();
      if (done.length) { confetti(); SND.win(); done.forEach(([ic, name, rw]) => toast(`${ic} Xây xong ${name}! +${rw} lá tre`)); bpList(); }
      bar();
    }
    const ray = new T.Raycaster(), ndc = new T.Vector2();
    function aim(ev) {
      const r = ren.domElement.getBoundingClientRect(); ndc.set((ev.clientX - r.left) / r.width * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(ndc, cam); ray.far = 60;
      const list = Object.values(meshes).filter(m => m.count > 0), hits = ray.intersectObjects(list, false);
      for (const h of hits) { if (h.instanceId == null) continue; if (Math.hypot(h.point.x - pos.x, h.point.z - pos.z, h.point.y - pos.y - 1) <= REACH) return h; return null; }
      return null;
    }
    const sel = new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(1.02, 1.02, 1.02)), new T.LineBasicMaterial({ color: 0xffffff })); sel.visible = false; scene.add(sel);
    const interact = [], frames = [];
    const point = (ev, right) => {
      if (interact.length && !right) { const r0 = ren.domElement.getBoundingClientRect(); ndc.set((ev.clientX - r0.left) / r0.width * 2 - 1, -((ev.clientY - r0.top) / r0.height) * 2 + 1); ray.setFromCamera(ndc, cam); ray.far = 60;
        const ih = ray.intersectObjects(interact.map(i => i.obj), true)[0];
        if (ih) { let o = ih.object; while (o && !o.userData.ix) o = o.parent; const it = o && o.userData.ix; const bh = aim(ev);
          if (it && (!bh || bh.distance > ih.distance)) { if (Math.hypot(ih.point.x - pos.x, ih.point.z - pos.z) > it.reach) return toast('Xa quá! Đi lại gần rồi bấm nhé 🚶'); return it.tap(); } } }
      const h = aim(ev);
      if (!h) { if (ev.pointerType !== 'mouse') toast('Xa quá! Đi lại gần rồi bấm nhé 🚶'); return; }
      act(h, right || S.dig);
    };

    /* --- điều khiển --- */
    const K = { left: 0, right: 0, up: 0, down: 0, jump: 0 };
    const KEYMAP = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', Space: 'jump' };
    const kd = e => {
      if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      if (e.code === 'KeyQ') { S.yaw -= .4; return; } if (e.code === 'KeyE') { S.yaw += .4; return; }
      const k = KEYMAP[e.code]; if (!k) return; e.preventDefault(); if (k === 'jump' && !K.jump) jumpBuf = .15; K[k] = 1;
    };
    const ku = e => { const k = KEYMAP[e.code]; if (k) K[k] = 0; };
    document.addEventListener('keydown', kd); document.addEventListener('keyup', ku);
    v.querySelectorAll('.o3-pad [data-k]').forEach(b => {
      const k = b.dataset.k, on = e => { e.preventDefault(); unlockAudio(); if (k === 'jump') jumpBuf = .15; K[k] = 1; b.classList.add('on'); }, off = e => { e.preventDefault(); K[k] = 0; b.classList.remove('on'); };
      b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointerleave', off); b.addEventListener('pointercancel', off); b.addEventListener('contextmenu', e => e.preventDefault());
    });
    $('#i3l').onclick = () => { S.yaw -= .5; }; $('#i3r').onclick = () => { S.yaw += .5; };
    $('#i3z1').onclick = () => { S.tdist = clamp(S.tdist - 2.5, 4, 22); }; $('#i3z2').onclick = () => { S.tdist = clamp(S.tdist + 2.5, 4, 22); };
    $('#i3tm').onclick = () => { S.tod = (S.tod + 6) % 24; SND.tap(); };
    $('#i3p').onclick = () => {
      ren.render(scene, cam);
      ren.domElement.toBlob(b => {
        if (!b) return toast('Máy này chưa chụp ảnh được 😢');
        const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `dao-gau-3d-${todayStr()}.png`; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
        SND.win(); toast('📸 Đã lưu ảnh đảo vào máy!');
      }, 'image/png');
    };
    const cv = ren.domElement; let drag = null;
    cv.addEventListener('contextmenu', e => e.preventDefault());
    cv.addEventListener('wheel', e => { e.preventDefault(); S.tdist = clamp(S.tdist + Math.sign(e.deltaY) * 1.5, 4, 22); }, { passive: false });
    cv.addEventListener('pointerdown', e => { unlockAudio(); drag = { x: e.clientX, y: e.clientY, moved: 0, t: Date.now(), btn: e.button }; try { cv.setPointerCapture(e.pointerId); } catch (x) { } });
    cv.addEventListener('pointermove', e => {
      if (drag) { const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.moved += Math.abs(dx) + Math.abs(dy); drag.x = e.clientX; drag.y = e.clientY; if (drag.moved > 8) { S.yaw -= dx * .006; S.pitch = clamp(S.pitch + dy * .005, .12, 1.35); } return; }
      if (e.pointerType === 'mouse' && !view) { const h = aim(e); if (h) { const [cx, cz, L] = h.object.userData.cells[h.instanceId]; sel.position.set(cx + .5, L + .5, cz + .5); sel.visible = true; } else sel.visible = false; }
    });
    cv.addEventListener('pointerup', e => { if (drag && drag.moved < 10 && Date.now() - drag.t < 500) point(e, drag.btn === 2); drag = null; });
    cv.addEventListener('pointercancel', () => { drag = null; });

    /* --- vòng lặp --- */
    let last = performance.now(), raf = 0, acc = 0;
    function frame(now) {
      if (!ren.domElement.isConnected) return cleanup();
      raf = requestAnimationFrame(frame);
      const dt = Math.min(.25, (now - last) / 1000); last = now;
      for (let st = Math.max(1, Math.ceil(dt / (1 / 60))), i = 0; i < st; i++) step(dt / st);
      draw(dt); ren.render(scene, cam);
    }
    function step(dt) {
      S.t += dt; S.tod = (S.tod + dt * 24 / DAY_SECS) % 24;
      const wet = inWater(), sy = Math.sin(S.yaw), cy = Math.cos(S.yaw);
      if (S.paused) { K.jump = 0; jumpBuf = 0; }
      const f = S.paused ? 0 : K.up - K.down, r = S.paused ? 0 : K.right - K.left, dx = -sy * f + cy * r, dz = -cy * f - sy * r, len = Math.hypot(dx, dz) || 1, sp = SPEED * (wet ? .55 : 1);
      const vx = dx / len * sp * (f || r ? 1 : 0), vz = dz / len * sp * (f || r ? 1 : 0);
      let q = pos.x + vx * dt; if (groundAt(q, pos.z) <= pos.y + .02) pos.x = q;
      q = pos.z + vz * dt; if (groundAt(pos.x, q) <= pos.y + .02) pos.z = q;
      coyote = ground ? .1 : Math.max(0, coyote - dt); jumpBuf = Math.max(0, jumpBuf - dt);
      if (jumpBuf > 0 && coyote > 0) { vel.y = wet ? JUMP * .8 : JUMP; ground = false; coyote = 0; jumpBuf = 0; SND.tap(); }
      vel.y = Math.max(-30, vel.y - G * dt * (wet ? .5 : 1)); pos.y += vel.y * dt;
      const gr = groundAt(pos.x, pos.z);
      if (pos.y <= gr) { pos.y = gr; if (vel.y < 0) vel.y = 0; ground = true; } else ground = false;
      if (pos.y < -7) respawn('🌊 Gấu bơi về đảo rồi!');
      if (f || r) face = Math.atan2(-vx, -vz);
    }
    const sunDir = new T.Vector3();
    function draw(dt) {
      const u = bear.userData, moving = (K.left || K.right || K.up || K.down) && ground, run = moving ? Math.sin(S.t * 13) * .7 : 0;
      bear.position.set(pos.x, pos.y, pos.z);
      let d = face - bear.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); bear.rotation.y += d * Math.min(1, dt * 12);
      u.legL.rotation.x = run; u.legR.rotation.x = -run; u.armL.rotation.x = -run * .8; u.armR.rotation.x = run * .8;
      if (!ground) u.armL.rotation.x = u.armR.rotation.x = -2.4;
      // máy quay quanh Gấu
      S.dist += (S.tdist - S.dist) * Math.min(1, dt * 6);
      const tx = pos.x, ty = pos.y + 1.2, tz = pos.z, ox = Math.sin(S.yaw) * Math.cos(S.pitch) * S.dist, oy = Math.sin(S.pitch) * S.dist, oz = Math.cos(S.yaw) * Math.cos(S.pitch) * S.dist, k = Math.min(1, dt * 8);
      cam.position.x += (tx + ox - cam.position.x) * k; cam.position.y += (ty + oy - cam.position.y) * k; cam.position.z += (tz + oz - cam.position.z) * k;
      cam.lookAt(tx, ty, tz);
      // ngày – đêm
      const a = (S.tod - 6) / 24 * Math.PI * 2, sh = Math.sin(a), dayK = clamp((sh + .12) / .4, 0, 1), dusk = clamp(1 - Math.abs(sh) * 4, 0, 1);
      const sky = mix(T, mix(T, 0x0a1330, 0x8fd3ff, dayK), 0xff9a6b, dusk * .55);
      scene.background.copy(sky); scene.fog.color.copy(sky);
      hemi.intensity = .28 + .6 * dayK; hemi.color.set(mix(T, 0x6c7bd9, 0xffffff, dayK).getHex());
      sunDir.set(Math.cos(a) * 40, Math.abs(sh) * 36 + 8, 14);
      sun.position.set(pos.x + sunDir.x, pos.y + sunDir.y, pos.z + sunDir.z); sun.target.position.set(pos.x, pos.y, pos.z);
      sun.intensity = .12 + .85 * dayK; sun.color.set(mix(T, 0x9fb4ff, 0xfff4e0, dayK).getHex());
      sunM.position.set(cx0 + Math.cos(a) * 140, Math.sin(a) * 140, cz0 - 40); moonM.position.set(cx0 - Math.cos(a) * 140, -Math.sin(a) * 140, cz0 - 40);
      sunM.lookAt(cam.position); moonM.lookAt(cam.position);
      stars.material.opacity = 1 - dayK; stars.position.set(cam.position.x, 0, cam.position.z);
      const night = 1 - dayK;
      glow.forEach(([b, m]) => { m.emissiveIntensity = (b === 'den' ? .25 + night * 1.4 : .15 + night * .25); });
      lamp.position.set(pos.x, pos.y + 2.2, pos.z); lamp.intensity = night * 1.1;
      ffM.opacity = night * .95;
      if (night > .05) { const ar = ffG.attributes.position; for (let i = 0; i < FF; i++) { const b = ffBase[i]; ar.setXYZ(i, b[0] + Math.sin(S.t * .5 + b[3]) * 1.5, b[1] + Math.sin(S.t * .9 + b[3] * 2) * .4, b[2] + Math.cos(S.t * .4 + b[3]) * 1.5); } ar.needsUpdate = true; }
      wt.offset.x = S.t * .004; wt.offset.y = S.t * .002;
      clouds.forEach(c => { c.position.x += dt * .8; if (c.position.x > cx0 + 120) c.position.x = cx0 - 120; });
      for (let i = debris.length - 1; i >= 0; i--) { const o = debris[i]; o.life -= dt; o.vy -= 14 * dt; o.m.position.x += o.vx * dt; o.m.position.y += o.vy * dt; o.m.position.z += o.vz * dt; if (o.life <= 0) { scene.remove(o.m); o.m.geometry.dispose(); o.m.material.dispose(); debris.splice(i, 1); } }
      frames.forEach(fn => fn(dt));
      const hh = Math.floor(S.tod), mm = Math.floor((S.tod - hh) * 60 / 10) * 10, lab = `${dayK > .6 ? '☀️' : dayK > .2 ? '🌇' : '🌙'} ${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
      if (lab !== S.lab) { S.lab = lab; $('#i3t').textContent = lab; }
    }
    const ctx = { T, scene, S, pos, p, p0, s, view, v, stage, cam, K, n, islets, SEA, extraGround, interact, frames, bar, bpList, groundAt, cols,
      pause: b => { S.paused = b; if (b) { Object.keys(K).forEach(k => K[k] = 0); v.querySelectorAll('.o3-pad .on').forEach(x => x.classList.remove('on')); } },
      teleport: (x, y, z) => { pos.x = x; pos.y = y + .05; pos.z = z; vel.y = 0; }, tools: v.querySelector('.i3-tools'), dlg: v.querySelector('#i3dlg') };
    (window.ISL3X || []).forEach(f => { try { f(ctx); } catch (e) { console.warn(e); } });
    raf = requestAnimationFrame(frame);
    window.ISL3 = { dbg: { ren, scene, cam, pos, vel, K, S, cols, step, rebuild, act, aim, groundAt }, state: () => ({ pos: { ...pos }, ground, tod: S.tod }) };
    function cleanup() {
      cancelAnimationFrame(raf); document.removeEventListener('keydown', kd); document.removeEventListener('keyup', ku); window.removeEventListener('resize', resize);
      try { scene.traverse(x => { if (x.geometry) x.geometry.dispose(); }); ren.dispose(); ren.forceContextLoss(); } catch (e) { }
    }
  }
})();
