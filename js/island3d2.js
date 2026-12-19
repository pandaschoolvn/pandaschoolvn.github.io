/* PandaSchool – ĐẢO GẤU 3D: PHIÊU LƯU. Gắn vào island3d.js qua móc ISL3X (mỗi lần mở đảo gọi một lần).
   · Dân làng (thỏ, cáo, rùa) giao 19 nhiệm vụ nối tiếp (2 chương) thành một câu chuyện: xây công trình, đưa khối, trả lời câu đố, mở rương, thu hoạch.
   · Đi thuyền tới 3 đảo phụ (rừng, tuyết, lửa); mỗi đảo có rương khóa, mở bằng câu hỏi, mỗi ngày 1 lần.
   · Xưởng chế tạo: đổi khối này thành khối khác (cát → kính, đá → gạch…).
   · Vườn tre: trồng cây, mỗi ngày có học bài thì cây lớn thêm một bậc, đủ 3 bậc thì thu hoạch.
   · Gửi quà cho anh chị em (khi ngắm đảo của bé khác), nhận quà khi vào đảo mình.
   Mọi phần thưởng đều đến từ việc học (khối, câu hỏi). Dữ liệu: p.isq = { q, prog, chest, farm, harv, gifts, giftDay }. Nạp sau island3d.js. */
'use strict';
(() => {
  if (!window.ISL3X) window.ISL3X = [];
  const { BL } = ISLAND;
  const today = () => todayStr();
  const IQ = p => { if (!p.isq) p.isq = { q: 0, prog: {}, chest: {}, farm: { last: '', plots: [0, 0, 0, 0] }, harv: 0, gifts: [], giftDay: {} }; return p.isq; };
  const nm = b => (BL[b] || [b])[0];
  const needTxt = o => Object.entries(o).map(([b, k]) => `${nm(b)} × ${k}`).join(', ');

  /* ====== 19 nhiệm vụ nối tiếp: [dân làng, lời thoại, loại, tham số, thưởng {lá, khối}] ====== */
  const VIL = { tho: ['🐰', 'Thỏ Bông', 0xf8bbd0, 0xffffff], cao: ['🦊', 'Cáo Lửa', 0xff8f00, 0xffe0b2], rua: ['🐢', 'Cụ Rùa', 0x66bb6a, 0xc5e1a5] };
  const STORY = [
    ['tho', 'Chào Gấu! Đảo mình còn trống trải quá. Gấu xây giúp tớ một Vườn hoa nhé? Cần 4 ô hoa xếp thành hình vuông.', 'bp', { id: 'vuonhoa' }, { leaf: 20, inv: { hoa: 2 } }],
    ['cao', 'Tớ đang đóng một chiếc thuyền để ra đảo xa. Cho tớ mượn 5 khối Gỗ nhé, tớ sẽ trả công!', 'give', { go: 5 }, { leaf: 25, inv: { cat: 4 } }],
    ['rua', 'Ta già rồi nhưng thích đố vui. Trả lời đúng 2 trong 3 câu đố của ta nhé!', 'quiz', { need: 2, of: 3 }, { leaf: 30, inv: { vang: 1 } }],
    ['tho', 'Tớ muốn đứng trên cao ngắm biển. Gấu xây Tháp canh giúp tớ (một cột đá cao 4 tầng, trên cùng là đèn lồng).', 'bp', { id: 'thap' }, { leaf: 30, inv: { den: 2 } }],
    ['cao', 'Tớ muốn làm cửa sổ cho nhà. Gấu cho tớ 3 Kính và 3 Cát nhé. Không có thì vào Xưởng chế tạo nung cát thành kính!', 'give', { kinh: 3, cat: 3 }, { leaf: 35, inv: { kc: 1 } }],
    ['rua', 'Nghe nói trên Đảo Rừng có chiếc rương cổ. Gấu đi thuyền ⛵ tới đó, mở rương giúp ta nhé!', 'chest', { idx: 0 }, { leaf: 40, inv: { kc: 1 } }],
    ['tho', 'Gấu ơi, tớ chưa có nhà! Xây cho tớ một Nhà gỗ nhỏ nhé?', 'bp', { id: 'nha' }, { leaf: 50, inv: { qua: 0, hoa: 3 } }],
    ['cao', 'Dân làng cần ăn nhiều rau tre! Gấu trồng và thu hoạch 3 cây ở Vườn tre (ô đất phía bắc đảo) giúp tớ.', 'harv', { n: 3 }, { leaf: 40, inv: { vang: 2 } }],
    ['rua', 'Giờ thì hãy dựng Tháp vàng kim cương để cả làng cùng tự hào. Gấu sắp thành Trưởng đảo của chúng ta rồi!', 'bp', { id: 'thapvang' }, { leaf: 100, inv: { kc: 2 } }],
    /* chương 2 (19/12): đảo thêm tiếng cười */
    ['tho', 'Gấu ơi, làng mình cần một Ao cá để các bạn nhỏ ra ngắm cá! Gấu xây ao 3 × 2 ô nước giúp tớ nhé?', 'bp', { id: 'ao' }, { leaf: 40, inv: { nuoc: 2, hoa: 1 } }],
    ['cao', 'Tớ muốn xây bức tường đá quanh vườn. Cho tớ mượn 6 khối Đá nhé, tớ sẽ gửi quà cảm ơn!', 'give', { da: 6 }, { leaf: 35, inv: { gach: 2 } }],
    ['rua', 'Câu đố của ta lần này khó hơn đấy. Trả lời đúng 3 trong 4 câu nhé!', 'quiz', { need: 3, of: 4 }, { leaf: 45, inv: { vang: 1 } }],
    ['tho', 'Tối đến phải có đèn cho đẹp! Gấu dựng Phố đèn lồng (ba cột gỗ, mỗi cột có đèn lồng) cho làng nhé?', 'bp', { id: 'pho' }, { leaf: 45, inv: { den: 3 } }],
    ['cao', 'Nghe nói Đảo Tuyết có chiếc rương lạnh toát. Gấu đi thuyền ⛵ mở rương giúp tớ nhé!', 'chest', { idx: 1 }, { leaf: 45, inv: { kc: 1 } }],
    ['rua', 'Ta nhớ quê hương nhiều tuyết. Gấu dựng một Núi tuyết nhỏ cho ta ngắm mỗi sáng nhé!', 'bp', { id: 'nuitruyet' }, { leaf: 55, inv: { tuyet: 3 } }],
    ['cao', 'Mùa thu hoạch rồi! Gấu thu hoạch 5 cây ở Vườn tre giúp tớ nhé.', 'harv', { n: 5 }, { leaf: 50, inv: { vang: 2 } }],
    ['tho', 'Tớ muốn làm tủ kính để khoe hoa. Gấu cho tớ 4 Kính và 2 Hoa nhé. Thiếu thì ra Xưởng chế tạo làm thêm!', 'give', { kinh: 4, hoa: 2 }, { leaf: 50, inv: { kc: 1 } }],
    ['rua', 'Đảo Lửa còn một chiếc rương nóng hổi. Gấu đi thuyền tới mở giúp ta nhé!', 'chest', { idx: 2 }, { leaf: 55, inv: { kc: 1 } }],
    ['tho', 'Việc cuối cùng: xây Kho báu của làng để cất mọi thứ quý giá. Cả làng sẽ biết ơn Gấu mãi mãi!', 'bp', { id: 'khobau' }, { leaf: 120, inv: { kc: 2 } }],
  ];
  const BPN = id => (ISLAND.BP.find(b => b[0] === id) || [0, id, ''])[1];

  /* ====== công thức chế tạo ====== */
  const RECIPES = [
    [{ cat: 3 }, { kinh: 1 }, '🔥 Nung cát thành kính'], [{ dat: 2 }, { gach: 1 }, '🔥 Nung đất thành gạch'], [{ la: 3, go: 1 }, { hoa: 1 }, '🌸 Trồng hoa'],
    [{ go: 2, da: 2 }, { den: 1 }, '🏮 Làm đèn lồng'], [{ da: 4 }, { gach: 2 }, '🧱 Đẽo đá thành gạch'], [{ gach: 4, kinh: 1 }, { vang: 1 }, '🪙 Đúc vàng'],
    [{ vang: 4 }, { kc: 1 }, '💎 Ép kim cương'], [{ tuyet: 2 }, { nuoc: 1 }, '💧 Tuyết tan thành nước'], [{ nuoc: 2, cat: 1 }, { dat: 2 }, '🟫 Trộn đất'],
  ];

  /* ====== đảo phụ ====== */
  const ISLE = [['🌲', 'Đảo Rừng', 0x4caf50, ['go', 'la', 'hoa']], ['❄️', 'Đảo Tuyết', 0xffffff, ['tuyet', 'kinh', 'nuoc']], ['🌋', 'Đảo Lửa', 0x6d4c41, ['gach', 'da', 'vang']]];

  window.ISL3X.push(ctx => {
    const { T, scene, p, p0, s, view, S, pos, dlg, tools, islets, interact, frames } = ctx, B = k => new T.MeshLambertMaterial({ color: k });
    const box = (g, w, h, d, c, x, y, z) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), B(c)); m.position.set(x, y, z); m.castShadow = true; g.add(m); return m; };
    const close = () => { dlg.hidden = true; dlg.innerHTML = ''; ctx.pause(false); };
    const open = (html, bind) => {
      ctx.pause(true); dlg.hidden = false;
      dlg.innerHTML = `<div class="o3-qin"><div class="i3d-body">${html}</div><div class="actions"><button class="btn ghost sm" id="i3dx">Đóng</button></div></div>`;
      $('#i3dx').onclick = close; if (bind) bind(dlg);
    };
    const give = (qs, bam, inv) => {
      const q = IQ(p); void q; if (bam) p.bamboo += bam;
      Object.entries(inv || {}).forEach(([b, k]) => { if (k) s.inv[b] = (s.inv[b] || 0) + k; }); save(); ctx.bar();
    };
    /* hỏi một câu (lấy từ kho Phiêu lưu); cb(true/false) */
    const ask = (title, cb, ci = 3) => {
      const gen = window.OBBY && OBBY.makeQ(p0, ci), q = gen && gen();
      if (!q) { cb(true); return; }
      ctx.pause(true); dlg.hidden = false;
      dlg.innerHTML = `<div class="o3-qin"><div class="o3-qh">${title}</div><div class="card">${qBody(q)}</div>${answerView(q)}<div class="o3-fb" id="i3fb"></div></div>`;
      dlg.querySelectorAll('.ch').forEach(b => b.onclick = () => {
        const k = +b.dataset.i, ok = k === q.a; dlg.querySelectorAll('.ch').forEach((c, j) => { c.disabled = true; if (j === q.a) c.classList.add('ok'); else if (j === k) c.classList.add('no'); else c.classList.add('dim'); });
        ok ? SND.ok() : SND.no();
        $('#i3fb').innerHTML = `${ok ? `<b class="good">${pick(PRAISE)}</b>` : `<b class="bad">😵 Chưa đúng!</b> Đáp án: <u>${q.ch[q.a]}</u>. ${q.ex || ''}`}<div class="actions"><button class="btn" id="i3nx">Tiếp →</button></div>`;
        $('#i3nx').onclick = () => { dlg.hidden = true; cb(ok); };
      });
    };

    /* ================= quà từ anh chị em ================= */
    if (!view) {
      const iq = IQ(p);
      if (iq.gifts.length) {
        const gs = iq.gifts.splice(0); gs.forEach(g => { s.inv[g.b] = (s.inv[g.b] || 0) + 1; }); save();
        after(() => open(`<h3>📬 Quà từ anh chị em!</h3>${gs.map(g => `<p><b>${esc(g.from)}</b> gửi 1 khối ${nm(g.b)}: “${esc(g.msg)}”</p>`).join('')}`, () => ctx.bar()), 600);
      }
    } else {
      tools.insertAdjacentHTML('beforeend', '<button class="btn sm" id="i3g">🎁 Gửi quà</button>');
      $('#i3g').onclick = () => {
        const mine = ISLAND.I(p0), iq0 = IQ(p0), sent = iq0.giftDay[p.id] === today();
        const have = Object.keys(mine.inv).filter(b => mine.inv[b] > 0);
        open(`<h3>🎁 Gửi quà cho ${esc(p.name)}</h3>${sent ? '<p>Hôm nay con đã gửi quà cho bạn này rồi, mai gửi tiếp nhé!</p>' : !have.length ? '<p>Túi hết khối rồi, học bài để có khối gửi nhé!</p>' : `
          <p>Chọn 1 khối:</p><div class="i3-pick">${have.map(b => `<button class="btn sm ghost" data-b="${b}">${nm(b)} ×${mine.inv[b]}</button>`).join('')}</div>
          <p>Lời nhắn:</p><div class="i3-pick">${['Chúc bạn học giỏi!', 'Đảo của bạn đẹp quá!', 'Cùng cố lên nhé!'].map((m, i) => `<button class="btn sm ghost" data-m="${i}">${m}</button>`).join('')}</div>`}`, d => {
          let b = null, m = null; const MS = ['Chúc bạn học giỏi!', 'Đảo của bạn đẹp quá!', 'Cùng cố lên nhé!'];
          const go1 = () => { if (b && m != null) { mine.inv[b]--; IQ(p).gifts.push({ from: p0.name, b, msg: MS[m], d: today() }); iq0.giftDay[p.id] = today(); save(); SND.win(); toast(`🎁 Đã gửi quà cho ${p.name}!`); close(); } };
          d.querySelectorAll('[data-b]').forEach(x => x.onclick = () => { b = x.dataset.b; d.querySelectorAll('[data-b]').forEach(y => y.classList.toggle('ghost', y !== x)); go1(); });
          d.querySelectorAll('[data-m]').forEach(x => x.onclick = () => { m = +x.dataset.m; d.querySelectorAll('[data-m]').forEach(y => y.classList.toggle('ghost', y !== x)); go1(); });
        });
      };
      return; // đảo của bé khác: chỉ ngắm và gửi quà
    }
    const iq = IQ(p);

    /* ================= dân làng + nhiệm vụ ================= */
    const progOf = st => {
      const [, , type, par] = st;
      if (type === 'bp') return [s.done.includes(par.id) ? 1 : 0, 1, `Xây ${BPN(par.id)}`];
      if (type === 'give') { const tot = Object.values(par).reduce((a, b) => a + b, 0), have = Object.entries(par).reduce((a, [b, k]) => a + Math.min(k, s.inv[b] || 0), 0); return [have, tot, `Mang ${needTxt(par)}`]; }
      if (type === 'quiz') return [iq.prog.quiz || 0, par.need, `Trả lời đúng ${par.need}/${par.of} câu đố`];
      if (type === 'chest') return [iq.chest['ever' + par.idx] ? 1 : 0, 1, `Mở rương ở ${ISLE[par.idx][1]}`];
      if (type === 'harv') return [Math.min(par.n, iq.harv - (iq.prog.h0 || 0)), par.n, `Thu hoạch ${par.n} cây tre`];
      return [0, 1, ''];
    };
    const finish = st => {
      const [who, , type, par, rw] = st; if (type === 'give') Object.entries(par).forEach(([b, k]) => { s.inv[b] -= k; });
      give(null, rw.leaf, rw.inv); iq.q++; iq.prog = {}; iq.prog.h0 = iq.harv; save(); confetti(); SND.win();
      toast(`${VIL[who][0]} Xong nhiệm vụ! +${rw.leaf} lá tre${Object.entries(rw.inv).filter(x => x[1]).map(([b, k]) => ` · +${k} ${nm(b)}`).join('')}`); mark(); ctx.bpList();
    };
    function talk(who) {
      const st = STORY[iq.q];
      if (!st) return open(`<h3>${VIL[who][0]} ${VIL[who][1]}</h3><p>Nhờ có Gấu, đảo mình đẹp và yên bình lắm! Gấu là Trưởng đảo của cả làng. 🎉</p><p class="muted">Ghé thăm các đảo phụ ⛵ mỗi ngày để mở rương nhé.</p>`);
      if (st[0] !== who) return open(`<h3>${VIL[who][0]} ${VIL[who][1]}</h3><p>Chào Gấu! Tớ chưa có việc gì nhờ lúc này. Gấu thử hỏi <b>${VIL[st[0]][0]} ${VIL[st[0]][1]}</b> xem, bạn ấy đang cần giúp đó!</p>`);
      const [have, need, label] = progOf(st), ok = have >= need, type = st[2];
      open(`<h3>${VIL[who][0]} ${VIL[who][1]} <small>· Nhiệm vụ ${iq.q + 1}/${STORY.length}</small></h3><p>${st[1]}</p>
        <p class="i3d-req"><b>${label}</b> · ${type === 'give' ? `có ${have}/${need} khối` : `${have}/${need}`}</p><p class="muted">Thưởng: 🎋 ${st[4].leaf} lá tre${Object.entries(st[4].inv).filter(x => x[1]).map(([b, k]) => ` · ${k} ${nm(b)}`).join('')}</p>
        ${type === 'quiz' && !ok ? '<button class="btn" id="i3go">🧩 Bắt đầu câu đố</button>' : ''}${ok ? '<button class="btn" id="i3ok">✅ Hoàn thành!</button>' : ''}`, d => {
        const b1 = $('#i3ok'); if (b1) b1.onclick = () => { close(); finish(st); };
        const b2 = $('#i3go'); if (b2) b2.onclick = () => { iq.prog.quiz = 0; let asked = 0; const next = () => { if (asked >= st[3].of) { save(); return talkAfter(); } asked++; ask(`🧩 Câu đố ${asked}/${st[3].of}`, ok => { if (ok) iq.prog.quiz = (iq.prog.quiz || 0) + 1; next(); }, 2); }; const talkAfter = () => { dlg.hidden = true; talk(who); }; next(); };
      });
    }
    const mkVillager = (id, x, z, face) => {
      const [, , c1, c2] = VIL[id], g = new T.Group(); g.position.set(x, 0, z);
      box(g, .6, .6, .5, c1, 0, .6, 0); box(g, .55, .5, .5, c2, 0, 1.15, 0); box(g, .12, .12, .05, 0x212121, -.13, 1.2, -.26); box(g, .12, .12, .05, 0x212121, .13, 1.2, -.26);
      if (id === 'tho') { box(g, .14, .5, .1, c2, -.14, 1.6, 0); box(g, .14, .5, .1, c2, .14, 1.6, 0); }
      if (id === 'cao') { box(g, .16, .22, .1, c1, -.17, 1.5, 0); box(g, .16, .22, .1, c1, .17, 1.5, 0); box(g, .2, .2, .5, c1, 0, .5, .45); }
      if (id === 'rua') { box(g, .9, .35, .8, 0x2e7d32, 0, .95 - .3, .12); box(g, .2, .2, .2, c1, 0, .45, -.3); g.children[0].scale.set(1.4, .5, 1.3); }
      const mk = new T.Mesh(new T.BoxGeometry(.28, .28, .06), new T.MeshBasicMaterial({ color: 0xffd600 })); mk.position.set(0, 2.2, 0); g.add(mk);
      g.rotation.y = face; g.userData.ix = { reach: 7, tap: () => talk(id) }; g.userData.mk = mk; g.userData.id = id; scene.add(g); interact.push({ obj: g }); return g;
    };
    const n = ctx.n, V = [mkVillager('tho', -.5, n * .3, -Math.PI / 2), mkVillager('cao', n * .62, n + .5, 0), mkVillager('rua', n + .5, n * .66, Math.PI / 2)];
    function mark() { const cur = STORY[iq.q]; V.forEach(g => { g.userData.mk.visible = !!cur && cur[0] === g.userData.id; }); }
    mark();
    frames.push(dt => { V.forEach((g, i) => { g.position.y = Math.abs(Math.sin(S.t * 2 + i)) * .06; g.userData.mk.position.y = 2.2 + Math.sin(S.t * 3 + i) * .12; g.userData.mk.rotation.y += dt * 2; const dx = pos.x - g.position.x, dz = pos.z - g.position.z; if (Math.hypot(dx, dz) < 6) g.rotation.y = Math.atan2(dx, dz); }); });

    /* ================= đảo phụ, rương, thuyền ================= */
    const IS = islets.slice(0, 3);
    IS.forEach((it, i) => {
      const [ic, name, col, rw] = ISLE[i]; it.top.material.color.set(col); it.name = name; it.ic = ic;
      ctx.extraGround.push((x, z) => Math.abs(x - it.x) < it.sz / 2 && Math.abs(z - it.z) < it.sz / 2 ? it.y : null);
      const g = new T.Group(); g.position.set(it.x, it.y, it.z); box(g, .9, .5, .6, 0x8d6e63, 0, .25, 0); const lid = box(g, .9, .25, .6, 0xa1887f, 0, .62, 0); box(g, .12, .6, .64, 0xffca28, 0, .35, 0); box(g, .15, .15, .1, 0xffca28, 0, .45, -.33);
      g.userData.ix = { reach: 6, tap: () => chest(i) }; g.userData.lid = lid; scene.add(g); interact.push({ obj: g }); it.chest = g;
      if (i === 2) { const lava = new T.Mesh(new T.BoxGeometry(1.4, .2, 1.4), new T.MeshLambertMaterial({ color: 0xff3d00, emissive: 0xdd2c00 })); lava.position.set(it.x + 2, it.y + .1, it.z + 1.5); scene.add(lava); }
      if (i === 1) box(scene, 1.6, 1.4, 1.6, 0xeceff1, it.x - 2, it.y + .7, it.z - 1.5);
    });
    function chest(i) {
      const [ic, name, , rw] = ISLE[i], done = iq.chest[today() + i];
      if (done) return open(`<h3>${ic} Rương ${name}</h3><p>Hôm nay con đã mở rương này rồi. Mai quay lại nhé!</p>`);
      ask(`${ic} Rương ${name} bị khóa, trả lời đúng để mở!`, ok => {
        if (!ok) return open(`<h3>${ic} Rương chưa mở</h3><p>Chưa đúng rồi. Bấm vào rương để thử câu khác nhé!</p>`);
        iq.chest[today() + i] = 1; iq.chest['ever' + i] = 1; const leaf = ri(15, 30) + i * 5, b1 = pick(rw), b2 = pick(rw); give(null, leaf, { [b1]: 2, [b2]: (b2 === b1 ? 0 : 1) });
        confetti(); SND.win(); it_open(i); open(`<h3>${ic} Rương mở ra!</h3><p>🎋 +${leaf} lá tre · ${nm(b1)} × 2 · ${nm(b2)} × 1</p>`); mark();
      }, 2 + i);
    }
    const it_open = i => { IS[i].chest.userData.lid.rotation.x = -1; };
    IS.forEach((it, i) => { if (iq.chest[today() + i]) it_open(i); });
    tools.insertAdjacentHTML('beforeend', '<button class="btn sm" id="i3b">⛵ Đi thuyền</button><button class="btn sm" id="i3c">🛠️ Chế tạo</button><button class="btn sm" id="i3qs">📜 Nhiệm vụ</button>');
    $('#i3b').onclick = () => open(`<h3>⛵ Đi thuyền tới…</h3><div class="i3-pick"><button class="btn sm" data-d="h">🏝️ Đảo nhà</button>${IS.map((it, i) => `<button class="btn sm" data-d="${i}">${it.ic} ${it.name}${iq.chest[today() + i] ? ' ✅' : ' 🎁'}</button>`).join('')}</div><p class="muted">🎁 = còn rương chưa mở hôm nay.</p>`, d => d.querySelectorAll('[data-d]').forEach(b => b.onclick = () => {
      const k = b.dataset.d; close(); if (k === 'h') ctx.teleport(n / 2, 0, n / 2 + 2); else { const it = IS[+k]; ctx.teleport(it.x + 1.5, it.y, it.z + 2); }
      SND.tap(); toast('⛵ Gấu chèo thuyền tới nơi rồi!');
    }));

    /* ================= chế tạo ================= */
    $('#i3c').onclick = () => {
      const html = () => `<h3>🛠️ Xưởng chế tạo</h3><p class="muted">Đổi khối thừa thành khối con cần.</p>${RECIPES.map((r, i) => { const can = Object.entries(r[0]).every(([b, k]) => (s.inv[b] || 0) >= k);
        return `<div class="i3-rec ${can ? 'can' : ''}"><span>${r[2]}</span><small>${needTxt(r[0])} → <b>${needTxt(r[1])}</b></small><button class="btn sm ${can ? '' : 'ghost'}" data-r="${i}" ${can ? '' : 'disabled'}>Chế</button></div>`; }).join('')}`;
      const bind = d => d.querySelectorAll('[data-r]').forEach(b => b.onclick = () => {
        const r = RECIPES[+b.dataset.r]; Object.entries(r[0]).forEach(([k, q]) => { s.inv[k] -= q; }); Object.entries(r[1]).forEach(([k, q]) => { s.inv[k] = (s.inv[k] || 0) + q; });
        save(); SND.ok(); ctx.bar(); dlg.querySelector('.i3d-body').innerHTML = html(); bind(dlg);
      });
      open(html(), bind);
    };
    $("#i3qs").onclick = () => {
      const st = STORY[iq.q];
      open(`<h3>📜 Nhiệm vụ của dân làng</h3>${st ? `<p>${VIL[st[0]][0]} <b>${VIL[st[0]][1]}</b> đang nhờ: ${progOf(st)[2]} <b>(${progOf(st)[0]}/${progOf(st)[1]})</b></p><p class="muted">Đến gặp bạn ấy trên đảo (chạm vào nhân vật) để nhận và nộp việc.</p>` : '<p>🎉 Con đã hoàn thành cả ${STORY.length} nhiệm vụ, là Trưởng đảo rồi!</p>'}
        <div class="i3-steps">${STORY.map((x, i) => `<span class="${i < iq.q ? 'ok' : i === iq.q ? 'cur' : ''}">${i < iq.q ? '✅' : VIL[x[0]][0]}</span>`).join('')}</div>`);
    };

    /* ================= vườn tre ================= */
    const f = iq.farm; if (f.last !== today()) { if (dayDone(p) > 0) { f.plots = f.plots.map(x => x > 0 && x < 3 ? x + 1 : x); f.last = today(); save(); } }
    const plots = [];
    for (let i = 0; i < 4; i++) {
      const g = new T.Group(); g.position.set(n / 2 - 1.5 + i, 0, -.5); box(g, .86, .14, .86, 0x5d4037, 0, .07, 0);
      const crop = new T.Group(); g.add(crop); g.userData.ix = { reach: 6, tap: () => tend(i) }; scene.add(g); interact.push({ obj: g }); plots.push(crop);
    }
    const draw = () => plots.forEach((c, i) => {
      c.clear(); const st = f.plots[i]; if (!st) return;
      const h = [0, .35, .8, 1.3][st], col = st === 3 ? 0x2e7d32 : 0x66bb6a;
      [[-.2, -.2], [.2, -.2], [0, .2]].forEach(([x, z]) => { const m = box(c, .12, h, .12, col, x, .14 + h / 2, z); if (st === 3) box(c, .2, .1, .2, 0x81c784, x, .14 + h, z); });
    });
    function tend(i) {
      const st = f.plots[i];
      if (st === 0) { if (!(s.inv.la > 0)) return toast('Cần 1 khối Lá cây để làm hạt giống 🌱'); s.inv.la--; f.plots[i] = 1; SND.ok(); toast('🌱 Đã trồng tre! Học bài mỗi ngày để cây lớn nhé'); }
      else if (st === 3) { f.plots[i] = 0; iq.harv++; const lv = ri(6, 10); p.bamboo += lv; s.inv.la = (s.inv.la || 0) + 1; SND.win(); toast(`🎋 Thu hoạch tre! +${lv} lá tre, +1 Lá cây`); mark(); }
      else return toast(`🌿 Cây đang lớn (bậc ${st}/3). Mỗi ngày học bài, cây lớn thêm 1 bậc!`);
      save(); draw(); ctx.bar();
    }
    draw();
  });
})();
