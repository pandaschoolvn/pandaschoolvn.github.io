/* PandaSchool – TRANG CHỦ 3 KHU: 📚 Khu học tập · 🎪 Khu vui chơi · 🐼 Nhà của Gấu.
   Bé bấm khu nào thì chỉ hiện các nhà của khu đó. Mở web luôn vào Khu học tập.
   Nguyên tắc: muốn chơi nhiều phải học nhiều. Khu vui chơi khóa cho tới khi bé học xong 1 bài trong ngày;
   mỗi lượt chơi tốn 1 vé 🎟️, vé chỉ có khi học (1 vé mỗi lượt, đạt từ 8/10 được 2 vé). Nạp sau wardrobe.js. */
'use strict';
(() => {
  // [mã, biểu tượng, tên, màu, các trang thuộc khu]
  const ZONES = [
    ['learn', '📚', 'Khu học tập', '#43a047', ['map', 'exams', 'luyenthi', 'handbook', 'worksheet', 'advanced']],
    ['play', '🎪', 'Khu vui chơi', '#fb8c00', ['adventure', 'obby', 'mine', 'island', 'arena', 'games']],
    ['bear', '🐼', 'Nhà của Gấu', '#8d6e63', ['pandahome', 'wardrobe', 'stickers', 'hero']],
  ];
  const PLAY_SCREENS = ['adventure', 'obby', 'mine', 'island', 'arena', 'games'];
  const learned = p => DB.freePlay || dayDone(p) > 0;
  const zoneOf = go => (ZONES.find(z => z[4].includes(go)) || ZONES[0])[0];
  let ZONE = 'learn';

  const oldHome = SCREENS.home;
  SCREENS.home = (v, A) => {
    oldHome(v, A);
    const p = me(); if (!p) return;
    const vil = v.querySelector('.village'); if (!vil) return;
    const houses = [...vil.querySelectorAll(':scope > .house')], ok = learned(p), d = dayDone(p);
    const sub = { learn: `Hôm nay ${d}/${DAILY_GOAL} lượt học`, play: ok ? `🎟️ ${p.tickets} vé để chơi` : '🔒 Học 1 bài để mở', bear: 'Trang trí, tủ đồ, huy hiệu' };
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
      note.innerHTML = ZONE === 'learn' ? '🎋 <b>Lá tre theo điểm:</b> 10/10 được +15 lá · 8–9 điểm +8 · 6–7 điểm +3 · 5 điểm không được lá · dưới 5 điểm bị trừ 5 lá. Bài thi được gấp đôi (trừ cũng gấp đôi).' : ZONE !== 'play' ? '' : ok
        ? `🎟️ Con có <b>${p.tickets} vé</b>. Mỗi lượt chơi trò, đánh quái hay chạy vượt chướng ngại dùng 1 vé. Học 1 bài được 1 vé, đạt từ 8/10 được 2 vé. Hầm mỏ: mỗi lượt học được 3 lượt cuốc.`
        : `🔒 <b>Khu vui chơi đang khóa.</b> Học xong 1 bài hôm nay để mở nhé! <button class="btn sm" data-z="learn">📚 Đi học bài</button>`;
      note.className = 'zone-note' + (ZONE === 'play' ? (ok ? ' ok' : ' lock') : ZONE === 'learn' ? ' ok' : '');
      note.querySelectorAll('[data-z]').forEach(b => b.onclick = () => { ZONE = 'learn'; SND.tap(); show(); });
    };
    v.querySelectorAll('.zone').forEach(b => b.onclick = () => { ZONE = b.dataset.z; SND.tap(); show(); });
    show();
  };

  /* khóa các trang vui chơi khi bé chưa học bài nào hôm nay */
  PLAY_SCREENS.forEach(n => {
    const f = SCREENS[n]; if (!f) return;
    SCREENS[n] = (v, A) => {
      const p = me();
      if (p && !learned(p)) {
        v.innerHTML = `${topbar('🎪 Khu vui chơi')}<div class="card center-col play-lock">${panda(130, 'bob')}
          <h2>🔒 Khu vui chơi đang khóa</h2><p>Học xong <b>1 bài</b> hôm nay để mở khu vui chơi nhé! Mỗi lượt học còn được thêm vé 🎟️ để chơi.</p>
          <button class="btn big" id="goLearn">📚 Đi học bài</button></div>`;
        $('#goLearn').onclick = () => { ZONE = 'learn'; go('home'); };
        return;
      }
      f(v, A);
    };
  });
  window.HUB = { ZONES, learned, setZone: z => { ZONE = z; } };
})();
