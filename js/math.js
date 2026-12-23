/* PandaSchool – bộ sinh câu hỏi Toán lớp 1–9 (bám mục lục Kết nối tri thức).
   Mỗi "kỹ năng" trả về 1 câu hỏi: {type:'mc'|'input', q, ch, a | ans, ex, art}.
   Câu hỏi được tạo ngẫu nhiên nên mỗi lần học là một đề mới. */
'use strict';

/* ===== khuôn câu hỏi ===== */
/** giá trị của một lựa chọn là số hoặc phân số (1/2, 0,5, 1.000…); không phải số thì null */
function numVal(t) {
  t = String(t).replace(/<span class="fr"><[bi]>(.*?)<\/[bi]><[bi]>(.*?)<\/[bi]><\/span>/g, ' $1/$2').replace(/<[^>]+>/g, '').replace(/−/g, '-').trim();
  const n = s => +s.replace(/\.(?=\d{3}(\D|$))/g, '').replace(',', '.');
  let m; if (m = t.match(/^(-?)\s*([\d.]+)\s*\/\s*([\d.]+)$/)) return (m[1] ? -1 : 1) * n(m[2]) / n(m[3]);
  return /^-?\d[\d.]*(,\d+)?$/.test(t) ? n(t) : null;
}
/** viết công thức đúng quy ước: 1x → x, bỏ + 0x và + 0, dấu trừ dài trước số */
const alg = s => {
  s = String(s); if (!/\d[xy]|[xy] |[=;(] ?-\d|^-\d/.test(s)) return s;
  return s.replace(/<[^>]*>|[^<]+/g, t => t[0] === '<' ? t : t.replace(/(^|[^\d,.\w])1(?=[xy](?![a-zà-ỹ]))/g, '$1').replace(/ [+−] 0[xy](?![\w²³])/g, '').replace(/([xy][²³]?|[xy]) [+−] 0(?=$|[ .;)]|,(?!\d))/g, '$1').replace(/(^|[=;(·:,] ?)-(?=\d|[xy](?![a-zà-ỹ]))/g, '$1−'));
};
function Q(q, correct, wrongs, ex = '', art = '') {
  correct = alg(correct); q = alg(q); ex = alg(ex);
  let w = [...new Set(wrongs.map(alg))].filter(x => x !== correct && !/NaN|undefined|Infinity/.test(x));
  // bỏ đáp án sai có giá trị bằng đáp án đúng (1/2 và 10/20), trừ câu hỏi về rút gọn
  const cv = numVal(correct);
  if (cv !== null && !/rút gọn|tối giản|tử số và mẫu số|hơn tử số|hơn mẫu số/i.test(q)) {
    w = w.filter(x => { const v = numVal(x); return v === null || Math.abs(v - cv) > 1e-9; });
    const F = correct.match(/^<span class="fr"><b>(\d+)<\/b><b>(\d+)<\/b><\/span>$/);
    if (F && w.length && w.length < 3) for (const [a, b] of [[+F[1] + 1, +F[2]], [+F[1], +F[2] + 1], [+F[1] + 1, +F[2] + 2], [+F[1], +F[2] + 3]]) {
      if (w.length >= 3) break;
      if (Math.abs(a / b - cv) > 1e-9 && a !== b && !w.some(x => { const v = numVal(x); return v !== null && Math.abs(v - a / b) < 1e-9; })) w.push(fr(a, b));
    }
  }
  w = shuf(w).slice(0, 3);
  const ch = shuf([correct, ...w]);
  return { type: 'mc', q, ch, a: ch.indexOf(correct), ex, art };
}
function nearN(c, min = 0) {
  const dp = (String(c).split('.')[1] || '').length, u = Math.pow(10, -dp);
  const mag = Math.abs(c) >= 100 ? [1, 10, 100, 2, 20] : [1, 2, 10, 3, 5];
  const s = new Set();
  for (const d of shuf([...mag, ...mag.map(x => -x)])) { const v = +(c + d * u).toFixed(dp); if (v >= min && v !== c) s.add(v); if (s.size >= 3) break; }
  let k = 1; while (s.size < 3) { s.add(+(c + k * u * 7).toFixed(dp)); k++; }
  return [...s];
}
/** câu hỏi đáp án là số: lúc trắc nghiệm, lúc tự nhập bằng bàn phím số */
function NUM(q, c, ex = '', art = '', o = {}) {
  const f = v => fmt(v) + (o.u ? (o.u === '°' ? '°' : ' ' + o.u) : '');
  if (o.inp !== 0 && Math.random() < (o.inp ?? .35)) return { type: 'input', q: alg(q), ans: String(c), unit: o.u || '', ex: alg(ex), art };
  return Q(q, f(c), (o.w || []).concat(nearN(c, o.min ?? (o.u && o.u !== '°C' && c >= 1 ? 1 : 0))).map(v => typeof v === 'number' ? f(v) : v), ex, art);
}
/** Lời giải toán có lời văn theo mẫu vở (sách KNTT): Bài giải → mỗi bước một câu lời giải + một phép tính (đơn vị) → Đáp số.
 *  BG([[câu lời giải, phép tính], ...], 'đáp số', 'ghi nhớ (tùy chọn)'). Câu lời giải để '' nếu bước chỉ có phép tính. */
/** chèn dấu chấm hàng nghìn cho số viết liền từ 4 chữ số (bỏ qua số trong thẻ HTML) */
const dotNum = s => String(s).replace(/<[^>]*>|[\d.,]*\d/g, x => /^\d{4,}(,\d+)?$/.test(x) ? x.replace(/^\d+/, d => fmt(+d)) : x);
function BG(steps, ds, nb = '') {
  return `<div class="bg"><b class="bg-h">Bài giải</b>${steps.map(([l, p]) => [l, dotNum(p)]).map(([l, p]) => (l ? `<div class="bg-l">${l}</div>` : '') + `<div class="bg-pt">${p}</div>`).join('')}<div class="bg-ds"><u>Đáp số</u>: ${dotNum(ds)}.</div>${nb ? `<div class="bg-nb">💡 ${nb}</div>` : ''}</div>`;
}
const fr = (n, d) => d === 1 ? fmt(n) : `<span class="fr"><b>${fmt(n)}</b><b>${fmt(d)}</b></span>`;
const frS = (n, d) => d === 1 ? String(n) : n + '/' + d; // dạng gõ được
const reduce = (n, d) => { const g = gcd(n, d) || 1; if (d / g < 0) return [-n / g, -d / g]; return [n / g, d / g]; };
const svgWrap = (w, h, inner) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" class="art-svg">${inner}</svg>`;
const T = (x, y, s, size = 15, anchor = 'middle', col = '#2d3a2e') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="800" text-anchor="${anchor}" fill="${col}">${s}</text>`;
const NAMES = ['Lan', 'Mai', 'Nam', 'Hùng', 'Hoa', 'Minh', 'An', 'Bình', 'Linh', 'Tú', 'Phúc', 'Thảo', 'Long', 'Khánh', 'Vy', 'Huy'];
const ITEMS = ['viên bi', 'quyển truyện', 'cái kẹo', 'bông hoa', 'quả cam', 'cái bút', 'chiếc nhãn vở'];
const EMO = ['🍎', '🍊', '🐟', '⭐', '🌸', '🎈', '🐥', '🍓', '🎋', '🐼'];

/* ===== hình vẽ dùng chung ===== */
function clockSVG(h, m) {
  let tk = '', nb = '';
  for (let i = 0; i < 60; i++) { const a = i * 6 * Math.PI / 180, r1 = i % 5 ? 84 : 77; tk += `<line x1="${100 + Math.sin(a) * r1}" y1="${100 - Math.cos(a) * r1}" x2="${100 + Math.sin(a) * 90}" y2="${100 - Math.cos(a) * 90}" stroke="#6d7d6e" stroke-width="${i % 5 ? 1 : 2.5}"/>`; }
  for (let i = 1; i <= 12; i++) { const a = i * 30 * Math.PI / 180; nb += T(100 + Math.sin(a) * 65, 100 - Math.cos(a) * 65 + 7, i, 19); }
  const ha = ((h % 12) + m / 60) * 30 * Math.PI / 180, ma = m * 6 * Math.PI / 180;
  return `<svg viewBox="0 0 200 200" width="190" height="190" class="art-svg"><circle cx="100" cy="100" r="96" fill="#fff" stroke="#4caf50" stroke-width="7"/>${tk}${nb}
  <line x1="100" y1="100" x2="${100 + Math.sin(ha) * 42}" y2="${100 - Math.cos(ha) * 42}" stroke="#2d3a2e" stroke-width="7" stroke-linecap="round"/>
  <line x1="100" y1="100" x2="${100 + Math.sin(ma) * 68}" y2="${100 - Math.cos(ma) * 68}" stroke="#e53935" stroke-width="4" stroke-linecap="round"/><circle cx="100" cy="100" r="6" fill="#2d3a2e"/></svg>`;
}
function rectSVG(lt, lr, w = 160, h = 90, fill = '#e8f5e9') {
  return svgWrap(w + 90, h + 40, `<rect x="20" y="24" width="${w}" height="${h}" rx="3" fill="${fill}" stroke="#2e7d32" stroke-width="4"/>${T(20 + w / 2, 17, lt)}${T(w + 28, 24 + h / 2 + 5, lr, 15, 'start')}`);
}
function emojiRow(e, n) { return `<div class="emo-row">${Array.from({ length: n }, () => `<span>${e}</span>`).join('')}</div>`; }
function barChart(labels, vals, unit = '') {
  const W = 300, H = 170, mx = Math.max(...vals) * 1.15, bw = (W - 40) / labels.length;
  let s = `<line x1="30" y1="10" x2="30" y2="${H - 30}" stroke="#555"/><line x1="30" y1="${H - 30}" x2="${W}" y2="${H - 30}" stroke="#555"/>`;
  labels.forEach((l, i) => {
    const h = vals[i] / mx * (H - 45), x = 38 + i * bw;
    s += `<rect x="${x}" y="${H - 30 - h}" width="${bw - 14}" height="${h}" rx="4" fill="${['#66bb6a', '#ffca28', '#42a5f5', '#ef5350', '#ab47bc'][i % 5]}"/>` + T(x + (bw - 14) / 2, H - 34 - h, vals[i] + unit, 12) + T(x + (bw - 14) / 2, H - 12, l, 12);
  });
  return svgWrap(W, H, s);
}
function tableHTML(head, rows) { return `<table class="qtable"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`; }
function shapeSVG(kind, fill = '#c8e6c9') {
  const st = `fill="${fill}" stroke="#2e7d32" stroke-width="4"`;
  const m = {
    'hình vuông': `<rect x="30" y="20" width="90" height="90" ${st}/>`,
    'hình tròn': `<circle cx="75" cy="65" r="48" ${st}/>`,
    'hình tam giác': `<polygon points="75,15 130,112 20,112" ${st}/>`,
    'hình chữ nhật': `<rect x="10" y="30" width="130" height="70" ${st}/>`,
    'hình tứ giác': `<polygon points="25,30 120,15 135,105 15,110" ${st}/>`,
    'hình bình hành': `<polygon points="40,25 140,25 110,105 10,105" ${st}/>`,
    'hình thoi': `<polygon points="75,22 142,65 75,108 8,65" ${st}/>`,
    'hình thang': `<polygon points="45,25 105,25 140,105 10,105" ${st}/>`,
    'hình lục giác': `<polygon points="45,15 105,15 135,65 105,115 45,115 15,65" ${st}/>`,
  };
  return svgWrap(150, 130, m[kind]);
}
function solidSVG(kind) {
  const st = 'fill="#c8e6c9" stroke="#2e7d32" stroke-width="3"';
  const m = {
    'khối lập phương': `<polygon points="30,45 90,45 90,105 30,105" ${st}/><polygon points="30,45 55,20 115,20 90,45" fill="#a5d6a7" stroke="#2e7d32" stroke-width="3"/><polygon points="90,45 115,20 115,80 90,105" fill="#81c784" stroke="#2e7d32" stroke-width="3"/>`,
    'khối hộp chữ nhật': `<polygon points="15,50 105,50 105,105 15,105" ${st}/><polygon points="15,50 40,25 130,25 105,50" fill="#a5d6a7" stroke="#2e7d32" stroke-width="3"/><polygon points="105,50 130,25 130,80 105,105" fill="#81c784" stroke="#2e7d32" stroke-width="3"/>`,
    'khối trụ': `<rect x="35" y="25" width="70" height="80" fill="#c8e6c9"/><line x1="35" y1="25" x2="35" y2="105" stroke="#2e7d32" stroke-width="3"/><line x1="105" y1="25" x2="105" y2="105" stroke="#2e7d32" stroke-width="3"/><ellipse cx="70" cy="105" rx="35" ry="11" ${st}/><ellipse cx="70" cy="25" rx="35" ry="11" fill="#a5d6a7" stroke="#2e7d32" stroke-width="3"/>`,
    'khối cầu': `<circle cx="70" cy="65" r="48" ${st}/><ellipse cx="70" cy="65" rx="48" ry="14" fill="none" stroke="#2e7d32" stroke-width="2" stroke-dasharray="5 4"/>`,
  };
  return svgWrap(140, 125, m[kind]);
}
function fracShapeSVG(n, d) {
  let s = '';
  const w = Math.min(44, 280 / d);
  for (let i = 0; i < d; i++) s += `<rect x="${10 + i * w}" y="15" width="${w}" height="60" fill="${i < n ? '#66bb6a' : '#fff'}" stroke="#2e7d32" stroke-width="3"/>`;
  return svgWrap(20 + d * w, 90, s);
}

/* ===== KỸ NĂNG ===== */
const SK = {};

/* --- số và đếm --- */
SK.count = ({ max = 10 }) => { const n = ri(1, max), e = pick(EMO); return NUM('Có bao nhiêu hình dưới đây?', n, `Đếm lần lượt từng hình: có ${n} hình.`, emojiRow(e, n), { inp: 0, min: 1 }); };
SK.compare = ({ max = 10, min = 0 }) => {
  const a = ri(min, max); let b = Math.random() < .15 ? a : ri(min, max); const s = a > b ? '>' : a < b ? '<' : '=';
  return Q(`Điền dấu thích hợp: <b>${fmt(a)} … ${fmt(b)}</b>`, s, ['<', '>', '='], `${fmt(a)} ${s} ${fmt(b)}. ${max >= 1000 ? 'So sánh số chữ số trước, rồi so từng hàng từ trái sang phải.' : ''}`);
};
SK.moreLess = () => {
  const a = ri(2, 9), b = ri(2, 9), e1 = pick(EMO), e2 = pick(EMO.filter(x => x !== e1));
  const c = a > b ? `${e1} nhiều hơn ${e2}` : a < b ? `${e1} ít hơn ${e2}` : `${e1} và ${e2} bằng nhau`;
  return Q('Nhận xét nào đúng?', c, [`${e1} nhiều hơn ${e2}`, `${e1} ít hơn ${e2}`, `${e1} và ${e2} bằng nhau`], `Có ${a} ${e1} và ${b} ${e2}.`, emojiRow(e1, a) + emojiRow(e2, b));
};
SK.split = ({ max = 10 }) => { const n = ri(3, max), a = ri(1, n - 1); return NUM(`${n} gồm ${a} và mấy?`, n - a, `${a} + ${n - a} = ${n}, nên ${n} gồm ${a} và ${n - a}.`, emojiRow('🔵', a) + emojiRow('🟢', n - a), { min: 0 }); };
SK.place2 = () => {
  const t = ri(1, 9), u = ri(0, 9), n = t * 10 + u, k = ri(0, 2);
  if (k === 0) return NUM(`Số gồm ${t} chục và ${u} đơn vị là số nào?`, n, `${t} chục = ${t * 10}; ${t * 10} + ${u} = ${n}`, '', { w: [u * 10 + t] });
  if (k === 1) return NUM(`Số ${n} gồm mấy chục?`, t, `${n} = ${t} chục và ${u} đơn vị.`, '', { inp: 0 });
  return NUM(`Số liền sau của ${n} là số nào?`, n + 1, `Số liền sau thì thêm 1: ${n} + 1 = ${n + 1}`);
};
SK.seq = ({ max = 100, step = 1 }) => {
  const st = pick(Array.isArray(step) ? step : [step]), a = ri(0, Math.max(0, max - 5 * st)), arr = [0, 1, 2, 3, 4].map(i => a + i * st), hole = ri(1, 4);
  const shown = arr.map((v, i) => i === hole ? '<b class="hole">?</b>' : fmt(v)).join(' ; ');
  return NUM(`Điền số còn thiếu: ${shown}`, arr[hole], `Mỗi số hơn số trước ${st} đơn vị.`);
};
SK.neighbor = ({ max = 100 }) => {
  const n = ri(2, max - 1), after = Math.random() < .5;
  return NUM(`Số liền ${after ? 'sau' : 'trước'} của <b>${fmt(n)}</b> là số nào?`, after ? n + 1 : n - 1, `Số liền ${after ? 'sau hơn' : 'trước kém'} số đã cho 1 đơn vị.`);
};
SK.place3 = ({ digits = 3 }) => {
  const names = ['đơn vị', 'chục', 'trăm', 'nghìn', 'chục nghìn', 'trăm nghìn', 'triệu', 'chục triệu', 'trăm triệu'];
  const d = Array.from({ length: digits }, (_, i) => i === 0 ? ri(1, 9) : ri(0, 9)), n = +d.join('');
  const k = ri(0, 2);
  if (k === 0) {
    const parts = d.map((v, i) => `${v} ${names[digits - 1 - i]}`).join(', ');
    return NUM(`Số gồm ${parts} là số nào?`, n, `Viết lần lượt các chữ số từ hàng cao nhất: ${fmt(n)}`, '', { inp: .5 });
  }
  if (k === 1) {
    // chỉ hỏi chữ số khác 0 và xuất hiện đúng một lần, để câu hỏi có một đáp án duy nhất
    const ok = d.map((_, i) => i).filter(i => d[i] && d.indexOf(d[i]) === d.lastIndexOf(d[i]));
    if (!ok.length) return SK.place3({ digits });
    const pos = pick(ok), e = digits - 1 - pos, val = d[pos] * Math.pow(10, e), ex = `Chữ số ${d[pos]} ở hàng ${names[e]} nên có giá trị ${fmt(val)}.`;
    if (Math.random() < .5) return Q(`Trong số <b>${fmt(n)}</b>, chữ số ${d[pos]} thuộc hàng nào?`, 'Hàng ' + names[e], shuf(names.slice(0, Math.max(digits, 4)).filter((_, i) => i !== e)).slice(0, 3).map(x => 'Hàng ' + x), ex);
    return Q(`Trong số <b>${fmt(n)}</b>, chữ số ${d[pos]} có giá trị là bao nhiêu?`, fmt(val), shuf(names.slice(0, Math.max(digits, 4)).map((_, i) => i).filter(i => i !== e)).slice(0, 3).map(i => fmt(d[pos] * Math.pow(10, i))), ex);
  }
  const sum = d.map((v, i) => v * Math.pow(10, digits - 1 - i)).filter(v => v).map(fmt).join(' + ');
  return Q(`Viết số <b>${fmt(n)}</b> thành tổng:`, sum, [d.map((v, i) => v).join(' + '), d.map((v, i) => v * Math.pow(10, digits - 2 - i < 0 ? 0 : digits - 2 - i)).filter(v => v).map(fmt).join(' + '), swapSum(d)], `${fmt(n)} = ${sum}`);
};
/** tổng sai: hai chữ số bị đổi hàng cho nhau (không dùng cách đổi chỗ các số hạng, vì tổng đó vẫn đúng) */
function swapSum(d) {
  const L = []; d.forEach((x, i) => d.forEach((y, j) => { if (i < j && x !== y) L.push([i, j]); }));
  const e = d.slice(); if (L.length) { const [i, j] = pick(L);[e[i], e[j]] = [e[j], e[i]]; } else e[e.length - 1] = (e[e.length - 1] + 1) % 10;
  return e.map((v, i) => v * Math.pow(10, d.length - 1 - i)).filter(v => v).map(fmt).join(' + ');
}
SK.bigCompare = ({ digits = 4 }) => {
  const lo = Math.pow(10, digits - 1), hi = Math.pow(10, digits) - 1;
  if (Math.random() < .5) return SK.compare({ min: lo, max: hi });
  const s = new Set(); while (s.size < 4) s.add(ri(lo, hi)); const a = [...s], big = Math.random() < .5, v = big ? Math.max(...a) : Math.min(...a);
  return Q(`Số nào ${big ? 'lớn' : 'bé'} nhất: ${a.map(fmt).join(' ; ')}?`, fmt(v), a.map(fmt), 'So sánh từ hàng cao nhất; hàng nào lớn hơn thì số đó lớn hơn.');
};
SK.round = ({ to = [10, 100], max = Infinity }) => {
  const r = pick(to); let n; do n = ri(r, Math.min(r * 99, max)); while (n % r === 0);
  const v = Math.round(n / r) * r, names = { 10: 'chục', 100: 'trăm', 1000: 'nghìn', 10000: 'chục nghìn', 100000: 'trăm nghìn' };
  return NUM(`Làm tròn số <b>${fmt(n)}</b> đến hàng ${names[r]}.`, v, `Xét chữ số ngay sau hàng ${names[r]}: bé hơn 5 thì làm tròn xuống, từ 5 trở lên thì làm tròn lên. Kết quả: ${fmt(v)}`, '', { w: [n < v ? v - r : v + r, n < v ? v + r : v - r, v + 2 * r].filter(x => x > 0 || r <= n) });
};
SK.evenOdd = () => { const n = ri(10, 9999), e = n % 2 === 0; return Q(`Số <b>${fmt(n)}</b> là số chẵn hay số lẻ?`, e ? 'Số chẵn' : 'Số lẻ', ['Số chẵn', 'Số lẻ'], `Chữ số tận cùng là ${n % 10}, ${e ? 'chia hết cho 2 nên là số chẵn' : 'không chia hết cho 2 nên là số lẻ'}.`); };
const ROMAN = n => { const m = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']]; let s = ''; for (const [v, r] of m) while (n >= v) { s += r; n -= v; } return s; };
SK.roman = ({ max = 20 }) => {
  const n = ri(1, max), w = [n - 1, n + 1, n + 2, n - 2].filter(x => x > 0);
  if (Math.random() < .5) return Q(`Số <b>${n}</b> viết bằng chữ số La Mã là?`, ROMAN(n), w.map(ROMAN), `Nhớ: I = 1, V = 5, X = 10${max > 20 ? ', L = 50, C = 100' : ''}. ${n} = ${ROMAN(n)}`);
  return NUM(`Chữ số La Mã <b>${ROMAN(n)}</b> là số mấy?`, n, `I = 1, V = 5, X = 10. ${ROMAN(n)} = ${n}`, '', { inp: 0, min: 1 });
};

/* --- cộng trừ --- */
SK.add = ({ a = [1, 9], b = [1, 9], max = 10, carry }) => {
  let x, y, g = 0;
  do { x = ri(...a); y = ri(...b); g++; } while (g < 200 && (x + y > max || (carry === true && (x % 10) + (y % 10) < 10) || (carry === false && hasCarry(x, y))));
  return NUM(`${fmt(x)} + ${fmt(y)} = ?`, x + y, `${fmt(x)} + ${fmt(y)} = ${fmt(x + y)}.${x + y >= 100 ? ' Đặt tính thẳng cột, cộng từ phải sang trái, nhớ sang hàng bên trái.' : ''}`, '', { inp: .45 });
};
function hasCarry(x, y) { while (x || y) { if ((x % 10) + (y % 10) >= 10) return true; x = Math.floor(x / 10); y = Math.floor(y / 10); } return false; }
function hasBorrow(x, y) { while (y) { if ((x % 10) < (y % 10)) return true; x = Math.floor(x / 10); y = Math.floor(y / 10); } return false; }
SK.sub = ({ a = [2, 10], b = [1, 9], borrow }) => {
  let x, y, g = 0;
  do { x = ri(...a); y = ri(...b); g++; } while (g < 200 && (y > x || (borrow === true && !hasBorrow(x, y)) || (borrow === false && hasBorrow(x, y))));
  return NUM(`${fmt(x)} − ${fmt(y)} = ?`, x - y, `${fmt(x)} − ${fmt(y)} = ${fmt(x - y)}.${x >= 100 ? ' Trừ từ hàng đơn vị; hàng nào không đủ trừ thì mượn 1 ở hàng bên trái.' : ''}`, '', { inp: .45 });
};
SK.addsub = p => Math.random() < .5 ? SK.add(p) : SK.sub({ a: [p.b ? p.b[0] : 2, p.max || 10], b: p.b || [1, 9], borrow: p.carry });
SK.terms = () => {
  const a = ri(10, 90), b = ri(5, 60), add = Math.random() < .5;
  if (add) { const k = ri(0, 2), nm = ['số hạng', 'số hạng', 'tổng'], v = [a, b, a + b][k]; return Q(`Trong phép tính <b>${a} + ${b} = ${a + b}</b>, số <b>${v}</b> gọi là gì?`, nm[k], ['số hạng', 'tổng', 'hiệu', 'số trừ'], 'Số hạng + Số hạng = Tổng'); }
  const x = a + b, k = ri(0, 2), nm = ['số bị trừ', 'số trừ', 'hiệu'], v = [x, b, a][k];
  return Q(`Trong phép tính <b>${x} − ${b} = ${a}</b>, số <b>${v}</b> gọi là gì?`, nm[k], ['số bị trừ', 'số trừ', 'hiệu', 'tổng'], 'Số bị trừ − Số trừ = Hiệu');
};
SK.diffMore = () => { const a = ri(20, 99), b = ri(5, a - 5); return NUM(`Số <b>${a}</b> hơn số <b>${b}</b> bao nhiêu đơn vị?`, a - b, `Muốn biết hơn bao nhiêu, ta lấy số lớn trừ số bé: ${a} − ${b} = ${a - b}`); };
SK.findAddSub = ({ max = 1000 }) => {
  const t = ri(0, 2), x = ri(10, max / 2 | 0), a = ri(10, max / 2 | 0);
  if (t === 0) return NUM(`<b>? + ${a} = ${x + a}</b>. Số cần điền là:`, x, `Muốn tìm số hạng, lấy tổng trừ số hạng kia: ${x + a} − ${a} = ${x}`, '', { min: 1 });
  if (t === 1) return NUM(`<b>? − ${a} = ${x}</b>. Số cần điền là:`, x + a, `Muốn tìm số bị trừ, lấy hiệu cộng số trừ: ${x} + ${a} = ${x + a}`, '', { min: 1 });
  return NUM(`<b>${x + a} − ? = ${x}</b>. Số cần điền là:`, a, `Muốn tìm số trừ, lấy số bị trừ trừ hiệu: ${x + a} − ${x} = ${a}`, '', { min: 1 });
};
SK.wordAdd = ({ max = 100 }) => {
  const n1 = pick(NAMES), n2 = pick(NAMES.filter(x => x !== n1)), o = pick(ITEMS), t = ri(0, 3), hi = Math.max(10, max / 2 | 0);
  const a = ri(Math.min(5, hi - 1), hi), b = ri(2, Math.min(a - 1, hi));
  if (t === 0) return NUM(`${n1} có ${a} ${o}, ${n2} có ${b} ${o}. Hỏi cả hai bạn có bao nhiêu ${o}?`, a + b, `Gộp lại thì cộng: ${a} + ${b} = ${a + b} (${o})`);
  if (t === 1) return NUM(`${n1} có ${a} ${o}, ${n1} cho bạn ${b} ${o}. Hỏi ${n1} còn lại bao nhiêu ${o}?`, a - b, `Bớt đi thì trừ: ${a} − ${b} = ${a - b} (${o})`);
  if (t === 2) return NUM(`${n1} có ${a} ${o}. ${n2} có nhiều hơn ${n1} ${b} ${o}. Hỏi ${n2} có bao nhiêu ${o}?`, a + b, `"Nhiều hơn" thì cộng: ${a} + ${b} = ${a + b}`);
  return NUM(`${n1} có ${a} ${o}. ${n2} có ít hơn ${n1} ${b} ${o}. Hỏi ${n2} có bao nhiêu ${o}?`, a - b, `"Ít hơn" thì trừ: ${a} − ${b} = ${a - b}`);
};
SK.twoStep = ({ max = 1000 }) => {
  const t = ri(0, 2);
  if (t === 0) { const a = ri(200, max * .9 | 0), b = ri(20, a / 3 | 0), c = ri(20, a / 3 | 0); return NUM(`Cửa hàng có ${fmt(a)} kg gạo. Buổi sáng bán ${b} kg, buổi chiều bán ${c} kg. Hỏi cửa hàng còn lại bao nhiêu ki-lô-gam gạo?`, a - b - c, BG([['Cả hai buổi cửa hàng bán được số ki-lô-gam gạo là:', `${b} + ${c} = ${b + c} (kg)`], ['Cửa hàng còn lại số ki-lô-gam gạo là:', `${fmt(a)} − ${b + c} = ${fmt(a - b - c)} (kg)`]], `${fmt(a - b - c)} kg gạo`)); }
  if (t === 1) { const a = ri(4, 9), k = ri(3, 6), b = ri(5, 20); return NUM(`Mỗi hộp có ${a} cái bánh. Mẹ mua ${k} hộp và được tặng thêm ${b} cái. Hỏi mẹ có tất cả bao nhiêu cái bánh?`, a * k + b, BG([[`${k} hộp có số cái bánh là:`, `${a} × ${k} = ${a * k} (cái)`], ['Mẹ có tất cả số cái bánh là:', `${a * k} + ${b} = ${a * k + b} (cái)`]], `${a * k + b} cái bánh`)); }
  const a = ri(20, 60), b = ri(5, 20); return NUM(`Thùng thứ nhất có ${a} lít dầu, thùng thứ hai nhiều hơn thùng thứ nhất ${b} lít. Hỏi cả hai thùng có bao nhiêu lít dầu?`, a + a + b, BG([['Thùng thứ hai có số lít dầu là:', `${a} + ${b} = ${a + b} (l)`], ['Cả hai thùng có số lít dầu là:', `${a} + ${a + b} = ${2 * a + b} (l)`]], `${2 * a + b} l dầu`));
};

/* --- nhân chia --- */
SK.mulTable = ({ t = [2, 9] }) => {
  const a = Array.isArray(t) && t.length === 2 && t[1] - t[0] > 1 ? ri(...t) : pick([].concat(t)), b = ri(1, 10), k = ri(0, 3);
  if (k === 0) return NUM(`${a} × ${b} = ?`, a * b, `${a} × ${b} = ${a * b}. (Đọc bảng nhân ${a}.)`, '', { inp: .5 });
  if (k === 1) return NUM(`${b} × ${a} = ?`, a * b, `Đổi chỗ các thừa số thì tích không đổi: ${b} × ${a} = ${a} × ${b} = ${a * b}`, '', { inp: .5 });
  if (k === 2) return NUM(`${a} × ? = ${a * b}`, b, `${a} × ${b} = ${a * b} nên số cần điền là ${b}.`, '', { min: 1 });
  return NUM(`Mỗi đĩa có ${a} quả. ${b} đĩa như thế có bao nhiêu quả?`, a * b, BG([[`${b} đĩa như thế có số quả là:`, `${a} × ${b} = ${a * b} (quả)`]], `${a * b} quả`), '', { min: 1 });
};
SK.divTable = ({ t = [2, 9] }) => {
  const a = Array.isArray(t) && t.length === 2 && t[1] - t[0] > 1 ? ri(...t) : pick([].concat(t)), b = ri(1, 10), p = a * b, k = ri(0, 2);
  if (k === 0) return NUM(`${p} : ${a} = ?`, b, `Vì ${a} × ${b} = ${p} nên ${p} : ${a} = ${b}.`, '', { inp: .5, min: 1 });
  if (k === 1) return NUM(`${p} : ? = ${b}`, a, `${p} : ${a} = ${b} nên số cần điền là ${a}.`, '', { min: 1 });
  return NUM(`Có ${p} cái kẹo chia đều cho ${a} bạn. Mỗi bạn được mấy cái kẹo?`, b, `${p} : ${a} = ${b} (cái kẹo)`, '', { min: 1 });
};
SK.mulMeaning = () => { const a = ri(2, 5), b = ri(2, 5); return Q(`Tổng <b>${Array(b).fill(a).join(' + ')}</b> viết thành phép nhân là:`, `${a} × ${b}`, [`${b} + ${a}`, `${a} × ${a}`, `${a} + ${b}`, `${b} × ${b}`], `${a} được lấy ${b} lần nên viết là ${a} × ${b} = ${a * b}.`); };
SK.mulTerms = () => {
  if (Math.random() < .5) { const a = ri(2, 9), b = ri(2, 9), k = ri(0, 2), nm = ['thừa số', 'thừa số', 'tích']; return Q(`Trong phép nhân <b>${a} × ${b} = ${a * b}</b>, số <b>${[a, b, a * b][k]}</b> gọi là gì?`, nm[k], ['thừa số', 'tích', 'thương', 'số chia'], 'Thừa số × Thừa số = Tích'); }
  const b = ri(2, 9), c = ri(2, 9), k = ri(0, 2), nm = ['số bị chia', 'số chia', 'thương']; return Q(`Trong phép chia <b>${b * c} : ${b} = ${c}</b>, số <b>${[b * c, b, c][k]}</b> gọi là gì?`, nm[k], ['số bị chia', 'số chia', 'thương', 'tích'], 'Số bị chia : Số chia = Thương');
};
SK.findMulDiv = () => {
  const t = ri(0, 2), a = ri(2, 9), x = ri(2, 12);
  if (t === 0) return NUM(`<b>? × ${a} = ${a * x}</b>. Số cần điền là:`, x, `Muốn tìm thừa số, lấy tích chia cho thừa số kia: ${a * x} : ${a} = ${x}`, '', { min: 1 });
  if (t === 1) return NUM(`<b>? : ${a} = ${x}</b>. Số cần điền là:`, a * x, `Muốn tìm số bị chia, lấy thương nhân với số chia: ${x} × ${a} = ${a * x}`, '', { min: 1 });
  return NUM(`<b>${a * x} : ? = ${x}</b>. Số cần điền là:`, a, `Muốn tìm số chia, lấy số bị chia chia cho thương: ${a * x} : ${x} = ${a}`, '', { min: 1 });
};
SK.mulBy1 = ({ d = 2, max }) => {
  const lo = Math.pow(10, d - 1), hi = Math.pow(10, d) - 1, b = ri(2, 9); let a = ri(lo, hi);
  if (max) a = Math.min(a, Math.floor(max / b));
  return NUM(`${fmt(a)} × ${b} = ?`, a * b, `Đặt tính rồi nhân lần lượt từ hàng đơn vị: ${fmt(a)} × ${b} = ${fmt(a * b)}`, '', { inp: .45 });
};
SK.divBy1 = ({ d = 2, rem = false }) => {
  const b = ri(2, 9), lo = Math.ceil(Math.pow(10, d - 1) / b), hi = Math.floor((Math.pow(10, d) - 1) / b), q = ri(lo, hi), r = rem ? ri(0, b - 1) : 0, n = q * b + r;
  if (r) return Q(`${fmt(n)} : ${b} = ?`, `${fmt(q)} (dư ${r})`, [`${fmt(q)} (dư ${r + 1 < b ? r + 1 : r - 1})`, `${fmt(q + 1)} (dư ${r})`, `${fmt(q - 1)} (dư ${r})`], `${fmt(q)} × ${b} = ${fmt(q * b)}; ${fmt(n)} − ${fmt(q * b)} = ${r}. Số dư luôn bé hơn số chia.`);
  return NUM(`${fmt(n)} : ${b} = ?`, q, `Chia lần lượt từ hàng cao nhất: ${fmt(n)} : ${b} = ${fmt(q)}`, '', { inp: .45, min: 1 });
};
SK.divRem = () => {
  const b = ri(2, 9), q = ri(2, 12), r = ri(0, b - 1), n = q * b + r;
  if (Math.random() < .5) return SK.divBy1({ d: 2, rem: true });
  return Q(`Phép chia <b>${n} : ${b}</b> là phép chia hết hay có dư?`, r ? `Có dư (dư ${r})` : 'Chia hết', ['Chia hết', `Có dư (dư ${r || 1})`, `Có dư (dư ${b})`], `${n} : ${b} = ${q}${r ? ' (dư ' + r + ')' : ''}.`);
};
SK.timesUp = () => {
  const t = ri(0, 3), a = ri(2, 12), k = ri(2, 9), n1 = pick(NAMES);
  if (t === 0) return NUM(`Gấp <b>${a}</b> lên <b>${k}</b> lần được bao nhiêu?`, a * k, `Gấp lên ${k} lần thì nhân với ${k}: ${a} × ${k} = ${a * k}`, '', { min: 1 });
  if (t === 1) return NUM(`${n1} có ${a} viên bi, anh của ${n1} có số bi gấp ${k} lần. Hỏi anh có bao nhiêu viên bi?`, a * k, `${a} × ${k} = ${a * k} (viên bi)`, '', { min: 1 });
  if (t === 2) return NUM(`Giảm <b>${a * k}</b> đi <b>${k}</b> lần được bao nhiêu?`, a, `Giảm đi ${k} lần thì chia cho ${k}: ${a * k} : ${k} = ${a}`, '', { min: 1 });
  return NUM(`Có ${a * k} quả cam và ${a} quả táo. Số cam gấp mấy lần số táo?`, k, `Muốn biết số lớn gấp mấy lần số bé, lấy số lớn chia số bé: ${a * k} : ${a} = ${k} (lần)`, '', { min: 1 });
};
SK.fracOf = () => {
  const d = ri(2, 9), k = ri(2, 9), n = d * k;
  if (Math.random() < .5) return NUM(`${fr(1, d)} của <b>${n}</b> là bao nhiêu?`, k, `Muốn tìm 1/${d} của ${n}, ta chia ${n} cho ${d}: ${n} : ${d} = ${k}`, '', { min: 1 });
  const m = ri(1, d - 1); return Q('Đã tô màu một phần mấy của hình? (mỗi ô bằng nhau)', `${fr(1, d)}`, [fr(1, d + 1), fr(1, d - 1 || 3), fr(2, d)], `Hình chia thành ${d} phần bằng nhau, tô 1 phần → ${fr(1, d)}`, fracShapeSVG(1, d));
};
SK.expr = ({ hard = false }) => {
  const t = ri(0, hard ? 5 : 4); let q, r, w, ex;
  if (t === 0) { const a = ri(5, 60), b = ri(2, 9), c = ri(2, 9); r = a + b * c; w = (a + b) * c; q = `${a} + ${b} × ${c}`; ex = `Nhân trước, cộng sau: ${b} × ${c} = ${b * c}; ${a} + ${b * c} = ${r}`; }
  else if (t === 1) { const a = ri(3, 20), b = ri(2, 15), c = ri(2, 9); r = (a + b) * c; w = a + b * c; q = `(${a} + ${b}) × ${c}`; ex = `Trong ngoặc trước: ${a} + ${b} = ${a + b}; ${a + b} × ${c} = ${r}`; }
  else if (t === 2) { const a = ri(3, 9), b = ri(3, 9), c = ri(2, a * b - 1); r = a * b - c; w = a * b + c; q = `${a} × ${b} − ${c}`; ex = `Nhân trước, trừ sau: ${a} × ${b} = ${a * b}; ${a * b} − ${c} = ${r}`; }
  else if (t === 3) { const b = ri(2, 9), k = ri(2, 9), c = ri(2, 40); r = k + c; w = b * k + c; q = `${b * k} : ${b} + ${c}`; ex = `Chia trước, cộng sau: ${b * k} : ${b} = ${k}; ${k} + ${c} = ${r}`; }
  else if (t === 4) { const a = ri(100, 400), b = ri(20, 99), c = ri(20, 99); r = a - b + c; w = a - (b + c); q = `${a} − ${b} + ${c}`; ex = `Chỉ có cộng, trừ thì tính từ trái sang phải: ${a} − ${b} = ${a - b}; ${a - b} + ${c} = ${r}`; }
  else { const a = ri(2, 9), b = ri(10, 40), c = ri(2, 9); r = a * (b - c); w = a * b - c; q = `${a} × (${b} − ${c})`; ex = `Trong ngoặc trước: ${b} − ${c} = ${b - c}; ${a} × ${b - c} = ${r}`; }
  return NUM(`Tính giá trị của biểu thức: <b>${q}</b>`, r, ex, '', { w: [w] });
};
SK.mulBig = ({ da = 3, db = 2 }) => {
  const a = ri(Math.pow(10, da - 1), Math.pow(10, da) - 1), b = ri(Math.pow(10, db - 1), Math.pow(10, db) - 1);
  return NUM(`${fmt(a)} × ${fmt(b)} = ?`, a * b, `Đặt tính: nhân ${fmt(a)} lần lượt với từng chữ số của ${b}, viết các tích riêng lùi sang trái một hàng rồi cộng lại. Kết quả ${fmt(a * b)}.`, '', { inp: .4 });
};
SK.divBig = ({ db = 2 }) => {
  const b = ri(Math.pow(10, db - 1) + 1, Math.pow(10, db) - 1), q = ri(10, 300), n = b * q;
  return NUM(`${fmt(n)} : ${b} = ?`, q, `Chia lần lượt từ trái sang phải, mỗi lần ước lượng thương. ${fmt(n)} : ${b} = ${q}`, '', { inp: .4, min: 1 });
};
SK.mul10 = () => {
  const p = pick([10, 100, 1000]), a = ri(2, 900), mul = Math.random() < .5;
  if (mul) return NUM(`${fmt(a)} × ${fmt(p)} = ?`, a * p, `Nhân với ${fmt(p)}: viết thêm ${String(p).length - 1} chữ số 0 vào bên phải: ${fmt(a * p)}`, '', { inp: .4 });
  return NUM(`${fmt(a * p)} : ${fmt(p)} = ?`, a, `Chia cho ${fmt(p)}: bỏ bớt ${String(p).length - 1} chữ số 0 ở bên phải: ${fmt(a)}`, '', { inp: .4, min: 1 });
};
SK.props = () => {
  const t = ri(0, 2);
  if (t === 0) { const a = ri(11, 99), b = 100 - (ri(1, 9) * 10 + (a % 10 ? 10 - a % 10 : 0)) % 100 || 50, c = ri(100, 900); const x = ri(10, 90), y = 100 - x; return NUM(`Tính nhanh: <b>${x} + ${c} + ${y}</b>`, x + y + c, `Đổi chỗ và nhóm: (${x} + ${y}) + ${c} = 100 + ${c} = ${100 + c}`); }
  if (t === 1) { const a = ri(11, 99), m = pick([[2, 5], [4, 25], [5, 20], [25, 4]]); return NUM(`Tính nhanh: <b>${m[0]} × ${a} × ${m[1]}</b>`, m[0] * m[1] * a, `Nhóm ${m[0]} × ${m[1]} = ${m[0] * m[1]} trước: ${m[0] * m[1]} × ${a} = ${m[0] * m[1] * a}`); }
  const a = ri(11, 99), b = ri(11, 50), c = 100 - b; return NUM(`Tính nhanh: <b>${a} × ${b} + ${a} × ${c}</b>`, a * 100, `Một số nhân với một tổng: ${a} × (${b} + ${c}) = ${a} × 100 = ${a * 100}`);
};
SK.average = () => { const n = ri(2, 5), avg = ri(10, 90); let a = Array.from({ length: n - 1 }, () => avg + ri(-9, 9)); a.push(avg * n - a.reduce((s, x) => s + x, 0)); if (a.some(x => x <= 0)) a = Array(n).fill(avg); return NUM(`Tìm số trung bình cộng của: <b>${a.join(' ; ')}</b>`, avg, `Tổng các số: ${a.join(' + ')} = ${avg * n}.<br>Số trung bình cộng: ${avg * n} : ${n} = ${avg}.`, '', { min: 1 }); };
SK.unitRate = () => { const k = ri(3, 9), per = ri(4, 15), m = ri(2, 12); return NUM(`${k} hộp bút có ${k * per} cái bút. Hỏi ${m} hộp như thế có bao nhiêu cái bút?`, per * m, BG([['Mỗi hộp có số cái bút là:', `${k * per} : ${k} = ${per} (cái)`], [`${m} hộp như thế có số cái bút là:`, `${per} × ${m} = ${per * m} (cái)`]], `${per * m} cái bút`, 'Bài toán rút về đơn vị: tìm giá trị 1 phần trước (phép chia), rồi tìm nhiều phần (phép nhân).'), '', { min: 1 }); };
SK.sumDiff = () => { const b = ri(10, 200), d = ri(2, 80), a = b + d, s = a + b, big = Math.random() < .5; return NUM(`Tổng hai số là <b>${s}</b>, hiệu hai số là <b>${d}</b>. Tìm số ${big ? 'lớn' : 'bé'}.`, big ? a : b, `Số lớn = (Tổng + Hiệu) : 2 = (${s} + ${d}) : 2 = ${a}<br>Số bé = (Tổng − Hiệu) : 2 = (${s} − ${d}) : 2 = ${b}`, '', { min: 1 }); };
SK.letterExpr = () => { const a = ri(2, 50), b = ri(2, 30), t = ri(0, 2); if (t === 0) return NUM(`Tính giá trị của <b>a + b × 2</b> với a = ${a}, b = ${b}.`, a + b * 2, `Thay số: ${a} + ${b} × 2 = ${a} + ${b * 2} = ${a + b * 2}`); if (t === 1) return NUM(`Tính giá trị của <b>(a − b) × 3</b> với a = ${a + b}, b = ${b}.`, a * 3, `(${a + b} − ${b}) × 3 = ${a} × 3 = ${a * 3}`); return NUM(`Chu vi hình vuông cạnh a là P = a × 4. Tính P khi a = ${a} cm.`, a * 4, `P = ${a} × 4 = ${a * 4} (cm)`, '', { u: 'cm' }); };

/* --- đo lường --- */
const UNITS = {
  len: [['km', 1000000], ['m', 1000], ['dm', 100], ['cm', 10], ['mm', 1]],
  mass: [['tấn', 1000000], ['tạ', 100000], ['yến', 10000], ['kg', 1000], ['g', 1]],
  vol: [['l', 1000], ['ml', 1]],
  area: [['km²', 1e12], ['ha', 1e10], ['m²', 1e6], ['dm²', 1e4], ['cm²', 100], ['mm²', 1]],
  volume: [['m³', 1e9], ['dm³', 1e6], ['cm³', 1e3]],
  time: [['thế kỉ', 3153600000], ['năm', 31536000], ['giờ', 3600], ['phút', 60], ['giây', 1]],
};
SK.convert = ({ kind = 'len', units, dec = false }) => {
  let L = UNITS[kind]; if (units) L = L.filter(u => units.includes(u[0]));
  let i = ri(0, L.length - 2), j = ri(i + 1, Math.min(L.length - 1, i + 2));
  if (kind === 'time') { const pairs = [['thế kỉ', 'năm', 100], ['năm', 'tháng', 12], ['giờ', 'phút', 60], ['phút', 'giây', 60], ['ngày', 'giờ', 24], ['tuần', 'ngày', 7]].filter(p => !units || units.includes(p[0])); const [A, B, f] = pick(pairs), n = ri(1, 9); if (Math.random() < .6) return NUM(`${n} ${A} = ? ${B}`, n * f, `1 ${A} = ${f} ${B} nên ${n} ${A} = ${n * f} ${B}`, '', { min: 1 }); return NUM(`${n * f} ${B} = ? ${A}`, n, `${f} ${B} = 1 ${A} nên ${n * f} ${B} = ${n} ${A}`, '', { min: 1 }); }
  const [A, fa] = L[i], [B, fb] = L[j], f = fa / fb;
  if (dec) { const v = ri(11, 999) / 10 ** ri(1, 2); const r = +(v / f).toFixed(6); if (Math.random() < .5) return NUM(`${fmt(+(v * 1).toFixed(2))} ${B} = ? ${A}`, r, `1 ${A} = ${fmt(f)} ${B}. Lấy ${fmt(v)} chia cho ${fmt(f)}: ${fmt(r)} ${A}`, '', { inp: .5 }); }
  const n = ri(1, 9);
  if (Math.random() < .6) return NUM(`${n} ${A} = ? ${B}`, n * f, `1 ${A} = ${fmt(f)} ${B} nên ${n} ${A} = ${fmt(n * f)} ${B}`, '', { min: 1 });
  return NUM(`${fmt(n * f)} ${B} = ? ${A}`, n, `${fmt(f)} ${B} = 1 ${A} nên ${fmt(n * f)} ${B} = ${n} ${A}`, '', { min: 1 });
};
SK.measureWord = ({ kind = 'kg' }) => {
  const a = ri(5, 60), b = ri(2, a - 1), t = ri(0, 1), U = { kg: ['bao gạo', 'kg'], l: ['can nước', 'l'], cm: ['sợi dây', 'cm'], g: ['gói kẹo', 'g'], ml: ['chai sữa', 'ml'] }[kind];
  if (t === 0) return NUM(`Một ${U[0]} nặng/chứa ${a} ${U[1]}, ${U[0]} thứ hai ${b} ${U[1]}. Cả hai có bao nhiêu ${U[1]}?`, a + b, `${a} + ${b} = ${a + b} (${U[1]})`, '', { u: U[1] });
  return NUM(`Có ${a} ${U[1]}, dùng hết ${b} ${U[1]}. Còn lại bao nhiêu ${U[1]}?`, a - b, `${a} − ${b} = ${a - b} (${U[1]})`, '', { u: U[1] });
};
SK.temp = () => {
  const t = ri(2, 42), Y = v => 160 - v * 2.8;
  const svg = svgWrap(100, 200, `<rect x="30" y="10" width="20" height="160" rx="10" fill="#fff" stroke="#555" stroke-width="2"/><circle cx="40" cy="178" r="16" fill="#e53935"/><rect x="35" y="${Y(t)}" width="10" height="${172 - Y(t)}" fill="#e53935"/>` + [0, 10, 20, 30, 40, 50].map(v => `<line x1="50" y1="${Y(v)}" x2="60" y2="${Y(v)}" stroke="#555" stroke-width="2"/>` + T(64, Y(v) + 4, v, 12, 'start')).join('') + [5, 15, 25, 35, 45].map(v => `<line x1="50" y1="${Y(v)}" x2="55" y2="${Y(v)}" stroke="#555"/>`).join(''));
  const k = ri(0, 2);
  if (k === 0) return Q(`Nhiệt độ hôm nay là ${t} độ C. Cách viết nào đúng?`, `${t} °C`, [`${t} C°`, `${t} cm`, `°C ${t}`], 'Độ C là đơn vị đo nhiệt độ, viết là °C, đứng sau số đo.');
  if (k === 1) { const m = 5 * ri(1, 9), y = v => Y(v); return Q('Nhiệt kế chỉ bao nhiêu độ C?', `${m} °C`, [m + 5, m - 5, m + 10].map(v => `${v} °C`), `Mỗi vạch nhỏ là 5 °C. Mực đỏ dừng ở vạch ${m} °C.`, svg.replace(/<rect x="35"[^>]*>/, `<rect x="35" y="${y(m)}" width="10" height="${172 - y(m)}" fill="#e53935"/>`)); }
  const a = ri(18, 30), d = ri(2, 8); return NUM(`Buổi sáng nhiệt độ là ${a} °C, buổi trưa tăng thêm ${d} °C. Hỏi buổi trưa nhiệt độ là bao nhiêu độ C?`, a + d, BG([['Buổi trưa nhiệt độ là:', `${a} + ${d} = ${a + d} (°C)`]], `${a + d} °C`), '', { u: '°C', w: [a - d] });
};
SK.clock = ({ step = 5 }) => {
  const h = ri(1, 12), m = step === 60 ? 0 : ri(0, 59 / step | 0) * step, TX = (h, m) => `${h} giờ${m ? ' ' + m + ' phút' : ''}`;
  const mh = Math.round(m / 5) || 12, mm = (h * 5) % 60;
  return Q('Đồng hồ chỉ mấy giờ?', TX(h, m), [TX(mh, mm), TX(h % 12 + 1, m), TX(h === 1 ? 12 : h - 1, m), TX(h, (m + 30) % 60)], `Kim ngắn chỉ giờ (số ${h}), kim dài chỉ phút${m ? ` (${m} phút)` : ' (số 12 – đúng giờ)'}.`, clockSVG(h, m));
};
SK.dayHour = () => {
  const t = ri(0, 3);
  if (t === 0) { const h = ri(13, 23); return NUM(`${h - 12} giờ chiều (tối) còn gọi là mấy giờ?`, h, `Buổi chiều, tối: lấy số giờ cộng 12: ${h - 12} + 12 = ${h}`, '', { u: 'giờ', inp: 0 }); }
  if (t === 1) return Q('Một ngày có bao nhiêu giờ?', '24 giờ', ['12 giờ', '60 giờ', '7 giờ'], 'Một ngày có 24 giờ.');
  if (t === 2) { const m = pick([[1, 31], [2, 28], [3, 31], [4, 30], [5, 31], [6, 30], [7, 31], [8, 31], [9, 30], [10, 31], [11, 30], [12, 31]]); return Q(`Tháng ${m[0]} (năm không nhuận) có bao nhiêu ngày?`, `${m[1]} ngày`, ['28 ngày', '29 ngày', '30 ngày', '31 ngày'], 'Tháng 4, 6, 9, 11 có 30 ngày; tháng 2 có 28 hoặc 29 ngày; các tháng còn lại có 31 ngày.'); }
  const D = ['Chủ nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'], i = ri(0, 6), k = ri(1, 3);
  return Q(`Hôm nay là ${D[i]}. ${k === 1 ? 'Ngày mai' : k === 2 ? 'Ngày kia' : '3 ngày nữa'} là thứ mấy?`, D[(i + k) % 7], D, `Đếm tiếp ${k} ngày: ${D[(i + k) % 7]}.`);
};
SK.weekday = () => SK.dayHour();
SK.timeCalc = ({ op = 'add' }) => {
  const h1 = ri(1, 9), m1 = ri(5, 55), h2 = ri(1, 5), m2 = ri(5, 55);
  if (op === 'mul') { const k = ri(2, 4), tot = (h1 * 60 + m1) * k; return Q(`${h1} giờ ${m1} phút × ${k} = ?`, `${Math.floor(tot / 60)} giờ ${tot % 60} phút`, [`${h1 * k} giờ ${m1 * k} phút`, `${Math.floor(tot / 60) + 1} giờ ${tot % 60} phút`, `${Math.floor(tot / 60)} giờ ${(tot + 10) % 60} phút`], `Nhân từng loại đơn vị: ${h1 * k} giờ ${m1 * k} phút; đổi ${m1 * k} phút = ${Math.floor(m1 * k / 60)} giờ ${(m1 * k) % 60} phút.`); }
  const tot = h1 * 60 + m1 + h2 * 60 + m2;
  if (op === 'add' || Math.random() < .5) return Q(`${h1} giờ ${m1} phút + ${h2} giờ ${m2} phút = ?`, `${Math.floor(tot / 60)} giờ ${tot % 60} phút`, [`${h1 + h2} giờ ${m1 + m2} phút`, `${Math.floor(tot / 60) + 1} giờ ${tot % 60} phút`, `${Math.floor(tot / 60)} giờ ${(tot + 10) % 60} phút`], `Cộng giờ với giờ, phút với phút; nếu số phút ≥ 60 thì đổi 60 phút = 1 giờ.`);
  const a = h1 * 60 + m1 + h2 * 60 + m2, b = h2 * 60 + m2, d = a - b; return Q(`${Math.floor(a / 60)} giờ ${a % 60} phút − ${h2} giờ ${m2} phút = ?`, `${Math.floor(d / 60)} giờ ${d % 60} phút`, [`${Math.floor(d / 60) + 1} giờ ${d % 60} phút`, `${Math.floor(d / 60)} giờ ${(d + 5) % 60} phút`, `${Math.max(0, Math.floor(d / 60) - 1)} giờ ${d % 60} phút`], 'Trừ phút với phút, giờ với giờ; nếu số phút không đủ trừ thì đổi 1 giờ = 60 phút.');
};
SK.money = ({ big = false }) => {
  const notes = big ? [1000, 2000, 5000, 10000, 20000, 50000, 100000] : [100, 200, 500, 1000, 2000, 5000];
  const n = ri(2, 4), ch = Array.from({ length: n }, () => pick(notes)), s = ch.reduce((a, b) => a + b, 0);
  if (Math.random() < .5) return NUM(`Có các tờ tiền: <b>${ch.map(v => fmt(v) + ' đồng').join(' ; ')}</b>. Tất cả có bao nhiêu tiền?`, s, BG([['Tất cả có số tiền là:', `${ch.map(fmt).join(' + ')} = ${fmt(s)} (đồng)`]], `${fmt(s)} đồng`), '', { u: 'đồng', inp: .3 });
  const price = ri(2, 9) * (big ? 5000 : 500), pay = big ? pick([50000, 100000, 200000].filter(v => v > price)) : pick([5000, 10000].filter(v => v > price));
  return NUM(`Mua một món đồ giá ${fmt(price)} đồng, đưa người bán ${fmt(pay)} đồng. Người bán trả lại bao nhiêu tiền?`, pay - price, BG([['Người bán trả lại số tiền là:', `${fmt(pay)} − ${fmt(price)} = ${fmt(pay - price)} (đồng)`]], `${fmt(pay - price)} đồng`), '', { u: 'đồng', inp: .3 });
};
SK.century = () => { const y = ri(1, 2100), c = Math.ceil(y / 100); return Q(`Năm <b>${y}</b> thuộc thế kỉ thứ mấy?`, `Thế kỉ ${ROMAN(c)}`, [`Thế kỉ ${ROMAN(c + 1)}`, `Thế kỉ ${ROMAN(Math.max(1, c - 1))}`, `Thế kỉ ${ROMAN(c + 2)}`], `Từ năm ${(c - 1) * 100 + 1} đến năm ${c * 100} là thế kỉ ${ROMAN(c)} (thế kỉ ${c}).`); };

/* --- hình học --- */
SK.shapeName = ({ set = ['hình vuông', 'hình tròn', 'hình tam giác', 'hình chữ nhật'] }) => { const k = pick(set); return Q('Đây là hình gì?', k.charAt(0).toUpperCase() + k.slice(1), set.map(s => s.charAt(0).toUpperCase() + s.slice(1)), `Đây là ${k}.`, shapeSVG(k)); };
SK.solidName = ({ set = ['khối lập phương', 'khối hộp chữ nhật', 'khối trụ', 'khối cầu'] }) => { const k = pick(set); return Q('Đây là khối gì?', k.charAt(0).toUpperCase() + k.slice(1), set.map(s => s.charAt(0).toUpperCase() + s.slice(1)), `Đây là ${k}.`, solidSVG(k)); };
SK.sides = () => { const k = pick([['hình tam giác', 3], ['hình tứ giác', 4], ['hình chữ nhật', 4], ['hình vuông', 4], ['hình lục giác', 6]]); return NUM(`${k[0].charAt(0).toUpperCase() + k[0].slice(1)} dưới đây có mấy cạnh?`, k[1], `${k[0]} có ${k[1]} cạnh và ${k[1]} đỉnh.`, shapeSVG(k[0]), { inp: 0, min: 3 }); };
SK.polyline = () => { const n = ri(2, 4), s = Array.from({ length: n }, () => ri(2, 9)); let pts = '15,100', x = 15, y = 100, lab = ''; s.forEach((v, i) => { const nx = x + 60, ny = i % 2 ? 100 : 30; lab += T((x + nx) / 2 + (i % 2 ? 12 : -12), (y + ny) / 2, v + 'cm', 13); x = nx; y = ny; pts += ` ${x},${y}`; }); return NUM('Độ dài đường gấp khúc là bao nhiêu?', s.reduce((a, b) => a + b), `Cộng độ dài các đoạn: ${s.join(' + ')} = ${s.reduce((a, b) => a + b)} cm`, svgWrap(x + 30, 120, `<polyline points="${pts}" fill="none" stroke="#2e7d32" stroke-width="4"/>${lab}`), { u: 'cm' }); };
SK.midpoint = () => { const L = ri(2, 20) * 2; return NUM(`Đoạn thẳng AB dài ${L} cm, M là trung điểm của AB. Đoạn AM dài bao nhiêu xăng-ti-mét?`, L / 2, `Trung điểm chia đoạn thẳng thành 2 phần bằng nhau: ${L} : 2 = ${L / 2} cm`, svgWrap(260, 50, `<line x1="20" y1="25" x2="240" y2="25" stroke="#2e7d32" stroke-width="4"/>${T(20, 45, 'A')}${T(130, 45, 'M')}${T(240, 45, 'B')}<circle cx="130" cy="25" r="5" fill="#e53935"/>`), { u: 'cm' }); };
SK.circle = () => { const r = ri(2, 15); if (Math.random() < .5) return NUM(`Hình tròn có bán kính ${r} cm. Đường kính dài bao nhiêu?`, 2 * r, `Đường kính gấp 2 lần bán kính: ${r} × 2 = ${2 * r} cm`, '', { u: 'cm' }); return NUM(`Hình tròn có đường kính ${2 * r} cm. Bán kính dài bao nhiêu?`, r, `Bán kính bằng một nửa đường kính: ${2 * r} : 2 = ${r} cm`, '', { u: 'cm' }); };
SK.angle = ({ deg = false }) => {
  const d = pick([30, 45, 60, 90, 120, 135, 150, 180, 75]), kind = d < 90 ? 'Góc nhọn' : d === 90 ? 'Góc vuông' : d < 180 ? 'Góc tù' : 'Góc bẹt';
  const a = d * Math.PI / 180, svg = svgWrap(200, 120, `<line x1="100" y1="100" x2="185" y2="100" stroke="#2e7d32" stroke-width="4"/><line x1="100" y1="100" x2="${100 + 85 * Math.cos(a)}" y2="${100 - 85 * Math.sin(a)}" stroke="#2e7d32" stroke-width="4"/><path d="M125 100 A25 25 0 0 0 ${100 + 25 * Math.cos(a)} ${100 - 25 * Math.sin(a)}" fill="none" stroke="#e53935" stroke-width="2"/>`);
  if (!deg) { const k = d === 90 ? 'Góc vuông' : 'Góc không vuông'; return Q('Góc dưới đây là góc vuông hay góc không vuông?', k, ['Góc vuông', 'Góc không vuông'], 'Dùng ê-ke để kiểm tra: góc vuông có số đo 90°.', svg); }
  if (Math.random() < .5) return Q(`Góc có số đo ${d}° là góc gì?`, kind, ['Góc nhọn', 'Góc vuông', 'Góc tù', 'Góc bẹt'], 'Góc nhọn < 90°; góc vuông = 90°; 90° < góc tù < 180°; góc bẹt = 180°.');
  return Q('Góc dưới đây là góc gì?', kind, ['Góc nhọn', 'Góc vuông', 'Góc tù', 'Góc bẹt'], `Góc này có số đo ${d}°. Góc nhọn < 90° < góc tù < 180° = góc bẹt.`, svg);
};
SK.perimeter = ({ shapes = ['cn', 'vuong', 'tg'] }) => {
  const s = pick(shapes), u = pick(['cm', 'm', 'dm']);
  if (s === 'cn') { const l = ri(5, 30), w = ri(2, l - 1); return NUM(`Hình chữ nhật có chiều dài ${l} ${u}, chiều rộng ${w} ${u}. Tính chu vi.`, (l + w) * 2, BG([['Chu vi hình chữ nhật là:', `(${l} + ${w}) × 2 = ${(l + w) * 2} (${u})`]], `${(l + w) * 2} ${u}`, 'Chu vi hình chữ nhật = (chiều dài + chiều rộng) × 2.'), rectSVG(`${l} ${u}`, `${w} ${u}`), { u, w: [l * w, l + w] }); }
  if (s === 'vuong') { const a = ri(3, 25); return NUM(`Hình vuông có cạnh ${a} ${u}. Tính chu vi.`, a * 4, BG([['Chu vi hình vuông là:', `${a} × 4 = ${a * 4} (${u})`]], `${a * 4} ${u}`, 'Chu vi hình vuông = độ dài cạnh × 4.'), rectSVG(`${a} ${u}`, `${a} ${u}`, 90, 90), { u, w: [a * a, a * 2] }); }
  const x = ri(3, 15), y = ri(3, 15), z = ri(Math.abs(x - y) + 1, x + y - 1); return NUM(`Hình tam giác có độ dài các cạnh là ${x} ${u}, ${y} ${u}, ${z} ${u}. Tính chu vi.`, x + y + z, BG([['Chu vi hình tam giác là:', `${x} + ${y} + ${z} = ${x + y + z} (${u})`]], `${x + y + z} ${u}`, 'Chu vi hình tam giác = tổng độ dài ba cạnh.'), shapeSVG('hình tam giác'), { u });
};
SK.area = ({ shapes = ['cn', 'vuong'], g3 = false }) => {
  const s = pick(shapes), u = g3 ? 'cm' : pick(['cm', 'm', 'dm']);
  if (s === 'cn') { const l = ri(4, 25), w = ri(2, Math.min(l - 1, g3 ? 9 : 24)); return NUM(`Hình chữ nhật có chiều dài ${l} ${u}, chiều rộng ${w} ${u}. Tính diện tích.`, l * w, BG([['Diện tích hình chữ nhật là:', `${l} × ${w} = ${l * w} (${u}²)`]], `${l * w} ${u}²`, 'Diện tích hình chữ nhật = chiều dài × chiều rộng (cùng đơn vị đo).'), rectSVG(`${l} ${u}`, `${w} ${u}`), { u: u + '²', w: [(l + w) * 2] }); }
  if (s === 'vuong') { const a = ri(2, g3 ? 9 : 20); return NUM(`Hình vuông có cạnh ${a} ${u}. Tính diện tích.`, a * a, BG([['Diện tích hình vuông là:', `${a} × ${a} = ${a * a} (${u}²)`]], `${a * a} ${u}²`, 'Diện tích hình vuông = cạnh × cạnh.'), rectSVG(`${a} ${u}`, `${a} ${u}`, 90, 90), { u: u + '²', w: [a * 4] }); }
  if (s === 'tg') { const a = ri(3, 20) * 2, h = ri(2, 15); return NUM(`Hình tam giác có đáy ${a} ${u}, chiều cao ${h} ${u}. Tính diện tích.`, a * h / 2, BG([['Diện tích hình tam giác là:', `${a} × ${h} : 2 = ${a * h / 2} (${u}²)`]], `${a * h / 2} ${u}²`, 'Diện tích hình tam giác = độ dài đáy × chiều cao : 2.'), shapeSVG('hình tam giác'), { u: u + '²', w: [a * h] }); }
  if (s === 'thang') { const a = ri(6, 20), b = ri(2, a - 1), h = ri(2, 10) * 2; return NUM(`Hình thang có hai đáy ${a} ${u} và ${b} ${u}, chiều cao ${h} ${u}. Tính diện tích.`, (a + b) * h / 2, BG([['Diện tích hình thang là:', `(${a} + ${b}) × ${h} : 2 = ${(a + b) * h / 2} (${u}²)`]], `${(a + b) * h / 2} ${u}²`, 'Diện tích hình thang = (đáy lớn + đáy bé) × chiều cao : 2.'), shapeSVG('hình thang'), { u: u + '²', w: [(a + b) * h] }); }
  if (s === 'bh') { const a = ri(4, 20), h = ri(2, 15); return NUM(`Hình bình hành có độ dài đáy ${a} ${u}, chiều cao ${h} ${u}. Tính diện tích.`, a * h, BG([['Diện tích hình bình hành là:', `${a} × ${h} = ${a * h} (${u}²)`]], `${a * h} ${u}²`, 'Diện tích hình bình hành = độ dài đáy × chiều cao.'), shapeSVG('hình bình hành'), { u: u + '²' }); }
  if (s === 'thoi') { const m = ri(2, 12) * 2, n = ri(2, 12); return NUM(`Hình thoi có hai đường chéo ${m} ${u} và ${n} ${u}. Tính diện tích.`, m * n / 2, BG([['Diện tích hình thoi là:', `${m} × ${n} : 2 = ${m * n / 2} (${u}²)`]], `${m * n / 2} ${u}²`, 'Diện tích hình thoi = tích hai đường chéo : 2.'), shapeSVG('hình thoi'), { u: u + '²' }); }
  const r = ri(1, 10); return NUM(`Hình tròn bán kính ${r} ${u}. Tính diện tích (lấy π = 3,14).`, +(r * r * 3.14).toFixed(2), BG([['Diện tích hình tròn là:', `${r} × ${r} × 3,14 = ${fmt(+(r * r * 3.14).toFixed(2))} (${u}²)`]], `${fmt(+(r * r * 3.14).toFixed(2))} ${u}²`, 'Diện tích hình tròn = bán kính × bán kính × 3,14.'), '', { u: u + '²' });
};
/** đếm ô vuông để biết diện tích (lớp 3, trước khi học quy tắc tính) */
SK.squares = () => {
  const mk = () => { const W = ri(3, 6), a = [ri(2, W), ri(2, W), ri(1, W)]; return a; };
  const draw = (a, x0, f) => a.map((n, y) => Array.from({ length: n }, (_, x) => `<rect x="${x0 + x * 22}" y="${24 + y * 22}" width="22" height="22" fill="${f}" stroke="#2e7d32" stroke-width="2"/>`).join('')).join('');
  const sum = a => a.reduce((x, y) => x + y, 0), a = mk(), s = sum(a), k = ri(0, 2);
  if (k === 0) return NUM('Mỗi ô vuông có diện tích 1 cm². Hình vẽ có diện tích bao nhiêu xăng-ti-mét vuông?', s, `Hình gồm ${s} ô vuông, mỗi ô 1 cm², nên diện tích là ${s} cm².`, svgWrap(150, 100, draw(a, 8, '#c8e6c9')), { u: 'cm²' });
  if (k === 1) { const b = mk(), n = sum(b), c = s === n ? 'Hai hình bằng nhau' : s > n ? 'Hình A' : 'Hình B'; return Q(n === s ? 'Các ô vuông đều bằng nhau. So sánh diện tích hai hình:' : 'Các ô vuông đều bằng nhau. Hình nào có diện tích lớn hơn?', c, ['Hình A', 'Hình B', 'Hai hình bằng nhau'], `Hình A có ${s} ô vuông, hình B có ${n} ô vuông.`, svgWrap(300, 100, draw(a, 8, '#c8e6c9') + draw(b, 160, '#bbdefb') + T(50, 17, 'A') + T(200, 17, 'B'))); }
  const x = ri(12, 60), y = ri(5, x - 3), p = Math.random() < .5; return NUM(`${x} cm² ${p ? '+' : '−'} ${y} cm² = ?`, p ? x + y : x - y, `Tính như với số tự nhiên rồi viết đơn vị cm²: ${p ? x + y : x - y} cm².`, '', { u: 'cm²' });
};
SK.circleLen = () => { const d = ri(2, 20); return NUM(`Hình tròn có đường kính ${d} cm. Tính chu vi (π = 3,14).`, +(d * 3.14).toFixed(2), BG([['Chu vi hình tròn là:', `${d} × 3,14 = ${fmt(+(d * 3.14).toFixed(2))} (cm)`]], `${fmt(+(d * 3.14).toFixed(2))} cm`, 'Chu vi hình tròn = đường kính × 3,14.'), '', { u: 'cm' }); };
SK.box = ({ cube = false, what = 'V' }) => {
  if (cube) { const a = ri(2, 12); if (what === 'V') return NUM(`Hình lập phương cạnh ${a} cm. Tính thể tích.`, a ** 3, BG([['Thể tích hình lập phương là:', `${a} × ${a} × ${a} = ${a ** 3} (cm³)`]], `${a ** 3} cm³`, 'Thể tích hình lập phương = cạnh × cạnh × cạnh.'), solidSVG('khối lập phương'), { u: 'cm³' }); if (what === 'xq') return NUM(`Hình lập phương cạnh ${a} cm. Tính diện tích xung quanh.`, 4 * a * a, BG([['Diện tích xung quanh hình lập phương là:', `${a} × ${a} × 4 = ${4 * a * a} (cm²)`]], `${4 * a * a} cm²`, 'Diện tích xung quanh hình lập phương = diện tích một mặt × 4.'), solidSVG('khối lập phương'), { u: 'cm²', w: [6 * a * a] }); return NUM(`Hình lập phương cạnh ${a} cm. Tính diện tích toàn phần.`, 6 * a * a, BG([['Diện tích toàn phần hình lập phương là:', `${a} × ${a} × 6 = ${6 * a * a} (cm²)`]], `${6 * a * a} cm²`, 'Diện tích toàn phần hình lập phương = diện tích một mặt × 6.'), solidSVG('khối lập phương'), { u: 'cm²', w: [4 * a * a] }); }
  const a = ri(4, 15), b = ri(2, a - 1), c = ri(2, 12);
  if (what === 'V') return NUM(`Hình hộp chữ nhật dài ${a} cm, rộng ${b} cm, cao ${c} cm. Tính thể tích.`, a * b * c, BG([['Thể tích hình hộp chữ nhật là:', `${a} × ${b} × ${c} = ${a * b * c} (cm³)`]], `${a * b * c} cm³`, 'Thể tích hình hộp chữ nhật = chiều dài × chiều rộng × chiều cao (cùng đơn vị đo).'), solidSVG('khối hộp chữ nhật'), { u: 'cm³' });
  if (what === 'xq') return NUM(`Hình hộp chữ nhật dài ${a} cm, rộng ${b} cm, cao ${c} cm. Tính diện tích xung quanh.`, 2 * (a + b) * c, BG([['Diện tích xung quanh hình hộp chữ nhật là:', `(${a} + ${b}) × 2 × ${c} = ${2 * (a + b) * c} (cm²)`]], `${2 * (a + b) * c} cm²`, 'Diện tích xung quanh = chu vi mặt đáy × chiều cao.'), solidSVG('khối hộp chữ nhật'), { u: 'cm²' });
  return NUM(`Hình hộp chữ nhật dài ${a} cm, rộng ${b} cm, cao ${c} cm. Tính diện tích toàn phần.`, 2 * (a + b) * c + 2 * a * b, BG([['Diện tích xung quanh hình hộp chữ nhật là:', `(${a} + ${b}) × 2 × ${c} = ${2 * (a + b) * c} (cm²)`], ['Diện tích một mặt đáy là:', `${a} × ${b} = ${a * b} (cm²)`], ['Diện tích toàn phần hình hộp chữ nhật là:', `${2 * (a + b) * c} + ${a * b} × 2 = ${2 * (a + b) * c + 2 * a * b} (cm²)`]], `${2 * (a + b) * c + 2 * a * b} cm²`, 'Diện tích toàn phần = diện tích xung quanh + diện tích hai mặt đáy.'), solidSVG('khối hộp chữ nhật'), { u: 'cm²' });
};

/* --- thống kê, xác suất --- */
SK.chart = ({ kind = 'bar' }) => {
  const labels = sample(['Lan', 'Mai', 'Nam', 'Hùng', 'Hoa', 'Minh'], 4), vals = labels.map(() => ri(2, 12)), t = ri(0, 2);
  const art = kind === 'pic' ? tableHTML(['Bạn', 'Số quyển sách đã đọc'], labels.map((l, i) => [l, '📘'.repeat(vals[i])])) : kind === 'table' ? tableHTML(['Bạn', 'Số quyển sách'], labels.map((l, i) => [l, vals[i]])) : barChart(labels, vals);
  if (t === 0) { const i = ri(0, 3); return NUM(`Theo ${kind === 'bar' ? 'biểu đồ' : 'bảng'}, bạn ${labels[i]} đã đọc bao nhiêu quyển sách?`, vals[i], `Nhìn vào cột/dòng của ${labels[i]}: ${vals[i]} quyển.`, art, { inp: 0, min: 1 }); }
  if (t === 1) { const mx = Math.max(...vals), who = labels.filter((l, i) => vals[i] === mx); return Q('Bạn nào đọc nhiều sách nhất?', who[0], labels, `${who.join(', ')} đọc ${mx} quyển – nhiều nhất.`, art); }
  return NUM('Cả bốn bạn đọc được tất cả bao nhiêu quyển sách?', vals.reduce((a, b) => a + b), `${vals.join(' + ')} = ${vals.reduce((a, b) => a + b)}`, art, { min: 1 });
};
SK.chance = () => {
  const c = pick([['đỏ', '🔴'], ['xanh', '🔵'], ['vàng', '🟡']]), n = ri(2, 6), t = ri(0, 2);
  if (t === 0) return Q(`Trong hộp chỉ có ${n} quả bóng ${c[0]}. Lấy ra 1 quả, khả năng lấy được bóng ${c[0]} là:`, 'Chắc chắn', ['Chắc chắn', 'Có thể', 'Không thể'], `Hộp chỉ có bóng ${c[0]} nên chắc chắn lấy được bóng ${c[0]}.`, emojiRow(c[1], n));
  if (t === 1) return Q(`Trong hộp chỉ có ${n} quả bóng ${c[0]}. Lấy ra 1 quả, khả năng lấy được bóng màu tím là:`, 'Không thể', ['Chắc chắn', 'Có thể', 'Không thể'], 'Trong hộp không có bóng tím nên không thể lấy được.', emojiRow(c[1], n));
  return Q(`Trong hộp có bóng đỏ và bóng xanh. Lấy ra 1 quả, khả năng lấy được bóng xanh là:`, 'Có thể', ['Chắc chắn', 'Có thể', 'Không thể'], 'Có cả hai màu nên có thể lấy được bóng xanh, cũng có thể không.', emojiRow('🔴', ri(2, 4)) + emojiRow('🔵', ri(2, 4)));
};
SK.prob = () => { const r = ri(1, 6), b = ri(1, 6), tot = r + b, [n, d] = reduce(r, tot); return Q(`Hộp có ${r} bi đỏ và ${b} bi xanh. Lấy ngẫu nhiên 1 viên. Xác suất lấy được bi đỏ là:`, fr(n, d), [fr(b, tot), fr(1, 2), fr(r, b), fr(1, tot)], `Xác suất = số kết quả thuận lợi : số kết quả có thể = ${r}/${tot}${gcd(r, tot) > 1 ? ' = ' + n + '/' + d : ''}`, emojiRow('🔴', r) + emojiRow('🔵', b)); };
SK.freq = () => { const k = ri(8, 20), s = ri(1, k - 1), [n, d] = reduce(s, k); return Q(`Tung một đồng xu ${k} lần, có ${s} lần xuất hiện mặt sấp. Tỉ số số lần xuất hiện mặt sấp so với tổng số lần tung là:`, fr(n, d), [fr(k - s, k), fr(s, k - s), fr(1, 2)], `${s} : ${k} = ${s}/${k}${gcd(s, k) > 1 ? ' = ' + n + '/' + d : ''}`); };

/* --- phân số --- */
SK.fracRead = () => { const d = ri(2, 8), n = ri(1, d - 1); return Q('Phân số chỉ phần đã tô màu là:', fr(n, d), [fr(d - n, d), fr(n, d + 1), fr(d, n)], `Hình chia ${d} phần bằng nhau, tô ${n} phần → ${n}/${d}`, fracShapeSVG(n, d)); };
SK.fracDiv = () => { const a = ri(1, 12), b = ri(2, 9); return Q(`Thương của phép chia <b>${a} : ${b}</b> viết dưới dạng phân số là:`, fr(a, b), [fr(b, a), fr(a + b, b), fr(a, a + b)], 'Thương của phép chia số tự nhiên cho số tự nhiên khác 0 viết thành phân số: tử số là số bị chia, mẫu số là số chia.'); };
SK.fracEq = () => { const d = ri(2, 9), n = ri(1, d - 1), k = ri(2, 5); return Q(`Phân số nào bằng ${fr(n, d)}?`, fr(n * k, d * k), [fr(n + k, d + k), fr(n * k, d), fr(n, d * k)], `Nhân cả tử và mẫu với cùng một số: ${n}×${k} / ${d}×${k} = ${fr(n * k, d * k)}`); };
SK.fracReduce = () => { let d = ri(2, 9), n = ri(1, d - 1); [n, d] = reduce(n, d); const k = ri(2, 6); return Q(`Rút gọn phân số ${fr(n * k, d * k)} được phân số tối giản là:`, fr(n, d), [fr(n * k / (k > 3 ? 2 : 1) | 0 || 1, d * k / (k > 3 ? 2 : 1) | 0 || 2), fr(n + 1, d), fr(d, n), fr(n, d + 1)], `Chia cả tử và mẫu cho ${k}: ${fr(n, d)}`); };
SK.fracCompare = () => { const a = ri(1, 9), b = ri(2, 10), c = ri(1, 9), d = ri(2, 10); if (a * d === b * c) return SK.fracCompare(); const s = a * d > b * c ? '>' : '<'; return Q(`So sánh: ${fr(a, b)} … ${fr(c, d)}`, s, ['>', '<', '='], `Quy đồng: ${fr(a * d, b * d)} và ${fr(c * b, b * d)}, nên ${fr(a, b)} ${s} ${fr(c, d)}`); };
SK.fracCommon = () => { const b = ri(2, 6), d = ri(2, 6) * (Math.random() < .5 ? b : 1) || 3, m = lcm(b, d); return NUM(`Mẫu số chung nhỏ nhất của ${fr(1, b)} và ${fr(1, d)} là:`, m, `Mẫu số chung nhỏ nhất là BCNN(${b}, ${d}) = ${m}`, '', { inp: 0, min: 2, w: [b * d] }); };
function fracOp(op, neg = false, diff = true) {
  let a = ri(1, 9), b = ri(2, 9), c = ri(1, 9), d = diff ? ri(2, 9) : b; if (neg) { if (Math.random() < .5) a = -a; if (Math.random() < .5) c = -c; }
  let n, m, sym;
  if (op === '+') { n = a * d + c * b; m = b * d; sym = '+'; } else if (op === '-') { if (!neg && a * d < c * b) { [a, b, c, d] = [c, d, a, b]; } n = a * d - c * b; m = b * d; sym = '−'; } else if (op === '×') { n = a * c; m = b * d; sym = '×'; } else { n = a * d; m = b * c; sym = ':'; if (m < 0) { n = -n; m = -m; } }
  const [rn, rd] = reduce(n, m), corr = rd === 1 ? fmt(rn) : (rn < 0 ? '−' : '') + fr(Math.abs(rn), rd);
  const wrong = [[a + c, b + d], [a * c, b + d], [n + 1, m], [n, m + 1]].map(([x, y]) => { const [p, q] = reduce(x, y || 1); return q === 1 ? fmt(p) : (p < 0 ? '−' : '') + fr(Math.abs(p), q); });
  const show = (x, y) => (x < 0 ? '(−' + fr(-x, y) + ')' : fr(x, y));
  const how = { '+': 'Quy đồng mẫu số rồi cộng các tử số.', '−': 'Quy đồng mẫu số rồi trừ các tử số.', '×': 'Tử nhân tử, mẫu nhân mẫu.', ':': 'Nhân phân số thứ nhất với phân số thứ hai đảo ngược.' }[sym];
  return Q(`Tính: ${show(a, b)} ${sym} ${show(c, d)} = ?`, corr, wrong, `${how} Kết quả (rút gọn): ${corr}`);
}
SK.fracAdd = ({ same = false }) => fracOp('+', false, !same);
SK.fracSub = ({ same = false }) => fracOp('-', false, !same);
SK.fracMul = () => fracOp('×');
SK.fracDivOp = () => fracOp(':');
SK.fracOps = ({ neg = false }) => fracOp(pick(['+', '-', '×', ':']), neg);
SK.fracOfNum = () => { const d = ri(2, 9), n = ri(1, d - 1), k = ri(2, 12); return NUM(`Tìm ${fr(n, d)} của <b>${d * k}</b>.`, n * k, `${d * k} × ${n}/${d} = ${n * k}`, '', { min: 1 }); };
SK.mixed = () => { const w = ri(1, 5), d = ri(2, 9), n = ri(1, d - 1); if (Math.random() < .5) return Q(`Chuyển hỗn số ${w}${fr(n, d)} thành phân số:`, fr(w * d + n, d), [fr(w * n + d, d), fr(w + n, d), fr(w * d + n, n)], `${w}${fr(n, d)} = (${w} × ${d} + ${n}) / ${d} = ${fr(w * d + n, d)}`); return Q(`Viết phân số ${fr(w * d + n, d)} thành hỗn số:`, `${w}${fr(n, d)}`, [`${w + 1}${fr(n, d)}`, `${w}${fr(d - n, d)}`, `${n}${fr(w, d)}`], `${w * d + n} : ${d} = ${w} dư ${n} → ${w}${fr(n, d)}`); };
SK.decFrac = () => { const p = pick([10, 100, 1000]), n = ri(1, p - 1); return Q(`Phân số thập phân ${fr(n, p)} viết dưới dạng số thập phân là:`, fmt(n / p), [fmt(n / p * 10), fmt(n / p / 10), fmt(n)], `${n}/${p} = ${fmt(n / p)} (có ${String(p).length - 1} chữ số ở phần thập phân)`); };

/* --- số thập phân --- */
const dRand = (lo, hi, dp) => +(ri(lo * 10 ** dp, hi * 10 ** dp) / 10 ** dp).toFixed(dp);
SK.decRead = () => { const x = dRand(1, 99, ri(1, 3)), [ip, dp] = String(x).split('.'); return Q(`Số thập phân <b>${fmt(x)}</b> có phần nguyên là:`, ip, [dp || '0', ip + dp, String(+ip + 1)], `Phần nguyên đứng trước dấu phẩy: ${ip}; phần thập phân đứng sau dấu phẩy: ${dp}.`); };
SK.decCompare = () => { const a = dRand(1, 20, ri(1, 3)); let b = Math.random() < .5 ? +(a + pick([0.01, 0.1, -0.1, 1, -0.01])).toFixed(3) : dRand(1, 20, 2); if (b < 0) b = 0.5; const s = a > b ? '>' : a < b ? '<' : '='; return Q(`So sánh: <b>${fmt(a)} … ${fmt(b)}</b>`, s, ['>', '<', '='], 'So sánh phần nguyên trước; nếu bằng nhau thì so sánh lần lượt hàng phần mười, phần trăm, …'); };
SK.decRound = () => { const k = pick([0, 1, 2]), dp = ri(k + 1, 3); let x; do x = dRand(1, 99, dp); while (Math.round(x * 10 ** dp) % 10 === 0); const v = Math.round(Math.round(x * 10 ** dp) / 10 ** (dp - k)) / 10 ** k, nm = ['số tự nhiên gần nhất', 'hàng phần mười', 'hàng phần trăm'][k]; return NUM(`Làm tròn <b>${fmt(x)}</b> đến ${nm}.`, v, `Xét chữ số ngay bên phải: từ 5 trở lên thì làm tròn lên. Kết quả: ${fmt(v)}`, '', { inp: .3 }); };
/** như dRand nhưng luôn có phần thập phân */
const dDec = (lo, hi, dp) => { let x; do x = dRand(lo, hi, dp); while (Number.isInteger(x)); return x; };
SK.decOp = ({ op = '+' }) => {
  if (op === '+') { const a = dDec(1, 99, 2), b = dDec(1, 99, ri(1, 2)), r = +(a + b).toFixed(2); return NUM(`${fmt(a)} + ${fmt(b)} = ?`, r, 'Đặt tính sao cho các dấu phẩy thẳng cột, cộng như số tự nhiên rồi đặt dấu phẩy thẳng cột.', '', { inp: .4 }); }
  if (op === '-') { const a = dDec(20, 99, 2), b = dDec(1, 19, ri(1, 2)), r = +(a - b).toFixed(2); return NUM(`${fmt(a)} − ${fmt(b)} = ?`, r, 'Đặt tính thẳng dấu phẩy, trừ như số tự nhiên.', '', { inp: .4 }); }
  if (op === '*') { const a = dDec(1, 30, ri(1, 2)), b = Math.random() < .5 ? ri(2, 9) : dDec(1, 9, 1), r = +(a * b).toFixed(4); return NUM(`${fmt(a)} × ${fmt(b)} = ?`, r, 'Nhân như số tự nhiên, rồi đếm tổng số chữ số ở phần thập phân của hai thừa số để đặt dấu phẩy.', '', { inp: .4 }); }
  if (op === 'p10') { const p = pick([10, 100, 1000]), a = dDec(1, 99, 2), m = Math.random() < .5; const r = +(m ? a * p : a / p).toFixed(5); return NUM(`${fmt(a)} ${m ? '×' : ':'} ${fmt(p)} = ?`, r, `${m ? 'Nhân' : 'Chia'} với ${fmt(p)}: chuyển dấu phẩy sang ${m ? 'phải' : 'trái'} ${String(p).length - 1} chữ số.`, '', { inp: .4 }); }
  const nat = op === '/n' ? true : op === '/d' ? false : Math.random() < .5;
  if (nat) { let b, q, a; do { b = ri(2, 9); q = dDec(1, 30, ri(1, 2)); a = +(q * b).toFixed(3); } while (Number.isInteger(a)); return NUM(`${fmt(a)} : ${b} = ?`, q, 'Chia số thập phân cho số tự nhiên: chia như chia số tự nhiên; khi chia đến chữ số đầu tiên của phần thập phân thì viết dấu phẩy vào thương rồi chia tiếp.', '', { inp: .4 }); }
  const b = dDec(0.2, 4, ri(1, 2)), q = dDec(1, 30, 1), a = +(q * b).toFixed(3), k = (String(b).split('.')[1] || '').length; return NUM(`${fmt(a)} : ${fmt(b)} = ?`, q, `Chia cho số thập phân: số chia có ${k} chữ số ở phần thập phân, nên chuyển dấu phẩy của số bị chia và số chia cùng sang phải ${k} chữ số: ${fmt(+(a * 10 ** k).toFixed(3))} : ${fmt(+(b * 10 ** k).toFixed(0))}, rồi chia như chia cho số tự nhiên.`, '', { inp: .4 });
};
SK.decUnit = () => { const p = pick([['m', 'cm', 100], ['kg', 'g', 1000], ['km', 'm', 1000], ['tấn', 'kg', 1000], ['m', 'dm', 10]]), n = ri(1, 9), k = ri(1, p[2] - 1); return NUM(`${n} ${p[0]} ${k} ${p[1]} = ? ${p[0]}`, +(n + k / p[2]).toFixed(3), `${k} ${p[1]} = ${fmt(k / p[2])} ${p[0]} nên ${n} ${p[0]} ${k} ${p[1]} = ${fmt(+(n + k / p[2]).toFixed(3))} ${p[0]}`, '', { inp: .3 }); };

/* --- tỉ số, phần trăm, chuyển động --- */
SK.ratio = () => { const a = ri(2, 30), b = ri(2, 30), [n, d] = reduce(a, b); return Q(`Lớp có ${a} bạn nam và ${b} bạn nữ. Tỉ số của số bạn nam và số bạn nữ là:`, fr(n, d), [fr(d, n), fr(a, a + b), fr(b, a + b)], `Tỉ số = ${a} : ${b} = ${a}/${b}${gcd(a, b) > 1 ? ' = ' + n + '/' + d : ''}`); };
SK.percentOf = () => { const t = ri(0, 2); if (t === 0) { const a = ri(1, 20), b = pick([20, 25, 40, 50, 80]) ; const p = +(a / b * 100).toFixed(2); return NUM(`Tìm tỉ số phần trăm của ${a} và ${b}.`, p, `${a} : ${b} = ${fmt(a / b)} = ${fmt(p)}%`, '', { u: '%' }); } if (t === 1) { const p = pick([10, 20, 25, 30, 40, 50, 75]), n = ri(2, 30) * 4 * (p % 25 ? 5 : 1); return NUM(`Tìm ${p}% của ${n}.`, n * p / 100, `${n} × ${p} : 100 = ${fmt(n * p / 100)}`, '', { inp: .4 }); } const price = ri(10, 90) * 10000, p = pick([10, 20, 25, 50]); return NUM(`Một chiếc cặp giá ${fmt(price)} đồng, được giảm giá ${p}%. Hỏi giá sau khi giảm là bao nhiêu?`, price * (100 - p) / 100, `Số tiền giảm: ${fmt(price)} × ${p}% = ${fmt(price * p / 100)} đồng. Giá mới: ${fmt(price)} − ${fmt(price * p / 100)} = ${fmt(price * (100 - p) / 100)} đồng`, '', { u: 'đồng', inp: 0 }); };
SK.sumRatio = ({ diff = false }) => { let m, n; do { m = ri(1, 5); n = ri(m + 1, 7); } while (gcd(m, n) > 1); const k = ri(3, 20), a = m * k, b = n * k; if (!diff) return NUM(`Tổng hai số là ${a + b}. Tỉ số của số bé và số lớn là ${fr(m, n)}. Tìm số lớn.`, b, `Ta có sơ đồ: số bé ${m} phần, số lớn ${n} phần.` + BG([['Tổng số phần bằng nhau là:', `${m} + ${n} = ${m + n} (phần)`], ['Giá trị một phần là:', `${a + b} : ${m + n} = ${k}`], ['Số lớn là:', `${k} × ${n} = ${b}`]], `${b}`, 'Tổng – tỉ: tìm tổng số phần → giá trị 1 phần → số cần tìm.'), '', { min: 1, w: [a] }); return NUM(`Hiệu hai số là ${b - a}. Tỉ số của số bé và số lớn là ${fr(m, n)}. Tìm số bé.`, a, `Ta có sơ đồ: số bé ${m} phần, số lớn ${n} phần.` + BG([['Hiệu số phần bằng nhau là:', `${n} − ${m} = ${n - m} (phần)`], ['Giá trị một phần là:', `${b - a} : ${n - m} = ${k}`], ['Số bé là:', `${k} × ${m} = ${a}`]], `${a}`, 'Hiệu – tỉ: tìm hiệu số phần → giá trị 1 phần → số cần tìm.'), '', { min: 1, w: [b] }); };
SK.mapScale = () => { const s = pick([1000, 10000, 100000, 500000]), cm = ri(2, 12), real = cm * s; return NUM(`Trên bản đồ tỉ lệ 1 : ${fmt(s)}, quãng đường dài ${cm} cm. Độ dài thật là bao nhiêu mét?`, real / 100, BG([['Độ dài thật của quãng đường là:', `${cm} × ${fmt(s)} = ${fmt(real)} (cm)`], ['', `${fmt(real)} cm = ${fmt(real / 100)} m`]], `${fmt(real / 100)} m`, 'Độ dài thật = độ dài trên bản đồ × số lần thu nhỏ.'), '', { u: 'm', inp: .3 }); };
SK.motion = ({ ask = 'v' }) => {
  // vận tốc sát thực tế của từng phương tiện (km/giờ)
  const [who, act, lo, hi] = pick([['Một ô tô', 'đi', 40, 80], ['Một xe máy', 'đi', 30, 50], ['Một người đi xe đạp', 'đi', 10, 16], ['Một người đi bộ', 'đi', 4, 5], ['Một ca nô', 'chạy', 18, 30], ['Một tàu hỏa', 'chạy', 50, 90]]);
  const walk = hi < 20, half = Math.random() < .4, t = ri(1, walk ? 2 : 4) + (half ? .5 : walk ? 0 : 1); let v = ri(lo, hi); if (half && v % 2) v += v < hi ? 1 : -1;
  const s = v * t, F = fmt, N = who.replace(/^Một /, ''), it = /^người/.test(N) ? 'người đó' : N, k = ask === 'any' ? pick(['v', 's', 't']) : ask;
  if (k === 'v') return NUM(`${who} ${act} quãng đường ${F(s)} km hết ${F(t)} giờ. Tính vận tốc của ${it}.`, v, BG([[`Vận tốc của ${it} là:`, `${F(s)} : ${F(t)} = ${v} (km/giờ)`]], `${v} km/giờ`, 'Vận tốc = quãng đường : thời gian.'), '', { u: 'km/giờ' });
  if (k === 's') return NUM(`${who} ${act} với vận tốc ${v} km/giờ trong ${F(t)} giờ. Tính quãng đường ${it} ${act} được.`, s, BG([[`Quãng đường ${it} ${act} được là:`, `${v} × ${F(t)} = ${F(s)} (km)`]], `${F(s)} km`, 'Quãng đường = vận tốc × thời gian.'), '', { u: 'km' });
  return NUM(`${who} ${act} quãng đường ${F(s)} km với vận tốc ${v} km/giờ. Hỏi ${it} ${act} hết bao nhiêu giờ?`, t, BG([[`Thời gian ${it} ${act} hết quãng đường là:`, `${F(s)} : ${v} = ${F(t)} (giờ)`]], `${F(t)} giờ`, 'Thời gian = quãng đường : vận tốc.'), '', { u: 'giờ' });
};

/* --- lớp 6–9 --- */
SK.setCount = () => { const n = ri(3, 8), s = ri(0, 20), arr = Array.from({ length: n }, (_, i) => s + i); return NUM(`Tập hợp A = {x ∈ ℕ | ${s} ≤ x ≤ ${s + n - 1}} có bao nhiêu phần tử?`, n, `A = {${arr.join('; ')}} có ${n} phần tử.`, '', { inp: 0, w: [n - 1, n + 1] }); };
SK.power = () => { const a = ri(2, 9), n = ri(2, a > 5 ? 3 : 4), t = ri(0, 2); if (t === 0) return NUM(`Tính: <b>${a}<sup>${n}</sup></b>`, a ** n, `${a}<sup>${n}</sup> = ${Array(n).fill(a).join(' × ')} = ${a ** n}`, '', { w: [a * n] }); if (t === 1) { const m = ri(1, 4); return Q(`Viết gọn: <b>${a}<sup>${n}</sup> × ${a}<sup>${m}</sup></b>`, `${a}<sup>${n + m}</sup>`, [`${a}<sup>${n * m}</sup>`, `${a * a}<sup>${n + m}</sup>`, `${a}<sup>${Math.abs(n - m)}</sup>`], 'Nhân hai lũy thừa cùng cơ số: giữ nguyên cơ số, cộng các số mũ.'); } const m = ri(1, n); return Q(`Viết gọn: <b>${a}<sup>${n + m}</sup> : ${a}<sup>${m}</sup></b>`, `${a}<sup>${n}</sup>`, [`${a}<sup>${n + 2 * m}</sup>`, `${a}<sup>${(n + m) / m | 0}</sup>`, `1<sup>${n}</sup>`], 'Chia hai lũy thừa cùng cơ số: giữ nguyên cơ số, trừ các số mũ.'); };
SK.order6 = () => { const a = ri(2, 5), b = ri(2, 3), c = ri(2, 9), d = ri(10, 50); return NUM(`Tính: <b>${d} + ${c} × ${a}<sup>${b}</sup></b>`, d + c * a ** b, `Lũy thừa → nhân → cộng: ${a}<sup>${b}</sup> = ${a ** b}; ${c} × ${a ** b} = ${c * a ** b}; ${d} + ${c * a ** b} = ${d + c * a ** b}`, '', { w: [(d + c) * a ** b, d + c * a * b] }); };
SK.divisible = () => { const k = pick([2, 3, 5, 9]), n = ri(100, 9999), ok = n - n % k + k, wr = []; for (let x = n - 12; wr.length < 3; x += ri(1, 3)) if (x % k && x !== ok && !wr.includes(x)) wr.push(x); const rule = { 2: 'chữ số tận cùng là 0, 2, 4, 6, 8', 5: 'chữ số tận cùng là 0 hoặc 5', 3: 'tổng các chữ số chia hết cho 3', 9: 'tổng các chữ số chia hết cho 9' }[k]; return Q(`Số nào chia hết cho ${k}?`, fmt(ok), wr.map(fmt), `Số chia hết cho ${k} khi ${rule}.`); };
const isPrime = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
SK.prime = () => { const ps = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47], comp = [4, 6, 8, 9, 10, 12, 14, 15, 21, 25, 27, 33, 35, 39, 49, 51, 1]; const p = pick(ps); return Q('Số nào là số nguyên tố?', p, sample(comp, 3), `Số nguyên tố là số tự nhiên lớn hơn 1, chỉ có hai ước là 1 và chính nó. ${p} là số nguyên tố.`); };
SK.gcdLcm = ({ which = 'gcd' }) => { const g = ri(2, 12), a = g * ri(1, 6), b = g * ri(2, 7); if (which === 'gcd') return NUM(`Tìm ƯCLN(${a}, ${b}).`, gcd(a, b), `Phân tích ra thừa số nguyên tố rồi lấy các thừa số chung với số mũ nhỏ nhất: ƯCLN = ${gcd(a, b)}`, '', { min: 1, w: [lcm(a, b)] }); return NUM(`Tìm BCNN(${a}, ${b}).`, lcm(a, b), `Lấy các thừa số chung và riêng với số mũ lớn nhất: BCNN = ${lcm(a, b)}`, '', { min: 1, w: [a * b, gcd(a, b)] }); };
SK.intOp = ({ ops = ['+', '-', '*'] }) => { const op = pick(ops), a = ri(-50, 50), b = ri(-30, 30) || 7; const sh = x => x < 0 ? `(${fmt(x)})` : fmt(x); let r, q; if (op === '+') { r = a + b; q = `${sh(a)} + ${sh(b)}`; } else if (op === '-') { r = a - b; q = `${sh(a)} − ${sh(b)}`; } else if (op === '*') { const x = ri(-12, 12) || 3, y = ri(-9, 9) || -4; r = x * y; q = `${sh(x)} × ${sh(y)}`; } else { const y = ri(-9, 9) || 3, z = ri(-12, 12) || 2; r = z; q = `${sh(y * z)} : ${sh(y)}`; } return NUM(`Tính: <b>${q}</b>`, r, op === '*' || op === '/' ? 'Cùng dấu thì kết quả dương, khác dấu thì kết quả âm.' : 'Trừ một số nguyên là cộng với số đối của nó. Cộng hai số khác dấu: lấy hiệu phần tự nhiên, dấu của số có phần tự nhiên lớn hơn.', '', { min: -999, w: [-r] }); };
SK.intCompare = () => { const a = ri(-50, 50), b = ri(-50, 50); if (a === b) return SK.intCompare(); const s = a > b ? '>' : '<'; return Q(`So sánh: <b>${fmt(a)} … ${fmt(b)}</b>`, s, ['>', '<', '='], 'Trên trục số, số nằm bên phải thì lớn hơn. Mọi số âm đều bé hơn 0 và bé hơn số dương.'); };
SK.bracket = () => { const a = ri(10, 99), b = ri(10, 99), c = ri(10, 99); return NUM(`Tính hợp lí: <b>${a} − (${a} − ${b}) + ${c}</b>`, b + c, `Bỏ ngoặc có dấu "−" đứng trước thì đổi dấu các số hạng trong ngoặc: ${a} − ${a} + ${b} + ${c} = ${b + c}`, '', { w: [2 * a - b + c] }); };
SK.solveLinear = ({ grade = 7 }) => { const a = ri(2, 9) * (grade >= 8 && Math.random() < .3 ? -1 : 1), x = ri(-10, 12), b = ri(-20, 20), c = a * x + b; const sb = b >= 0 ? `+ ${b}` : `− ${-b}`; return NUM(grade < 8 ? `Tìm x, biết: <b>${a}x ${sb} = ${c}</b>` : `Giải phương trình: <b>${a}x ${sb} = ${c}</b>. Tìm x.`, x, `Chuyển vế: ${a}x = ${c} ${b >= 0 ? '−' : '+'} ${Math.abs(b)} = ${c - b}; x = ${c - b} : ${a} = ${x}`, '', { min: -99, w: [-x] }); };
SK.sqrt = ({ cube = false }) => { if (cube) { const a = ri(-6, 6) || 2; return NUM(`Tính: <b>∛${a ** 3 < 0 ? '(' + fmt(a ** 3) + ')' : a ** 3}</b>`, a, `Vì ${a < 0 ? '(' + a + ')' : a}³ = ${a ** 3} nên căn bậc ba của ${a ** 3} là ${a}.`, '', { min: -99 }); } const a = ri(1, 20); return NUM(`Tính: <b>√${a * a}</b>`, a, `Vì ${a}² = ${a * a} và ${a} ≥ 0 nên √${a * a} = ${a}.`, '', { min: 0, w: [a * a / 2] }); };
SK.sqrtOps = () => { const a = ri(2, 9), b = pick([2, 3, 5]), k = ri(2, 5); return Q(`Đưa thừa số ra ngoài dấu căn: <b>√${a * a * b}</b> = ?`, `${a}√${b}`, [`${b}√${a}`, `${a * a}√${b}`, `√${a}${b}`], `√${a * a * b} = √(${a}² · ${b}) = ${a}√${b}`); };
SK.angleTri = () => { const a = ri(30, 80), b = ri(30, 150 - a); return NUM(`Tam giác ABC có Â = ${a}°, B̂ = ${b}°. Tính Ĉ.`, 180 - a - b, `Tổng ba góc của tam giác bằng 180°: Ĉ = 180° − ${a}° − ${b}° = ${180 - a - b}°`, '', { u: '°' }); };
SK.angleQuad = () => { const a = ri(60, 120), b = ri(60, 120), c = ri(60, 110); return NUM(`Tứ giác ABCD có Â = ${a}°, B̂ = ${b}°, Ĉ = ${c}°. Tính D̂.`, 360 - a - b - c, `Tổng các góc của tứ giác bằng 360°: D̂ = 360° − ${a}° − ${b}° − ${c}° = ${360 - a - b - c}°`, '', { u: '°' }); };
SK.isoAngle = () => { const t = ri(20, 140); return NUM(`Tam giác ABC cân tại A có Â = ${t % 2 ? t + 1 : t}°. Tính góc B.`, (180 - (t % 2 ? t + 1 : t)) / 2, `Hai góc ở đáy bằng nhau: B̂ = (180° − ${t % 2 ? t + 1 : t}°) : 2 = ${(180 - (t % 2 ? t + 1 : t)) / 2}°`, '', { u: '°' }); };
SK.proportion = () => { const a = ri(2, 9), b = ri(2, 9), k = ri(2, 6); return NUM(`Tìm x biết: <b>x / ${a * k} = ${b} / ${a}</b>`, b * k, `x = ${a * k} × ${b} : ${a} = ${b * k}`, '', { min: 1 }); };
SK.ratioSeq = () => { const a = ri(2, 7), b = ri(2, 7), k = ri(2, 9); return NUM(`Tìm x, y biết x/${a} = y/${b} và x + y = ${(a + b) * k}. Giá trị của x là:`, a * k, `Theo tính chất dãy tỉ số bằng nhau: x/${a} = y/${b} = (x + y)/(${a} + ${b}) = ${(a + b) * k}/${a + b} = ${k}. Vậy x = ${a * k}`, '', { min: 1, w: [b * k] }); };
SK.propDirect = ({ inverse = false }) => { const x1 = ri(2, 8), y1 = ri(2, 9) * x1, x2 = ri(2, 10); if (!inverse) { const k = y1 / x1; return NUM(`y tỉ lệ thuận với x. Khi x = ${x1} thì y = ${y1}. Tính y khi x = ${x2}.`, k * x2, `Hệ số tỉ lệ k = ${y1} : ${x1} = ${k}; y = ${k} × ${x2} = ${k * x2}`); } const a = ri(2, 6) * 12, xa = pick([2, 3, 4, 6]), xb = pick([2, 3, 4, 6, 12]); return NUM(`y tỉ lệ nghịch với x. Khi x = ${xa} thì y = ${a / xa}. Tính y khi x = ${xb}.`, a / xb, `Hệ số a = x × y = ${xa} × ${a / xa} = ${a}; y = ${a} : ${xb} = ${a / xb}`); };
SK.polyValue = () => { const a = ri(1, 5), b = ri(-9, 9), c = ri(-9, 9), x = ri(-3, 3); const sg = v => v >= 0 ? `+ ${v}` : `− ${-v}`; return NUM(`Tính giá trị của P(x) = ${a === 1 ? '' : a}x² ${sg(b)}x ${sg(c)} tại x = ${x}.`, a * x * x + b * x + c, `Thay x = ${x}: ${a}·(${x})² ${sg(b)}·(${x}) ${sg(c)} = ${a * x * x + b * x + c}`, '', { min: -999 }); };
SK.polyDeg = () => { const n = ri(2, 5), m = ri(1, 4); return NUM(`Bậc của đơn thức <b>${ri(2, 9)}x<sup>${n}</sup>y<sup>${m}</sup></b> là:`, n + m, `Bậc của đơn thức là tổng số mũ của các biến: ${n} + ${m} = ${n + m}`, '', { inp: 0, min: 1, w: [n * m] }); };
SK.identity = () => { const t = ri(0, 2), a = ri(1, 9); if (t === 0) return Q(`Khai triển: (x + ${a})² = ?`, `x² + ${2 * a}x + ${a * a}`, [`x² + ${a * a}`, `x² + ${a}x + ${a * a}`, `x² − ${2 * a}x + ${a * a}`], '(A + B)² = A² + 2AB + B²'); if (t === 1) return Q(`Khai triển: (x − ${a})² = ?`, `x² − ${2 * a}x + ${a * a}`, [`x² − ${a * a}`, `x² + ${2 * a}x + ${a * a}`, `x² − ${2 * a}x − ${a * a}`], '(A − B)² = A² − 2AB + B²'); const n = ri(11, 99), m = pick([1, 2, 3]); return NUM(`Tính nhanh: <b>${n + m} × ${n - m}</b>`, n * n - m * m, `(${n} + ${m})(${n} − ${m}) = ${n}² − ${m}² = ${n * n} − ${m * m} = ${n * n - m * m}`); };
SK.factor = () => { const a = ri(1, 9), b = ri(1, 9); return Q(`Phân tích thành nhân tử: x² ${b - a >= 0 ? '+' : '−'} ${Math.abs(b - a) === 1 ? '' : Math.abs(b - a)}x − ${a * b}`.replace('+ 0x', '').replace('− 0x', ''), `(x − ${a})(x + ${b})`, [`(x + ${a})(x − ${b})`, `(x − ${a})(x − ${b})`, `(x + ${a})(x + ${b})`], `Kiểm tra: (x − ${a})(x + ${b}) = x² + ${b}x − ${a}x − ${a * b}`); };
SK.pythag = () => { const tr = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20]]); if (Math.random() < .5) return NUM(`Tam giác ABC vuông tại A có AB = ${tr[0]} cm, AC = ${tr[1]} cm. Tính BC.`, tr[2], `Định lí Pythagore: BC² = AB² + AC² = ${tr[0] ** 2} + ${tr[1] ** 2} = ${tr[2] ** 2}; BC = ${tr[2]} cm`, '', { u: 'cm', w: [tr[0] + tr[1]] }); return NUM(`Tam giác vuông có cạnh huyền ${tr[2]} cm, một cạnh góc vuông ${tr[0]} cm. Tính cạnh góc vuông còn lại.`, tr[1], `${tr[2]}² − ${tr[0]}² = ${tr[2] ** 2 - tr[0] ** 2} → ${tr[1]} cm`, '', { u: 'cm' }); };
SK.midline = () => { const a = ri(3, 20) * 2; return NUM(`Tam giác ABC có M, N lần lượt là trung điểm của AB, AC; BC = ${a} cm. Tính MN.`, a / 2, `MN là đường trung bình nên MN = BC : 2 = ${a / 2} cm`, '', { u: 'cm' }); };
SK.thales = () => { const k = ri(2, 5), am = ri(2, 8), an = ri(2, 8); return NUM(`Tam giác ABC có MN // BC (M ∈ AB, N ∈ AC). Biết AM = ${am} cm, AB = ${am * k} cm, AN = ${an} cm. Tính AC.`, an * k, `Định lí Thalès: AM/AB = AN/AC ⇒ AC = AN × AB : AM = ${an} × ${am * k} : ${am} = ${an * k} cm`, '', { u: 'cm' }); };
SK.linFunc = () => { const a = ri(-5, 5) || 2, b = ri(-9, 9), x = ri(-4, 5); if (Math.random() < .5) return NUM(`Cho hàm số y = ${a}x ${b >= 0 ? '+ ' + b : '− ' + -b}. Tính y khi x = ${x}.`, a * x + b, `y = ${a} · (${x}) ${b >= 0 ? '+ ' + b : '− ' + -b} = ${a * x + b}`, '', { min: -999 }); return NUM(`Hệ số góc của đường thẳng y = ${a}x ${b >= 0 ? '+ ' + b : '− ' + -b} là:`, a, `Đường thẳng y = ax + b có hệ số góc là a = ${a}.`, '', { min: -99, inp: 0, w: [b] }); };
SK.system = () => { const x = ri(-6, 8), y = ri(-6, 8), a = ri(1, 4), b = ri(1, 4), c = ri(1, 4), d = -ri(1, 4); if (a * d - b * c === 0 || x === 0 || y === 0 || x === y || x === -y) return SK.system(); const sg = v => v >= 0 ? '+ ' + (v === 1 ? '' : v) : '− ' + (v === -1 ? '' : -v); return Q(`Giải hệ: { ${a === 1 ? '' : a}x ${sg(b)}y = ${a * x + b * y} ; ${c === 1 ? '' : c}x ${sg(d)}y = ${c * x + d * y} }`, `(x; y) = (${x}; ${y})`, [`(x; y) = (${y}; ${x})`, `(x; y) = (${x}; ${-y})`, `(x; y) = (${-x}; ${y})`], `Dùng phương pháp thế hoặc cộng đại số. Thử lại: ${a}·${x} + ${b}·${y} = ${a * x + b * y} ✓`); };
SK.quad = () => { const r1 = ri(-7, 7), r2 = ri(-7, 7), S = r1 + r2, P = r1 * r2, sg = v => v >= 0 ? '+ ' + v : '− ' + -v; const eq = `x² ${sg(-S)}x ${sg(P)} = 0`.replace('+ 0x ', '').replace('− 0x ', ''); const t = ri(0, 2); if (t === 0) return Q(`Nghiệm của phương trình ${eq} là:`, r1 === r2 ? `x = ${r1} (nghiệm kép)` : `x₁ = ${Math.min(r1, r2)}; x₂ = ${Math.max(r1, r2)}`, [`x₁ = ${-Math.max(r1, r2)}; x₂ = ${-Math.min(r1, r2)}`, `x₁ = ${Math.min(r1, r2) - 1}; x₂ = ${Math.max(r1, r2) + 1}`, 'Vô nghiệm'], `Δ = ${S * S - 4 * P}. Dùng công thức nghiệm (hoặc nhẩm nghiệm theo Viète: tổng ${S}, tích ${P}).`); if (t === 1) return NUM(`Phương trình ${eq} có hai nghiệm x₁, x₂. Tính x₁ + x₂.`, S, `Theo định lí Viète: x₁ + x₂ = −b/a = ${S}`, '', { min: -99, w: [-S, P] }); return NUM(`Phương trình ${eq} có hai nghiệm x₁, x₂. Tính x₁ · x₂.`, P, `Theo định lí Viète: x₁ · x₂ = c/a = ${P}`, '', { min: -99, w: [-P, S] }); };
SK.parabola = () => { const a = pick([-3, -2, -1, 1, 2, 3, 0.5]), x = ri(-4, 4); return NUM(`Cho hàm số y = ${fmt(a)}x². Tính y khi x = ${x}.`, a * x * x, `y = ${fmt(a)} · (${x})² = ${fmt(a)} · ${x * x} = ${fmt(a * x * x)}`, '', { min: -99 }); };
SK.ineq = () => { const a = ri(2, 6), b = ri(-10, 10), c = ri(-10, 20), v = (c - b) / a; return Q(`Nghiệm của bất phương trình ${a}x ${b >= 0 ? '+ ' + b : '− ' + -b} > ${c} là:`, `x > ${fmt(+v.toFixed(2))}`, [`x < ${fmt(+v.toFixed(2))}`, `x > ${fmt(+((c + b) / a).toFixed(2))}`, `x ≥ ${fmt(+v.toFixed(2))}`], `${a}x > ${c} ${b >= 0 ? '−' : '+'} ${Math.abs(b)} = ${c - b}; chia hai vế cho ${a} > 0 (giữ chiều): x > ${fmt(+v.toFixed(2))}`); };
SK.trig = () => { const tr = pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10]]), f = pick(['sin', 'cos', 'tan']); const [n, d] = f === 'sin' ? reduce(tr[0], tr[2]) : f === 'cos' ? reduce(tr[1], tr[2]) : reduce(tr[0], tr[1]); return Q(`Tam giác ABC vuông tại A có AC = ${tr[0]}, AB = ${tr[1]}, BC = ${tr[2]}. Tính ${f} B.`, fr(n, d), [fr(tr[1], tr[2]), fr(tr[0], tr[2]), fr(tr[1], tr[0]), fr(tr[0], tr[1])].filter(x => x !== fr(n, d)), 'sin = đối/huyền; cos = kề/huyền; tan = đối/kề (đối với góc B: cạnh đối là AC, cạnh kề là AB).'); };
SK.arc = () => { const r = ri(2, 10), n = pick([30, 45, 60, 90, 120, 180]); if (Math.random() < .5) return NUM(`Tính độ dài cung ${n}° của đường tròn bán kính ${r} cm (π ≈ 3,14; làm tròn đến hàng phần trăm).`, +(3.14 * r * n / 180).toFixed(2), `l = πRn/180 = 3,14 × ${r} × ${n} : 180 ≈ ${fmt(+(3.14 * r * n / 180).toFixed(2))} cm`, '', { u: 'cm', inp: .2 }); return NUM(`Tính diện tích hình quạt tròn bán kính ${r} cm, cung ${n}° (π ≈ 3,14; làm tròn đến hàng phần trăm).`, +(3.14 * r * r * n / 360).toFixed(2), `S = πR²n/360 = 3,14 × ${r * r} × ${n} : 360 ≈ ${fmt(+(3.14 * r * r * n / 360).toFixed(2))} cm²`, '', { u: 'cm²', inp: .2 }); };
SK.solidRound = () => { const r = ri(1, 6), h = ri(2, 10), t = ri(0, 2); if (t === 0) return NUM(`Hình trụ bán kính đáy ${r} cm, chiều cao ${h} cm. Tính thể tích (π ≈ 3,14).`, +(3.14 * r * r * h).toFixed(2), `V = πr²h = 3,14 × ${r * r} × ${h} = ${fmt(+(3.14 * r * r * h).toFixed(2))} cm³`, '', { u: 'cm³', inp: .2 }); if (t === 1) return NUM(`Hình nón bán kính đáy ${r} cm, chiều cao ${h * 3} cm. Tính thể tích (π ≈ 3,14).`, +(3.14 * r * r * h).toFixed(2), `V = ⅓πr²h = ⅓ × 3,14 × ${r * r} × ${h * 3} = ${fmt(+(3.14 * r * r * h).toFixed(2))} cm³`, '', { u: 'cm³', inp: .2 }); return NUM(`Hình cầu bán kính ${r} cm. Tính diện tích mặt cầu (π ≈ 3,14).`, +(4 * 3.14 * r * r).toFixed(2), `S = 4πR² = 4 × 3,14 × ${r * r} = ${fmt(+(4 * 3.14 * r * r).toFixed(2))} cm²`, '', { u: 'cm²', inp: .2 }); };
SK.interest = () => { const P = ri(1, 9) * 10, r = pick([5, 6, 8, 10]), n = 2; const v = +(P * (1 + r / 100) ** n).toFixed(2); return NUM(`Gửi ${P} triệu đồng với lãi suất ${r}%/năm, lãi kép. Sau 2 năm được bao nhiêu triệu đồng? (làm tròn hàng phần trăm)`, v, `A = P(1 + r)ⁿ = ${P} × (1 + ${r}%)² = ${fmt(v)} triệu đồng`, '', { u: 'triệu đồng', inp: 0 }); };
SK.freqTable = () => { const vals = Array.from({ length: 12 }, () => ri(5, 9)), k = pick(vals), c = vals.filter(v => v === k).length; return NUM(`Điểm kiểm tra của 12 bạn: ${vals.join(', ')}. Tần số của giá trị ${k} là:`, c, `Đếm số lần ${k} xuất hiện: ${c} lần.`, '', { inp: 0, min: 1 }); };

/* ===== GHÉP BÀI HỌC ↔ KỸ NĂNG (theo tên bài trong sách) =====
   [lớp từ, lớp đến, biểu thức nhận tên bài, danh sách kỹ năng [tên, tham số]] */
const R = (g1, g2, re, ...skills) => ({ g1, g2, re, skills });
const MATH_RULES = [
  // lớp 1
  R(1, 1, /Các số 0, 1, 2|Các số 6, 7/, ['count', { max: 10 }], ['seq', { max: 10 }]),
  R(1, 1, /Nhiều hơn, ít hơn/, ['moreLess']),
  R(1, 1, /So sánh số có hai/, ['compare', { max: 99, min: 10 }]),
  R(1, 1, /So sánh số/, ['compare', { max: 10 }]),
  R(1, 1, /Mấy và mấy/, ['split', { max: 10 }]),
  R(1, 1, /Hình vuông, hình tròn|lắp ghép|Ôn tập hình học/, ['shapeName', {}]),
  R(1, 1, /Khối lập phương/, ['solidName', { set: ['khối lập phương', 'khối hộp chữ nhật'] }]),
  R(1, 1, /Phép cộng trong phạm vi 10|Bảng cộng/, ['add', { a: [0, 9], b: [0, 9], max: 10 }]),
  R(1, 1, /Phép trừ trong phạm vi 10|bảng trừ/, ['sub', { a: [1, 10], b: [0, 9] }]),
  R(1, 1, /Ôn tập các số trong phạm vi 10|Ôn tập các số và phép tính trong phạm vi 10$/, ['count', { max: 10 }], ['compare', { max: 10 }], ['add', { a: [0, 9], b: [0, 9], max: 10 }]),
  R(1, 1, /Ôn tập phép cộng, phép trừ trong phạm vi 10/, ['add', { a: [0, 9], b: [0, 9], max: 10 }], ['sub', { a: [1, 10], b: [0, 9] }]),
  R(1, 1, /Số có hai chữ số|Bảng các số từ 1 đến 100/, ['place2'], ['seq', { max: 100 }]),
  R(1, 1, /Dài hơn|Đơn vị đo độ dài|ước lượng và đo/, ['measureWord', { kind: 'cm' }]),
  R(1, 1, /cộng số có hai chữ số với số có một/, ['add', { a: [10, 89], b: [1, 9], max: 99, carry: false }]),
  R(1, 1, /cộng số có hai chữ số với số có hai/, ['add', { a: [10, 80], b: [10, 80], max: 99, carry: false }]),
  R(1, 1, /trừ số có hai chữ số cho số có một/, ['sub', { a: [10, 99], b: [1, 9], borrow: false }]),
  R(1, 1, /trừ số có hai chữ số cho số có hai/, ['sub', { a: [20, 99], b: [10, 90], borrow: false }]),
  R(1, 1, /Xem giờ đúng|xem lịch và giờ/, ['clock', { step: 60 }], ['weekday']),
  R(1, 1, /Các ngày trong tuần/, ['weekday']),
  R(1, 1, /phạm vi 100|đo lường/, ['add', { a: [10, 80], b: [1, 19], max: 99, carry: false }], ['sub', { a: [20, 99], b: [1, 20], borrow: false }], ['compare', { max: 99 }]),
  // lớp 2
  R(2, 2, /Ôn tập các số đến 100|Tia số/, ['neighbor', { max: 100 }], ['seq', { max: 100, step: [1, 2, 5, 10] }], ['compare', { max: 99 }]),
  R(2, 2, /thành phần của phép cộng/, ['terms']),
  R(2, 2, /Hơn, kém/, ['diffMore']),
  R(2, 2, /\(không nhớ\) trong phạm vi 100/, ['add', { a: [10, 80], b: [10, 80], max: 99, carry: false }], ['sub', { a: [20, 99], b: [10, 80], borrow: false }]),
  R(2, 2, /cộng \(qua 10\)|Bảng cộng \(qua 10\)/, ['add', { a: [2, 9], b: [2, 9], max: 18, carry: true }]),
  R(2, 2, /trừ \(qua 10\)|Bảng trừ \(qua 10\)/, ['sub', { a: [11, 18], b: [2, 9], borrow: true }]),
  R(2, 2, /thêm, bớt|nhiều hơn, ít hơn một số/, ['wordAdd', { max: 100 }]),
  R(2, 2, /Ki-lô-gam/, ['measureWord', { kind: 'kg' }]),
  R(2, 2, /^Lít$|Ki-lô-gam, Lít/, ['measureWord', { kind: 'l' }]),
  R(2, 2, /cộng \(có nhớ\) số có hai chữ số với số có một/, ['add', { a: [11, 89], b: [2, 9], max: 99, carry: true }]),
  R(2, 2, /cộng \(có nhớ\) số có hai chữ số với số có hai/, ['add', { a: [11, 80], b: [11, 80], max: 99, carry: true }]),
  R(2, 2, /trừ \(có nhớ\) số có hai chữ số cho số có một/, ['sub', { a: [11, 99], b: [2, 9], borrow: true }]),
  R(2, 2, /trừ \(có nhớ\) số có hai chữ số cho số có hai/, ['sub', { a: [21, 99], b: [11, 89], borrow: true }]),
  R(2, 2, /Điểm, đoạn thẳng|Đường gấp khúc|Ôn tập hình phẳng/, ['polyline'], ['shapeName', { set: ['hình tứ giác', 'hình tam giác', 'hình chữ nhật', 'hình vuông'] }]),
  R(2, 2, /Ngày – giờ|Ngày – tháng/, ['dayHour'], ['clock', { step: 15 }]),
  R(2, 2, /phạm vi 20, 100|Ôn tập phép cộng, phép trừ trong phạm vi 100/, ['add', { a: [11, 80], b: [5, 80], max: 99 }], ['sub', { a: [21, 99], b: [5, 80] }], ['wordAdd', { max: 100 }]),
  R(2, 2, /Ôn tập đo lường/, ['measureWord', { kind: 'kg' }], ['dayHour'], ['convert', { kind: 'len', units: ['m', 'dm', 'cm'] }]),
  R(2, 2, /^Phép nhân$/, ['mulMeaning']),
  R(2, 2, /Thừa số, tích|Số bị chia, số chia/, ['mulTerms']),
  R(2, 2, /Bảng nhân 2/, ['mulTable', { t: 2 }]), R(2, 2, /Bảng nhân 5/, ['mulTable', { t: 5 }]),
  R(2, 2, /^Phép chia$/, ['divTable', { t: [2, 5] }]),
  R(2, 2, /Bảng chia 2/, ['divTable', { t: 2 }]), R(2, 2, /Bảng chia 5/, ['divTable', { t: 5 }]),
  R(2, 2, /Khối trụ, khối cầu/, ['solidName', {}]),
  R(2, 2, /Đơn vị, chục, trăm|tròn trăm|Số có ba chữ số|Viết số thành tổng/, ['place3', { digits: 3 }], ['seq', { max: 1000, step: [10, 100] }]),
  R(2, 2, /So sánh các số có ba/, ['compare', { max: 999, min: 100 }]),
  R(2, 2, /Đề-xi-mét, mét, ki-lô-mét/, ['convert', { kind: 'len', units: ['km', 'm', 'dm', 'cm'] }]),
  R(2, 2, /tiền Việt Nam/, ['money', {}]),
  R(2, 2, /cộng \(không nhớ\) trong phạm vi 1000/, ['add', { a: [100, 800], b: [10, 199], max: 999, carry: false }]),
  R(2, 2, /cộng \(có nhớ\) trong phạm vi 1000/, ['add', { a: [100, 800], b: [10, 199], max: 999, carry: true }]),
  R(2, 2, /trừ \(không nhớ\) trong phạm vi 1000/, ['sub', { a: [200, 999], b: [10, 199], borrow: false }]),
  R(2, 2, /trừ \(có nhớ\) trong phạm vi 1000/, ['sub', { a: [200, 999], b: [10, 199], borrow: true }]),
  R(2, 2, /kiểm đếm|Biểu đồ tranh/, ['chart', { kind: 'pic' }]),
  R(2, 2, /Chắc chắn, có thể|lựa chọn khả năng/, ['chance']),
  R(2, 2, /Ôn tập các số trong phạm vi 1000|phạm vi 1000/, ['place3', { digits: 3 }], ['compare', { max: 999, min: 100 }], ['add', { a: [100, 800], b: [10, 199], max: 999 }]),
  R(2, 2, /Ôn tập phép nhân, phép chia/, ['mulTable', { t: [2, 5] }], ['divTable', { t: [2, 5] }]),
  R(2, 2, /Ôn tập hình học/, ['polyline'], ['solidName', {}]),
  // lớp 3
  R(3, 3, /Ôn tập các số đến 1000/, ['place3', { digits: 3 }], ['compare', { max: 999, min: 100 }]),
  R(3, 3, /Ôn tập phép cộng, phép trừ trong phạm vi 1000/, ['add', { a: [100, 800], b: [10, 199], max: 999 }], ['sub', { a: [200, 999], b: [10, 199] }]),
  R(3, 3, /Tìm thành phần trong phép cộng/, ['findAddSub', { max: 1000 }]),
  R(3, 3, /bảng nhân 2; 5/, ['mulTable', { t: [2, 5] }], ['divTable', { t: [2, 5] }]),
  ...[3, 4, 6, 7, 8, 9].map(n => R(3, 3, new RegExp('Bảng nhân ' + n), ['mulTable', { t: n }], ['divTable', { t: n }])),
  R(3, 3, /Tìm thành phần trong phép nhân/, ['findMulDiv']),
  R(3, 3, /Một phần mấy/, ['fracOf']),
  R(3, 3, /trung điểm/, ['midpoint']),
  R(3, 3, /Hình tròn\. Tâm/, ['circle']),
  R(3, 3, /Góc, góc vuông|vẽ góc vuông/, ['angle', { deg: false }]),
  R(3, 3, /Hình tam giác\. Hình tứ giác/, ['sides'], ['shapeName', { set: ['hình tam giác', 'hình tứ giác', 'hình chữ nhật', 'hình vuông'] }]),
  R(3, 3, /Khối lập phương/, ['solidName', { set: ['khối lập phương', 'khối hộp chữ nhật', 'khối trụ', 'khối cầu'] }]),
  R(3, 3, /Ôn tập hình học và đo lường/, ['perimeter', { shapes: ['cn', 'vuong', 'tg'] }], ['convert', { kind: 'len', units: ['m', 'dm', 'cm', 'mm'] }], ['midpoint']),
  R(3, 3, /Nhân số có hai chữ số với/, ['mulBy1', { d: 2 }]),
  R(3, 3, /Gấp một số|Giảm một số|lớn gấp mấy lần/, ['timesUp']),
  R(3, 3, /chia hết, phép chia có dư/, ['divRem']),
  R(3, 3, /Chia số có hai chữ số/, ['divBy1', { d: 2 }]),
  R(3, 3, /hai bước tính/, ['twoStep', { max: 1000 }]),
  R(3, 3, /Mi-li-mét/, ['convert', { kind: 'len', units: ['m', 'dm', 'cm', 'mm'] }]),
  R(3, 3, /^Gam$/, ['convert', { kind: 'mass', units: ['kg', 'g'] }], ['measureWord', { kind: 'g' }]),
  R(3, 3, /Mi-li-lít/, ['convert', { kind: 'vol' }], ['measureWord', { kind: 'ml' }]),
  R(3, 3, /Nhiệt độ/, ['temp']),
  R(3, 3, /Nhân số có ba chữ số/, ['mulBy1', { d: 3, max: 9999 }]),
  R(3, 3, /Chia số có ba chữ số/, ['divBy1', { d: 3 }]),
  R(3, 3, /Biểu thức số|Ôn tập biểu thức/, ['expr', {}]),
  R(3, 3, /phép nhân, phép chia trong phạm vi 100, 1000/, ['mulBy1', { d: 3, max: 999 }], ['divBy1', { d: 3 }], ['mulTable', { t: [2, 9] }]),
  R(3, 3, /bốn chữ số\. Số 10000|So sánh các số trong phạm vi 10000/, ['place3', { digits: 4 }], ['bigCompare', { digits: 4 }]),
  R(3, 3, /La Mã/, ['roman', { max: 20 }]),
  R(3, 3, /Làm tròn số đến hàng chục, hàng trăm/, ['round', { to: [10, 100], max: 9999 }]),
  R(3, 3, /Chu vi hình tam giác/, ['perimeter', {}]),
  R(3, 3, /Diện tích của một hình/, ['squares']),
  R(3, 3, /Diện tích hình chữ nhật/, ['area', { shapes: ['cn', 'vuong'], g3: true }]),
  R(3, 3, /Phép cộng trong phạm vi 10000/, ['add', { a: [1000, 8000], b: [100, 1999], max: 9999 }]),
  R(3, 3, /Phép trừ trong phạm vi 10000/, ['sub', { a: [2000, 9999], b: [100, 1999] }]),
  R(3, 3, /Nhân số có bốn chữ số/, ['mulBy1', { d: 4, max: 99999 }]),
  R(3, 3, /Chia số có bốn chữ số/, ['divBy1', { d: 4 }]),
  R(3, 3, /năm chữ số\. Số 100000|So sánh các số trong phạm vi 100000/, ['place3', { digits: 5 }], ['bigCompare', { digits: 5 }]),
  R(3, 3, /hàng nghìn, hàng chục nghìn/, ['round', { to: [1000, 10000], max: 99999 }]),
  R(3, 3, /Phép cộng trong phạm vi 100000/, ['add', { a: [10000, 80000], b: [1000, 19999], max: 99999 }]),
  R(3, 3, /Phép trừ trong phạm vi 100000/, ['sub', { a: [20000, 99999], b: [1000, 19999] }]),
  R(3, 3, /Xem đồng hồ|xem đồng hồ, xem lịch/, ['clock', { step: 1 }], ['dayHour']),
  R(3, 3, /^Tiền Việt Nam/, ['money', { big: true }]),
  R(3, 3, /Nhân số có năm chữ số/, ['mulBy1', { d: 5, max: 99999 }]),
  R(3, 3, /Chia số có năm chữ số/, ['divBy1', { d: 5 }]),
  R(3, 3, /Bảng số liệu|bảng số liệu/, ['chart', { kind: 'table' }]),
  R(3, 3, /Khả năng xảy ra/, ['chance']),
  R(3, 3, /Ôn tập các số trong phạm vi 10000, 100000/, ['place3', { digits: 5 }], ['bigCompare', { digits: 5 }], ['round', { to: [1000, 10000], max: 99999 }]),
  R(3, 3, /Ôn tập phép cộng, phép trừ trong phạm vi 100000/, ['add', { a: [10000, 80000], b: [1000, 19999], max: 99999 }], ['sub', { a: [20000, 99999], b: [1000, 19999] }]),
  R(3, 3, /Ôn tập phép nhân, phép chia trong phạm vi 100000/, ['mulBy1', { d: 4, max: 99999 }], ['divBy1', { d: 4 }]),
  // lớp 4
  R(4, 4, /Ôn tập các số đến 100 000/, ['place3', { digits: 5 }], ['bigCompare', { digits: 5 }]),
  R(4, 4, /Ôn tập các phép tính trong phạm vi 100 000/, ['add', { a: [10000, 80000], b: [1000, 19999], max: 99999 }], ['mulBy1', { d: 4, max: 99999 }], ['divBy1', { d: 4 }]),
  R(4, 4, /Số chẵn, số lẻ/, ['evenOdd']),
  R(4, 4, /Biểu thức chữ/, ['letterExpr']),
  R(4, 4, /ba bước tính/, ['twoStep', { max: 10000 }]),
  R(4, 4, /Đo góc|Góc nhọn, góc tù/, ['angle', { deg: true }]),
  R(4, 4, /sáu chữ số|Hàng và lớp|lớp triệu|Ôn tập các số đến lớp triệu/, ['place3', { digits: pick([6, 7, 8, 9]) }]),
  R(4, 4, /hàng trăm nghìn/, ['round', { to: [100000, 10000] }]),
  R(4, 4, /So sánh các số có nhiều/, ['bigCompare', { digits: 7 }]),
  R(4, 4, /dãy số tự nhiên/, ['seq', { max: 100000, step: [1, 2, 10, 100] }], ['evenOdd']),
  R(4, 4, /Yến, tạ, tấn/, ['convert', { kind: 'mass' }]),
  R(4, 4, /mét vuông/, ['convert', { kind: 'area', units: ['m²', 'dm²', 'cm²', 'mm²'] }]),
  R(4, 4, /Giây, thế kỉ/, ['century'], ['convert', { kind: 'time', units: ['thế kỉ', 'giờ', 'phút'] }]),
  R(4, 4, /cộng các số có nhiều/, ['add', { a: [100000, 800000], b: [10000, 199999], max: 999999 }]),
  R(4, 4, /trừ các số có nhiều/, ['sub', { a: [200000, 999999], b: [10000, 199999] }]),
  R(4, 4, /giao hoán và kết hợp của phép cộng/, ['props']),
  R(4, 4, /tổng và hiệu/, ['sumDiff']),
  R(4, 4, /vuông góc|song song/, ['angle', { deg: true }]),
  R(4, 4, /Hình bình hành, hình thoi/, ['shapeName', { set: ['hình bình hành', 'hình thoi', 'hình chữ nhật', 'hình vuông'] }]),
  R(4, 4, /Ôn tập phép cộng, phép trừ/, ['add', { a: [100000, 800000], b: [10000, 199999], max: 999999 }], ['sub', { a: [200000, 999999], b: [10000, 199999] }]),
  R(4, 4, /Ôn tâp hình học/, ['angle', { deg: true }], ['perimeter', {}]),
  R(4, 4, /Ôn tập đo lường/, ['convert', { kind: 'mass' }], ['convert', { kind: 'area', units: ['m²', 'dm²', 'cm²'] }], ['century']),
  R(4, 4, /Nhân với số có một chữ số/, ['mulBy1', { d: 5, max: 999999 }]),
  R(4, 4, /Chia cho số có một chữ số/, ['divBy1', { d: 5 }]),
  R(4, 4, /giao hoán và kết hợp của phép nhân|phân phối/, ['props']),
  R(4, 4, /Nhân, chia với 10, 100/, ['mul10']),
  R(4, 4, /Nhân với số có hai chữ số/, ['mulBig', { da: 3, db: 2 }]),
  R(4, 4, /Chia cho số có hai chữ số/, ['divBig', { db: 2 }]),
  R(4, 4, /trung bình cộng/, ['average']),
  R(4, 4, /rút về đơn vị/, ['unitRate']),
  R(4, 4, /Dãy số liệu|Biểu đồ cột/, ['chart', { kind: 'bar' }]),
  R(4, 4, /Số lần xuất hiện/, ['freq']),
  R(4, 4, /Khái niệm phân số/, ['fracRead']),
  R(4, 4, /Phân số và phép chia/, ['fracDiv']),
  R(4, 4, /Tính chất cơ bản của phân số/, ['fracEq']),
  R(4, 4, /Rút gọn phân số/, ['fracReduce']),
  R(4, 4, /Quy đồng/, ['fracCommon'], ['fracEq']),
  R(4, 4, /So sánh phân số/, ['fracCompare']),
  R(4, 4, /Phép cộng phân số/, ['fracAdd', {}]), R(4, 4, /Phép trừ phân số/, ['fracSub', {}]),
  R(4, 4, /Phép nhân phân số/, ['fracMul']), R(4, 4, /Phép chia phân số/, ['fracDivOp']),
  R(4, 4, /Tìm phân số của một số/, ['fracOfNum']),
  R(4, 4, /Ôn tập số tự nhiên/, ['place3', { digits: 7 }], ['bigCompare', { digits: 6 }], ['evenOdd']),
  R(4, 4, /Ôn tập phép tính với số tự nhiên/, ['mulBig', { da: 3, db: 2 }], ['divBig', { db: 2 }], ['props']),
  R(4, 4, /Ôn tập phân số|Ôn tập phép tính với phân số/, ['fracOps', {}], ['fracCompare'], ['fracReduce']),
  R(4, 4, /Ôn tập hình học và đo lường/, ['angle', { deg: true }], ['convert', { kind: 'mass' }], ['area', { shapes: ['cn', 'vuong', 'bh', 'thoi'] }]),
  R(4, 4, /thống kê và xác suất/, ['chart', { kind: 'bar' }], ['average'], ['freq']),
  // lớp 5
  R(5, 5, /Ôn tập số tự nhiên$/, ['place3', { digits: 7 }], ['bigCompare', { digits: 7 }], ['round', { to: [1000, 10000, 100000] }]),
  R(5, 5, /Ôn tập các phép tính với số tự nhiên/, ['mulBig', { da: 3, db: 2 }], ['divBig', { db: 2 }], ['average']),
  R(5, 5, /Ôn tập phân số|Ôn tập các phép tính với phân số/, ['fracOps', {}], ['fracReduce'], ['fracCompare']),
  R(5, 5, /Phân số thập phân/, ['decFrac']),
  R(5, 5, /Cộng, trừ hai phân số khác mẫu/, ['fracAdd', {}], ['fracSub', {}]),
  R(5, 5, /Hỗn số/, ['mixed']),
  R(5, 5, /Ôn tập hình học và đo lường/, ['area', { shapes: ['cn', 'vuong', 'bh', 'thoi'] }], ['convert', { kind: 'mass' }]),
  R(5, 5, /Khái niệm số thập phân/, ['decRead'], ['decFrac']),
  R(5, 5, /So sánh các số thập phân/, ['decCompare']),
  R(5, 5, /Viết số đo đại lượng/, ['decUnit']),
  R(5, 5, /Làm tròn số thập phân/, ['decRound']),
  R(5, 5, /Ki-lô-mét vuông|đơn vị đo diện tích/, ['convert', { kind: 'area', units: ['km²', 'ha', 'm²', 'dm²', 'cm²'] }]),
  R(5, 5, /Phép cộng số thập phân/, ['decOp', { op: '+' }]),
  R(5, 5, /Phép trừ số thập phân/, ['decOp', { op: '-' }]),
  R(5, 5, /Phép nhân số thập phân/, ['decOp', { op: '*' }]),
  R(5, 5, /Phép chia số thập phân/, ['decOp', { op: '/n' }], ['decOp', { op: '/d' }]),
  R(5, 5, /Nhân, chia số thập phân với 10/, ['decOp', { op: 'p10' }]),
  R(5, 5, /Diện tích hình tam giác/, ['area', { shapes: ['tg'] }]),
  R(5, 5, /Diện tích hình thang/, ['area', { shapes: ['thang'] }]),
  R(5, 5, /Chu vi và diện tích hình tròn/, ['circleLen'], ['area', { shapes: ['tron'] }]),
  R(5, 5, /Ôn tập số thập phân/, ['decCompare'], ['decRound'], ['decUnit']),
  R(5, 5, /Ôn tập các phép tính với số thập phân/, ['decOp', { op: pick(['+', '-', '*', '/']) }], ['decOp', { op: '*' }], ['decOp', { op: '/' }]),
  R(5, 5, /Ôn tập một số hình phẳng|Ôn tập diện tích, chu vi/, ['area', { shapes: ['tg', 'thang', 'tron', 'cn'] }], ['circleLen']),
  R(5, 5, /^Ôn tập đo lường/, ['convert', { kind: 'area', units: ['km²', 'ha', 'm²'] }], ['decUnit'], ['convert', { kind: 'volume' }]),
  R(5, 5, /Tỉ số\. Tỉ số phần trăm|Tìm tỉ số phần trăm|giá trị phần trăm|Ôn tập tỉ số/, ['ratio'], ['percentOf']),
  R(5, 5, /Tỉ lệ bản đồ/, ['mapScale']),
  R(5, 5, /tổng và tỉ số/, ['sumRatio', { diff: false }]),
  R(5, 5, /hiệu và tỉ số/, ['sumRatio', { diff: true }]),
  R(5, 5, /Máy tính cầm tay/, ['percentOf'], ['decOp', { op: '*' }]),
  R(5, 5, /Thể tích của một hình|Xăng-ti-mét khối|Mét khối/, ['convert', { kind: 'volume' }]),
  R(5, 5, /Hình khai triển|xung quanh và diện tích toàn phần của hình hộp/, ['box', { what: pick(['xq', 'tp']) }], ['solidName', {}]),
  R(5, 5, /xung quanh và diện tích toàn phần của hình lập phương/, ['box', { cube: true, what: 'xq' }], ['box', { cube: true, what: 'tp' }]),
  R(5, 5, /Thể tích của hình hộp chữ nhật|ước lượng thể tích/, ['box', { what: 'V' }]),
  R(5, 5, /Thể tích của hình lập phương/, ['box', { cube: true, what: 'V' }]),
  R(5, 5, /Các đơn vị đo thời gian/, ['convert', { kind: 'time' }], ['century']),
  R(5, 5, /Cộng, trừ số đo thời gian/, ['timeCalc', { op: 'add' }], ['timeCalc', { op: 'sub' }]),
  R(5, 5, /Nhân, chia số đo thời gian/, ['timeCalc', { op: 'mul' }]),
  R(5, 5, /Vận tốc/, ['motion', { ask: 'v' }]),
  R(5, 5, /Quãng đường, thời gian|chuyển động đều/, ['motion', { ask: 'any' }]),
  R(5, 5, /số liệu|Biểu đồ hình quạt/, ['chart', { kind: 'bar' }], ['percentOf']),
  R(5, 5, /lặp một sự kiện|thống kê và xác suất/, ['freq']),
  R(5, 5, /Ôn tập số tự nhiên, phân số, số thập phân/, ['decCompare'], ['fracCompare'], ['bigCompare', { digits: 6 }]),
  R(5, 5, /Ôn tập các phép tính với số tự nhiên, phân số/, ['decOp', { op: '*' }], ['fracOps', {}], ['mulBig', { da: 3, db: 2 }]),
  R(5, 5, /Ôn tập hình học/, ['area', { shapes: ['tg', 'thang', 'tron'] }], ['box', { what: 'V' }]),
  // lớp 6
  R(6, 6, /^Tập hợp$/, ['setCount']),
  R(6, 6, /Cách ghi số tự nhiên/, ['roman', { max: 30 }], ['place3', { digits: 6 }]),
  R(6, 6, /Thứ tự trong tập hợp/, ['bigCompare', { digits: 6 }], ['neighbor', { max: 100000 }]),
  R(6, 6, /cộng và phép trừ số tự nhiên/, ['props'], ['findAddSub', { max: 10000 }]),
  R(6, 6, /nhân và phép chia số tự nhiên/, ['mulBig', { da: 3, db: 2 }], ['divBig', { db: 2 }]),
  R(6, 6, /Luỹ thừa với số mũ tự nhiên$/, ['power']),
  R(6, 6, /Thứ tự thực hiện/, ['order6'], ['expr', { hard: true }]),
  R(6, 6, /chia hết và tính chất|Dấu hiệu chia hết/, ['divisible']),
  R(6, 6, /Số nguyên tố/, ['prime']),
  R(6, 6, /Ước chung/, ['gcdLcm', { which: 'gcd' }]),
  R(6, 6, /Bội chung/, ['gcdLcm', { which: 'lcm' }]),
  R(6, 6, /Tập hợp các số nguyên/, ['intCompare']),
  R(6, 6, /cộng và phép trừ số nguyên/, ['intOp', { ops: ['+', '-'] }]),
  R(6, 6, /dấu ngoặc/, ['bracket']),
  R(6, 6, /Phép nhân số nguyên/, ['intOp', { ops: ['*'] }]),
  R(6, 6, /Ước và bội của một số nguyên/, ['intOp', { ops: ['/'] }]),
  R(6, 6, /Hình tam giác đều|Hình chữ nhật\. Hình thoi/, ['shapeName', { set: ['hình vuông', 'hình tam giác', 'hình lục giác', 'hình thoi', 'hình bình hành', 'hình thang'] }]),
  R(6, 6, /Chu vi và diện tích của một số tứ giác/, ['area', { shapes: ['cn', 'vuong', 'bh', 'thoi', 'thang'] }], ['perimeter', {}]),
  R(6, 6, /Phân số bằng nhau/, ['fracEq'], ['fracReduce']),
  R(6, 6, /So sánh phân số\. Hỗn số/, ['fracCompare'], ['mixed']),
  R(6, 6, /cộng và phép trừ phân số/, ['fracAdd', {}], ['fracSub', {}]),
  R(6, 6, /nhân và phép chia phân số/, ['fracMul'], ['fracDivOp']),
  R(6, 6, /Hai bài toán về phân số/, ['fracOfNum']),
  R(6, 6, /^Số thập phân|Tính toán với số thập phân/, ['decCompare'], ['decOp', { op: '*' }], ['decOp', { op: '-' }]),
  R(6, 6, /Làm tròn và ước lượng/, ['decRound']),
  R(6, 6, /tỉ số và tỉ số phần trăm/, ['ratio'], ['percentOf']),
  R(6, 6, /Đoạn thẳng\. Độ dài|Trung điểm của đoạn thẳng/, ['midpoint']),
  R(6, 6, /^Góc$|Số đo góc/, ['angle', { deg: true }]),
  R(6, 6, /Bảng thống kê|Biểu đồ cột/, ['chart', { kind: 'bar' }]),
  R(6, 6, /Xác suất thực nghiệm|sự kiện trong trò chơi/, ['freq']),
  // lớp 7
  R(7, 7, /số hữu tỉ$|Cộng, trừ, nhân, chia số hữu tỉ/, ['fracOps', { neg: true }]),
  R(7, 7, /Luỹ thừa với số mũ tự nhiên của một số hữu tỉ/, ['power']),
  R(7, 7, /chuyển vế/, ['solveLinear', { grade: 7 }]),
  R(7, 7, /Căn bậc hai số học|số thực/, ['sqrt', {}]),
  R(7, 7, /Tổng các góc trong một tam giác/, ['angleTri']),
  R(7, 7, /Tam giác cân/, ['isoAngle']),
  R(7, 7, /Tỉ lệ thức/, ['proportion']),
  R(7, 7, /dãy tỉ số bằng nhau/, ['ratioSeq']),
  R(7, 7, /tỉ lệ thuận/, ['propDirect', {}]),
  R(7, 7, /tỉ lệ nghịch/, ['propDirect', { inverse: true }]),
  R(7, 7, /Biểu thức đại số|Đa thức một biến|đa thức một biến/, ['polyValue']),
  R(7, 7, /biến cố/, ['prob']),
  R(7, 7, /Hình hộp chữ nhật và hình lập phương/, ['box', { what: 'V' }], ['box', { cube: true, what: 'V' }]),
  R(7, 7, /Biểu đồ/, ['chart', { kind: 'bar' }]),
  // lớp 8
  R(8, 8, /^Đơn thức|^Đa thức$/, ['polyDeg'], ['polyValue']),
  R(8, 8, /Phép cộng và phép trừ đa thức|Phép nhân đa thức|Phép chia đa thức/, ['polyValue']),
  R(8, 8, /bình phương|lập phương/, ['identity']),
  R(8, 8, /nhân tử/, ['factor']),
  R(8, 8, /^Tứ giác$/, ['angleQuad']),
  R(8, 8, /Thalès trong tam giác/, ['thales']),
  R(8, 8, /Đường trung bình/, ['midline']),
  R(8, 8, /lãi kép/, ['interest']),
  R(8, 8, /Phương trình bậc nhất một ẩn|lập phương trình/, ['solveLinear', { grade: 8 }]),
  R(8, 8, /hàm số|Hệ số góc/, ['linFunc']),
  R(8, 8, /kết quả thuận lợi|xác suất/, ['prob']),
  R(8, 8, /Pythagore/, ['pythag']),
  R(8, 8, /biểu đồ|Biểu diễn dữ liệu/, ['chart', { kind: 'bar' }]),
  // lớp 9
  R(9, 9, /hệ hai phương trình|hệ phương trình/, ['system']),
  R(9, 9, /quy về phương trình bậc nhất/, ['solveLinear', { grade: 9 }]),
  R(9, 9, /Bất đẳng thức|Bất phương trình/, ['ineq']),
  R(9, 9, /Căn bậc hai và căn thức|Khai căn bậc hai/, ['sqrt', {}]),
  R(9, 9, /Biến đổi đơn giản/, ['sqrtOps']),
  R(9, 9, /Căn bậc ba/, ['sqrt', { cube: true }]),
  R(9, 9, /Tỉ số lượng giác|hệ thức giữa cạnh, góc/, ['trig']),
  R(9, 9, /cung tròn|hình quạt/, ['arc']),
  R(9, 9, /y = ax\^2/, ['parabola']),
  R(9, 9, /bậc hai một ẩn|Viète/, ['quad']),
  R(9, 9, /tần số/, ['freqTable']),
  R(9, 9, /xác suất|Phép thử ngẫu nhiên/, ['prob']),
  R(9, 9, /Hình trụ và hình nón|Hình cầu/, ['solidRound']),
  R(9, 9, /Giải bài toán bằng cách lập phương trình/, ['quad']),
];

/** tìm kỹ năng cho 1 bài Toán; trả về hàm sinh câu hỏi hoặc null */
function mathGenFor(grade, title, topic = '') {
  const r = MATH_RULES.find(r => grade >= r.g1 && grade <= r.g2 && r.re.test(title) && (!r.topic || r.topic.test(topic)));
  if (!r) return null;
  return () => { const [name, p] = pick(r.skills); return SK[name](p || {}); };
}
