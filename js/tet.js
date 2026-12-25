/* PandaSchool – TẾT CỦA GẤU (26/12): tự mở trong mùa Tết (15/1 – 25/2, FUN.SEASONS). Học bài thì cây mai nở hoa, đủ hoa thì được mở bao lì xì.
   Mỗi ngày có một lượt Đố vui ngày Tết 5 câu (tự soạn). Không cho vé chơi. Dữ liệu: p.tet = {y, b: số hoa, d: ngày, n: hoa trong ngày, got: [mốc], qz: ngày đố}.
   Thử ngoài mùa: TET.force = true. Nạp sau nha.js. */
'use strict';
window.TET = (() => {
  const API = { force: false }, DAY = 8;
  // [số hoa, quà]: l lá tre, k khối đảo [mã, số], s sticker Tết thứ mấy, w đồ mặc
  const LX = [[4, { l: 20 }], [10, { s: 0, k: ['mai', 2] }], [18, { l: 40 }], [28, { s: 5, k: ['phao', 2] }], [40, { w: 't9', l: 30 }], [54, { s: 7, k: ['mai', 4] }], [70, { l: 100 }], [90, { s: 3, l: 88, k: ['kc', 3] }]];
  const QUIZ = `Loại bánh nào thường có trong mâm cỗ Tết ở miền Bắc?|bánh chưng|bánh mì|bánh trung thu|bánh sinh nhật # Bánh chưng gói bằng lá dong, có gạo nếp, đậu xanh, thịt lợn.
Bánh tét, món bánh Tết quen thuộc ở miền Nam, có dạng gì?|hình trụ dài|hình vuông|hình tròn dẹt|hình tam giác # Bánh tét gói bằng lá chuối, cắt ra thành từng khoanh tròn.
Bánh chưng thường được gói bằng lá gì?|lá dong|lá bàng|lá phượng|lá sen # Lá dong to, dai, làm bánh có màu xanh đẹp.
Loài hoa nào hay được bày ngày Tết ở miền Nam?|hoa mai vàng|hoa phượng|hoa sen|hoa sữa # Hoa mai vàng nở đúng dịp Tết khi trời ấm.
Loài hoa nào hay được bày ngày Tết ở miền Bắc?|hoa đào|hoa phượng|hoa bằng lăng|hoa súng # Hoa đào hợp với tiết trời se lạnh của miền Bắc.
Bao lì xì thường có màu gì?|màu đỏ|màu đen|màu xám|màu trắng # Màu đỏ tượng trưng cho may mắn.
Người lớn lì xì trẻ em đầu năm để làm gì?|chúc trẻ mạnh khỏe, may mắn|trả tiền công|mua lại đồ chơi|phạt trẻ # Lì xì quan trọng ở lời chúc, không phải ở số tiền.
Khi được lì xì, con nên làm gì?|nhận bằng hai tay và nói lời cảm ơn|mở ra đếm ngay trước mặt khách|đòi thêm|bỏ chạy # Lễ phép thì ai cũng quý.
Đêm cuối cùng của năm cũ gọi là:|đêm giao thừa|đêm trung thu|đêm Giáng sinh|đêm hội đền Hùng # Giao thừa là lúc năm cũ chuyển sang năm mới.
Ngày 23 tháng Chạp, nhiều gia đình cúng tiễn ai về trời?|ông Công, ông Táo|chú Cuội|Thánh Gióng|ông Bụt # Theo tục lệ, ông Táo báo cáo chuyện trong nhà với Ngọc Hoàng.
Theo tục lệ, ông Táo cưỡi con gì về trời?|cá chép|con trâu|con rùa|con mèo # Vì vậy nhiều nhà thả cá chép ngày 23 tháng Chạp.
Người đầu tiên đến nhà trong năm mới được gọi là người:|xông đất|hái lộc|giữ cửa|múa lân # Gia chủ mong người xông đất mang may mắn đến.
Trong truyện “Bánh chưng, bánh giầy”, ai là người làm ra hai loại bánh?|Lang Liêu|Thạch Sanh|Mai An Tiêm|Sơn Tinh # Lang Liêu là con vua Hùng, dâng bánh lên vua cha.
Theo truyện cổ, bánh chưng tượng trưng cho gì?|đất|trời|biển|mặt trăng # Bánh chưng vuông tượng trưng cho đất, bánh giầy tròn tượng trưng cho trời.
Cây nêu ngày Tết thường làm bằng cây gì?|cây tre|cây cau|cây chuối|cây thông # Theo tục xưa, cây nêu dựng trước sân để xua điều xấu.
Mâm ngũ quả có mấy loại quả?|năm loại|ba loại|bảy loại|mười loại # “Ngũ” nghĩa là năm.
Tết Nguyên đán tính theo lịch nào?|âm lịch|dương lịch|lịch học|lịch thi đấu # Vì vậy ngày Tết theo dương lịch mỗi năm mỗi khác.
Mồng Một Tết là ngày thứ mấy của năm mới âm lịch?|ngày đầu tiên|ngày thứ ba|ngày cuối cùng|ngày thứ mười # “Mồng Một” là ngày 1 của tháng Giêng.
Câu nào điền đúng: “Mồng Một Tết cha, mồng Hai Tết mẹ, mồng Ba Tết …”?|thầy|bạn|em|làng # Câu này nhắc ta nhớ ơn cha mẹ, thầy cô.
Tháng đầu tiên của năm âm lịch gọi là tháng gì?|tháng Giêng|tháng Chạp|tháng Mười|tháng Tư # Tháng cuối năm gọi là tháng Chạp.
Lời chúc nào hợp để chúc ông bà?|Cháu chúc ông bà sống lâu, mạnh khỏe.|Chúc ông bà học giỏi, chăm ngoan.|Chúc ông bà mau lớn.|Chúc ông bà thi tốt. # Người lớn tuổi thường được chúc sức khỏe, sống lâu.
Trò chơi dân gian nào hay có ở hội xuân?|kéo co, đu quay|trò chơi điện tử|bóng bầu dục|trượt tuyết # Hội xuân còn có đấu vật, chọi gà, cờ người.
Múa lân ngày Tết thường đi kèm tiếng gì?|tiếng trống|tiếng đàn pi-a-nô|tiếng còi tàu|tiếng chuông điện thoại # Tiếng trống rộn ràng làm không khí thêm vui.
Trong 12 con giáp của Việt Nam có con nào?|con mèo|con sư tử|con voi|con gấu trúc # Con mèo ứng với năm Mão.
Con giáp đầu tiên trong 12 con giáp là con gì?|con chuột|con trâu|con hổ|con lợn # Tí (chuột) đứng đầu, Hợi (lợn) đứng cuối.
Con giáp đứng cuối cùng trong 12 con giáp là con gì?|con lợn|con chó|con gà|con chuột # Đó là năm Hợi.
Trước Tết, cả nhà thường cùng nhau làm gì?|dọn dẹp, trang trí nhà cửa|sơn lại trường học|thu hoạch dưa hấu|đi tắm biển # Nhà sạch đẹp để đón năm mới.
Món nào hay ăn kèm bánh chưng?|dưa hành|kem|khoai tây chiên|sữa chua # “Thịt mỡ, dưa hành, câu đối đỏ”.
Đi chùa, đi hội đầu năm, ta nên làm gì?|ăn mặc gọn gàng, không bẻ cành cây|chen lấn, xô đẩy|nói to, cười đùa ầm ĩ|vứt rác ra đường # Giữ nơi công cộng sạch đẹp, văn minh.
Vì sao không nên tự đốt pháo nổ?|vì nguy hiểm và pháp luật cấm|vì pháo quá đẹp|vì pháo không kêu|vì trời lạnh # Pháo nổ có thể gây bỏng, mất tay, cháy nhà.
Hai câu văn viết song song, dán hai bên cửa ngày Tết gọi là:|câu đối|câu đố|câu hỏi|câu cảm # Xưa hay viết câu đối bằng mực tàu trên giấy đỏ.
Ngày Tết, ông đồ thường làm gì?|viết chữ đẹp tặng, bán cho mọi người|bán cá|chữa răng|lái đò # Xin chữ đầu năm là nét đẹp của người Việt.
Có 5 bao lì xì, mỗi bao 20.000 đồng. Tất cả có bao nhiêu tiền?|100.000 đồng|25.000 đồng|50.000 đồng|200.000 đồng # 20.000 × 5 = 100.000.
Nồi bánh chưng luộc từ 8 giờ tối đến 6 giờ sáng hôm sau. Nồi bánh luộc trong mấy giờ?|10 giờ|14 giờ|2 giờ|12 giờ # Từ 8 giờ tối đến 12 giờ đêm là 4 giờ, thêm 6 giờ nữa là 10 giờ.
“Happy New Year!” nghĩa là gì?|Chúc mừng năm mới!|Chúc mừng sinh nhật!|Chúc ngủ ngon!|Tạm biệt! # New Year = năm mới.
“lucky money” trong tiếng Anh nghĩa là gì?|tiền lì xì|tiền lẻ|tiền học|tiền thừa # lucky = may mắn, money = tiền.
“peach blossom” là hoa gì?|hoa đào|hoa mai|hoa hồng|hoa cúc # peach = quả đào, blossom = hoa (trên cây).
Từ nào viết đúng chính tả?|giao thừa|dao thừa|rao thừa|giao thùa # “giao” nghĩa là chuyển tiếp giữa năm cũ và năm mới.
Từ nào viết đúng chính tả?|bánh giầy|bánh rầy|bánh zầy|bánh giằy # Bánh giầy làm bằng xôi giã mịn, màu trắng.
Tết Nguyên tiêu là ngày rằm tháng nào?|tháng Giêng|tháng Bảy|tháng Tám|tháng Chạp # Rằm tháng Tám là Tết Trung thu.`.split('\n').map(l => { const [a, ex] = l.split(' # '), P = a.split('|'); return [P[0], P[1], P.slice(2), ex]; });
  const on = () => API.force || (window.FUN && FUN.curSeason() || {}).id === 'tet';
  const D = p => { const y = new Date().getFullYear(), t = todayStr(); if (!p.tet || p.tet.y !== y) p.tet = { y, b: 0, d: t, n: 0, got: [] }; if (p.tet.d !== t) { p.tet.d = t; p.tet.n = 0; } return p.tet; };
  const bloom = (p, k) => { const t = D(p), a = Math.min(k, DAY - t.n); if (a <= 0) return 0; t.b += a; t.n += a; return a; };
  const ready = p => { const t = D(p); return LX.filter(([n], i) => t.b >= n && !t.got.includes(i)).length; };
  const oldGive = giveRewards;
  giveRewards = function (p, r, total, kind) {
    const out = oldGive(p, r, total, kind); if (!on() || kind === 'game' || kind === 'arena') return out;
    const x = total ? r / total : 0, a = x >= .5 ? bloom(p, x >= .8 ? 2 : 1) : 0; if (a) { out.push(`🌼 Cây mai nở thêm ${a} bông`); save(); } return out;
  };
  const base = () => FUN.SEASONS.find(s => s.id === 'tet').base;
  const gift = ([, g]) => [g.l ? `🎋 ${g.l} lá tre` : '', g.s != null ? `Sticker ${STICKERS[base() + g.s][0]} ${STICKERS[base() + g.s][1]}` : '', g.k && window.ISLAND ? `🧱 ${g.k[1]} khối ${ISLAND.BL[g.k[0]][0]}` : '', g.w ? '🧧 Bao lì xì cho Gấu cầm' : ''].filter(Boolean);
  function open(p, i) {
    const t = D(p), x = LX[i]; if (!x || t.b < x[0] || t.got.includes(i)) return null; t.got.push(i); const g = x[1];
    if (g.l) p.bamboo += g.l; if (g.s != null && !p.stickers.includes(base() + g.s)) p.stickers.push(base() + g.s);
    if (g.k && window.ISLAND) { const I = ISLAND.I(p); I.inv[g.k[0]] = (I.inv[g.k[0]] || 0) + g.k[1]; } if (g.w && window.WARD_GIVE) WARD_GIVE(p, g.w);
    save(); return gift(x);
  }
  /* cây mai: các chỗ nở hoa cố định trên cành */
  const BR = [[150, 200, 150, 120], [150, 160, 80, 110], [150, 145, 225, 95], [150, 120, 120, 45], [150, 120, 190, 40], [80, 110, 40, 100], [80, 110, 70, 55], [225, 95, 265, 90], [225, 95, 240, 45]];
  const SPOT = (() => { const L = []; let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; while (L.length < 90) { const [a, b, c, d] = BR[1 + Math.floor(r() * 8)], k = .15 + r() * .95; L.push([a + (c - a) * k + (r() - .5) * 26, b + (d - b) * k + (r() - .5) * 24, r() * 72]); } return L; })();
  const flower = ([x, y, a], bud) => bud ? `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2.2" fill="#9ccc65"/>` : `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(0)})">${[0, 72, 144, 216, 288].map(k => `<ellipse cx="0" cy="-4.4" rx="3.3" ry="4.2" fill="#ffd600" stroke="#f9a825" stroke-width=".5" transform="rotate(${k})"/>`).join('')}<circle r="1.9" fill="#ef6c00"/></g>`;
  const tree = b => `<svg class="tt-tree" viewBox="0 0 300 250" role="img" aria-label="Cây mai có ${b} bông hoa">${BR.map(([a, c, d, e], i) => `<line x1="${a}" y1="${c}" x2="${d}" y2="${e}" stroke="#795548" stroke-width="${i ? i < 5 ? 6 : 4 : 11}" stroke-linecap="round"/>`).join('')}${SPOT.map((s, i) => i < b ? '' : i < b + 24 ? flower(s, 1) : '').join('')}${SPOT.slice(0, b).map(s => flower(s)).join('')}<path d="M105 200h90l-12 42h-66z" fill="#e53935"/><path d="M100 194h100v12H100z" fill="#c62828"/><text x="150" y="229" text-anchor="middle" font-size="17" font-weight="800" fill="#ffd54f">Phúc</text></svg>`;
  SCREENS.tet = v => {
    const p = me(), t = D(p), nx = LX.find(x => t.b < x[0]), did = t.qz === todayStr();
    v.innerHTML = `${topbar('🧧 Tết của Gấu')}<div class="card tt-card">${tree(t.b)}<h2>${t.b} bông mai</h2><p>Học một lượt đạt từ 5 điểm: cây nở 1 bông. Đạt từ 8 điểm: nở 2 bông. Hôm nay đã nở <b>${t.n}/${DAY}</b> bông.</p>${nx ? `<p>Còn <b>${nx[0] - t.b} bông</b> nữa là mở được bao lì xì tiếp theo.</p>` : '<p><b>Cây mai đã nở rực rỡ, con mở được hết lì xì rồi!</b></p>'}
      <div class="actions"><button class="btn" id="ttQ" ${did ? 'disabled' : ''}>${did ? '✅ Hôm nay đã đố vui' : '🎉 Đố vui ngày Tết (5 câu)'}</button></div></div>
      <div class="card"><h3>🧧 Bao lì xì</h3><div class="tt-lx">${LX.map((x, i) => { const g = t.got.includes(i), ok = t.b >= x[0]; return `<button data-i="${i}" class="${g ? 'got' : ok ? 'ok' : ''}" ${ok && !g ? '' : 'disabled'}><span>${g ? '💌' : '🧧'}</span><b>${g ? 'Đã mở' : ok ? 'Mở ngay!' : `${x[0]} bông`}</b>${g ? `<small>${gift(x).join('<br>')}</small>` : ''}</button>`; }).join('')}</div></div>`;
    v.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { const o = open(p, +b.dataset.i); if (!o) return; confetti(80); SND.win(); toast('🧧 ' + o.join(' · ')); go('tet'); });
    $('#ttQ').onclick = () => { if (!did) quiz(v, p); };
  };
  function quiz(v, p) {
    const L = sample(QUIZ, 5); let i = 0, r = 0;
    const ask = () => {
      const x = L[i], q = Q(x[0], x[1], x[2], x[3]);
      v.innerHTML = `<div class="qtop"><button class="round" id="ttX" aria-label="Thoát">✕</button><div class="pbar"><i style="width:${i * 20}%"></i></div><div class="cnt">${i + 1}/5</div></div><div class="card">${qBody(q)}</div>${answerView(q)}`;
      $('#ttX').onclick = () => go('tet');
      v.querySelectorAll('.ch').forEach(b => b.onclick = () => {
        const ok = +b.dataset.i === q.a, fb = $('#fb'); v.querySelectorAll('.ch').forEach((c, k) => { c.disabled = true; c.classList.add(k === q.a ? 'ok' : c === b ? 'no' : 'dim'); });
        if (ok) { r++; SND.ok(); } else SND.no(); i++; fb.className = 'feedback show ' + (ok ? 'good' : 'bad');
        fb.innerHTML = `<div class="in"><div class="msg"><b>${ok ? pick(PRAISE) : 'Chưa đúng!'}</b><span>${ok ? '' : `Đáp án đúng: <u>${q.ch[q.a]}</u>. `}${q.ex}</span></div><button class="btn ${ok ? '' : 'red'}" id="goOn">${i < 5 ? 'Tiếp →' : 'Xong'}</button></div>`;
        $('#goOn').onclick = () => { fb.className = 'feedback'; if (i < 5) return ask(); D(p).qz = todayStr(); const a = bloom(p, r >= 4 ? 2 : 1); save(); if (r >= 4) confetti(50); toast(`Đúng ${r}/5 câu. ${a ? `🌼 Cây mai nở thêm ${a} bông!` : 'Hôm nay cây đã nở đủ hoa.'}`); go('tet'); };
      });
    };
    ask();
  }
  const oldHome = SCREENS.home;
  SCREENS.home = (v, A) => {
    oldHome(v, A); const p = me(), at = v.querySelector('section.hero'); if (!p || !at || !on()) return; const t = D(p), n = ready(p);
    at.insertAdjacentHTML('afterend', `<button class="os-card tt-home" id="ttGo"><span class="os-ic">🧧</span><span><b>Tết của Gấu: ${t.b} bông mai</b><small>${n ? `Có ${n} bao lì xì đang chờ con mở!` : t.qz === todayStr() ? 'Học bài để cây mai nở hoa, đủ hoa thì được lì xì.' : 'Hôm nay có đố vui ngày Tết. Học bài thì cây mai nở hoa.'}</small></span><i>${n ? 'Mở ▶' : 'Xem ▶'}</i></button>`);
    $('#ttGo').onclick = () => { SND.tap(); go('tet'); };
  };
  const mix = (a, b) => { if (!a || !b) return a || b; if (a.y !== b.y) return a.y > b.y ? a : b; const r = Object.assign({}, a.b >= b.b ? a : b); r.got = [...new Set([...a.got, ...b.got])]; r.qz = [a.qz || '', b.qz || ''].sort()[1] || undefined; if (!r.qz) delete r.qz; return r; };
  return Object.assign(API, { LX, QUIZ, D, on, open, bloom, ready, tree, mix, gift });
})();
