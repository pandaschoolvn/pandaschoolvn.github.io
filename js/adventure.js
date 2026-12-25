/* PandaSchool – Phiêu lưu của Gấu: bản đồ 12 vùng, mỗi vùng 5 quái + 1 Boss. Trả lời đúng để đánh quái.
   Câu hỏi lấy từ chương trình lớp của bé (Toán, Tiếng Việt / Ngữ văn, Tiếng Anh), vùng sau ứng với phần sau của năm học.
   Có trang bị (vũ khí, áo giáp, thú cưng), kỹ năng mở theo level, bảng xếp hạng các bé trong nhà.
   Dữ liệu: p.journey = { g: {lớp: {chặng: sao}}, eq: {w, a, p}, bag: [mã đồ], kill, boss, win, lose }. 
   (23/12) Quái có chiêu riêng, Boss đổi chiêu, chuỗi đúng; cốt truyện, bản đồ đường mòn, rương, ngã rẽ dễ / khó; quái bóng (câu sai gặp lại),
   thú cưng lớn theo việc học, sưu tập quái, Tháp thử thách. Thêm: p.journey.{story, ch, hd, sh, shk, px, dex, dxr, tw}. Dữ liệu ở advdata.js.
   (23/12, đợt 2) Vùng 9–12 (truyện phần 2, câu ôn cả năm trộn câu khó); Tháp chia khu 10 tầng, có tầng nghỉ / kho báu / đố nhanh (towerroom), phép giúp. Nạp sau levels.js. */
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
    { name: 'Thành Phố Lộn Ngược', icon: '🏙️', bg: 'linear-gradient(#e1bee7,#fff3e0)', mon: [['🚕', 'Taxi Chạy Lùi'], ['🚦', 'Đèn Nhấp Nháy'], ['🐈‍⬛', 'Mèo Mái Nhà'], ['🚂', 'Tàu Lửa Bay'], ['🎡', 'Đu Quay Chóng Mặt']], boss: ['🦝', 'Trùm Gấu Mèo'] },
    { name: 'Rừng Kẹo Ngọt', icon: '🍭', bg: 'linear-gradient(#f8bbd0,#fff8e1)', mon: [['🧸', 'Gấu Dẻo'], ['🍩', 'Bánh Vòng Lăn'], ['🍫', 'Sô-cô-la Chảy'], ['🍦', 'Kem Xoáy'], ['🎂', 'Bánh Kem Ba Tầng']], boss: ['🍪', 'Vua Bánh Quy'] },
    { name: 'Thành Cổ Dưới Biển', icon: '🏛️', bg: 'linear-gradient(#80cbc4,#e0f2f1)', mon: [['🐚', 'Ốc Đồng Hồ'], ['🪼', 'Sứa Đèn'], ['🦞', 'Tôm Hùm Giáp'], ['🐬', 'Cá Heo Vọng'], ['🗿', 'Tượng Đá Cổ']], boss: ['🐋', 'Cá Voi Ngàn Năm'] },
    { name: 'Cung Điện Gương', icon: '🪞', bg: 'linear-gradient(#c5cae9,#fce4ec)', mon: [['🎭', 'Mặt Nạ Gương'], ['🕰️', 'Đồng Hồ Ma'], ['🦜', 'Vẹt Nhại Lời'], ['🌹', 'Hoa Hồng Gai'], ['🧊', 'Gương Băng']], boss: ['🐼', 'Gấu Gương'] },
  ];
  const NL = LANDS.length, BASE = 8, NS = 6, FORK = 3; // 5 quái + Boss; chặng 4 là ngã rẽ dễ / khó
  const { TRICK, TR, SCENE, STORY, ZONES, BLESS } = ADVD;

  /* trang bị: [mã, ô, biểu tượng, tên, chỉ số, vùng rơi] ; ô w = vũ khí (+công), a = áo giáp (+máu), p = thú cưng */
  const GEAR = [
    ['w0', 'w', '🎋', 'Gậy Tre', 0, -1], ['w1', 'w', '🪃', 'Boomerang', 4, 0], ['w2', 'w', '🏹', 'Cung Tên', 8, 1], ['w3', 'w', '🗡️', 'Kiếm Gỗ', 12, 2],
    ['w4', 'w', '🔨', 'Búa Thần', 16, 3], ['w5', 'w', '⚔️', 'Song Kiếm', 20, 4], ['w6', 'w', '🔱', 'Đinh Ba', 25, 5], ['w7', 'w', '🪄', 'Đũa Phép Sao', 30, 6], ['w8', 'w', '☄️', 'Kiếm Sao Băng', 36, 7],
    ['w9', 'w', '🪓', 'Rìu Gió', 41, 8], ['w10', 'w', '🎸', 'Đàn Sấm', 46, 9], ['w11', 'w', '🔮', 'Cầu Pha Lê', 51, 10], ['w12', 'w', '🌟', 'Quyền Trượng Ánh Sáng', 57, 11],
    ['a0', 'a', '👕', 'Áo Vải', 0, -1], ['a1', 'a', '🧢', 'Mũ Lưỡi Trai', 10, 0], ['a2', 'a', '🧥', 'Áo Khoác Dày', 20, 1], ['a3', 'a', '🦺', 'Giáp Lá Tre', 30, 2],
    ['a4', 'a', '🛡️', 'Khiên Đồng', 40, 3], ['a5', 'a', '🥋', 'Võ Phục', 50, 4], ['a6', 'a', '⛑️', 'Mũ Sắt', 60, 5], ['a7', 'a', '👘', 'Áo Rồng', 75, 6], ['a8', 'a', '👑', 'Vương Miện Sao', 90, 7],
    ['a9', 'a', '🧤', 'Găng Tay Thép', 102, 8], ['a10', 'a', '🥾', 'Ủng Bay', 114, 9], ['a11', 'a', '🪖', 'Mũ Thợ Lặn Cổ', 127, 10], ['a12', 'a', '🎖️', 'Áo Choàng Anh Hùng', 142, 11],
    ['p1', 'p', '🐣', 'Gà Con', 'crit10', 0], ['p2', 'p', '🐰', 'Thỏ Ngọc', 'heal4', 1], ['p3', 'p', '🐢', 'Rùa Già', 'def20', 2], ['p4', 'p', '🦊', 'Cáo Lửa', 'crit20', 3],
    ['p5', 'p', '🦉', 'Cú Thông Thái', 'heal6', 4], ['p6', 'p', '🦄', 'Kỳ Lân', 'crit25', 5], ['p7', 'p', '🐲', 'Rồng Con', 'def30', 6], ['p8', 'p', '🐼', 'Gấu Trúc Thần', 'all', 7],
    ['p9', 'p', '🦝', 'Gấu Mèo Tinh Nghịch', 'crit30', 8], ['p10', 'p', '🐹', 'Chuột Kẹo', 'heal8', 9], ['p11', 'p', '🐬', 'Cá Heo Bạc', 'def35', 10], ['p12', 'p', '🕊️', 'Chim Ánh Sáng', 'all2', 11],
  ];
  const gear = id => GEAR.find(x => x[0] === id);
  const PET_TXT = { crit10: '10% đánh chí mạng (x2)', crit20: '20% đánh chí mạng (x2)', crit25: '25% đánh chí mạng (x2)', heal4: 'Mỗi câu đúng hồi 4 máu', heal6: 'Mỗi câu đúng hồi 6 máu', def20: 'Đỡ 20% sát thương', def30: 'Đỡ 30% sát thương', all: '20% chí mạng, hồi 5 máu, đỡ 20%', crit30: '30% đánh chí mạng (x2)', heal8: 'Mỗi câu đúng hồi 8 máu', def35: 'Đỡ 35% sát thương', all2: '25% chí mạng, hồi 7 máu, đỡ 25%' };
  /* thú cưng lớn lên theo số câu đúng khi HỌC (bài học, đề thi, Luyện thi) */
  const PET_LV = [[0, 'Bé con', 1], [40, 'Nhanh nhẹn', 1.2], [120, 'Trưởng thành', 1.4], [300, 'Huyền thoại', 1.7]];
  const petLv = n => PET_LV.reduce((m, x, i) => (n >= x[0] ? i : m), 0);
  const petTxt = (id, n) => { const f = petFx(id, n), o = []; if (f.crit) o.push(`${Math.round(f.crit * 100)}% đánh chí mạng (x2)`); if (f.heal) o.push(`mỗi câu đúng hồi ${f.heal} máu`); if (f.def) o.push(`đỡ ${Math.round(f.def * 100)}% sát thương`); const t = o.join(', '); return t[0].toUpperCase() + t.slice(1); };
  const petFx = (id, n = 0) => { const f = petBase(id), m = PET_LV[petLv(n)][2]; return { crit: f.crit * m, heal: Math.round(f.heal * m), def: Math.min(.5, f.def * m) }; };
  const petBase = id => { const g = id && gear(id); if (!g) return { crit: 0, heal: 0, def: 0 }; const k = g[4]; return k === 'all' ? { crit: .2, heal: 5, def: .2 } : k === 'all2' ? { crit: .25, heal: 7, def: .25 } : { crit: /crit/.test(k) ? +k.slice(4) / 100 : 0, heal: /heal/.test(k) ? +k.slice(4) : 0, def: /def/.test(k) ? +k.slice(3) / 100 : 0 }; };
  /* nâng cấp vũ khí / áo giáp bằng lá tre (tối đa +5), mua đồ của vùng đã tới */
  const UP_MAX = 5, UP_ATK = 2, UP_HP = 6;
  const upOf = (j, id) => (j.up || {})[id] || 0;
  const upCost = (g, n) => (30 + 20 * Math.max(0, g[5])) * (n + 1);
  const buyCost = g => (g[1] === 'p' ? 120 : 70) + 55 * g[5];
  const gearTxt = (g, n = 0) => g[1] === 'w' ? `+${g[4] + UP_ATK * n} sức đánh` : g[1] === 'a' ? `+${g[4] + UP_HP * n} máu` : PET_TXT[g[4]];
  const gearName = (g, n = 0) => g[3] + (n ? ` +${n}` : '');

  /* Boss tuần: mỗi tuần một Boss lớn, mỗi ngày đánh 1 lượt (10 câu), sát thương cộng dồn cả tuần */
  const WEEK_BOSS = [['🐙', 'Bạch Tuộc Bóng Tối', 'linear-gradient(#b39ddb,#e1f5fe)'], ['🦖', 'Bạo Chúa Khủng Long', 'linear-gradient(#ffcc80,#f1f8e9)'], ['🐉', 'Hắc Long', 'linear-gradient(#9fa8da,#fce4ec)'],
    ['🦅', 'Phượng Hoàng Lửa', 'linear-gradient(#ffab91,#fff8e1)'], ['🤖', 'Siêu Robot Z', 'linear-gradient(#b0bec5,#e3f2fd)'], ['👾', 'Quái Vương Ngân Hà', 'linear-gradient(#7986cb,#e8eaf6)'],
    ['🦈', 'Cá Mập Bạc', 'linear-gradient(#81d4fa,#e0f7fa)'], ['🗿', 'Khổng Lồ Đá', 'linear-gradient(#bcaaa4,#efebe9)']];
  const WB_Q = 10, WB_LEAF = 150;
  const weekNo = () => { const d = new Date(); return Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5 + 3) / 7); };
  function wb(p) {
    const j = J(p), w = weekNo();
    if (!j.wk || j.wk.w !== w) { const st = stats(p), B = WEEK_BOSS[w % WEEK_BOSS.length]; j.wk = { w, hp: st.atk * 26, dmg: 0, day: '', tries: 0, won: false, ic: B[0], name: B[1], bg: B[2] }; }
    return j.wk;
  }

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
    const j = J(p), lv = heroLv(p), w = gear(j.eq.w), a = gear(j.eq.a), up = j.up || {};
    return { atk: 18 + Math.floor(lv / 3) + (w ? w[4] + UP_ATK * (up[w[0]] || 0) : 0), hp: 100 + lv + (a ? a[4] + UP_HP * (up[a[0]] || 0) : 0), pet: petFx(j.eq.p, (j.px || {})[j.eq.p] || 0), lv };
  }
  const power = p => { const s = stats(p); return s.atk * 5 + s.hp; };
  /* độ khó bố mẹ chọn (p.df): dễ thì quái ít máu, đánh nhẹ hơn; khó thì ngược lại */
  const soft = f => { const d = (me() || {}).df || 0; if (d) { f.hp = Math.round(f.hp * (d < 0 ? .75 : 1.2)); f.atk = Math.round(f.atk * (d < 0 ? .7 : 1.2)); } return f; };
  function foe(L, k) {
    const boss = k === NS - 1, [ic, name] = boss ? LANDS[L].boss : LANDS[L].mon[k];
    const hp = Math.round((60 + L * 22 + k * 8) * (boss ? 1.8 : 1)), atk = Math.round((12 + L * 4 + k) * (boss ? 1.35 : 1) * (L === NL - 1 ? 1.25 : 1));
    return soft({ ic, name, hp, atk, boss, hue: boss && L === 3 ? 160 : 0, tr: [].concat(TR[L][k]) });
  }

  /* câu hỏi: vùng L ứng với phần L/8 của mục lục mỗi môn trong lớp; quái thứ k nghiêng về một môn, Boss trộn cả ba */
  const GEN_CACHE = {};
  function landGens(g, L) {
    const key = g + '|' + L; if (GEN_CACHE[key]) return GEN_CACHE[key];
    const out = {};
    if (L >= BASE) { SUBJECTS(g).filter(x => !x.extra).forEach(({ id }) => { const n = topicsOf(g, id).length, gens = n ? gensInRange(g, id, 0, n) : []; if (gens.length) out[id] = gens; }); return GEN_CACHE[key] = out; } // vùng 9–12: ôn cả năm
    SUBJECTS(g).filter(x => !x.extra).forEach(({ id }) => { // phiêu lưu chỉ dùng Toán, Tiếng Việt, Tiếng Anh
      const n = topicsOf(g, id).length; if (!n) return;
      const a = Math.floor(L * n / BASE), b = Math.max(a + 1, Math.floor((L + 1) * n / BASE));
      let gens = gensInRange(g, id, a, b);
      if (!gens.length) gens = gensInRange(g, id, 0, b);
      if (gens.length) out[id] = gens;
    });
    return GEN_CACHE[key] = out;
  }
  /* câu khó: dạng Violympic / Trạng Nguyên / IOE của lớp, dùng ở đường khó và Tháp */
  const HARD_CACHE = {};
  function hardMaker(g) {
    const L = HARD_CACHE[g] || (HARD_CACHE[g] = SUBJECTS(g).filter(x => !x.extra).map(({ id }) => {
      let t = [];
      try { t = id === 'toan' ? (window.VIO ? VIO.forGrade(g, 3).filter(x => x.lv >= 2) : []) : id === 'tv' ? (window.THI && THI.tvFor(g, 3).length ? THI.tvFor(g, 3) : advTopics(g, 'tv')) : id === 'en' ? (window.THI && g <= 6 ? THI.enFor(g, 3) : advTopics(g, 'en').filter(x => ['grammarmix', 'error', 'wordform', 'prep', 'resp'].includes(x.id))) : advTopics(g, id); } catch (e) { }
      return [id, t];
    }).filter(x => x[1].length));
    return L.length ? () => { for (let i = 0; i < 20; i++) { const [s, t] = pick(L); let q; try { q = mcOnly(pick(t).gen(g)); } catch (e) { } if (q) return Object.assign(q, { _s: s, q: '<span class="vio-hard">🔥 Câu khó</span>' + q.q }); } return null; } : () => null;
  }
  const mixHard = (next, g, share) => { const h = hardMaker(g), seen = new Set(); return () => { if (Math.random() < share) for (let i = 0; i < 6; i++) { const q = h(); if (q && !seen.has(q.q)) { seen.add(q.q); return q; } } return next(); }; };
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
    const base = () => {
      for (let t = 0; t < 40; t++) {
        const s = boss ? pick(subs) : (Math.random() < .7 ? subs[k % subs.length] : pick(subs));
        let q; try { q = mcOnly(pick(G[s])()); } catch (e) { q = null; }
        if (!q || seen.has(q.q + q.ch.join())) continue;
        seen.add(q.q + q.ch.join()); q._s = s; return q;
      }
      return null;
    };
    return L >= BASE ? mixHard(base, g, .25 + .05 * (L - BASE)) : base;
  }

  /* ================= trang Phiêu lưu ================= */
  SCREENS.adventure = (v, A = {}) => {
    const p = me(), j = J(p), st = stats(p), tab = A.tab || 'map';
    const L = A.land != null ? A.land : Math.min(NL - 1, landsDone(p));
    const tabs = [['map', '🗺️ Bản đồ'], ['boss', '🔥 Boss tuần'], ['tower', '🗼 Tháp'], ['bag', '🎒 Trang bị'], ['shop', '🏪 Cửa hàng'], ['skill', '✨ Kỹ năng'], ['dex', '📖 Sưu tập'], ['rank', '🏆 Xếp hạng']];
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
    if (tab === 'shop') shopView(body, p);
    if (tab === 'boss') bossView(body, p);
    if (tab === 'skill') skillView(body, p);
    if (tab === 'dex') dexView(body, p);
    if (tab === 'tower') towerView(body, p);
    if (tab === 'rank') rankView(body, p);
  };

  /* ---- hộp thoại truyện: lines = ['n|lời nhân vật', 'g|lời Gấu'] ---- */
  function talk(v, L, lines, done) {
    const p = me(), N = STORY[L].npc, d = document.createElement('div'); let i = 0; d.className = 'adv-dlg'; v.appendChild(d);
    const show = () => {
      const [w, t] = lines[i].split('|'), g = w === 'g';
      d.innerHTML = `<div class="dlg-in ${g ? 'me' : ''}"><div class="dlg-pic">${g ? panda(76) : `<span>${N[0]}</span>`}</div><div class="dlg-t"><b>${g ? 'Gấu ' + esc(p.name) : N[1]}</b><p>${t}</p>
        <div class="dlg-b"><button class="btn ghost sm" data-x="skip">Bỏ qua</button><button class="btn sm" data-x="next">${i < lines.length - 1 ? 'Tiếp ▶' : 'Xong ✓'}</button></div></div></div>`;
      d.querySelector('[data-x=next]').onclick = () => { SND.tap(); if (++i < lines.length) show(); else end(); };
      d.querySelector('[data-x=skip]').onclick = end;
    };
    const end = () => { d.remove(); if (done) done(); };
    show();
  }
  const trickHTML = t => `<div class="trick"><span>${TRICK[t][0]}</span><div><b>${TRICK[t][1]}</b><small>${TRICK[t][2]}</small></div></div>`;
  const landStars = (p, L) => { let n = 0; for (let k = 0; k < NS; k++) n += prog(p)[sid(L, k)] || 0; return n; };
  const GOLD_STARS = 15;
  const chestOf = p => { const j = J(p); j.ch = j.ch || {}; return j.ch[p.grade] = j.ch[p.grade] || {}; };

  /* vị trí trên bản đồ: x %, y px. Chặng 4 có hai nhánh: dễ (3) và khó (h) */
  const POS = { npc: [13, 70], 0: [40, 78], 1: [73, 128], 2: [54, 232], c1: [20, 262], 3: [24, 392], h: [74, 372], 4: [50, 486], 5: [44, 616], c2: [82, 610] };
  const ROAD = [['npc', 0], [0, 1], [1, 2], [2, 'c1'], [2, 3], [2, 'h'], [3, 4], ['h', 4], [4, 5], [5, 'c2']];
  function mapView(el, p, L) {
    const j = J(p), land = LANDS[L], open0 = unlocked(p, L, 0), S0 = STORY[L], ch = chestOf(p), hd = ((j.hd || {})[p.grade] || {})[L], nSh = shadows(p).length;
    const at = [0, 1, 2, 3, 4, 5].find(k => unlocked(p, L, k) && !cleared(p, L, k)), stars = landStars(p, L);
    const reached = k => k === 'npc' ? open0 : k === 'c1' ? cleared(p, L, 2) : k === 'c2' ? cleared(p, L, 5) : k === 'h' ? !!hd : cleared(p, L, k);
    const put = (k, cls, html, attr = '') => `<button class="nd ${cls}" style="left:${POS[k][0]}%;top:${POS[k][1]}px" ${attr}>${html}</button>`;
    const foeNode = (key, k, hard) => { const f = foe(L, k), ok = unlocked(p, L, k), s = prog(p)[sid(L, k)] || 0, done = hard ? hd : s;
      return put(key, `${f.boss ? 'boss' : ''} ${ok ? '' : 'lock'} ${done ? 'done' : ''} ${k === at ? 'now' : ''} ${hard ? 'hard' : ''}`, `<span class="nd-ic" ${f.hue ? `style="filter:hue-rotate(${f.hue}deg)"` : ''}>${ok ? f.ic : '🔒'}</span><b>${f.boss ? '👑 ' : ''}${f.name}</b><small>${k === FORK ? (hard ? '🔥 Đường khó' : '🌿 Đường dễ') : f.boss ? 'BOSS' : `Chặng ${k + 1}`}</small>${hard ? (hd ? '<small>🔥 Đã vượt</small>' : '') : s ? starsHTML(s) : ''}`, ok ? `data-k="${k}"${hard ? ' data-h="1"' : ''}` : 'disabled'); };
    const c1ok = cleared(p, L, 2), c2ok = cleared(p, L, 5) && stars >= GOLD_STARS, g1 = (ch[L] || 0) & 1, g2 = (ch[L] || 0) & 2;
    const line = ([a, b]) => { const [x1, y1] = POS[a], [x2, y2] = POS[b], my = (y1 + y2) / 2; return `<path d="M${x1} ${y1} C${x1} ${my + 14} ${x2} ${my - 14} ${x2} ${y2}" class="${reached(b) && reached(a) || a === 'npc' && open0 ? 'on' : ''} ${b === 'h' || a === 'h' ? 'hot' : ''}" vector-effect="non-scaling-stroke"/>`; };
    const deco = SCENE[L][1].concat(SCENE[L][0]), spots = [[92, 60], [6, 180], [92, 250], [47, 330], [7, 480], [92, 480], [16, 650]];
    el.innerHTML = `<div class="lands">${LANDS.map((x, i) => { const ok = unlocked(p, i, 0); return `<button class="land ${i === L ? 'on' : ''} ${ok ? '' : 'lock'}" data-l="${i}"><span>${ok ? x.icon : '🔒'}</span><small>${i + 1}. ${x.name}</small>${cleared(p, i, NS - 1) ? '<i>📜</i>' : ''}</button>`; }).join('')}</div>
      <div class="card adv-map" style="background:${land.bg}"><h3>${land.icon} Vùng ${L + 1}: ${land.name}</h3>
      <p class="muted">${open0 ? `📜 Tìm <b>${S0.pg}</b> · ⭐ ${stars}/${NS * 3} · 🎟️ ${p.tickets} vé (mỗi trận 1 vé)${nSh ? ` · 👻 ${nSh} quái bóng đang chờ: câu con từng làm sai sẽ quay lại, làm đúng để xua nó đi!` : ''}` : '🔒 Hạ Boss vùng trước để mở vùng này.'}</p>
      <div class="amap"><svg viewBox="0 0 100 690" preserveAspectRatio="none" aria-hidden="true">${ROAD.map(line).join('')}</svg>
        ${spots.map(([x, y], i) => `<i class="deco" style="left:${x}%;top:${y}px">${deco[i % deco.length]}</i>`).join('')}
        ${put('npc', open0 ? 'npc' : 'npc lock', `<span class="nd-ic">${S0.npc[0]}</span><b>${S0.npc[1]}</b><small>💬 Nói chuyện</small>`, open0 ? 'data-npc="1"' : 'disabled')}
        ${[0, 1, 2, 3, 4, 5].map(k => foeNode(k, k)).join('')}${foeNode('h', FORK, true)}
        ${put('c1', `rchest ${g1 ? 'got' : c1ok ? 'ready' : 'lock'}`, `<span class="nd-ic">${g1 ? '📭' : '🎁'}</span><b>Rương Bạc</b><small>${g1 ? 'Đã mở' : c1ok ? 'Mở được rồi!' : 'Qua chặng 3'}</small>`, c1ok && !g1 ? 'data-c="1"' : 'disabled')}
        ${put('c2', `rchest gold ${g2 ? 'got' : c2ok ? 'ready' : 'lock'}`, `<span class="nd-ic">${g2 ? '📭' : '💰'}</span><b>Rương Vàng</b><small>${g2 ? 'Đã mở' : c2ok ? 'Mở được rồi!' : `Hạ Boss và đủ ${GOLD_STARS} ⭐`}</small>`, c2ok && !g2 ? 'data-c="2"' : 'disabled')}
        ${at != null ? `<div class="nd-me" style="left:calc(${POS[at][0]}% - 64px);top:${POS[at][1] - 18}px">${panda(50, 'bob')}</div>` : ''}</div></div>`;
    el.querySelectorAll('[data-l]').forEach(b => b.onclick = () => go('adventure', { tab: 'map', land: +b.dataset.l }));
    el.querySelectorAll('[data-k]').forEach(b => b.onclick = () => preview(el, p, L, +b.dataset.k, !!b.dataset.h));
    el.querySelectorAll('[data-c]').forEach(b => b.onclick = () => openChest(p, L, +b.dataset.c));
    const cur = el.querySelector('.land.on'); if (cur && cur.parentNode) cur.parentNode.scrollLeft = cur.offsetLeft - 200;
    const n = el.querySelector('[data-npc]'); if (n) n.onclick = () => talk(el, L, cleared(p, L, 5) ? S0.a.concat(S0.b) : S0.a);
    j.story = j.story || {};
    if (open0 && !((j.story[L] || 0) & 1)) { j.story[L] = (j.story[L] || 0) | 1; save(); if (!cleared(p, L, 5)) talk(el, L, S0.a); }
  }
  /* bảng giới thiệu quái trước khi đánh */
  function preview(el, p, L, k, hard) {
    const f = hardFoe(foe(L, k), hard), st = stats(p), d = document.createElement('div'); d.className = 'adv-dlg';
    d.innerHTML = `<div class="dlg-in pv"><div class="pv-top"><span class="foe-ic" ${f.hue ? `style="filter:hue-rotate(${f.hue}deg)"` : ''}>${f.ic}</span><div><b>${f.boss ? '👑 ' : ''}${f.name}</b><small>❤️ ${f.hp} · ⚔️ ${f.atk}</small><small>Gấu: ❤️ ${st.hp} · ⚔️ ${st.atk}</small></div></div>
      ${f.tr.map(trickHTML).join(f.tr.length > 1 ? '<p class="muted pv-n">Còn nửa máu, Boss đổi sang chiêu:</p>' : '')}
      ${k === FORK ? `<p class="pv-n">${hard ? '🔥 <b>Đường khó:</b> quái mạnh hơn, có câu hỏi khó. Thắng được nhiều lá tre, XP hơn và dễ nhặt được đồ.' : '🌿 <b>Đường dễ:</b> quái vừa sức. Muốn thưởng nhiều hơn thì thử đường khó bên kia!'}</p>` : ''}
      <div class="dlg-b"><button class="btn ghost" data-x="no">Để sau</button><button class="btn" data-x="go">⚔️ Vào trận (1 🎟️)</button></div></div>`;
    el.appendChild(d);
    d.onclick = e => { if (e.target === d) d.remove(); };
    d.querySelector('[data-x=no]').onclick = () => d.remove();
    d.querySelector('[data-x=go]').onclick = () => startBattle(L, k, hard);
  }
  function openChest(p, L, bit) {
    const j = J(p), ch = chestOf(p); if ((ch[L] || 0) & bit) return; ch[L] = (ch[L] || 0) | bit;
    const leaf = bit === 1 ? 15 + L * 5 : 50 + L * 10; p.bamboo += leaf; const out = [`🎋 +${leaf} lá tre`];
    if (bit === 2) { const g = GEAR.filter(x => x[5] >= 0 && x[5] <= L && !j.bag.includes(x[0])).pop(); if (g) { j.bag.push(g[0]); if (!j.eq[g[1]]) j.eq[g[1]] = g[0]; out.push(`${g[2]} ${g[3]}`); } }
    save(); confetti(60); SND.win(); toast(`🎁 Trong rương có: ${out.join(', ')}!`); go('adventure', { tab: 'map', land: L });
  }

  /* ---- quái bóng: câu làm sai trong Phiêu lưu quay lại ở trận sau (giữ tối đa 12 câu mỗi bé) ---- */
  const SH_MAX = 12, SH_KEYS = ['q', 'ch', 'a', 'ex', 'pass', 'say', 'lang', 'art', 'sk', '_s'];
  const shadows = p => (J(p).sh || []).filter(x => x.g === p.grade);
  function addShadow(p, q) {
    const o = { g: p.grade, t: Date.now() }; SH_KEYS.forEach(k => { if (q[k] != null) o[k] = q[k]; });
    if (JSON.stringify(o).length > 1800) return; // câu có hình lớn: không giữ
    const j = J(p); j.sh = (j.sh || []).filter(x => x.q !== o.q || x.ch[x.a] !== o.ch[o.a]).concat(o).slice(-SH_MAX);
  }
  const fromShadow = x => { const ch = shuf(x.ch.slice()); return Object.assign({}, x, { ch, a: ch.indexOf(x.ch[x.a]), _sh: x }); };

  /* ---- sưu tập quái ---- */
  const dexOf = j => { if (!j.dex) { j.dex = {}; Object.values(j.g).forEach(g => Object.keys(g).forEach(k => { if (g[k] > 0) j.dex[k] = 1; })); } return j.dex; };
  const DEX_GIFT = [[8, 40], [16, 60], [24, 90], [36, 130], [48, 200], [60, 260], [72, 400]];
  function dexView(el, p) {
    const j = J(p), D = dexOf(j), n = Object.keys(D).length, got = j.dxr || 0, nx = DEX_GIFT[got];
    el.innerHTML = `<div class="card"><h3>📖 Sưu tập quái: ${n}/${NL * NS}</h3><p class="muted">Thắng quái nào thì quái đó vào sách. Thắng 3 lần được viền bạc, 6 lần được viền vàng. Bấm vào quái để xem chiêu.</p>
      ${nx ? `<div class="mini-bar big"><i style="width:${Math.min(100, n / nx[0] * 100)}%"></i></div><p class="center">${n >= nx[0] ? `<button class="btn" id="dxGet">🎁 Nhận quà mốc ${nx[0]} quái: 🎋 ${nx[1]}</button>` : `Đủ ${nx[0]} quái: 🎋 ${nx[1]} lá tre`}</p>` : '<p class="center"><b>🏆 Con đã nhận hết quà sưu tập!</b></p>'}<div id="dxI"></div></div>
      ${LANDS.map((x, L) => `<div class="card dex-l"><h3>${x.icon} ${x.name}</h3><div class="dex">${[0, 1, 2, 3, 4, 5].map(k => { const f = foe(L, k), c = D[sid(L, k)] || 0; return `<button class="dx ${c >= 6 ? 'au' : c >= 3 ? 'ag' : ''} ${c ? '' : 'no'}" data-d="${L},${k}" ${c ? '' : 'disabled'}><span ${f.hue && c ? `style="filter:hue-rotate(${f.hue}deg)"` : ''}>${f.ic}</span><small>${c ? f.name : '???'}</small>${c ? `<em>×${c}</em>` : ''}</button>`; }).join('')}</div></div>`).join('')}`;
    const g = $('#dxGet'); if (g) g.onclick = () => { p.bamboo += nx[1]; j.dxr = got + 1; save(); confetti(60); SND.win(); toast(`🎁 +${nx[1]} lá tre!`); go('adventure', { tab: 'dex' }); };
    el.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { const [L, k] = b.dataset.d.split(',').map(Number), f = foe(L, k); $('#dxI').innerHTML = `<div class="dx-i"><span class="foe-ic" ${f.hue ? `style="filter:hue-rotate(${f.hue}deg)"` : ''}>${f.ic}</span><div><b>${f.name}</b><small>${LANDS[L].icon} ${LANDS[L].name} · ❤️ ${f.hp} · ⚔️ ${f.atk}</small>${f.tr.map(trickHTML).join('')}</div></div>`; $('#dxI').scrollIntoView({ block: 'center', behavior: 'smooth' }); });
  }

  /* ---- Tháp thử thách: mở khi qua cả 8 vùng, càng lên càng khó, cứ 5 tầng có một mốc ---- */
  const towerOpen = p => DB.freePlay || Object.keys(J(p).g).some(g => LANDS.slice(0, BASE).every((_, L) => J(p).g[g][sid(L, NS - 1)] > 0));
  function towerFoe(n) {
    const Z = zoneOf(n), i = (n - 1) % 10 + 1, m = i === 10 ? Z.boss : i === 5 ? Z.mid : Z.mon[(n * 3 + Math.floor(n / 10)) % 4], big = i === 10 ? 1.55 : i === 5 ? 1.3 : 1;
    return soft({ ic: m[0], name: m[1], tr: m.slice(2), boss: i === 10, hue: 0, L: 0, zone: Z, hp: Math.round((190 + n * 13 + n * n * .16) * big), atk: Math.round((34 + n * 2.6 + n * n * .06) * (big > 1 ? 1.1 : 1)) });
  }
  const zoneNo = n => Math.floor((n - 1) / 10), zoneOf = n => ZONES[zoneNo(n) % ZONES.length];
  const zoneName = n => { const r = Math.floor(zoneNo(n) / ZONES.length); return zoneOf(n).name + (r ? ` (vòng ${r + 1})` : ''); };
  /* loại tầng trong khu: 2, 7 nghỉ chọn phép; 3 kho báu; 8 đố nhanh; còn lại đánh quái */
  const floorKind = n => ({ 2: 'rest', 7: 'rest', 3: 'chest', 8: 'quick' })[(n - 1) % 10 + 1] || 'fight';
  const KIND = { rest: ['⛺', 'Tầng nghỉ: chọn 1 phép giúp'], chest: ['🎁', 'Kho báu: 3 rương, 3 câu khó'], quick: ['⏱️', 'Đố nhanh: 5 câu, mỗi câu 25 giây'] };
  const blTxt = bl => Object.entries(bl || {}).filter(x => x[1] > 0).map(([k, c]) => { const b = BLESS.find(x => x[0] === k); return b ? `<span class="fx" title="${b[3]}">${b[1]} ${b[2]}${c > 1 ? ' ×' + c : ''}</span>` : ''; }).join('');
  /* lượt leo đang dở: j.twr = {t: giờ ghi, n, hp, used, bl, in: đang ở trong tầng} hoặc {t, off: 1}. Nghỉ rồi leo tiếp không tốn vé.
     Thoát khi đang đánh: mất 1/3 máu và đánh lại tầng đó; thoát giữa kho báu / đố nhanh: coi như đã qua tầng, không có quà. */
  const keepRun = (p, T, inside) => { J(p).twr = T ? Object.assign({ t: Date.now(), n: T.n, hp: T.hp || 0, used: T.used || {}, bl: Object.assign({}, T.bl) }, inside ? { in: 1 } : {}) : { t: Date.now(), off: 1 }; };
  function runOf(p) {
    const r = J(p).twr; if (!r || r.off) return null; const T = { n: r.n, hp: r.hp, used: Object.assign({}, r.used), bl: Object.assign({}, r.bl) }, k = floorKind(r.n);
    if (r.in) { if (k === 'fight') T.hp = Math.max(1, Math.round((r.hp || bless(stats(p), T.bl).hp) * 2 / 3)); else if (k !== 'rest') T.n++; }
    return Object.assign(T, { hurt: !!r.in && k === 'fight' });
  }
  /** vào tầng n của Tháp (T = {n, hp, used, bl}) */
  function goTower(p, T) {
    const next = floorKind(T.n) === 'fight' && towerMaker(p.grade, T.n); if (next === null) return toast('Lớp này chưa có câu hỏi');
    keepRun(p, T, 1); save();
    if (!next) return go('towerroom', { tw: T });
    go('advfight', { tw: T, next });
  }
  /** ghi nhận qua tầng n: trả về [kỉ lục mới?, dòng thưởng] */
  function passFloor(p, n, bl, base) {
    const j = J(p), t = j.tw = j.tw || { best: 0 }, rec = n > t.best, out = [], leaf = Math.round((rec ? Math.min(40, 6 + n) : 2) * (bl && bl.leaf ? 1.5 : 1) + (base || 0));
    p.bamboo += leaf; out.push(`🎋 +${leaf} lá tre`);
    if (rec) { t.best = n; out.push(`🏅 Kỉ lục mới: tầng ${n}`); if (n % 5 === 0) out.push(`🚩 Mốc mới: lần sau leo từ tầng ${n + 1}`); if (n % 10 === 0) { out.push(`${zoneOf(n).icon} Huy hiệu khu ${zoneName(n)}`); if (window.ISLAND) { const s = ISLAND.I(p); s.inv.kc = (s.inv.kc || 0) + 2; out.push('💎 +2 khối kim cương cho Đảo Gấu'); } } }
    return [rec, out];
  }
  /* các tầng không đánh quái */
  SCREENS.towerroom = (v, A) => {
    const p = me(), T = A.tw, n = T.n, Z = zoneOf(n), kind = floorKind(n), st = bless(stats(p), T.bl), bl = T.bl = T.bl || {}; if (!T.hp) T.hp = st.hp;
    const frame = (h, act = '') => { v.innerHTML = `${topbar(`🗼 Tầng ${n} · ${Z.icon} ${zoneName(n)}`)}<div class="card tw-room" style="background:${Z.bg}"><div class="tw-deco">${Z.sc[1].map(x => `<i>${x}</i>`).join('')}</div><h2>${KIND[kind][0]} ${KIND[kind][1]}</h2><p class="center">❤️ ${T.hp}/${st.hp} ${blTxt(bl)}</p><div id="twB">${h}</div><div class="actions">${act}</div></div>`; const u = $('#up'); if (u) u.onclick = up; };
    const up = () => goTower(p, { n: n + 1, hp: T.hp, used: T.used, bl });
    const upBtn = `<button class="btn" id="up">⬆️ Lên tầng ${n + 1}</button><button class="btn ghost" onclick="go('adventure',{tab:'tower'})">⏸️ Nghỉ, lần sau leo tiếp</button>`;
    const pay = extra => { const [rec, out] = passFloor(p, n, bl, extra); keepRun(p, { n: n + 1, hp: T.hp, used: T.used, bl }); save(); if (rec) SND.win(); return `<div class="rewards">${out.map(r => `<span class="rw">${r}</span>`).join('')}</div>`; };
    if (kind === 'rest') {
      const opts = sample(BLESS.filter(b => b[4] || !bl[b[0]]).filter(b => b[0] !== 'heal' || T.hp < st.hp * .9), 3);
      frame(`<div class="bless">${opts.map(b => `<button data-b="${b[0]}"><span>${b[1]}</span><b>${b[2]}</b><small>${b[3]}</small></button>`).join('')}</div>`);
      v.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { const k = b.dataset.b, B = BLESS.find(x => x[0] === k); if (k === 'heal') T.hp = st.hp; else bl[k] = (bl[k] || 0) + 1; SND.ok(); frame(`<p class="center tw-got">${B[1]} Con đã chọn <b>${B[2]}</b>: ${B[3]}.</p>${pay()}`, upBtn); });
      return;
    }
    // kho báu và đố nhanh: hỏi N câu, sai không mất máu
    const quick = kind === 'quick', N = quick ? 5 : 3, SEC = 25, hard = hardMaker(p.grade), mk = towerMaker(p.grade, n); let i = 0, right = 0, sub = {}, tick, gifts = [];
    const ask = () => {
      let q = null; for (let t = 0; t < 12 && (!q || quick && (q.pass || q.say)); t++) q = (!quick && hard()) || mk && mk(); if (!q || i >= N) return done();
      let lock = false;
      frame(`<p class="center">Câu ${i + 1}/${N} · ${quick ? `đúng <b>${right}</b>` : `rương đã mở: ${gifts.join(' ') || 'chưa có'}`}</p>${quick ? '<div class="pbar"><i id="tbar" style="width:100%"></i></div>' : ''}<div class="card">${qBody(q)}</div>${answerView(q)}`);
      v.querySelectorAll('.ch').forEach(b => b.onclick = () => ans(+b.dataset.i));
      if (quick) { const t0 = Date.now(); tick = every(() => { const el = (Date.now() - t0) / 1000, b = $('#tbar'); if (b) b.style.width = Math.max(0, 100 - el / SEC * 100) + '%'; if (el >= SEC) ans(-1); }, 200); }
      function ans(k) {
        if (lock) return; lock = true; clearInterval(tick); i++; const ok = k === q.a; let gift = '';
        v.querySelectorAll('.ch').forEach((b, x) => { b.disabled = true; b.classList.add(x === q.a ? 'ok' : x === k ? 'no' : 'dim'); });
        if (ok) { right++; sub[q._s] = (sub[q._s] || 0) + 1; SND.ok(); if (!quick) gift = openBox(); } else { SND.no(); addShadow(p, q); }
        const fb = $('#fb'); fb.className = 'feedback show ' + (ok ? 'good' : 'bad');
        fb.innerHTML = `<div class="in"><div class="msg"><b>${ok ? pick(PRAISE) + gift : k < 0 ? '⏰ Hết giờ!' : quick ? 'Chưa đúng!' : '🔒 Chưa đúng, rương này không mở được!'}</b><span>${ok ? '' : `Đáp án đúng: <u>${q.ch[q.a]}</u>. `}${q.ex || ''}</span></div><button class="btn ${ok ? '' : 'red'}" id="goOn">${i >= N ? 'Xong' : 'Tiếp →'}</button></div>`;
        $('#goOn').onclick = () => { fb.className = 'feedback'; i >= N ? done() : ask(); };
      }
    };
    const openBox = () => {
      const r = Math.random(); let g;
      if (r < .4) { const l = 10 + Math.min(30, n); p.bamboo += l; g = `🎋 ${l} lá tre`; } else if (r < .65) { const h = Math.round(st.hp * .3); T.hp = Math.min(st.hp, T.hp + h); g = `💖 hồi ${h} máu`; }
      else if (r < .85 && window.ISLAND) { const s = ISLAND.I(p); s.inv.vang = (s.inv.vang || 0) + 1; g = '🧱 1 khối Vàng cho Đảo Gấu'; } else { const b = pick(BLESS.filter(x => x[0] !== 'heal' && (x[4] || !bl[x[0]]))); bl[b[0]] = (bl[b[0]] || 0) + 1; g = `${b[1]} phép ${b[2]}`; }
      gifts.push(g.split(' ')[0]); return ` Rương có ${g}!`;
    };
    const done = () => {
      let t = ''; if (quick) { const h = Math.round(st.hp * .08 * right); T.hp = Math.min(st.hp, T.hp + h); t = `Đúng ${right}/${N} câu: hồi ${h} máu, thêm ${right * 3} lá tre.`; } else t = `Mở được ${right}/${N} rương.`;
      const xp = xpFor(p, sub, right * 8 + 5); frame(`<p class="center tw-got">${t}</p>${pay(quick ? right * 3 : 0)}<div class="rewards">${xp.map(r => `<span class="rw">${r}</span>`).join('')}</div>`, upBtn);
    };
    ask();
  };
  /** phép giúp cộng vào chỉ số của Gấu trong lượt leo */
  function bless(st, bl) { if (bl) { st.atk = Math.round(st.atk * (1 + .2 * (bl.atk || 0))); st.pet.def = Math.min(.65, st.pet.def + .15 * (bl.def || 0)); st.pet.heal += 4 * (bl.leech || 0); st.pet.crit = Math.min(.8, st.pet.crit + .15 * (bl.crit || 0)); } return st; }
  /** cộng XP Hành trình; học nhiều trong ngày thì giảm một nửa */
  function xpFor(p, sub, xp) {
    if (!window.HERO) return []; const h = HERO.H(p); h.day.runs++; if (h.day.runs > HERO.TIRED_AFTER) xp /= 2;
    const map = { toan: 'tt', tv: 'nt', van: 'nt', en: 'nn' }, subs = Object.entries(sub).filter(x => map[x[0]]);
    subs.slice(1).forEach(([s, n]) => h.st[map[s]] += n);
    return HERO.gain(p, xp, subs.length ? map[subs[0][0]] : null, subs.length ? subs[0][1] : 0, n => { n.n.adv = (n.n.adv || 0) + 1; });
  }
  const twStart = best => Math.floor(best / 5) * 5 + 1;
  function towerMaker(g, n) { const M = LANDS.map((_, L) => questionMaker(g, L, NS - 1)).filter(Boolean); return M.length ? mixHard(() => pick(M)(), g, Math.min(.7, .25 + n * .02)) : null; }
  function towerView(el, p) {
    const j = J(p), best = (j.tw || {}).best || 0, open = towerOpen(p), s = twStart(best), R = runOf(p);
    if (!open) { el.innerHTML = `<div class="card center"><div class="foe-ic big">🗼</div><h3>🔒 Tháp Thử Thách</h3><p>Tìm đủ 8 trang của Cuốn Sách Trí Tuệ (hạ Boss cả 8 vùng) thì cửa tháp mở ra.</p><p class="muted">Con đã có ${Math.min(BASE, landsDone(p))}/${BASE} trang.</p></div>`; return; }
    const rows = DB.profiles.map(x => ({ x, b: ((x.journey || {}).tw || {}).best || 0 })).sort((a, b) => b.b - a.b);
    el.innerHTML = `<div class="card tw-card"><h3>🗼 Tháp Thử Thách · ${zoneOf(s).icon} Khu ${zoneName(s)}</h3><div class="tw">${[4, 3, 2, 1, 0].map(i => { const n = s + i, K = KIND[floorKind(n)], f = K ? { ic: K[0], name: K[1].split(':')[0] } : towerFoe(n); return `<div class="tw-f ${n <= best ? 'done' : ''} ${i === 0 ? 'now' : ''}"><b>Tầng ${n}</b><span>${f.ic}</span><small>${f.boss ? '👑 ' : ''}${f.name}</small></div>`; }).join('')}</div>
      <p class="center">Cao nhất: <b>tầng ${best}</b></p>${R ? `<div class="center tw-run"><p>⏸️ Con đang nghỉ trước <b>tầng ${R.n}</b>${R.hp ? ` · ❤️ ${R.hp}` : ''}${R.hurt ? ' (rút khỏi trận nên mất 1/3 máu)' : ''} ${blTxt(R.bl)}</p><button class="btn big" id="twOn">▶️ Leo tiếp tầng ${R.n} (không tốn vé)</button></div>` : ''}<div class="center"><button class="btn ${R ? 'ghost' : 'big'}" id="twGo">⬆️ Leo ${R ? 'lượt mới ' : ''}từ tầng ${s} (1 🎟️)</button></div>
      <div class="tw-z">${ZONES.map((z, i) => `<span class="${best >= i * 10 + 10 ? '' : 'no'}">${best >= i * 10 + 10 ? z.icon : '🔒'} ${z.name} · tầng ${i * 10 + 10}</span>`).join('')}</div></div>
      <div class="card"><h3>📜 Luật leo tháp</h3><ul class="rules"><li>Một vé leo được <b>nhiều tầng</b>, tới khi Gấu hết máu. Mệt thì bấm <b>Nghỉ</b>, lần sau leo tiếp không tốn vé.</li><li>Lên một tầng được hồi 25% máu. Kỹ năng chỉ dùng lại được sau mỗi mốc 5 tầng.</li><li>⛺ Tầng nghỉ được chọn 1 trong 3 phép giúp, có tác dụng tới hết lượt leo. 🎁 Tầng kho báu mở rương bằng câu khó. ⏱️ Tầng đố nhanh trả lời đúng thì được hồi máu.</li><li>Cứ 10 tầng là một khu mới, có quái và trùm riêng. Hạ trùm khu được huy hiệu.</li><li>Cứ qua tầng 5, 10, 15… là có mốc: lần sau bắt đầu từ mốc đó.</li><li>Tầng cao có nhiều câu khó hơn. Phá kỉ lục thì được nhiều lá tre.</li></ul></div>
      ${rows.length > 1 ? `<div class="card"><h3>🏁 Ai leo cao nhất nhà?</h3><div class="rank-tbl">${rows.map((r, i) => `<div class="rk ${r.x.id === p.id ? 'me' : ''}"><span class="rk-n">${['🥇', '🥈', '🥉'][i] || i + 1}</span><div class="rk-who"><b>${esc(r.x.name)}</b><small>Lớp ${r.x.grade}</small></div><div class="rk-st"><span>🗼 Tầng <b>${r.b}</b></span></div></div>`).join('')}</div></div>` : ''}`;
    if (R) $('#twOn').onclick = () => { delete R.hurt; goTower(p, R); };
    $('#twGo').onclick = () => { if (R && !confirm(`Bỏ lượt đang leo dở ở tầng ${R.n} để leo lượt mới?`)) return; if (!towerMaker(p.grade, s)) return toast('Lớp này chưa có câu hỏi'); if (!useTicket(p, 'leo tháp')) return; goTower(p, { n: s, bl: {} }); };
  }

  function bagView(el, p) {
    const j = J(p), slots = [['w', '⚔️ Vũ khí'], ['a', '🛡️ Áo giáp'], ['p', '🐾 Thú cưng']], px = id => (j.px || {})[id] || 0;
    const petBar = n => { const k = petLv(n), nx = PET_LV[k + 1]; return `<small class="pet-lv">${'⭐'.repeat(k + 1)} ${PET_LV[k][1]}</small>${nx ? `<div class="mini-bar"><i style="width:${(n - PET_LV[k][0]) / (nx[0] - PET_LV[k][0]) * 100}%"></i></div><small>còn ${nx[0] - n} câu đúng nữa thì lớn</small>` : '<small>Đã lớn hết cỡ!</small>'}`; };
    el.innerHTML = slots.map(([s, name]) => `<div class="card"><h3>${name}</h3>${s === 'p' ? '<p class="muted">Thú cưng con đang mang theo sẽ lớn lên mỗi khi con trả lời đúng trong bài học, đề thi và Luyện thi.</p>' : ''}<div class="gear-grid">${GEAR.filter(g => g[1] === s && g[5] >= 0 || g[1] === s && j.bag.includes(g[0])).map(g => {
      const have = j.bag.includes(g[0]), on = j.eq[s] === g[0], n = upOf(j, g[0]);
      return `<button class="gear ${have ? '' : 'lock'} ${on ? 'on' : ''}" data-id="${g[0]}" ${have ? '' : 'disabled'}><span>${have ? g[2] : '❔'}</span><b>${have ? gearName(g, n) : '???'}</b><small>${have ? (s === 'p' ? petTxt(g[0], px(g[0])) : gearTxt(g, n)) : `Rơi ở vùng ${g[5] + 1}`}</small>${have && s === 'p' ? petBar(px(g[0])) : ''}${on ? '<em>Đang dùng</em>' : ''}</button>`;
    }).join('')}</div></div>`).join('') + `<p class="muted center-col">Trang bị rơi ra khi đánh quái (Boss chắc chắn rơi đồ). Vùng càng xa, đồ càng mạnh. Ghé 🏪 Cửa hàng để mua đồ hoặc nâng cấp bằng lá tre.</p>`;
    el.querySelectorAll('.gear:not(.lock)').forEach(b => b.onclick = () => {
      const g = gear(b.dataset.id); j.eq[g[1]] = j.eq[g[1]] === g[0] && g[1] === 'p' ? '' : g[0]; save(); SND.tap(); go('adventure', { tab: 'bag' });
    });
  }

  function shopView(el, p) {
    const j = J(p), reach = Math.min(NL - 1, landsDone(p));
    const mine = GEAR.filter(g => g[1] !== 'p' && j.bag.includes(g[0])).sort((a, b) => (j.eq[b[1]] === b[0]) - (j.eq[a[1]] === a[0]) || b[5] - a[5]);
    const sell = GEAR.filter(g => g[5] >= 0 && g[5] <= reach && !j.bag.includes(g[0]));
    el.innerHTML = `<div class="card"><h3>🔨 Lò rèn: nâng cấp đồ <small class="muted">🎋 ${p.bamboo}</small></h3>
      <p class="muted">Mỗi lần nâng: vũ khí +${UP_ATK} sức đánh, áo giáp +${UP_HP} máu. Tối đa +${UP_MAX}.</p>
      <div class="gear-grid">${mine.map(g => { const n = upOf(j, g[0]), on = j.eq[g[1]] === g[0];
        return `<div class="gear ${on ? 'on' : ''}"><span>${g[2]}</span><b>${gearName(g, n)}</b><small>${gearTxt(g, n)}</small>${on ? '<em>Đang dùng</em>' : ''}
          ${n < UP_MAX ? `<button class="btn sm" data-up="${g[0]}">⬆️ 🎋 ${upCost(g, n)}</button>` : '<small><b>⭐ Tối đa</b></small>'}</div>`; }).join('')}</div></div>
      <div class="card"><h3>🏪 Cửa hàng trang bị</h3><p class="muted">Bán đồ của những vùng con đã tới (vùng 1 đến ${reach + 1}). Qua thêm vùng để cửa hàng có đồ mạnh hơn.</p>
      <div class="gear-grid">${sell.length ? sell.map(g => `<div class="gear"><span>${g[2]}</span><b>${g[3]}</b><small>${gearTxt(g)}</small><button class="btn sm" data-buy="${g[0]}">Mua 🎋 ${buyCost(g)}</button></div>`).join('') : '<p class="muted">Con đã có hết đồ ở đây rồi!</p>'}</div></div>`;
    el.querySelectorAll('[data-up]').forEach(b => b.onclick = () => {
      const g = gear(b.dataset.up), n = upOf(j, g[0]), c = upCost(g, n);
      if (p.bamboo < c) return toast(`Còn thiếu ${c - p.bamboo} lá tre. Học thêm bài nhé! 🎋`);
      p.bamboo -= c; j.up = j.up || {}; j.up[g[0]] = n + 1; save(); SND.win(); toast(`🔨 ${gearName(g, n + 1)}!`); go('adventure', { tab: 'shop' });
    });
    el.querySelectorAll('[data-buy]').forEach(b => b.onclick = () => {
      const g = gear(b.dataset.buy), c = buyCost(g);
      if (p.bamboo < c) return toast(`Còn thiếu ${c - p.bamboo} lá tre. Học thêm bài nhé! 🎋`);
      p.bamboo -= c; j.bag.push(g[0]); const cur = gear(j.eq[g[1]]);
      if (g[1] === 'p' ? !j.eq.p : !cur || g[4] > cur[4]) j.eq[g[1]] = g[0];
      save(); confetti(40); SND.win(); toast(`Đã mua ${g[2]} ${g[3]}!`); go('adventure', { tab: 'shop' });
    });
  }

  /* thi đua Boss tuần giữa các bé trong nhà: ai gây được nhiều phần trăm máu Boss hơn */
  function raceCard(p) {
    if (DB.profiles.length < 2) return '<div class="card"><h3>🏁 Thi đua Boss tuần</h3><p class="muted">Thêm hồ sơ của anh chị em để cùng thi đua hạ Boss nhé!</p></div>';
    const medal = ['🥇', '🥈', '🥉'];
    const rows = DB.profiles.map(x => { const W = wb(x); return { x, W, pc: Math.min(100, Math.round(W.dmg / W.hp * 100)) }; })
      .sort((a, b) => (b.W.won - a.W.won) || b.pc - a.pc || a.W.tries - b.W.tries);
    return `<div class="card"><h3>🏁 Thi đua Boss tuần</h3><p class="muted">Ai gây được nhiều phần trăm máu Boss nhất tuần này? (Mỗi bé có Boss riêng theo sức đánh.)</p>
      <div class="rank-tbl">${rows.map((r, i) => `<div class="rk ${r.x.id === p.id ? 'me' : ''}"><span class="rk-n">${medal[i] || i + 1}</span><div class="rk-who"><b>${esc(r.x.name)}</b><small>Lớp ${r.x.grade} · ${r.W.tries} lượt</small></div>
        <div class="rk-st" style="flex:1"><div class="hp wb-hp" style="margin:0"><i style="width:${r.pc}%"></i></div><span>${r.W.won ? '🏆 Đã hạ Boss' : r.pc + '% máu Boss'}</span></div></div>`).join('')}</div></div>`;
  }

  function bossView(el, p) {
    const j = J(p), W = wb(p), left = Math.max(0, W.hp - W.dmg), today = todayStr(), can = !W.won && (W.day !== today || DB.freePlay);
    const dow = (new Date().getDay() + 6) % 7, daysLeft = 7 - dow;
    el.innerHTML = `<div class="card wb-card" style="background:${W.bg}"><h3>🔥 Boss tuần: ${W.name}</h3>
      <div class="wb-boss ${W.won ? 'dead' : ''}">${W.ic}</div>
      <div class="hp wb-hp"><i style="width:${left / W.hp * 100}%"></i></div><p class="center"><b>❤️ ${fmt(left)}/${fmt(W.hp)}</b> · đã đánh ${W.tries} lượt · còn ${daysLeft} ngày</p>
      ${W.won ? `<p class="center"><b>🏆 Con đã hạ ${W.name}! Tuần sau sẽ có Boss mới.</b></p>`
        : can ? `<div class="center"><button class="btn big" id="wbGo">⚔️ Đánh Boss (${WB_Q} câu)</button></div>`
        : '<p class="center">✅ Hôm nay đánh rồi. Mai quay lại đánh tiếp nhé!</p>'}
      </div>
      <div class="card"><h3>📜 Luật Boss tuần</h3><ul class="rules"><li>Mỗi tuần (thứ Hai đến Chủ nhật) có một Boss rất to. Mỗi ngày đánh <b>1 lượt, ${WB_Q} câu</b>.</li>
        <li>Câu đúng thì Boss mất máu. Máu Boss <b>không hồi lại</b>: cộng dồn sát thương cả tuần.</li>
        <li>Hạ Boss trong tuần: <b>+${WB_LEAF} lá tre</b>, 2 khối kim cương cho Đảo Gấu và 1 huy chương Boss (mở mũ Sừng Boss ở Tủ đồ).</li>
        <li>Nâng cấp đồ ở 🏪 Cửa hàng để đánh mạnh hơn.</li></ul>
        <p class="muted">Đã hạ ${j.wkWins || 0} Boss tuần.</p></div>${raceCard(p)}`;
    const b = $('#wbGo'); if (b) b.onclick = () => {
      const next = questionMaker(p.grade, Math.min(NL - 1, landsDone(p)), NS - 1); if (!next) return toast('Lớp này chưa có câu hỏi');
      const st = stats(p);
      go('advfight', { wb: { ic: W.ic, name: W.name, hp: W.hp, left, atk: Math.max(8, Math.round(st.hp / 6)), boss: true, hue: 0, land: { icon: '', bg: W.bg } }, next });
    };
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
  const hardFoe = (f, hard) => hard ? Object.assign(f, { hp: Math.round(f.hp * 1.5), atk: Math.round(f.atk * 1.7), hard: true }) : f;
  function startBattle(L, k, hard) {
    const p = me(); if (!unlocked(p, L, k)) return;
    let next = questionMaker(p.grade, L, k); if (!next) return toast('Lớp này chưa có câu hỏi cho vùng này');
    if (!useTicket(p, 'đánh quái')) return;
    if (hard) next = mixHard(next, p.grade, .5);
    go('advfight', { L, k, hard: !!hard, next });
  }
  SCREENS.advfight = (v, A) => {
    const p = me(), j = J(p), TW = A.tw, st = bless(stats(p), TW && TW.bl), f = A.wb ? Object.assign({ tr: ['charge'] }, A.wb) : TW ? towerFoe(TW.n) : hardFoe(foe(A.L, A.k), A.hard), lv = st.lv;
    const LI = A.wb ? null : TW ? f.L : A.L, land = A.wb ? A.wb.land : TW ? f.zone : LANDS[LI], sc = TW ? f.zone.sc : LI == null ? [['⚡', '☁️', '🔥'], ['🪨', '🔥', '🪨', '🔥'], '#9e9e9e'] : SCENE[LI];
    const F = { me: TW && TW.hp ? TW.hp : st.hp, foe: A.wb ? A.wb.left : f.hp, right: 0, wrong: 0, used: Object.assign({}, TW && TW.used), bolt: false, shield: false, q: null, lock: false, sub: {},
      t0: Date.now(), n: 0, streak: 0, top: 0, ph: 0, armor: 0, poison: false, frozen: false, charge: false, guard: 0, called: false, sh: 0, fixed: 0 };
    const tr = () => f.tr[F.ph], enter = () => { F.armor = tr() === 'armor' ? 2 : 0; F.n0 = F.n; };
    enter();
    const skillBtns = () => SKILLS.filter(s => lv >= s[3]).map(([id, ic, name]) => `<button class="btn sm ${F.used[id] ? 'ghost' : ''} ${(id === 'bolt' && F.bolt) || (id === 'shield' && F.shield) ? 'glow' : ''}" data-sk="${id}" ${F.used[id] || F.frozen ? 'disabled' : ''} title="${name}">${F.frozen && !F.used[id] ? '❄️' : ic} ${name}</button>`).join('');
    const bar = (n, m) => `<div class="hp"><i style="width:${Math.max(0, n / m * 100)}%"></i></div>`;
    const status = () => `${F.streak >= 2 ? `<span class="fx hot">🔥 Chuỗi ${F.streak} · đánh +${Math.min(5, F.streak - 1) * 10}%</span>` : ''}${F.poison ? '<span class="fx bad">☠️ Trúng độc</span>' : ''}${F.frozen ? '<span class="fx bad">❄️ Kỹ năng đóng băng</span>' : ''}${F.charge ? '<span class="fx warn">⚡ Quái đang tụ lực!</span>' : ''}`;
    const foeSt = () => `<span class="fx" title="${TRICK[tr()][2]}">${TRICK[tr()][0]} ${TRICK[tr()][1]}</span>${F.armor > 0 ? `<span class="fx warn">🛡️ ${F.armor === 2 ? 'Giáp còn nguyên' : 'Giáp nứt rồi!'}</span>` : ''}${F.guard > 0 ? `<span class="fx warn">👥 Bạn đỡ đòn: ${F.guard}</span>` : ''}`;
    const title = () => A.wb ? `🔥 BOSS TUẦN · Câu ${F.right + F.wrong + 1}/${WB_Q}` : TW ? `🗼 Tầng ${TW.n}` : f.boss ? '👑 BOSS' : `Chặng ${A.k + 1}${A.hard ? ' 🔥' : ''}`;
    let tick = 0;
    function nextQ() {
      if (F.echo) { const q = F.echo; F.echo = null; const ch = shuf(q.ch.slice()); return Object.assign({}, q, { ch, a: ch.indexOf(q.ch[q.a]), _echo: true, _sh: null }); }
      const old = shadows(p).filter(x => x.t < F.t0);
      if (F.n > 1 && F.sh < 2 && old.length && Math.random() < .5) { F.sh++; return fromShadow(old[0]); }
      return A.next();
    }
    function render() {
      if (A.wb && F.right + F.wrong >= WB_Q) return finish();
      F.n++; const q = F.q = nextQ(); F.lock = false;
      if (!q) return finish();
      F.charge = tr() === 'charge' && (F.n - F.n0) % 3 === 0;
      const ink = tr() === 'ink' && (F.n - F.n0) % 2 === 0, clock = tr() === 'clock' ? (q.pass ? 120 : 50) : 0; clearInterval(tick);
      v.innerHTML = `<div class="qtop"><button class="round" id="flee" aria-label="Rút lui">✕</button><div class="cnt">${land.icon} ${title()} · ${f.name}</div></div>
        <div class="arena-field adv-field ${F.charge ? 'charging' : ''}" style="background:${land.bg};--gr:${sc[2]}">
          <div class="sky">${sc[0].map((x, i) => `<i style="left:${12 + i * 32}%;top:${6 + i % 2 * 16}%;animation-delay:-${i * 3}s">${x}</i>`).join('')}</div><div class="grd">${sc[1].map((x, i) => `<i style="left:${4 + i * 30}%">${x}</i>`).join('')}</div>
          <div class="fighter mine">${bar(F.me, st.hp)}<small>❤️ ${F.me}/${st.hp}</small><span class="f-wrap">${panda(96, 'f-me')}<em class="wp">${(gear(j.eq.w) || [])[2] || ''}</em>${j.eq.p ? `<em class="pt pl${petLv((j.px || {})[j.eq.p] || 0)}">${gear(j.eq.p)[2]}</em>` : ''}</span><b>${esc(p.name)}</b></div>
          <div class="vs">${F.streak >= 2 ? `🔥${F.streak}` : 'VS'}</div>
          <div class="fighter bot">${bar(F.foe, f.hp)}<small>❤️ ${F.foe}/${f.hp}</small><span class="foe-ic f-bot ${f.boss ? 'big' : ''} ${F.n === 1 ? 'enter' : 'idle'}" ${f.hue ? `style="filter:hue-rotate(${f.hue}deg)"` : ''}>${f.ic}</span><b>${f.name}</b></div></div>
        <div class="fx-row"><div id="fxMe">${status()}</div><div id="fxFoe">${foeSt()}</div></div>
        ${F.n === 1 ? `<p class="center fx-tip">${TRICK[tr()][0]} <b>${TRICK[tr()][1]}:</b> ${TRICK[tr()][2]}</p>` : ''}
        <div class="tools adv-skills">${skillBtns()}</div>
        ${TW && TW.bl ? `<div class="fx-row"><div>${blTxt(TW.bl)}</div></div>` : ''}${clock ? '<div class="pbar"><i id="tbar" style="width:100%"></i></div>' : ''}
        <div class="card ${q._sh ? 'sh-card' : ''}">${q._echo ? '<div class="sh-tag">🔁 Tiếng vọng! Câu vừa sai quay lại, lần này làm đúng nhé.</div>' : ''}${q._sh ? '<div class="sh-tag">👻 Quái bóng! Lần trước con làm sai câu này. Làm đúng để xua nó đi.</div>' : ''}${qBody(q)}</div>${answerView(q)}`;
      const ch = v.querySelector('.choices');
      if (ink && ch) { ch.classList.add('inked'); after(() => ch.classList.remove('inked'), 3000); }
      if (tr() === 'swap' && ch) after(() => { if (F.lock || F.q !== q) return; const bs = [...ch.children], ls = bs.map(b => b.firstElementChild && b.firstElementChild.textContent); ch.classList.add('swapping'); after(() => { shuf(bs.slice()).forEach((b, x) => { ch.appendChild(b); if (b.firstElementChild) b.firstElementChild.textContent = ls[x]; }); ch.classList.remove('swapping'); }, 350); }, q.pass ? 9000 : 4000);
      if (clock) { const t0 = Date.now(); tick = every(() => { const el = (Date.now() - t0) / 1000, b = $('#tbar'); if (b) { b.style.width = Math.max(0, 100 - el / clock * 100) + '%'; b.style.background = el > clock * .7 ? '#ef5350' : ''; } if (el >= clock) answer(-1); }, 250); }
      $('#flee').onclick = () => { if (A.wb) { if (confirm('Dừng lượt đánh Boss? Sát thương đã gây vẫn được tính.')) finish(); return; } if (confirm(TW ? 'Rút khỏi trận này? Lần sau vẫn leo tiếp được, nhưng Gấu mất 1/3 máu.' : 'Rút lui khỏi trận này?')) go('adventure', TW ? { tab: 'tower' } : { land: A.L }); };
      v.querySelectorAll('.ch').forEach(b => b.onclick = () => answer(+b.dataset.i));
      v.querySelectorAll('[data-sk]').forEach(b => b.onclick = () => skill(b.dataset.sk));
    }
    function float(sel, txt, cls) {
      const el = v.querySelector(sel), box = el && el.closest('.fighter'); if (!box) return;
      const d = document.createElement('span'); d.className = 'dmg ' + (cls || ''); d.textContent = txt; box.appendChild(d); setTimeout(() => d.remove(), 1100);
    }
    function refresh() {
      const m = v.querySelector('.mine'), b = v.querySelector('.bot');
      if (m) { m.querySelector('.hp i').style.width = Math.max(0, F.me / st.hp * 100) + '%'; m.querySelector('small').textContent = `❤️ ${F.me}/${st.hp}`; }
      if (b) { b.querySelector('.hp i').style.width = Math.max(0, F.foe / f.hp * 100) + '%'; b.querySelector('small').textContent = `❤️ ${F.foe}/${f.hp}`; }
      const sk = v.querySelector('.adv-skills'); if (sk) { sk.innerHTML = skillBtns(); sk.querySelectorAll('[data-sk]').forEach(b => b.onclick = () => skill(b.dataset.sk)); }
      const a = v.querySelector('#fxMe'), c = v.querySelector('#fxFoe'); if (a) a.innerHTML = status(); if (c) c.innerHTML = foeSt();
    }
    function anim(side, big) {
      const foeHit = side === 'foe', t = v.querySelector(foeHit ? '.f-bot' : '.f-me'), a = v.querySelector(foeHit ? '.f-me' : '.f-bot'), fd = v.querySelector('.adv-field');
      [t, a].forEach(x => x && x.classList.remove('hurt', 'atk', 'idle', 'enter')); void (t && t.offsetWidth); t?.classList.add('hurt'); a?.classList.add('atk');
      if (!fd || !fd.appendChild) return;
      const s = document.createElement('span'); s.className = 'shot ' + (foeHit ? 'to-r' : 'to-l') + (big ? ' big' : ''); s.textContent = foeHit ? (gear(j.eq.w) || [])[2] || '🎋' : TRICK[tr()][0]; fd.appendChild(s); setTimeout(() => s.remove(), 600);
      if (big) { fd.classList.remove('quake'); void fd.offsetWidth; fd.classList.add('quake'); }
    }
    /** quái mất máu (bạn đỡ đòn trước); trả về lời báo nếu Boss đổi chiêu hoặc gọi bạn */
    function hitFoe(d) {
      let note = '';
      if (F.guard > 0) { const g = Math.min(F.guard, d); F.guard -= g; d -= g; note += F.guard > 0 ? ` 👥 Bạn của quái đỡ mất ${g}.` : ' 👥 Bạn của quái chạy mất rồi!'; }
      F.foe = Math.max(0, F.foe - d);
      if (F.foe > 0 && F.foe <= f.hp / 2) {
        if (f.tr.length > 1 && F.ph === 0) { F.ph = 1; enter(); note += ` <b>⚠️ ${f.name} đổi chiêu: ${TRICK[tr()][0]} ${TRICK[tr()][1]}!</b> ${TRICK[tr()][2]}`; }
        if (tr() === 'summon' && !F.called) { F.called = true; F.guard = Math.round(f.hp * .15); note += ' 👥 Quái gọi bạn ra đỡ đòn!'; }
      }
      return note;
    }
    function skill(id) {
      if (F.used[id] || F.lock || F.frozen) return; SND.tap();
      if (id === 'bolt') { F.bolt = true; toast('⚡ Câu đúng tiếp theo đánh gấp đôi!'); }
      if (id === 'heal') { const h = Math.min(35, st.hp - F.me); F.me += h; float('.f-me', `+${h}`, 'heal'); }
      if (id === 'shield') { F.shield = true; toast('🛡️ Khiên tre sẽ chặn lần đánh tới'); }
      if (id === 'half') { const q = F.q, bad = shuf(q.ch.map((_, i) => i).filter(i => i !== q.a)).slice(0, Math.max(0, q.ch.length - 2)); bad.forEach(i => { const b = v.querySelector(`.ch[data-i="${i}"]`); if (b) { b.disabled = true; b.classList.add('dim'); } }); }
      if (id === 'combo') { const note = hitFoe(40); anim('foe', true); float('.f-bot', '−40'); SND.ok(); if (note) toast(note.replace(/<[^>]+>/g, '').trim()); }
      F.used[id] = true; refresh();
      if (F.foe <= 0) { F.lock = true; after(finish, 700); }
    }
    function answer(i) {
      if (F.lock) return; F.lock = true; clearInterval(tick);
      const q = F.q, ok = i === q.a, t = tr();
      v.querySelectorAll('.ch').forEach(b => { const k = +b.dataset.i; b.disabled = true; if (k === q.a) b.classList.add('ok'); else if (k === i) b.classList.add('no'); else b.classList.add('dim'); });
      let msg;
      if (ok) {
        F.right++; F.streak++; F.top = Math.max(F.top, F.streak); F.sub[q._s] = (F.sub[q._s] || 0) + 1;
        const crit = Math.random() < st.pet.crit, x = []; let d = (st.atk + ri(-2, 3)) * (1 + .1 * Math.min(5, F.streak - 1));
        if (crit) { d *= 2; x.push('chí mạng!'); } if (F.bolt) { d *= 2; F.bolt = false; x.push('sấm sét!'); }
        if (F.charge) { d *= 1.5; x.push('phản đòn!'); } if (q._echo) { d *= 1.5; x.push('sửa sai!'); }
        if (q._sh) { d *= 1.5; j.sh = j.sh.filter(o => o !== q._sh); j.shk = (j.shk || 0) + 1; F.fixed++; }
        let ar = '';
        if (F.armor > 0) { F.armor--; if (F.armor > 0) { d *= .5; ar = ' 🛡️ Giáp nứt rồi, đúng thêm câu nữa là vỡ!'; } else ar = ' 💥 Giáp vỡ tan!'; }
        d = Math.round(d); F.poison = F.frozen = false;
        const note = hitFoe(d), big = crit || F.charge || x.length > 0; anim('foe', big); float('.f-bot', `−${d}`, big ? 'crit' : '');
        if (st.pet.heal && F.me < st.hp) { const h = Math.min(st.pet.heal, st.hp - F.me); F.me += h; float('.f-me', `+${h}`, 'heal'); }
        msg = `💥 ${pick(PRAISE)} ${f.name} bị đánh ${d}${x.length ? ` (${x.join(' ')})` : ''}.${q._sh ? ' 👻 Quái bóng biến mất!' : ''}${ar}${note}`; SND.ok();
      } else {
        F.wrong++; F.streak = 0; if (F.armor > 0) F.armor = 2;
        if (q._sh) q._sh.t = Date.now(); else addShadow(p, q); if (t === 'echo' && !q._echo) F.echo = q;
        if (F.shield) { F.shield = false; msg = `🛡️ Khiên tre đã chặn đòn của ${f.name}!`; }
        else {
          let m = 1; if (t === 'quick') m *= 1.35; if (t === 'rage' && F.foe <= f.hp / 2) m *= 1.4; if (F.charge) m *= 2;
          let d = (f.atk + ri(-2, 2)) * m; if (F.poison) d += st.hp * .08;
          d = Math.max(3, Math.round(d * (1 - st.pet.def))); F.me = Math.max(0, F.me - d); anim('me', m > 1); float('.f-me', `−${d}`); msg = `😵 ${f.name} đánh trúng! Gấu mất ${d} máu.`; if (i < 0) msg = '⏰ Hết giờ! ' + msg;
          if (F.me <= 0 && TW && TW.bl && TW.bl.life > 0) { TW.bl.life--; F.me = Math.round(st.hp * .4); msg += ' 🪽 Đôi Cánh Cứu Sinh giúp Gấu đứng dậy!'; }
          if (t === 'poison') { F.poison = true; msg += ' ☠️ Gấu trúng độc!'; }
          if (t === 'freeze') { F.frozen = true; msg += ' ❄️ Kỹ năng bị đóng băng!'; }
        }
        if (t === 'regen' && F.foe < f.hp) { const h = Math.min(Math.round(f.hp * .08), f.hp - F.foe); F.foe += h; float('.f-bot', `+${h}`, 'heal'); msg += ` 💚 Quái hồi ${h} máu.`; }
        SND.no();
      }
      F.charge = false; save(); refresh();
      const end = F.me <= 0 || F.foe <= 0 || A.wb && F.right + F.wrong >= WB_Q, fb = $('#fb');
      fb.className = 'feedback show ' + (ok ? 'good' : 'bad');
      fb.innerHTML = `<div class="in"><div class="msg"><b>${msg}</b><span>${ok ? '' : `Đáp án đúng: <u>${q.ch[q.a]}</u>. `}${q.ex || ''}</span></div><button class="btn ${ok ? '' : 'red'}" id="goOn">${end ? 'Xem kết quả' : 'Đánh tiếp ⚔️'}</button></div>`;
      $('#goOn').onclick = () => { fb.className = 'feedback'; if (end) finish(); else render(); };
    }
    const xpGain = xp => xpFor(p, F.sub, xp);
    const extra = out => { if (F.top >= 5) out.push(`🔥 Chuỗi đúng dài nhất: ${F.top}`); if (F.fixed) { const l = F.fixed * 3; p.bamboo += l; out.push(`👻 Sửa đúng ${F.fixed} câu từng sai: +${l} lá tre`); } };
    function finish() {
      if (F.done) return; F.done = true; $('#fb').className = 'feedback';
      if (A.wb) return finishWeek();
      if (TW) return finishTower();
      const win = F.foe <= 0 && F.me > 0, key = sid(A.L, A.k), first = !(prog(p)[key] > 0), hx = A.hard ? 1.7 : 1;
      const stars = win ? (F.wrong === 0 ? 3 : F.wrong <= 2 ? 2 : 1) : 0, out = [];
      if (win) {
        const D = dexOf(j); D[key] = (D[key] || 0) + 1;
        if (A.hard) { j.hd = j.hd || {}; (j.hd[p.grade] = j.hd[p.grade] || {})[A.L] = 1; }
        prog(p)[key] = Math.max(prog(p)[key] || 0, stars); j.win++; j.kill++; if (f.boss) j.boss++;
        const leaf = Math.round(((f.boss ? 30 : 8) * (first ? 1 : .5) + A.L * 2) * hx); p.bamboo += leaf; out.push(`🎋 +${leaf} lá tre${A.hard ? ' (đường khó)' : ''}`);
        const drop = rollDrop(j, A.L, f.boss, first, A.hard); if (drop) out.push(`🎁 Nhặt được: ${drop[2]} ${drop[3]} (${gearTxt(drop)})`);
        if (f.boss && first) out.push(`📜 Tìm lại được ${STORY[A.L].pg}`);
        if (f.boss && first && A.L < NL - 1) out.push(`🗺️ Mở vùng mới: ${LANDS[A.L + 1].icon} ${LANDS[A.L + 1].name}`);
        if (A.k === 2 && first) out.push('🎁 Rương Bạc trên bản đồ đã mở được!');
      } else j.lose++;
      extra(out);
      out.unshift(...xpGain((F.right * 8 + (win ? (f.boss ? 60 : 20) * (first ? 1 : .5) : 0)) * hx));
      save();
      if (win) { confetti(f.boss ? 120 : 60); SND.win(); }
      const nk = A.k < NS - 1 ? [A.L, A.k + 1] : A.L < NL - 1 ? [A.L + 1, 0] : null, stay = !nk || A.k === FORK - 1 || f.boss; // tới ngã rẽ hoặc hết vùng: về bản đồ để chọn
      v.innerHTML = `<div class="result adv-result">${win ? `<div class="foe-ic big dead">${f.ic}</div>` : panda(120, 'shake')}
        <h2>${win ? (f.boss ? `👑 Hạ gục Boss ${f.name}!` : `🏆 Thắng ${f.name}!`) : `${f.name} mạnh quá, luyện thêm rồi quay lại nhé!`}</h2>
        ${win ? `<div class="bigstars">${[0, 1, 2].map(i => `<i class="${i < stars ? 'on' : ''}">★</i>`).join('')}</div>` : ''}
        <div class="score">Đúng <b>${F.right}</b> · Sai <b>${F.wrong}</b> · Máu còn ${F.me}/${st.hp}</div>
        <div class="rewards">${out.map(r => `<span class="rw">${r}</span>`).join('')}</div>
        ${!win ? `<p class="muted">Mẹo: ${TRICK[tr()][0]} <b>${TRICK[tr()][1]}</b> – ${TRICK[tr()][2]} Lên level để mở kỹ năng, mặc trang bị mạnh hơn ở mục 🎒 Trang bị.</p>` : ''}
        <div class="actions">${win && stay ? `<button class="btn" id="toMap">🗺️ ${A.k === FORK - 1 ? 'Tới ngã rẽ: chọn đường' : 'Đi tiếp trên bản đồ'}</button>` : win && unlocked(p, ...nk) ? `<button class="btn" id="nextSt">⚔️ Đánh tiếp (1 🎟️)</button>` : `<button class="btn" id="retry">🔁 Thử lại (1 🎟️)</button>`}
          ${win && stay ? '' : '<button class="btn ghost" id="toMap">🗺️ Về bản đồ</button>'}<button class="btn ghost" data-go="home">🏡 Về làng</button></div></div>`;
      $('#toMap').onclick = () => go('adventure', { land: nk && win && f.boss ? nk[0] : A.L });
      const n = $('#nextSt'); if (n) n.onclick = () => startBattle(...nk);
      const r = $('#retry'); if (r) r.onclick = () => startBattle(A.L, A.k, A.hard);
      j.story = j.story || {};
      if (win && f.boss && !((j.story[A.L] || 0) & 2)) { j.story[A.L] = (j.story[A.L] || 0) | 2; save(); after(() => talk(v, A.L, STORY[A.L].b), 1200); }
    }
    function finishTower() {
      const n = TW.n, win = F.foe <= 0 && F.me > 0, t = j.tw = j.tw || { best: 0 }, out = []; let rec = false;
      if (win) { j.win++; j.kill++; const r = passFloor(p, n, TW.bl); rec = r[0]; out.push(...r[1]); } else j.lose++;
      const heal = Math.round(st.hp * .25), hp = Math.min(st.hp, F.me + heal), nextT = { n: n + 1, hp, used: n % 5 === 0 || TW.bl && TW.bl.skill ? {} : F.used, bl: TW.bl || {} };
      keepRun(p, win ? nextT : null);
      extra(out); out.unshift(...xpGain(F.right * 8 + (win ? 15 : 0))); save();
      if (win) { confetti(rec ? 80 : 30); SND.win(); }
      v.innerHTML = `<div class="result adv-result">${win ? `<div class="foe-ic big dead">${f.ic}</div>` : panda(120, 'shake')}<h2>${win ? `🗼 Qua tầng ${n}!${n % 10 === 0 ? ` Hạ trùm ${zoneName(n)}!` : ''}` : `Dừng ở tầng ${n}. Cao nhất: tầng ${t.best}`}</h2>
        <div class="score">Đúng <b>${F.right}</b> · Sai <b>${F.wrong}</b> · Máu còn ${F.me}/${st.hp}</div><div class="rewards">${out.map(r => `<span class="rw">${r}</span>`).join('')}</div>
        <div class="actions">${win ? `<button class="btn" id="up">⬆️ Lên tầng ${n + 1} (hồi máu còn ${hp})</button>` : ''}<button class="btn ghost" id="tw0">${win ? '⏸️ Nghỉ, lần sau leo tiếp' : '🗼 Về chân tháp'}</button><button class="btn ghost" data-go="home">🏡 Về làng</button></div></div>`;
      $('#tw0').onclick = () => go('adventure', { tab: 'tower' });
      const u = $('#up'); if (u) u.onclick = () => goTower(p, nextT);
    }
    function finishWeek() {
      const W = wb(p), dealt = A.wb.left - F.foe, out = [];
      W.dmg += dealt; W.tries++; W.day = todayStr();
      const kill = W.dmg >= W.hp && !W.won;
      const leaf = 10 + F.right * 2; p.bamboo += leaf; out.push(`🎋 +${leaf} lá tre`);
      if (kill) {
        W.won = true; j.wkWins = (j.wkWins || 0) + 1; p.bamboo += WB_LEAF; out.push(`👑 Hạ Boss tuần! +${WB_LEAF} lá tre`);
        if (window.ISLAND) { const s = ISLAND.I(p); s.inv.kc = (s.inv.kc || 0) + 2; out.push('💎 +2 khối kim cương cho Đảo Gấu'); }
      }
      extra(out); out.unshift(...xpGain(F.right * 8 + (kill ? 80 : 10)));
      save(); if (kill) { confetti(140); SND.win(); } else SND.ok();
      const left = Math.max(0, W.hp - W.dmg);
      v.innerHTML = `<div class="result adv-result"><div class="foe-ic big ${kill ? 'dead' : ''}">${f.ic}</div>
        <h2>${kill ? `👑 Hạ gục Boss tuần ${f.name}!` : `Gây ${fmt(dealt)} sát thương cho ${f.name}!`}</h2>
        <div class="score">Đúng <b>${F.right}</b> · Sai <b>${F.wrong}</b> · Boss còn ❤️ ${fmt(left)}/${fmt(W.hp)}</div>
        <div class="rewards">${out.map(r => `<span class="rw">${r}</span>`).join('')}</div>
        ${kill ? '' : '<p class="muted">Mai quay lại đánh tiếp nhé. Máu Boss không hồi lại đâu!</p>'}
        <div class="actions"><button class="btn" data-go="adventure" data-args='{"tab":"boss"}'>🔥 Về Boss tuần</button><button class="btn ghost" data-go="home">🏡 Về làng</button></div></div>`;
    }
    render();
  };
  function rollDrop(j, L, boss, first, hard) {
    const pool = GEAR.filter(g => g[5] >= 0 && g[5] <= L && !j.bag.includes(g[0]));
    if (!pool.length || !(boss || hard && Math.random() < .5 || Math.random() < (first ? .3 : .12))) return null;
    const top = pool.filter(g => g[5] === L), g = boss && top.length ? pick(top) : pick(pool);
    j.bag.push(g[0]);
    const cur = gear(j.eq[g[1]]);
    if (!cur || g[1] !== 'p' && g[4] > cur[4] || g[1] === 'p' && !j.eq.p) j.eq[g[1]] = g[0]; // tự mặc nếu mạnh hơn
    return g;
  }

  /* học bài thì thú cưng đang mang theo lớn lên */
  const give0 = giveRewards;
  giveRewards = function (p, right, total, kind) {
    const out = give0(p, right, total, kind), j = p.journey, id = j && j.eq.p;
    if (id && right > 0 && kind !== 'game' && kind !== 'arena') {
      j.px = j.px || {}; const a = petLv(j.px[id] || 0); j.px[id] = (j.px[id] || 0) + right; const b = petLv(j.px[id]);
      if (b > a) out.push(`${gear(id)[2]} ${gear(id)[3]} đã lớn: ${PET_LV[b][1]}!`);
      save();
    }
    return out;
  };

  /* huy hiệu mới cho Hành trình */
  if (window.HERO) HERO.BADGES.push(
    ['adv1', '🗡️', 'Dũng sĩ nhí', 'Thắng 1 trận phiêu lưu', p => [J(p).win, 1]],
    ['boss1', '👑', 'Hạ Boss đầu tiên', 'Hạ gục 1 Boss', p => [J(p).boss, 1]],
    ['land8', '🌌', 'Chinh phục 8 vùng', 'Qua cả 8 vùng của một lớp', p => [Math.max(0, ...Object.values(J(p).g).map(pg => LANDS.filter((_, L) => (pg[sid(L, NS - 1)] || 0) > 0).length)), BASE]],
    ['land12', '🪞', 'Người giữ Sách Trí Tuệ', 'Qua cả 12 vùng của một lớp', p => [Math.max(0, ...Object.values(J(p).g).map(pg => LANDS.filter((_, L) => (pg[sid(L, NS - 1)] || 0) > 0).length)), NL]],
    ['shadow10', '👻', 'Xua Bóng Quên', 'Sửa đúng 10 câu từng làm sai', p => [J(p).shk || 0, 10]],
    ['tower10', '🗼', 'Leo tháp', 'Lên tầng 10 Tháp Thử Thách', p => [(J(p).tw || {}).best || 0, 10]],
    ['tower30', '🏰', 'Chủ ba khu tháp', 'Hạ trùm 3 khu của Tháp (tầng 30)', p => [(J(p).tw || {}).best || 0, 30]], ['tower60', '🌙', 'Lên tới Cung Trăng', 'Hạ trùm Cung Trăng (tầng 60)', p => [(J(p).tw || {}).best || 0, 60]],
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
    if (!(window.MK && MK.has(A.g || p.grade, A.s))) v.querySelector('.grade-row')?.insertAdjacentHTML('afterend', `<button class="adv-btn quest-btn" data-go="adventure">⚔️ <b>Phiêu lưu đánh quái</b><small>${L.icon} Vùng ${Math.min(NL, d + 1)}: ${L.name} · trả lời đúng để đánh quái, hạ Boss</small></button>`);
  };
  const oldHero = SCREENS.hero;
  SCREENS.hero = (v, A) => {
    oldHero(v, A);
    v.querySelector('.hero-main')?.insertAdjacentHTML('afterend', `<button class="adv-btn quest-btn" data-go="adventure">⚔️ <b>Phiêu lưu đánh quái</b><small>Bản đồ 12 vùng, Boss, trang bị, kỹ năng, bảng xếp hạng</small></button>`);
  };

  if (window.HERO) HERO.BADGES.push(['wboss', '🔥', 'Săn Boss tuần', 'Hạ 1 Boss tuần', p => [J(p).wkWins || 0, 1]]);
  window.ADVENTURE = { runOf, keepRun, LANDS, GEAR, SKILLS, foe, stats, questionMaker, landGens, J, wb, landsDone, mcOnly, hardMaker, mixHard, towerFoe, floorKind, goTower, bless, petLv, dexOf };
})();
