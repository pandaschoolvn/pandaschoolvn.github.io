/* PandaSchool – BỘ ĐỀ ÔN THI giữa kì, cuối kì theo cấu trúc đề kiểm tra sách Kết nối tri thức.
   Mỗi đề có số thứ tự cố định (sinh theo "hạt giống"), nên Đề số 3 lần nào mở cũng giống nhau, in ra được.
   Câu hỏi do PandaSchool tự soạn, chỉ học theo cấu trúc đề (trắc nghiệm, tự luận, mức 1–2–3). */
'use strict';
(() => {
  const TERMS = [['gk1', 'Giữa học kì 1'], ['ck1', 'Cuối học kì 1'], ['gk2', 'Giữa học kì 2'], ['ck2', 'Cuối học kì 2']];
  const N_DE = 8, nDe = (g, s) => s === 'van' && window.DETHI3 ? DETHI3.N_VAN : N_DE;
  const MIN = { toan: 90, tv: 40, van: 90, en: 60 }; // lớp 6–9; lớp 1–5 lấy từ dethi2.js

  /* ---------- sinh ngẫu nhiên có hạt giống ---------- */
  const hash = s => [...s].reduce((h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0, 2166136261);
  function seeded(seed, fn) {
    const old = Math.random; let a = seed >>> 0;
    Math.random = () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    try { return fn(); } finally { Math.random = old; }
  }

  /* ---------- phạm vi kiến thức của từng kì ---------- */
  function cuts(g, s) {
    const tops = topicsOf(g, s), n = tops.length;
    const idx = (re, from = 0, to = n) => { for (let i = from; i < to; i++) if (re.test(tops[i].t)) return i; return -1; };
    const half = (a, b) => { // điểm giữa theo số bài
      let tot = 0; for (let i = a; i < b; i++) tot += Math.max(1, tops[i].l.length);
      let acc = 0; for (let i = a; i < b; i++) { acc += Math.max(1, tops[i].l.length); if (acc >= tot / 2) return i + 1; } return b; };
    let m2 = idx(/cuối (học )?kì (1|I)\b|HỌC KÌ I$|Review 2|HOẠT ĐỘNG THỰC HÀNH/i);
    let hk2 = m2 + 1;
    if (m2 >= n * .75) { const k = idx(/^CHƯƠNG VI\b/i); if (k > 0) m2 = hk2 = k; } // Toán 9: phần trải nghiệm chỉ có ở cuối năm, học kì 2 bắt đầu từ chương VI
    if (m2 < 0) { m2 = half(0, n); hk2 = m2 + 1; }
    let m1 = idx(/giữa (học )?kì (1|I)\b|Review 1/i, 0, m2); if (m1 <= 0) m1 = half(0, m2);
    let m3 = idx(/giữa (học )?kì (2|II)\b|Review 3/i, hk2); if (m3 <= hk2) m3 = half(hk2, n);
    return { gk1: [0, m1], ck1: [0, m2], gk2: [hk2, m3], ck2: [hk2, n] };
  }
  const WEEKS = { gk1: [1, 8], ck1: [1, 17], gk2: [19, 26], ck2: [19, 34] };
  function gensFor(g, s, term) {
    if (s === 'tv' && g >= 2) { const [a, b] = WEEKS[term]; return gensInRange(g, s, a, b + 1); }
    const [a, b] = cuts(g, s)[term];
    let gens = gensInRange(g, s, a, b);
    if (!gens.length) gens = gensInRange(g, s, 0, topicsOf(g, s).length);
    if (term === 'ck2') { const [x, y] = cuts(g, s).ck1, all = []; topicsOf(g, s).slice(x, y).forEach((T, i) => { if (!/bổ sung|khảo sát/i.test(T.t)) all.push(...gensInRange(g, s, x + i, x + i + 1)); }); if (all.length) gens = gens.concat(sample(all, Math.min(all.length, Math.ceil(gens.length / 3)))); }
    return gens;
  }

  /* ---------- đổi dạng câu ---------- */
  const num = t => { if (/</.test(String(t))) return null; const m = /^(−|-)?[\d.]+(,\d+)?(\s+\S+)?$/.exec(String(t).replace(/<[^>]+>/g, '').trim()); if (!m) return null; const v = String(t).replace(/<[^>]+>/g, '').trim().split(/\s+/); const x = v[0].replace(/−/, '-').replace(/\./g, '').replace(',', '.'); return isNaN(+x) ? null : { ans: x, unit: v[1] || '' }; };
  const toInput = q => { if (q.type === 'input') return q; const r = num(q.ch[q.a]); return r ? { type: 'input', q: q.q, ans: r.ans, unit: r.unit, ex: q.ex, art: q.art, pass: q.pass, src: q.src } : null; };
  const toMC = q => { if (q.type !== 'input') return q; const c = +q.ans; if (isNaN(c)) return null; const f = v => fmt(v) + (q.unit ? ' ' + q.unit : ''); return Object.assign(Q(q.q, f(c), nearN(c, 0).map(f), q.ex, q.art), q.pass ? { pass: q.pass, src: q.src } : { src: q.src }); };

  /** lấy n câu không trùng, qua bộ lọc/chuyển đổi f */
  function take(gen, n, seen, f = q => q, sec = '') {
    const out = []; let guard = 0;
    while (out.length < n && guard++ < n * 40) {
      let q; try { q = gen(); } catch (e) { continue; } if (!q) continue;
      q = f(q); if (!q || seen.has(q.q)) continue;
      seen.add(q.q); q.sec = sec; out.push(q);
    }
    return out;
  }

  /* ---------- đề viết (phần tự luận làm trên giấy) ---------- */
  const TLV = {
    2: [['Viết 3–4 câu giới thiệu về bản thân em.', 'Viết 3–4 câu kể về một việc em đã làm để giúp đỡ bố mẹ.', 'Viết 3–4 câu kể về một giờ ra chơi ở trường em.', 'Viết 3–4 câu nói về tình cảm của em với một người thân.'],
      ['Viết 3–4 câu tả một đồ vật em yêu thích.', 'Viết 3–4 câu kể về một con vật nuôi trong nhà.', 'Viết 3–4 câu kể về một việc em đã làm để bảo vệ môi trường.', 'Viết 3–4 câu giới thiệu một đồ chơi của em.']],
    3: [['Viết đoạn văn (4–5 câu) kể về một hoạt động em đã tham gia cùng các bạn ở trường.', 'Viết đoạn văn tả một đồ dùng học tập mà em yêu thích.', 'Viết đoạn văn nêu tình cảm, cảm xúc của em về một người thân trong gia đình.', 'Viết đoạn văn kể về một việc em đã làm để giúp đỡ người khác.'],
      ['Viết đoạn văn tả một cảnh đẹp ở quê hương em hoặc nơi em ở.', 'Viết đoạn văn nêu lí do em thích một nhân vật trong câu chuyện đã đọc.', 'Viết đoạn văn kể về một lễ hội hoặc ngày hội mà em biết.', 'Viết đoạn văn nêu ý kiến của em về việc giữ gìn trường lớp sạch đẹp.']],
    4: [['Viết bài văn kể lại một câu chuyện em đã đọc hoặc đã nghe về lòng tốt.', 'Viết bài văn miêu tả một con vật mà em yêu thích.', 'Viết đoạn văn nêu ý kiến của em về một câu chuyện đã đọc.', 'Viết đoạn văn tưởng tượng dựa vào một câu chuyện em đã đọc.'],
      ['Viết bài văn miêu tả một cây hoa hoặc cây ăn quả mà em yêu thích.', 'Viết đoạn văn nêu tình cảm, cảm xúc của em về một nhân vật trong truyện.', 'Viết thư hỏi thăm một người thân ở xa.', 'Viết bài văn miêu tả một con vật nuôi trong nhà em.']],
    5: [['Viết bài văn tả phong cảnh một nơi mà em yêu thích.', 'Viết bài văn kể lại một câu chuyện em đã đọc, có thêm những chi tiết sáng tạo.', 'Viết đoạn văn thể hiện tình cảm, cảm xúc của em về một sự việc đáng nhớ.', 'Viết bài văn tả một người thân trong gia đình em.'],
      ['Viết bài văn tả một người mà em yêu quý.', 'Viết đoạn văn nêu ý kiến tán thành hoặc phản đối việc học sinh tiểu học dùng điện thoại di động.', 'Viết bài văn tả một cảnh đẹp của quê hương, đất nước.', 'Viết đoạn văn giới thiệu một nhân vật trong cuốn sách em đã đọc.']],
    6: [['Viết bài văn kể lại một trải nghiệm đáng nhớ của em.', 'Viết đoạn văn ghi lại cảm xúc về một bài thơ lục bát em yêu thích.', 'Viết bài văn tả một cảnh sinh hoạt mà em từng chứng kiến.'],
      ['Viết bài văn đóng vai một nhân vật kể lại một truyện cổ tích.', 'Viết bài văn trình bày ý kiến về một hiện tượng trong đời sống mà em quan tâm.', 'Viết bài văn thuyết minh thuật lại một sự kiện ở trường em.']],
    7: [['Viết bài văn biểu cảm về một người hoặc một sự việc.', 'Viết bài văn phân tích đặc điểm một nhân vật trong tác phẩm văn học đã học.', 'Viết đoạn văn ghi lại cảm xúc sau khi đọc một bài thơ bốn chữ hoặc năm chữ.'],
      ['Viết bài văn nghị luận về một vấn đề trong đời sống (trình bày ý kiến tán thành).', 'Viết bài văn nghị luận về một vấn đề trong đời sống (trình bày ý kiến phản đối).', 'Viết bài văn thuyết minh về quy tắc của một trò chơi hay hoạt động.']],
    8: [['Viết bài văn phân tích một bài thơ thất ngôn bát cú hoặc tứ tuyệt Đường luật.', 'Viết bài văn kể lại một chuyến đi tham quan di tích lịch sử, văn hóa.', 'Viết bài văn nghị luận về một vấn đề đời sống: con người với cộng đồng, đất nước.'],
      ['Viết bài văn phân tích một tác phẩm truyện.', 'Viết bài văn nghị luận về một thói xấu của con người trong xã hội hiện đại.', 'Viết bài văn thuyết minh giải thích một hiện tượng tự nhiên.']],
    9: [['Viết truyện kể sáng tạo dựa trên một truyện đã đọc.', 'Viết bài văn nghị luận phân tích một tác phẩm thơ.', 'Viết bài văn nghị luận về một vấn đề cần giải quyết trong đời sống học sinh.'],
      ['Viết bài văn nghị luận phân tích một tác phẩm truyện.', 'Viết bài văn nghị luận về một vấn đề cần giải quyết trong đời sống xã hội.', 'Viết bài văn thuyết minh về một danh lam thắng cảnh hay di tích lịch sử.']],
  };
  const plain = s => String(s).replace(/<br\s*\/?>/g, ' ').replace(/<[^>]+>/g, '');
  function writing(g, s, term) {
    if (s === 'toan' || s === 'en') return null;
    const hk = term.endsWith('1') ? 0 : 1, parts = [];
    if (s === 'tv') {
      const D = window.TV_DEBUG; let P = null;
      if (D && D.THEME[g]) { const [a, b] = WEEKS[term]; const keys = [...new Set(D.THEME[g].filter(t => t[0] <= b && (D.THEME[g].find(u => u[0] > t[0])?.[0] ?? 99) > a).map(t => t[1]))]; const ps = keys.flatMap(k => D.RD[g][k] || []); if (ps.length) P = pick(ps); }
      if (!P && D) P = pick(Object.values(D.RD[2]).flat());
      if (P) parts.push(`<b>${g === 1 ? 'Tập chép' : 'Chính tả – nghe viết'}</b> (bố mẹ đọc cho con viết${g <= 2 ? ' 2–3 câu đầu' : ''}):<div class="passage">${plain(P.t)}</div>`);
    }
    const tl = TLV[g] && TLV[g][hk]; if (tl) parts.push(`<b>${s === 'van' ? 'Phần viết' : 'Tập làm văn'}</b>: ${pick(tl)}`);
    return parts.length ? parts : null;
  }

  /* ---------- dựng một đề ---------- */
  function buildDe(g, s, term, k) {
    if (window.MK && MK.has(g, s)) return seeded(hash(`${g}|${s}|${term}|${k}`), () => MK.exam(g, s, term));
    return seeded(hash(`${g}|${s}|${term}|${k}`), () => {
      const gens = gensFor(g, s, term); if (!gens.length) return null;
      const gen = () => pick(gens)(), seen = new Set(); let qs = [];
      if (g <= 5 && window.DETHI2 && DETHI2[s]) return DETHI2[s](g, term, { gen, seen, take, toMC, toInput, k });
      if (g >= 6 && window.DETHI3) { if (s === 'toan') return DETHI3.toan(g, term, { gen, seen, take, toMC, toInput }); if (s === 'van') return DETHI3.van(g, term, k); if (s === 'en') return DETHI3.en(g, term, k, { gen, seen, take }); }
      if (s === 'toan') {
        const adv = g >= 2 && window.advTopics ? advTopics(g, 'toan').filter(t => t.mang !== 'kho' && t.mang !== 'vio') : [];
        const nTN = g === 1 ? 8 : 6, nTL = g === 1 ? 2 : 3;
        qs = take(gen, nTN, seen, toMC, 'Phần I. Trắc nghiệm').concat(take(gen, nTL, seen, toInput, 'Phần II. Tự luận – ghi kết quả'));
        if (adv.length) qs = qs.concat(take(() => pick(adv).gen(g), 1, seen, q => q, 'Phần II. Vận dụng (mức 3)'));
        if (qs.length < 10) qs = qs.concat(take(gen, 10 - qs.length, seen, q => q, 'Phần II. Tự luận – ghi kết quả'));
      } else if (s === 'tv' && g >= 2) {
        const D = window.TV_DEBUG, [a, b] = WEEKS[term];
        const keys = [...new Set(D.THEME[g].filter((t, i, T) => t[0] <= b && (T[i + 1]?.[0] ?? 99) > a).map(t => t[1]))];
        const P = pick(keys.flatMap(k => D.RD[g][k] || [])), pq = sample(P.qs, Math.min(4, P.qs.length));
        qs = pq.map(([q, c, w]) => Object.assign(Q(q, c, w, 'Đọc lại bài để tìm ý trả lời.'), { pass: P.t, sec: 'A. Đọc hiểu' }));
        qs.forEach(q => seen.add(q.q));
        qs = qs.concat(take(gen, 10 - qs.length, seen, q => q.pass ? null : q, 'B. Kiến thức tiếng Việt'));
      } else if (s === 'en') {
        const adv = g >= 3 && window.advTopics ? advTopics(g, 'en').filter(t => ['grammarmix', 'oddone', 'resp', 'cloze', 'order'].includes(t.id)) : [];
        qs = take(gen, adv.length ? 14 : 16, seen, q => q, 'Vocabulary & Grammar');
        if (adv.length) qs = qs.concat(take(() => pick(adv).gen(g), 2, seen, q => q, 'Challenge'));
        qs.sort((x, y) => !!x.pass - !!y.pass); qs.forEach(q => { if (q.pass) q.sec = 'Reading'; });
      } else {
        qs = take(gen, 10, seen, q => q, s === 'van' ? 'Đọc hiểu, tiếng Việt' : 'Câu hỏi');
      }
      return { qs, write: writing(g, s, term) };
    });
  }
  const deTitle = (g, s, term, k) => `${TERMS.find(t => t[0] === term)[1]} – ${subjName(g, s)} ${g} – Đề số ${k}`;
  const deKey = (g, s, term, k) => `de|${g}|${s}|${term}|${k}`;
  const writeHTML = w => w ? `<div class="de-write"><h3>✍️ Phần làm trên giấy (bố mẹ chấm)</h3><ol>${w.map(x => `<li>${x}</li>`).join('')}</ol></div>` : '';

  function startDe(g, s, term, k, from) { // from: nơi quay về (lộ trình ôn thi)
    const d = buildDe(g, s, term, k); if (!d || !d.qs.length) return toast('Chưa đủ nội dung cho đề này');
    go('quiz', { mode: 'exam', g, s, title: deTitle(g, s, term, k), qs: d.qs, paper: d.paper, half: d.half, minutes: d.minutes || MIN[s] || 40, key: deKey(g, s, term, k), after: writeHTML(d.write), again: () => startDe(g, s, term, k, from), backTo: from || ['exams', { g, s }] });
  }
  const ansText = q => q.type === 'input' ? fmt(+q.ans) + ' ' + (q.unit || '') : q.type === 'multi' ? q.parts.map((p, i) => `${'abcd'[i]}) ${fmt(+p.ans)}`).join('; ') : q.type === 'ds' ? q.items.map((it, i) => `${'abcd'[i]}) ${it.ok ? 'Đ' : 'S'}`).join('; ') : q.type === 'order' ? q.full : q.type === 'match' ? q.left.map((l, i) => `${'abcd'[i]} → ${q.ans[i] + 1}`).join('; ') : 'ABCD'[q.a] + '. ' + q.ch[q.a];
  const ptTxt = x => fmt(Math.round(x * 100) / 100) + ' điểm';
  function printDe(g, s, term, k) {
    const d = buildDe(g, s, term, k); if (!d) return;
    const L = 'ABCD'; let lastPass = '', lastSec = '', lastIns = '';
    const body = d.qs.map(q => { let h = '';
      if (q.sec && q.sec !== lastSec) { h += `<h4 class="ws-sec">${q.sec}</h4>`; lastSec = q.sec; lastIns = ''; }
      if (q.pass && q.pass !== lastPass) { h += `<div class="passage">${q.pass}</div>`; lastPass = q.pass; }
      const ins = q.ins && q.ins !== lastIns ? `<i class="ws-ins">${q.ins}</i> ` : ''; lastIns = q.ins;
      let a;
      if (q.type === 'input') a = `<div class="ws-line">Trả lời: ……………………… ${q.unit || ''}</div>`;
      else if (q.type === 'multi') a = `<div class="ws-ch">${q.parts.map((p, i) => `<span>${'abcd'[i]}) ${p.q}</span>`).join('')}</div><div class="ws-line">………………………………………………………………</div>`;
      else if (q.type === 'ds') a = `<div class="ws-ds">${q.items.map((it, i) => `<div>${'abcd'[i]}) ${it.s} <span class="box">☐</span></div>`).join('')}</div>`;
      else if (q.type === 'match') a = `<div class="ws-match"><div>${q.left.map((l, i) => `<div>${'abcd'[i]}) ${l}</div>`).join('')}</div><div>${q.right.map((r, i) => `<div>${i + 1}. ${r}</div>`).join('')}</div></div><div class="ws-line">Nối: …………………………………</div>`;
      else if (q.type === 'order') a = `<div>${q.tiles.join(' / ')}</div><div class="ws-line">→ ………………………………………………</div>`;
      else a = `<div class="ws-ch">${q.ch.map((c, i) => `<span>${L[i]}. ${c}</span>`).join('')}</div>`;
      return h + `<li><div>${ins}${q.pt ? `<small>(${ptTxt(q.pt)})</small> ` : ''}${q.q.replace(/🔊[^<]*/, '')}${q.say ? ` <small class="muted">[Bố mẹ đọc: “${q.say}”]</small>` : ''}</div>${q.art ? `<div class="art">${q.art}</div>` : ''}${a}</li>`; }).join('');
    const paper = d.paper ? `<div class="de-write"><h3>✍️ Phần bố mẹ chấm</h3><ol>${d.paper.map(x => `<li><b>${x.name}</b> (${ptTxt(x.max)}): ${x.html}</li>`).join('')}</ol></div>` : writeHTML(d.write);
    const mins = d.minutes || MIN[s] || 40;
    go('printde', { html: `<div class="ws"><div class="ws-head"><img src="assets/panda-t.png" width="60"><div><b>PandaSchool – Đề ôn tập</b><br>${esc(deTitle(g, s, term, k))}<br><small>Thời gian: ${mins} phút</small></div><div class="ws-name">Họ tên: ……………………<br>Điểm: ………………</div></div>
      <ol class="ws-q">${body}</ol>${paper}
      <div class="ws-ans"><h3>Đáp án</h3><ol>${d.qs.map(q => `<li>${ansText(q)}</li>`).join('')}</ol>${(d.paper || []).some(x => x.key) ? `<h4>Gợi ý chấm phần tự luận</h4><ul>${d.paper.filter(x => x.key).map(x => `<li><b>${x.name}:</b> ${x.key}</li>`).join('')}</ul>` : ''}${d.half ? '<p>Điểm môn Tiếng Việt = (điểm Đọc + điểm Viết) : 2.</p>' : ''}</div></div>`, back: { g, s } });
  }
  SCREENS.printde = (v, A) => {
    v.innerHTML = `<div class="no-print">${topbar('🖨️ In đề')}</div>${A.html}<div class="actions no-print"><button class="btn" onclick="window.print()">🖨️ In đề</button><button class="btn ghost" id="bk">← Về Phòng thi</button></div>`;
    $('#bk').onclick = () => go('exams', A.back);
  };

  const DESC5 = {
    toan: 'Phần I trắc nghiệm (6 câu khoanh, 1 câu Đúng/Sai) và Phần II tự luận (đặt tính rồi tính, tính giá trị biểu thức, bài toán có lời văn, câu vận dụng mức 3), mỗi câu ghi rõ số điểm như đề thật',
    tv: 'A. Kiểm tra đọc (đọc thành tiếng, đọc hiểu, luyện từ và câu) và B. Kiểm tra viết (chính tả, tập làm văn). Phần đọc to, câu trả lời viết, chính tả, tập làm văn do bố mẹ chấm sau khi con nộp bài. Điểm = (Đọc + Viết) : 2',
    en: 'Listening (máy đọc), Reading, Writing (có xếp từ thành câu) và Speaking (bố mẹ hỏi, chấm)',
  };
  const DESC9 = {
    toan: '12 câu chọn đáp án (3 điểm), 2 câu Đúng/Sai (2 điểm), 4 câu trả lời ngắn (2 điểm) và 3 bài tự luận (3 điểm, bố mẹ chấm theo gợi ý)',
    van: 'Đọc hiểu một văn bản ngoài sách (4 điểm) và Viết: một đoạn văn, một bài văn (6 điểm). Phần viết làm trên giấy, bố mẹ chấm theo gợi ý',
    en: 'Listening (máy đọc), Language, Reading, Writing (xếp từ, viết lại câu) và Speaking, mỗi phần 2 điểm; viết lại câu và nói do bố mẹ chấm',
  };
  const DESC_MK = {
    tin: 'A. Lý thuyết (trắc nghiệm, Đúng/Sai, nối cột – 6 điểm) và B. Thực hành trên máy tính (4 điểm, bố mẹ chấm)',
    cn: 'trắc nghiệm, nối cột, Đúng/Sai, sắp xếp các bước và 1 câu tự luận (bố mẹ chấm)',
    other: 'trắc nghiệm, Đúng/Sai, nối cột (giữa kì) và phần tự luận con viết ra giấy, bố mẹ chấm theo gợi ý',
  };
  const DESC_MK2 = {
    tin: '12 câu chọn đáp án (3 điểm), 2 câu Đúng/Sai (2 điểm), nối cột (1 điểm) và 2 bài thực hành trên máy tính (4 điểm, bố mẹ chấm)',
    other: '12 câu chọn đáp án (3 điểm), 2 câu Đúng/Sai (2 điểm), nối cột (1 điểm) và 2 câu tự luận (4 điểm, con viết ra giấy, bố mẹ chấm theo gợi ý)',
  };
  /* ---------- màn hình Phòng thi ---------- */
  SCREENS.exams = (v, A = {}) => {
    const p = me(), g = A.g || p.grade, subs = SUBJECTS(g), s = subs.some(x => x.id === A.s) ? A.s : 'toan';
    const score = k => { const r = p.lessons[k]; return r ? fmt(Math.round(r.pct * 100) / 10) : ''; };
    const blocks = TERMS.map(([term, name]) => `<div class="de-term"><h3>${name}</h3><div class="de-grid">${Array.from({ length: nDe(g, s) }, (_, i) => i + 1).map(k => { const sc = score(deKey(g, s, term, k)); return `<div class="de-cell ${sc ? 'done' : ''}"><button class="de-btn" data-t="${term}" data-k="${k}"><b>Đề ${k}</b><small>${sc ? sc + ' điểm' : 'Chưa làm'}</small></button><button class="de-print" title="In đề" data-t="${term}" data-k="${k}">🖨️</button></div>`; }).join('')}</div></div>`).join('');
    v.innerHTML = `${topbar('📝 Phòng thi')}
    <div class="seg">${subs.map(x => `<button class="${x.id === s ? 'on' : ''}" data-s="${x.id}">${x.icon} ${x.name}</button>`).join('')}</div>
    <div class="grade-row">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(x => `<button class="gchip ${x === g ? 'on' : ''}" data-g="${x}">Lớp ${x}</button>`).join('')}</div>
    <p class="muted">Bộ đề ôn tập theo cấu trúc đề kiểm tra sách <b>Kết nối tri thức</b>: ${subs.find(x => x.id === s).extra ? (D => D[s] || D.other)(g >= 6 ? DESC_MK2 : DESC_MK) : g <= 5 ? DESC5[s] : DESC9[s]}. Mỗi kì ${nDe(g, s)} đề, ${subs.find(x => x.id === s).extra ? (g >= 6 ? 45 : s === 'tin' || s === 'cn' ? 35 : 40) : g <= 5 ? (s === 'toan' ? (g === 1 ? 35 : 40) : s === 'tv' ? (g === 1 ? 30 : 35) : g <= 2 ? 30 : 35) : MIN[s]} phút, chấm thang điểm 10. Bấm 🖨️ để in đề kèm đáp án.</p>
    ${blocks}
    <button class="exam-card" id="quick" style="--c:#ffa726"><span>⚡</span><b>Đề tổng hợp nhanh</b><small>${subjName(g, s)} · 10 câu · 15 phút · trộn cả năm</small></button>
    ${p.exams.length ? `<h3>Kết quả gần đây</h3><table class="tbl"><tr><th>Ngày</th><th>Đề</th><th>Điểm</th></tr>${p.exams.slice(0, 8).map(e => `<tr><td>${e.date}</td><td>${esc(e.title)}</td><td><b>${fmt(e.score)}</b>${e.pending ? ' <small>(chờ chấm)</small>' : ''}</td></tr>`).join('')}</table>` : ''}`;
    v.querySelectorAll('.seg button').forEach(b => b.onclick = () => go('exams', { g, s: b.dataset.s }));
    v.querySelectorAll('.gchip').forEach(b => b.onclick = () => { const ng = +b.dataset.g; go('exams', { g: ng, s: s === 'tv' || s === 'van' ? (ng <= 5 ? 'tv' : 'van') : s }); });
    v.querySelectorAll('.de-btn').forEach(b => b.onclick = () => startDe(g, s, b.dataset.t, +b.dataset.k));
    v.querySelectorAll('.de-print').forEach(b => b.onclick = () => printDe(g, s, b.dataset.t, +b.dataset.k));
    $('#quick').onclick = () => { const gens = gensInRange(g, s, 0, topicsOf(g, s).length); if (!gens.length) return toast('Chưa có nội dung'); startExam({ g, s, title: `Đề tổng hợp nhanh ${subjName(g, s)} ${g}`, gen: () => pick(gens)(), n: 10, minutes: 15 }); };
  };
  window.DETHI = { buildDe, startDe, gensFor, cuts, TERMS, N_DE, nDe };
})();
