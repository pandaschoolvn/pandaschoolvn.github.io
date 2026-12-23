/* PandaSchool – VƯỢT CHƯỚNG NGẠI 3D. Bé điều khiển Gấu trúc hình khối chạy, nhảy qua các bục trên không
   (bục đứng yên, bục di chuyển, bục sụp, dải dung nham, bệ bật nhảy). Tới mỗi cờ 🚩 có một CỔNG CÂU HỎI:
   trả lời đúng thì cổng mở, sai hoặc hết giờ thì mất 1 ❤️ (có 3 tim). Rơi xuống thì quay về cờ gần nhất (không mất tim).
   Dùng thư viện Three.js (vendor/three.min.js, giấy phép MIT), chỉ tải khi mở trò. Không tải được thì dùng bản 2D cũ.
   Nạp sau obby.js. Dữ liệu vẫn ở p.obby = { best, tm, runs, fall }.
   (23/12) Đường 9–16 hạng KHÓ (buildHard): băng chuyền c, bóng gai ball, bục băng i, cầu hẹp k, cánh quạt quay spin, bục nhấp nháy b. */
'use strict';
(() => {
  if (!window.OBBY) return;
  const { COURSES, O, makeQ, HARD_FROM, mmss } = OBBY;
  const old2D = SCREENS.obrun;
  const HEARTS = 3, G = 26, JUMP = 10.5, SPEED = 6.2, PW = .8, PH = 1.6;
  // màu theo đường: trời, nền dưới, bục chính, bục phụ, sương mù
  const LOOK = [
    { sky: 0xb3e5fc, floor: 0x4fc3f7, a: 0x8bc34a, b: 0xa1887f, fog: 0xd6f0ff },
    { sky: 0xdcedc8, floor: 0x558b2f, a: 0x6d4c41, b: 0x66bb6a, fog: 0xe8f5e9 },
    { sky: 0x4527a0, floor: 0x1a237e, a: 0x9575cd, b: 0x9e9e9e, fog: 0x5e35b1 },
    { sky: 0xffccbc, floor: 0xff5722, a: 0x5d4037, b: 0x8d6e63, fog: 0xffe0b2 },
    { sky: 0xe1f5fe, floor: 0x81d4fa, a: 0xe3f2fd, b: 0x90caf9, fog: 0xf1f8ff },
    { sky: 0xf8bbd0, floor: 0xffffff, a: 0xff8a80, b: 0x80d8ff, fog: 0xfce4ec, rainbow: [0xff8a80, 0xffd180, 0xffff8d, 0xb9f6ca, 0x80d8ff, 0xb388ff] },
    { sky: 0x1a1446, floor: 0x0d0a2a, a: 0x7e57c2, b: 0xffd54f, fog: 0x2a2060 },
    { sky: 0x6d4c41, floor: 0xbf360c, a: 0x78909c, b: 0xb71c1c, fog: 0x8d6e63 },
    { sky: 0xcfd8dc, floor: 0x546e7a, a: 0xffb74d, b: 0x90a4ae, fog: 0xe0e6ea },
    { sky: 0xb2ebf2, floor: 0x80deea, a: 0xb39ddb, b: 0xe1f5fe, fog: 0xe0f7fa },
    { sky: 0xc8e6c9, floor: 0x7cb342, a: 0xfff176, b: 0xffffff, fog: 0xf1f8e9 },
    { sky: 0x311b92, floor: 0x12005e, a: 0xf06292, b: 0x4dd0e1, fog: 0x4a2a9c },
    { sky: 0x263a1b, floor: 0x1b2613, a: 0x8d6e63, b: 0x9ccc65, fog: 0x3b5229 },
    { sky: 0xffe0b2, floor: 0x8d6e63, a: 0xa1887f, b: 0xffd54f, fog: 0xfff3e0 },
    { sky: 0x0d1240, floor: 0x3e0a2e, a: 0x5c6bc0, b: 0xec407a, fog: 0x1c1f5a },
    { sky: 0x4a148c, floor: 0x1f0a45, a: 0xffd54f, b: 0xe57373, fog: 0x6a1b9a },
  ];

  /* ---------- tải Three.js một lần ---------- */
  let threeP = null;
  const loadThree = () => threeP || (threeP = new Promise((ok, no) => {
    if (window.THREE) return ok(window.THREE);
    const s = document.createElement('script'); s.src = 'vendor/three.min.js';
    s.onload = () => window.THREE ? ok(window.THREE) : no(); s.onerror = no; document.head.appendChild(s);
  }));
  const webgl = () => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl') || c.getContext('experimental-webgl')); } catch (e) { return false; } };

  /* ---------- dựng đường (cố định theo số đường) ---------- */
  function rng(seed) { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  /* đường KHÓ: mỗi đường giới thiệu vật cản riêng rồi trộn dần. Khoảng nhảy 50–70% tầm nhảy tối đa. */
  const HARD = [ // [số cổng, bục mỗi chặng, kiểu bục]
    [5, 7, ['c', 'ball', 'c', 'n', 'm']],
    [5, 7, ['i', 'k', 'i', 'n', 'i', 'm']],
    [5, 7, ['spin', 'n', 'spin', 'm', 'k']],
    [6, 7, ['b', 'b', 'n', 'c', 'm']],
    [6, 8, ['ball', 'k', 'f', 'l', 'f', 'n']],
    [6, 8, ['spin', 'm', 'u', 'u', 'f', 'k']],
    [6, 8, ['b', 'i', 'ball', 'p', 'm', 'k']],
    [7, 8, ['spin', 'b', 'ball', 'k', 'i', 'c', 'f', 'm', 'u', 'l']],
  ];
  const reach = dy => (JUMP + Math.sqrt(Math.max(0, JUMP * JUMP - 2 * G * dy))) / G * SPEED;
  function buildHard(ci) {
    const h = ci - 8, [nGate, per, pool] = HARD[h], r = rng(40127 + ci * 977), R = (a, b) => a + r() * (b - a), P = [], gates = [];
    const add = o => { const q = Object.assign({ h: .6, type: 'n' }, o); P.push(q); return q; };
    add({ x: 0, y: 0, z: 0, w: 6, d: 6, type: 'start' });
    let x = 0, y = 0, z = -3, prev = { w: 6 }, bag = [];
    for (let gi = 0; gi < nGate; gi++) {
      for (let k = 0; k < per; k++) {
        if (!bag.length) { bag = pool.slice(); for (let i = bag.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [bag[i], bag[j]] = [bag[j], bag[i]]; } }
        const t = k === 0 && gi === 0 ? 'n' : bag.pop(), S = { n: [2, 2.1], m: [2.2, 2.2], f: [1.9, 1.9], b: [2.3, 2.3], u: [2, 2], c: [3.2, 4.6], i: [3, 3.6], k: [.8, 5], ball: [4, h >= 4 ? 12 : 5.4], spin: [5.6, 5.6], l: [3, 12], p: [2.4, 2.4] }[t];
        const [w, d] = S, dy = t === 'u' ? R(1, 1.35) : t === 'p' || t === 'spin' ? 0 : [-.8, -.3, 0, .5, .9][Math.floor(r() * 5)], up = Math.max(-1, Math.min(t === 'u' ? 16 : 12, y + dy)) - y;
        const flat = t === 'm' || t === 'k' || prev.t === 'm', nx = Math.max(-4, Math.min(4, x + R(-2.2, 2.2))), side = Math.max(0, Math.abs(nx - x) - (w + prev.w) / 2);
        const want = reach(up) * R(.5, flat ? .58 : .62 + h * .012), gap = Math.max(1.2, Math.sqrt(Math.max(0, want * want - side * side)));
        x = nx; y += up; z -= gap + d / 2;
        if (t === 'm') add({ x, y, z, w, d, type: 'm', ax: r() < .7 ? 'x' : 'y', amp: R(1.3, 2), spd: R(1, 1.5), ph: R(0, 6) });
        else if (t === 'b') add({ x, y, z, w, d, type: 'b', ph: R(0, 3.6) });
        else if (t === 'c') add({ x, y, z, w, d, type: 'c', push: (r() < .5 ? -1 : 1) * R(2.4, 3.4) });
        else if (t === 'i' || t === 'f' || t === 'k') add({ x, y, z, w, d, type: t });
        else if (t === 'ball') { add({ x, y, z, w, d }); const n = h >= 4 ? 2 : 1; for (let i = 0; i < n; i++) add({ x, y: y + .3 + .5, z: z + (n > 1 ? (i ? -2.1 : 3.3) : 0), w: .9, h: .9, d: .9, type: 'ball', amp: w / 2 - .5, spd: R(1.5, 2.1), ph: R(0, 6) }); }
        else if (t === 'spin') { add({ x, y, z, w, d }); add({ x, y: y + .3 + .3, z, w: .36, h: .36, d: 2.1, type: 'spin', spd: (r() < .5 ? -1 : 1) * R(1, 1.3 + h * .04), ph: R(0, 6), arms: h >= 5 ? 2 : 1 }); }
        else if (t === 'l') { add({ x, y, z, w, d }); add({ x, y: y + .36, z: z + 3.3, w, d: 1.3, h: .12, type: 'lava' }); add({ x, y: y + .36, z: z - 2.1, w, d: 1.3, h: .12, type: 'lava' }); }
        else if (t === 'p') { add({ x, y, z, w, d, type: 'pad' }); z -= 1.2; y += 2.6; z -= R(5.2, 5.6); add({ x, y, z, w: 4.4, d: 5 }); z -= .3; }
        else add({ x, y, z, w, d });
        z -= t === 'p' ? 1.2 + 1 : d / 2; prev = { w: t === 'p' ? 4.4 : w, t };
      }
      z -= 2 + 2.6; add({ x, y, z, w: 5.2, d: 5.2, type: 'cp', idx: gi + 1 });
      gates.push(add({ x, y: y + .3 + 1.6, z: z - 1.9, w: 5.2, h: 3.2, d: .35, type: 'gate', idx: gi })); z -= 2.6; prev = { w: 5.2 };
    }
    z -= 2.4 + 3; add({ x, y, z, w: 6, d: 6, type: 'goal' });
    return { P, gates, minY: Math.min(...P.map(p => p.y)) - 9 };
  }
  const BLINK = { T: 3.6, on: 2.5, warn: .7 }; // bục nhấp nháy: hiện 2,5 giây (0,7 giây cuối chớp báo), tắt 1,1 giây
  function buildCourse(ci) {
    if (ci >= 8) return buildHard(ci);
    const r = rng(9173 + ci * 131), R = (a, b) => a + r() * (b - a), P = [];
    const add = o => { const q = Object.assign({ h: .6, type: 'n' }, o); P.push(q); return q; };
    add({ x: 0, y: 0, z: 0, w: 6, d: 6, type: 'start' });
    let x = 0, y = 0, z = -3;
    const nGate = Math.min(6, 3 + Math.floor(ci / 2)), per = Math.min(8, 4 + ci), gates = [];
    const pool = ['n', 'n', 'n'].concat(ci >= 1 ? ['m', 'n'] : [], ci >= 2 ? ['f', 'l'] : [], ci >= 3 ? ['p', 'm', 'f'] : [], ci >= 4 ? ['l', 'm'] : []);
    for (let gi = 0; gi < nGate; gi++) {
      for (let k = 0; k < per; k++) {
        const t = k === 0 ? 'n' : pool[Math.floor(r() * pool.length)];
        const w = Math.max(2, R(2.2, 3.2 - ci * .15)), d = R(2.4, 3.2 - ci * .1), gap = R(1.1, 1.6 + ci * .14);
        const dy = t === 'p' ? 0 : [-.6, 0, 0, .5, .8][Math.floor(r() * 5)];
        z -= gap + d / 2; y = Math.max(-1, Math.min(7, y + dy)); x = Math.max(-2.5, Math.min(2.5, x + R(-1.1, 1.1)));
        if (t === 'n') add({ x, y, z, w, d });
        else if (t === 'm') add({ x, y, z, w, d, type: 'm', ax: r() < .6 ? 'x' : 'y', amp: R(1, 1.8), spd: R(.7, 1.2), ph: R(0, 6) });
        else if (t === 'f') add({ x, y, z, w, d, type: 'f' });
        else if (t === 'l') { const L = 7; z -= (L - d) / 2; add({ x, y, z, w: 3.4, d: L }); add({ x, y: y + .36, z, w: 3.4, d: 1.1, h: .12, type: 'lava' }); z -= (L - d) / 2; }
        else if (t === 'p') { add({ x, y, z, w: 2.4, d: 2.4, type: 'pad' }); z -= 1.2; y += 2.6; z -= R(5.2, 5.6); add({ x, y, z, w: 4.4, d: 5 }); z -= .3; }
        z -= d / 2;
      }
      z -= 2 + 2.6;
      add({ x, y, z, w: 5.2, d: 5.2, type: 'cp', idx: gi + 1 });
      gates.push(add({ x, y: y + .3 + 1.6, z: z - 1.9, w: 5.2, h: 3.2, d: .35, type: 'gate', idx: gi }));
      z -= 2.6;
    }
    z -= 2.4 + 3; add({ x, y, z, w: 6, d: 6, type: 'goal' });
    return { P, gates, minY: Math.min(...P.map(p => p.y)) - 9 };
  }

  /* ---------- Gấu trúc hình khối ---------- */
  function makePanda(T) {
    const g = new T.Group(), W = new T.MeshLambertMaterial({ color: 0xfafafa }), B = new T.MeshLambertMaterial({ color: 0x212121 });
    const box = (w, h, d, m, x, y, z) => { const o = new T.Mesh(new T.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.castShadow = true; g.add(o); return o; };
    const legL = new T.Group(), legR = new T.Group(), armL = new T.Group(), armR = new T.Group();
    [[legL, -.2], [legR, .2]].forEach(([L, x]) => { L.position.set(x, .62, 0); const m = new T.Mesh(new T.BoxGeometry(.32, .62, .34), B); m.position.y = -.31; m.castShadow = true; L.add(m); g.add(L); });
    box(.8, .66, .5, W, 0, .95, 0); // thân
    box(.82, .14, .52, B, 0, 1.2, 0); // dải đen ngang vai
    [[armL, -.52], [armR, .52]].forEach(([A, x]) => { A.position.set(x, 1.22, 0); const m = new T.Mesh(new T.BoxGeometry(.24, .58, .28), B); m.position.y = -.27; m.castShadow = true; A.add(m); g.add(A); });
    box(.78, .66, .66, W, 0, 1.62, 0); // đầu
    box(.22, .2, .1, B, -.18, 1.68, -.34); box(.22, .2, .1, B, .18, 1.68, -.34); // vành mắt
    box(.07, .07, .04, W, -.16, 1.7, -.4); box(.07, .07, .04, W, .16, 1.7, -.4);
    box(.14, .1, .06, B, 0, 1.5, -.35); // mũi
    box(.2, .2, .12, B, -.34, 2.0, 0); box(.2, .2, .12, B, .34, 2.0, 0); // tai
    box(.96, .07, .96, B, 0, 2.0, 0); box(.32, .14, .32, B, 0, 2.07, 0); // mũ cử nhân
    const tas = box(.04, .32, .04, new T.MeshLambertMaterial({ color: 0xffca28 }), .44, 1.86, -.44);
    g.userData = { legL, legR, armL, armR, tas };
    g.scale.setScalar(.95);
    return g;
  }
  function textTex(T, txt, bg, fg = '#fff', size = 256) {
    const c = document.createElement('canvas'); c.width = c.height = size; const x = c.getContext('2d');
    x.fillStyle = bg; x.fillRect(0, 0, size, size); x.fillStyle = fg; x.font = `bold ${size * .6}px sans-serif`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(txt, size / 2, size / 2 + 8);
    const t = new T.CanvasTexture(c); return t;
  }

  /* ---------- màn chơi ---------- */
  SCREENS.obrun = (v, A) => {
    if (!webgl()) return old2D(v, A);
    v.innerHTML = `<div class="o3-load">${panda(90, 'bob')}<p>Gấu đang dựng đường 3D…</p></div>`;
    loadThree().then(T => { if (ROUTE.name === 'obrun' && ROUTE.args === A) play(v, A, T); }).catch(() => old2D(v, A));
  };

  const HINT = ['⚙️ Băng chuyền đẩy Gấu sang một bên, bóng gai đỏ thì phải tránh.', '⛸️ Bục băng rất trơn: thả phím sớm một chút. Cầu vàng hẹp, đi cho thẳng.', '🎡 Nhảy qua cánh quạt đỏ khi nó quét tới, đừng chạm cột giữa.', '🌃 Bục xanh chớp nhanh là sắp biến mất: đợi nó hiện lại rồi mới nhảy.',
    '🌵 Nhiều bóng gai và bục sụp: nhìn trước rồi đi liền một mạch.', '🕰️ Đường leo cao: nhảy sát mép để lên bục.', '☄️ Trộn bục nhấp nháy, băng và bóng gai.', '👑 Đủ mọi vật cản. Chỉ huyền thoại mới qua được!'];
  function play(v, A, T) {
    const p = me(), o = O(p), [name, ic, , , SEC] = COURSES[A.ci], look = LOOK[A.ci];
    const C = buildCourse(A.ci), NG = C.gates.length;
    const S = { hearts: HEARTS, right: 0, wrong: 0, sub: {}, falls: 0, run: 0, cp: { x: 0, y: .3, z: 0 }, gate: 0, paused: false, done: false, t: 0 };
    v.innerHTML = `<div class="o3">
      <div class="o3-hud"><button class="round" id="quit" aria-label="Thoát">✕</button><b>${ic} ${name}</b><span id="o3g">🚪 0/${NG}</span><span id="o3h"></span><span id="o3f">🪂 0</span></div>
      <div class="o3-stage" id="o3s"></div>
      <div class="o3-pad"><div class="o3-dir"><button data-k="up">▲</button><button data-k="left">◀</button><button data-k="down">▼</button><button data-k="right">▶</button></div><button class="o3-jump" data-k="jump">⤒<small>Nhảy</small></button></div>
      <p class="muted center o3-tip">Máy tính: phím mũi tên hoặc W A S D để chạy, phím cách (Space) để nhảy. Tới cổng ❓ thì trả lời câu hỏi để mở cổng.${HINT[A.ci - 8] ? ' <b>' + HINT[A.ci - 8] + '</b>' : ''}</p>
      <div class="o3-q" id="o3q" hidden></div></div>`;
    const stage = $('#o3s');
    const hud = () => { $('#o3h').textContent = '❤️'.repeat(S.hearts) + '🤍'.repeat(HEARTS - S.hearts); $('#o3g').textContent = `🚪 ${S.gate}/${NG}`; $('#o3f').textContent = `🪂 ${S.falls}`; };
    hud();

    /* --- cảnh --- */
    const ren = new T.WebGLRenderer({ antialias: (window.devicePixelRatio || 1) < 2, powerPreference: 'high-performance' }); ren.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    ren.shadowMap.enabled = true; stage.appendChild(ren.domElement);
    const scene = new T.Scene(); scene.background = new T.Color(look.sky); scene.fog = new T.Fog(look.fog, 25, 70);
    const cam = new T.PerspectiveCamera(60, 1, .1, 200);
    scene.add(new T.HemisphereLight(0xffffff, 0x666666, .85));
    const sun = new T.DirectionalLight(0xffffff, .9); sun.position.set(6, 14, 4); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
    Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 50 }); scene.add(sun, sun.target);
    const floor = new T.Mesh(new T.PlaneGeometry(400, 400), new T.MeshLambertMaterial({ color: look.floor, emissive: A.ci === 3 ? 0x8a1c00 : 0 }));
    floor.rotation.x = -Math.PI / 2; floor.position.y = C.minY + 2; scene.add(floor);
    // mây trang trí
    const cloudM = new T.MeshLambertMaterial({ color: 0xffffff, transparent: true, opacity: .85 });
    for (let i = 0; i < 26; i++) { const c = new T.Mesh(new T.BoxGeometry(2 + Math.random() * 3, .8, 1.5 + Math.random() * 2), cloudM); c.position.set((Math.random() < .5 ? -1 : 1) * (8 + Math.random() * 14), 3 + Math.random() * 8, -Math.random() * (-C.P[C.P.length - 1].z + 10)); scene.add(c); }
    const mat = c => new T.MeshLambertMaterial({ color: c });
    const qTex = textTex(T, '?', '#7e57c2'), goalTex = textTex(T, '★', '#ffb300');
    C.P.forEach((q, i) => {
      let m;
      if (q.type === 'gate') m = new T.MeshLambertMaterial({ map: qTex, transparent: true, opacity: .85 });
      else if (q.type === 'lava') m = new T.MeshLambertMaterial({ color: 0xff3d00, emissive: 0xdd2c00 });
      else if (q.type === 'cp') m = mat(0xffe082);
      else if (q.type === 'goal') m = new T.MeshLambertMaterial({ color: 0xffd54f, map: goalTex });
      else if (q.type === 'start') m = mat(0xc8e6c9);
      else if (q.type === 'pad') m = mat(0x00e676);
      else if (q.type === 'f') m = mat(0xffab91);
      else if (q.type === 'm') m = mat(look.b);
      else if (q.type === 'c') { const tx = textTex(T, q.push > 0 ? '»' : '«', '#455a64', '#ffeb3b'); m = new T.MeshLambertMaterial({ map: tx }); }
      else if (q.type === 'i') m = new T.MeshLambertMaterial({ color: 0xa7ecff, emissive: 0x0b3a4a, transparent: true, opacity: .88 });
      else if (q.type === 'b') m = new T.MeshLambertMaterial({ color: 0x18ffff, emissive: 0x00707a, transparent: true });
      else if (q.type === 'k') m = mat(0xffca28);
      else if (q.type === 'ball' || q.type === 'spin') m = new T.MeshLambertMaterial({ color: 0xe53935, emissive: 0x5a0000 });
      else m = mat(look.rainbow ? look.rainbow[i % 6] : i % 2 ? look.a : look.b);
      const mesh = q.type === 'ball' ? new T.Mesh(new T.IcosahedronGeometry(.5, 0), m) : q.type === 'spin' ? new T.Group() : new T.Mesh(new T.BoxGeometry(q.w, q.h, q.d), m);
      if (q.type === 'spin') { const post = new T.Mesh(new T.CylinderGeometry(.35, .35, 1, 10), mat(0x455a64)); post.position.y = .1; mesh.add(post); for (let a = 0; a < q.arms; a++) { const b = new T.Mesh(new T.BoxGeometry(q.w, q.h, q.d), m); b.position.z = (a ? -1 : 1) * q.d / 2; b.castShadow = true; mesh.add(b); } } mesh.position.set(q.x, q.y, q.z); mesh.castShadow = q.type !== 'gate'; mesh.receiveShadow = true; scene.add(mesh);
      Object.assign(q, { mesh, bx: q.x, by: q.y, cx: q.x, cy: q.y, cz: q.z, dx: 0, dy: 0, gone: false, tf: 0 });
      if (q.type === 'cp' || q.type === 'goal') { // cột cờ
        const pole = new T.Mesh(new T.BoxGeometry(.12, 2.6, .12), mat(0x795548)); pole.position.set(q.x + q.w / 2 - .4, q.y + 1.6, q.z + q.d / 2 - .4); scene.add(pole);
        const flag = new T.Mesh(new T.BoxGeometry(.9, .6, .05), mat(q.type === 'goal' ? 0xffb300 : 0xe53935)); flag.position.set(pole.position.x - .5, q.y + 2.55, pole.position.z); scene.add(flag);
      }
      if (q.type === 'pad') { const s = new T.Mesh(new T.BoxGeometry(1.2, .12, 1.2), mat(0xffffff)); s.position.set(q.x, q.y + .36, q.z); scene.add(s); }
    });
    const me3 = makePanda(T); scene.add(me3);
    const P0 = { x: 0, y: .3, z: 0 }, pos = { ...P0 }, vel = { x: 0, y: 0, z: 0 };
    let ground = null, face = 0, coyote = 0, jumpBuf = 0;
    const resize = () => { const w = stage.clientWidth || 360, h = stage.clientHeight || 400; ren.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); };
    resize(); window.addEventListener('resize', resize);
    cam.position.set(0, 5, 8);

    /* --- điều khiển --- */
    const K = { left: 0, right: 0, up: 0, down: 0, jump: 0 };
    const KEYMAP = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', Space: 'jump' };
    const kd = e => { const k = KEYMAP[e.code]; if (!k || S.paused) return; e.preventDefault(); if (k === 'jump' && !K.jump) jumpBuf = .15; K[k] = 1; };
    const ku = e => { const k = KEYMAP[e.code]; if (k) K[k] = 0; };
    document.addEventListener('keydown', kd); document.addEventListener('keyup', ku);
    v.querySelectorAll('.o3-pad [data-k]').forEach(b => {
      const k = b.dataset.k, on = e => { e.preventDefault(); unlockAudio && unlockAudio(); if (k === 'jump') jumpBuf = .15; K[k] = 1; b.classList.add('on'); }, off = e => { e.preventDefault(); K[k] = 0; b.classList.remove('on'); };
      b.addEventListener('pointerdown', on); b.addEventListener('pointerup', off); b.addEventListener('pointerleave', off); b.addEventListener('pointercancel', off);
      b.addEventListener('contextmenu', e => e.preventDefault());
    });
    $('#quit').onclick = () => { S.paused = true; if (confirm('Dừng chạy đường này?')) go('obby'); else S.paused = !!$('#o3q') && !$('#o3q').hidden; };

    /* --- va chạm --- */
    const DANGER = { lava: 1, ball: 1, spin: 1 }, solid = q => !q.gone && !DANGER[q.type];
    const hit = (q, x, y, z) => Math.abs(x - q.cx) < (q.w + PW) / 2 && Math.abs(z - q.cz) < (q.d + PW) / 2 && y < q.cy + q.h / 2 && y + PH > q.cy - q.h / 2;
    /** chạm cánh quạt: đổi chỗ đứng của Gấu sang hệ của cánh quạt rồi xét như hình hộp */
    const spinHit = q => {
      if (pos.y > q.cy + q.h / 2 || pos.y + PH < q.cy - q.h / 2) return false;
      const dx = pos.x - q.cx, dz = pos.z - q.cz, a = q.ang || 0; if (Math.hypot(dx, dz) < .35 + PW * .4) return true;
      const lx = dx * Math.cos(a) - dz * Math.sin(a), lz = dx * Math.sin(a) + dz * Math.cos(a), z = q.arms > 1 ? Math.abs(lz) : lz;
      return Math.abs(lx) < q.w / 2 + PW * .4 && z > 0 && z < q.d + PW * .3;
    };
    function moveAxis(ax, d) {
      if (!d) return;
      pos[ax] += d;
      for (const q of C.P) {
        if (!solid(q) || !hit(q, pos.x, pos.y, pos.z)) continue;
        const top = q.cy + q.h / 2;
        if (q.type !== 'gate' && top - pos.y < .35 && vel.y <= 0) { pos.y = top; continue; } // bậc thấp: bước lên
        pos[ax] -= d;
        if (q.type === 'gate') return askGate(q);
        return;
      }
    }
    function moveY(d) {
      pos.y += d; const was = ground; ground = null;
      for (const q of C.P) {
        if (!solid(q) || !hit(q, pos.x, pos.y, pos.z)) continue;
        if (d <= 0) { pos.y = q.cy + q.h / 2; vel.y = 0; ground = q; }
        else { pos.y = q.cy - q.h / 2 - PH; vel.y = 0; }
      }
      if (ground && ground !== was) land(ground);
    }
    function land(q) {
      if (q.type === 'pad') { vel.y = JUMP * 1.55; ground = null; SND.tap(); }
      if (q.type === 'cp' && S.cp.idx !== q.idx) { S.cp = { x: q.x, y: q.y + q.h / 2 + .01, z: q.z + 1.2, idx: q.idx }; toast('🚩 Tới cờ! Rơi sẽ quay về đây'); }
      if (q.type === 'goal') win();
    }
    function respawn(why) {
      S.falls++; o.fall++; SND.no(); toast(why);
      Object.assign(pos, S.cp); vel.x = vel.y = vel.z = 0; ground = null;
      C.P.forEach(q => { if (q.type === 'f') { q.gone = false; q.tf = 0; q.cy = q.by; q.mesh.visible = true; q.mesh.position.y = q.by; } });
      if (A.ci >= HARD_FROM && S.falls % 6 === 0) { S.hearts--; hud(); if (S.hearts <= 0) return finish(false); toast('💔 Rơi 6 lần rồi: mất 1 tim!'); }
      hud();
    }

    /* --- cổng câu hỏi --- */
    function askGate(g) {
      if (S.paused || S.done) return; S.paused = true; Object.keys(K).forEach(k => K[k] = 0); v.querySelectorAll('.o3-pad .on').forEach(b => b.classList.remove('on'));
      const q = A.next(); if (!q) { openGate(g); return; }
      const box = $('#o3q'); box.hidden = false;
      box.innerHTML = `<div class="o3-qin"><div class="o3-qh">❓ Cổng ${g.idx + 1}/${NG} · trả lời đúng để mở cổng</div><div class="pbar"><i id="o3t" style="width:100%"></i></div><div class="card">${qBody(q)}</div>${answerView(q)}<div class="o3-fb" id="o3fb"></div></div>`;
      const t0 = Date.now(); let over = false;
      const tick = every(() => { const el = (Date.now() - t0) / 1000, b = $('#o3t'); if (b) { b.style.width = Math.max(0, 100 - el / (SEC + 6) * 100) + '%'; b.style.background = el > (SEC + 6) * .7 ? '#ef5350' : ''; } if (el >= SEC + 6) pickAns(-1); }, 200);
      box.querySelectorAll('.ch').forEach(b => b.onclick = () => pickAns(+b.dataset.i));
      function pickAns(k) {
        if (over) return; over = true; clearInterval(tick);
        const ok = k === q.a;
        box.querySelectorAll('.ch').forEach((b, j) => { b.disabled = true; if (j === q.a) b.classList.add('ok'); else if (j === k) b.classList.add('no'); else b.classList.add('dim'); });
        const fb = $('#o3fb');
        if (ok) { S.right++; S.sub[q._s] = (S.sub[q._s] || 0) + 1; SND.ok(); fb.innerHTML = `<b class="good">🔓 ${pick(PRAISE)} Cổng mở!</b>`; fb.scrollIntoView({ block: 'nearest' }); setTimeout(() => { box.hidden = true; openGate(g); }, 900); }
        else {
          S.wrong++; S.hearts--; SND.no(); hud();
          fb.innerHTML = `<b class="bad">${k < 0 ? '⏰ Hết giờ!' : '😵 Chưa đúng!'}</b> Đáp án: <u>${q.ch[q.a]}</u>. ${q.ex || ''}<div class="actions"><button class="btn ${S.hearts > 0 ? '' : 'red'}" id="o3n">${S.hearts > 0 ? 'Thử câu khác →' : 'Xem kết quả'}</button></div>`;
          fb.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
          $('#o3n').onclick = () => { box.hidden = true; if (S.hearts <= 0) finish(false); else { S.paused = false; askGate(g); } };
        }
      }
    }
    function openGate(g) { g.gone = true; g.mesh.visible = false; S.gate++; hud(); S.paused = false; }

    /* --- vòng lặp --- */
    let last = performance.now(), raf = 0;
    function frame(now) {
      if (!ren.domElement.isConnected || S.done) return cleanup();
      raf = requestAnimationFrame(frame);
      const all = Math.min(.25, (now - last) / 1000); last = now;
      for (let st = Math.max(1, Math.ceil(all / (1 / 60))), i = 0; i < st && !S.done; i++) step(all / st);
      draw(all);
      ren.render(scene, cam);
    }
    function step(dt) {
      S.t += dt;
      // bục di chuyển, bục sụp
      for (const q of C.P) {
        if (q.type === 'm') { const nx = q.ax === 'x' ? q.bx + Math.sin(S.t * q.spd + q.ph) * q.amp : q.bx, ny = q.ax === 'y' ? q.by + Math.sin(S.t * q.spd + q.ph) * q.amp * .8 : q.by; q.dx = nx - q.cx; q.dy = ny - q.cy; q.cx = nx; q.cy = ny; q.mesh.position.set(nx, ny, q.cz); }
        if (q.type === 'ball') { q.cx = q.bx + Math.sin(S.t * q.spd + q.ph) * q.amp; q.mesh.position.x = q.cx; q.mesh.rotation.z = -S.t * 4; }
        if (q.type === 'spin') { q.ang = S.t * q.spd + q.ph; q.mesh.rotation.y = q.ang; }
        if (q.type === 'b') { const u = (S.t + q.ph) % BLINK.T; q.gone = u > BLINK.on; q.mesh.visible = !q.gone; q.mesh.material.opacity = u > BLINK.on - BLINK.warn ? (Math.floor(u * 10) % 2 ? .35 : .9) : 1; }
        if (q.type === 'f' && !q.gone && q.tf > 0) { q.tf += dt; q.mesh.position.x = q.cx + Math.sin(q.tf * 60) * .05; if (q.tf > .75) { q.gone = true; } }
        if (q.type === 'f' && q.gone && q.mesh.visible) { q.mesh.position.y -= dt * 8; if (q.mesh.position.y < q.by - 12) q.mesh.visible = false; }
      }
      if (!S.paused) {
        S.run += dt;
        if (ground && ground.type === 'm') { pos.x += ground.dx; pos.y += ground.dy; }
        if (ground && ground.type === 'f' && !ground.tf) ground.tf = .001;
        const ix = K.right - K.left, iz = K.down - K.up, len = Math.hypot(ix, iz) || 1;
        if (ground && ground.type === 'c') pos.x += ground.push * dt;
        if (ground && ground.type === 'i') { const k = Math.min(1, dt * 2.6); vel.x += (ix / len * SPEED - vel.x) * k; vel.z += (iz / len * SPEED - vel.z) * k; }   // băng trơn: đổi hướng chậm
        else { vel.x = ix / len * SPEED; vel.z = iz / len * SPEED; }
        coyote = ground ? .1 : Math.max(0, coyote - dt); jumpBuf = Math.max(0, jumpBuf - dt);
        if (jumpBuf > 0 && coyote > 0) { vel.y = JUMP; ground = null; coyote = 0; jumpBuf = 0; SND.tap(); }
        vel.y -= G * dt;
        moveAxis('x', vel.x * dt); if (!S.paused) moveAxis('z', vel.z * dt); moveY(vel.y * dt);
        for (const q of C.P) { if (!DANGER[q.type] || Math.abs(q.cz - pos.z) > 5 || !(q.type === 'spin' ? spinHit(q) : hit(q, pos.x, pos.y, pos.z))) continue; respawn(q.type === 'lava' ? '🔥 Chạm dung nham! Quay về cờ' : q.type === 'ball' ? '💥 Trúng bóng gai! Quay về cờ' : '🌀 Cánh quạt gạt trúng! Quay về cờ'); break; }
        if (pos.y < C.minY) respawn('🪂 Gấu rơi rồi! Quay về cờ');
        if (ix || iz) face = Math.atan2(-vel.x, -vel.z);
      }
    }
    function draw(dt) {
      // Gấu
      me3.position.set(pos.x, pos.y, pos.z);
      let dr = face - me3.rotation.y; dr = Math.atan2(Math.sin(dr), Math.cos(dr)); me3.rotation.y += dr * Math.min(1, dt * 12);
      const run = !S.paused && (K.left || K.right || K.up || K.down) && ground ? Math.sin(S.t * 13) * .7 : 0, u = me3.userData;
      u.legL.rotation.x = run; u.legR.rotation.x = -run; u.armL.rotation.x = -run * .8; u.armR.rotation.x = run * .8;
      if (!ground) { u.armL.rotation.x = u.armR.rotation.x = -2.6; }
      // máy quay theo sau
      const tx = pos.x * .6, ty = pos.y + 5.2, tz = pos.z + 8.5, k = Math.min(1, dt * 4);
      cam.position.x += (tx - cam.position.x) * k; cam.position.y += (ty - cam.position.y) * k; cam.position.z += (tz - cam.position.z) * k;
      cam.lookAt(pos.x * .8, pos.y + 1, pos.z - 4);
      sun.position.set(pos.x + 6, pos.y + 14, pos.z + 4); sun.target.position.set(pos.x, pos.y, pos.z);
    }
    raf = requestAnimationFrame(frame);
    window.OBBY3D.dbg = { ren, scene, K, C, step, S, pos, vel, openGate, ground: () => ground, jump: () => { jumpBuf = .15; } }; window.OBBY3D.state = () => ({ pos: { ...pos }, vel: { ...vel }, ground: ground && ground.type, paused: S.paused, K: { ...K } }); // để kiểm tra
    function cleanup() {
      cancelAnimationFrame(raf); document.removeEventListener('keydown', kd); document.removeEventListener('keyup', ku); window.removeEventListener('resize', resize);
      try { scene.traverse(x => { if (x.geometry) x.geometry.dispose(); }); ren.dispose(); ren.forceContextLoss(); } catch (e) { }
    }

    function win() { if (S.done) return; finish(true); }
    function finish(won) {
      if (S.done) return; S.done = true; stopTimers(); cleanup();
      o.runs++;
      const first = won && !o.best[A.ci], stars = won ? S.hearts : 0, out = [];
      if (won) {
        o.best[A.ci] = Math.max(o.best[A.ci] || 0, stars);
        const leaf = first ? 40 + 20 * A.ci : 10 + 3 * A.ci; p.bamboo += leaf; out.push(`🎋 +${leaf} lá tre`);
        if (first) { p.bamboo += 20; out.push('🎋 Lần đầu vượt đường: +20 lá tre'); }
        const sec = Math.round(S.run), old = (o.tm || {})[A.ci]; out.push(`⏱️ Chạy hết ${mmss(sec)}`); if (!old || sec < old) { (o.tm = o.tm || {})[A.ci] = sec; if (old) out.push('🏅 Nhanh hơn kỉ lục cũ của con!'); }
        if (first && A.ci < COURSES.length - 1) out.push(`🔓 Mở đường mới: ${COURSES[A.ci + 1][1]} ${COURSES[A.ci + 1][0]}`);
        if (window.ISLAND && stars === HEARTS) { const s = ISLAND.I(p); s.inv.vang = (s.inv.vang || 0) + 1; out.push('🧱 Không sai câu nào: +1 khối Vàng cho Đảo Gấu'); }
      }
      if (window.HERO) {
        const h = HERO.H(p); h.day.runs++; let xp = S.right * 8 + (won ? 30 : 0); if (h.day.runs > HERO.TIRED_AFTER) xp /= 2;
        const map = { toan: 'tt', tv: 'nt', van: 'nt', en: 'nn' }, subs = Object.entries(S.sub);
        subs.slice(1).forEach(([s, n]) => { if (map[s]) h.st[map[s]] += n; });
        out.unshift(...HERO.gain(p, xp, subs.length ? map[subs[0][0]] : null, subs.length ? subs[0][1] : 0));
      }
      save(); if (won) { confetti(90); SND.win(); }
      v.innerHTML = `<div class="result">${won ? `<div class="ob-win">${ic}🏆</div>` : panda(120, 'shake')}
        <h2>${won ? `Vượt qua ${name}!` : `Hết tim rồi! Gấu đã mở ${S.gate}/${NG} cổng.`}</h2>
        ${won ? `<div class="bigstars">${[0, 1, 2].map(i => `<i class="${i < stars ? 'on' : ''}">★</i>`).join('')}</div>` : ''}
        <div class="score">Câu đúng <b>${S.right}</b> · Câu sai <b>${S.wrong}</b> · Rơi <b>${S.falls}</b> lần</div>
        <div class="rewards">${out.map(r => `<span class="rw">${r}</span>`).join('')}</div>
        <div class="actions">${won && A.ci < COURSES.length - 1 ? '<button class="btn" id="nx">➡️ Đường tiếp theo (1 🎟️)</button>' : ''}<button class="btn ${won ? 'ghost' : ''}" id="again">🔁 Chạy lại (1 🎟️)</button><button class="btn ghost" data-go="obby">🗺️ Các đường</button></div></div>`;
      $('#again').onclick = () => { if (useTicket(p, 'chạy')) go('obrun', { ci: A.ci, next: makeQ(p, A.ci) }); };
      if ($('#nx')) $('#nx').onclick = () => { if (useTicket(p, 'chạy')) go('obrun', { ci: A.ci + 1, next: makeQ(p, A.ci + 1) }); };
    }
  }
  window.OBBY3D = { buildCourse, makePanda, loadThree, webgl };
})();
