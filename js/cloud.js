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
  const payload = () => ({ profiles: DB.profiles, sound: DB.sound, freePlay: DB.freePlay, reports: DB.reports || [] });

  /* ---- tự đẩy lên sau mỗi lần lưu (gom lại 3 giây) ---- */
  let timer = null, pushing = false;
  async function push(keepalive = false) {
    const a = getAcc(); if (!a || !CLOUD_URL || pushing) return;
    clearTimeout(timer); timer = null; pushing = true;
    try { const r = await call('save', a.u, a.h, { data: payload() }, keepalive); if (r.ok) { setDirty(false); status = 'ok'; } else status = r.error; }
    catch (e) { status = 'offline'; }
    pushing = false;
  }
  const baseSet = storeSet;
  storeSet = function (v) { baseSet(v); if (getAcc() && CLOUD_URL) { setDirty(true); clearTimeout(timer); timer = setTimeout(push, 3000); } };
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && timer) push(true); });

  /* gộp hồ sơ: trùng id thì lấy bản trên tài khoản */
  function apply(data, merge) {
    const byId = {};
    if (merge) DB.profiles.forEach(p => byId[p.id] = p);
    (data.profiles || []).forEach(p => byId[p.id] = p);
    DB.profiles = Object.values(byId);
    if ('sound' in data) DB.sound = data.sound; if ('freePlay' in data) DB.freePlay = data.freePlay;
    if (data.reports) { const ids = new Set(data.reports.map(r => r.id)); DB.reports = merge ? data.reports.concat((DB.reports || []).filter(r => !ids.has(r.id))) : data.reports; }
    if (!DB.profiles.some(p => p.id === DB.current)) DB.current = null;
    baseSet(DB);
  }

  /* ---- mở trang: đã đăng nhập thì tải bản mới nhất ---- */
  async function pull() {
    const a = getAcc(); if (!a || !CLOUD_URL) return;
    if (isDirty()) return push();          // máy có thay đổi chưa gửi: gửi lên trước
    try {
      const r = await call('login', a.u, a.h);
      if (!r.ok) { status = r.error; return; }
      if (r.data) { apply(r.data, false); status = 'ok'; if (['profiles', 'home'].includes(ROUTE.name) || !me()) go(me() ? ROUTE.name : 'profiles', ROUTE.args); }
    } catch (e) { status = 'offline'; }
  }

  async function login(u, pw, isNew) {
    u = u.trim().toLowerCase(); const h = await sha(u + ':' + pw);
    const r = await call(isNew ? 'register' : 'login', u, h);
    if (!r.ok) return r.error || 'Có lỗi, thử lại nhé.';
    setAcc({ u, h });
    if (r.data) apply(r.data, true);     // gộp hồ sơ trên máy này với tài khoản
    await push();                       // gửi bản đã gộp lên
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
        push().finally(() => { setAcc(null); setDirty(false); DB.profiles = []; DB.reports = []; DB.current = null; baseSet(DB); go('profiles'); });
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

  window.CLOUD = { pull, push, getAcc, enabled: () => !!CLOUD_URL };
  pull();
})();
