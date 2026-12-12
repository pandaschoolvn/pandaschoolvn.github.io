/* PandaSchool – Toán tư duy đợt 3 (tự soạn): Sudoku 6×6, nói thật – nói dối, ma phương, đường đi trên lưới,
   trường hợp xấu nhất, hệ biểu tượng, số thập phân tuần hoàn, dãy phân số, đếm hình, khối lập phương sơn màu, biểu đồ.
   Cuối file: chia các dạng Toán nâng cao thành 6 mảng. */
'use strict';
(() => {
  const NAMES = ['An', 'Bình', 'Lan', 'Minh', 'Hoa', 'Nam', 'Mai', 'Tú'];
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  const frac = (n, d) => { const k = gcd(n, d); return fr(n / k, d / k); };
  const cell = (v, hi, extra = '') => `<td style="width:38px;height:38px;border:1px solid #90a4ae;text-align:center;font-weight:800;font-size:18px;${hi ? 'background:#fff3e0;color:#e65100;' : ''}${extra}">${v}</td>`;
  const table = (rows, extra = '') => `<table style="border-collapse:collapse;${extra}">${rows.join('')}</table>`;

  /* ---------- Sudoku 6×6 ---------- */
  function sudoku6() {
    const base = (r, c) => ((r % 2) * 3 + Math.floor(r / 2) + c) % 6; // lưới hợp lệ với khối 2 hàng × 3 cột
    const digs = shuf([1, 2, 3, 4, 5, 6]);
    const band = shuf([0, 1, 2]).flatMap(b => shuf([0, 1]).map(i => b * 2 + i));
    const stack = shuf([0, 1]).flatMap(s => shuf([0, 1, 2]).map(i => s * 3 + i));
    const G = band.map(r => stack.map(c => digs[base(r, c)]));
    return G;
  }
  const sudokuHTML = (G, hide, ask) => table(G.map((row, r) => `<tr>${row.map((v, c) => { const k = r * 6 + c; const b = `border-right:${c === 2 ? 3 : 1}px solid #455a64;border-bottom:${r % 2 ? 3 : 1}px solid #455a64`; return k === ask ? cell('?', 1, b) : cell(hide.has(k) ? '' : v, 0, b); }).join('')}</tr>`), 'border:3px solid #455a64');

  /* ---------- nói thật – nói dối ---------- */
  function liarPuzzle(n) {
    for (let tries = 0; tries < 400; tries++) {
      const ppl = sample(NAMES, n), stm = ppl.map((p, i) => { const o = pick(ppl.filter(x => x !== p)), t = ri(0, 3);
        return t === 0 ? { s: `Tôi không làm.`, f: c => c !== p } : t === 1 ? { s: `${o} làm đấy.`, f: c => c === o } : t === 2 ? { s: `${o} không làm.`, f: c => c !== o } : { s: `Tôi làm.`, f: c => c === p }; });
      const mode = pick(['1t', '1d']), ok = ppl.filter(c => { const nt = stm.filter(x => x.f(c)).length; return mode === '1t' ? nt === 1 : nt === n - 1; });
      if (ok.length === 1) return { ppl, stm, mode, ans: ok[0] };
    }
    return null;
  }

  /* ---------- ma phương 3×3 ---------- */
  function magic() {
    let M = [[2, 7, 6], [9, 5, 1], [4, 3, 8]]; const k = ri(1, 3), c = ri(0, 10);
    for (let i = ri(0, 3); i > 0; i--) M = M[0].map((_, j) => M.map(r => r[j]).reverse());
    if (Math.random() < .5) M = M.map(r => [...r].reverse());
    return M.map(r => r.map(v => v * k + c));
  }

  /* ---------- đường đi trên lưới ---------- */
  function paths(m, n, block) { const D = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0)); for (let i = 0; i <= m; i++) for (let j = 0; j <= n; j++) { if (block && block[0] === i && block[1] === j) { D[i][j] = 0; continue; } D[i][j] = i === 0 && j === 0 ? 1 : (i ? D[i - 1][j] : 0) + (j ? D[i][j - 1] : 0); } return D[m][n]; }
  const gridSVG = (m, n, block) => { const s = 40, W = n * s + 40, H = m * s + 40; let l = ''; for (let i = 0; i <= m; i++) l += `<line x1="20" y1="${20 + i * s}" x2="${20 + n * s}" y2="${20 + i * s}"/>`; for (let j = 0; j <= n; j++) l += `<line x1="${20 + j * s}" y1="20" x2="${20 + j * s}" y2="${20 + m * s}"/>`;
    const bx = block ? `<circle cx="${20 + block[1] * s}" cy="${20 + (m - block[0]) * s}" r="9" fill="#e53935"/><text x="${20 + block[1] * s}" y="${25 + (m - block[0]) * s}" font-size="13" fill="#fff" text-anchor="middle">✕</text>` : '';
    return `<svg viewBox="0 0 ${W} ${H + 10}" width="${Math.min(W, 320)}"><g stroke="#5c6bc0" stroke-width="2.5">${l}</g>${bx}<text x="10" y="${H + 8}" font-size="15" font-weight="700">A</text><text x="${W - 22}" y="16" font-size="15" font-weight="700">B</text></svg>`; };

  /* ---------- biểu đồ cột ---------- */
  const barSVG = (labels, vals, unit) => { const mx = Math.max(...vals), W = labels.length * 64 + 40, H = 190; return `<svg viewBox="0 0 ${W} ${H + 30}" width="${Math.min(W, 340)}"><line x1="30" y1="${H}" x2="${W - 5}" y2="${H}" stroke="#455a64" stroke-width="2"/>${vals.map((v, i) => { const h = v / mx * 150, x = 42 + i * 64; return `<rect x="${x}" y="${H - h}" width="40" height="${h}" rx="5" fill="${['#ff8a65', '#4fc3f7', '#81c784', '#ba68c8', '#ffd54f'][i % 5]}"/><text x="${x + 20}" y="${H - h - 6}" font-size="14" font-weight="700" text-anchor="middle">${v}</text><text x="${x + 20}" y="${H + 18}" font-size="13" text-anchor="middle">${labels[i]}</text>`; }).join('')}<text x="4" y="14" font-size="11">${unit}</text></svg>`; };

  ADV_MATH.push(
    { id: 'sudoku6', name: 'Sudoku 6 × 6', icon: '🔲', g1: 3, g2: 7,
      tips: [['Mỗi hàng, mỗi cột, mỗi khối 2 × 3 có đủ các số 1 đến 6, không lặp.', 'Tìm hàng, cột hoặc khối chỉ còn thiếu một số.'], 'Chỉ nhìn hàng mà quên kiểm tra cột và khối.'],
      gen: g => { const G = sudoku6(), r = ri(0, 5), c = ri(0, 5), ask = r * 6 + c, hide = new Set(); const nH = g <= 4 ? 8 : 14, way = pick(['row', 'col', 'box']);
        const keep = k => { const rr = Math.floor(k / 6), cc = k % 6; return way === 'row' ? rr === r : way === 'col' ? cc === c : Math.floor(rr / 2) === Math.floor(r / 2) && Math.floor(cc / 3) === Math.floor(c / 3); };
        for (let t = 0; hide.size < nH && t < 200; t++) { const k = ri(0, 35); if (k !== ask && !keep(k)) hide.add(k); }
        const where = way === 'row' ? 'hàng' : way === 'col' ? 'cột' : 'khối';
        return Q('Điền số còn thiếu vào ô <b>?</b> (mỗi hàng, mỗi cột, mỗi khối 2 × 3 có đủ các số 1 – 6).', G[r][c], [1, 2, 3, 4, 5, 6].filter(x => x !== G[r][c]), `Nhìn ${where} chứa ô ?: đã có đủ 5 số khác, chỉ còn thiếu ${G[r][c]}.`, sudokuHTML(G, hide, ask)); } },

    { id: 'noithat', name: 'Suy luận: nói thật – nói dối', icon: '🤥', g1: 3, g2: 9,
      tips: [['Giả sử lần lượt từng bạn là người làm, rồi đếm số câu nói đúng.', 'Chọn trường hợp khớp với điều kiện “chỉ một bạn nói thật” (hoặc “nói dối”).'], 'Tin ngay lời của một bạn mà không thử các trường hợp.'],
      gen: g => { const P = liarPuzzle(g <= 4 ? 3 : pick([3, 4])); if (!P) return NUM('Một bạn nói: “Tôi luôn nói dối.” Câu này có thể đúng không? (1 = có, 0 = không)', 0, 'Nếu câu đúng thì bạn ấy nói dối, mâu thuẫn; nếu câu sai thì bạn ấy có lúc nói thật, vẫn được. Vậy câu không thể đúng.');
        const lines = P.ppl.map((p, i) => `<b>${p}:</b> “${P.stm[i].s}”`).join('<br>');
        return Q(`Có một bạn làm vỡ lọ hoa. ${P.ppl.length} bạn nói:<br>${lines}<br>Biết ${P.mode === '1t' ? 'chỉ có <b>một bạn nói thật</b>' : 'chỉ có <b>một bạn nói dối</b>'}. Ai làm vỡ lọ hoa?`, P.ans, P.ppl.filter(x => x !== P.ans),
          `Thử lần lượt: nếu ${P.ans} làm thì có đúng ${P.mode === '1t' ? '1 câu nói thật' : '1 câu nói dối'}. Các trường hợp khác đều không khớp.`); } },

    { id: 'bongoc', name: 'Quy luật bốn số ở bốn góc & ma phương', icon: '🧩', g1: 3, g2: 8,
      tips: [['Thử cộng, nhân các số ở góc rồi so với số ở giữa.', 'Ma phương: tổng mỗi hàng, mỗi cột, mỗi đường chéo bằng nhau.'], 'Tìm được quy luật ở hình đầu nhưng không thử lại với hình thứ hai.'],
      gen: g => {
        if (Math.random() < .5) { const M = magic(), S = M[0].reduce((a, b) => a + b, 0), r = ri(0, 2), c = ri(0, 2), h2 = [ri(0, 2), ri(0, 2)].join(), hide = new Set([r + ',' + c]); if (g >= 5 && h2 !== r + ',' + c && h2.split(',')[0] != r) hide.add(h2);
          const art = table(M.map((row, i) => `<tr>${row.map((v, j) => i === r && j === c ? cell('?', 1) : cell(hide.has(i + ',' + j) ? '' : v)).join('')}</tr>`));
          return NUM(`Đây là một ma phương: tổng các số trên mỗi hàng, mỗi cột và mỗi đường chéo đều bằng ${S}. Số ở ô <b>?</b> là bao nhiêu?`, M[r][c], `Hàng ${r + 1}: ${S} − (${M[r].filter((_, j) => j !== c).join(' + ')}) = ${M[r][c]}.`, art); }
        const rule = pick(g <= 4 ? [0, 1] : [0, 1, 2]), f = [(a, b, c, d) => a + b + c + d, (a, b, c, d) => a * b + c * d, (a, b, c, d) => (a + b) * (c + d)][rule], txt = ['tổng bốn số ở bốn góc', 'tích hai số trên cộng tích hai số dưới', '(tổng hai số trên) × (tổng hai số dưới)'][rule];
        const box = (a, b, c, d, m) => `<td style="padding:6px"><table style="border-collapse:collapse;border:2px solid #7e57c2;border-radius:8px">${`<tr>${cell(a)}<td></td>${cell(b)}</tr><tr><td></td>${cell(m, m === '?')}<td></td></tr><tr>${cell(c)}<td></td>${cell(d)}</tr>`}</table></td>`;
        const ex = [0, 1, 2].map(() => [ri(1, 9), ri(1, 9), ri(1, 9), ri(1, 9)]);
        const art = `<table><tr>${ex.map((e, i) => box(...e, i < 2 ? f(...e) : '?')).join('')}</tr></table>`;
        return NUM('Tìm quy luật ở hai hình đầu rồi điền số vào ô <b>?</b> ở hình thứ ba.', f(...ex[2]), `Số ở giữa = ${txt}. Hình ba: ${f(...ex[2])}.`, art); } },

    { id: 'luoi', name: 'Đếm đường đi trên lưới', icon: '🗺️', g1: 4, g2: 9,
      tips: [['Chỉ được đi sang phải hoặc đi lên.', 'Số cách đến một điểm = số cách đến điểm bên trái + số cách đến điểm bên dưới.', 'Điểm bị chặn ghi số 0.'], 'Đếm bằng tay rồi bỏ sót đường.'],
      gen: g => { const m = ri(1, g <= 5 ? 3 : 4), n = ri(2, g <= 5 ? 3 : 5), blk = g >= 6 && Math.random() < .5 ? [ri(1, m), ri(1, n - 1)] : null; if (blk && blk[0] === m && blk[1] === n) blk[1]--;
        const ans = paths(m, n, blk);
        return NUM(`Đi từ A đến B theo các cạnh của lưới, mỗi bước chỉ được đi <b>sang phải</b> hoặc <b>lên trên</b>${blk ? ', không được đi qua điểm có dấu ✕' : ''}. Có bao nhiêu đường đi?`, ans, `Ghi số cách đến từng điểm: mỗi điểm bằng tổng của điểm bên trái và điểm bên dưới${blk ? ' (điểm ✕ ghi 0)' : ''}. Đến B có ${ans} cách.`, gridSVG(m, n, blk), { inp: .3 }); } },

    { id: 'xaunhat', name: 'Trường hợp xấu nhất (lấy bi, lấy tất)', icon: '🎱', g1: 3, g2: 9,
      tips: [['Tưởng tượng mình “xui” nhất: lấy hết những viên không mong muốn trước.', 'Sau đó lấy thêm vừa đủ để chắc chắn đạt yêu cầu.'], 'Trả lời bằng trường hợp may mắn nhất.'],
      gen: g => { const a = ri(3, 12), b = ri(3, 12), c = ri(3, 12), t = g <= 4 ? ri(0, 1) : ri(0, 2), cols = ['đỏ', 'xanh', 'vàng'];
        const head = `Hộp có ${a} bi đỏ, ${b} bi xanh và ${c} bi vàng. Không nhìn vào hộp, phải lấy ra ít nhất bao nhiêu viên để chắc chắn`;
        if (t === 0) return NUM(`${head} có <b>1 viên bi xanh</b>?`, a + c + 1, `Xui nhất: lấy hết ${a} đỏ và ${c} vàng trước. Thêm 1 viên nữa chắc chắn là xanh: ${a} + ${c} + 1 = ${a + c + 1}.`);
        if (t === 1) { const s = [a, b, c].sort((x, y) => y - x); return NUM(`${head} có đủ <b>cả ba màu</b>?`, s[0] + s[1] + 1, `Xui nhất: lấy hết hai màu nhiều nhất (${s[0]} + ${s[1]}) mà chưa có màu thứ ba. Thêm 1 viên: ${s[0] + s[1] + 1}.`, '', { w: [a + b + c, 3] }); }
        const k = ri(2, 3), worst = [a, b, c].reduce((s, x) => s + Math.min(x, k - 1), 0); return NUM(`${head} có <b>${k} viên cùng màu</b>?`, worst + 1, `Xui nhất: mỗi màu lấy ${k - 1} viên (${worst} viên) mà chưa có ${k} viên cùng màu. Thêm 1 viên: ${worst + 1}.`); } },

    { id: 'canbieu', name: 'Cái cân & hệ biểu tượng', icon: '⚖️', g1: 2, g2: 7,
      tips: [['Bắt đầu từ phép tính chỉ có một loại hình.', 'Thay giá trị tìm được vào phép tính tiếp theo.'], 'Tìm giá trị của hình sau trước khi biết hình trước.'],
      gen: g => { const [A, B, C] = sample(['🍎', '🍌', '🍇', '🍓', '🍊', '🍉'], 3), a = ri(2, g <= 3 ? 9 : 15), b = ri(1, g <= 3 ? 9 : 15), c = ri(1, 9), t = g <= 3 ? 0 : ri(0, 1);
        if (t === 0) return NUM(`${A} + ${A} = ${2 * a}<br>${A} + ${B} = ${a + b}<br>${B} + ${C} = ${b + c}<br>Vậy ${A} + ${B} + ${C} = ?`, a + b + c, `${A} = ${2 * a} : 2 = ${a}; ${B} = ${a + b} − ${a} = ${b}; ${C} = ${b + c} − ${b} = ${c}. Tổng: ${a + b + c}.`);
        return NUM(`Trên cân thăng bằng: 3 ${A} nặng bằng ${B} + ${A}; một ${B} nặng ${2 * a} g. Hỏi ${C} nặng bao nhiêu gam nếu ${C} nặng bằng ${A} + ${B}?`, a + 2 * a, `Bỏ một ${A} ở hai bên: 2 ${A} = ${B} = ${2 * a} g nên ${A} = ${a} g. ${C} = ${a} + ${2 * a} = ${3 * a} g.`, '', { u: 'g' }); } },

    { id: 'tuanhoan', name: 'Số thập phân tuần hoàn thành phân số', icon: '🔁', g1: 5, g2: 8,
      tips: [['0,(a) = a/9; 0,(ab) = ab/99; 0,(abc) = abc/999.', 'Rút gọn phân số sau khi đổi.'], 'Viết 0,(3) thành 3/10.'],
      gen: g => { const t = g <= 6 ? ri(0, 1) : ri(0, 2);
        if (t === 0) { const a = ri(1, 8); return Q(`Viết số thập phân vô hạn tuần hoàn 0,(${a}) = 0,${String(a).repeat(5)}… dưới dạng phân số tối giản.`, frac(a, 9), [frac(a, 10), frac(a, 99), frac(a + 1, 9)].filter(x => x !== frac(a, 9)), `0,(${a}) = ${a}/9${gcd(a, 9) > 1 ? ' = ' + (a / gcd(a, 9)) + '/' + (9 / gcd(a, 9)) : ''}.`); }
        if (t === 1) { const ab = ri(10, 98); return Q(`Viết 0,(${ab}) = 0,${String(ab).repeat(3)}… dưới dạng phân số tối giản.`, frac(ab, 99), [frac(ab, 100), frac(ab, 90), frac(ab + 1, 99)].filter(x => x !== frac(ab, 99)), `0,(${ab}) = ${ab}/99${gcd(ab, 99) > 1 ? ', rút gọn được ' + (ab / gcd(ab, 99)) + '/' + (99 / gcd(ab, 99)) : ''}.`); }
        const a = ri(1, 9), b = ri(1, 9); if (a === b) return Q('0,(9) bằng số nào?', '1', ['9/10', '99/100', '2'], '0,(9) = 9/9 = 1.');
        return Q(`Viết 0,${a}(${b}) = 0,${a}${String(b).repeat(4)}… dưới dạng phân số tối giản.`, frac(10 * a + b - a, 90), [frac(10 * a + b, 90), frac(10 * a + b, 99), frac(10 * a + b - a, 99)].filter(x => x !== frac(10 * a + b - a, 90)), `0,${a}(${b}) = (${a}${b} − ${a})/90 = ${10 * a + b - a}/90.`); } },

    { id: 'saiphan', name: 'Dãy phân số tính nhanh (sai phân)', icon: '➗', g1: 5, g2: 9,
      tips: [['1/(n × (n + 1)) = 1/n − 1/(n + 1).', 'd/(n × (n + d)) = 1/n − 1/(n + d): các số ở giữa triệt tiêu.', '1/2 = 1/(1×2), 1/6 = 1/(2×3), 1/12 = 1/(3×4)…'], 'Quy đồng tất cả các phân số.'],
      gen: g => { const t = ri(0, 2), n = ri(4, 15);
        if (t === 0) { const terms = Array.from({ length: n }, (_, i) => `1/${(i + 1) * (i + 2)}`); return Q(`Tính nhanh: ${terms.slice(0, 3).join(' + ')} + … + ${terms[n - 1]}`, frac(n, n + 1), [frac(1, n + 1), frac(n + 1, n + 2), frac(n - 1, n)], `1/2 = 1 − 1/2; 1/6 = 1/2 − 1/3; … ; ${terms[n - 1]} = 1/${n} − 1/${n + 1}. Tổng = 1 − 1/${n + 1} = ${n}/${n + 1}.`); }
        if (t === 1) { const L = 2 * n + 1; return Q(`Tính: 2/(1×3) + 2/(3×5) + 2/(5×7) + … + 2/(${L - 2}×${L})`, frac(L - 1, L), [frac(1, L), frac(L - 1, 2 * L), frac(L, L + 2)], `2/(k(k+2)) = 1/k − 1/(k+2). Tổng = 1 − 1/${L} = ${L - 1}/${L}.`); }
        const L = 2 * n + 1; return Q(`Tính: 1/(1×3) + 1/(3×5) + … + 1/(${L - 2}×${L})`, frac(n, L), [frac(L - 1, L), frac(1, L), frac(n, L + 1)], `1/(k(k+2)) = ½ × (1/k − 1/(k+2)). Tổng = ½ × (1 − 1/${L}) = ${n}/${L}.`); } },

    { id: 'demhinh2', name: 'Đếm hình vuông, hình chữ nhật trong lưới', icon: '🟦', g1: 3, g2: 8,
      tips: [['Bảng n × n có 1² + 2² + … + n² hình vuông.', 'Lưới m × n ô có (số cách chọn 2 đường dọc) × (số cách chọn 2 đường ngang) hình chữ nhật.'], 'Chỉ đếm các ô nhỏ mà quên hình ghép.'],
      gen: g => { const sq = (m, n) => `<svg viewBox="0 0 ${n * 34 + 4} ${m * 34 + 4}" width="${n * 34 + 4}"><g stroke="#3949ab" stroke-width="2.5" fill="#e8eaf6">${Array.from({ length: m * n }, (_, k) => `<rect x="${2 + (k % n) * 34}" y="${2 + Math.floor(k / n) * 34}" width="34" height="34"/>`).join('')}</g></svg>`;
        if (g <= 4 || Math.random() < .5) { const n = ri(2, g <= 4 ? 3 : 5); let s = 0; for (let k = 1; k <= n; k++) s += k * k; return NUM(`Trong hình bên có tất cả bao nhiêu hình vuông?`, s, `Hình vuông cạnh 1 ô: ${n * n}; ${Array.from({ length: n - 1 }, (_, i) => `cạnh ${i + 2} ô: ${(n - i - 1) ** 2}`).join('; ')}. Tổng: ${s}.`, sq(n, n), { w: [n * n] }); }
        const m = ri(1, 3), n = ri(2, 4), ans = (m + 1) * m / 2 * (n + 1) * n / 2; return NUM(`Trong hình bên có tất cả bao nhiêu hình chữ nhật (kể cả hình vuông)?`, ans, `Chọn 2 trong ${n + 1} đường dọc: ${(n + 1) * n / 2} cách; chọn 2 trong ${m + 1} đường ngang: ${(m + 1) * m / 2} cách. Tích: ${ans}.`, sq(m, n), { w: [m * n] }); } },

    { id: 'lapphuong', name: 'Khối lập phương sơn màu', icon: '🧊', g1: 4, g2: 9,
      tips: [['Khối n × n × n cắt thành n³ khối nhỏ.', '3 mặt sơn: 8 khối ở đỉnh. 2 mặt: 12 × (n − 2). 1 mặt: 6 × (n − 2)². Không sơn: (n − 2)³.'], 'Đếm cả các khối ở đỉnh vào nhóm 2 mặt sơn.'],
      gen: g => { const n = ri(3, g <= 5 ? 4 : 6), t = ri(0, 3), v = [8, 12 * (n - 2), 6 * (n - 2) ** 2, (n - 2) ** 3], lab = ['3 mặt', '2 mặt', '1 mặt', 'không mặt nào'];
        return NUM(`Một khối lập phương lớn được sơn xanh tất cả các mặt, rồi cắt thành ${n ** 3} khối lập phương nhỏ bằng nhau (${n} × ${n} × ${n}). Có bao nhiêu khối nhỏ được sơn <b>${lab[t]}</b>?`, v[t], `3 mặt: 8 (ở đỉnh); 2 mặt: 12 × ${n - 2} = ${v[1]}; 1 mặt: 6 × ${(n - 2) ** 2} = ${v[2]}; không sơn: ${n - 2}³ = ${v[3]}.`, '', { w: v.filter((_, i) => i !== t) }); } },

    { id: 'bieudo', name: 'Đọc biểu đồ, số liệu thống kê', icon: '📈', g1: 2, g2: 7,
      tips: [['Đọc tên biểu đồ, đơn vị và tên từng cột trước.', 'Số trung bình = tổng : số cột.'], 'Đọc nhầm cột hoặc nhầm đơn vị.'],
      gen: g => { const set = pick([['Số sách các tổ quyên góp', ['Tổ 1', 'Tổ 2', 'Tổ 3', 'Tổ 4'], 'quyển'], ['Số cây lớp em trồng', ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5'], 'cây'], ['Số bạn thích mỗi môn thể thao', ['Bơi', 'Bóng đá', 'Cờ vua', 'Cầu lông'], 'bạn']]);
        const k = g <= 3 ? 4 : 5; let vals = Array.from({ length: 4 }, () => ri(2, 12) * k / (g <= 3 ? 2 : 1)); vals = vals.map(Math.round); while (new Set(vals).size < 4) vals[ri(0, 3)] += k;
        const art = barSVG(set[1], vals, set[2]), t = g <= 3 ? ri(0, 1) : ri(0, 3), mx = vals.indexOf(Math.max(...vals)), mn = vals.indexOf(Math.min(...vals)), tot = vals.reduce((a, b) => a + b, 0);
        if (t === 0) return Q(`${set[0]}. Cột nào có số lớn nhất?`, set[1][mx], set[1].filter((_, i) => i !== mx), `${set[1][mx]}: ${vals[mx]} ${set[2]}.`, art);
        if (t === 1) return NUM(`${set[0]}. ${set[1][mx]} nhiều hơn ${set[1][mn]} bao nhiêu ${set[2]}?`, vals[mx] - vals[mn], `${vals[mx]} − ${vals[mn]} = ${vals[mx] - vals[mn]}.`, art, { u: set[2] });
        if (t === 2) return NUM(`${set[0]}. Tổng cả bốn cột là bao nhiêu ${set[2]}?`, tot, `${vals.join(' + ')} = ${tot}.`, art, { u: set[2] });
        if (tot % 4) return NUM(`${set[0]}. Tổng cả bốn cột là bao nhiêu ${set[2]}?`, tot, `${vals.join(' + ')} = ${tot}.`, art, { u: set[2] });
        return NUM(`${set[0]}. Trung bình mỗi cột là bao nhiêu ${set[2]}?`, tot / 4, `(${vals.join(' + ')}) : 4 = ${tot} : 4 = ${tot / 4}.`, art, { u: set[2] }); } },
  );

  /* ---------- chia mảng (giống cách chia của các trang luyện thi) ---------- */
  window.ADV_MANG = [['logic', '🧠 Tư duy logic'], ['so', '🔢 Lý thuyết số'], ['tohop', '🎲 Tổ hợp – Đếm'], ['sohoc', '➗ Số học'], ['hinh', '📐 Hình học'], ['thongke', '📊 Thống kê – Xác suất']];
  const MANG = { tinhnhanh: 'sohoc', quyluat: 'logic', tongday: 'sohoc', tuoi: 'logic', trongcay: 'logic', demhinh: 'hinh', chuso: 'so', logic: 'logic', gacho: 'logic', chuyendong: 'logic', congviec: 'logic', chiahet: 'so', phanso: 'sohoc', hinhnc: 'hinh', dirichlet: 'tohop', lich: 'logic', daiso: 'sohoc',
    tonghieu: 'so', tbc: 'thongke', lamnguoc: 'logic', phepmoi: 'so', uocboi: 'so', tancung0: 'so', lapso: 'tohop', xepcho: 'tohop', venn: 'tohop', xacsuat: 'thongke', phantram: 'sohoc', gocdongho: 'hinh', dongnuoc: 'logic', muigio: 'logic', nhiphan: 'so', tinhtien: 'sohoc', vitri: 'logic',
    sudoku6: 'logic', noithat: 'logic', bongoc: 'logic', luoi: 'tohop', xaunhat: 'tohop', canbieu: 'logic', tuanhoan: 'sohoc', saiphan: 'sohoc', demhinh2: 'hinh', lapphuong: 'hinh', bieudo: 'thongke' };
  ADV_MATH.forEach(t => { t.mang = MANG[t.id] || 'logic'; });
})();
