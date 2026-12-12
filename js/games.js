/* PandaSchool – Khu vui chơi: 11 trò chơi rèn trí não (độ khó theo lớp của bé) */
'use strict';
const GAMES = [
  { id: 'speed', ic: '⚡', name: 'Gấu Tính Nhanh', desc: '60 giây, tính càng nhanh càng nhiều điểm', skill: 'Tốc độ tính nhẩm' },
  { id: 'memory', ic: '🃏', name: 'Lật thẻ trí nhớ', desc: 'Lật 2 thẻ giống nhau thành đôi', skill: 'Trí nhớ' },
  { id: 'maze', ic: '🌿', name: 'Mê cung Rừng Tre', desc: 'Chỉ bước lên ô là bội của số cho trước', skill: 'Bảng nhân, quy luật' },
  { id: 'balance', ic: '⚖️', name: 'Cân thăng bằng', desc: 'Chọn quả cân để hai đĩa cân bằng', skill: 'Tư duy tìm x' },
  { id: 'pattern', ic: '🔮', name: 'Dãy bí ẩn', desc: 'Tìm quy luật, đoán số tiếp theo', skill: 'Tư duy quy luật' },
  { id: 'sudoku', ic: '🧩', name: 'Sudoku Gấu Trúc', desc: 'Mỗi hàng, cột, ô vuông có đủ 4 hình', skill: 'Suy luận logic' },
  { id: 'tangram', ic: '🔷', name: 'Ghép hình Tangram', desc: 'Kéo, xoay 7 mảnh ghép thành hình', skill: 'Tư duy không gian' },
  { id: 'shop', ic: '🏪', name: 'Cửa hàng Gấu', desc: 'Bán hàng, nhận tiền và thối tiền', skill: 'Tiền Việt Nam' },
  { id: 'simon', ic: '🎵', name: 'Gấu nhớ nhạc', desc: 'Nhớ và bấm lại dãy màu', skill: 'Trí nhớ ngắn hạn' },
  { id: 'words', ic: '🕵️', name: 'Gấu thám tử chữ', desc: 'Đoán từ tiếng Anh theo gợi ý', skill: 'Từ vựng, chính tả' },
  { id: 'battle', ic: '🤖', name: 'Đấu với Gấu máy', desc: 'Ai giải đúng nhanh hơn thì tấn công', skill: 'Phản xạ' },
];

SCREENS.games = v => {
  const p = me();
  v.innerHTML = `${topbar('🎮 Khu vui chơi')}
  <p class="muted">${DB.freePlay ? 'Ba mẹ đã cho chơi tự do 🎉' : `Mỗi lượt chơi dùng 1 vé 🎟️. Học xong một bài được thêm 1 vé. Bạn đang có <b>${p.tickets}</b> vé.`}</p>
  <div class="game-grid">${GAMES.map(g => `<button class="game-card" data-id="${g.id}"><span class="gic">${g.ic}</span><b>${g.name}</b><small>${g.desc}</small><em>${g.skill}${p.games[g.id] ? ` · Kỷ lục ${p.games[g.id]}` : ''}</em></button>`).join('')}</div>`;
  v.querySelectorAll('.game-card').forEach(b => b.onclick = () => {
    if (!DB.freePlay) { if (p.tickets < 1) return toast('Hết vé rồi! Học một bài để nhận thêm vé nhé 🎟️'); p.tickets--; save(); }
    SND.tap(); go('game', { id: b.dataset.id });
  });
};
SCREENS.game = (v, A) => {
  const G = GAMES.find(g => g.id === A.id);
  v.innerHTML = `${topbar(G.ic + ' ' + G.name, 'games')}<div id="gArea" class="g-area"></div>`;
  GAME_FN[A.id]($('#gArea'), me().grade);
};
function gameEnd(area, id, score, msg) {
  stopTimers();
  const p = me(), best = p.games[id] || 0, rec = score > best;
  if (rec) p.games[id] = score;
  const leaves = Math.min(10, Math.max(1, Math.round(score / 10)));
  p.bamboo += leaves; bumpStreak(p); save();
  if (rec) { confetti(); SND.win(); } else SND.ok();
  area.innerHTML = `<div class="result">${panda(120, 'hop')}<h2>${msg}</h2><div class="score10">${score}<small> điểm</small></div>
  <div class="rewards"><span class="rw">🎋 +${leaves} lá tre</span>${rec ? '<span class="rw">🏆 Kỷ lục mới!</span>' : `<span class="rw">Kỷ lục: ${best}</span>`}</div>
  <div class="actions"><button class="btn" id="replay">🔁 Chơi lại</button><button class="btn ghost" data-go="games">🎮 Trò khác</button><button class="btn ghost" data-go="home">🏡 Về làng</button></div></div>`;
  $('#replay').onclick = () => { if (!DB.freePlay) { if (p.tickets < 1) return toast('Hết vé rồi! Học thêm bài nhé 🎟️'); p.tickets--; save(); } go('game', { id }); };
}
/** phép tính nhanh theo lớp: {q, a} */
function quickQ(g) {
  const t = ri(0, 1);
  if (g <= 1) { const a = ri(0, 9), b = ri(0, 10 - a); return t ? { q: `${a} + ${b}`, a: a + b } : { q: `${a + b} − ${b}`, a }; }
  if (g === 2) { if (Math.random() < .4) { const a = pick([2, 5]), b = ri(1, 10); return { q: `${a} × ${b}`, a: a * b }; } const a = ri(5, 15), b = ri(2, 9); return t ? { q: `${a} + ${b}`, a: a + b } : { q: `${a + b} − ${b}`, a }; }
  if (g <= 5) { const a = ri(2, 9), b = ri(2, 10), k = ri(0, 3); if (k === 0) return { q: `${a} × ${b}`, a: a * b }; if (k === 1) return { q: `${a * b} : ${a}`, a: b }; const x = ri(10, 99), y = ri(10, 99); return k === 2 ? { q: `${x} + ${y}`, a: x + y } : { q: `${x + y} − ${y}`, a: x }; }
  const a = ri(-12, 12), b = ri(-9, 9) || 2, k = ri(0, 2), sh = n => n < 0 ? `(${n})` : n;
  if (k === 0) return { q: `${sh(a)} + ${sh(b)}`, a: a + b }; if (k === 1) return { q: `${sh(a)} − ${sh(b)}`, a: a - b }; return { q: `${sh(a)} × ${sh(b)}`, a: a * b };
}
const choicesFor = a => shuf([a, ...nearN(a, a < 0 ? -999 : 0)]);
const GAME_FN = {};

/* 1. Gấu Tính Nhanh */
GAME_FN.speed = (area, g) => {
  let score = 0, combo = 0, t = 60, cur;
  area.innerHTML = `<div class="g-hud"><span>⏱ <b id="t">60</b>s</span><span>⭐ <b id="sc">0</b></span><span id="cb"></span></div><div class="g-q" id="q"></div><div class="g-opts" id="o"></div>`;
  const next = () => { cur = quickQ(g); $('#q').textContent = cur.q + ' = ?'; $('#o').innerHTML = choicesFor(cur.a).map(x => `<button class="g-opt" data-v="${x}">${fmt(x)}</button>`).join(''); };
  area.onclick = e => {
    const b = e.target.closest('.g-opt'); if (!b) return;
    if (+b.dataset.v === cur.a) { combo++; score += combo >= 3 ? 2 : 1; SND.ok(); b.classList.add('ok'); } else { combo = 0; SND.no(); b.classList.add('no'); }
    $('#sc').textContent = score; $('#cb').textContent = combo >= 3 ? `🔥 Combo x${combo}` : ''; setTimeout(next, 180);
  };
  next();
  every(() => { t--; $('#t').textContent = t; if (t <= 0) gameEnd(area, 'speed', score, score >= 30 ? 'Tia chớp toán học! ⚡' : 'Hết giờ!'); }, 1000);
};

/* 2. Lật thẻ trí nhớ */
GAME_FN.memory = (area, g) => {
  const mathMode = Math.random() < .5;
  let pairs;
  if (mathMode) { const s = new Set(); pairs = []; while (pairs.length < 6) { const q = quickQ(g); if (s.has(q.a)) continue; s.add(q.a); pairs.push([q.q, fmt(q.a)]); } }
  else pairs = sample(wordsForGrade(g), 6).map(w => [w[2], w[0]]);
  const cards = shuf(pairs.flatMap((p, i) => [{ i, t: p[0] }, { i, t: p[1] }]));
  let open = [], moves = 0, found = 0, lock = false;
  area.innerHTML = `<div class="g-hud"><span>${mathMode ? '🔢 Ghép phép tính với kết quả' : '🔤 Ghép hình với từ tiếng Anh'}</span><span>Lượt: <b id="mv">0</b></span></div>
  <div class="mem">${cards.map((c, k) => `<button class="mcard" data-k="${k}"><span class="front">🐼</span><span class="back">${c.t}</span></button>`).join('')}</div>`;
  area.querySelectorAll('.mcard').forEach(b => b.onclick = () => {
    const k = +b.dataset.k; if (lock || b.classList.contains('flip')) return;
    b.classList.add('flip'); SND.tap(); open.push([k, b]);
    if (!mathMode && /^[a-z ]+$/i.test(cards[k].t)) speak(cards[k].t);
    if (open.length === 2) {
      moves++; $('#mv').textContent = moves; const [[k1, b1], [k2, b2]] = open; open = [];
      if (cards[k1].i === cards[k2].i) { found++; SND.ok(); b1.classList.add('done'); b2.classList.add('done'); if (found === 6) after(() => gameEnd(area, 'memory', Math.max(10, 100 - (moves - 6) * 6), 'Trí nhớ siêu đỉnh! 🧠'), 600); }
      else { lock = true; after(() => { b1.classList.remove('flip'); b2.classList.remove('flip'); lock = false; }, 800); }
    }
  });
};

/* 3. Mê cung Rừng Tre */
GAME_FN.maze = (area, g) => {
  let level = 0, hearts = 3, score = 0;
  const tables = g <= 1 ? [2, 2, 5] : g === 2 ? [2, 5, 10] : g === 3 ? [3, 4, 6, 7, 8, 9] : [6, 7, 8, 9, 11, 12];
  const N = 6;
  function build() {
    const t = g <= 3 ? tables[Math.min(level, tables.length - 1)] : pick(tables);
    const path = [[0, 0]]; let r = 0, c = 0;
    while (r < N - 1 || c < N - 1) { if (r === N - 1) c++; else if (c === N - 1) r++; else if (Math.random() < .5) c++; else r++; path.push([r, c]); }
    const onPath = new Set(path.map(([a, b]) => a + ',' + b)), grid = [];
    for (let i = 0; i < N; i++) { grid.push([]); for (let j = 0; j < N; j++) { let v; if (onPath.has(i + ',' + j)) v = t * ri(1, 10); else { do { v = t * ri(1, 10) + ri(1, t - 1); } while (v % t === 0); } grid[i].push(v); } }
    let pos = [0, 0];
    const draw = () => {
      area.innerHTML = `<div class="g-hud"><span>Màn ${level + 1}/3</span><span>${'❤️'.repeat(hearts)}${'🤍'.repeat(3 - hearts)}</span></div>
      <p class="g-tip">Đưa gấu tới 🎋 – chỉ bước lên ô là <b>bội của ${t}</b> (số chia hết cho ${t})</p>
      <div class="maze" style="--n:${N}">${grid.map((row, i) => row.map((val, j) => `<button class="cell ${i === pos[0] && j === pos[1] ? 'me' : ''} ${i === N - 1 && j === N - 1 ? 'goal' : ''}" data-i="${i}" data-j="${j}">${i === pos[0] && j === pos[1] ? '🐼' : val}${i === N - 1 && j === N - 1 && !(i === pos[0] && j === pos[1]) ? '<i>🎋</i>' : ''}</button>`).join('')).join('')}</div>`;
      area.querySelectorAll('.cell').forEach(b => b.onclick = () => {
        const i = +b.dataset.i, j = +b.dataset.j;
        if (Math.abs(i - pos[0]) + Math.abs(j - pos[1]) !== 1) return toast('Chỉ đi sang ô bên cạnh nhé!');
        if (grid[i][j] % t === 0) { pos = [i, j]; SND.ok(); score += 2; if (i === N - 1 && j === N - 1) { score += 10; level++; if (level >= 3) return gameEnd(area, 'maze', score + hearts * 5, 'Thoát mê cung rồi! 🌿'); toast('Qua màn! 🎉'); return build(); } draw(); }
        else { hearts--; SND.no(); b.classList.add('no'); toast(`${grid[i][j]} không chia hết cho ${t}`); if (hearts <= 0) return gameEnd(area, 'maze', score, 'Hết lượt rồi, thử lại nhé!'); setTimeout(draw, 500); }
      });
    };
    draw();
  }
  build();
};

/* 4. Cân thăng bằng */
GAME_FN.balance = (area, g) => {
  let round = 0, score = 0;
  function make() {
    if (g <= 2) { const a = ri(1, 9), x = ri(1, 9), b = ri(1, a + x - 1); return { L: [a, '?'], R: [b, a + x - b], x, txt: `${a} + ? = ${b} + ${a + x - b}` }; }
    if (g <= 5) { if (Math.random() < .5) { const a = ri(10, 60), x = ri(5, 40), b = ri(5, a + x - 5); return { L: [a, '?'], R: [b, a + x - b], x, txt: `${a} + ? = ${b} + ${a + x - b}` }; } const k = ri(2, 9), x = ri(2, 9), b = ri(1, k * x - 1); return { L: [`${k} × ?`], R: [b, k * x - b], x, txt: `${k} × ? = ${b} + ${k * x - b}` }; }
    const k = ri(2, 6), x = ri(-5, 9), c = ri(1, 15); return { L: [`${k}x`, c], R: [k * x + c], x, txt: `${k}x + ${c} = ${k * x + c}` };
  }
  function draw(tilt = 0, P) {
    const pan = (arr, x) => `<g transform="translate(${x},0)"><line x1="0" y1="0" x2="0" y2="40" stroke="#6d4c41" stroke-width="2"/><path d="M-60 40 Q0 75 60 40 Z" fill="#ffe082" stroke="#6d4c41" stroke-width="2"/>${arr.map((w, i) => `<g transform="translate(${(i - (arr.length - 1) / 2) * 52},18)"><rect x="-24" y="-16" width="48" height="34" rx="8" fill="${w === '?' || /x|\?/.test(w) ? '#ef5350' : '#66bb6a'}"/><text x="0" y="7" text-anchor="middle" font-size="15" font-weight="900" fill="#fff">${w}</text></g>`).join('')}</g>`;
    return `<svg viewBox="-200 -40 400 220" class="scale"><rect x="-6" y="0" width="12" height="160" fill="#8d6e63"/><rect x="-60" y="160" width="120" height="14" rx="6" fill="#6d4c41"/><g transform="rotate(${tilt})"><rect x="-150" y="-6" width="300" height="10" rx="5" fill="#8d6e63"/>${pan(P.L, -120)}${pan(P.R, 120)}</g><circle cx="0" cy="0" r="9" fill="#5d4037"/></svg>`;
  }
  function play() {
    if (round >= 8) return gameEnd(area, 'balance', score, 'Cân giỏi quá! ⚖️');
    const P = make(), opts = shuf([P.x, ...nearN(P.x, g >= 6 ? -99 : 1)]);
    area.innerHTML = `<div class="g-hud"><span>Câu ${round + 1}/8</span><span>⭐ ${score}</span></div><p class="g-tip">Quả cân <b style="color:#ef5350">đỏ</b> nặng bao nhiêu để cân thăng bằng?</p><div id="sc">${draw(-8, P)}</div><div class="g-opts">${opts.map(o => `<button class="g-opt" data-v="${o}">${o}</button>`).join('')}</div>`;
    area.querySelectorAll('.g-opt').forEach(b => b.onclick = () => {
      const ok = +b.dataset.v === P.x; b.classList.add(ok ? 'ok' : 'no'); area.querySelectorAll('.g-opt').forEach(x => x.disabled = true);
      $('#sc').innerHTML = draw(ok ? 0 : (+b.dataset.v > P.x ? -14 : 14), P);
      if (ok) { score += 10; SND.ok(); } else { SND.no(); toast(`Đáp án: ${P.x} (${P.txt.replace('?', P.x).replace(/(\d)x/, '$1·' + P.x)})`); }
      round++; after(play, ok ? 900 : 1800);
    });
  }
  play();
};

/* 5. Dãy bí ẩn */
GAME_FN.pattern = (area, g) => {
  let round = 0, score = 0;
  function make() {
    const t = ri(0, g <= 2 ? 2 : g <= 5 ? 4 : 5);
    if (t === 0 && g <= 2) { const E = sample(['🐼', '🎋', '🍎', '⭐', '🌸', '🐟'], 3), pat = pick([[0, 1], [0, 1, 2], [0, 0, 1], [0, 1, 1]]), seq = Array.from({ length: 7 }, (_, i) => E[pat[i % pat.length]]); return { show: seq.slice(0, 6), ans: seq[6], opts: E, emo: true }; }
    if (t <= 1) { const s = ri(1, 20), d = (g <= 2 ? ri(1, 5) : ri(2, 12)) * (t === 1 && g > 1 ? -1 : 1), a0 = d < 0 ? s + (-d) * 7 : s, seq = Array.from({ length: 6 }, (_, i) => a0 + i * d); return { show: seq.slice(0, 5), ans: seq[5] }; }
    if (t === 2) { const a = ri(1, 4), b = ri(2, 6), seq = []; let x = ri(1, 10); for (let i = 0; i < 6; i++) { seq.push(x); x += i % 2 ? b : a; } return { show: seq.slice(0, 5), ans: seq[5] }; }
    if (t === 3) { const r = ri(2, 3), x = ri(1, 4), seq = Array.from({ length: 6 }, (_, i) => x * r ** i); return { show: seq.slice(0, 5), ans: seq[5] }; }
    if (t === 4) { const seq = [1, 1]; while (seq.length < 7) seq.push(seq.at(-1) + seq.at(-2)); const k = ri(0, 1); return { show: seq.slice(k, k + 5), ans: seq[k + 5] }; }
    const k = ri(1, 4), seq = Array.from({ length: 6 }, (_, i) => (i + k) ** 2); return { show: seq.slice(0, 5), ans: seq[5] };
  }
  function play() {
    if (round >= 8) return gameEnd(area, 'pattern', score, 'Thám tử quy luật! 🔮');
    const P = make(), opts = P.emo ? P.opts : shuf([P.ans, ...nearN(P.ans, -999)]);
    area.innerHTML = `<div class="g-hud"><span>Câu ${round + 1}/8</span><span>⭐ ${score}</span></div><p class="g-tip">Tìm quy luật rồi chọn hình/số tiếp theo</p>
    <div class="seq">${P.show.map(x => `<span>${P.emo ? x : fmt(x)}</span>`).join('')}<span class="hole">?</span></div>
    <div class="g-opts">${opts.map(o => `<button class="g-opt" data-v="${o}">${P.emo ? o : fmt(o)}</button>`).join('')}</div>`;
    area.querySelectorAll('.g-opt').forEach(b => b.onclick = () => {
      const ok = String(b.dataset.v) === String(P.ans); b.classList.add(ok ? 'ok' : 'no'); area.querySelectorAll('.g-opt').forEach(x => x.disabled = true);
      area.querySelector('.seq .hole').textContent = P.emo ? P.ans : fmt(P.ans);
      if (ok) { score += 10; SND.ok(); } else SND.no(); round++; after(play, ok ? 800 : 1500);
    });
  }
  play();
};

/* 6. Sudoku 4×4 */
GAME_FN.sudoku = (area, g) => {
  const SY = shuf(['🐼', '🎋', '🍎', '⭐']);
  let base = [[0, 1, 2, 3], [2, 3, 0, 1], [1, 0, 3, 2], [3, 2, 1, 0]];
  if (Math.random() < .5) base = [base[1], base[0], base[2], base[3]];
  if (Math.random() < .5) base = [base[0], base[1], base[3], base[2]];
  if (Math.random() < .5) base = base.map(r => [r[1], r[0], r[2], r[3]]);
  if (Math.random() < .5) base = base[0].map((_, i) => base.map(r => r[i]));
  const holes = new Set(sample([...Array(16).keys()], g <= 2 ? 6 : g <= 5 ? 8 : 10));
  const cur = base.map((r, i) => r.map((v, j) => holes.has(i * 4 + j) ? null : v));
  let sel = null; const t0 = Date.now();
  const draw = () => {
    area.innerHTML = `<p class="g-tip">Điền sao cho mỗi <b>hàng</b>, mỗi <b>cột</b> và mỗi <b>ô 2×2</b> đều có đủ 4 hình.</p>
    <div class="sudoku">${cur.map((r, i) => r.map((v, j) => `<button class="sc ${holes.has(i * 4 + j) ? 'free' : 'fix'} ${sel === i * 4 + j ? 'sel' : ''} ${j === 1 ? 'br' : ''} ${i === 1 ? 'bb' : ''}" data-k="${i * 4 + j}">${v == null ? '' : SY[v]}</button>`).join('')).join('')}</div>
    <div class="g-opts four">${SY.map((s, k) => `<button class="g-opt" data-s="${k}">${s}</button>`).join('')}<button class="g-opt" data-s="x">⌫</button></div>`;
    area.querySelectorAll('.sc.free').forEach(b => b.onclick = () => { sel = +b.dataset.k; SND.tap(); draw(); });
    area.querySelectorAll('[data-s]').forEach(b => b.onclick = () => {
      if (sel == null) return toast('Chọn một ô trống trước nhé'); const i = sel / 4 | 0, j = sel % 4;
      cur[i][j] = b.dataset.s === 'x' ? null : +b.dataset.s; SND.tap();
      if (cur.every(r => r.every(v => v != null))) {
        const ok = cur.every((r, i) => r.every((v, j) => v === base[i][j]));
        if (ok) { const sec = Math.round((Date.now() - t0) / 1000); return gameEnd(area, 'sudoku', Math.max(20, 120 - sec), `Giải xong trong ${sec} giây! 🧩`); }
        toast('Có hình bị trùng, kiểm tra lại nhé!'); SND.no();
      }
      draw();
    });
  };
  draw();
};

/* 7. Tangram */
GAME_FN.tangram = (area, g) => {
  const U = 26, OX = 96, OY = 16;
  const SLOTS = [
    { type: 'L', pts: [[0, 0], [8, 0], [4, 4]], c: '#ef5350' }, { type: 'L', pts: [[0, 0], [4, 4], [0, 8]], c: '#42a5f5' },
    { type: 'M', pts: [[8, 4], [8, 8], [4, 8]], c: '#66bb6a' }, { type: 'S', pts: [[2, 6], [4, 8], [0, 8]], c: '#ffca28' },
    { type: 'S', pts: [[4, 4], [6, 2], [6, 6]], c: '#ab47bc' }, { type: 'Q', pts: [[4, 4], [6, 6], [4, 8], [2, 6]], c: '#ff7043' },
    { type: 'P', pts: [[8, 0], [8, 4], [6, 6], [6, 2]], c: '#26a69a' },
  ];
  const cen = pts => [pts.reduce((s, p) => s + p[0], 0) / pts.length, pts.reduce((s, p) => s + p[1], 0) / pts.length];
  const rot = (pts, deg) => { const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return pts.map(([x, y]) => [x * c - y * s, x * s + y * c]); };
  const same = (A, B) => A.length === B.length && A.every(([x, y]) => B.some(([u, w]) => Math.abs(x - u) < .01 && Math.abs(y - w) < .01));
  const K = {}; SLOTS.forEach(s => { s.cen = cen(s.pts); const rel = s.pts.map(([x, y]) => [x - s.cen[0], y - s.cen[1]]); if (!K[s.type]) K[s.type] = rel; s.rel = rel; });
  const hard = g >= 4;
  const TRAY = { L: [[0.3, 11.3], [7.7, 11.5]], M: [[-0.6, 16.4]], S: [[3.6, 16.4], [6.6, 16.4]], Q: [[9.4, 16.4]], P: [[4, 19.6]] };
  const pieces = SLOTS.map((s, i) => ({ i, type: s.type, c: s.c, x: 0, y: 0, r: s.type === 'L' ? pick([0, 180]) : pick([0, 90, 180, 270]), done: false }));
  pieces.forEach(p => { [p.x, p.y] = TRAY[p.type].shift(); });
  const used = new Set();
  area.innerHTML = `<p class="g-tip">Kéo các mảnh vào khung. <b>Chạm</b> vào mảnh để xoay. ${hard ? '(Chế độ khó: không có đường gợi ý)' : ''}</p>
  <svg id="tg" viewBox="0 0 400 580" class="tangram"><rect x="${OX}" y="${OY}" width="${8 * U}" height="${8 * U}" fill="#e0e0e0" stroke="#9e9e9e" stroke-width="2"/>
  ${hard ? '' : SLOTS.map(s => `<polygon points="${s.pts.map(([x, y]) => `${OX + x * U},${OY + y * U}`).join(' ')}" fill="none" stroke="#bdbdbd" stroke-dasharray="4 3"/>`).join('')}
  <line x1="0" y1="${OY + 8 * U + 14}" x2="400" y2="${OY + 8 * U + 14}" stroke="#c8e6c9" stroke-width="3" stroke-dasharray="8 6"/>
  ${pieces.map(p => `<polygon class="pc" data-i="${p.i}" points="${K[p.type].map(([x, y]) => `${x * U},${y * U}`).join(' ')}" fill="${p.c}" stroke="#fff" stroke-width="2"/>`).join('')}</svg>
  <div class="actions"><button class="btn ghost sm" id="hint">💡 Gợi ý 1 mảnh</button></div>`;
  const svg = $('#tg'), t0 = Date.now(); let hints = 0;
  const place = p => { svg.querySelector(`.pc[data-i="${p.i}"]`).setAttribute('transform', `translate(${OX + p.x * U},${OY + p.y * U}) rotate(${p.r})`); };
  pieces.forEach(place);
  const toLocal = e => { const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const q = pt.matrixTransform(svg.getScreenCTM().inverse()); return [(q.x - OX) / U, (q.y - OY) / U]; };
  let drag = null;
  svg.addEventListener('pointerdown', e => { const el = e.target.closest('.pc'); if (!el) return; const p = pieces.find(x => x.i === +el.dataset.i); if (p.done) return; const [x, y] = toLocal(e); drag = { p, dx: x - p.x, dy: y - p.y, moved: 0, sx: e.clientX, sy: e.clientY }; svg.appendChild(el); svg.setPointerCapture(e.pointerId); });
  svg.addEventListener('pointermove', e => { if (!drag) return; const [x, y] = toLocal(e); drag.p.x = x - drag.dx; drag.p.y = y - drag.dy; drag.moved = Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy); place(drag.p); });
  svg.addEventListener('pointerup', () => { if (!drag) return; const p = drag.p; if (drag.moved < 6) { p.r = (p.r + 45) % 360; SND.tap(); place(p); } trySnap(p); drag = null; });
  function trySnap(p) {
    const shape = rot(K[p.type], p.r);
    const slot = SLOTS.find((s, k) => !used.has(k) && s.type === p.type && Math.hypot(s.cen[0] - p.x, s.cen[1] - p.y) < .7 && same(shape, s.rel));
    if (!slot) return;
    used.add(SLOTS.indexOf(slot)); p.x = slot.cen[0]; p.y = slot.cen[1]; p.done = true; place(p); SND.ok();
    svg.querySelector(`.pc[data-i="${p.i}"]`).classList.add('locked');
    if (used.size === 7) { const sec = Math.round((Date.now() - t0) / 1000); after(() => gameEnd(area, 'tangram', Math.max(20, 150 - sec - hints * 15), `Ghép xong hình vuông trong ${sec} giây! 🔷`), 500); }
  }
  $('#hint').onclick = () => { const p = pieces.find(x => !x.done); if (!p) return; const k = SLOTS.findIndex((s, k) => !used.has(k) && s.type === p.type); const s = SLOTS[k]; for (const r of [0, 45, 90, 135, 180, 225, 270, 315]) if (same(rot(K[p.type], r), s.rel)) { p.r = r; break; } p.x = s.cen[0]; p.y = s.cen[1]; hints++; trySnap(p); };
};

/* 8. Cửa hàng Gấu */
GAME_FN.shop = (area, g) => {
  const ITEMS = [['🍎', 'Táo'], ['🧃', 'Nước ép'], ['✏️', 'Bút chì'], ['📒', 'Vở'], ['🧸', 'Gấu bông'], ['🍦', 'Kem'], ['🎈', 'Bóng bay'], ['🍪', 'Bánh quy'], ['🪁', 'Diều'], ['🧁', 'Bánh kem']];
  const notes = g <= 2 ? [1000, 2000, 5000, 10000] : [1000, 2000, 5000, 10000, 20000, 50000];
  let round = 0, score = 0;
  function play() {
    if (round >= 6) return gameEnd(area, 'shop', score, 'Chủ cửa hàng tài ba! 🏪');
    const two = g >= 3, its = sample(ITEMS, two ? 2 : 1).map(it => [...it, (g <= 2 ? ri(1, 9) : ri(2, 30)) * 1000]), total = its.reduce((s, x) => s + x[2], 0);
    const changeMode = g >= 3 && round % 2 === 1;
    if (changeMode) {
      const pay = [20000, 50000, 100000, 200000].find(v => v > total), ch = pay - total, opts = shuf([ch, ch + 1000, Math.max(1000, ch - 1000), ch + 10000]);
      area.innerHTML = `<div class="g-hud"><span>Khách ${round + 1}/6</span><span>⭐ ${score}</span></div><div class="shop-c">🧒 Khách mua: ${its.map(x => `<span class="it">${x[0]} ${x[1]} <b>${fmt(x[2])}đ</b></span>`).join('')}<p>Khách đưa <b>${fmt(pay)} đồng</b>. Gấu phải trả lại bao nhiêu?</p></div>
      <div class="g-opts">${opts.map(o => `<button class="g-opt" data-v="${o}">${fmt(o)}đ</button>`).join('')}</div>`;
      area.querySelectorAll('.g-opt').forEach(b => b.onclick = () => { const ok = +b.dataset.v === ch; b.classList.add(ok ? 'ok' : 'no'); if (ok) { score += 15; SND.ok(); } else { SND.no(); toast(`Tổng ${fmt(total)}đ, trả lại ${fmt(ch)}đ`); } round++; after(play, ok ? 800 : 1800); });
      return;
    }
    let tray = [];
    const draw = () => {
      const s = tray.reduce((a, b) => a + b, 0);
      area.innerHTML = `<div class="g-hud"><span>Khách ${round + 1}/6</span><span>⭐ ${score}</span></div>
      <div class="shop-c">🐼 Gấu muốn mua: ${its.map(x => `<span class="it">${x[0]} ${x[1]} <b>${fmt(x[2])}đ</b></span>`).join('')}<p>Bạn hãy chọn tiền để trả <b>đúng ${fmt(total)} đồng</b>.</p></div>
      <div class="tray">Khay: <b>${fmt(s)}đ</b> ${tray.map(n => `<span class="note sm">${fmt(n)}</span>`).join('')}</div>
      <div class="notes">${notes.map(n => `<button class="note" data-n="${n}">${fmt(n)}<small>đồng</small></button>`).join('')}</div>
      <div class="actions"><button class="btn ghost" id="clr">Xóa khay</button><button class="btn" id="pay">Trả tiền</button></div>`;
      area.querySelectorAll('.note[data-n]').forEach(b => b.onclick = () => { tray.push(+b.dataset.n); SND.tap(); draw(); });
      $('#clr').onclick = () => { tray = []; draw(); };
      $('#pay').onclick = () => { if (s === total) { score += 10 + Math.max(0, 5 - tray.length); SND.ok(); round++; toast('Đúng rồi! 🎉'); after(play, 600); } else { SND.no(); toast(s > total ? 'Trả thừa rồi!' : 'Chưa đủ tiền!'); } };
    };
    draw();
  }
  play();
};

/* 9. Gấu nhớ nhạc (Simon) */
GAME_FN.simon = (area) => {
  const PADS = [['🐼', '#66bb6a'], ['🎋', '#ffca28'], ['🍎', '#ef5350'], ['💧', '#42a5f5']];
  let seq = [], idx = 0, lock = true;
  area.innerHTML = `<div class="g-hud"><span>Độ dài: <b id="ln">0</b></span></div><p class="g-tip" id="tip">Nhìn kỹ và nhớ thứ tự nhé!</p>
  <div class="simon">${PADS.map((p, i) => `<button class="pad" data-i="${i}" style="--c:${p[1]}">${p[0]}</button>`).join('')}</div>`;
  const flash = i => { const b = area.querySelector(`.pad[data-i="${i}"]`); b.classList.add('lit'); SND.note(i); setTimeout(() => b.classList.remove('lit'), 380); };
  const playSeq = () => { lock = true; $('#tip').textContent = 'Gấu đang bấm…'; seq.forEach((i, k) => after(() => flash(i), 600 + k * 600)); after(() => { lock = false; idx = 0; $('#tip').textContent = 'Đến lượt bạn!'; }, 600 + seq.length * 600); };
  const grow = () => { seq.push(ri(0, 3)); $('#ln').textContent = seq.length; playSeq(); };
  area.querySelectorAll('.pad').forEach(b => b.onclick = () => {
    if (lock) return; const i = +b.dataset.i; flash(i);
    if (i !== seq[idx]) { SND.no(); return gameEnd(area, 'simon', (seq.length - 1) * 10, `Bạn nhớ được dãy dài ${seq.length - 1}!`); }
    idx++; if (idx === seq.length) { lock = true; after(grow, 700); }
  });
  grow();
};

/* 10. Gấu thám tử chữ */
GAME_FN.words = (area, g) => {
  const pool = shuf(wordsForGrade(g).filter(w => /^[a-z]{3,9}$/i.test(w[0])));
  let round = 0, score = 0;
  function play() {
    if (round >= 5 || !pool.length) return gameEnd(area, 'words', score, 'Thám tử từ vựng! 🕵️');
    const [en, vi, emo] = pool.pop(), word = en.toLowerCase(); let lives = 6; const got = new Set();
    const draw = () => {
      const shown = [...word].map(ch => got.has(ch) ? ch : '_');
      area.innerHTML = `<div class="g-hud"><span>Từ ${round + 1}/5</span><span>${'🎋'.repeat(lives)}${'▫️'.repeat(6 - lives)}</span><span>⭐ ${score}</span></div>
      <div class="w-clue"><span class="big-emo">${emo}</span><p>Gợi ý: <b>${vi}</b> · ${word.length} chữ cái</p><button class="say" data-say="${en}">🔊 Nghe</button></div>
      <div class="w-word">${shown.map(c => `<span>${c}</span>`).join('')}</div>
      <div class="kb">${'abcdefghijklmnopqrstuvwxyz'.split('').map(ch => `<button class="kk ${got.has(ch) ? (word.includes(ch) ? 'ok' : 'no') : ''}" data-c="${ch}" ${got.has(ch) ? 'disabled' : ''}>${ch}</button>`).join('')}</div>`;
      area.querySelectorAll('.kk').forEach(b => b.onclick = () => {
        const ch = b.dataset.c; got.add(ch);
        if (word.includes(ch)) SND.ok(); else { lives--; SND.no(); }
        if ([...word].every(c => got.has(c))) { score += 10 + lives * 2; speak(en); toast(`🎉 ${en} = ${vi}`); round++; return after(play, 1200); }
        if (lives <= 0) { toast(`Từ đúng là: ${en}`); round++; return after(play, 1600); }
        draw();
      });
    };
    draw();
  }
  play();
};

/* 11. Đấu với Gấu máy */
GAME_FN.battle = (area, g) => {
  let me_ = 5, bot = 5, cur, botT, roundDone, score = 0;
  const lv = Math.min(3, Math.max(1, Math.round(g / 3)));
  function draw(msg = '') {
    area.innerHTML = `<div class="arena"><div class="fighter"><div>${panda(80, 'f-me')}</div><b>Bạn</b><div class="hp">${'❤️'.repeat(me_)}${'🤍'.repeat(5 - me_)}</div></div><div class="vs">VS</div>
    <div class="fighter"><div>${panda(80, 'robot f-bot')}</div><b>Gấu máy 🤖</b><div class="hp">${'❤️'.repeat(bot)}${'🤍'.repeat(5 - bot)}</div></div></div>
    <p class="g-tip" id="bmsg">${msg || 'Giải nhanh hơn Gấu máy để tấn công!'}</p><div class="g-q" id="q"></div><div class="g-opts" id="o"></div>`;
  }
  function round() {
    if (me_ <= 0 || bot <= 0) return gameEnd(area, 'battle', score + me_ * 10, bot <= 0 ? 'Bạn đã thắng Gấu máy! 🏆' : 'Gấu máy thắng rồi, đấu lại nhé!');
    roundDone = false; cur = quickQ(g); draw();
    $('#q').textContent = cur.q + ' = ?';
    $('#o').innerHTML = choicesFor(cur.a).map(x => `<button class="g-opt" data-v="${x}">${fmt(x)}</button>`).join('');
    area.querySelectorAll('.g-opt').forEach(b => b.onclick = () => {
      if (roundDone) return;
      if (+b.dataset.v === cur.a) { roundDone = true; clearTimeout(botT); bot--; score += 10; SND.ok(); b.classList.add('ok'); hit('.f-bot'); $('#bmsg').textContent = '💥 Bạn tấn công thành công!'; after(round, 1000); }
      else { roundDone = true; clearTimeout(botT); me_--; SND.no(); b.classList.add('no'); hit('.f-me'); $('#bmsg').textContent = `Sai rồi! Gấu máy phản công. (Đáp án: ${fmt(cur.a)})`; after(round, 1500); }
    });
    const delay = (7.5 - lv * 1.3 + Math.random() * 2.5) * 1000;
    botT = after(() => { if (roundDone) return; if (Math.random() < .78) { roundDone = true; me_--; SND.no(); hit('.f-me'); $('#bmsg').textContent = `🤖 Gấu máy giải nhanh hơn! (Đáp án: ${fmt(cur.a)})`; after(round, 1500); } else { $('#bmsg').textContent = '🤖 Gấu máy trả lời sai! Nhanh lên nào!'; } }, delay);
  }
  function hit(sel) { const el = area.querySelector(sel); if (el) { el.classList.add('shake'); } }
  round();
};
