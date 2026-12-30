/* PandaSchool – tài khoản gia đình (tên đăng nhập + mật khẩu) và đồng bộ tiến độ qua Google Sheet.
   Đơn giản, không cấp vé: máy nhớ tên đăng nhập và mật khẩu đã mã hoá; mỗi lần lưu gửi kèm để Sheet kiểm tra.
   Máy chủ: google/pandaschool.gs. Chưa điền CLOUD_URL thì web chạy như cũ (lưu trên máy). */
'use strict';
(() => {
  const CLOUD_URL = 'https://script.google.com/macros/s/AKfycbzIbHKaB_k_2dGyb3atnEZHKFBjhtgUTfWcDC_K5N6ffPOo1m5YjporaA1uNGeTmCA2-g/exec';   // dán URL ứng dụng web Apps Script (…/exec) vào đây
  const ACC_KEY = 'pandaschool_acc', DIRTY_KEY = 'pandaschool_dirty';
  const getAcc = () => { try { return JSON.parse(localStorage.getItem(ACC_KEY) || 'null'); } catch (e) { return null; } };
  const setAcc = a => { try { a ? localStorage.setItem(ACC_KEY, JSON.stringify(a)) : localStorage.removeItem(ACC_KEY); } catch (e) { } };
  const setDirty = d => { try { d ? localStorage.setItem(DIRTY_KEY, '1') : localStorage.removeItem(DIRTY_KEY); } catch (e) { } };
  const isDirty = () => { try { return !!localStorage.getItem(DIRTY_KEY); } catch (e) { return false; } };
  let status = '';

  async function sha(s) {
    const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
    return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
  }
  async function call(action, u, pw, extra = {}, keepalive = false) {
    const r = await fetch(CLOUD_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action, u, pw, ...extra }), keepalive });
    return r.json();
  }
  const settings = () => ({ sound: DB.sound, freePlay: DB.freePlay });
  const payload = () => ({ profiles: DB.profiles, ...settings(), reports: DB.reports || [] });

  /* ---- gộp theo từng bé: BASE = dấu vân tay của mỗi hồ sơ ở lần đồng bộ gần nhất.
     Hồ sơ nào chỉ một bên thay đổi thì lấy bên đó; hai bên cùng thay đổi thì lấy bản mới hơn (p.mt), kèm bài đã làm ở bản kia. ---- */
  const BASE_KEY = 'pandaschool_base';
  const getBase = () => { try { return JSON.parse(localStorage.getItem(BASE_KEY) || 'null'); } catch (e) { return null; } };
  const setBase = b => { try { b ? localStorage.setItem(BASE_KEY, JSON.stringify(b)) : localStorage.removeItem(BASE_KEY); } catch (e) { } };
  const print = p => { const t = JSON.stringify(p, (k, v) => k === 'mt' ? undefined : v); let h = 5381, g = 7; for (let i = 0; i < t.length; i++) { const c = t.charCodeAt(i); h = (h * 33 ^ c) >>> 0; g = (g * 131 + c) >>> 0; } return t.length + '.' + h.toString(36) + '.' + g.toString(36); };
  const baseOf = d => ({ p: Object.fromEntries((d.profiles || []).map(p => [p.id, print(p)])), r: (d.reports || []).map(r => r.id), s: JSON.stringify({ sound: d.sound, freePlay: d.freePlay }) });

  let marks = Object.fromEntries(DB.profiles.map(p => [p.id, print(p)])), seq = 0;
  const stamp = () => DB.profiles.forEach(p => { const h = print(p); if (marks[p.id] !== h) { marks[p.id] = h; p.mt = Date.now(); } });
  const better = (x, y) => (y && typeof y === 'object' ? y.stars || y.s || y.best || 0 : +y || 0) > (x && typeof x === 'object' ? x.stars || x.s || x.best || 0 : +x || 0);
  function mix(a, b) {                     // a, b: hai bản của cùng một bé
    const [n, o] = (b.mt || 0) > (a.mt || 0) ? [b, a] : [a, b], r = JSON.parse(JSON.stringify(n));
    ['lessons', 'games', 'lt'].forEach(k => { if (o[k]) { r[k] = r[k] || {}; for (const i in o[k]) if (!(i in r[k]) || better(r[k][i], o[k][i])) r[k][i] = o[k][i]; } });
    if (Array.isArray(o.stickers)) r.stickers = [...new Set([...(r.stickers || []), ...o.stickers])];
    if (Array.isArray(o.viet)) { const has = new Set((r.viet || []).map(x => JSON.stringify(x))); r.viet = (r.viet || []).concat(o.viet.filter(x => !has.has(JSON.stringify(x)))).slice(0, 40); }
    if (window.ONSAI && (r.on || o.on)) r.on = ONSAI.mix(r.on, o.on); // câu sai cần ôn: giữ của cả hai máy
    if (window.ONTHI && (r.ot || o.ot)) r.ot = ONTHI.mix(r.ot, o.ot); // lộ trình ôn thi
    if (window.THUI && (r.th || o.th)) r.th = THUI.mix(r.th, o.th); // thực hành Tin học
    if (window.NK && (r.nk || o.nk)) r.nk = NK.mix(r.nk, o.nk); // nhật ký từng ngày
    if (window.HUB && HUB.mix && (r.vui || o.vui)) r.vui = HUB.mix(r.vui, o.vui); // giờ khu vui chơi
    if (window.PYUI && (r.py || o.py)) r.py = PYUI.mix(r.py, o.py); // khu Python
    // Phiêu lưu, Vượt chướng ngại: giữ kết quả tốt nhất của cả hai máy
    const top = (x, y, low) => { for (const i in y || {}) if (!(i in x) || (low ? y[i] < x[i] : y[i] > x[i])) x[i] = y[i]; return x; }, a1 = r.journey, b1 = o.journey;
    if (a1 && b1) {
      for (const g in b1.g || {}) a1.g[g] = top(a1.g[g] || {}, b1.g[g]);
      a1.bag = [...new Set([...(a1.bag || []), ...(b1.bag || [])])];
      ['up', 'px', 'dex', 'story'].forEach(k => { if (b1[k]) a1[k] = top(a1[k] || {}, b1[k]); });
      ['ch', 'hd'].forEach(k => { for (const g in b1[k] || {}) { a1[k] = a1[k] || {}; a1[k][g] = top(a1[k][g] || {}, b1[k][g]); } });
      if (b1.tw && (!a1.tw || b1.tw.best > a1.tw.best)) a1.tw = b1.tw; if (b1.dxr > (a1.dxr || 0)) a1.dxr = b1.dxr;
    } else if (b1) r.journey = b1;
    if (a1 && b1 && b1.twr && (!a1.twr || b1.twr.t > a1.twr.t)) a1.twr = b1.twr; // lượt leo Tháp đang dở: lấy bản mới hơn
    if (window.TET && (r.tet || o.tet)) r.tet = TET.mix(r.tet, o.tet);
    if (o.fam && (!r.fam || o.fam.w > r.fam.w)) r.fam = o.fam; else if (o.fam && o.fam.w === r.fam.w) r.fam.got = [...new Set([...r.fam.got, ...o.fam.got])];
    if (r.obby && o.obby) { r.obby.best = top(r.obby.best || {}, o.obby.best); if (o.obby.tm) r.obby.tm = top(r.obby.tm || {}, o.obby.tm, true);
      const m = r.obby, n = o.obby; ['far', 'wkn'].forEach(k => { if (n[k] > (m[k] || 0)) m[k] = n[k]; }); if (n.got) m.got = [...new Set([...(m.got || []), ...n.got])];
      if (n.wk && (!m.wk || n.wk.w > m.wk.w)) m.wk = n.wk; else if (n.wk && n.wk.w === m.wk.w) { m.wk.st = Math.max(m.wk.st || 0, n.wk.st || 0); const t = [m.wk.tm, n.wk.tm].filter(Boolean); if (t.length) m.wk.tm = Math.min(...t); }
    } else if (o.obby) r.obby = o.obby;
    return r;
  }
  function merge(srv, base) {
    const S = new Map((srv.profiles || []).map(p => [p.id, p])), L = new Map(DB.profiles.map(p => [p.id, p])), out = [];
    const put = (mine, v) => { if (!mine) return out.push(v); if (v !== mine) { Object.keys(mine).forEach(k => delete mine[k]); Object.assign(mine, v); } out.push(mine); };   // giữ nguyên đối tượng để màn đang mở không bị lệch
    for (const id of new Set([...L.keys(), ...S.keys()])) {
      const l = L.get(id), s = S.get(id), was = base && base.p[id];
      if (l && s) { const lc = print(l) !== was, sc = print(s) !== was; put(l, print(l) === print(s) || !sc ? l : !lc ? s : mix(s, l)); }
      else if (l) { if (!was || print(l) !== was) put(l, l); }        // máy khác đã xóa hồ sơ này: bỏ theo, trừ khi ở đây vừa học thêm
      else if (!was) put(null, s);                                    // không có ở đây mà trước đó đã đồng bộ = vừa xóa ở máy này
    }
    DB.profiles = out;
    if (!base || JSON.stringify(settings()) === base.s) { if ('sound' in srv) DB.sound = srv.sound; if ('freePlay' in srv) DB.freePlay = srv.freePlay; }
    const had = new Set(base ? base.r : []), mine = DB.reports || [], ids = new Set(mine.map(r => r.id)), sid = new Set((srv.reports || []).map(r => r.id));
    DB.reports = mine.filter(r => sid.has(r.id) || !had.has(r.id)).concat((srv.reports || []).filter(r => !ids.has(r.id) && !had.has(r.id)));
    if (!DB.profiles.some(p => p.id === DB.current)) DB.current = null;
    DB.profiles.forEach(p => marks[p.id] = print(p));
    baseSet(DB);
  }

  /* ---- đồng bộ: tải bản trên tài khoản, gộp, rồi gửi lên nếu có thay đổi. Trả về true nếu xong. ---- */
  let timer = null, running = null, again = false, last = 0;
  const later = ms => { clearTimeout(timer); timer = setTimeout(sync, ms); };
  function sync() {
    const a = getAcc(); if (!a || !CLOUD_URL) return Promise.resolve(false);
    if (running) { again = true; return running; }
    clearTimeout(timer); timer = null;
    return running = (async () => {
      try {
        const r = await call('login', a.u, a.h);
        if (!r.ok) { status = r.error; return false; }
        const cur = getAcc(); if (!cur || cur.u !== a.u) return false;      // vừa đăng xuất hoặc đổi tài khoản
        if (r.data) merge(r.data, getBase());
        const data = JSON.parse(JSON.stringify(payload())), nb = baseOf(data), at = seq;
        if (!r.data || JSON.stringify(baseOf(r.data)) !== JSON.stringify(nb)) {
          const w = await call('save', a.u, a.h, { data });
          if (!w.ok) { status = w.error; return false; }
        }
        setBase(nb); status = 'ok'; last = Date.now();
        if (seq === at) setDirty(false); else later(1000);              // có bài vừa làm trong lúc gửi: gửi tiếp
        return true;
      } catch (e) { status = 'offline'; return false; }
      finally { running = null; if (again) { again = false; if (isDirty()) later(1000); } }
    })();
  }
  const baseSet = storeSet;
  storeSet = function (v) { stamp(); seq++; baseSet(v); if (getAcc() && CLOUD_URL) { setDirty(true); later(3000); } };
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') { if (timer) sync(); }
    else if (getAcc() && Date.now() - last > 60000) refresh();
  });
  window.addEventListener('online', () => { if (isDirty()) sync(); });

  /* mở web ở hai thẻ trên cùng một máy: nhận hồ sơ mới hơn từ thẻ kia */
  window.addEventListener('storage', e => {
    if (e.key !== STORE_KEY || !e.newValue) return;
    try { JSON.parse(e.newValue).profiles.forEach(n => {
      const p = DB.profiles.find(x => x.id === n.id);
      if (!p) DB.profiles.push(n); else if ((n.mt || 0) > (p.mt || 0)) { Object.keys(p).forEach(k => delete p[k]); Object.assign(p, n); } else return;
      marks[n.id] = print(n);
    }); } catch (er) { }
  });

  /* ---- mở trang (hoặc quay lại trang): lấy bản mới nhất ---- */
  async function refresh() { if (await sync() && (!me() || ['profiles', 'home'].includes(ROUTE.name))) go(me() ? ROUTE.name : 'profiles', ROUTE.args); }

  async function login(u, pw, isNew) {
    u = u.trim().toLowerCase(); const h = await sha(u + ':' + pw);
    const r = await call(isNew ? 'register' : 'login', u, h);
    if (!r.ok) return r.error || 'Có lỗi, thử lại nhé.';
    setAcc({ u, h }); setBase(null); setDirty(true);
    if (running) await running;
    await sync();                       // gộp hồ sơ trên máy này với tài khoản rồi gửi lên
    return null;
  }

  /* ---- ô Tài khoản ở màn chọn hồ sơ ---- */
  const oldProfiles = SCREENS.profiles;
  SCREENS.profiles = (v, A) => {
    oldProfiles(v, A);
    if (!CLOUD_URL) return;
    const a = getAcc(), box = document.createElement('div'); box.className = 'card acc';
    v.querySelector('.center-col')?.appendChild(box);
    if (a) {
      box.innerHTML = `<b>☁️ Tài khoản: ${esc(a.u)}</b><small>${status === 'offline' ? 'Đang mất mạng, tiến độ lưu tạm trên máy và gửi lên sau.' : status && status !== 'ok' ? esc(status) : 'Tiến độ tự lưu lên tài khoản, học trên máy nào cũng được.'}</small>
        <button class="btn ghost sm" id="accOut">Đăng xuất</button>`;
      $('#accOut').onclick = () => {
        if (!confirm('Đăng xuất? Hồ sơ của các bé vẫn nằm trên tài khoản, đăng nhập lại là có.')) return;
        sync().then(ok => {
          if (!ok && isDirty() && !confirm('Chưa gửi được tiến độ mới nhất lên tài khoản (mất mạng?). Đăng xuất bây giờ sẽ mất phần chưa gửi. Vẫn đăng xuất?')) return;
          clearTimeout(timer); timer = null; setAcc(null); setDirty(false); setBase(null); marks = {}; DB.profiles = []; DB.reports = []; DB.current = null; baseSet(DB); go('profiles'); });
      };
      return;
    }
    box.innerHTML = `<b>☁️ Tài khoản gia đình</b><small>Đăng nhập để giữ tiến độ của các bé khi học trên nhiều máy (điện thoại, máy tính).</small>
      <form id="accF"><input class="txt" name="u" placeholder="Tên đăng nhập" autocomplete="username" autocapitalize="none" spellcheck="false" required>
      <input class="txt" name="pw" type="password" placeholder="Mật khẩu" autocomplete="current-password" required minlength="4">
      <div class="actions"><button class="btn" name="go" value="in">Đăng nhập</button><button class="btn ghost" name="go" value="new">Tạo tài khoản</button></div>
      <small class="acc-msg" id="accMsg"></small></form>`;
    $('#accF').onsubmit = async e => {
      e.preventDefault(); const f = new FormData(e.target), isNew = e.submitter && e.submitter.value === 'new';
      const u = String(f.get('u')).trim();
      if (!/^[a-zA-Z0-9_.]{3,30}$/.test(u)) { $('#accMsg').textContent = 'Tên đăng nhập 3–30 ký tự: chữ không dấu, số, dấu chấm, gạch dưới.'; return; }
      $('#accMsg').textContent = 'Đang kết nối…';
      try { const err = await login(u, String(f.get('pw')), isNew); if (err) { $('#accMsg').textContent = err; return; } SND.win(); toast(isNew ? 'Đã tạo tài khoản 🎉' : 'Đăng nhập xong 🎉'); go('profiles'); }
      catch (er) { $('#accMsg').textContent = 'Không kết nối được, kiểm tra mạng rồi thử lại.'; }
    };
  };

  window.CLOUD = { pull: refresh, push: sync, getAcc, enabled: () => !!CLOUD_URL };
  refresh();
})();
