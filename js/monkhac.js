/* PandaSchool – CÁC MÔN KHÁC lớp 1–9 (Kết nối tri thức): Tự nhiên và Xã hội, Khoa học, Khoa học tự nhiên, Lịch sử và Địa lí, Đạo đức, GDCD, Tin học, Công nghệ.
   Ngân hàng câu hỏi tự soạn nằm ở mk3.js, mk4*.js, mk5*.js, mkdd.js, mk12.js, tin67.js, tin89.js, gdcd.js, cn69.js, khtn6–9.js, lsdl6–9.js. File này đọc ngân hàng, ghép mục lục vào CURRICULUM,
   sinh câu ôn theo bài và dựng đề giữa kì / cuối kì theo cấu trúc đề kiểm tra (Thông tư 27).
   Cú pháp mỗi dòng trong một bài:
     câu hỏi = đáp án đúng | sai | sai | sai
     + câu khẳng định đúng            - câu khẳng định sai
     ~ vế trái = vế phải              (nối cột)
     > câu dẫn : bước 1 > bước 2 > …  (sắp thứ tự)
     T câu tự luận = gợi ý chấm
     Cuối dòng câu hỏi và câu +, -, có thể thêm “ # lời giải”.
   Câu bổ sung (mkthem3.js, mkthem5.js) nối vào bằng MK.more, có thêm dòng “!” và “%” (cú pháp ghi ở đầu mkthem3.js). */
'use strict';
(() => {
  const META = {
    tnxh: { name: 'Tự nhiên và Xã hội', icon: '🌱', color: '#66bb6a' },
    kh: { name: 'Khoa học', icon: '🔬', color: '#26c6da' },
    lsdl: { name: 'Lịch sử và Địa lí', icon: '🗺️', color: '#d4a056' },
    khtn: { name: 'Khoa học tự nhiên', icon: '🔬', color: '#26c6da' },
    gdcd: { name: 'Giáo dục công dân', icon: '⚖️', color: '#ff8a65' },
    dd: { name: 'Đạo đức', icon: '🤝', color: '#ff8a65' },
    tin: { name: 'Tin học', icon: '💻', color: '#7986cb' },
    cn: { name: 'Công nghệ', icon: '🛠️', color: '#f06292' },
  };
  const ORDER = ['tnxh', 'kh', 'khtn', 'lsdl', 'dd', 'gdcd', 'tin', 'cn'];
  const BANK = {}; // 'g|s' -> { les: {số bài: {…}}, topics: [[tên chủ đề, [số bài]]], terms: {gk1: [a, b]…} }

  function parse(text) {
    const d = { mc: [], ds: [], pairs: [], ord: [], tl: [] };
    text.split('\n').map(x => x.trim()).filter(Boolean).forEach(raw => {
      const h = raw.indexOf(' # '), ln = h < 0 ? raw : raw.slice(0, h).trim(), why = h < 0 ? '' : raw.slice(h + 3).trim();
      const head = ln.slice(0, 2), body = ln.slice(2).trim();
      const cut = (s, sep) => { const i = s.indexOf(sep); return [s.slice(0, i).trim(), s.slice(i + sep.length).trim()]; };
      if (head === '+ ' || head === '- ') d.ds.push({ s: body, ok: head === '+ ', why });
      else if (head === '~ ') d.pairs.push(cut(body, ' = '));
      else if (head === '> ') { const [q, rest] = cut(body, ' : '); d.ord.push({ q, steps: rest.split(' > ').map(x => x.trim()) }); }
      else if (head === 'T ') d.tl.push(cut(body, ' = '));
      else { // câu hỏi có thể chứa dấu “=” (Điểm = 9…): cắt ở dấu “=” cuối cùng trước đáp án sai đầu tiên
        const [first, ...w] = ln.split('|').map(x => x.trim()), i = first.lastIndexOf(' = ');
        d.mc.push({ q: first.slice(0, i).trim(), c: first.slice(i + 3).trim(), w, why });
      }
    });
    return d;
  }
  /** topics: [[tên chủ đề, [[số bài, tên bài, [trọng tâm], hay nhầm, ngân hàng]]]]; terms: {gk1: [bài đầu, bài cuối], …} (theo thứ tự bài) */
  function add(g, s, terms, topics) {
    const B = BANK[g + '|' + s] = { les: {}, list: [], terms, topics: [] };
    const cur = (window.CURRICULUM[g] = window.CURRICULUM[g] || {})[s] = [];
    topics.forEach(([t, lessons]) => {
      const names = [], nos = [];
      lessons.forEach(([no, title, tips, trap, text]) => {
        // Lịch sử và Địa lí lớp 6–9 đánh số riêng từng phân môn: số bài 'L3' (Lịch sử), 'D3' (Địa lí)
        const P = { L: 'Lịch sử – ', D: 'Địa lí – ', M: 'Mô đun điện – ' }[String(no)[0]] || '', name = `${P}${String(no)[0] === 'C' ? 'Chủ đề chung' : 'Bài'} ${String(no).replace(/^[LDMC]/, '')}. ${title}`;
        B.les[name] = Object.assign(parse(text || ''), { no: String(no), name, title, tips, trap, topic: B.topics.length });
        B.list.push(name); names.push(name); nos.push(name);
      });
      B.topics.push(nos); cur.push({ t, l: names });
    });
  }
  /** nối thêm câu vào bài đã có: MK.more(3, 'tnxh', { số bài: `…` }) */
  function more(g, s, map) {
    const B = BANK[g + '|' + s];
    Object.keys(map).forEach(no => {
      const l = Object.values(B.les).find(x => x.no === no); if (!l) { console.error('MK.more: không có bài', g, s, no); return; }
      const keep = [];
      map[no].split('\n').map(x => x.trim()).filter(Boolean).forEach(ln => {
        if (ln.startsWith('! ')) { const F = l.ds.filter(x => !x.ok); ln.slice(2).split(' | ').forEach((t, i) => { if (F[i]) F[i].why = t.trim(); else console.error('MK.more: thừa lời sửa', g, s, no); }); }
        else if (ln.startsWith('% ')) {
          const i = ln.lastIndexOf(' = '), m = l.mc.find(x => x.q.startsWith(ln.slice(2, i).trim()));
          if (m) m.w = ln.slice(i + 3).split(' | ').map(x => x.trim()); else console.error('MK.more: không thấy câu', g, s, no, ln);
        } else keep.push(ln);
      });
      const d = parse(keep.join('\n')); ['mc', 'ds', 'pairs', 'ord', 'tl'].forEach(k => l[k].push(...d[k]));
    });
  }
  const has = (g, s) => !!BANK[g + '|' + s];
  const subjects = g => ORDER.filter(s => has(g, s)).map(s => Object.assign({ id: s, extra: true }, META[s]));
  const empty = l => !l.mc.length && !l.ds.length;

  /* ---------- sinh câu hỏi từ một bài ---------- */
  const ex = (l, s, why) => why ? `${s ? s + ' ' : ''}${why}` : `${s || ''}${l.tips && l.tips[0] ? `<br><small>💡 ${l.tips[0]}</small>` : ''}`;
  function pool(l) { // mọi câu trắc nghiệm có thể sinh từ một bài
    const out = l.mc.map(m => () => Q(m.q, m.c, m.w, ex(l, `Đáp án: ${m.c}.`, m.why)));
    const T = l.ds.filter(x => x.ok), F = l.ds.filter(x => !x.ok);
    l.ds.forEach(it => out.push(() => Q(`Đúng hay sai?<br><b>${it.s}</b>`, it.ok ? 'Đúng' : 'Sai', [it.ok ? 'Sai' : 'Đúng'], ex(l, it.ok ? 'Câu này đúng.' : 'Câu này sai.', it.why))));
    if (F.length >= 3) T.forEach(t => out.push(() => Q('Câu nào dưới đây <b>đúng</b>?', t.s, sample(F, 3).map(x => x.s), ex(l, `Câu đúng: ${t.s}`, t.why))));
    if (T.length >= 3) F.forEach(f => out.push(() => Q('Câu nào dưới đây <b>không đúng</b>?', f.s, sample(T, 3).map(x => x.s), ex(l, `Câu sai là: ${f.s}`, f.why))));
    const rights = [...new Set(l.pairs.map(p => p[1]))];
    if (rights.length >= 3) l.pairs.forEach(([a, b]) => out.push(() => Q(`Chọn ý ghép đúng với: <b>${a}</b>`, b, sample(rights.filter(x => x !== b), 3), ex(l, `${a} – ${b}`))));
    return out;
  }
  /* Khi trộn nhiều bài (đề thi, bài ôn tập), câu như "Khí hậu của vùng là…", "Câu nào dưới đây đúng?" cần ghi kèm tên bài mới rõ nghĩa */
  const NEED = /^(Câu nào dưới đây|Chọn ý ghép|Đúng hay sai)|(của|ở|nữ) vùng( này)?( là| có|\?|$)|vùng này|nghĩa này|thời đó|thời kì này|^Dân cư của vùng/;
  const head = l => `<small class="muted">Bài “${l.title}”</small><br>`;
  const named = (l, g, q) => { if (g >= 3 && NEED.test(q.q)) q.q = head(l) + q.q; return q; };
  function deckOf(lessons, g) { // rút xáo trộn, hết lượt mới lặp
    const all = lessons.flatMap(l => lessons.length > 1 ? pool(l).map(f => () => named(l, g, f())) : pool(l)); if (!all.length) return null;
    let deck = [];
    return () => { if (!deck.length) deck = shuf(all); return deck.pop()(); };
  }
  function gen(g, s, ci, li) {
    const B = BANK[g + '|' + s], T = B && B.topics[ci]; if (!T) return null;
    const l = B.les[T[li]];
    if (l && !empty(l)) return deckOf([l]);
    return deckOf(T.map(n => B.les[n]), g) || deckOf(B.list.map(n => B.les[n]), g); // bài ôn tập: trộn cả chủ đề
  }
  const byTitle = (g, s, title) => BANK[g + '|' + s] && BANK[g + '|' + s].les[title];
  const tipsFor = (g, s, title) => { const l = byTitle(g, s, title); return l && l.tips && l.tips.length ? [l.tips, l.trap] : null; };

  /* ---------- đề giữa kì / cuối kì ---------- */
  const TERM_ORDER = ['gk1', 'ck1', 'gk2', 'ck2'];
  function lessonsOf(g, s, term) {
    const B = BANK[g + '|' + s], R = B.terms[term];
    // phạm vi: [bài đầu, bài cuối], hoặc { L: […], D: […] } khi đánh số riêng; bài nhánh b (8b, 9b…: sách cho chọn a hoặc b) không vào đề
    const inR = no => { const m = no.match(/^([LDMC]?)(\d+)(.*)$/), r = m[1] ? R[m[1]] : R; return !!r && +m[2] >= r[0] && +m[2] <= r[1] && m[3] !== 'b'; };
    return B.list.filter(n => inR(B.les[n].no) && !empty(B.les[n])).map(n => B.les[n]);
  }
  function exam(g, s, term) {
    const L = lessonsOf(g, s, term), seen = new Set(), out = [], paper = [];
    if (!L.length) return null;
    let order = shuf(L), at = 0;
    function mcq(n, sec, pt) { // lần lượt qua các bài để đề trải đều; không lấy 2 câu trùng ý
      let got = 0, guard = 0;
      while (got < n && guard++ < n * 60) {
        const l = order[at++ % order.length], all = pool(l); if (!all.length) continue;
        const q = pick(all)(); if (q.ch.length < 3) continue; // trong đề chỉ lấy câu khoanh A, B, C, D (Đúng/Sai có câu riêng)
        const keys = [q.q + (q.q.length < 45 ? q.ch[q.a] : ''), q.ch[q.a].length > 6 ? q.ch[q.a] : null].filter(Boolean);
        if (keys.some(k => seen.has(k))) continue;
        keys.forEach(k => seen.add(k)); out.push(Object.assign(named(l, g, q), { sec, ins: 'Khoanh vào chữ đặt trước câu trả lời đúng.', pt })); got++;
      }
    }
    const dsUsed = new Set();
    function dsQ(sec, pt) {
      if (g >= 6 || s === 'lsdl') { // bốn ý cùng một bài, như đề cấp 2
        const l = shuf(L).find(l => !dsUsed.has(l) && l.ds.filter(x => !seen.has(x.s)).length >= 4 && [true, false].every(ok => l.ds.some(x => !!x.ok === ok && !seen.has(x.s))));
        if (l) {
          dsUsed.add(l); const A = shuf(l.ds.filter(x => !seen.has(x.s))), t = A.find(x => x.ok), f = A.find(x => !x.ok), items = shuf([t, f, ...A.filter(x => x !== t && x !== f).slice(0, 2)]);
          items.forEach(x => seen.add(x.s));
          out.push({ type: 'ds', q: head(l) + 'Đúng ghi Đ, sai ghi S:', items: items.map(x => ({ s: x.s, ok: x.ok })), sec, ins: 'Đúng ghi Đ, sai ghi S.', pt }); return true;
        }
      }
      const all = shuf(shuf(L).flatMap(l => shuf(l.ds).slice(0, 2))).filter(x => !seen.has(x.s));
      const T = all.filter(x => x.ok), F = all.filter(x => !x.ok); if (all.length < 4 || !T.length || !F.length) return false;
      const items = shuf([T[0], F[0], ...shuf(T.slice(1).concat(F.slice(1))).slice(0, 2)]);
      items.forEach(x => seen.add(x.s));
      out.push({ type: 'ds', q: 'Đúng ghi Đ, sai ghi S:', items: items.map(x => ({ s: x.s, ok: x.ok })), sec, ins: 'Đúng ghi Đ, sai ghi S.', pt }); return true;
    }
    function matchQ(sec, pt) {
      const cands = shuf(L).map(l => { const m = new Map(); shuf(l.pairs).forEach(([a, b]) => { if (![...m.values()].includes(b)) m.set(a, b); }); return Object.assign([...m], { l }); }).filter(p => p.length >= 3);
      if (!cands.length) return false;
      const ps = cands[0].slice(0, 4), right = shuf(ps.map(p => p[1]));
      out.push({ type: 'match', q: (g >= 3 ? head(cands[0].l) : '') + 'Nối mỗi ý ở cột trái với một ý phù hợp ở cột phải:', left: ps.map(p => p[0]), right, ans: ps.map(p => right.indexOf(p[1])), sec, ins: 'Nối cột.', pt }); return true;
    }
    function orderQ(sec, pt) {
      const all = L.flatMap(l => l.ord); if (!all.length) return false;
      const o = pick(all); let tiles = shuf(o.steps); if (tiles.join() === o.steps.join()) tiles = tiles.reverse();
      out.push({ type: 'order', q: o.q, tiles, ans: o.steps.join(' '), full: o.steps.join(' → '), sec, ins: 'Sắp xếp theo đúng thứ tự.', pt }); return true;
    }
    const essays = g >= 6 && s === 'lsdl' ? ['L', 'D'].map(c => shuf(L.filter(l => l.no[0] === c).flatMap(l => l.tl))[0]).filter(Boolean) : shuf(L.flatMap(l => l.tl)); // cấp 2: một câu Lịch sử, một câu Địa lí
    function essay(n, max, name = 'Tự luận') {
      essays.splice(0, n).forEach(([q, a], i) => paper.push({ name: n > 1 ? `${name} – câu ${i + 1}` : name, max: Array.isArray(max) ? max[i] : max, html: `${q}<div class="muted">${g <= 2 ? 'Con trả lời bằng lời, bố mẹ nghe và chấm.' : 'Con viết câu trả lời ra giấy.'}</div>`, key: a }));
    }
    const S1 = 'PHẦN I. TRẮC NGHIỆM';
    const end = term.startsWith('ck');
    let minutes = 40;
    if (g >= 6) { // cấp 2: 12 câu chọn đáp án 3đ, 2 câu Đúng/Sai 2đ, 1 câu nối cột 1đ, tự luận hoặc thực hành 4đ
      minutes = 45;
      const S = ['PHẦN I. CHỌN ĐÁP ÁN ĐÚNG', 'PHẦN II. ĐÚNG – SAI', 'PHẦN III. NỐI CỘT'], ds = [1, 2].filter(() => dsQ(S[1], 1)).length, mt = matchQ(S[2], 1);
      const main = out.splice(0); mcq(12 + (2 - ds) * 4 + (mt ? 0 : 4), S[0], .25); out.push(...main);
      if (s === 'tin') PRACTICE[g][term].forEach((t, i) => paper.push({ name: `Thực hành trên máy – bài ${i + 1}`, max: 2, html: t + '<div class="muted">Con làm trên máy tính (hoặc viết ra giấy nếu không có máy), bố mẹ xem và chấm.</div>' }));
      else essay(2, [2, 2]);
    } else if (s === 'tin') {
      minutes = 35; const sec = 'A. LÝ THUYẾT';
      const extra = [dsQ, matchQ].filter(f => !f(sec, 1)).length;
      const main = out.splice(0); mcq(8 + extra * 2, sec, .5); out.push(...main);
      const tasks = PRACTICE[g][term];
      tasks.forEach((t, i) => paper.push({ name: `B. Thực hành trên máy – bài ${i + 1}`, max: 2, html: t + '<div class="muted">Con làm trên máy tính, bố mẹ xem và chấm.</div>' }));
    } else if (s === 'cn') {
      minutes = 35;
      const extra = [matchQ, dsQ, orderQ].filter(f => !f(S1, 1)).length;
      const main = out.splice(0); mcq(6 + extra, S1, 1); out.push(...main);
      essay(1, 1);
    } else { // tự nhiên và xã hội, khoa học, lịch sử và địa lí
      if (!end) {
        const extra = [dsQ, matchQ].filter(f => !f(S1, 1)).length;
        const main = out.splice(0); mcq(5 + extra, S1, 1); out.push(...main);
        essay(3, 1);
      } else {
        const extra = dsQ(S1, 1) ? 0 : 2;
        const main = out.splice(0); mcq(12 + extra, S1, .5); out.push(...main);
        essay(2, [2, 1]);
      }
    }
    return { qs: out, paper, minutes };
  }

  /* phần thực hành Tin học (làm trên máy thật) */
  const PRACTICE = {
    3: {
      gk1: ['Khởi động máy tính đúng cách, mở một phần mềm em thích, rồi đóng phần mềm và tắt máy đúng cách.', 'Ngồi đúng tư thế, đặt tay đúng ở hàng phím cơ sở (hai ngón trỏ đặt lên phím F và J) và chỉ cho bố mẹ xem.'],
      ck1: ['Đặt tay ở hàng phím cơ sở, mở phần mềm soạn thảo và gõ: tên, lớp và trường của em (gõ không dấu).', 'Mở trình duyệt, vào một trang web thiếu nhi an toàn do bố mẹ chọn và kể lại một thông tin em đọc được.'],
      gk2: ['Tạo một thư mục mang tên em, bên trong tạo hai thư mục con: HocTap và VuiChoi.', 'Đổi tên thư mục VuiChoi thành GiaiTri, rồi xóa thư mục đó.'],
      ck2: ['Tạo bài trình chiếu 2 trang giới thiệu về bản thân (có tiêu đề, vài dòng chữ), lưu vào thư mục mang tên em.', 'Luyện chuột: di chuyển, nháy, nháy đúp, kéo thả để sắp xếp lại các biểu tượng hoặc làm bài trong một phần mềm luyện chuột.'],
    },
    4: {
      gk1: ['Tìm trên Internet (có bố mẹ bên cạnh) thông tin về một loài hoa bằng từ khoá phù hợp, đọc và kể lại 2 ý.', 'Tạo thư mục HocTap, trong đó tạo thư mục con Toan. Sao chép một tệp vào thư mục Toan rồi đổi tên tệp đó.'],
      ck1: ['Tạo bài trình chiếu 3 trang giới thiệu một cảnh đẹp: có trang tiêu đề, có ảnh.', 'Định dạng tiêu đề chữ đậm, cỡ to, màu nổi bật; lưu bài vào thư mục mang tên em.'],
      gk2: ['Gõ kiểu Telex một khổ thơ 4 dòng em thuộc, có đủ dấu, rồi lưu lại.', 'Sao chép khổ thơ xuống dưới, sau đó đổi chỗ dòng 1 và dòng 2 bằng lệnh Cut và Paste.'],
      ck2: ['Trong Scratch: cho nhân vật nói “Xin chào” trong 2 giây rồi di chuyển 100 bước.', 'Trong Scratch: chọn phông nền và hai nhân vật, cho hai nhân vật lần lượt nói với nhau một câu.'],
    },
    5: {
      gk1: ['Tìm trên website (địa chỉ bố mẹ cho phép) thông tin về một loài vật em thích, dùng từ khoá phù hợp, ghi lại 3 ý chính.', 'Tạo cây thư mục: HocTap có 3 thư mục con Toan, TiengViet, KhoaHoc. Di chuyển một tệp vào đúng thư mục.'],
      ck1: ['Soạn một đoạn văn 4–5 dòng giới thiệu trường em; định dạng tiêu đề chữ đậm, cỡ to, căn giữa.', 'Chèn một hình ảnh vào văn bản vừa soạn, chỉnh cho gọn gàng rồi lưu vào đúng thư mục.'],
      gk2: ['Vẽ một bức tranh đơn giản bằng phần mềm đồ hoạ (hoặc làm một đồ thủ công theo video hướng dẫn do bố mẹ chọn).', 'Trong Scratch: viết chương trình cho nhân vật đi theo hình vuông bằng lệnh lặp.'],
      ck2: ['Trong Scratch: cho nhân vật hỏi một số, nếu số đó chẵn thì nói “Số chẵn”, ngược lại nói “Số lẻ”.', 'Trong Scratch: tạo biến “Điểm”, mỗi lần bấm vào nhân vật thì điểm tăng thêm 1.'],
    },
  };
  Object.assign(PRACTICE, {
    6: {
      gk1: ['Đổi ra bit: dãy 3 bit biểu diễn được bao nhiêu trạng thái? Viết hết các dãy đó ra giấy.', 'Xem dung lượng ổ đĩa của máy tính đang dùng (đơn vị GB), ghi lại dung lượng còn trống.'],
      ck1: ['Dùng máy tìm kiếm với từ khoá đặt trong dấu ngoặc kép để tìm thông tin về một di tích, ghi lại 3 ý và địa chỉ trang web.', 'Vẽ sơ đồ tư duy (trên giấy hoặc phần mềm) có chủ đề “An toàn trên Internet”, ít nhất 3 nhánh.'],
      gk2: ['Soạn một đoạn văn 5 dòng: tiêu đề căn giữa, chữ đậm; thân bài căn đều hai bên, thụt dòng đầu.', 'Tạo bảng thời khoá biểu 6 cột, có tô màu hàng tiêu đề.'],
      ck2: ['Vẽ sơ đồ khối thuật toán: nhập điểm, nếu điểm ≥ 5 thì in “Đạt”, ngược lại in “Chưa đạt”.', 'Dùng lệnh Tìm kiếm và Thay thế để đổi một từ trong toàn văn bản.'],
    },
    7: {
      gk1: ['Tạo cây thư mục HocTap có hai thư mục con Toan và Tin; sao lưu cả thư mục sang USB hoặc ổ đĩa khác.', 'Kể tên thiết bị vào, thiết bị ra của máy tính em đang dùng và chỉ ra cổng nối của từng thiết bị.'],
      ck1: ['Lập bảng tính: cột Tên, Toán, Văn, Tổng; dùng công thức tính cột Tổng rồi sao chép xuống các hàng dưới.', 'Dùng hàm AVERAGE, MAX, MIN để tính điểm trung bình, cao nhất, thấp nhất của một môn.'],
      gk2: ['Định dạng bảng tính: kẻ khung, tô màu hàng tiêu đề, gộp ô tiêu đề, số có 1 chữ số thập phân.', 'Tạo bài trình chiếu 3 trang có trang tiêu đề và bố cục phù hợp.'],
      ck2: ['Thêm hình ảnh, hiệu ứng xuất hiện hợp lí cho một trang chiếu rồi trình bày trước bố mẹ.', 'Viết từng bước tìm số 7 trong dãy 1, 3, 4, 7, 9, 12 bằng tìm kiếm nhị phân.'],
    },
    8: {
      gk1: ['Tìm trên trang web của cơ quan nhà nước một số liệu về dân số, ghi nguồn và ngày đăng.', 'Lập bảng tính có công thức dùng địa chỉ tuyệt đối để đổi tiền USD ra VND.'],
      ck1: ['Sắp xếp danh sách lớp theo điểm giảm dần, sau đó lọc các bạn có điểm từ 8 trở lên.', 'Vẽ biểu đồ cột cho một bảng số liệu, có tiêu đề và chú giải.'],
      gk2: ['Tạo văn bản có danh sách dấu đầu dòng, một hình ảnh, đầu trang ghi tên em, chân trang có số trang.', 'Tạo bài trình chiếu từ một bản mẫu có sẵn, đổi màu và phông chữ cho phù hợp.'],
      ck2: ['Trong Scratch: nhập số n, tính tổng các số từ 1 đến n bằng biến và lệnh lặp.', 'Trong Scratch: nhập ba số, cho nhân vật nói số lớn nhất.'],
    },
    9: {
      gk1: ['Tìm hai nguồn thông tin về cùng một vấn đề, so sánh tính mới, chính xác, đầy đủ của từng nguồn.', 'Kể một tình huống vi phạm bản quyền trên mạng và nêu cách làm đúng.'],
      ck1: ['Dùng một phần mềm mô phỏng (pha màu, mạch điện…), thay đổi thông số và ghi lại điều quan sát được.', 'Tạo sơ đồ hoặc bài trình chiếu có đính kèm tệp để trình bày một kế hoạch của nhóm.'],
      gk2: ['Lập bảng thu chi, dùng COUNTIF đếm số khoản “Ăn uống” và SUMIF tính tổng tiền khoản đó.', 'Tạo danh sách chọn cho cột “Loại khoản chi” bằng công cụ xác thực dữ liệu.'],
      ck2: ['Vẽ sơ đồ khối hoặc viết chương trình Scratch tìm số lớn nhất trong một danh sách.', 'Viết đầu vào, đầu ra và các bước giải bài toán: tính tiền điện theo hai mức giá.'],
    },
  });
  window.MK = { add, more, has, subjects, gen, tipsFor, exam, lessonsOf, BANK, TERM_ORDER };
})();
