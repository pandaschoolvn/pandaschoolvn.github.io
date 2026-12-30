# Việc cần làm tiếp – PandaSchool

Xếp theo thứ tự nên làm. Đánh dấu [x] khi xong.

## 1. Tiếng Việt (lớp 1–5) và Ngữ văn (lớp 6–9): việc lớn nhất còn lại
- [x] Lớp 3 và lớp 5: mỗi tuần có dạng bài riêng (`js/tiengviet.js`, bảng `WEEK`): luyện từ và câu, chính tả
      (s/x, ch/tr, l/n, r/d/gi, hỏi/ngã, vần), đọc hiểu đoạn văn tự viết theo 8 chủ điểm của mỗi lớp, thẻ Trọng tâm.
      Thứ tự dạng theo tuần mới xếp gần đúng với sách: nếu thấy tuần nào lệch thì sửa bảng `WEEK`.
- [x] Lớp 2 và lớp 4: tạm dùng các dạng mới xoay vòng theo tuần (bảng `CYCLE`) + ngân hàng cũ.
- [x] Lớp 2, 4 (12/12): đã xếp theo tuần như lớp 3, 5 (xếp gần đúng), mỗi chủ điểm 1 đoạn đọc hiểu; thêm chính tả c/k, g/gh, ng/ngh.
- [x] Lớp 1 (12/12): `js/tiengviet1.js` – âm, vần, dấu thanh, ghép tiếng theo tên bài; học kì 2 có đọc đoạn, sắp xếp câu, chính tả.
      Câu nghe chỉ hiện khi máy có giọng đọc tiếng Việt.
- [x] (14/12) Lớp 2, 4 nay có 2 đoạn đọc hiểu mỗi chủ điểm (thêm 17 đoạn ở `js/thibank.js`); thêm kho từ sai chính tả, từ khác loại, Hán Việt, tượng thanh, câu đố, bộ phận câu.
- [x] Ngữ văn 6–9 (12/12, `js/nguvan.js`): câu hỏi theo từng bài (tác phẩm, tiếng Việt, viết – nói, đọc hiểu).
      Còn: thứ tự bài "Thực hành tiếng Việt" xếp gần đúng; vài tác phẩm chưa có câu riêng (Con hổ nghĩa tình, Dấu ấn Hồ Khanh, dự án đọc sách);
      đọc hiểu mới có 8 ngữ liệu; chưa đối chiếu sách giáo khoa. Chưa có khu Nâng cao Ngữ văn.
- [x] Khu Nâng cao Tiếng Việt lớp 1–5 (12/12, `js/advtv.js`, 16 dạng). Thêm 13 dạng bám theo bài Luyện từ và câu KNTT lớp 2–5 (`js/advtv2.js`), chia 5 mảng. Muốn phong phú hơn: thêm câu cho từng kho.

## 2. Toán: hoàn thiện thêm
- [x] Soát lại (12/12): cả 448 bài Toán và mọi bài Tiếng Anh đều có câu hỏi, 0 lỗi.
- [x] Tách bài chia số thập phân: "chia cho số tự nhiên" và "chia cho số thập phân" (mỗi dạng có cách làm riêng).
- [x] Khu Nâng cao Toán: thêm 17 dạng tư duy (`js/advmath2.js`), nay có 34 dạng.
- [x] Thêm Sudoku 6×6, nói thật – nói dối, bốn số ở bốn góc / ma phương, đường đi trên lưới, trường hợp xấu nhất, hệ biểu tượng,
      số thập phân tuần hoàn, dãy phân số, đếm hình vuông / chữ nhật, khối sơn màu, biểu đồ (`js/advmath3.js`).
- [x] Khu Nâng cao chia 6 mảng như Cú Pi; lớp 5 có 44 dạng.
- [x] (19/12) Thêm 8 dạng Hình học + Thống kê mức khó cho lớp 3–5 (`js/advmath4.js`): chu vi–diện tích nhiều bước, khả năng xảy ra, bảng số liệu, hình thang, hình tròn, thể tích, tam giác, biểu đồ hình quạt. Tự soạn, chưa đối chiếu Cú Pi.
- [x] (22/12) Đã xem danh mục Hình học / Thống kê của Cú Pi (chỉ xem tên dạng), thêm 17 dạng tự soạn lớp 3–5 (`js/advmath5.js`).
- [x] (22/12) Xem danh mục lớp 3 của Cú Pi, so với các dạng lớp 3 hiện có.
- [x] (15/12) Đề giữa kì / cuối kì lớp 1–5 theo đúng cấu trúc đề thật (`js/dethi2.js`): Toán, Tiếng Việt, Tiếng Anh; điểm từng câu; phần bố mẹ chấm. Lớp 6–9: xem mục 2026-12-22.

## 3. Tiếng Anh
- [x] (22/12) Lớp 1–2: từ vựng theo từng Unit, câu nghe, nối tranh với từ (`js/en12.js`).
- [x] (19/12) Bài nghe cả đoạn cho lớp 3–5 (`js/nghe.js`, `node tools/nghecheck.js .`): máy đọc đoạn, bé không thấy chữ, trả lời câu hỏi; chèn vào bài Listening / Skills 2 (60%), Lesson 3 / Looking back (25%).

## 4. Dùng trên nhiều máy
- [x] (đã có đăng nhập tài khoản gia đình, `cloud.js`) Tiến độ hiện chỉ lưu trong trình duyệt của từng máy. Muốn đồng bộ điện thoại ↔ máy tính phải có nơi lưu chung,
      ví dụ Google Sheet + Apps Script như ksvtools, hoặc nút xuất / nhập mã tiến độ (đơn giản, không cần máy chủ).
- [ ] Biến web thành app cài được (PWA): thêm manifest và service worker, có biểu tượng trên màn hình chính, mở được khi mất mạng.
- [ ] Thử trên điện thoại / máy tính bảng thật: cỡ chữ, nút bấm, giọng đọc tiếng Anh (iPhone đôi khi chặn giọng đọc).

## 5. Tiện ích
- [x] (22/12) Nút "Báo lỗi" ở mọi câu hỏi (`js/baoloi.js`), danh sách ở Góc phụ huynh, chép ra để đưa cho Claude sửa. Chưa có ở 11 trò chơi nhỏ (`games.js`).
- [x] (23/12) Góc phụ huynh: biểu đồ theo tuần, những dạng bài bé hay sai (`js/thongke.js`).
- [ ] Tên miền riêng (ví dụ pandaschool.io.vn): user mua, rồi gắn trong GitHub → Settings → Pages.
- [ ] Xoá bản artifact claude.ai cũ, nếu user đồng ý.

## 2026-12-12 (tối)
- [x] Phòng thi: bộ đề Giữa kì 1, Cuối kì 1, Giữa kì 2, Cuối kì 2 cho mọi lớp, mọi môn (`js/dethi.js`), mỗi kì 8 đề cố định, in được kèm đáp án.
      Toán: trắc nghiệm + tự luận ghi kết quả + 1 câu mức 3. Tiếng Việt 2–5: đọc hiểu một bài + kiến thức; chính tả, tập làm văn in giấy.
- [x] Toán nâng cao mức khó: 16 dạng nhiều bước (`js/advhard.js`, mảng "kho"), nút "Đề thi thử mức khó" (TV/Anh: dữ liệu lớp trên).
- [x] Cẩm nang (`js/handbook.js`): công thức Toán, kiến thức Tiếng Việt, ngữ pháp Tiếng Anh lớp 3–5.
- [x] Khu Luyện thi Violympic / Trạng Nguyên / IOE (13/12, `js/luyenthi.js`, kiểm tra bằng `node tools/ltcheck.js .`):
      mỗi môn, mỗi lớp 10 vòng (đạt 150/300 điểm mở vòng sau), mỗi vòng 3 bài. Dạng tương tác: tìm cặp bằng nhau, nối cột,
      sắp xếp tăng / giảm, xếp từ thành câu, xếp chữ thành từ, điền từ vào chỗ trống, điền chữ còn thiếu, Vượt chướng ngại (10 câu).
      Thêm đề thi thử cấp trường / huyện / tỉnh. Nút "Luyện thi" ở làng.
      Còn: thêm câu cho các kho (thành ngữ, câu xếp từ, câu tiếng Anh); dạng "Đập dế"/"Leo dốc" kiểu riêng; bảng xếp hạng giữa hai bé.
- [x] (14/12) Mức khó Tiếng Việt (mảng "Dạng thi Trạng Nguyên"), Tiếng Anh (nghe, số, giờ, tháng, từ để hỏi kiểu IOE).

## 2026-12-13
- [x] Hành trình của Gấu – gói cơ bản (`js/levels.js`): XP, level 1–100, 10 danh hiệu, 4 chỉ số sức mạnh, 27 huy hiệu, trang "Hành trình".
      Hai cột trái / phải trên màn hình rộng, tự ẩn khi bé làm bài hay chơi. Trò chơi tối đa 40 XP/ngày; sau 12 lượt học trong ngày XP còn một nửa.
- [x] Phiêu lưu của Gấu (13/12, `js/adventure.js`, kiểm tra `node tools/advcheck2.js .`): bản đồ 8 vùng × (5 quái + 1 Boss), câu hỏi theo phần tương ứng
      của chương trình lớp (Toán, TV/Văn, Anh), trả lời đúng để đánh. 26 trang bị (vũ khí, áo giáp, thú cưng) rơi khi thắng, 5 kỹ năng mở theo level,
      bảng xếp hạng các bé trong nhà, 4 huy hiệu mới. Nút ở làng, ở bản đồ bài học và trang Hành trình.
      Còn: cửa hàng đồ / nâng cấp đồ bằng lá tre, sự kiện Boss tuần.
- [x] Giọng đọc trên điện thoại (13/12): mở khóa ở lần chạm đầu, chọn giọng theo ngôn ngữ, báo khi máy thiếu giọng.
- [x] Dòng bản quyền cuối trang (`index.html`, class `copy`).
- [x] Luyện thi Trạng Nguyên Tiếng Việt lớp 3–5 (`js/tntv.js`, kho tự soạn): học theo DẠNG BÀI của đề TNTV cấp trường mà user gửi
      (thư mục "in long" trên Desktop, tài liệu có bản quyền: chỉ xem dạng, không chép câu). Thêm dạng "Chọn đáp án trong ngoặc", "Xếp từ vào nhóm",
      ghép câu với kiểu câu / trạng ngữ / biện pháp tu từ / quan hệ vế câu ghép, trắc nghiệm có đoạn văn đọc. Vòng TV lớp 3–5 xoay vòng các dạng mới.
- [x] Kho `js/tntv.js` nay có 83 trắc nghiệm, 40 câu chọn trong ngoặc, 15 bộ xếp nhóm, 8 bộ ghép. Muốn phong phú hơn: thêm tiếp.
- [x] Rung chuông vàng (`js/rcv.js`, nút vàng ở trang Luyện thi, lớp 1–9): 20 câu khó dần trộn Toán, TV/Văn, Anh và hiểu biết chung (`KC`, 62 câu tự soạn),
      sai một câu là rời sàn thi, có 1 phao 50:50 và 1 lần Gấu cứu trợ. Kỉ lục ở `p.rcv[lớp]`.
- [x] (19/12) Rung chuông vàng: thêm 83 câu hiểu biết chung (`js/khothem.js`, `KHO.KC`); lớp 1–2 mỗi lớp ~10 câu.
- [x] (22/12) Rung chuông vàng: câu ghi bảng (câu 5, 10, 15, 20).

## 2026-12-14
- [x] Kho dạng toán kiểu Violympic (`js/vio.js`, 26 dạng lớp 1–6, 3 mức: cấp trường / huyện / tỉnh): cấu tạo số, lập số, đếm số, thêm bớt, tìm x nhiều bước,
      dãy số, tính nhanh, lịch, đồng hồ, tổng – hiệu ẩn, tổng – tỉ, tuổi, trồng cây, hình ghép, đếm hình, đánh số trang, TBC, chia hết, phân số, phần trăm,
      chuyển động, dời dấu phẩy, chu kì, hình tròn. Học theo dạng của đề luyện thi công khai, câu tự sinh. Có ở Nâng cao (mảng "Dạng thi Violympic").
- [x] Luyện thi: độ khó tăng theo vòng (1–3 cấp trường, 4–7 huyện, 8–10 tỉnh); đề thi thử trường / huyện / tỉnh lấy mức tương ứng.
      Toán thêm bài "Đi tìm kho báu" (10 bài toán có lời điền số). Tiếng Việt thêm "Trâu vàng uyên bác" (gõ chữ / tiếng còn thiếu, không dấu cũng được),
      "Sắp xếp câu thành đoạn văn". Kho `js/thibank.js`.
- [x] Bài học thường: 2 câu cuối là "🔥 Câu nâng cao" cùng mạch kiến thức (Toán theo tên bài; Tiếng Việt, Tiếng Anh theo lớp). Phòng thi giữ mức sách giáo khoa.
- [x] (19/12) Thêm câu cho kho: Trâu vàng +52, chính tả +35 cặp, đồng nghĩa +22, trái nghĩa +26, thành ngữ +15, điền tục ngữ +15, xếp câu, câu tiếng Anh (`js/khothem.js`).
- [x] (22/12) Dạng Violympic lớp 7–9: 17 dạng (`js/vio2.js`).
- [x] Đảo Gấu (`js/island.js`): thế giới khối vuông 10 × 10, chồng 6 tầng, xem nổi 3D, xoay, đào khối, lưới phẳng; học bài nhận khối theo môn
      (tối đa 30 khối/ngày, trò chơi không cho khối), khối hiếm khi làm tốt; 11 công trình mẫu có thưởng lá tre; xem đảo anh chị em. Nút ở làng.
- [x] (14/12, chiều) Xong các mục vui chơi đã đề xuất:
      Tủ đồ của Gấu (`js/wardrobe.js`): 46 món ở 6 chỗ (mũ, kính, cổ, tay cầm, bạn đồng hành, hiệu ứng), mua bằng lá tre hoặc mở theo thành tích, đồ mùa lễ;
      Gấu mặc đồ ở mọi trang. Xưởng huy hiệu pixel 12 × 12 (màu mở theo số huy hiệu), đeo cạnh tên ở làng hoặc trên cổ Gấu.
      Hầm mỏ kiến thức (`js/mine.js`): trả lời đúng để đập đá, khoáng sản → lá tre + khối Đảo Gấu, 12 hóa thạch kèm điều thú vị, tầng sâu dần;
      10 lượt cuốc/ngày + 3 lượt mỗi lượt học (tối đa 40).
      Vượt chướng ngại (`js/obby.js`): 6 đường, câu hỏi có đếm giờ, rơi về cờ, 3 tim.
      Đảo Gấu: rộng 12/14/16 ô khi lên level 10/20/35, khối mùa lễ (Noel, Tết, Trung thu, hè) + 4 công trình mùa, nút 📸 chụp ảnh đảo (tải file PNG).
      Phiêu lưu: tab 🏪 Cửa hàng (mua đồ vùng đã tới, lò rèn nâng cấp +5), tab 🔥 Boss tuần (mỗi ngày 1 lượt 10 câu, máu Boss cộng dồn cả tuần).
- [x] (14/12, tối) Trang chủ chia 3 khu (`js/hub.js`): 📚 Khu học tập · 🎪 Khu vui chơi · 🐼 Nhà của Gấu, mở web luôn vào Khu học tập.
      Muốn chơi phải học: Khu vui chơi khóa tới khi học xong 1 bài trong ngày; vé chỉ có khi học (1 vé, đạt từ 8/10 được 2 vé; Đấu trường không cho vé);
      trò chơi, mỗi trận Phiêu lưu, mỗi lượt Vượt chướng ngại tốn 1 vé (Boss tuần không tốn); Hầm mỏ bỏ 10 lượt cuốc cho sẵn, mỗi lượt học được 3 lượt.
- [x] (19/12) Thi đua Boss tuần giữa các bé (`raceCard` trong adventure.js), hóa thạch 12 → 24, đường chướng ngại 6 → 8, cột bên hiện ở Hầm mỏ / Tủ đồ / Vượt chướng ngại, Luyện thi có bảng thi đua nhà mình, dạng "Leo dốc" và "Đập dế" (vòng chia hết cho 3 và chia 3 dư 2, bài cuối mỗi vòng).

## 2026-12-15
- [x] Đề GK/CK lớp 1–5 theo cấu trúc đề thật; bài học có đồng hồ đếm ngược (tắt được ở Góc phụ huynh).
- [x] (22/12) Đề lớp 6–9 theo cấu trúc đề thật (`js/dethi3.js`, `js/dethi3v.js`).
- [x] Vượt chướng ngại 3D (`js/obby3d.js`, Three.js). Luật lá tre theo điểm: dưới 5 điểm bị trừ, 10/10 được nhiều nhất.
- [ ] Thử Vượt chướng ngại 3D trên điện thoại thật (độ mượt, nút bấm).
- [x] (16/12 đã làm, xem docs/phien-2026-12-16.md) Soát phạm vi đề GK/CK lớp 1–5 theo mục lục: bài toán lời văn, đặt tính, biểu thức mới chia theo học kì, chưa tách giữa kì / cuối kì; câu mức 3 có câu ngoài chương trình.
- [x] (16/12) Đề Tiếng Anh: sửa câu "This is a/an …" với danh từ không đếm được, số nhiều.
- [x] (22/12) Thang điểm: đã đối chiếu đề Toán 1 (35 phút), Toán 7 và Văn 7 thật. Thang điểm Tiếng Anh 6–9 vẫn tự ước lượng.
- [x] (19/12) Vượt chướng ngại 3D, đường 4 và 6: nguyên nhân là bệ bật bay xa 6,6 đơn vị mà bục đáp chỉ rộng ~3. Đã nới bục đáp (và đặt cách bệ ~5,4), `node tools/obbycheck.js .` kiểm tra mọi bục đều nhảy qua được (0 lỗi). Chưa ai chơi thật bằng tay.

## 2026-12-19
- [x] Đảo Gấu 3D (`js/island3d.js`): đi, nhảy, đặt / đào khối ngay trên đảo, ngày đêm, biển, đảo nhỏ, chụp ảnh. Chưa thử trên điện thoại thật.
- [x] (19/12) Giới hạn khu vui chơi: xong 5 nhiệm vụ ngày + 1 đề Luyện thi khó. Phiêu lưu trên Đảo 3D (`js/island3d2.js`): dân làng + 9 nhiệm vụ, 3 đảo phụ + rương, thuyền, chế tạo, vườn tre, gửi quà. Chưa thử trên điện thoại thật; câu chuyện mới có 9 nhiệm vụ, có thể thêm chương mới.
- [x] (đã làm gần hết, xem dòng trên) Ý cho Đảo Gấu (đã đề xuất với user, làm theo thứ tự): dân làng (thú khối) giao nhiệm vụ có cốt truyện → đảo phụ + hang động có rương, cổng câu hỏi
      → chế tạo (gỗ, đá, quặng từ Hầm mỏ ghép thành cuốc, thuyền, đuốc) → nông trại + thú nuôi (cây lớn khi học bài) → chơi cùng anh chị em (thăm đảo, để quà, xây chung).
      Giữ luật: muốn chơi nhiều phải học nhiều (khối, vé, quà đều đến từ việc học).

## 2026-12-19 (tối)
- [x] Lớp 3, 5: bài nghe Tiếng Anh cả đoạn, 8 dạng Toán Hình học / Thống kê mức khó.
- [x] Kho câu hỏi: `js/khothem.js` (nạp trước thibank.js), cắm vào `rcv.js`, `thibank.js`, `luyenthi.js`.
- [x] Khu vui chơi: thi đua Boss tuần, hóa thạch, đường chướng ngại 7–8, cột bên, Leo dốc / Đập dế, chương 2 Đảo 3D (19 nhiệm vụ).
- [ ] Chưa thử trên điện thoại thật: bài nghe (giọng đọc), Leo dốc / Đập dế, đường 7–8, chương 2 Đảo 3D.
- [ ] Chưa làm: PWA, tên miền riêng.

## 2026-12-21
- [x] Môn mới: Tự nhiên và Xã hội, Tin học, Công nghệ lớp 3; Khoa học, Lịch sử và Địa lí, Tin học, Công nghệ lớp 5 (ôn theo bài + đề GK/CK).

## 2026-12-22
- [x] Xong các mục học tập còn dang dở (xem các dòng ghi 22/12 ở trên).
- [x] Đọc soát toàn bộ câu hỏi các môn mới. Sửa bộ đọc ngân hàng (`monkhac.js`): 3 câu Tin học lớp 5 có dấu "=" trong đề từng hiện sai. Quảng Ninh là thành phố trực thuộc Trung ương từ 1/9/2026.
- [x] Toán 7: "Tìm x, biết …" thay cho "Giải phương trình" (khái niệm lớp 8).
- [ ] Số khẩn cấp 113 / 114 / 115 đang được gộp dần về 113. Khi 114, 115 ngừng hẳn thì sửa ở mk3.js, mk5b.js, rcv.js.
- [ ] Đề lớp 6–9: phạm vi chương của từng kì và thang điểm Tiếng Anh là ước lượng. Nên nhờ giáo viên xem.

## 2026-12-22 (sửa phần học tập theo 7 nhóm)
- [x] Nhóm 1: câu sai, câu có hai đáp án đúng, số liệu vô lí.
- [x] Nhóm 2: bài lệch nội dung, vượt lớp – Toán lớp 3, 5 (`js/math35.js`), đề và khu Nâng cao Tiếng Anh lớp 5 (`js/en5.js`).
- [x] (23/12) Nhóm 3: thêm bài đọc Tiếng Việt lớp 3, 5; lời giải đọc hiểu có giải thích.
- [x] (23/12) Nhóm 4: thêm dạng câu, bài toán có lời văn cho Toán lớp 3, 5.
- [x] (23/12) Nhóm 5: thêm câu cho các môn mới lớp 3, 5.
- [x] (23/12) Nhóm 6: luyện viết đoạn, viết bài văn trong bài học Tiếng Việt.
- [x] (23/12) Nhóm 7: thêm câu Ngữ văn 6–9.

## 2026-12-23 (bổ sung sau 7 nhóm)
- [x] Góc phụ huynh: "Con học theo tuần" (số câu, tỉ lệ đúng, thời gian, theo môn, 8 tuần) và "Dạng bài con hay sai" (câu sai gần nhất, nút cho con luyện lại). Số liệu ghi từ 23/12, không tính trò chơi.
- [x] Toán lớp 1, 2, 4, 6, 7, 8: thêm câu cho 23 bài ít câu (`js/toanthem.js`); sửa hình thoi vẽ giống hình vuông.
- [x] Ngữ văn 6–9: mỗi đợt GK1, CK1, GK2, CK2 có 4 đề riêng, không dùng chung bài đọc (`js/vande.js`, thêm 40 văn bản, 64 đề bài văn).
- [x] Ngữ văn 6–9: khu Nâng cao 15 dạng + đề thi thử học sinh giỏi (`js/advvan.js`); bài học Ngữ văn có 2 câu nâng cao ở cuối.
- [ ] User bỏ qua: đọc soát bằng mắt đề GK/CK lớp 1, 2, 4.

## 2026-12-23 (rà soát toàn bộ trang web, trừ app điện thoại)
- [x] Đồng bộ tài khoản: hai máy cùng học không còn ghi đè tiến độ của nhau (`js/cloud.js`, kiểm tra `node tools/cloudcheck.js .`).
- [x] Toán: sửa bài lệch nội dung, "Viết số thành tổng", cách viết công thức; thêm kiểu câu và bài toán lời văn cho lớp 1, 2, 4 (`js/toanthem2.js`), lớp 6–9 (`js/toanthem3.js`).
- [x] Tiếng Việt lớp 1, 2, 4: thêm 75 bài đọc (`js/docthem2.js`), mỗi chủ điểm có từ 5 bài. Bài học lớp 2, 4 mở đầu bằng 3 câu đọc hiểu như lớp 3, 5. Kiểm tra `node tools/doccheck.js . [dai]`.
- [ ] Để sau (user dặn): app cài trên điện thoại Android và iOS.

## 2026-12-24 (rà lại, bổ sung Toán lớp 3, 5)
- [x] Toán lớp 3 (10 bài, `js/toanthem4.js`) và lớp 5 (13 bài, `js/toanthem5.js`) trước chỉ có 2–7 kiểu câu, nay mỗi bài từ 17 kiểu. Kiểm tra `node tools/toancheck.js . te`, `node tools/mathvar.js . <lớp>`.
- [ ] Còn bài dưới 8 kiểu câu: Toán lớp 1 (6 bài), 2 (5), 4 (24), 6 (22), 7 (12), 8 (18), 9 (12).
- [x] Tiếng Anh lớp 3, 5 (`js/en35.js`): câu riêng cho 40 Unit (từ vựng, điền từ, chọn câu đúng, hỏi – đáp, nghe, đọc hiểu, xếp từ) có lời giải; thẻ Trọng tâm cho từng Unit. Bài ít nhất có khoảng 65 câu khác nhau. Kiểm tra: `node tools/encheck.js .`.
- [x] Ôn câu sai (`js/onsai.js`): câu con làm sai tự quay lại sau 1, 3, 7 ngày; thẻ ở trang chủ, danh sách ở Góc phụ huynh. Kiểm tra `node tools/onsaicheck.js .`.
- [x] Lộ trình ôn cuối kì 1 và cuối năm, lớp 1–9 (`js/onthi.js`): 14 chặng, điền ngày thi thì tự chia nhịp. Kiểm tra `node tools/onthicheck.js .`.
- [x] Sửa phạm vi đề cuối kì Toán lớp 9 (`cuts` trong `js/dethi.js`): học kì 1 là chương I–V, học kì 2 từ chương VI.
- [ ] Đã đề xuất với user: xem lại độ dài Tháp.

## 2026-12-23 (nâng cấp khu vui chơi)
- [x] Phiêu lưu: bản đồ đường mòn, cốt truyện 8 vùng, rương, đường dễ / khó, chiêu của quái, Boss đổi chiêu, quái bóng (câu từng sai quay lại), thú cưng lớn nhờ học, sưu tập quái, Tháp thử thách (`js/advdata.js`, `js/adventure.js`). Kiểm tra `node tools/advcheck2.js .`.
- [x] Vượt chướng ngại 3D: thêm 8 đường hạng khó (9–16), tính giờ, kỉ lục nhà mình. Đã cho máy tự chạy qua cả 8 đường. Kiểm tra `node tools/obbycheck.js .`.
- [x] Đồng bộ: tiến độ Phiêu lưu và Vượt chướng ngại ở hai máy được gộp, giữ kết quả tốt nhất.
- [x] Vượt chướng ngại, đợt 2: Đường của tuần (tự đổi mỗi thứ Hai, cả nhà chạy chung), Đường vô tận, vật cản mới (thang nâng, bục co giãn, cổng tia sáng), xu đổi 8 món đồ.
- [x] Tháp, đợt 2: 6 khu, mỗi khu 10 tầng có quái và trùm riêng; tầng nghỉ chọn phép giúp, kho báu, đố nhanh.
- [x] Phiêu lưu phần 2: thêm 4 vùng (9–12), 24 quái, 12 món đồ, 3 chiêu mới, truyện tiếp.

## 2026-12-26
- [x] Môn khác lớp 4: Khoa học, Lịch sử và Địa lí, Tin học, Công nghệ; Đạo đức lớp 3, 4, 5 (`mk4*.js`, `mkdd.js`).
- [x] Toán lớp 1, 2, 4, 6–9: mọi bài có từ 8 kiểu câu trở lên (`toanthem6.js`, `toanthem7.js`).
- [x] Tiếng Anh: thẻ Trọng tâm cho mọi Unit lớp 1–9 (`entips.js`); ngữ pháp theo Unit lớp 4, 6, 8, 9 sửa cho khớp sách (`UNIT_GR`).
- [x] Tháp: nghỉ giữa chừng rồi leo tiếp không tốn vé. Mục tiêu tuần cả nhà (`nha.js`). Tết của Gấu, tự mở 15/1–25/2 (`tet.js`). Chỉnh độ khó ở Góc phụ huynh. Kiểm tra: `node tools/vuicheck.js .`.
- [x] Môn khác lớp 1, 2 (Tự nhiên và Xã hội, Đạo đức: `mk12.js`) và lớp 6–9 (Khoa học tự nhiên `khtn6–9.js`, Lịch sử và Địa lí `lsdl6–9.js`, GDCD `gdcd.js`, Tin học `tin67.js`, `tin89.js`, Công nghệ `cn69.js`). Tin học có đủ từ lớp 3 đến lớp 9.
- [x] Đề giữa kì / cuối kì môn khác lớp 6–9: 45 phút, 12 câu chọn + 2 câu Đúng/Sai (4 ý cùng bài) + 1 nối cột + 2 tự luận (Tin: 2 bài thực hành). Câu trộn nhiều bài có ghi kèm tên bài.
- [ ] Công nghệ 9 mới có Định hướng nghề nghiệp và mô đun Lắp đặt mạng điện; chưa có Trồng cây ăn quả, Chế biến thực phẩm.
- [ ] Tên bài Tự nhiên và Xã hội lớp 1 chưa đối chiếu với sách.
- [ ] Âm nhạc, Mĩ thuật, Giáo dục thể chất, Hoạt động trải nghiệm: chưa làm.
- [ ] Phần phát âm ghi trong thẻ Trọng tâm Tiếng Anh lớp 6–9 chưa đối chiếu với sách.
- [ ] Độ khó Dễ / Khó mới đặt theo ước lượng, chưa đo khi bé chơi thật.

## 2026-12-27
- [x] Khu Python riêng, không chia theo lớp (`js/python.js`, `pyrun.js`, `pydata.js`, `pybai.js`): 7 chặng 36 bài, 24 thử thách, Sân chơi viết mã, Sổ tay, phần cho bố mẹ. Bé viết và chạy mã ngay trên web, có rùa vẽ tranh. Kiểm tra `node tools/pycheck.js .`.
- [ ] Chưa thử khu Python trên điện thoại thật (gõ mã bằng bàn phím cảm ứng).
- [ ] Thể lệ Tin học trẻ trong phần cho bố mẹ lấy từ quy chế 2025; có bản mới thì cập nhật (`PYD.INFO` trong `js/pybai.js`).
- [x] Phòng thực hành Tin học (`js/thtin.js`, `khoi.js`, `khoiui.js`, `thkhoi.js`, `thdata.js`): 81 bài cho mọi bài Tin học lớp 3, 4, 5, có bàn ghép khối lệnh kiểu Scratch và Sân chơi. Kiểm tra `node tools/thcheck.js .`.
- [ ] Tin học lớp 6–9: mới có thực hành cho phần lập trình; bảng tính (lớp 7, 8), sơ đồ tư duy (lớp 6) chưa có.
- [ ] Chưa thử kéo thả khối lệnh trên điện thoại, máy tính bảng thật.
- [x] (30/12) Nhật ký từng ngày cho bố mẹ (`js/nhatky.js`) và luật khu vui chơi mới: 3 đề đủ 3 môn, có 1 đề khó → 60 phút; thêm 1 đề → 30 phút (`js/hub.js`). Kiểm tra `node tools/nkcheck.js .`.
