/**
 * PandaSchool – máy chủ đăng nhập đơn giản trên Google Sheet (Apps Script).
 * Mỗi tài khoản gia đình là một dòng: tên đăng nhập | mật khẩu đã mã hoá | dữ liệu tiến độ | lần lưu cuối.
 * Không cấp vé: mỗi lần tải / lưu, trang web gửi kèm tên đăng nhập và mật khẩu (đã mã hoá ở trình duyệt).
 *
 * Cài đặt: Tiện ích mở rộng → Apps Script → dán toàn bộ file này → Triển khai → Tùy chọn triển khai mới →
 * loại "Ứng dụng web", Thực thi với tư cách: Tôi, Người có quyền truy cập: Bất kỳ ai → Triển khai → chép URL /exec.
 */
const SHEET = 'TaiKhoan';
const CHUNK = 45000;   // một ô Google Sheet chứa tối đa 50.000 ký tự, nên chia dữ liệu ra nhiều ô

function sheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(SHEET);
  if (!sh) { sh = ss.insertSheet(SHEET); sh.appendRow(['Tên đăng nhập', 'Mật khẩu (đã mã hoá)', 'Lần lưu cuối', 'Dữ liệu…']); sh.setFrozenRows(1); }
  return sh;
}
function hash_(s) {
  return Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, 'pandaschool:' + s, Utilities.Charset.UTF_8));
}
function find_(sh, u) {
  const names = sh.getRange(1, 1, sh.getLastRow(), 1).getValues();
  for (let i = 1; i < names.length; i++) if (String(names[i][0]).toLowerCase() === u) return i + 1;
  return 0;
}
function out_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

function doPost(e) {
  const lock = LockService.getScriptLock(); lock.waitLock(10000);
  try {
    const b = JSON.parse(e.postData.contents || '{}');
    const u = String(b.u || '').trim().toLowerCase(), pw = String(b.pw || '');
    if (!/^[a-z0-9_.]{3,30}$/.test(u)) return out_({ ok: false, error: 'Tên đăng nhập 3–30 ký tự, chỉ chữ không dấu, số, dấu chấm hoặc gạch dưới.' });
    if (pw.length < 20) return out_({ ok: false, error: 'Thiếu mật khẩu.' });
    const sh = sheet_(), row = find_(sh, u);
    if (b.action === 'register') {
      if (row) return out_({ ok: false, error: 'Tên đăng nhập này đã có người dùng.' });
      sh.appendRow([u, hash_(pw), new Date(), '']);
      return out_({ ok: true, data: null });
    }
    if (!row) return out_({ ok: false, error: 'Không có tài khoản này.' });
    if (sh.getRange(row, 2).getValue() !== hash_(pw)) return out_({ ok: false, error: 'Sai mật khẩu.' });
    if (b.action === 'login') {
      const last = sh.getLastColumn(), cells = last >= 4 ? sh.getRange(row, 4, 1, last - 3).getValues()[0] : [];
      const txt = cells.map(c => String(c).slice(1)).join(''); // bỏ dấu ~ đầu mỗi ô
      return out_({ ok: true, data: txt ? JSON.parse(txt) : null });
    }
    if (b.action === 'save') {
      const txt = JSON.stringify(b.data || {}), parts = [];
      for (let i = 0; i < txt.length; i += CHUNK) parts.push('~' + txt.slice(i, i + CHUNK)); // dấu ~ để ô không bị hiểu là công thức
      const last = sh.getLastColumn(); if (last >= 4) sh.getRange(row, 4, 1, last - 3).clearContent();
      sh.getRange(row, 3).setValue(new Date());
      if (parts.length) sh.getRange(row, 4, 1, parts.length).setNumberFormat('@').setValues([parts]);
      return out_({ ok: true });
    }
    return out_({ ok: false, error: 'Lệnh không hợp lệ.' });
  } catch (err) {
    return out_({ ok: false, error: String(err) });
  } finally { lock.releaseLock(); }
}
