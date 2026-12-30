/* PandaSchool – nút "Báo lỗi câu này": ghi lại câu sai để phụ huynh xem ở Góc phụ huynh rồi chép gửi Claude sửa.
   Dữ liệu: DB.reports = [{id, d, pid, g, s, scr, title, q, ch, ans, ex, pick, why, note}] (chỉ chữ, không lưu hình), đồng bộ cùng tài khoản gia đình.
   BAOLOI.btn(q) trả về nút HTML; q là câu hỏi mọi dạng (kể cả một bài Luyện thi có items / bank). */
'use strict';
(() => {
  const MAX = 100, KEEP = 200;
  const WHY = ['Đáp án sai', 'Đề khó hiểu', 'Sai chính tả', 'Hình hoặc tiếng bị lỗi', 'Chưa học bài này', 'Lỗi khác'];
  const REG = new Map(); let seq = 0;

  /** đổi HTML của câu hỏi thành chữ thường (phân số thành a/b, xuống dòng giữ nguyên) */
  function plain(h, max = 900) {
    if (h == null) return '';
    const d = new DOMParser().parseFromString(String(h).replace(/<br\s*\/?>/gi, '\n').replace(/<\/(div|p|li|tr)>/gi, '\n').replace(/<\/t[dh]>/gi, ' | '), 'text/html');
    d.querySelectorAll('style, script').forEach(x => x.remove());
    d.querySelectorAll('.fr').forEach(x => { if (x.children.length === 2) x.textContent = `${/\d$/.test((x.previousSibling || {}).textContent || '') ? ' ' : ''}${x.children[0].textContent}/${x.children[1].textContent}`; });
    d.querySelectorAll('sup').forEach(x => { x.textContent = '^' + x.textContent; });
    const t = d.body.textContent.replace(/[ \t]+/g, ' ').replace(/ *\n\s*/g, '\n').trim();
    return t.length > max ? t.slice(0, max) + '…' : t;
  }
  const joinL = (L, f) => (L || []).map(f).join(' ; ');
  /** các lựa chọn / phần phải làm của câu, theo từng dạng */
  function partsOf(q) {
    if (q.stage) {
      const it = q.items || [];
      return [it.length ? joinL(it, x => typeof x === 'string' ? x : JSON.stringify(x)) : '', q.bank ? 'Từ cho sẵn: ' + q.bank.join(', ') : '', q.groups ? 'Nhóm: ' + q.groups.join(', ') : ''].filter(Boolean).join('\n');
    }
    if (q.type === 'ds') return joinL(q.items, (x, k) => `${'abcd'[k]}) ${x.s}`);
    if (q.type === 'multi') return joinL(q.parts, (x, k) => `${'abcd'[k]}) ${x.q}`);
    if (q.type === 'match' || q.type === 'pair') return `${q.left.join(' ; ')} ⟷ ${q.right.join(' ; ')}`;
    if (q.type === 'order') return q.tiles.join(' / ');
    return q.ch ? joinL(q.ch, (c, k) => `${'ABCDEF'[k]}. ${c}`) : '';
  }
  function answerOf(q) {
    try { return q.stage ? '' : !q.type || q.type === 'board' ? [].concat(q.ans).join(' / ') : String(ansOf(q)); } catch (e) { return ''; }
  }
  /** đáp án bé đang chọn, đọc từ màn hình (chỉ câu đang làm, không phải ở phần xem lại) */
  function pickedNow(btn) {
    const box = btn.closest('.o3-qin') || btn.closest('.card')?.parentElement; if (!box || btn.closest('.review')) return '';
    const c = box.querySelector('.ch.no, .ch.sel');
    return c ? c.lastElementChild.innerHTML : box.querySelector('#inpVal')?.textContent || '';
  }
  function make(q, why, note, picked) {
    const A = ROUTE.args || {}, p = me();
    return {
      id: 'r' + Date.now().toString(36) + ri(100, 999), d: todayStr(), pid: p ? p.id : '', g: A.g || (p && p.grade) || '', s: A.s || q.subj || '',
      scr: ROUTE.name, title: plain([A.topic, A.title || (A.r ? 'Vòng ' + A.r : ''), typeof q.sec === 'string' ? q.sec : ''].filter(Boolean).join(' › '), 160),
      q: plain((q.pass ? q.pass + '\n' : '') + q.q) + (q.say ? `\n[Máy đọc: ${plain(q.say, 500)}]` : '') + (q.art ? `\n[Có hình${plain(q.art, 120) ? ': ' + plain(q.art, 120).replace(/\n/g, ' ') : ''}]` : ''),
      ch: plain(partsOf(q)), ans: plain(answerOf(q), 400), ex: plain(q.ex, 500), pick: plain(q.mine || picked, 200), why, note: String(note || '').trim().slice(0, 300),
    };
  }
  function add(r) {
    const L = DB.reports = DB.reports || [], old = L.find(x => x.q === r.q && x.ch === r.ch && x.g === r.g);
    if (old) { old.why = r.why; if (r.note) old.note = r.note; if (r.pick) old.pick = r.pick; }
    else { L.unshift(r); L.length = Math.min(L.length, MAX); }
    save(); return !old;
  }

  function btn(q) {
    const id = ++seq; REG.set(id, q); if (REG.size > KEEP) REG.delete(REG.keys().next().value);
    return `<button type="button" class="bl-btn no-print" data-bl="${id}" title="Báo lỗi câu này">🚩 Báo lỗi</button>`;
  }
  function open(q, picked) {
    document.querySelector('.bl-dlg')?.remove();
    const o = document.createElement('div'), back = document.activeElement; o.className = 'bl-dlg';
    o.innerHTML = `<div class="bl-in" role="dialog" aria-modal="true" aria-label="Báo lỗi câu này"><h3>🚩 Câu này bị sao thế?</h3>
      <input class="txt" id="blNote" maxlength="300" placeholder="Ghi thêm (không bắt buộc)" autocomplete="off">
      <p class="muted">Chạm vào một ý để gửi cho bố mẹ:</p>
      <div class="bl-why">${WHY.map(w => `<button type="button" class="btn ghost sm" data-w="${w}">${w}</button>`).join('')}</div>
      <button type="button" class="btn sm" id="blX">Đóng</button></div>`;
    const close = () => { o.remove(); if (back && back.isConnected) back.focus(); };
    // không để phím gõ ghi chú lọt xuống trò chơi 3D
    ['keydown', 'keyup'].forEach(ev => o.addEventListener(ev, e => { e.stopPropagation(); if (ev === 'keydown' && e.key === 'Escape') close(); }));
    o.onclick = e => {
      if (e.target === o || e.target.id === 'blX') return close();
      const w = e.target.closest('[data-w]'); if (!w) return;
      const isNew = add(make(q, w.dataset.w, o.querySelector('#blNote').value, picked));
      close(); toast(isNew ? '🚩 Đã ghi lại, cảm ơn con!' : '🚩 Câu này đã báo rồi, Gấu cập nhật thêm nhé!');
    };
    document.body.appendChild(o); o.querySelector('[data-w]').focus();
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-bl]'); if (!b) return;
    const q = REG.get(+b.dataset.bl); if (q) open(q, pickedNow(b));
  });

  /* ---------- danh sách ở Góc phụ huynh ---------- */
  const sName = r => { const x = r.g ? SUBJECTS(r.g).find(z => z.id === r.s) : null; return x ? x.name : r.s === 'kc' ? 'Hiểu biết chung' : ''; };
  const where = r => [r.g ? 'Lớp ' + r.g : '', sName(r), r.title].filter(Boolean).join(' · ');
  /** bản chữ để dán cho Claude (không có tên bé) */
  const asText = L => `Các câu bị báo lỗi trên PandaSchool (${L.length} câu), kiểm tra và sửa giúp:\n\n` + L.map((r, i) =>
    [`${i + 1}. [${where(r)}] (${r.d}, màn ${r.scr})`, `Lỗi: ${r.why}${r.note ? ' – ' + r.note : ''}`, `Câu hỏi: ${r.q}`, r.ch && `Lựa chọn: ${r.ch}`, r.ans && `Đáp án của web: ${r.ans}`, r.pick && `Bé trả lời: ${r.pick}`, r.ex && `Lời giải: ${r.ex}`].filter(Boolean).join('\n')).join('\n\n');
  async function copy(t) {
    try { await navigator.clipboard.writeText(t); return true; } catch (e) { }
    const a = document.createElement('textarea'); a.value = t; a.style.cssText = 'position:fixed;top:0;opacity:0'; document.body.appendChild(a); a.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch (e) { } a.remove(); return ok;
  }
  function panel(box) {
    const L = DB.reports || [];
    box.innerHTML = `<h3>🚩 Câu bị báo lỗi (${L.length})</h3>` + (!L.length ? '<p class="muted">Chưa có câu nào. Khi thấy câu sai, bấm nút “🚩 Báo lỗi” ngay ở câu đó.</p>' :
      `<p class="muted">Bấm “Chép tất cả” rồi dán vào khung chat với Claude để sửa. Sửa xong thì xóa danh sách.</p>
      <div class="actions" style="justify-content:flex-start"><button class="btn sm" id="blCopy">📋 Chép tất cả</button><button class="btn red sm" id="blClr">🗑️ Xóa hết</button></div>
      <div class="bl-list">${L.map(r => { const k = DB.profiles.find(p => p.id === r.pid); return `<div class="bl-item"><div class="bl-h"><span class="pill r">${esc(r.why)}</span><small>${esc(r.d)}${k ? ' · ' + esc(k.name) : ''} · ${esc(where(r))}</small><button class="bl-del" data-id="${esc(r.id)}" aria-label="Xóa câu này">✕</button></div>
        ${r.note ? `<div>💬 ${esc(r.note)}</div>` : ''}<div class="bl-q">${esc(r.q)}</div>${r.ch ? `<div class="bl-q muted">${esc(r.ch)}</div>` : ''}${r.ans ? `<div>Đáp án của web: <b>${esc(r.ans)}</b></div>` : ''}${r.pick ? `<div>Bé trả lời: ${esc(r.pick)}</div>` : ''}</div>`; }).join('')}</div>`);
    const c = box.querySelector('#blCopy'); if (!c) return;
    c.onclick = async () => toast(await copy(asText(DB.reports)) ? '📋 Đã chép, dán vào chat với Claude nhé' : 'Máy không cho chép, thử trình duyệt khác nhé');
    box.querySelector('#blClr').onclick = () => { if (confirm('Xóa hết các câu đã báo lỗi?')) { DB.reports = []; save(); panel(box); } };
    box.querySelectorAll('.bl-del').forEach(b => b.onclick = () => { DB.reports = DB.reports.filter(r => r.id !== b.dataset.id); save(); panel(box); });
  }
  const oldParent = SCREENS.parent;
  SCREENS.parent = (v, A) => {
    oldParent(v, A); if (!A.ok) return;
    const box = document.createElement('div'); box.className = 'card'; box.id = 'blPanel';
    v.querySelector('.card').after(box); panel(box);
  };
  window.BAOLOI = { btn, asText, plain, make };
})();
