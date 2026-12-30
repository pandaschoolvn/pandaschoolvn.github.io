/* PandaSchool – TRANG CHỦ 3 KHU: 📚 Khu học tập · 🎪 Khu vui chơi · 🐼 Nhà của Gấu. Bé bấm khu nào thì chỉ hiện các nhà của khu đó.
   LUẬT MỞ KHU VUI CHƠI (30/12, user dặn; thay luật 5 nhiệm vụ + 1 đề khó ngày 19/12):
   - Mỗi ngày làm ít nhất 3 đề đạt từ 5/10: 1 Toán, 1 Tiếng Việt (Ngữ văn), 1 Tiếng Anh, trong đó có ít nhất 1 đề khó → mở 60 phút.
   - Hết giờ thì khóa; làm thêm 1 đề (sau khi hết giờ) → mở 30 phút. Cứ thế lặp lại trong ngày.
   - "Đề" = đề ở Phòng thi, đề Nâng cao, một vòng Luyện thi, thi thử. Bài học thường không tính. "Đề khó" = Luyện thi vòng 8–10 hoặc thi thử cấp tỉnh.
   - Giờ chỉ trôi khi bé đang ở trang vui chơi và màn hình đang mở. Mỗi lượt chơi vẫn tốn 1 vé 🎟️.
   p.vui = { d: ngày, toan, tv, en: số đề đạt, n: tổng số đề, hard, open: số lần đã mở, u: giây đã chơi trong lần mở này, lim: giây được chơi }.
   Nạp sau wardrobe.js. */
'use strict';
(() => {
  // [mã, biểu tượng, tên, màu, các trang thuộc khu]
  const ZONES = [
    ['learn', '📚', 'Khu học tập', '#43a047', ['map', 'exams', 'luyenthi', 'handbook', 'worksheet', 'advanced', 'thuchanh', 'python']],
    ['play', '🎪', 'Khu vui chơi', '#fb8c00', ['adventure', 'obby', 'mine', 'island', 'arena', 'games']],
    ['bear', '🐼', 'Nhà của Gấu', '#8d6e63', ['pandahome', 'wardrobe', 'stickers', 'hero']],
  ];
  const PLAY_SCREENS = ['adventure', 'advfight', 'towerroom', 'obby', 'obrun', 'mine', 'island', 'games', 'game', 'arena', 'fight'];
  const FIRST = 60 * 60, NEXT = 30 * 60, SUBJ = [['toan', '🔢', 'Toán'], ['tv', '📖', 'Tiếng Việt'], ['en', '🔤', 'Tiếng Anh']];
  const fresh = () => ({ d: todayStr(), toan: 0, tv: 0, en: 0, n: 0, hard: 0, open: 0, u: 0, lim: 0 });
  const V = p => p.vui && p.vui.d === todayStr() ? p.vui : (p.vui = fresh());
  const ready = p => { const v = V(p); return v.toan > 0 && v.tv > 0 && v.en > 0 && v.hard > 0; };
  const left = p => { const v = V(p); return v.open ? Math.max(0, v.lim - v.u) : 0; };
  const learned = p => DB.freePlay || left(p) > 0;
  const mm = s => s >= 60 ? Math.ceil(s / 60) + ' phút' : Math.ceil(s) + ' giây';
  const subjName = (p, k) => k === 'tv' && p.grade > 5 ? 'Ngữ văn' : SUBJ.find(x => x[0] === k)[2];
  /** ghi một đề đạt từ 5/10; trả về dòng báo cho bé */
  function addDe(p, s, hard) {
    const v = V(p), k = s === 'van' ? 'tv' : s; v.n++; if (k in v && ['toan', 'tv', 'en'].includes(k)) v[k]++; if (hard) v.hard++;
    if (!v.open) {
      if (ready(p)) { v.open = 1; v.u = 0; v.lim = FIRST; return `🎪 Đủ đề rồi! Khu vui chơi mở ${FIRST / 60} phút`; }
      const need = [...SUBJ.filter(x => !v[x[0]]).map(x => '1 đề ' + subjName(p, x[0])), ...(v.hard ? [] : ['1 đề khó'])]; return `📝 Đã tính 1 đề. Để mở khu vui chơi còn cần: ${need.join(', ')}`;
    }
    if (v.u >= v.lim) { v.open++; v.u = 0; v.lim = NEXT; return `🎪 Khu vui chơi mở thêm ${NEXT / 60} phút`; }
    return `📝 Đã tính 1 đề. Giờ chơi còn ${mm(left(p))}`;
  }
  const oldGive = giveRewards;
  giveRewards = function (p, right, total, kind) {
    const out = oldGive(p, right, total, kind), A = ROUTE.args || {}, pct = total ? right / total : 0, lt = ROUTE.name === 'ltround';
    if (!A.s || !(lt || (ROUTE.name === 'quiz' && kind === 'exam'))) return out;
    if (pct < .5) { out.push('📝 Dưới 5 điểm nên chưa tính là một đề'); return out; }
    const hard = (lt && A.r >= 8) || /^lt\|.*\|tinh$/.test(A.key || '');
    out.push(addDe(p, A.s, hard)); if (window.NK) NK.mark(hard); save(); return out;
  };
  const checklist = p => { const v = V(p), li = (ok, t) => `<li class="${ok ? 'ok' : ''}">${ok ? '✅' : '⬜'} ${t}</li>`;
    return v.open ? `<ul class="play-need">${li(false, '<b>Làm thêm 1 đề</b> (môn nào cũng được, đạt từ 5/10) → mở thêm ' + NEXT / 60 + ' phút')}</ul>`
      : `<ul class="play-need">${SUBJ.map(x => li(v[x[0]], `<b>1 đề ${subjName(p, x[0])}</b>`)).join('')}${li(v.hard, 'Trong đó có <b>ít nhất 1 đề khó</b>: Luyện thi vòng 8–10 hoặc thi thử cấp tỉnh')}</ul><p class="muted">Mỗi đề phải đạt từ 5/10. Đề ở Phòng thi, Luyện thi, Nâng cao đều được tính. Xong thì khu vui chơi mở ${FIRST / 60} phút.</p>`; };
  /** một câu cho bố mẹ */
  const status = p => { if (DB.freePlay) return 'Bố mẹ đang cho chơi tự do, không khóa và không tính giờ.'; const v = V(p), miss = [...SUBJ.filter(x => !v[x[0]]).map(x => 'đề ' + subjName(p, x[0])), ...(v.hard ? [] : ['đề khó'])];
    return `Khu vui chơi: đã làm ${v.n} đề đạt từ 5 điểm. ` + (!v.open ? `Chưa mở, còn thiếu ${miss.join(', ')}.` : left(p) ? `Đang mở lần ${v.open}, còn ${mm(left(p))}.` : `Đã mở ${v.open} lần, hết giờ. Làm thêm 1 đề thì mở ${NEXT / 60} phút.`); };
  const zoneOf = go => (ZONES.find(z => z[4].includes(go)) || ZONES[0])[0];
  let ZONE = 'learn';

  const oldHome = SCREENS.home;
  SCREENS.home = (v, A) => {
    oldHome(v, A);
    const p = me(); if (!p) return;
    const vil = v.querySelector('.village'); if (!vil) return;
    const houses = [...vil.querySelectorAll(':scope > .house')], ok = learned(p), v1 = V(p), d = dayDone(p);
    const sub = { learn: `Hôm nay ${d}/${DAILY_GOAL} lượt học`, play: DB.freePlay ? 'Chơi tự do' : ok ? `⏱️ Còn ${mm(left(p))} · 🎟️ ${p.tickets} vé` : v1.open ? '🔒 Hết giờ · làm thêm 1 đề' : `🔒 Đã có ${SUBJ.filter(x => v1[x[0]]).length}/3 môn · Đề khó ${v1.hard ? 1 : 0}/1`, bear: 'Trang trí, tủ đồ, huy hiệu' };
    const anchor = v.querySelector('section.hero') || vil;
    anchor.insertAdjacentHTML(anchor === vil ? 'beforebegin' : 'afterend', `<div class="zones">${ZONES.map(([id, ic, name, c]) =>
      `<button class="zone" data-z="${id}" style="--c:${c}"><span class="z-ic">${id === 'play' && !ok ? '🔒' : ic}</span><b>${name}</b><small>${sub[id]}</small></button>`).join('')}</div>
`);
    vil.insertAdjacentHTML('beforebegin', '<div class="zone-note" id="zoneNote"></div>');
    const note = $('#zoneNote'), zbar = v.querySelector('.zones');
    if (zbar && zbar.nextElementSibling !== note) zbar.after(note, vil); // các nhà nằm ngay dưới thanh chọn khu
    const show = () => {
      v.querySelectorAll('.zone').forEach(b => b.classList.toggle('on', b.dataset.z === ZONE));
      houses.forEach(h => { const z = zoneOf(h.dataset.go); h.style.display = z === ZONE ? '' : 'none'; h.classList.toggle('locked', z === 'play' && !ok); });
      vil.dataset.zone = ZONE;
      note.innerHTML = ZONE === 'learn' ? '🎋 <b>Lá tre theo điểm:</b> 10/10 được +15 lá · 8–9 điểm +8 · 6–7 điểm +3 · từ 5 điểm trở xuống không được lá. Bài thi được gấp đôi.' : ZONE !== 'play' ? '' : ok
        ? `${DB.freePlay ? '' : `⏱️ <b>Còn ${mm(left(p))}.</b> Giờ chỉ trôi khi con đang ở khu vui chơi. Hết giờ, con làm thêm 1 đề để mở ${NEXT / 60} phút nữa. `}🎟️ Con có <b>${p.tickets} vé</b>. Mỗi lượt chơi trò, đánh quái hay chạy vượt chướng ngại dùng 1 vé. Học 1 bài được 1 vé, đạt từ 8/10 được 2 vé. Hầm mỏ: mỗi lượt học được 3 lượt cuốc.`
        : `🔒 <b>${v1.open ? 'Hết giờ chơi rồi.' : 'Khu vui chơi đang khóa.'}</b> ${v1.open ? 'Để chơi tiếp' : 'Hôm nay'} con cần:${checklist(p)}<button class="btn sm" data-ex="1">📝 Phòng thi</button> <button class="btn sm" data-lt="1">🏅 Luyện thi</button>`;
      note.className = 'zone-note' + (ZONE === 'play' ? (ok ? ' ok' : ' lock') : ZONE === 'learn' ? ' ok' : '');
      note.querySelectorAll('[data-ex]').forEach(b => b.onclick = () => go('exams'));
      note.querySelectorAll('[data-lt]').forEach(b => b.onclick = () => go('luyenthi', { s: 'toan', g: p.grade }));
    };
    v.querySelectorAll('.zone').forEach(b => b.onclick = () => { ZONE = b.dataset.z; SND.tap(); show(); });
    show();
  };

  /* khóa các trang vui chơi khi chưa đủ đề hoặc hết giờ */
  const lockCard = (v, p, up) => {
    const o = V(p).open; v.innerHTML = `${topbar('🎪 Khu vui chơi')}<div class="card center-col play-lock">${panda(130, 'bob')}
      <h2>${o ? '⏰ Hết giờ chơi rồi!' : '🔒 Khu vui chơi đang khóa'}</h2><p>${up ? 'Con nghỉ mắt một chút nhé. ' : ''}${o ? 'Muốn chơi tiếp, con cần:' : 'Hôm nay con cần:'}</p>${checklist(p)}
      <div class="actions"><button class="btn big" id="goEx">📝 Phòng thi</button><button class="btn big ghost" id="goLt">🏅 Luyện thi</button></div></div>`;
    $('#goEx').onclick = () => go('exams'); $('#goLt').onclick = () => go('luyenthi', { s: 'toan', g: p.grade });
  };
  PLAY_SCREENS.forEach(n => { const f = SCREENS[n]; if (f) SCREENS[n] = (v, A) => { const p = me(); if (p && !learned(p)) { ROUTE.name = 'hetgio'; return lockCard(v, p); } f(v, A); }; });
  SCREENS.hetgio = (v, A) => lockCard(v, me(), A.up);

  /* đồng hồ khu vui chơi: mỗi giây trừ giờ khi bé đang ở trang vui chơi và màn hình đang mở */
  const RUNS = ['advfight', 'towerroom', 'obrun', 'game', 'fight']; let lastT = 0, was = false, unsaved = 0, chip = null;
  function tick() {
    const p = me(), now = Date.now(), dt = Math.min(5, (now - lastT) / 1000), on = !!p && !DB.freePlay && PLAY_SCREENS.includes(ROUTE.name) && document.visibilityState !== 'hidden'; lastT = now;
    if (on && was) {
      const v = V(p), L = left(p);
      if (L > 0) { const use = Math.min(dt, L); v.u += use; unsaved += use; if (window.NK) NK.played(p, use); }
      const r = left(p);
      if (r <= 0) { // hết giờ (hoặc sang ngày mới giữa trận): dừng, trả lại vé của lượt đang chơi dở
        if (RUNS.includes(ROUTE.name)) p.tickets++;
        unsaved = 0; save(); document.querySelectorAll('.adv-dlg').forEach(x => x.remove()); SND.win(); show(0, false); was = false; return go('hetgio', { up: 1 });
      }
      for (const w of [300, 60]) if (L > w && r <= w) { toast(`⏰ Còn ${w / 60} phút chơi thôi nhé!`); SND.tap(); }
      if (unsaved >= 60) { unsaved = 0; save(); }
    } else if (!on && was && unsaved) { unsaved = 0; save(); }
    was = on; show(on ? left(p) : 0, on && left(p) > 0);
  }
  function show(s, on) {
    if (!on) { if (chip) chip.style.display = 'none'; return; }
    if (!chip) { chip = document.createElement('div'); chip.id = 'vuiClock'; document.body.appendChild(chip); }
    chip.style.display = ''; chip.className = s <= 300 ? 'low' : ''; chip.textContent = `⏱️ ${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  }
  const iv = setInterval(tick, 1000); if (iv && iv.unref) iv.unref(); // unref: để các bộ kiểm tra chạy bằng node thoát được
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') tick(); }); // lưu trước khi cloud.js gửi
  /** gộp hai máy */
  function mix(a, b) {
    if (!a || !b) return a || b; if (a.d !== b.d) return a.d > b.d ? a : b;
    const top = a.open !== b.open ? (a.open > b.open ? a : b) : a.u >= b.u ? a : b, r = Object.assign({}, top); ['toan', 'tv', 'en', 'n', 'hard'].forEach(k => r[k] = Math.max(a[k] || 0, b[k] || 0));
    if (!r.open && r.toan && r.tv && r.en && r.hard) { r.open = 1; r.u = 0; r.lim = FIRST; } // mỗi máy làm một phần, gộp lại thì đủ
    return r;
  }
  window.HUB = { ZONES, learned, left, V, addDe, status, mix, tick, PLAY_SCREENS, setZone: z => { ZONE = z; } };
})();
