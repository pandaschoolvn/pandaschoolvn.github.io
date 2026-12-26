/* PandaSchool – ngân hàng Tin học lớp 8, 9 (Kết nối tri thức), tự soạn. Bài 8a–11a / 8b–11b (lớp 8), 9a–13a / 9b–13b (lớp 9): sách cho trường chọn một nhánh. Cú pháp xem monkhac.js */
'use strict';
MK.add(8, 'tin', { gk1: [1, 5], ck1: [1, 7], gk2: [8, 12], ck2: [8, 16] }, [
  ['Chủ đề 1. Máy tính và cộng đồng', [
    [1, 'Lược sử công cụ tính toán', ['Pascal chế tạo máy cộng cơ học Pascaline (1642); Babbage thiết kế máy tính đa năng (1837).', 'Các thế hệ máy tính điện tử: đèn điện tử chân không → bóng bán dẫn → mạch tích hợp → vi xử lí → trí tuệ nhân tạo.'], 'Máy tính điện tử ngày càng nhỏ, nhanh, tiết kiệm điện hơn.', `
      Người chế tạo máy cộng cơ học Pascaline là = Blaise Pascal | Charles Babbage | John von Neumann | Alan Turing
      Máy tính thế hệ thứ nhất dùng linh kiện = đèn điện tử chân không | bóng bán dẫn | mạch tích hợp | vi xử lí
      Ai được coi là người đặt nền móng cho máy tính đa năng với Máy phân tích? = Charles Babbage | Blaise Pascal | Isaac Newton | Thomas Edison
      Bộ vi xử lí là đặc trưng của máy tính thế hệ = thứ tư | thứ nhất | thứ hai | thứ ba
      Kiến trúc máy tính lưu chương trình trong bộ nhớ gắn với tên tuổi = John von Neumann | Blaise Pascal | James Watt | Albert Einstein
      Công cụ tính toán có từ thời cổ đại là = bàn tính | máy tính bảng | máy tính bỏ túi | điện thoại
      + ENIAC là một máy tính điện tử thời kì đầu.
      + Máy tính thế hệ đầu to bằng cả căn phòng.
      + Bóng bán dẫn nhỏ và ít toả nhiệt hơn đèn điện tử.
      - Pascaline là máy tính điện tử. # Pascaline là máy cơ học.
      - Càng về sau máy tính càng to và nặng. # Ngược lại, máy ngày càng nhỏ gọn.
      - Máy tính thế hệ thứ nhất dùng mạch tích hợp. # Mạch tích hợp là thế hệ thứ ba.
      ~ Thế hệ 1 = đèn điện tử chân không
      ~ Thế hệ 2 = bóng bán dẫn
      ~ Thế hệ 3 = mạch tích hợp
      ~ Thế hệ 4 = vi xử lí
      > Sắp xếp theo thời gian : Bàn tính > Máy Pascaline > Đèn điện tử > Bóng bán dẫn > Vi xử lí
      T Máy tính đã thay đổi việc học tập của con như thế nào? Nêu hai ví dụ. = Tra cứu, học trực tuyến, soạn bài, tính toán nhanh…`],
  ]],
  ['Chủ đề 2. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin', [
    [2, 'Thông tin trong môi trường số', ['Thông tin số dễ sao chép, sửa đổi, lan truyền nhanh, khó xoá bỏ hoàn toàn, độ tin cậy khác nhau.', 'Đánh giá độ tin cậy: ai đăng, nguồn nào, thời gian, có căn cứ không.'], 'Tên miền .gov.vn là của cơ quan nhà nước Việt Nam.', `
      Nguồn nào đáng tin cậy nhất về dịch bệnh? = Trang web của Bộ Y tế | Bài đăng ẩn danh | Tin nhắn chuyển tiếp | Quảng cáo thuốc
      Đặc điểm của thông tin số là = dễ sao chép và lan truyền | không ai sửa được | chỉ xem được một lần | luôn luôn đúng
      Tên miền .gov.vn thường thuộc về = cơ quan nhà nước | cửa hàng bán lẻ | trang cá nhân | công ty trò chơi
      Muốn kiểm tra một tin, con nên = so sánh với nhiều nguồn tin cậy | xem có nhiều hình không | đếm số bình luận | tin ngay vì bạn gửi
      Bản quyền thông tin số nghĩa là = tác giả có quyền với sản phẩm của mình | ai tải về là của người đó | được sửa và bán thoải mái | chỉ áp dụng cho sách giấy
      Thông tin đã đăng lên mạng thường = khó xoá hoàn toàn | tự mất sau một ngày | chỉ người đăng thấy | không thể sao chép
      + Thông tin số có nhiều dạng: chữ, ảnh, âm thanh, video.
      + Ngày đăng giúp biết thông tin còn mới hay không.
      + Trích dẫn nguồn là tôn trọng tác giả.
      - Tin có nhiều lượt chia sẻ thì chắc chắn đúng. # Tin giả cũng lan rất nhanh.
      - Ảnh trên mạng không thể bị chỉnh sửa. # Ảnh rất dễ bị cắt ghép.
      - Thông tin số chỉ do cơ quan nhà nước tạo ra. # Ai cũng có thể tạo ra.
      ~ .gov.vn = cơ quan nhà nước
      ~ .edu.vn = cơ sở giáo dục
      ~ .com = thường là trang thương mại
      T Nêu ba câu hỏi con tự đặt ra để kiểm tra một tin trên mạng. = Ai đăng? Nguồn từ đâu? Đăng khi nào? Nơi khác có đưa không?`],
    [3, 'Thực hành: Khai thác thông tin số', ['Xác định mục đích → chọn từ khoá → tìm → đánh giá → tổng hợp, ghi nguồn.', 'Có thể lọc kết quả theo thời gian, loại dữ liệu, tên miền.'], 'Phân biệt sự kiện (kiểm chứng được) với ý kiến cá nhân.', `
      Muốn chỉ tìm trong trang của cơ quan nhà nước, thêm vào từ khoá = site:gov.vn | in đậm | màu xanh | trang 2
      Câu nào là ý kiến cá nhân? = Phim này hay nhất từ trước đến nay | Nước sôi ở 100 °C ở áp suất thường | Hà Nội là thủ đô Việt Nam | Một tuần có bảy ngày
      Câu nào là sự kiện kiểm chứng được? = Đỉnh Phan-xi-păng ở tỉnh Lào Cai | Món này ngon nhất | Màu tím đẹp nhất | Mùa thu buồn nhất
      Bài báo cáo dùng số liệu trên mạng thì cần = ghi rõ nguồn và thời gian | sửa số cho đẹp | giấu nơi lấy số liệu | bỏ hết đơn vị
      Bước đầu tiên khi tìm thông tin cho một bài tập là = xác định cần biết điều gì | in kết quả đầu tiên | vẽ trang bìa | chép bài của bạn
      Hai nguồn đưa số liệu khác nhau, con nên = xem nguồn chính thức và ngày đăng | chọn số lớn hơn | lấy trung bình cộng | chọn nguồn có ảnh đẹp
      + Có thể dùng nhiều từ khoá khác nhau cho một chủ đề.
      + Thông tin cũ có thể không còn chính xác.
      + Cần chọn lọc trước khi đưa vào bài.
      - Chép nguyên một trang web là đủ cho bài báo cáo. # Phải đọc, chọn lọc, tổng hợp bằng lời của mình.
      - Quảng cáo luôn là nguồn khách quan. # Quảng cáo nhằm bán hàng.
      - Số liệu không cần ghi năm. # Số liệu thay đổi theo thời gian.
      ~ Sự kiện = kiểm chứng được bằng chứng cứ
      ~ Ý kiến = suy nghĩ của một người
      ~ Nguồn = nơi đăng tải thông tin
      > Các bước khai thác thông tin : Xác định mục đích > Tìm kiếm > Đánh giá > Tổng hợp và ghi nguồn
      T Con cần tìm dân số tỉnh mình. Nêu từ khoá và nguồn con chọn. = Từ khoá “dân số tỉnh … năm …”; nguồn: cơ quan thống kê, cổng thông tin tỉnh.`],
  ]],
  ['Chủ đề 3. Đạo đức, pháp luật và văn hoá trong môi trường số', [
    [4, 'Đạo đức và văn hoá trong sử dụng công nghệ kĩ thuật số', ['Vi phạm thường gặp: quay, chụp lén, ghi âm trái phép; sao chép không xin phép; đăng tin sai.', 'Sản phẩm số do mình tạo ra phải đúng pháp luật, có văn hoá, không gian dối.'], 'Mua phần mềm không có nghĩa là được sao chép, bán lại.', `
      Hành vi nào vi phạm đạo đức khi dùng điện thoại? = Quay lén bạn rồi đăng lên mạng | Gọi điện hỏi thăm ông bà | Đặt báo thức đi học | Tra từ điển
      Dùng bài thuyết trình của người khác và ghi tên mình là = gian dối, vi phạm bản quyền | tiết kiệm thời gian | học hỏi bạn bè | chia sẻ kiến thức
      Vào phòng thi, điện thoại phải = để ngoài theo quy định | để trong túi áo | bật sẵn máy ảnh | đưa bạn giữ hộ
      Muốn dùng bản nhạc của người khác trong video của mình, cần = xin phép hoặc dùng nhạc được cho phép | đổi tên bản nhạc rồi dùng | tăng tốc bản nhạc cho khác đi | không cần làm gì
      Đăng thông tin bịa đặt về người khác có thể = bị xử lí theo pháp luật | được khen thưởng | không sao vì là đùa | giúp người đó nổi tiếng
      Đang xem phim ở rạp, việc nào nên làm? = Tắt chuông điện thoại | Quay lại phim | Gọi điện nói to | Bật đèn pin
      + Cần xin phép trước khi chụp ảnh người khác.
      + Dùng phần mềm có bản quyền là tôn trọng tác giả.
      + Sản phẩm số cũng có tác giả.
      - Phần mềm bẻ khoá dùng thoải mái vì miễn phí. # Là vi phạm bản quyền, dễ dính mã độc.
      - Ghi âm lén bạn bè để trêu là vô hại. # Xâm phạm quyền riêng tư.
      - Chỉ người lớn mới phải giữ văn hoá trên mạng. # Ai dùng mạng cũng phải giữ.
      ~ Quay lén = xâm phạm quyền riêng tư
      ~ Dùng phần mềm lậu = vi phạm bản quyền
      ~ Ghi rõ nguồn = tôn trọng tác giả
      T Bạn con định đăng ảnh bạn khác đang ngủ gật trong lớp. Con sẽ nói gì? = Khuyên không đăng vì chưa được phép, làm bạn xấu hổ, xâm phạm hình ảnh cá nhân.`],
  ]],
  ['Chủ đề 4. Ứng dụng tin học', [
    [5, 'Sử dụng bảng tính giải quyết bài toán thực tế', ['Địa chỉ tương đối (A1) thay đổi khi sao chép; địa chỉ tuyệt đối ($A$1) giữ nguyên; địa chỉ hỗn hợp ($A1, A$1) giữ một phần.', 'Nhấn F4 để đổi nhanh kiểu địa chỉ.'], 'Dấu $ đứng trước phần nào thì phần đó được giữ cố định.', `
      Địa chỉ tuyệt đối của ô B3 là = $B$3 | B3 | $B3 | B$3
      Công thức A1*$C$1 ở ô B1, sao chép xuống B2 thành = A2*$C$1 | A1*$C$1 | A2*$C$2 | A1*C2
      Địa chỉ $A1 khi sao chép sang ô khác thì = giữ cột, hàng thay đổi | giữ hàng, cột thay đổi | giữ cả hai | thay đổi cả hai
      Phím giúp chuyển nhanh giữa các kiểu địa chỉ là = F4 | F1 | F5 | F12
      Tính tiền nhiều mặt hàng theo cùng một tỉ giá ở ô F1, trong công thức nên viết = $F$1 | F1 | F$2 | $G1
      Công thức A1+B1 ở C1, sao chép sang D1 thành = B1+C1 | A1+B1 | A2+B2 | C1+D1
      + Địa chỉ tương đối thay đổi theo vị trí ô nhận.
      + Địa chỉ B$2 giữ cố định hàng 2.
      + Dùng địa chỉ tuyệt đối khi nhiều công thức cùng dùng một ô.
      - $A$1 sẽ thành $A$2 khi sao chép xuống dưới. # Địa chỉ tuyệt đối không đổi.
      - Dấu $ dùng để đổi ô sang tiền đô la. # Dùng để cố định địa chỉ.
      - Sao chép công thức làm hỏng dữ liệu gốc. # Dữ liệu gốc giữ nguyên.
      ~ A1 = địa chỉ tương đối
      ~ $A$1 = địa chỉ tuyệt đối
      ~ $A1 = địa chỉ hỗn hợp
      T Vì sao tính tiền theo thuế suất chung ở ô E1 phải dùng $E$1? = Khi sao chép xuống, địa chỉ ô thuế phải giữ nguyên.`],
    [6, 'Sắp xếp và lọc dữ liệu', ['Sắp xếp (Sort) đổi thứ tự các hàng theo giá trị của một hay nhiều cột.', 'Lọc (Filter) chỉ hiện các hàng thoả điều kiện, các hàng khác tạm ẩn.'], 'Lọc không xoá dữ liệu.', `
      Muốn chỉ hiện học sinh lớp 8A trong danh sách khối 8, dùng lệnh = Filter | Sort | Merge | Print
      Muốn xếp điểm từ cao xuống thấp, dùng lệnh = Sort | Filter | Find | Freeze
      Sau khi lọc, các hàng không thoả điều kiện = tạm thời bị ẩn | bị xoá mất | chuyển sang trang khác | đổi màu đỏ
      Sắp xếp tăng dần với chữ nghĩa là theo thứ tự = A đến Z | Z đến A | dài đến ngắn | ngẫu nhiên
      Sắp theo Tổng điểm, nếu bằng nhau thì theo Tên là = sắp xếp theo nhiều cột | lọc theo một cột | gộp ô | định dạng số
      Lệnh Sort và Filter nằm ở thẻ = Data | View | Help | Page Layout
      + Có thể bỏ lọc để hiện lại toàn bộ dữ liệu.
      + Có thể lọc các số lớn hơn 8.
      + Khi sắp xếp cần chọn đủ các cột liên quan.
      - Lọc dữ liệu làm mất các hàng khác vĩnh viễn. # Chỉ ẩn tạm.
      - Chỉ sắp xếp được theo một cột duy nhất. # Có thể nhiều cột.
      - Sắp xếp làm thay đổi giá trị điểm của học sinh. # Chỉ đổi thứ tự hàng.
      ~ Sort = sắp xếp
      ~ Filter = lọc
      ~ Clear Filter = bỏ lọc
      T Nêu cách tìm năm bạn điểm cao nhất trong bảng điểm. = Sắp xếp giảm dần theo điểm rồi lấy 5 hàng đầu (hoặc lọc Top 5).`],
    [7, 'Trình bày dữ liệu bằng biểu đồ', ['Biểu đồ cột: so sánh; đoạn thẳng: xu hướng theo thời gian; hình quạt tròn: tỉ lệ phần trăm so với tổng.', 'Biểu đồ cần tiêu đề, chú giải, nhãn dữ liệu, tên trục.'], 'Dùng biểu đồ hình quạt để theo dõi thay đổi theo tháng là không phù hợp.', `
      Theo dõi nhiệt độ trong 12 tháng nên dùng biểu đồ = đoạn thẳng | hình quạt tròn | bảng chữ | sơ đồ tư duy
      Thể hiện tỉ lệ phần trăm các loại sách trong thư viện nên dùng = hình quạt tròn | đoạn thẳng | sơ đồ khối | bảng chữ cái
      So sánh số học sinh của bốn khối nên dùng = biểu đồ cột | bản đồ | hình quạt nhiều lớp | văn bản
      Phần cho biết màu nào ứng với dữ liệu nào là = chú giải | tiêu đề | trục đứng | lưới
      Tạo biểu đồ trong Excel vào thẻ = Insert | Data | Review | File
      Trước khi tạo biểu đồ, con phải = chọn vùng dữ liệu | in trang tính | đổi tên tệp | xoá tiêu đề
      + Dữ liệu trong bảng thay đổi thì biểu đồ tự cập nhật.
      + Biểu đồ giúp nhận ra xu hướng nhanh hơn bảng số.
      + Có thể đổi loại biểu đồ sau khi tạo.
      - Biểu đồ không cần tiêu đề. # Thiếu tiêu đề người xem khó hiểu.
      - Biểu đồ hình quạt luôn hợp với mọi dữ liệu. # Chỉ hợp khi so phần với tổng.
      - Tạo biểu đồ xong không sửa được nữa. # Sửa được mọi thành phần.
      ~ Biểu đồ cột = so sánh các giá trị
      ~ Biểu đồ đoạn thẳng = xu hướng theo thời gian
      ~ Biểu đồ hình quạt tròn = tỉ lệ so với tổng
      T Chọn loại biểu đồ cho: số cây trồng được của 4 lớp; giải thích. = Biểu đồ cột vì cần so sánh số lượng giữa các lớp.`],
    ['8a', 'Làm việc với danh sách dạng liệt kê và hình ảnh trong văn bản', ['Danh sách dấu đầu dòng (không cần thứ tự) và danh sách có thứ tự (1, 2, 3…).', 'Hình ảnh chèn vào văn bản có thể đổi kích thước, vị trí, cách bao quanh bởi chữ.'], 'Các bước làm một việc nên dùng danh sách có thứ tự.', `
      Các bước nấu cơm nên trình bày bằng = danh sách có thứ tự | danh sách dấu đầu dòng | biểu đồ quạt | một câu dài
      Danh sách đồ cần mang đi cắm trại nên dùng = dấu đầu dòng | công thức | hiệu ứng | biểu đồ cột
      Lệnh Bullets dùng để = tạo dấu đầu dòng | đánh số trang | chèn ảnh | tô màu chữ
      Lệnh Numbering dùng để = tạo danh sách có thứ tự | tính tổng | đếm số từ | đổi cỡ giấy
      Chèn hình khối (Shapes) vào văn bản dùng thẻ = Insert | Home | Review | View
      Để chữ bao quanh ảnh, chỉnh ở mục = Wrap Text | Line Spacing | Font | Find
      + Thêm một mục giữa danh sách thì số thứ tự tự cập nhật.
      + Có thể đổi kí hiệu đầu dòng.
      + Có thể vẽ hình khối ngay trong văn bản.
      - Danh sách liệt kê làm văn bản khó đọc hơn. # Giúp rõ ý, dễ đọc.
      - Ảnh chèn vào không thể thay đổi kích thước. # Có thể kéo các nút để đổi.
      - Phải tự gõ lại số khi xoá một mục. # Số tự động cập nhật.
      ~ Bullets = dấu đầu dòng
      ~ Numbering = đánh số thứ tự
      ~ Shapes = hình khối vẽ sẵn
      T Khi nào dùng danh sách có thứ tự, khi nào dùng dấu đầu dòng? = Có thứ tự khi trình tự quan trọng; dấu đầu dòng khi các ý ngang nhau.`],
    ['9a', 'Tạo đầu trang, chân trang cho văn bản', ['Đầu trang (Header) ở lề trên, chân trang (Footer) ở lề dưới; nội dung lặp lại trên các trang.', 'Số trang chèn bằng lệnh Page Number.'], 'Chỉ cần tạo một lần, nội dung hiện ở mọi trang.', `
      Phần nằm ở lề trên của trang văn bản là = Header | Footer | Body | Title
      Phần nằm ở lề dưới của trang văn bản là = Footer | Header | Sidebar | Cover
      Lệnh đánh số trang tự động là = Page Number | Word Count | Numbering | Page Color
      Nội dung thường đặt ở đầu trang là = tên tài liệu hoặc tên trường | toàn bộ bài văn | bảng tính nhiều cột | mật khẩu tệp
      Đầu trang, chân trang nằm ở thẻ = Insert | Data | Animations | Draw
      Sau khi soạn xong chân trang, quay lại phần nội dung bằng cách = nháy đúp vào vùng văn bản | xoá chân trang | tắt máy | nhấn phím F5
      + Nội dung đầu trang xuất hiện trên các trang.
      + Có thể đặt số trang ở giữa hoặc bên phải.
      + Trang bìa có thể để khác các trang còn lại.
      - Phải gõ số trang bằng tay từng trang. # Dùng lệnh đánh số tự động.
      - Chân trang chỉ chứa được chữ. # Chứa được cả hình ảnh, số trang.
      - Thêm trang mới thì số trang bị sai. # Số trang tự cập nhật.
      ~ Header = đầu trang
      ~ Footer = chân trang
      ~ Page Number = số trang
      T Con sẽ ghi gì ở đầu trang và chân trang của báo cáo nhóm? = Ví dụ đầu trang: tên trường, lớp; chân trang: tên nhóm, số trang.`],
    ['10a', 'Định dạng nâng cao cho trang chiếu', ['Màu sắc: chữ và nền tương phản, thống nhất trong cả bài.', 'Cỡ chữ: tiêu đề khoảng 40–50, nội dung không nhỏ hơn 18. Có thể đánh số trang, thêm chân trang.'], 'Không dùng quá 3 phông chữ, quá nhiều màu trong một bài.', `
      Nền xanh đậm nên dùng chữ màu = trắng | đen | xanh đậm | tím than
      Cỡ chữ nội dung trang chiếu không nên nhỏ hơn = 18 | 8 | 10 | 6
      Trong một bài trình chiếu nên dùng = ít phông chữ, thống nhất | mỗi trang một phông | mỗi chữ một màu | càng nhiều màu càng tốt
      Để nhấn mạnh một từ quan trọng, con nên = in đậm hoặc đổi màu từ đó | gạch bỏ từ đó | thu nhỏ từ đó | xoá các từ khác
      Chèn số trang cho bài trình chiếu dùng lệnh = Slide Number | Word Count | Sort | Spelling
      Màu nóng gồm = đỏ, cam, vàng | xanh dương, tím | xanh lá, lam | đen, xám
      + Màu sắc cần phù hợp với nội dung.
      + Tiêu đề nên có cỡ chữ lớn hơn nội dung.
      + Nên có khoảng trống trên trang chiếu.
      - Chữ vàng trên nền trắng rất dễ đọc. # Độ tương phản thấp, khó đọc.
      - Trang chiếu phải kín chữ mới đẹp. # Cần khoảng trống cho dễ nhìn.
      - Mỗi trang nên có một kiểu nền khác nhau. # Nên thống nhất.
      ~ Tương phản = chữ sáng trên nền tối
      ~ Thống nhất = cùng phông, cùng màu cả bài
      ~ Nhấn mạnh = làm nổi bật từ quan trọng
      T Nêu ba nguyên tắc chọn màu và chữ cho trang chiếu. = Tương phản, thống nhất, cỡ chữ đủ lớn, ít phông.`],
    ['11a', 'Sử dụng bản mẫu tạo bài trình chiếu', ['Bản mẫu (Template) có sẵn bố cục, màu sắc, hình nền; chỉ cần thay nội dung.', 'Có thể chèn đường liên kết tới tệp, trang chiếu khác hoặc trang web.'], 'Bản mẫu giúp nhanh, nhưng phải chọn mẫu hợp chủ đề.', `
      Bản mẫu trình chiếu là = bài có sẵn thiết kế để thay nội dung | bài đã in ra giấy | tệp âm thanh nền | trang tính có công thức
      Ưu điểm của bản mẫu là = tiết kiệm thời gian thiết kế | không cần nội dung | không cần máy tính | tự thuyết trình thay người
      Để nháy vào chữ mà mở một trang web, ta chèn = liên kết (Link) | hiệu ứng | bảng | số trang
      Chọn bản mẫu cho bài về môi trường, phù hợp nhất là mẫu = có hình cây, tông xanh lá | có hình ma quái | toàn màu đen | có hình bánh sinh nhật
      Tạo bài mới từ bản mẫu vào = File, chọn New | View, chọn Zoom | Home, chọn Find | Review, chọn Spelling
      Dùng bản mẫu tải trên mạng cần chú ý = nguồn an toàn và bản quyền | số lượt xem | tên người bán | độ dài tên tệp
      + Có thể đổi màu, phông của bản mẫu.
      + Liên kết có thể dẫn tới trang chiếu khác trong bài.
      + Có thể lưu bài của mình thành bản mẫu.
      - Đã dùng bản mẫu thì không sửa được gì. # Sửa được mọi thứ.
      - Bản mẫu nào cũng hợp với mọi chủ đề. # Phải chọn phù hợp.
      - Dùng bản mẫu thì không cần chuẩn bị nội dung. # Nội dung vẫn là quan trọng nhất.
      ~ Template = bản mẫu
      ~ Link = liên kết
      ~ Theme = bộ màu, phông, nền
      T Vì sao nên dùng bản mẫu? Cần lưu ý gì? = Nhanh, đẹp, thống nhất; chọn hợp chủ đề, chỉnh sửa, chú ý nguồn.`],
    ['8b', 'Phần mềm chỉnh sửa ảnh', ['Phần mềm chỉnh sửa ảnh giúp cắt, xoay, chỉnh màu, ghép ảnh (GIMP, Photoshop).', 'Ảnh được chỉnh theo từng lớp (layer), sửa lớp này không ảnh hưởng lớp khác.'], 'Nên giữ lại ảnh gốc, lưu bản sửa thành tệp khác.', `
      Phần mềm nào dùng để chỉnh sửa ảnh? = GIMP | Excel | Scratch | Windows Defender
      Lớp (layer) trong phần mềm sửa ảnh giống như = các tấm trong suốt chồng lên nhau | các trang sách rời | các ô trong bảng | các thư mục
      Trước khi sửa ảnh, con nên = giữ lại một bản ảnh gốc | xoá ảnh gốc ngay | in ảnh gốc ra | đổi tên máy
      Tệp ảnh thường có phần mở rộng = .jpg hoặc .png | .mp3 hoặc .wav | .docx hoặc .txt | .xlsx hoặc .csv
      Để xem rõ một chi tiết nhỏ của ảnh, dùng công cụ = phóng to (Zoom) | tẩy | xoay | thêm chữ
      Ghép ảnh bạn vào cảnh xấu để trêu là = vi phạm đạo đức | sáng tạo | luyện tập tốt | việc bình thường
      + GIMP là phần mềm miễn phí.
      + Có thể ẩn một lớp tạm thời.
      + Ảnh lưu dạng của phần mềm (.xcf) giữ được các lớp.
      - Sửa một lớp thì mọi lớp đều đổi. # Mỗi lớp độc lập.
      - Ảnh .jpg giữ được nhiều lớp. # .jpg gộp thành một lớp.
      - Ảnh đã sửa luôn phản ánh sự thật. # Ảnh có thể bị cắt ghép.
      ~ .xcf = tệp ảnh của GIMP có các lớp
      ~ .jpg = ảnh nén một lớp
      ~ Zoom = phóng to, thu nhỏ
      T Nêu hai lợi ích của việc dùng lớp khi sửa ảnh. = Sửa riêng từng phần, dễ ẩn, hiện, đổi thứ tự, không hỏng ảnh gốc.`],
    ['9b', 'Thay đổi khung hình, kích thước ảnh', ['Cắt (crop) để bỏ phần thừa; xoay để ảnh thẳng; co giãn (scale) để đổi kích thước.', 'Giữ tỉ lệ rộng – cao để ảnh không méo.'], 'Phóng to ảnh nhỏ quá mức thì ảnh bị vỡ, mờ.', `
      Công cụ Crop dùng để = cắt bỏ phần thừa của ảnh | đổi màu ảnh | thêm chữ vào ảnh | in ảnh
      Ảnh chụp bị nghiêng, con dùng công cụ = xoay (Rotate) | tẩy | tô màu | thêm chữ
      Đổi kích thước mà ảnh không bị méo thì cần = giữ nguyên tỉ lệ rộng và cao | chỉ kéo chiều ngang | chỉ kéo chiều dọc | tăng độ sáng
      Phóng to quá nhiều một ảnh nhỏ sẽ làm ảnh = bị mờ, vỡ hình | rõ nét hơn | nhẹ hơn | đổi thành đen trắng
      Độ phân giải của ảnh thường tính theo = số điểm ảnh | số màu bút | số trang | số giây
      Ảnh 800 × 600 thu nhỏ một nửa mỗi chiều còn = 400 × 300 | 800 × 300 | 400 × 600 | 200 × 150
      + Cắt ảnh có thể làm chủ thể nổi bật hơn.
      + Thu nhỏ ảnh giúp giảm dung lượng tệp.
      + Có thể lật ảnh theo chiều ngang.
      - Cắt ảnh làm tăng số điểm ảnh. # Cắt làm giảm số điểm ảnh.
      - Kéo giãn một chiều không làm méo ảnh. # Ảnh sẽ bị méo.
      - Ảnh càng to thì tệp luôn càng nhẹ. # Thường nặng hơn.
      ~ Crop = cắt ảnh
      ~ Rotate = xoay ảnh
      ~ Scale = đổi kích thước ảnh
      T Con cần ảnh thẻ từ ảnh chụp cả người. Nêu cách làm. = Mở ảnh, cắt phần đầu và vai theo tỉ lệ, chỉnh kích thước, lưu tệp mới.`],
    ['10b', 'Thêm văn bản, tạo hiệu ứng cho ảnh', ['Chữ được thêm thành một lớp riêng, có thể đổi phông, cỡ, màu.', 'Có thể chỉnh độ sáng, độ tương phản và dùng bộ lọc tạo hiệu ứng.'], 'Chữ trên ảnh phải dễ đọc: tương phản với nền ảnh.', `
      Khi thêm chữ vào ảnh, phần mềm tạo ra = một lớp mới chứa chữ | một tệp văn bản | một thư mục | một trang web
      Ảnh chụp trong phòng bị tối, con nên = tăng độ sáng | giảm độ sáng | cắt đôi ảnh | thêm chữ đen
      Tăng độ tương phản làm cho = vùng sáng và vùng tối khác nhau rõ hơn | ảnh to hơn gấp nhiều lần | ảnh có thêm người | chữ trong ảnh tự sửa lỗi
      Làm mờ phần nền để = chủ thể nổi bật | ảnh nặng thêm | mất chủ thể | đổi tên ảnh
      Chữ trên nền trời xanh nhạt nên dùng màu = đậm, tương phản | xanh nhạt | trong suốt | giống hệt nền
      Hiệu ứng có sẵn trong phần mềm sửa ảnh gọi là = bộ lọc (Filter) | thư mục | trang chiếu | hàm
      + Có thể di chuyển lớp chữ tới vị trí khác.
      + Có thể chuyển ảnh màu sang đen trắng.
      + Dùng hiệu ứng vừa phải ảnh sẽ đẹp hơn.
      - Chữ thêm vào ảnh không sửa được nữa. # Khi còn lớp chữ thì sửa được.
      - Càng nhiều bộ lọc ảnh càng thật. # Lạm dụng làm ảnh giả tạo.
      - Giảm độ sáng làm ảnh sáng hơn. # Làm ảnh tối đi.
      ~ Brightness = độ sáng
      ~ Contrast = độ tương phản
      ~ Blur = làm mờ
      T Con làm thiệp chúc mừng cô từ một bức ảnh. Nêu các bước. = Mở ảnh, cắt, chỉnh sáng, thêm lời chúc, chỉnh chữ, lưu.`],
    ['11b', 'Thực hành tổng hợp', ['Làm một sản phẩm ảnh hoàn chỉnh: chọn ảnh, cắt, chỉnh màu, ghép, thêm chữ, xuất tệp.', 'Lưu bản làm việc (có lớp) và xuất bản .png hoặc .jpg để chia sẻ.'], 'Ảnh có người khác phải được người đó đồng ý.', `
      Để chia sẻ ảnh lên mạng, nên xuất ra dạng = .png hoặc .jpg | .docx | .mp3 | .xlsx
      Vì sao cần lưu thêm tệp có các lớp? = Để sau này còn sửa được | Để ảnh nhẹ hơn | Để in nhanh hơn | Để không ai xem được
      Áp phích tuyên truyền tốt cần = hình rõ, chữ ngắn gọn, dễ đọc | thật nhiều chữ nhỏ | hình không liên quan | màu chữ giống nền
      Ảnh .png có ưu điểm = giữ được nền trong suốt | phát được âm thanh | chạy được công thức | tự thêm chữ
      Dùng ảnh tải trên mạng làm áp phích cần = kiểm tra quyền sử dụng, ghi nguồn | xoá tên tác giả trên ảnh | đổi tên tệp là đủ | che dấu bản quyền
      Trước khi nộp sản phẩm, con nên = xem lại chính tả và bố cục | xoá tệp gốc đi | tăng dung lượng tệp | tắt phần mềm
      + Nên phác thảo bố cục trước khi làm.
      + Có thể ghép nhiều ảnh vào một sản phẩm.
      + Có thể xin góp ý của bạn rồi chỉnh sửa.
      - Sản phẩm ảnh đẹp phải dùng hết mọi hiệu ứng. # Dùng vừa đủ.
      - Xuất ảnh .jpg xong vẫn sửa được từng lớp. # Các lớp đã bị gộp.
      - Ảnh của bạn bè thì dùng tự do. # Cần bạn đồng ý.
      ~ Bước đầu = lên ý tưởng, chọn ảnh
      ~ Bước giữa = cắt ghép, chỉnh màu, thêm chữ
      ~ Bước cuối = kiểm tra, xuất tệp
      T Mô tả một áp phích “Trồng cây xanh” con muốn làm. = Nêu hình ảnh, khẩu hiệu, màu sắc, bố cục hợp lí.`],
  ]],
  ['Chủ đề 5. Giải quyết vấn đề với sự trợ giúp của máy tính', [
    [12, 'Từ thuật toán đến chương trình', ['Chương trình là bản mô tả thuật toán bằng ngôn ngữ lập trình.', 'Quá trình: xác định đầu vào, đầu ra → thuật toán → chương trình → chạy thử.'], 'Kịch bản trong Scratch cần sự kiện để bắt đầu, ví dụ “khi bấm lá cờ”.', `
      Khối thường dùng để bắt đầu chương trình Scratch là = khi bấm vào lá cờ | dừng tất cả | nói xin chào | xoá tất cả
      Vẽ hình vuông cạnh 100 bước, lặp 4 lần: di chuyển 100 bước rồi quay = 90 độ | 60 độ | 120 độ | 45 độ
      Vẽ tam giác đều trong Scratch, mỗi lần quay = 120 độ | 60 độ | 90 độ | 180 độ # Góc quay = 360 : 3.
      Vẽ lục giác đều cần lặp mấy lần? = 6 | 4 | 5 | 8
      Chương trình là = thuật toán viết bằng ngôn ngữ lập trình | bản vẽ các bộ phận máy tính | tên của nhân vật | danh sách phím tắt
      Để nhân vật vẽ được đường đi, cần khối = đặt bút | nhấc bút | ẩn | đổi trang phục
      + Cùng một thuật toán có thể viết ở nhiều ngôn ngữ.
      + Nên chạy thử chương trình sau khi viết.
      + Các khối lệnh thực hiện từ trên xuống.
      - Thuật toán và chương trình là một. # Chương trình viết bằng ngôn ngữ lập trình cho máy hiểu.
      - Vẽ hình vuông cần lặp 3 lần. # Hình vuông có 4 cạnh.
      - Máy tính hiểu mọi câu nói tự nhiên thành chương trình Scratch. # Cần dùng khối lệnh.
      ~ Hình vuông = lặp 4 lần, quay 90 độ
      ~ Tam giác đều = lặp 3 lần, quay 120 độ
      ~ Lục giác đều = lặp 6 lần, quay 60 độ
      T Viết các khối lệnh vẽ hình ngũ giác đều cạnh 50. = Đặt bút, lặp 5 lần: di chuyển 50 bước, quay 72 độ.`],
    [13, 'Biểu diễn dữ liệu', ['Biến dùng để lưu dữ liệu, giá trị có thể thay đổi; hằng có giá trị không đổi.', 'Kiểu dữ liệu: số, xâu kí tự (chữ), lôgic (đúng/sai). Biểu thức kết hợp giá trị và phép toán.'], 'Biểu thức lôgic chỉ có hai giá trị: đúng hoặc sai.', `
      Biến trong chương trình dùng để = lưu giá trị có thể thay đổi | vẽ hình nền sân khấu | tắt máy tính | nối mạng Internet
      Biến Điểm đang là 5. Sau lệnh “thay đổi Điểm một lượng 3”, Điểm bằng = 8 | 3 | 5 | 53
      Biến Điểm đang là 5. Sau lệnh “đặt Điểm thành 3”, Điểm bằng = 3 | 8 | 5 | 2
      Giá trị “Hà Nội” thuộc kiểu = xâu kí tự | số | lôgic | hằng số tự nhiên
      Biểu thức 7 > 10 có giá trị = sai | đúng | 7 | 10
      Kết hợp “táo” và “chín” trong Scratch cho kết quả = táochín | táo | 2 | chín
      + Tên biến nên gợi nhớ nội dung.
      + Phép so sánh cho kết quả kiểu lôgic.
      + Số pi trong chương trình thường dùng như một hằng.
      - Giá trị của biến không bao giờ thay đổi. # Đó là hằng.
      - “12” + “3” ghép hai xâu sẽ được 15. # Ghép xâu được “123”.
      - Kiểu lôgic có mười giá trị. # Chỉ có đúng và sai.
      ~ 25 = kiểu số
      ~ “gấu trúc” = kiểu xâu kí tự
      ~ 5 < 9 = kiểu lôgic
      T Phân biệt lệnh “đặt biến thành” và “thay đổi biến một lượng”. = Đặt: gán giá trị mới; thay đổi: cộng thêm vào giá trị cũ.`],
    [14, 'Cấu trúc điều khiển', ['Rẽ nhánh: nếu … thì …; nếu … thì … nếu không thì ….', 'Lặp: số lần biết trước (lặp lại n lần), lặp cho đến khi, lặp liên tục.'], '“Lặp cho đến khi” dừng khi điều kiện ĐÚNG.', `
      Khối “lặp lại cho đến khi” dừng lại khi = điều kiện đúng | điều kiện sai | lặp đủ 10 lần | nhân vật biến mất
      Tổng = 0, lặp 4 lần “thay đổi Tổng một lượng 5”. Cuối cùng Tổng bằng = 20 | 9 | 5 | 25
      Kiểm tra số n chẵn, điều kiện là n chia 2 dư = 0 | 1 | 2 | n
      Khối “lặp lại liên tục” chạy cho tới khi = chương trình bị dừng | đủ 5 lần | biến bằng 0 | hết một phút
      n = 7. Chương trình “nếu n > 5 thì nói Lớn, nếu không thì nói Nhỏ” sẽ nói = Lớn | Nhỏ | 7 | không nói gì
      Đếm = 1, lặp đến khi Đếm > 3: thay đổi Đếm một lượng 1. Khi dừng, Đếm bằng = 4 | 3 | 1 | 5
      + Có thể đặt khối rẽ nhánh bên trong khối lặp.
      + Có thể đặt một vòng lặp trong vòng lặp khác.
      + Dạng thiếu không làm gì khi điều kiện sai.
      - Biết trước số lần lặp thì không dùng được lệnh lặp. # Dùng “lặp lại n lần”.
      - Dạng đủ luôn thực hiện cả hai nhánh. # Chỉ thực hiện một nhánh.
      - Lặp liên tục tự dừng sau 10 lần. # Chạy mãi đến khi bị dừng.
      ~ Lặp lại 10 lần = số lần biết trước
      ~ Lặp cho đến khi = dừng khi điều kiện đúng
      ~ Lặp liên tục = chạy mãi
      T Viết thuật toán tính tổng 1 + 2 + … + 10 bằng cấu trúc lặp. = Tổng = 0, i = 1; lặp 10 lần: cộng i vào Tổng, tăng i thêm 1; báo Tổng (55).`],
    [15, 'Gỡ lỗi', ['Lỗi chương trình làm kết quả sai hoặc chương trình không chạy được.', 'Cách gỡ: chạy thử với nhiều bộ dữ liệu, chạy từng phần, theo dõi giá trị biến.'], 'Chạy được không có nghĩa là chương trình đã đúng.', `
      Gỡ lỗi là = tìm và sửa lỗi trong chương trình | xoá cả chương trình | lau chùi máy tính | cài lại hệ điều hành
      Chương trình tính trung bình của 4 và 6 ra 10, có thể do = quên chia cho 2 | quên bật màn hình | chọn sai nhân vật | tên biến quá dài
      Cách nào giúp tìm lỗi hiệu quả? = Theo dõi giá trị biến qua từng bước | Chạy lại mà không xem | Đổi màu nền | Thêm nhiều nhân vật
      Kiểm thử chương trình chia hai số, nên thử cả trường hợp số chia bằng = 0 | 1 | 2 | 10
      Chương trình chạy mãi không dừng thường do = điều kiện dừng không bao giờ đúng | đặt tên nhân vật bị sai | thiếu âm thanh | phông nền quá to
      Bộ dữ liệu thử tốt nên gồm = cả trường hợp thường và đặc biệt | một số duy nhất | toàn số giống nhau | chỉ số lớn nhất
      + Ai lập trình cũng có lúc mắc lỗi.
      + Nên sửa một lỗi rồi chạy thử lại.
      + Chia chương trình thành phần nhỏ giúp dễ tìm lỗi.
      - Chương trình chạy được thì chắc chắn đúng. # Có thể chạy nhưng cho kết quả sai.
      - Chỉ cần thử với một bộ dữ liệu. # Nên thử nhiều trường hợp.
      - Máy tính tự biết ý định và sửa lỗi lôgic. # Người viết phải tự tìm.
      ~ Lỗi lôgic = chạy được nhưng kết quả sai
      ~ Vòng lặp vô hạn = chương trình không dừng
      ~ Kiểm thử = chạy với dữ liệu mẫu để so kết quả
      T Nêu các bước con làm khi chương trình cho kết quả sai. = Thử dữ liệu đơn giản, xem biến từng bước, tìm chỗ sai, sửa, chạy lại.`],
  ]],
  ['Chủ đề 6. Hướng nghiệp với tin học', [
    [16, 'Tin học với nghề nghiệp', ['Tin học giúp tăng hiệu quả ở hầu hết các nghề.', 'Một số nghề tin học: lập trình viên, thiết kế đồ hoạ, quản trị mạng, phân tích dữ liệu.'], 'Cả nam và nữ đều có thể làm tốt nghề tin học.', `
      Người viết các chương trình máy tính là = lập trình viên | kiến trúc sư | bác sĩ thú y | đầu bếp
      Người quản lí, bảo vệ hệ thống mạng của công ty là = quản trị mạng | kế toán | phóng viên | nhân viên lễ tân
      Bác sĩ dùng máy tính để = lưu hồ sơ và xem ảnh chụp | thay cho việc khám bệnh | trồng cây thuốc | xây bệnh viện
      Kế toán thường dùng phần mềm = bảng tính | vẽ tranh | dựng phim | trò chơi
      Người tạo ra hình ảnh cho quảng cáo, trang web là = nhà thiết kế đồ hoạ | thợ điện | nông dân | lái xe
      Phẩm chất cần cho nghề tin học là = kiên trì, thích tìm tòi | ngại học điều mới | làm việc cẩu thả | không cần hợp tác
      + Nông dân có thể dùng phần mềm điều khiển tưới cây.
      + Giáo viên dùng máy tính để soạn bài giảng.
      + Nghề tin học cần học hỏi suốt đời.
      - Chỉ nam giới mới làm được nghề tin học. # Nữ cũng làm rất tốt.
      - Người làm nghề khác không cần biết tin học. # Hầu hết các nghề đều dùng.
      - Lập trình viên chỉ cần gõ phím nhanh. # Cần tư duy lôgic, giải quyết vấn đề.
      ~ Lập trình viên = viết phần mềm
      ~ Quản trị mạng = vận hành hệ thống mạng
      ~ Thiết kế đồ hoạ = tạo hình ảnh, giao diện
      ~ Phân tích dữ liệu = rút ra kết luận từ số liệu
      T Kể một nghề con thích và nêu tin học giúp ích gì cho nghề đó. = Nêu nghề và ít nhất hai việc có dùng tin học.`],
  ]],
]);

MK.add(9, 'tin', { gk1: [1, 5], ck1: [1, 8], gk2: [9, 13], ck2: [9, 17] }, [
  ['Chủ đề 1. Máy tính và cộng đồng', [
    [1, 'Thế giới kĩ thuật số', ['Bộ xử lí thông tin có mặt trong nhiều thiết bị: máy giặt, ô tô, máy ATM, thiết bị y tế, rô-bốt.', 'Công nghệ thông tin tác động mạnh tới giáo dục, xã hội, có cả mặt tích cực và tiêu cực.'], 'Không chỉ máy tính mới có bộ xử lí.', `
      Thiết bị gia đình nào có gắn bộ xử lí thông tin? = Máy giặt tự động | Cái chổi | Nồi đất | Ghế gỗ
      Bộ xử lí trong máy giặt giúp = điều khiển các chế độ giặt | làm quần áo mới | giảm trọng lượng máy | thay bột giặt
      Tác động tích cực của công nghệ thông tin với giáo dục là = học được mọi lúc, mọi nơi | giảm vận động | dễ xao nhãng | lộ thông tin cá nhân
      Tác động tiêu cực của việc dùng thiết bị số quá nhiều là = mỏi mắt, ít giao tiếp trực tiếp | tìm tài liệu nhanh | học trực tuyến thuận tiện | trao đổi với thầy cô
      Máy rút tiền ATM là ví dụ của = thiết bị có bộ xử lí | dụng cụ cơ khí đơn giản | thiết bị không dùng điện | vật mang tin bằng giấy
      Khả năng nổi bật của máy tính là = tính toán nhanh, lưu trữ lớn | có cảm xúc | tự đặt mục tiêu | không bao giờ sai dữ liệu
      + Ô tô hiện đại có nhiều bộ xử lí.
      + Máy tính giúp dự báo thời tiết.
      + Ngân hàng điện tử là ứng dụng của tin học.
      - Chỉ máy tính để bàn mới có bộ xử lí. # Nhiều thiết bị khác cũng có.
      - Công nghệ thông tin chỉ đem lại lợi ích. # Cũng có tác hại nếu dùng sai.
      - Rô-bốt hoạt động không cần chương trình. # Rô-bốt được điều khiển bằng chương trình.
      ~ Y tế = máy chụp cắt lớp
      ~ Giao thông = đèn tín hiệu thông minh
      ~ Ngân hàng = máy ATM
      ~ Gia đình = máy giặt tự động
      T Nêu hai tác động tích cực, hai tác động tiêu cực của công nghệ số tới học sinh. = Tích cực: tài liệu phong phú, học trực tuyến; tiêu cực: xao nhãng, hại mắt…`],
  ]],
  ['Chủ đề 2. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin', [
    [2, 'Thông tin trong giải quyết vấn đề', ['Chất lượng thông tin đánh giá theo: tính mới, tính chính xác, tính đầy đủ, tính sử dụng được.', 'Thông tin chất lượng thấp dẫn tới quyết định sai.'], 'Thông tin đúng nhưng đã cũ vẫn có thể không dùng được.', `
      Bảng giá vé năm 2015 dùng để mua vé năm nay là thiếu = tính mới | tính đầy đủ | tính sử dụng được bằng tay | tính thẩm mĩ
      Lịch tàu chỉ ghi giờ đi, không ghi giờ đến là thiếu = tính đầy đủ | tính mới | màu sắc | hình ảnh
      Số liệu đo sai là thiếu = tính chính xác | tính mới | tính đầy đủ | tính miễn phí
      Tài liệu hướng dẫn viết bằng tiếng con không hiểu là thiếu = tính sử dụng được | tính mới | tính chính xác | tính đầy đủ
      Thông tin chất lượng cao giúp = đưa ra quyết định đúng | tốn thêm thời gian | giảm hiểu biết | tăng dung lượng máy
      Muốn đi biển ngày mai, thông tin cần nhất là = dự báo thời tiết ngày mai | thời tiết tháng trước | lịch sử bãi biển | giá vàng
      + Cần thông tin phù hợp với mục đích.
      + Nguồn tin uy tín làm tăng độ tin cậy.
      + Nên thu thập từ nhiều nguồn.
      - Thông tin càng nhiều thì quyết định luôn đúng. # Cần chất lượng, không chỉ số lượng.
      - Thông tin cũ không bao giờ có ích. # Vẫn có ích khi nghiên cứu lịch sử, xu hướng.
      - Chỉ cần thông tin đẹp mắt. # Quan trọng là đúng, đủ, mới, dùng được.
      ~ Tính mới = được cập nhật
      ~ Tính chính xác = đúng với thực tế
      ~ Tính đầy đủ = bao quát mọi khía cạnh cần thiết
      ~ Tính sử dụng được = phù hợp nhu cầu, hiểu được
      T Con chọn mua xe đạp, cần những thông tin nào? = Giá, cỡ xe, chất lượng, bảo hành, nhận xét, ngày cập nhật…`],
    [3, 'Thực hành: Đánh giá chất lượng thông tin', ['So sánh các nguồn theo bốn tiêu chí: mới, chính xác, đầy đủ, sử dụng được.', 'Lập bảng để chấm từng nguồn rồi mới kết luận.'], 'Quảng cáo thường chỉ nêu mặt tốt, thiếu tính đầy đủ.', `
      Công cụ phù hợp để so sánh các nguồn thông tin là = bảng tiêu chí | bài hát | đồng hồ | bản nhạc
      Bài quảng cáo chỉ nói mặt tốt của sản phẩm là thiếu = tính đầy đủ | tính mới | dung lượng | màu sắc
      Bài viết không có tên tác giả, không có ngày đăng thì = khó kiểm tra độ tin cậy | chắc chắn đúng | luôn mới nhất | không ai đọc
      Để biết điểm chuẩn vào lớp 10 năm nay, nên xem = trang của Sở Giáo dục | bình luận trên mạng | bài đăng năm trước | tin đồn trong xóm
      Khi hai nguồn mâu thuẫn, con nên = tìm nguồn thứ ba uy tín | bỏ không tìm nữa | chọn nguồn viết hài hước | chọn nguồn có nhiều ảnh
      Bước cuối khi đánh giá thông tin là = kết luận nguồn nào dùng được | gõ từ khoá tìm kiếm | mở trình duyệt web | tắt máy
      + Ngày cập nhật giúp đánh giá tính mới.
      + Có thể hỏi người có chuyên môn.
      + Mỗi mục đích cần thông tin khác nhau.
      - Trang đứng đầu kết quả tìm kiếm luôn chính xác nhất. # Có thể là quảng cáo.
      - Bài dài hơn thì chính xác hơn. # Độ dài không nói lên độ đúng.
      - Không cần kiểm tra thông tin do người nổi tiếng đăng. # Họ cũng có thể sai.
      ~ Xem ngày đăng = kiểm tra tính mới
      ~ Đối chiếu nhiều nguồn = kiểm tra tính chính xác
      ~ Xem có thiếu mặt nào không = kiểm tra tính đầy đủ
      T Đánh giá một trang web con hay dùng theo bốn tiêu chí. = Nhận xét đủ: mới, chính xác, đầy đủ, sử dụng được.`],
  ]],
  ['Chủ đề 3. Đạo đức, pháp luật và văn hoá trong môi trường số', [
    [4, 'Một số vấn đề pháp lí về sử dụng dịch vụ Internet', ['Pháp luật nghiêm cấm: tung tin sai sự thật, xúc phạm người khác, đánh cắp thông tin, vi phạm bản quyền, lừa đảo trên mạng.', 'Luật An ninh mạng, Luật Sở hữu trí tuệ, Luật Công nghệ thông tin là những căn cứ quan trọng.'], 'Dùng tài khoản ẩn danh vẫn phải chịu trách nhiệm trước pháp luật.', `
      Tung tin sai sự thật gây hoang mang là hành vi = vi phạm pháp luật | được khuyến khích | chỉ là đùa vui | thể hiện sáng tạo
      Luật bảo vệ quyền tác giả là = Luật Sở hữu trí tuệ | Luật Giao thông đường bộ | Luật Đất đai | Luật Thể dục, thể thao
      Lấy trộm mật khẩu của người khác là = hành vi trái pháp luật | việc giúp đỡ bạn | cách kiểm tra bảo mật tốt | việc riêng không sao
      Chia sẻ phim lậu trên mạng là vi phạm = bản quyền | luật giao thông | nội quy lớp học | luật bóng đá
      Phát hiện trang web lừa đảo, con nên = báo người lớn và cơ quan chức năng | thử nạp một ít tiền | gửi cho các bạn cùng xem | im lặng
      Đăng ảnh riêng tư của người khác khi chưa được phép là = xâm phạm quyền về hình ảnh | tự do ngôn luận | quảng cáo miễn phí | giao lưu kết bạn
      + Người từ đủ tuổi theo quy định phải chịu trách nhiệm khi vi phạm.
      + Phát tán vi rút máy tính là hành vi bị cấm.
      + Nên đọc điều khoản trước khi đăng kí dịch vụ.
      - Không gian mạng nằm ngoài pháp luật. # Pháp luật áp dụng cả trên mạng.
      - Chỉ người viết tin giả mới sai, người chia sẻ thì không. # Chia sẻ tin giả cũng có thể bị xử phạt.
      - Xoá bài là hết trách nhiệm. # Hậu quả đã gây ra vẫn phải chịu.
      ~ Luật Sở hữu trí tuệ = quyền tác giả
      ~ Luật An ninh mạng = bảo vệ an toàn trên không gian mạng
      ~ Lừa đảo qua mạng = chiếm đoạt tài sản của người khác
      T Bạn con chia sẻ một tin chưa kiểm chứng về dịch bệnh. Con khuyên gì? = Gỡ bài, kiểm tra nguồn chính thức, giải thích có thể bị xử phạt.`],
  ]],
  ['Chủ đề 4. Ứng dụng tin học', [
    [5, 'Tìm hiểu phần mềm mô phỏng', ['Phần mềm mô phỏng tái hiện hiện tượng, quá trình thật trên máy tính.', 'Lợi ích: an toàn, tiết kiệm, lặp lại nhiều lần, quan sát được thứ khó thấy.'], 'Mô phỏng là mô hình, không hoàn toàn giống thực tế.', `
      Phần mềm mô phỏng dùng để = tái hiện sự vật, quá trình trên máy tính | soạn thảo văn bản nhiều trang | gửi thư điện tử | diệt vi rút
      Phi công tập lái bằng buồng lái mô phỏng để = luyện tập an toàn, đỡ tốn kém | đi du lịch nước ngoài | xem phim hành động | chở khách
      Phần mềm mô phỏng hệ Mặt Trời giúp = quan sát chuyển động các hành tinh | bay lên vũ trụ thật | thay đổi Mặt Trời | in bản đồ đường phố
      Ưu điểm của thí nghiệm hoá học mô phỏng là = không sợ cháy nổ | cho sản phẩm thật | không cần máy tính | luôn thay được thực tế
      Hạn chế của phần mềm mô phỏng là = có thể khác với thực tế | không lặp lại được | rất nguy hiểm | tốn nhiều hoá chất
      Phần mềm nào có thể mô phỏng hình học động? = GeoGebra | Notepad | Windows Media Player | Outlook
      + Có thể thay đổi thông số để quan sát kết quả.
      + Mô phỏng giúp hiểu hiện tượng khó quan sát.
      + Có thể làm lại thí nghiệm nhiều lần.
      - Mô phỏng thay thế hoàn toàn thí nghiệm thật. # Chỉ hỗ trợ, vẫn cần thực hành thật.
      - Chỉ nhà khoa học mới dùng được phần mềm mô phỏng. # Học sinh dùng được.
      - Mô phỏng thí nghiệm có thể gây bỏng. # Làm trên máy nên an toàn.
      ~ Mô phỏng mạch điện = học Vật lí
      ~ Mô phỏng pha hoá chất = học Hoá học
      ~ Mô phỏng tập lái xe = đào tạo lái xe
      T Nêu một phần mềm mô phỏng và lợi ích của nó. = Ví dụ GeoGebra, PhET; nêu lợi ích quan sát, thay đổi thông số.`],
    [6, 'Thực hành: Khai thác phần mềm mô phỏng', ['Các bước: xác định mục đích → chọn thông số → chạy → quan sát, ghi lại → rút kết luận.', 'Mỗi lần chỉ thay đổi một yếu tố để biết ảnh hưởng của nó.'], 'Không ghi lại kết quả thì khó so sánh.', `
      Khi khám phá ảnh hưởng của một yếu tố, mỗi lần nên = chỉ thay đổi yếu tố đó | thay đổi tất cả | không thay đổi gì | đổi phần mềm
      Pha màu đỏ và vàng trong phần mềm pha màu vẽ được màu = cam | tím | xanh lá | xám
      Pha màu xanh dương và vàng trong phần mềm pha màu vẽ được màu = xanh lá | cam | hồng | nâu đỏ
      Sau khi chạy mô phỏng, con cần = ghi lại kết quả quan sát | xoá phần mềm | đổi mật khẩu | in màn hình trắng
      Kết quả mô phỏng khác dự đoán, con nên = kiểm tra thông số và thử lại | sửa kết quả cho giống | bỏ luôn bài | đổ lỗi cho máy
      Dùng mô phỏng mạch điện, khi hở công tắc thì đèn = tắt | sáng hơn | đổi màu | nhấp nháy mãi
      + Có thể so sánh kết quả các lần chạy bằng bảng.
      + Nên dự đoán trước khi chạy.
      + Nhiều phần mềm mô phỏng chạy ngay trên trình duyệt.
      - Chạy một lần là đủ kết luận chắc chắn. # Nên chạy nhiều lần, nhiều thông số.
      - Không cần biết mục đích trước khi mô phỏng. # Cần biết để chọn thông số.
      - Kết quả mô phỏng không cần ghi lại. # Cần ghi để so sánh.
      ~ Đỏ + vàng = cam
      ~ Đỏ + xanh dương = tím
      ~ Vàng + xanh dương = xanh lá
      > Các bước khai thác phần mềm mô phỏng : Xác định mục đích > Chọn thông số > Chạy và quan sát > Rút ra kết luận
      T Mô tả một thí nghiệm mô phỏng con muốn làm và điều con dự đoán. = Nêu mục đích, thông số thay đổi, dự đoán.`],
    [7, 'Trình bày thông tin trong trao đổi và hợp tác', ['Công cụ trực quan: bài trình chiếu, sơ đồ tư duy, biểu đồ, video, ảnh đồ hoạ.', 'Có thể đính kèm văn bản, ảnh, video, trang tính vào sơ đồ tư duy hoặc bài trình chiếu.'], 'Chọn công cụ theo mục đích và người xem.', `
      Để cả nhóm cùng góp ý tưởng, nên dùng = sơ đồ tư duy trực tuyến | máy tính bỏ túi | ổ cứng rời | loa
      Đính kèm tệp vào sơ đồ tư duy giúp = bổ sung thông tin chi tiết | làm sơ đồ rối hơn | xoá chủ đề chính | tắt chia sẻ
      Trình bày quy trình làm bánh trực quan nhất là = video hướng dẫn | một đoạn văn dài | bảng điểm | danh sách tên
      Công cụ hợp tác trực tuyến cho phép = nhiều người cùng sửa một tệp | một người dùng nhiều máy in | máy tự viết bài | không cần mạng
      Chia sẻ tệp cho nhóm nhưng không muốn bị sửa, nên chọn quyền = chỉ xem | chỉnh sửa | xoá | sở hữu
      So sánh doanh số các tháng nên trình bày bằng = biểu đồ | bài thơ | ảnh phong cảnh | âm thanh
      + Trình bày trực quan giúp người nghe dễ hiểu.
      + Nên phân công việc rõ khi làm nhóm.
      + Có thể để lại nhận xét trên tệp dùng chung.
      - Làm việc nhóm trên mạng không cần giao tiếp. # Vẫn phải trao đổi, thống nhất.
      - Nên đưa mọi thông tin chi tiết lên một trang chiếu. # Chỉ ghi ý chính.
      - Bài trình chiếu không chèn được video. # Chèn được.
      ~ Sơ đồ tư duy = triển khai ý tưởng
      ~ Biểu đồ = so sánh số liệu
      ~ Video = minh hoạ quá trình
      T Nhóm con giới thiệu trường cho học sinh mới. Con chọn công cụ nào? Vì sao? = Nêu công cụ hợp lí và lí do (trực quan, dễ chia sẻ…).`],
    [8, 'Thực hành: Sử dụng công cụ trực quan trình bày thông tin trong trao đổi và hợp tác', ['Lập kế hoạch: chủ đề, phân công, công cụ, thời hạn.', 'Hoàn thiện sản phẩm qua góp ý của nhóm rồi trình bày.'], 'Mỗi thành viên cần nắm toàn bộ nội dung, không chỉ phần mình.', `
      Việc đầu tiên của nhóm khi làm sản phẩm là = thống nhất chủ đề và phân công | chọn hiệu ứng chuyển trang | in sản phẩm | viết lời cảm ơn
      Góp ý cho bạn trong nhóm nên = cụ thể, lịch sự, mang tính xây dựng | chê bai chung chung | im lặng dù thấy sai | sửa mà không báo
      Khi hai bạn có ý kiến khác nhau, nhóm nên = thảo luận để thống nhất | bỏ dự án | mỗi người làm một kiểu | cãi nhau trên mạng
      Sản phẩm trình bày tốt cần = nội dung đúng, hình ảnh phù hợp | thật nhiều hiệu ứng | chữ càng nhỏ càng tốt | dài hết mức
      Theo dõi tiến độ công việc của nhóm nên dùng = bảng phân công có thời hạn | trí nhớ của trưởng nhóm | ảnh đại diện của nhóm | đoán
      Khi trình bày trực tuyến, để người xem thấy bài, con dùng chức năng = chia sẻ màn hình | tắt micro | đổi nền | rời phòng
      + Nên kiểm tra thiết bị trước khi trình bày.
      + Có thể sửa sản phẩm sau khi nhận góp ý.
      + Cần ghi nguồn tài liệu đã dùng.
      - Một bạn làm hết là cách hợp tác tốt nhất. # Mọi người cùng tham gia mới là hợp tác.
      - Không cần tập trình bày trước. # Tập trước giúp tự tin, đúng giờ.
      - Quyền chỉnh sửa nên cấp cho mọi người trên mạng. # Chỉ cấp cho thành viên nhóm.
      ~ Trưởng nhóm = phân công, theo dõi chung
      ~ Người tìm tài liệu = thu thập, chọn lọc thông tin
      ~ Người thiết kế = trình bày hình ảnh, bố cục
      T Lập bảng phân công cho nhóm 4 bạn làm bài về an toàn mạng. = Đủ 4 việc, người làm, thời hạn.`],
    ['9a', 'Sử dụng công cụ xác thực dữ liệu', ['Xác thực dữ liệu (Data Validation) giới hạn loại dữ liệu nhập vào ô, giúp tránh nhập sai.', 'Có thể tạo danh sách chọn, đặt khoảng giá trị, hiện thông báo lỗi.'], 'Data Validation nằm ở thẻ Data.', `
      Công cụ xác thực dữ liệu giúp = hạn chế nhập sai dữ liệu | vẽ biểu đồ nhanh | in trang tính đẹp | đổi phông chữ
      Muốn người nhập chỉ chọn Thu hoặc Chi, con tạo = danh sách chọn (List) | biểu đồ | hàm SUM | hiệu ứng
      Điểm thi chỉ được nhập từ 0 đến 10, đặt điều kiện = số thập phân trong khoảng 0 đến 10 | văn bản dài 10 kí tự | ngày tháng năm | danh sách tên
      Data Validation nằm trong thẻ = Data | Home | View | Help
      Nhập sai điều kiện thì Excel sẽ = hiện thông báo lỗi | tắt máy | xoá cả bảng | đổi sang trang khác
      Kiểu điều kiện dành cho số nguyên là = Whole number | List | Date | Text length
      + Có thể tự viết nội dung thông báo lỗi.
      + Danh sách chọn giúp nhập nhanh, thống nhất.
      + Có thể áp dụng cho cả một vùng ô.
      - Xác thực dữ liệu tự sửa mọi số sai đã có sẵn. # Chỉ kiểm tra khi nhập mới.
      - Chỉ dùng được với số. # Dùng được với ngày, danh sách, độ dài chữ.
      - Đã đặt điều kiện thì không bỏ được. # Có thể xoá hoặc thay đổi.
      ~ Whole number = số nguyên
      ~ List = danh sách chọn
      ~ Date = ngày tháng
      ~ Decimal = số thập phân
      T Nêu một cột trong bảng thu chi nên dùng danh sách chọn. = Ví dụ cột “Khoản chi”: ăn uống, học tập, đi lại…`],
    ['10a', 'Sử dụng hàm COUNTIF', ['COUNTIF(vùng, điều kiện) đếm số ô trong vùng thoả điều kiện.', 'Điều kiện dạng so sánh hoặc chữ đặt trong ngoặc kép: ">8", "Nam".'], 'COUNTIF đếm số ô, không cộng giá trị.', `
      Hàm COUNTIF dùng để = đếm số ô thoả điều kiện | tính tổng tất cả các ô | tìm giá trị lớn nhất | sắp xếp dữ liệu
      Vùng A1:A5 chứa 7, 9, 8, 10, 6. COUNTIF(A1:A5; ">8") cho kết quả = 2 | 3 | 19 | 5 # Chỉ 9 và 10 lớn hơn 8.
      Vùng A1:A5 chứa 7, 9, 8, 10, 6. COUNTIF(A1:A5; ">=8") cho kết quả = 3 | 2 | 27 | 4
      Đếm số bạn “Nữ” trong cột C dùng điều kiện = "Nữ" | >Nữ | $Nữ$ | (Nữ)+
      Tham số thứ nhất của COUNTIF là = vùng dữ liệu cần kiểm tra | điều kiện | kết quả | tên trang tính
      COUNTIF cho kết quả là = số ô đếm được | một đoạn văn | tổng tiền | ngày tháng
      + Có thể đếm ô bằng một giá trị ghi ở ô khác.
      + Điều kiện chữ phải đặt trong ngoặc kép.
      + COUNTIF có hai tham số.
      - COUNTIF tính tổng các ô thoả điều kiện. # Đó là SUMIF.
      - COUNTIF chỉ đếm được số. # Đếm được cả chữ.
      - Điều kiện >8 viết không cần ngoặc kép. # Phải viết ">8".
      ~ ">5" = lớn hơn 5
      ~ "<=5" = nhỏ hơn hoặc bằng 5
      ~ "Đạt" = ô ghi chữ Đạt
      T Viết công thức đếm số điểm dưới 5 ở vùng B2:B41. = =COUNTIF(B2:B41;"<5") (hoặc dùng dấu phẩy).`],
    ['11a', 'Sử dụng hàm SUMIF', ['SUMIF(vùng kiểm tra, điều kiện, vùng tính tổng) cộng các ô tương ứng thoả điều kiện.', 'Bỏ vùng tính tổng thì cộng ngay trên vùng kiểm tra.'], 'Vùng kiểm tra và vùng tính tổng phải cùng kích thước.', `
      Hàm SUMIF dùng để = tính tổng các ô thoả điều kiện | đếm các ô thoả điều kiện | tính trung bình | tìm số nhỏ nhất
      Cột A: Ăn, Học, Ăn; cột B: 50, 30, 20. SUMIF(A1:A3; "Ăn"; B1:B3) bằng = 70 | 100 | 2 | 50
      Vùng C1:C4 chứa 4, 9, 6, 10. SUMIF(C1:C4; ">5") bằng = 25 | 29 | 3 | 19 # 9 + 6 + 10.
      Tham số thứ ba của SUMIF là = vùng tính tổng | điều kiện | vùng kiểm tra | số thập phân
      Muốn tính tổng tiền đã chi cho “Đi lại”, dùng hàm = SUMIF | COUNTIF | MAX | IF
      Điều kiện trong SUMIF là = tham số thứ hai | tham số thứ nhất | tham số thứ ba | tên hàm
      + SUMIF có thể có hai hoặc ba tham số.
      + Có thể dùng địa chỉ tuyệt đối cho các vùng khi sao chép.
      + SUMIF hữu ích trong quản lí thu chi.
      - SUMIF đếm số khoản chi. # Đếm là COUNTIF.
      - Vùng kiểm tra và vùng tổng có thể lệch số hàng tuỳ ý. # Nên cùng kích thước.
      - SUMIF cộng tất cả mà không xét điều kiện. # Đó là SUM.
      ~ SUM = tổng tất cả
      ~ SUMIF = tổng có điều kiện
      ~ COUNTIF = đếm có điều kiện
      T Viết công thức tính tổng tiền ở D2:D20 của các khoản “Học tập” ở B2:B20. = =SUMIF(B2:B20;"Học tập";D2:D20)`],
    ['12a', 'Sử dụng hàm IF', ['IF(điều kiện, giá trị nếu đúng, giá trị nếu sai).', 'Có thể lồng nhiều hàm IF để chia nhiều trường hợp.'], 'Giá trị là chữ phải đặt trong ngoặc kép.', `
      Hàm IF có mấy tham số thường dùng? = 3 | 1 | 5 | 10
      Ô A1 chứa 7. IF(A1>=5; "Đạt"; "Chưa đạt") cho kết quả = Đạt | Chưa đạt | 7 | 5
      Ô A1 chứa 4. IF(A1>=5; "Đạt"; "Chưa đạt") cho kết quả = Chưa đạt | Đạt | 4 | FALSE
      Ô B1 chứa 100. IF(B1>50; B1*2; B1) cho kết quả = 200 | 100 | 50 | 102
      Tham số thứ nhất của hàm IF là = điều kiện | giá trị khi đúng | giá trị khi sai | vùng tính tổng
      Hàm IF giống cấu trúc nào trong lập trình? = Rẽ nhánh dạng đủ | Lặp | Tuần tự | Nhập dữ liệu
      + Có thể lồng IF trong IF.
      + Kết quả của IF có thể là số hoặc chữ.
      + Điều kiện của IF có giá trị đúng hoặc sai.
      - IF luôn trả về cả hai giá trị. # Chỉ trả về một giá trị.
      - Điều kiện sai thì lấy tham số thứ hai. # Lấy tham số thứ ba.
      - Hàm IF dùng để đếm số ô. # Đếm có điều kiện là COUNTIF.
      ~ Tham số thứ nhất = điều kiện
      ~ Tham số thứ hai = kết quả khi điều kiện đúng
      ~ Tham số thứ ba = kết quả khi điều kiện sai
      T Viết công thức: nếu tổng chi C1 lớn hơn tổng thu B1 thì ghi “Vượt chi”, ngược lại ghi “Ổn”. = =IF(C1>B1;"Vượt chi";"Ổn")`],
    ['13a', 'Hoàn thiện bảng tính quản lí tài chính gia đình', ['Bảng gồm: các khoản thu, khoản chi, bảng tổng hợp dùng SUMIF, COUNTIF, IF và biểu đồ.', 'So sánh tổng thu với tổng chi để biết còn dư hay thiếu.'], 'Tiền tiết kiệm = thu − chi; kết quả âm nghĩa là chi quá mức.', `
      Tổng thu 20 triệu, tổng chi 17 triệu, số tiền còn lại là = 3 triệu | 37 triệu | 17 triệu | 20 triệu
      Hàm giúp tính tổng tiền cho từng loại khoản chi là = SUMIF | COUNTIF | MAX | MIN
      Để thấy tỉ lệ các khoản chi, nên vẽ biểu đồ = hình quạt tròn | đoạn thẳng | sơ đồ khối | tư duy
      Thu nhập giảm, gia đình nên giảm trước khoản = giải trí không cần thiết | ăn uống cơ bản | thuốc chữa bệnh | học phí
      Cảnh báo “Chi vượt thu” trong bảng nên dùng hàm = IF | AVERAGE | COUNT | MIN
      Khoản nào là khoản thu? = Tiền lương | Tiền điện | Tiền học | Tiền chợ
      + Nên ghi chép thu chi thường xuyên.
      + Bảng tính giúp thấy khoản nào tốn nhiều nhất.
      + Nên đặt mục tiêu tiết kiệm mỗi tháng.
      - Chi nhiều hơn thu thì có tiền tiết kiệm. # Chi vượt thu là thiếu hụt.
      - Tiền lãi tiết kiệm là khoản chi. # Đó là khoản thu.
      - Bảng quản lí tài chính chỉ cần làm một lần. # Cần cập nhật thường xuyên.
      ~ Khoản thu = lương, thưởng, tiền lãi
      ~ Khoản chi thiết yếu = ăn uống, điện nước
      ~ Khoản chi chưa cần = mua đồ theo ý thích
      T Đề xuất hai cách giúp gia đình tiết kiệm khi chi vượt thu. = Giảm khoản chưa cần, tiết kiệm điện nước, lập kế hoạch mua sắm…`],
    ['9b', 'Các chức năng chính của phần mềm làm video', ['Chức năng: nhập tư liệu, cắt ghép, thêm chữ, âm thanh, hiệu ứng, chuyển cảnh, xuất video.', 'Dòng thời gian (timeline) hoặc bảng phân cảnh cho thấy thứ tự các đoạn.'], 'Tệp dự án khác tệp video đã xuất.', `
      Phần mềm nào dùng để dựng video? = Clipchamp | Excel | Notepad | Calculator
      Nơi sắp xếp các đoạn phim theo thứ tự gọi là = dòng thời gian | thanh địa chỉ | ô tính | thư rác
      Phần mở rộng thường gặp của tệp video là = .mp4 | .mp3 | .png | .txt
      Hiệu ứng giữa hai cảnh liền nhau gọi là = chuyển cảnh | phụ đề | lời thoại | thuyết minh
      Chữ chạy dưới màn hình để người xem theo dõi lời nói là = phụ đề | tiêu đề tệp | khung hình | nhạc nền
      Để tạo ra tệp video hoàn chỉnh, dùng chức năng = xuất video (Export) | nhập tệp (Import) | hoàn tác (Undo) | cắt (Split)
      + Có thể ghép ảnh tĩnh vào video.
      + Có thể điều chỉnh âm lượng nhạc nền.
      + Có thể xem trước khi xuất video.
      - Phần mềm dựng video chỉ dùng được đoạn quay sẵn, không dùng ảnh. # Dùng được cả ảnh, âm thanh.
      - Tệp dự án mở được bằng mọi máy nghe nhạc. # Phải mở bằng phần mềm dựng.
      - Video không thể thêm chữ. # Thêm được tiêu đề, phụ đề.
      ~ Import = nhập tư liệu
      ~ Split = cắt đoạn phim
      ~ Export = xuất video
      T Kể bốn chức năng của phần mềm làm video. = Nhập, cắt ghép, thêm chữ, âm thanh, hiệu ứng, xuất…`],
    ['10b', 'Chuẩn bị dữ liệu và dựng video', ['Lập kịch bản trước: mục đích, phân cảnh, thời lượng, lời thoại, hình ảnh.', 'Thu thập ảnh, đoạn phim, âm thanh; đặt vào một thư mục.'], 'Quay phim xong mới nghĩ kịch bản thường thiếu cảnh.', `
      Việc cần làm trước khi quay phim là = viết kịch bản | xuất video | thêm phụ đề | đăng lên mạng
      Kịch bản phân cảnh thường ghi = hình ảnh, lời thoại, thời lượng từng cảnh | giá bán các loại máy quay | số lượt xem mong muốn | mật khẩu tài khoản
      Tư liệu của video nên lưu = trong một thư mục riêng | rải rác nhiều nơi | trong thùng rác | trên giấy
      Khi quay bằng điện thoại, để hình không rung nên = dùng giá đỡ | vừa chạy vừa quay | lắc máy đều tay | che ống kính
      Sử dụng nhạc nền cần chú ý = bản quyền | màu của bìa đĩa | tuổi ca sĩ | độ dài tên bài
      Thêm ảnh vào dòng thời gian bằng cách = kéo thả ảnh vào | gõ tên ảnh ra giấy | xoá ảnh khác | tắt tiếng
      + Nên quay ở nơi đủ sáng.
      + Có thể đổi thời lượng hiển thị của ảnh.
      + Xin phép người được quay là cần thiết.
      - Không cần kịch bản vì có thể sửa sau. # Kịch bản giúp quay đủ, đúng.
      - Âm thanh không quan trọng trong video. # Âm thanh ảnh hưởng lớn tới chất lượng.
      - Xoá tệp ảnh gốc khi đang dựng không sao. # Phần mềm có thể báo mất tư liệu.
      ~ Kịch bản = kế hoạch chi tiết của video
      ~ Phân cảnh = từng phần nhỏ của video
      ~ Tư liệu = ảnh, phim, âm thanh dùng để dựng
      T Viết kịch bản ngắn 3 cảnh giới thiệu góc học tập của con. = Mỗi cảnh có hình ảnh, lời nói, thời lượng.`],
    ['11b', 'Thực hành: Dựng video theo kịch bản', ['Đưa tư liệu vào dòng thời gian theo đúng thứ tự kịch bản, cắt bỏ phần thừa.', 'Khớp hình ảnh với lời thuyết minh.'], 'Lưu dự án thường xuyên.', `
      Đoạn phim quay dài 30 giây chỉ cần 10 giây giữa, con dùng chức năng = cắt | phóng to | tắt tiếng | thêm chữ
      Thứ tự các cảnh trên dòng thời gian phải theo = kịch bản | tên tệp | dung lượng tệp | ngày quay
      Hình ảnh hiện quá nhanh, con nên = tăng thời lượng hiển thị | giảm thời lượng | xoá ảnh | đổi tên ảnh
      Video có 5 ảnh, mỗi ảnh hiện 6 giây, tổng thời lượng là = 30 giây | 11 giây | 56 giây | 1 phút
      Lời thuyết minh lệch với hình, cần = chỉnh vị trí âm thanh trên dòng thời gian | tăng độ sáng của các cảnh | đổi phông chữ tiêu đề | xuất lại ngay
      Muốn đổi thứ tự hai cảnh, con = kéo thả đoạn phim | gõ công thức | tạo thư mục | khởi động lại máy
      + Có thể tách một đoạn phim thành hai phần.
      + Nên xem lại sau mỗi lần chỉnh.
      + Lệnh Undo giúp quay lại bước trước.
      - Cắt đoạn phim trên dòng thời gian làm mất tệp gốc. # Tệp gốc vẫn còn.
      - Không thể đổi thứ tự cảnh đã đặt. # Kéo thả để đổi.
      - Video càng dài càng hấp dẫn. # Nên cô đọng.
      ~ Trim = cắt bớt đầu, cuối
      ~ Split = tách đôi
      ~ Kéo thả = đổi thứ tự cảnh
      T Con có 1 phút video cho 4 cảnh. Hãy chia thời lượng và giải thích. = Tổng 60 giây, cảnh chính dài hơn.`],
    ['12b', 'Hoàn thành việc dựng video', ['Thêm tiêu đề, phụ đề, nhạc nền, hiệu ứng chuyển cảnh hợp lí.', 'Nhạc nền nhỏ hơn lời nói.'], 'Hiệu ứng quá nhiều làm người xem mất tập trung.', `
      Âm lượng nhạc nền nên = nhỏ hơn lời thuyết minh | to hơn lời thuyết minh | lớn nhất có thể | thay đổi liên tục
      Tiêu đề của video thường đặt ở = đầu video | giữa một câu nói | sau khi video kết thúc | trong nhạc nền
      Phần ghi tên người thực hiện, nguồn tư liệu thường ở = cuối video | giữa video | trên bìa sách | trong tên tệp nhạc
      Phụ đề cần = ngắn gọn, đúng lời nói | dài kín màn hình | màu trùng với nền | hiện nửa giây
      Hiệu ứng chuyển cảnh nên = thống nhất, vừa phải | mỗi cảnh một kiểu lạ | thật chậm | che hết nội dung
      Nhạc nền dài hơn video, con cần = cắt bớt nhạc | kéo dài hình đen | xoá hình | tăng tốc lời nói
      + Phụ đề giúp người khiếm thính theo dõi.
      + Có thể làm nhạc nhỏ dần ở cuối.
      + Nên ghi nguồn nhạc, ảnh đã dùng.
      - Càng nhiều hiệu ứng video càng chuyên nghiệp. # Dễ rối mắt.
      - Nhạc nền phải to hơn lời nói. # Sẽ không nghe rõ lời.
      - Chữ trên video không cần quan tâm màu nền. # Cần tương phản để đọc được.
      ~ Tiêu đề = cho biết tên video
      ~ Phụ đề = ghi lại lời nói
      ~ Nhạc nền = tạo không khí
      T Nêu ba điều con kiểm tra để video dễ xem, dễ hiểu. = Âm thanh rõ, phụ đề đúng, chuyển cảnh vừa phải…`],
    ['13b', 'Biên tập và xuất video', ['Xem lại toàn bộ, sửa lỗi rồi xuất ra tệp .mp4 với độ phân giải phù hợp.', 'Độ phân giải càng cao, hình càng nét và tệp càng nặng.'], 'Giữ lại tệp dự án để sau còn sửa.', `
      Độ phân giải nào nét nhất? = 1080p | 480p | 360p | 240p
      Xuất video ở độ phân giải cao hơn thì tệp = nặng hơn | nhẹ hơn | không đổi | mất tiếng
      Trước khi xuất video, con phải = xem lại từ đầu đến cuối | xoá tư liệu | tắt âm thanh | đổi tên máy tính
      Giữ lại tệp dự án để = có thể chỉnh sửa tiếp | video chạy nhanh hơn | máy nhẹ hơn | người khác không xem được
      Đăng video có mặt bạn bè lên mạng cần = được các bạn đồng ý | đăng thật nhanh | tắt bình luận là đủ | làm mờ tên con
      Gửi video qua thư điện tử bị báo quá nặng, có thể = giảm độ phân giải hoặc gửi liên kết | tăng độ phân giải | đổi tên người nhận | gửi lại thật nhiều lần
      + Tệp .mp4 xem được trên nhiều thiết bị.
      + Nên nhờ người khác xem và góp ý.
      + Có thể chia sẻ video ở chế độ riêng tư.
      - Xuất video xong thì sửa trực tiếp từng lớp trong tệp .mp4. # Phải sửa trong tệp dự án.
      - Độ phân giải thấp cho hình nét hơn. # Ngược lại.
      - Xuất video không cần chọn nơi lưu. # Cần chọn thư mục để dễ tìm.
      ~ Tệp dự án = còn chỉnh sửa được
      ~ Tệp .mp4 = video hoàn chỉnh để xem
      ~ Độ phân giải = độ nét của hình
      T Nêu các bước từ ý tưởng đến một video hoàn chỉnh. = Kịch bản → chuẩn bị tư liệu → dựng → thêm chữ, âm thanh → xem lại → xuất.`],
  ]],
  ['Chủ đề 5. Giải quyết vấn đề với sự trợ giúp của máy tính', [
    [14, 'Giải quyết vấn đề', ['Các bước: tìm hiểu vấn đề → phân tích → lựa chọn giải pháp → thực hiện → đánh giá.', 'Giải pháp có thể trình bày dưới dạng thuật toán.'], 'Chia vấn đề lớn thành các vấn đề nhỏ để dễ giải quyết.', `
      Bước đầu tiên khi giải quyết vấn đề là = tìm hiểu, xác định vấn đề | thực hiện giải pháp | đánh giá kết quả | viết chương trình
      Bước cuối cùng là = đánh giá kết quả | xác định vấn đề | tìm giải pháp | thu thập thông tin
      Chia bài toán lớn thành các phần nhỏ giúp = dễ giải quyết từng phần | khó hiểu hơn | tốn giấy hơn | không cần suy nghĩ
      Chọn giải pháp tốt nhất nên dựa vào = hiệu quả và điều kiện thực tế | giải pháp nghĩ ra đầu tiên | giải pháp tốn kém nhất | ý thích của một người
      Kết quả chưa đạt yêu cầu, con cần = quay lại điều chỉnh giải pháp | bỏ qua, coi như xong | giấu kết quả đi | làm lại y hệt
      Tổ chức chuyến tham quan, việc “lên danh sách, thời gian, chi phí” thuộc bước = phân tích và lập kế hoạch | đánh giá kết quả | kết thúc chuyến đi | xem lại ảnh
      + Một vấn đề có thể có nhiều giải pháp.
      + Có thể nhờ máy tính thực hiện một phần giải pháp.
      + Thuật toán là cách mô tả giải pháp rõ ràng.
      - Mọi vấn đề đều do máy tính tự giải quyết. # Con người phải tìm giải pháp.
      - Không cần đánh giá sau khi làm xong. # Đánh giá giúp cải tiến.
      - Giải pháp đầu tiên luôn tốt nhất. # Cần so sánh các giải pháp.
      ~ Tìm hiểu vấn đề = làm rõ điều đã có, điều cần đạt
      ~ Lựa chọn giải pháp = so sánh rồi chọn cách tốt
      ~ Đánh giá = xem kết quả có đạt mục tiêu
      > Các bước giải quyết vấn đề : Tìm hiểu vấn đề > Phân tích > Lựa chọn giải pháp > Thực hiện > Đánh giá
      T Con hay đi học muộn. Hãy giải quyết theo các bước đã học. = Nêu nguyên nhân, các giải pháp, chọn, thực hiện, đánh giá.`],
    [15, 'Bài toán tin học', ['Bài toán tin học là nhiệm vụ có thể giao cho máy tính thực hiện, xác định bởi đầu vào và đầu ra.', 'Quy trình: xác định bài toán → xây dựng thuật toán → viết chương trình → kiểm thử, gỡ lỗi.'], 'Việc cần cảm xúc, ý thích riêng khó giao hẳn cho máy tính.', `
      Bài toán tin học được xác định bởi = đầu vào và đầu ra | tên và địa chỉ | màu và hình | giá tiền và nơi bán
      Bài toán tính điểm trung bình ba môn có đầu vào là = điểm ba môn | điểm trung bình | tên trường | số lớp học
      Nhiệm vụ nào giao được cho máy tính thực hiện? = Tính tổng tiền hoá đơn | Yêu thương em bé | Cảm nhận mùi hoa | Tự nảy sinh ước mơ
      Viết thuật toán bằng ngôn ngữ lập trình là bước = viết chương trình | xác định bài toán | kiểm thử | thu thập ý kiến
      Chạy chương trình với dữ liệu mẫu để so kết quả là bước = kiểm thử | xác định đầu vào | đặt tên biến | vẽ sơ đồ
      Bài toán “tìm số lớn nhất trong dãy” có đầu ra là = số lớn nhất | dãy số | số phần tử | số nhỏ nhất
      + Con người giao bài toán cho máy qua chương trình.
      + Một bài toán có thể có nhiều đầu vào.
      + Trong quá trình giải có thể quay lại sửa bước trước.
      - Đầu ra là dữ liệu ban đầu của bài toán. # Đó là đầu vào.
      - Máy tính tự hiểu bài toán mà không cần thuật toán. # Phải có thuật toán, chương trình.
      - Bài toán tin học chỉ gồm các phép tính số. # Còn có sắp xếp tên, tìm đường…
      ~ Đầu vào = dữ liệu đã cho
      ~ Đầu ra = kết quả cần có
      ~ Kiểm thử = chạy thử, so sánh kết quả
      > Quy trình giao bài toán cho máy tính : Xác định bài toán > Xây dựng thuật toán > Viết chương trình > Kiểm thử và gỡ lỗi
      T Xác định đầu vào, đầu ra của bài toán tính tiền điện. = Đầu vào: số điện đã dùng, giá từng mức. Đầu ra: số tiền phải trả.`],
    [16, 'Thực hành: Lập chương trình máy tính', ['Vận dụng biến, rẽ nhánh, lặp để viết chương trình hoàn chỉnh trong Scratch hoặc ngôn ngữ khác.', 'Kiểm thử với cả trường hợp đặc biệt.'], 'Tìm số lớn nhất: gán Max = phần tử đầu, không gán bằng 0 khi có thể có số âm.', `
      Tìm số lớn nhất của dãy, ban đầu nên đặt Max bằng = phần tử đầu tiên | số 0 | số 1 000 | số phần tử
      Dãy 4, 9, 2, 7. Sau khi xét hết, Max bằng = 9 | 7 | 4 | 22
      Đếm số chẵn trong dãy 4, 9, 2, 7, 6 được = 3 | 2 | 12 | 5
      Tính tích 1 × 2 × 3 × 4 bằng vòng lặp, giá trị ban đầu của Tích là = 1 | 0 | 4 | 24
      Tính tổng bằng vòng lặp, giá trị ban đầu của Tổng là = 0 | 1 | 10 | giá trị cuối
      Kết quả của 1 × 2 × 3 × 4 là = 24 | 10 | 12 | 48
      + Cần đặt giá trị ban đầu cho biến trước khi lặp.
      + Có thể dùng danh sách để lưu nhiều số.
      + Ghi chú trong chương trình giúp dễ đọc lại.
      - Đặt Tích ban đầu bằng 0 thì kết quả vẫn đúng. # Nhân với 0 luôn bằng 0.
      - Không cần kiểm tra khi chương trình ra kết quả. # Phải so với kết quả tính tay.
      - Với dãy toàn số âm, đặt Max = 0 vẫn đúng. # Sẽ cho kết quả 0, là sai.
      ~ Tổng ban đầu = 0
      ~ Tích ban đầu = 1
      ~ Max ban đầu = phần tử đầu của dãy
      T Viết thuật toán đếm số học sinh có điểm từ 8 trở lên. = Đếm = 0; duyệt từng điểm, nếu ≥ 8 thì tăng Đếm; báo Đếm.`],
  ]],
  ['Chủ đề 6. Hướng nghiệp với tin học', [
    [17, 'Tin học và thế giới nghề nghiệp', ['Nhóm nghề: phát triển phần mềm, quản trị mạng, bảo mật, phân tích dữ liệu, thiết kế nội dung số, sửa chữa thiết bị.', 'Cần năng lực tư duy lôgic, tự học, ngoại ngữ, hợp tác.'], 'Chọn nghề nên dựa vào sở thích, năng lực và nhu cầu xã hội.', `
      Chuyên viên bảo mật làm nhiệm vụ = phòng chống tấn công mạng | bán máy in | trang trí văn phòng | viết báo thể thao
      Người thiết kế trò chơi điện tử thuộc nhóm nghề = phát triển phần mềm | xây dựng | y tế | nông nghiệp
      Yếu tố nào nên cân nhắc khi chọn nghề? = Sở thích và năng lực bản thân | Bạn thân chọn gì | Nghề có tên hay nhất | Nghề không phải học
      Người làm nghề phân tích dữ liệu cần giỏi = toán, thống kê, lập trình | nấu ăn | chạy bền | ca hát
      Kĩ thuật viên sửa máy tính cần = hiểu biết về phần cứng | giọng hát hay | biết lái tàu | giỏi vẽ sơn dầu
      Muốn theo nghề tin học, ngay từ bây giờ con nên = học tốt Toán, Tin, Tiếng Anh | chỉ chơi trò chơi | bỏ các môn khác | đợi lên đại học mới học
      + Nhiều nghề tin học có thể làm việc từ xa.
      + Nữ giới có thể thành công trong ngành tin học.
      + Công nghệ mới tạo ra những nghề mới.
      - Học tin học chỉ để làm lập trình viên. # Có rất nhiều nghề khác.
      - Người làm tin học không cần ngoại ngữ. # Tài liệu phần lớn là tiếng Anh.
      - Nghề tin học không bao giờ thay đổi. # Luôn thay đổi, phải học suốt đời.
      ~ Lập trình viên = viết phần mềm
      ~ Chuyên viên bảo mật = bảo vệ hệ thống
      ~ Kĩ thuật viên phần cứng = lắp ráp, sửa chữa thiết bị
      ~ Nhà thiết kế nội dung số = làm ảnh, video, trang web
      T Con hợp với nghề tin học nào? Nêu lí do và việc cần chuẩn bị. = Nêu nghề, lí do hợp sở thích, năng lực; việc cần học.`],
  ]],
]);
