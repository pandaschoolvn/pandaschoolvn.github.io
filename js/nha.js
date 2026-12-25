/* PandaSchool – MỤC TIÊU TUẦN CẢ NHÀ (26/12): các bé cùng góp câu đúng khi học, đủ mốc thì mỗi bé mở một hộp quà.
   Số câu lấy từ thống kê học (TK, p.tk.d), không tính trò chơi. Mỗi bé chỉ được tính tối đa 1,25 lần phần của mình, nên phải cùng góp mới đủ.
   Bé tính là "đang học" khi có học trong 14 ngày gần đây. Dữ liệu: p.fam = {w: thứ Hai của tuần, got: [mốc đã nhận]}. Nạp sau onthi.js.
   Cũng ở đây: chỉnh độ khó khu vui chơi ở Góc phụ huynh (p.df = -1 dễ, 0 vừa, 1 khó; adventure.js và obby3d.js đọc). */
'use strict';
window.NHA = (() => {
  // [câu đúng mỗi bé, tên, hình, lá tre, khối kim cương]
  const STEP = [[80, 'Hộp quà gỗ', '🎁', 30, 0], [160, 'Hộp quà bạc', '🥈', 60, 1], [280, 'Hộp quà vàng', '🏆', 120, 3]], CAP = 1.25;
  const week = () => TK.monday(todayStr());
  const right = (p, from, n) => { const D = (p.tk && p.tk.d) || {}, end = TK.addD(from, n); let s = 0; for (const d in D) if (d >= from && d < end) for (const k in D[d]) s += D[d][k][0] || 0; return Math.floor(s); };
  const kids = () => { const from = TK.addD(todayStr(), -13), L = DB.profiles.filter(p => p === me() || right(p, from, 14) > 0); return L.length ? L : DB.profiles; };
  function state() {
    const L = kids(), w = week(), R = L.map(p => ({ p, n: right(p, w, 7) }));
    return { L: R, steps: STEP.map(([per, name, ic, leaf, kc]) => { const need = per * L.length, have = R.reduce((s, x) => s + Math.min(x.n, Math.floor(per * CAP)), 0); return { per, name, ic, leaf, kc, need, have: Math.min(have, need), ok: have >= need }; }) };
  }
  const F = p => { const w = week(); if (!p.fam || p.fam.w !== w) p.fam = { w, got: [] }; return p.fam; };
  const ready = p => { const got = p.fam && p.fam.w === week() ? p.fam.got : []; return state().steps.filter((s, i) => s.ok && !got.includes(i)).length; };
  function take(p, i) {
    const s = state().steps[i], f = F(p); if (!s || !s.ok || f.got.includes(i)) return null;
    f.got.push(i); p.bamboo += s.leaf; const out = [`🎋 +${s.leaf} lá tre`];
    if (s.kc && window.ISLAND) { const I = ISLAND.I(p); I.inv.kc = (I.inv.kc || 0) + s.kc; out.push(`💎 +${s.kc} khối kim cương`); }
    save(); return out;
  }
  SCREENS.nha = v => {
    const p = me(), S = state(), got = F(p).got, left = 7 - Math.round((new Date(todayStr()) - new Date(week())) / 864e5), many = S.L.length > 1;
    v.innerHTML = `${topbar('🏡 Mục tiêu tuần cả nhà')}
      <div class="card"><p>${many ? `${S.L.length} bạn cùng góp <b>câu trả lời đúng</b> khi học bài. Đủ mốc thì <b>mỗi bạn</b> được mở một hộp quà.` : 'Mỗi câu trả lời đúng khi học bài góp vào mục tiêu của tuần. Đủ mốc thì được mở hộp quà.'} Còn <b>${left} ngày</b> trong tuần này.</p>
      ${S.L.map(x => `<div class="rk ${x.p === p ? 'me' : ''}"><div class="rk-who"><b>${esc(x.p.name)}</b><small>Lớp ${x.p.grade}</small></div><div class="pbar"><i style="width:${Math.min(100, x.n / STEP[2][0] * 100)}%"></i></div><b>${x.n} câu đúng</b></div>`).join('')}</div>
      ${S.steps.map((s, i) => `<div class="card nh-s ${s.ok ? 'ok' : ''}"><span class="nh-ic">${got.includes(i) ? '✅' : s.ic}</span><div><b>${s.name}</b><div class="pbar"><i style="width:${s.have / s.need * 100}%"></i></div><small>${s.have}/${s.need} câu · Quà: 🎋 ${s.leaf} lá tre${s.kc ? `, 💎 ${s.kc} khối kim cương` : ''}</small></div>${got.includes(i) ? '<small>Đã nhận</small>' : `<button class="btn sm" data-i="${i}" ${s.ok ? '' : 'disabled'}>${s.ok ? 'Mở quà' : 'Chưa đủ'}</button>`}</div>`).join('')}
      ${many ? `<p class="muted center">Mỗi bạn được tính nhiều nhất ${STEP.map(s => fmt(s[0] * CAP)).join(' / ')} câu cho ba mốc, nên các bạn phải cùng học thì mới đủ.</p>` : ''}`;
    v.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { const o = take(p, +b.dataset.i); if (!o) return; confetti(70); SND.win(); toast(o.join(' · ')); go('nha'); });
  };
  const oldHome = SCREENS.home;
  SCREENS.home = (v, A) => {
    oldHome(v, A); const p = me(), at = v.querySelector('section.hero'); if (!p || !at) return;
    const S = state(), n = ready(p), nx = S.steps.find(s => !s.ok);
    at.insertAdjacentHTML('afterend', `<button class="os-card nh-card" id="nhGo"><span class="os-ic">🏡</span><span><b>Mục tiêu tuần cả nhà</b><small>${n ? `Có ${n} hộp quà đang chờ con mở!` : nx ? `${nx.have}/${nx.need} câu đúng để mở ${nx.name.toLowerCase()}.` : 'Cả nhà đã đạt đủ ba mốc tuần này!'}</small></span><i>${n ? 'Mở quà ▶' : 'Xem ▶'}</i></button>`);
    $('#nhGo').onclick = () => { SND.tap(); go('nha'); };
  };
  const oldParent = SCREENS.parent;
  SCREENS.parent = (v, A) => {
    oldParent(v, A); const p = me(), at = A.ok && $('#timer'); if (!at) return;
    at.closest('label').insertAdjacentHTML('afterend', `<label class="row">Độ khó Phiêu lưu, Tháp, Vượt chướng ngại: <select id="dfSel">${[[-1, 'Dễ'], [0, 'Vừa'], [1, 'Khó']].map(([k, n]) => `<option value="${k}" ${(p.df || 0) === k ? 'selected' : ''}>${n}</option>`).join('')}</select></label>`);
    $('#dfSel').onchange = e => { p.df = +e.target.value; save(); toast('Đã đổi độ khó cho ' + p.name); };
  };
  return { STEP, state, take, ready, kids };
})();
