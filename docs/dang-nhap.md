# Bật đăng nhập tài khoản gia đình (làm một lần, khoảng 5 phút)

1. Vào https://sheets.new tạo một Google Sheet mới, đặt tên ví dụ "PandaSchool tài khoản".
2. Menu **Tiện ích mở rộng → Apps Script**. Xoá hết mã có sẵn, dán toàn bộ file `google/pandaschool.gs`, bấm 💾 Lưu.
3. Bấm **Triển khai → Tùy chọn triển khai mới** → bánh răng chọn **Ứng dụng web**:
   - Thực thi với tư cách: **Tôi**
   - Người có quyền truy cập: **Bất kỳ ai**
   Bấm Triển khai, cho phép quyền truy cập (Google hỏi vì mã ghi vào Sheet của chính m).
4. Chép **URL ứng dụng web** (đuôi `/exec`) gửi cho Claude, hoặc dán vào dòng `const CLOUD_URL = '';` trong `js/cloud.js`.

Sau đó màn hình chọn hồ sơ có ô **Tài khoản gia đình**: tạo tài khoản bằng tên đăng nhập + mật khẩu.
Mật khẩu được mã hoá trước khi gửi, trong Sheet chỉ thấy chuỗi mã hoá. Tiến độ các bé nằm trong Sheet của m, không nằm trên GitHub.
