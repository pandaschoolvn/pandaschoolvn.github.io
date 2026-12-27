/* (19/12, user dặn) Khóa 2 tầng: xong 5 nhiệm vụ ngày (Toán, Tiếng Việt, Tiếng Anh, đạt 8/10, 1 đề thi / Đấu trường) → mở trò dễ (Trò chơi, Vượt chướng ngại);
   xong thêm 1 đề Luyện thi khó → mở Phiêu lưu, Hầm mỏ, Đảo Gấu. Đấu trường không khóa vì nó là một cách làm nhiệm vụ ngày.
   PandaSchool – TRANG CHỦ 3 KHU: 📚 Khu học tập · 🎪 Khu vui chơi · 🐼 Nhà của Gấu.
   Bé bấm khu nào thì chỉ hiện các nhà của khu đó. Mở web luôn vào Khu học tập.
   Nguyên tắc: muốn chơi nhiều phải học nhiều. Khu vui chơi khóa cho tới khi bé làm hết 5 nhiệm vụ ngày VÀ xong ít nhất 1 đề Luyện thi mức khó
   (vòng 8–10 hoặc đề thi thử cấp tỉnh, đạt từ 5/10) trong ngày (19/12, user dặn; trước đó chỉ cần học 1 bài);
   mỗi lượt chơi tốn 1 vé 🎟️, vé chỉ có khi học (1 vé mỗi lượt, đạt từ 8/10 được 2 vé). Nạp sau wardrobe.js. */
'use strict';
(() => {
  // [mã, biểu tượng, tên, màu, các trang thuộc khu]
  const ZONES = [
    ['learn', '📚', 'Khu học tập', '#43a047', ['map', 'exams', 'luyenthi', 'handbook', 'worksheet', 'advanced', 'thuchanh', 'python']],
    ['play', '🎪', 'Khu vui chơi', '#fb8c00', ['adventure', 'obby', 'mine', 'island', 'arena', 'games']],
    ['bear', '🐼', 'Nhà của Gấu', '#8d6e63', ['pandahome', 'wardrobe', 'stickers', 'hero']],
  ];
  const EASY = ['obby', 'games'], HARD = ['adventure', 'mine', 'island']; // tầng 1 / tầng 2
  const PLAY_SCREENS = [...EASY, ...HARD];
  const today = () => todayStr();
  const questsLeft = p => { const d = p.quest && p.quest.date === today() ? p.quest.done : {}; return FUN.QUESTS.filter(q => !d[q[0]]).length; };
  const hardDone = p => !!(p.hard && p.hard.date === today() && p.hard.n > 0);
  const easyOpen = p => DB.freePlay || questsLeft(p) === 0;
  const learned = p => DB.freePlay || (questsLeft(p) === 0 && hardDone(p)); // mở hết
  const openFor = (p, go) => HARD.includes(go) ? learned(p) : easyOpen(p);
  /* đề Luyện thi khó: vòng 8–10 hoặc thi thử cấp tỉnh, đạt từ 5/10 */
  const oldGive = giveRewards;
  giveRewards = function (p, right, total, kind) {
    const out = oldGive(p, right, total, kind), A = ROUTE.args || {}, pct = total ? right / total : 0;
    const hard = (ROUTE.name === 'ltround' && A.r >= 8) || (ROUTE.name === 'quiz' && /^lt\|.*\|tinh$/.test(A.key || ''));
    if (hard && pct >= .5) {
      const first = !hardDone(p); p.hard = { date: today(), n: (p.hard && p.hard.date === today() ? p.hard.n : 0) + 1 };
      if (first) out.push('🏅 Xong đề Luyện thi khó hôm nay' + (questsLeft(p) === 0 ? ' · 🎪 Khu vui chơi đã mở!' : ''));
      save();
    }
    return out;
  };
  const checklist = (p, hardOnly) => { const left = questsLeft(p), n = FUN.QUESTS.length, d = p.quest && p.quest.date === today() ? p.quest.done : {};
    return `<ul class="play-need"><li class="${left ? '' : 'ok'}">${left ? '⬜' : '✅'} Làm hết <b>${n} nhiệm vụ ngày</b> (${n - left}/${n}) → mở Trò chơi, Vượt chướng ngại
        <ul>${FUN.QUESTS.map(q => `<li>${d[q[0]] ? '✅' : '⬜'} ${q[2]}</li>`).join('')}</ul></li>
      <li class="${hardDone(p) ? 'ok' : ''}">${hardDone(p) ? '✅' : '⬜'} Làm thêm <b>1 đề Luyện thi mức khó</b> (vòng 8–10 hoặc thi thử cấp tỉnh, đạt từ 5/10) → mở Phiêu lưu, Hầm mỏ, Đảo Gấu</li></ul>`; };
  const zoneOf = go => (ZONES.find(z => z[4].includes(go)) || ZONES[0])[0];
  let ZONE = 'learn';

  const oldHome = SCREENS.home;
  SCREENS.home = (v, A) => {
    oldHome(v, A);
    const p = me(); if (!p) return;
    const vil = v.querySelector('.village'); if (!vil) return;
    const houses = [...vil.querySelectorAll(':scope > .house')], ok = learned(p), easy = easyOpen(p), d = dayDone(p);
    const sub = { learn: `Hôm nay ${d}/${DAILY_GOAL} lượt học`, play: ok ? `🎟️ ${p.tickets} vé để chơi` : easy ? `🔓 Trò dễ đã mở · Đề khó 0/1` : `🔒 Nhiệm vụ ${FUN.QUESTS.length - questsLeft(p)}/${FUN.QUESTS.length} · Đề khó ${hardDone(p) ? '1' : '0'}/1`, bear: 'Trang trí, tủ đồ, huy hiệu' };
    const anchor = v.querySelector('section.hero') || vil;
    anchor.insertAdjacentHTML(anchor === vil ? 'beforebegin' : 'afterend', `<div class="zones">${ZONES.map(([id, ic, name, c]) =>
      `<button class="zone" data-z="${id}" style="--c:${c}"><span class="z-ic">${id === 'play' && !easy ? '🔒' : ic}</span><b>${name}</b><small>${sub[id]}</small></button>`).join('')}</div>
`);
    vil.insertAdjacentHTML('beforebegin', '<div class="zone-note" id="zoneNote"></div>');
    const note = $('#zoneNote'), zbar = v.querySelector('.zones');
    if (zbar && zbar.nextElementSibling !== note) zbar.after(note, vil); // các nhà nằm ngay dưới thanh chọn khu
    const show = () => {
      v.querySelectorAll('.zone').forEach(b => b.classList.toggle('on', b.dataset.z === ZONE));
      houses.forEach(h => { const z = zoneOf(h.dataset.go); h.style.display = z === ZONE ? '' : 'none'; h.classList.toggle('locked', z === 'play' && !openFor(p, h.dataset.go)); });
      vil.dataset.zone = ZONE;
      const tail = ok ? '' : `<br>🔒 <b>Còn khóa:</b> Phiêu lưu, Hầm mỏ, Đảo Gấu — cần thêm 1 đề Luyện thi khó.<button class="btn sm" data-lt="1">🏅 Luyện thi khó</button>`;
      note.innerHTML = ZONE === 'learn' ? '🎋 <b>Lá tre theo điểm:</b> 10/10 được +15 lá · 8–9 điểm +8 · 6–7 điểm +3 · từ 5 điểm trở xuống không được lá. Bài thi được gấp đôi.' : ZONE !== 'play' ? '' : easy
        ? `${ok ? '' : '🔓 <b>Đã mở Trò chơi và Vượt chướng ngại.</b> '}🎟️ Con có <b>${p.tickets} vé</b>. Mỗi lượt chơi trò, đánh quái hay chạy vượt chướng ngại dùng 1 vé. Học 1 bài được 1 vé, đạt từ 8/10 được 2 vé. Hầm mỏ: mỗi lượt học được 3 lượt cuốc.${tail}`
        : `🔒 <b>Khu vui chơi đang khóa.</b> Hôm nay con cần:${checklist(p)}<button class="btn sm" data-z="learn">📚 Làm nhiệm vụ</button> <button class="btn sm" data-lt="1">🏅 Luyện thi khó</button>`;
      note.className = 'zone-note' + (ZONE === 'play' ? (easy ? ' ok' : ' lock') : ZONE === 'learn' ? ' ok' : '');
      note.querySelectorAll('[data-z]').forEach(b => b.onclick = () => { ZONE = 'learn'; SND.tap(); show(); });
      note.querySelectorAll('[data-lt]').forEach(b => b.onclick = () => go('luyenthi', { s: 'toan', g: p.grade }));
    };
    v.querySelectorAll('.zone').forEach(b => b.onclick = () => { ZONE = b.dataset.z; SND.tap(); show(); });
    show();
  };

  /* khóa các trang vui chơi khi bé chưa học bài nào hôm nay */
  PLAY_SCREENS.forEach(n => {
    const f = SCREENS[n]; if (!f) return;
    SCREENS[n] = (v, A) => {
      const p = me();
      if (p && !openFor(p, n)) {
        const hard = HARD.includes(n);
        v.innerHTML = `${topbar('🎪 Khu vui chơi')}<div class="card center-col play-lock">${panda(130, 'bob')}
          <h2>🔒 ${hard ? 'Khu này' : 'Khu vui chơi'} đang khóa</h2><p>Hôm nay con cần:</p>${checklist(p)}<p class="muted">Mỗi lượt học còn được thêm vé 🎟️ để chơi.</p>
          <div class="actions"><button class="btn big" id="goLearn">📚 Làm nhiệm vụ</button><button class="btn big ghost" id="goLt">🏅 Luyện thi khó</button></div></div>`;
        $('#goLearn').onclick = () => { ZONE = 'learn'; go('home'); };
        $('#goLt').onclick = () => go('luyenthi', { s: 'toan', g: p.grade });
        return;
      }
      f(v, A);
    };
  });
  window.HUB = { ZONES, learned, easyOpen, openFor, questsLeft, hardDone, setZone: z => { ZONE = z; } };
})();
