// Kiểm tra Mục tiêu tuần (nha.js), Tết của Gấu (tet.js), lượt leo Tháp nghỉ giữa chừng, độ khó. Chạy: node tools/vuicheck.js .
const fs = require('fs'), path = require('path'), vm = require('vm'), root = process.argv[2] || '.';
const src = fs.readFileSync(path.join(__dirname, 'advcheck2.js'), 'utf8'), i = src.indexOf('const res = '), m = {};
new Function('require', 'process', '__dirname', 'm', src.slice(0, i) + ';m.ctx=ctx;')(require, process, __dirname, m); m.ctx.T0 = Date.now();
const r = vm.runInContext(`(() => { const bad = []; let ok = 0; const T = (n, c, x) => c ? ok++ : bad.push(n + ' ' + JSON.stringify(x === undefined ? '' : x));
  DB.profiles = []; const mk = (n, g) => { newProfile(n, g, 'green'); return DB.profiles.find(p => p.name === n); }, a = mk('Bé A', 3), b = mk('Bé B', 5), t = todayStr(); DB.current = a.id;
  const set = (p, n) => { p.tk = { d: { [t]: { toan: [n, n + 5, 1, 60] } }, k: {} }; };
  set(a, 500); set(b, 10); let S = NHA.state(); T('một bé học hộ không đủ', S.L.length === 2 && !S.steps[0].ok && S.steps[0].have === 110, S.steps[0]);
  set(b, 60); S = NHA.state(); T('cùng góp thì đủ mốc 1', S.steps[0].ok && !S.steps[1].ok, S); const l0 = a.bamboo; T('nhận quà', NHA.take(a, 0) && a.bamboo === l0 + 30 && !NHA.take(a, 0) && !NHA.take(a, 1)); T('bé kia vẫn nhận được', NHA.ready(b) === 1);
  b.tk.d = { '2020-01-01': { toan: [99, 99, 1, 1] } }; T('bé nghỉ học lâu không tính', NHA.state().L.length === 1);
  TET.force = true; const L = TET.QUIZ; T('câu đố', L.length >= 35 && L.every(q => q[2].length === 3 && new Set([q[1], ...q[2]]).size === 4 && q[3]), L.filter(q => q[2].length !== 3)); T('câu đố trùng', new Set(L.map(q => q[0] + q[1])).size === L.length);
  ROUTE.name = 'quiz'; ROUTE.args = {}; let o = giveRewards(a, 9, 10, 'lesson'); T('hoa nở', a.tet.b === 2 && o.some(x => /mai/.test(x)), o); giveRewards(a, 3, 10, 'lesson'); T('dưới 5 điểm không nở', a.tet.b === 2); giveRewards(a, 9, 10, 'game'); T('trò chơi không nở', a.tet.b === 2);
  for (let i = 0; i < 9; i++) giveRewards(a, 10, 10, 'lesson'); T('tối đa mỗi ngày', a.tet.b === 8, a.tet); T('lì xì', TET.open(a, 0) && !TET.open(a, 0) && !TET.open(a, 1)); a.tet.b = 90; for (let i = 1; i < TET.LX.length; i++) { const g = TET.open(a, i); T('lì xì ' + i, g && g.length && !/undefined/.test(g.join()), g); } T('có đồ mặc', a.ward.own.includes('t9'));
  const M = TET.mix({ y: 2027, b: 5, got: [0], d: 'x', n: 1, qz: '2027-02-01' }, { y: 2027, b: 9, got: [1], d: 'x', n: 2 }); T('gộp hai máy', M.b === 9 && M.got.length === 2 && M.qz === '2027-02-01', M); TET.force = false;
  const A = ADVENTURE; A.J(a); T('chưa có lượt', !A.runOf(a)); A.keepRun(a, { n: 4, hp: 90, used: { heal: true }, bl: { atk: 1 } }); let R = A.runOf(a); T('leo tiếp', R.n === 4 && R.hp === 90 && R.used.heal && R.bl.atk === 1 && !R.hurt, R);
  A.keepRun(a, { n: 4, hp: 90 }, 1); R = A.runOf(a); T('thoát giữa trận', R.n === 4 && R.hp === 60 && R.hurt, R); A.keepRun(a, { n: 3, hp: 90 }, 1); R = A.runOf(a); T('thoát giữa kho báu', R.n === 4 && R.hp === 90, R); A.keepRun(a, { n: 2, hp: 90 }, 1); T('tầng nghỉ', A.runOf(a).n === 2); A.keepRun(a, null); T('hết lượt', !A.runOf(a));
  const f = d => { a.df = d; return [A.foe(3, 5), A.towerFoe(12)]; }, e = f(-1), n = f(0), h = f(1); T('độ khó', [0, 1].every(i => e[i].hp < n[i].hp && n[i].hp < h[i].hp && e[i].atk < n[i].atk && n[i].atk < h[i].atk));
  return { ok, bad }; })()`, m.ctx);
r.bad.forEach(x => console.log('SAI', x)); console.log('đạt', r.ok, 'sai', r.bad.length); process.exit(r.bad.length ? 1 : 0);
