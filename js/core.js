/* PandaSchool – lõi: tiện ích, lưu trữ, âm thanh, hiệu ứng, phần thưởng */
'use strict';
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const ri = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
const pick = a => a[ri(0, a.length - 1)];
const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = ri(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sample = (a, n) => shuf(a).slice(0, n);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
/** số kiểu Việt Nam: 12.345 ; số thập phân dùng dấu phẩy: 3,25 */
const fmt = n => {
  if (typeof n === 'string') return n;
  const neg = n < 0; n = Math.abs(n);
  let [i, d] = String(+n.toFixed(6)).split('.');
  i = i.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return (neg ? '−' : '') + i + (d ? ',' + d : '');
};
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const lcm = (a, b) => a / gcd(a, b) * b;
const todayStr = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };

/* ---------- lưu trữ (nhiều hồ sơ bé) ---------- */
const STORE_KEY = 'pandaschool_v1';
let MEM = null;
function storeGet() { try { return JSON.parse(localStorage.getItem(STORE_KEY) || 'null'); } catch (e) { return MEM; } }
function storeSet(v) { MEM = v; try { localStorage.setItem(STORE_KEY, JSON.stringify(v)); } catch (e) { } }
const DB = Object.assign({ profiles: [], current: null, sound: true, freePlay: false }, storeGet() || {});
const save = () => storeSet(DB);
const me = () => DB.profiles.find(p => p.id === DB.current) || null;
function newProfile(name, grade, color) {
  const p = {
    id: 'p' + Date.now().toString(36), name, grade, color: color || 'green',
    bamboo: 0, meals: 0, level: 0, tickets: 2, stickers: [], streak: 0, last: '',
    day: { date: '', done: 0 }, lessons: {}, games: {}, exams: [], created: todayStr()
  };
  DB.profiles.push(p); DB.current = p.id; save(); return p;
}
function bumpStreak(p) {
  const t = todayStr();
  if (p.last === t) return;
  const y = new Date(); y.setDate(y.getDate() - 1);
  const ys = y.getFullYear() + '-' + String(y.getMonth() + 1).padStart(2, '0') + '-' + String(y.getDate()).padStart(2, '0');
  p.streak = p.last === ys ? p.streak + 1 : 1; p.last = t;
}
function dayDone(p) { if (p.day.date !== todayStr()) p.day = { date: todayStr(), done: 0 }; return p.day.done; }
const DAILY_GOAL = 3;

/* ---------- gấu trúc: các bậc lớn lên ---------- */
const PANDA_LEVELS = [
  { name: 'Gấu sơ sinh', size: .72, badge: '🍼' },
  { name: 'Gấu mẫu giáo', size: .82, badge: '🎈' },
  { name: 'Gấu học trò', size: .9, badge: '🎒' },
  { name: 'Gấu chăm ngoan', size: .96, badge: '📚' },
  { name: 'Gấu cử nhân', size: 1, badge: '🎓' },
  { name: 'Gấu giáo sư', size: 1.04, badge: '🏆' },
];
const MEALS_PER_LEVEL = 8;
const panda = (px = 120, cls = '') => `<img class="panda ${cls}" src="assets/panda-t.png" width="${px}" height="${px}" alt="Gấu trúc" draggable="false">`;

/* ---------- sticker (bạn của gấu) ---------- */
const STICKERS = [
  ['🐼', 'Gấu Trúc'], ['🎋', 'Cành Tre'], ['🐨', 'Gấu Koala'], ['🐻', 'Gấu Nâu'], ['🐻‍❄️', 'Gấu Bắc Cực'], ['🦊', 'Cáo Nhỏ'], ['🐰', 'Thỏ Ngọc'], ['🐯', 'Hổ Con'],
  ['🦁', 'Sư Tử'], ['🐸', 'Ếch Xanh'], ['🐵', 'Khỉ Con'], ['🐧', 'Chim Cánh Cụt'], ['🦉', 'Cú Mèo'], ['🐢', 'Rùa Chậm'], ['🦄', 'Kỳ Lân'], ['🐬', 'Cá Heo'],
  ['🦋', 'Bướm Xinh'], ['🐝', 'Ong Chăm'], ['🐞', 'Bọ Rùa'], ['🦒', 'Hươu Cao'], ['🐘', 'Voi Con'], ['🦓', 'Ngựa Vằn'], ['🐳', 'Cá Voi'], ['🦜', 'Vẹt Nói'],
  ['🌸', 'Hoa Đào'], ['🌻', 'Hướng Dương'], ['🍉', 'Dưa Hấu'], ['🍓', 'Dâu Tây'], ['🍙', 'Cơm Nắm'], ['🧁', 'Bánh Kem'], ['🚀', 'Tên Lửa'], ['🌈', 'Cầu Vồng'],
  ['⭐', 'Ngôi Sao'], ['🌙', 'Trăng Khuyết'], ['☀️', 'Ông Mặt Trời'], ['🎨', 'Họa Sĩ'], ['🎻', 'Nhạc Công'], ['⚽', 'Cầu Thủ'], ['🏅', 'Huy Chương'], ['👑', 'Vương Miện'],
];

/** trao thưởng sau 1 lượt học; trả về danh sách thưởng để hiển thị */
function giveRewards(p, right, total, kind) {
  const pct = right / total, out = [];
  bumpStreak(p);
  dayDone(p); p.day.done++;
  const leaves = right * (kind === 'exam' ? 2 : 1);
  p.bamboo += leaves; out.push(`🎋 +${leaves} lá tre`);
  if (kind !== 'game') { p.tickets++; out.push('🎟️ +1 vé khu vui chơi'); }
  if (pct >= .8) {
    p.meals++; out.push('🍙 Gấu được ăn 1 bữa');
    if (p.meals >= MEALS_PER_LEVEL && p.level < PANDA_LEVELS.length - 1) { p.meals = 0; p.level++; out.push(`🎉 Gấu lớn lên: ${PANDA_LEVELS[p.level].name}!`); }
  }
  if (pct >= .7) {
    const have = new Set(p.stickers), left = STICKERS.map((s, i) => i).filter(i => !have.has(i));
    if (left.length) { const i = pick(left); p.stickers.push(i); out.push(`${STICKERS[i][0]} Sticker mới: ${STICKERS[i][1]}`); }
  }
  save(); return out;
}

/** dùng 1 vé cho hoạt động vui chơi; vé chỉ có khi học bài. Trả về true nếu được chơi */
function useTicket(p, what = 'chơi') {
  if (DB.freePlay) return true;
  if (p.tickets < 1) { toast(`Hết vé rồi! Học một bài để có vé ${what} nhé 🎟️`); return false; }
  p.tickets--; save(); return true;
}

/* ---------- âm thanh ---------- */
let AC;
function tone(f, t = 0, d = .16, type = 'triangle', vol = .16) {
  if (!DB.sound) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const o = AC.createOscillator(), g = AC.createGain(), T = AC.currentTime + t;
    o.type = type; o.frequency.value = f; g.gain.setValueAtTime(vol, T); g.gain.exponentialRampToValueAtTime(.001, T + d);
    o.connect(g); g.connect(AC.destination); o.start(T); o.stop(T + d + .03);
  } catch (e) { }
}
const SND = {
  ok: () => { tone(660); tone(880, .09); },
  no: () => tone(196, 0, .28, 'sawtooth', .1),
  tap: () => tone(520, 0, .05, 'sine', .08),
  win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, i * .11, .25)),
  note: i => tone([262, 330, 392, 523, 587, 659][i % 6], 0, .3, 'sine', .2),
};
/** đọc to (tiếng Anh / tiếng Việt) bằng giọng của trình duyệt */
/* Điện thoại hay chặn giọng đọc: iPhone chỉ cho đọc sau lần chạm đầu tiên, Android nạp giọng chậm,
   gọi cancel() rồi speak() ngay thì câu mới bị nuốt. Nên: mở khóa ở lần chạm đầu, chọn giọng theo ngôn ngữ,
   giữ tham chiếu câu đọc, và chờ một chút sau cancel(). */
const TTS = window.speechSynthesis;
let VOICES = [], UTT = null, SPEAK_WARNED = {};
function loadVoices() { try { VOICES = TTS.getVoices() || []; } catch (e) { } }
if (TTS) { loadVoices(); try { TTS.addEventListener('voiceschanged', loadVoices); } catch (e) { TTS.onvoiceschanged = loadVoices; } }
function voiceFor(lang) {
  if (!VOICES.length) loadVoices();
  const L = lang.toLowerCase().replace('_', '-'), pre = L.split('-')[0];
  const ok = VOICES.filter(v => v.lang.toLowerCase().replace('_', '-') === L);
  const near = ok.length ? ok : VOICES.filter(v => v.lang.toLowerCase().startsWith(pre));
  return near.find(v => v.localService) || near[0] || null;
}
function hasVoice(lang) { return !!voiceFor(lang); }
function unlockAudio() {
  try { if (AC && AC.state === 'suspended') AC.resume(); } catch (e) { }
  if (!TTS || unlockAudio.done) return;
  unlockAudio.done = true;
  try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; TTS.speak(u); } catch (e) { }
}
['touchend', 'pointerup', 'click', 'keydown'].forEach(ev => document.addEventListener(ev, unlockAudio, { capture: true, passive: true }));
function speak(text, lang = 'en-US') {
  if (!TTS || !text) { if (!SPEAK_WARNED.none) { SPEAK_WARNED.none = 1; toast('Trình duyệt này chưa hỗ trợ đọc to 😢'); } return; }
  try {
    const u = new SpeechSynthesisUtterance(text), v = voiceFor(lang);
    u.lang = v ? v.lang : lang; if (v) u.voice = v; u.rate = .85; u.volume = 1;
    if (!v && VOICES.length && !SPEAK_WARNED[lang]) { SPEAK_WARNED[lang] = 1; toast(lang.startsWith('vi') ? 'Máy chưa có giọng đọc tiếng Việt' : 'Máy chưa có giọng đọc tiếng Anh'); }
    UTT = u; // giữ lại để Chrome không xóa câu đang đọc
    const go = () => { if (UTT !== u) return; try { TTS.resume(); TTS.speak(u); } catch (e) { } };
    if (TTS.speaking || TTS.pending) { TTS.cancel(); setTimeout(go, 80); } else go();
  } catch (e) { }
}

/* ---------- hiệu ứng ---------- */
function confetti(n = 70) {
  const cols = ['#4caf50', '#ffd54f', '#ff8a80', '#64b5f6', '#ba68c8', '#ffb74d'];
  for (let i = 0; i < n; i++) {
    const d = document.createElement('i'); d.className = 'cf';
    d.style.left = Math.random() * 100 + 'vw'; d.style.background = pick(cols);
    d.style.animationDuration = (2 + Math.random() * 2) + 's'; d.style.animationDelay = Math.random() * .5 + 's';
    if (Math.random() < .3) { d.textContent = '🎋'; d.style.background = 'none'; d.style.fontSize = '18px'; }
    document.body.appendChild(d); setTimeout(() => d.remove(), 4800);
  }
}
function toast(msg) {
  const t = document.createElement('div'); t.className = 'toast'; t.innerHTML = msg;
  document.body.appendChild(t); setTimeout(() => t.classList.add('out'), 2200); setTimeout(() => t.remove(), 2700);
}

/* ---------- điều hướng ---------- */
const SCREENS = {};
let ROUTE = { name: 'home', args: {} };
function go(name, args = {}) {
  ROUTE = { name, args };
  stopTimers();
  $('#fb').className = 'feedback';
  if (!me() && name !== 'profiles') { ROUTE = { name: 'profiles', args: {} }; }
  const v = $('#app'); v.innerHTML = ''; v.className = 'scr-' + ROUTE.name;
  SCREENS[ROUTE.name](v, ROUTE.args);
  window.scrollTo(0, 0);
}
/* bộ hẹn giờ của trò chơi, được dừng khi đổi màn hình */
let TIMERS = [];
const every = (fn, ms) => { const id = setInterval(fn, ms); TIMERS.push(id); return id; };
const after = (fn, ms) => { const id = setTimeout(fn, ms); TIMERS.push(id); return id; };
function stopTimers() { TIMERS.forEach(id => { clearInterval(id); clearTimeout(id); }); TIMERS = []; }

/** thanh trên cùng dùng chung */
function topbar(title, back = 'home') {
  const p = me();
  return `<div class="bar-top"><button class="round" data-go="${back}" aria-label="Quay lại">←</button>
  <div class="bar-title">${title}</div>
  <div class="chips"><span class="chip" title="Lá tre">🎋 ${p.bamboo}</span><span class="chip" title="Vé chơi">🎟️ ${p.tickets}</span></div></div>`;
}
document.addEventListener('click', e => {
  const g = e.target.closest('[data-go]'); if (!g) return;
  SND.tap(); go(g.dataset.go, g.dataset.args ? JSON.parse(g.dataset.args) : {});
});
