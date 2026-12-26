/* PandaSchool – ngân hàng Tin học lớp 6, 7 (Kết nối tri thức), tự soạn. Cú pháp xem monkhac.js */
'use strict';
MK.add(6, 'tin', { gk1: [1, 5], ck1: [1, 9], gk2: [10, 13], ck2: [10, 17] }, [
  ['Chủ đề 1. Máy tính và cộng đồng', [
    [1, 'Thông tin và dữ liệu', ['Thông tin đem lại hiểu biết; dữ liệu là số, chữ, hình ảnh, âm thanh được ghi lại.', 'Vật mang tin là phương tiện dùng để lưu trữ và truyền tải thông tin: sách, thẻ nhớ, USB…'], 'Dữ liệu chưa chắc là thông tin; phải có ý nghĩa với người nhận thì mới thành thông tin.', `
      Thông tin là gì? = Những gì đem lại hiểu biết cho con người | Chỉ những con số ghi trong sổ | Chỉ những điều đọc trên mạng | Các thiết bị của máy tính
      Vật nào là vật mang tin? = Thẻ nhớ | Cái cốc trống | Viên phấn mới | Đôi giày
      Số “38,5” ghi trên nhiệt kế là = dữ liệu | vật mang tin | phần mềm | thiết bị ra
      Biết bạn An sốt 38,5 °C, mẹ cho bạn nghỉ học. Kết luận “An bị sốt” là = thông tin | vật mang tin | thẻ nhớ | nhiệt kế
      Dữ liệu trong máy tính có thể ở dạng = văn bản, số, hình ảnh, âm thanh | chỉ có văn bản và các con số | chỉ có hình ảnh và đoạn phim | chỉ có âm thanh và lời nói
      Biển báo giao thông ven đường đem lại cho ta = thông tin để đi đúng luật | nơi để dán quảng cáo | chỗ để buộc xe đạp | nguồn điện chiếu sáng
      + Cùng một dữ liệu, mỗi người có thể rút ra thông tin khác nhau.
      + Thông tin giúp con người đưa ra quyết định.
      + Quyển sách là vật mang tin.
      - Thông tin và dữ liệu hoàn toàn giống nhau. # Dữ liệu là thứ được ghi lại, thông tin là hiểu biết rút ra.
      - Âm thanh không phải là dữ liệu. # Tiếng trống trường, bản ghi âm đều là dữ liệu.
      - Chỉ máy tính mới chứa được thông tin. # Sách, bảng, biển báo cũng chứa thông tin.
      ~ Tiếng trống trường = dữ liệu dạng âm thanh
      ~ Bức ảnh lớp = dữ liệu dạng hình ảnh
      ~ USB = vật mang tin
      T Lấy một ví dụ phân biệt dữ liệu và thông tin. = Ví dụ: “Mây đen kéo đến” là dữ liệu quan sát; “trời sắp mưa” là thông tin.`],
    [2, 'Xử lí thông tin', ['Bốn hoạt động: thu nhận, lưu trữ, xử lí, truyền thông tin.', 'Máy tính có bốn thành phần: thiết bị vào, bộ xử lí, bộ nhớ, thiết bị ra.'], 'Ghi bài vào vở là lưu trữ, không phải xử lí.', `
      Con chép bài vào vở là hoạt động = lưu trữ thông tin | truyền thông tin | xử lí thông tin | xoá thông tin
      Nghe thầy cô giảng bài là hoạt động = thu nhận thông tin | lưu trữ thông tin | truyền thông tin | in thông tin
      Tính nhẩm để ra đáp số là hoạt động = xử lí thông tin | thu nhận thông tin | truyền thông tin | lưu trữ thông tin
      Bộ phận nào của máy tính thực hiện việc xử lí thông tin? = Bộ xử lí (CPU) | Bàn phím | Màn hình | Loa
      Thiết bị nào giúp máy tính thu nhận thông tin? = Bàn phím | Máy in | Loa | Màn hình thường
      Máy tính giúp con người xử lí thông tin nhờ = tính toán nhanh, lưu trữ nhiều | biết suy nghĩ như con người | tự biết mình phải làm gì | không cần dùng tới điện
      + Kể lại câu chuyện cho bạn nghe là truyền thông tin.
      + Bộ nhớ của máy tính dùng để lưu trữ.
      + Bộ não con người cũng xử lí thông tin.
      - Màn hình là thiết bị vào của máy tính bàn. # Màn hình thường là thiết bị ra.
      - Máy tính làm được mọi việc mà không cần con người. # Con người phải ra lệnh, lập chương trình cho máy.
      - Truyền thông tin là giữ thông tin cho riêng mình. # Truyền là chia sẻ cho người khác.
      ~ Thu nhận = mắt nhìn, tai nghe
      ~ Lưu trữ = ghi vào sổ, vào thẻ nhớ
      ~ Xử lí = suy luận, tính toán
      ~ Truyền = nói, viết thư cho bạn
      T Nêu bốn hoạt động xử lí thông tin khi con giải một bài toán. = Đọc đề (thu nhận), ghi nhớ hoặc chép (lưu trữ), suy nghĩ tính toán (xử lí), viết lời giải (truyền).`],
    [3, 'Thông tin trong máy tính', ['Mọi dữ liệu trong máy tính đều được biểu diễn bằng dãy bit gồm 0 và 1.', '1 byte = 8 bit; 1 KB ≈ một nghìn byte, 1 MB ≈ một triệu byte, 1 GB ≈ một tỉ byte.'], 'n bit biểu diễn được 2ⁿ trạng thái: 3 bit → 8, không phải 6.', `
      Dãy bit gồm những kí hiệu nào? = 0 và 1 | 1 và 2 | A và B | 0 đến 9
      1 byte bằng = 8 bit | 2 bit | 10 bit | 1 024 bit
      Đơn vị nhỏ nhất để lưu trữ thông tin là = bit | byte | kilobyte | gigabyte
      Ba bit biểu diễn được bao nhiêu trạng thái? = 8 | 3 | 6 | 9 # 2 × 2 × 2 = 8.
      Sắp xếp nào từ bé đến lớn? = byte, KB, MB, GB | GB, MB, KB, byte | KB, byte, GB, MB | MB, KB, GB, byte
      Thẻ nhớ 1 GB chứa được khoảng bao nhiêu ảnh, mỗi ảnh khoảng 2 MB (tính 1 GB = 1 000 MB)? = 500 ảnh | 50 ảnh | 2 000 ảnh | 5 000 ảnh # 1 000 : 2 = 500.
      + Hình ảnh trong máy tính cũng được chuyển thành dãy bit.
      + Ổ đĩa cứng thường có dung lượng lớn hơn đĩa CD.
      + Việc chuyển thông tin thành dãy bit gọi là số hoá.
      - Máy tính lưu âm thanh mà không cần dãy bit. # Mọi dữ liệu trong máy đều là dãy bit.
      - 1 MB nhỏ hơn 1 KB. # 1 MB ≈ 1 000 KB.
      - Hai bit biểu diễn được đúng hai trạng thái. # Hai bit có 00, 01, 10, 11: bốn trạng thái.
      ~ KB = khoảng một nghìn byte
      ~ MB = khoảng một triệu byte
      ~ GB = khoảng một tỉ byte
      T Viết tất cả các dãy gồm 2 bit và cho biết có bao nhiêu dãy. = 00, 01, 10, 11; có 4 dãy.`],
  ]],
  ['Chủ đề 2. Mạng máy tính và Internet', [
    [4, 'Mạng máy tính', ['Hai hay nhiều máy tính, thiết bị kết nối để truyền thông tin cho nhau tạo thành mạng máy tính.', 'Mạng gồm: thiết bị đầu cuối, thiết bị kết nối (bộ chia, bộ chuyển mạch, bộ định tuyến), phần mềm mạng.'], 'Bộ định tuyến là thiết bị kết nối, không phải thiết bị đầu cuối.', `
      Mạng máy tính là = các máy tính kết nối để truyền thông tin | nhiều máy tính xếp cạnh nhau | một máy tính có nhiều màn hình | phần mềm diệt vi rút
      Lợi ích của mạng máy tính là = chia sẻ dữ liệu và thiết bị | làm máy tính nhẹ hơn | không cần dùng điện | máy không bao giờ hỏng
      Thiết bị nào là thiết bị đầu cuối? = Điện thoại thông minh | Bộ định tuyến | Bộ chuyển mạch | Dây cáp mạng
      Thiết bị nào là thiết bị kết nối? = Bộ định tuyến không dây | Máy in | Máy tính xách tay | Tai nghe
      Kết nối Wi-Fi là kết nối = không dây | bằng cáp đồng | bằng cáp quang | bằng dây điện
      Cả phòng cùng dùng chung một máy in qua mạng là ví dụ về = chia sẻ thiết bị | gõ văn bản | sửa máy tính | vẽ hình
      + Mạng có thể kết nối có dây hoặc không dây.
      + Máy tính bảng có thể nối vào mạng.
      + Phần mềm mạng giúp truyền dữ liệu giữa các máy.
      - Một máy tính đứng riêng là một mạng máy tính. # Cần ít nhất hai thiết bị kết nối.
      - Chỉ máy tính bàn mới nối được mạng. # Điện thoại, ti vi thông minh cũng nối được.
      - Dùng mạng không dây thì không có nguy cơ mất an toàn. # Cần đặt mật khẩu, cẩn thận với Wi-Fi công cộng.
      ~ Thiết bị đầu cuối = máy tính, điện thoại
      ~ Thiết bị kết nối = bộ định tuyến, bộ chuyển mạch
      ~ Phần mềm mạng = ứng dụng truyền thông, điều khiển mạng
      T Kể ba thiết bị trong nhà con có thể nối vào mạng. = Ví dụ: điện thoại, máy tính, ti vi thông minh, camera.`],
    [5, 'Internet', ['Internet là mạng liên kết các mạng máy tính trên khắp thế giới.', 'Đặc điểm: tính toàn cầu, tính tương tác, dễ tiếp cận, không chủ sở hữu.'], 'Internet không thuộc sở hữu của riêng ai; muốn dùng phải đăng kí với nhà cung cấp dịch vụ.', `
      Internet là = mạng toàn cầu kết nối các mạng máy tính | phần mềm soạn thảo văn bản | tên của một loại máy tính | mạng riêng của một trường học
      Ai là chủ sở hữu của Internet? = Không có ai là chủ | Một công ty lớn | Một nước giàu nhất | Người dùng đầu tiên
      Muốn dùng Internet ở nhà, gia đình cần đăng kí với = nhà cung cấp dịch vụ Internet | cửa hàng bán sách | trạm y tế phường | bưu tá đưa thư
      Đâu là một dịch vụ trên Internet? = Thư điện tử | Sửa xe đạp | Cắt tóc | Giặt là
      Việc hỏi bài thầy cô qua lớp học trực tuyến thể hiện đặc điểm = tính tương tác | tính bí mật | tính một chiều | tính tốn kém
      Dùng Internet quá nhiều có thể gây = mỏi mắt, xao nhãng học tập | tăng chiều cao nhanh | mắt nhìn rõ hơn | ngủ ngon hơn
      + Internet giúp tìm kiếm thông tin nhanh.
      + Người ở các nước khác nhau có thể trò chuyện qua Internet.
      + Học trực tuyến là một lợi ích của Internet.
      - Mọi thông tin trên Internet đều đúng. # Ai cũng đăng được nên phải kiểm chứng.
      - Internet chỉ dùng để chơi trò chơi. # Còn để học tập, liên lạc, mua bán…
      - Chỉ người lớn mới kết nối được Internet. # Trẻ em dùng được khi có người lớn hướng dẫn.
      ~ Tính toàn cầu = kết nối mọi nơi trên thế giới
      ~ Tính tương tác = người dùng trao đổi qua lại
      ~ Tính dễ tiếp cận = ai cũng có thể kết nối
      T Nêu ba lợi ích của Internet với việc học của con. = Tìm tài liệu, học trực tuyến, trao đổi bài với thầy cô và bạn…`],
  ]],
  ['Chủ đề 3. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin', [
    [6, 'Mạng thông tin toàn cầu', ['World Wide Web (WWW) là hệ thống các website trên Internet; các trang nối nhau bằng siêu liên kết.', 'Trình duyệt là phần mềm để truy cập trang web; mỗi website có một địa chỉ riêng.'], 'Trình duyệt (Chrome, Cốc Cốc) khác máy tìm kiếm (Google).', `
      Phần mềm nào là trình duyệt web? = Google Chrome | Microsoft Word | Scratch | Paint
      Các trang web liên kết với nhau nhờ = siêu liên kết | dây cáp điện | máy in | bàn phím
      WWW là viết tắt của = World Wide Web | World Win Web | Work With Web | Wide World Win
      Tập hợp các trang web có cùng địa chỉ truy cập gọi là = website | trình duyệt | thư mục | máy chủ in
      Muốn mở một trang web khi đã biết địa chỉ, con = gõ địa chỉ vào thanh địa chỉ | gõ địa chỉ vào máy tính bỏ túi | tắt trình duyệt đi | bấm nút in
      Trang đầu tiên hiện ra khi truy cập một website là = trang chủ | trang cuối | trang nháp | trang bìa sách
      + Một trang web có thể chứa chữ, ảnh, âm thanh và video.
      + Khi trỏ chuột vào siêu liên kết, con trỏ thường đổi thành bàn tay.
      + Nút quay lại đưa ta về trang vừa xem.
      - Trình duyệt web và website là một. # Trình duyệt là phần mềm để xem website.
      - Mỗi website không cần địa chỉ. # Phải có địa chỉ mới truy cập được.
      - Siêu liên kết chỉ gắn được vào chữ. # Có thể gắn vào ảnh, nút bấm.
      ~ Trình duyệt = phần mềm xem trang web
      ~ Website = nhóm trang web cùng địa chỉ
      ~ Siêu liên kết = nháy vào để sang trang khác
      T Viết các bước truy cập một website khi biết địa chỉ. = Mở trình duyệt → gõ địa chỉ vào thanh địa chỉ → nhấn Enter.`],
    [7, 'Tìm kiếm thông tin trên Internet', ['Máy tìm kiếm trả về danh sách liên kết đến trang có chứa từ khoá.', 'Đặt từ khoá trong dấu ngoặc kép để tìm chính xác cụm từ.'], 'Từ khoá nên ngắn gọn, đúng trọng tâm; không gõ cả đoạn văn.', `
      Đâu là máy tìm kiếm? = Google | Word | PowerPoint | Bộ định tuyến
      Để tìm đúng nguyên cụm từ, ta đặt từ khoá trong = dấu ngoặc kép | dấu ngoặc nhọn | dấu chấm than | dấu gạch chéo
      Kết quả của máy tìm kiếm là = danh sách liên kết đến các trang web | một quyển sách giấy | một thư điện tử | một bảng điểm
      Tìm về cách phòng dịch sốt xuất huyết, từ khoá phù hợp nhất là = phòng sốt xuất huyết | sốt | con muỗi | bệnh viện gần nhà
      Từ khoá là = từ ngữ liên quan đến nội dung cần tìm | mật khẩu của tài khoản đang dùng | tên của máy tính | tên người dùng
      Kết quả tìm kiếm có thể ở dạng = văn bản, hình ảnh, video | chỉ văn bản dài | chỉ hình ảnh màu | chỉ âm thanh
      + Đổi từ khoá có thể cho kết quả khác.
      + Nên so sánh thông tin từ nhiều trang.
      + Có thể tìm kiếm riêng hình ảnh.
      - Kết quả đầu tiên luôn là đúng nhất. # Có thể là quảng cáo; phải đọc và kiểm tra.
      - Từ khoá càng dài càng tốt. # Nên ngắn, đúng trọng tâm.
      - Tìm được bài trên mạng thì cứ chép và ghi tên mình. # Phải ghi nguồn, tôn trọng tác giả.
      ~ “hoa sen” (có ngoặc kép) = tìm đúng cả cụm từ
      ~ hoa sen (không ngoặc) = tìm trang có các từ hoa, sen
      ~ Liên kết trong kết quả = nháy để mở trang web
      > Sắp xếp các bước tìm kiếm thông tin : Mở trình duyệt > Vào máy tìm kiếm > Gõ từ khoá > Chọn liên kết phù hợp
      T Con sẽ dùng từ khoá nào để tìm cách chăm sóc cây xương rồng? Vì sao? = Ví dụ “chăm sóc cây xương rồng”: ngắn, đúng trọng tâm.`],
    [8, 'Thư điện tử', ['Địa chỉ thư có dạng: tên đăng nhập @ địa chỉ máy chủ thư (viết liền, không dấu cách).', 'Ưu điểm: nhanh, rẻ, gửi được cho nhiều người, đính kèm tệp. Hạn chế: thư rác, vi rút, lừa đảo.'], 'Địa chỉ thư phải có kí tự @ và không có dấu cách.', `
      Địa chỉ thư điện tử nào viết đúng? = bongsen@gmail.com | bongsen.gmail.com | bong sen@gmail | @gmail.com
      Kí tự bắt buộc phải có trong địa chỉ thư điện tử là = @ | $ | & | %
      Đâu là ưu điểm của thư điện tử? = Gửi nhanh, đính kèm được tệp | Không bao giờ có thư rác | Không cần kết nối mạng | Gửi được cả đồ ăn
      Nhận thư lạ có tệp đính kèm, con nên = không mở, hỏi người lớn | mở ngay xem có gì | gửi tiếp cho cả lớp | trả lời kèm mật khẩu
      Dùng xong thư điện tử ở máy công cộng, con cần = đăng xuất khỏi tài khoản | để nguyên cho người sau | lưu mật khẩu trên máy | tắt màn hình là đủ
      Phần cho biết nội dung chính của thư là = tiêu đề thư | chữ kí | địa chỉ người gửi | tệp đính kèm
      + Có thể gửi một thư cho nhiều người cùng lúc.
      + Mỗi địa chỉ thư điện tử là duy nhất.
      + Nên viết tiêu đề thư rõ ràng.
      - Có thể cho bạn thân mượn mật khẩu thư. # Mật khẩu phải giữ kín.
      - Không cần Internet vẫn gửi được thư điện tử. # Phải có kết nối mạng.
      - Thư điện tử không gửi kèm được ảnh. # Ảnh gửi được dưới dạng tệp đính kèm.
      ~ Hộp thư đến = thư người khác gửi cho mình
      ~ Thư nháp = thư đang viết dở
      ~ Thư rác = thư quảng cáo, không mong muốn
      T Nêu hai điều cần làm để dùng thư điện tử an toàn. = Đặt mật khẩu mạnh, đăng xuất, không mở thư và tệp lạ…`],
  ]],
  ['Chủ đề 4. Đạo đức, pháp luật và văn hoá trong môi trường số', [
    [9, 'An toàn thông tin trên Internet', ['Tác hại: lộ thông tin cá nhân, vi rút, bị lừa đảo, bắt nạt, nghiện mạng.', 'Quy tắc: giữ an toàn, không gặp gỡ người lạ, không chấp nhận tệp lạ, kiểm tra độ tin cậy, nói với người lớn.'], 'Không nên đăng địa chỉ nhà, số điện thoại, lịch đi học lên mạng.', `
      Bị bạn trên mạng nhắn tin đe doạ, con nên = nói với bố mẹ hoặc thầy cô | giữ kín một mình | đe doạ lại bạn đó | làm theo lời bạn đó
      Mật khẩu nào mạnh nhất? = Gau#Tre29x! | 12345678 | matkhau | ngày sinh của con
      Người quen trên mạng rủ gặp riêng, con nên = từ chối và báo người lớn | đi một mình cho nhanh | rủ thêm em nhỏ đi | gửi địa chỉ nhà
      Để phòng vi rút máy tính, cần = cài phần mềm diệt vi rút | lau màn hình mỗi ngày | tắt đèn phòng | rút bàn phím
      Thông tin nào không nên công khai trên mạng? = Địa chỉ nhà và số điện thoại | Tên cuốn sách con thích | Tên loài hoa con thích | Bài thơ con thuộc
      Trước khi đăng ảnh của bạn lên mạng, con cần = xin phép bạn | ghép thêm hình xấu | viết lời trêu chọc | đăng rồi báo sau
      + Nên đăng xuất khi dùng máy chung.
      + Chia sẻ tin chưa kiểm chứng có thể gây hại.
      + Nên giới hạn thời gian dùng mạng mỗi ngày.
      - Trúng thưởng trên mạng thì gửi ngay số tài khoản. # Đó thường là lừa đảo.
      - Bắt nạt trên mạng không gây hại vì không đánh ai. # Lời nói xúc phạm làm tổn thương người khác.
      - Tệp do người lạ gửi luôn an toàn. # Có thể chứa vi rút.
      ~ Mật khẩu mạnh = có chữ hoa, chữ thường, số, kí hiệu
      ~ Lừa đảo = tin báo trúng thưởng, đòi nộp tiền
      ~ Vi rút máy tính = phần mềm phá hoại dữ liệu
      T Nêu ba quy tắc an toàn khi con dùng Internet. = Giữ bí mật thông tin cá nhân, không gặp người lạ, không mở tệp lạ, báo người lớn…`],
  ]],
  ['Chủ đề 5. Ứng dụng tin học', [
    [10, 'Sơ đồ tư duy', ['Sơ đồ tư duy trình bày thông tin bằng từ ngữ ngắn gọn, hình ảnh, đường nối, màu sắc.', 'Chủ đề chính ở giữa, từ đó toả ra các nhánh chính rồi nhánh nhỏ.'], 'Trên nhánh chỉ ghi từ khoá, không chép cả câu dài.', `
      Chủ đề chính của sơ đồ tư duy thường đặt ở = giữa hình | góc dưới | mặt sau tờ giấy | cuối nhánh nhỏ
      Trên các nhánh nên viết = từ khoá ngắn gọn | cả đoạn văn dài | số trang sách | toàn dấu câu
      Lợi ích của sơ đồ tư duy là = dễ nhớ, thấy mối liên hệ giữa các ý | không cần suy nghĩ gì | thay được mọi quyển sách | luôn vẽ nhanh hơn viết
      Tạo sơ đồ tư duy bằng phần mềm có ưu điểm = dễ sửa, dễ chia sẻ | không cần máy tính | không cần chủ đề | luôn tự viết nội dung
      Triển khai chi tiết cho nhánh chính bằng = các nhánh nhỏ hơn | một trang mới | một bảng tính | một thư điện tử
      Khi tóm tắt bài học, con làm gì trước? = Xác định chủ đề chính | Tô màu các nhánh nhỏ | Vẽ hình trang trí | Ghi tên người vẽ
      + Có thể vẽ sơ đồ tư duy trên giấy.
      + Dùng màu khác nhau giúp phân biệt các nhánh.
      + Sơ đồ tư duy hợp để ghi chép, lập kế hoạch.
      - Sơ đồ tư duy chỉ vẽ được bằng máy tính. # Vẽ tay trên giấy cũng được.
      - Sơ đồ tư duy không được dùng hình ảnh. # Hình ảnh giúp dễ nhớ.
      - Mỗi sơ đồ chỉ có đúng một nhánh. # Có bao nhiêu ý lớn thì bấy nhiêu nhánh.
      ~ Chủ đề chính = nằm ở trung tâm
      ~ Nhánh chính = ý lớn của chủ đề
      ~ Nhánh nhỏ = chi tiết của ý lớn
      > Các bước tạo sơ đồ tư duy : Viết chủ đề ở giữa > Vẽ các nhánh chính > Vẽ nhánh nhỏ > Tô màu, thêm hình
      T Vẽ sơ đồ tư duy về “Gia đình em” có ít nhất ba nhánh. = Có chủ đề ở giữa, đủ ba nhánh, từ khoá ngắn.`],
    [11, 'Định dạng văn bản', ['Định dạng đoạn văn: căn lề, thụt lề, khoảng cách dòng và đoạn.', 'Thiết lập trang: lề trang, hướng trang (dọc, ngang), cỡ giấy. Xem trước khi in.'], 'Muốn định dạng một đoạn chỉ cần đặt con trỏ vào đoạn đó; định dạng chữ thì phải chọn chữ.', `
      Tiêu đề văn bản thường được = căn giữa | căn trái | căn phải | thụt lùi
      Lệnh nào thuộc định dạng đoạn văn bản? = Căn đều hai bên | In đậm chữ | Đổi màu chữ | Đổi phông chữ
      Hướng trang ngang phù hợp khi = trang có bảng rộng nhiều cột | trang chỉ có một câu | viết thư cho bạn | gõ bài thơ bốn chữ
      Chọn hướng trang nằm ở nhóm lệnh = thiết lập trang | màu chữ | tìm kiếm | chèn ảnh
      Trước khi in, con nên = xem trước trang in | xoá văn bản | tắt máy in | đổi mật khẩu
      Khoảng cách từ mép giấy đến phần chữ gọi là = lề trang | cỡ chữ | phông chữ | đầu dòng
      + Định dạng giúp văn bản dễ đọc, đẹp hơn.
      + Căn đều làm hai mép chữ thẳng hàng.
      + Có thể tăng khoảng cách giữa các dòng.
      - Định dạng làm thay đổi nội dung văn bản. # Chỉ thay đổi cách trình bày.
      - Trang văn bản chỉ có hướng dọc. # Có cả hướng ngang.
      - In đậm là định dạng đoạn văn. # In đậm là định dạng kí tự.
      ~ Ctrl + E = căn giữa
      ~ Ctrl + L = căn trái
      ~ Ctrl + R = căn phải
      ~ Ctrl + J = căn đều
      T Nêu ba việc con làm để một văn bản đẹp, dễ đọc. = Tiêu đề căn giữa, chữ đậm; chỉnh giãn dòng, thụt đầu dòng; căn lề…`],
    [12, 'Trình bày thông tin ở dạng bảng', ['Bảng gồm các hàng và cột; giao của hàng và cột là ô.', 'Bảng giúp trình bày cô đọng, dễ tìm kiếm, so sánh.'], 'Muốn chèn thêm hàng, phải đặt con trỏ vào một ô trong bảng trước.', `
      Nội dung nào hợp nhất để trình bày dạng bảng? = Thời khoá biểu | Bài thơ lục bát | Lá thư gửi bà | Truyện cổ tích
      Giao của một hàng và một cột gọi là = ô | lề | trang | dòng
      Bảng có 4 hàng, 5 cột có tất cả bao nhiêu ô? = 20 | 9 | 16 | 25
      Để tạo bảng, ta vào thẻ = Insert (Chèn) | Home (Trang chủ) | View (Xem) | Review (Xem lại)
      Ghép nhiều ô thành một ô bằng lệnh = Merge Cells | Split Cells | Delete Row | Sort
      Ưu điểm của bảng là = dễ so sánh, dễ tìm thông tin | làm văn bản dài hơn | không cần tiêu đề | chỉ chứa được số
      + Có thể chèn hình ảnh vào ô của bảng.
      + Có thể thay đổi độ rộng của cột.
      + Hàng đầu tiên thường ghi tiêu đề các cột.
      - Tạo bảng xong thì không thêm được hàng. # Có thể thêm, xoá hàng và cột.
      - Bảng chỉ chứa được số. # Chứa được chữ, số, hình.
      - Không đổi được màu nền của ô. # Đổi được bằng lệnh tô nền.
      ~ Merge Cells = gộp ô
      ~ Split Cells = tách ô
      ~ Delete Rows = xoá hàng
      T Kể hai loại thông tin trong đời sống nên trình bày bằng bảng. = Thời khoá biểu, danh sách lớp, bảng giá, lịch trực nhật…`],
    [13, 'Thực hành: Tìm kiếm và thay thế', ['Find (Tìm kiếm) giúp định vị nhanh từ trong văn bản: Ctrl + F.', 'Replace (Thay thế) đổi từ này thành từ khác: Ctrl + H.'], 'Replace All thay hết một lượt nên phải kiểm tra trước để không thay nhầm.', `
      Tổ hợp phím mở công cụ tìm kiếm là = Ctrl + F | Ctrl + S | Ctrl + P | Ctrl + V
      Tổ hợp phím mở công cụ thay thế trong Word là = Ctrl + H | Ctrl + C | Ctrl + B | Ctrl + A
      Muốn đổi mọi từ “thày” thành “thầy”, con dùng = Replace All | Undo | Print | Save As
      Ô “Replace with” dùng để gõ = từ thay thế | từ cần tìm | tên tệp | số trang
      Ô “Find what” dùng để gõ = từ cần tìm | từ thay thế | mật khẩu | cỡ chữ
      Trước khi bấm Replace All, nên = xem có thể thay nhầm chỗ nào không | xoá hết văn bản đang có | tắt phần mềm soạn thảo | in ra giấy
      + Công cụ tìm kiếm rất có ích với văn bản dài.
      + Lỡ thay nhầm có thể dùng lệnh Undo.
      + Replace chỉ thay từng chỗ một.
      - Muốn tìm một từ phải đọc lại cả văn bản. # Dùng Find nhanh hơn nhiều.
      - Lệnh Find sẽ xoá từ tìm được. # Find chỉ chỉ ra vị trí.
      - Replace All chỉ thay chỗ đầu tiên. # Nó thay tất cả.
      ~ Find Next = tìm vị trí tiếp theo
      ~ Replace = thay một chỗ
      ~ Replace All = thay tất cả
      T Vì sao cần cẩn thận khi dùng Replace All? Cho ví dụ. = Có thể thay nhầm phần nằm trong từ khác, ví dụ đổi “an” thành “bình” làm hỏng từ “ban”.`],
    [14, 'Thực hành tổng hợp: Hoàn thiện sổ lưu niệm', ['Sổ lưu niệm kết hợp văn bản, hình ảnh, bảng và sơ đồ tư duy.', 'Làm theo trình tự: lập dàn ý, soạn nội dung, chèn hình và bảng, định dạng, kiểm tra, lưu và in.'], 'Lưu bài thường xuyên để không mất dữ liệu.', `
      Việc nên làm đầu tiên khi làm sổ lưu niệm là = lập dàn ý nội dung | in ra giấy | đóng thành quyển | tô màu bìa
      Danh sách thành viên lớp nên trình bày bằng = bảng | đoạn văn dài | sơ đồ mạch điện | biểu tượng cười
      Để lưu văn bản, dùng tổ hợp phím = Ctrl + S | Ctrl + X | Ctrl + Z | Ctrl + N
      Chèn ảnh lớp vào văn bản bằng thẻ = Insert | References | Mailings | Review
      Muốn hình ảnh nhỏ lại mà không méo, con kéo = nút ở góc hình | nút giữa cạnh trên | nút giữa cạnh bên | chữ chú thích
      Muốn dùng ảnh của bạn trong sổ, con cần = hỏi ý bạn trước | lấy luôn không nói | cắt mặt bạn đi | ghi tên người khác
      + Nên thống nhất phông chữ trong cả cuốn sổ.
      + Nên đọc soát lỗi chính tả trước khi in.
      + Có thể chia việc cho các bạn trong nhóm.
      - Càng nhiều kiểu chữ thì sổ càng đẹp. # Dùng quá nhiều kiểu làm rối mắt.
      - Chỉ cần lưu một lần khi làm xong. # Nên lưu thường xuyên phòng mất điện.
      - Sổ lưu niệm không được dùng sơ đồ tư duy. # Có thể dùng để giới thiệu lớp.
      ~ Giới thiệu các tổ trong lớp = sơ đồ tư duy
      ~ Danh sách, ngày sinh = bảng
      ~ Cảm nghĩ về lớp = đoạn văn bản
      T Liệt kê các phần con muốn có trong sổ lưu niệm của lớp. = Bìa, lời giới thiệu, danh sách, ảnh, kỉ niệm, lời nhắn…`],
  ]],
  ['Chủ đề 6. Giải quyết vấn đề với sự trợ giúp của máy tính', [
    [15, 'Thuật toán', ['Thuật toán là dãy hữu hạn các chỉ dẫn rõ ràng, có trình tự để giải quyết một nhiệm vụ.', 'Mô tả bằng liệt kê hoặc sơ đồ khối. Đầu vào: dữ liệu ban đầu; đầu ra: kết quả.'], 'Đổi thứ tự các bước có thể làm sai kết quả.', `
      Thuật toán là = dãy các chỉ dẫn rõ ràng, có trình tự | một loại máy tính mới | tên của một bài hát | bộ phận của bàn phím
      Bài toán tính chu vi hình chữ nhật có đầu vào là = chiều dài và chiều rộng | chu vi hình chữ nhật | màu của hình | đơn vị đo diện tích
      Bài toán tìm số lớn hơn trong hai số a và b có đầu ra là = số lớn hơn | hai số a và b | tổng của a và b | số lần so sánh
      Trong sơ đồ khối, hình thoi dùng để biểu diễn = bước kiểm tra điều kiện | bước bắt đầu | bước kết thúc | tên thuật toán
      Có thể mô tả thuật toán bằng = liệt kê các bước hoặc sơ đồ khối | chỉ bằng một bức tranh phong cảnh | chỉ bằng một bài hát | chỉ bằng một con số
      Công thức nấu ăn viết từng bước giống với = thuật toán | vật mang tin rỗng | mạng máy tính | địa chỉ web
      + Thuật toán phải có điểm dừng.
      + Mỗi bước của thuật toán phải rõ ràng.
      + Một bài toán có thể có nhiều thuật toán giải.
      - Thuật toán có thể kéo dài mãi không dừng. # Thuật toán gồm hữu hạn bước.
      - Chỉ máy tính mới thực hiện được thuật toán. # Con người cũng làm theo được.
      - Đảo thứ tự các bước không ảnh hưởng gì. # Có thể ra kết quả sai.
      ~ Hình thoi = kiểm tra điều kiện
      ~ Hình chữ nhật = bước xử lí
      ~ Hình bình hành = nhập, xuất dữ liệu
      ~ Mũi tên = thứ tự thực hiện
      T Viết thuật toán tính trung bình cộng hai số a và b. = Nhập a, b → tính (a + b) : 2 → thông báo kết quả → kết thúc.`],
    [16, 'Các cấu trúc điều khiển', ['Ba cấu trúc: tuần tự, rẽ nhánh, lặp.', 'Rẽ nhánh: “Nếu … thì …” (thiếu) hoặc “Nếu … thì … nếu không thì …” (đủ).'], 'Việc làm đi làm lại là lặp; việc chọn một trong hai hướng là rẽ nhánh.', `
      “Nếu trời mưa thì mang áo mưa” thuộc cấu trúc = rẽ nhánh dạng thiếu | rẽ nhánh dạng đủ | lặp | tuần tự
      “Nhặt từng hòn sỏi cho đến khi hết” thuộc cấu trúc = lặp | tuần tự | rẽ nhánh dạng đủ | rẽ nhánh dạng thiếu
      “Nếu số chia hết cho 2 thì báo số chẵn, nếu không thì báo số lẻ” là = rẽ nhánh dạng đủ | rẽ nhánh dạng thiếu | lặp với số lần biết trước | tuần tự
      “Đánh răng, rửa mặt rồi ăn sáng” thuộc cấu trúc = tuần tự | lặp | rẽ nhánh | không có cấu trúc
      “Chạy 5 vòng sân” là cấu trúc = lặp với số lần biết trước | lặp với số lần chưa biết trước | rẽ nhánh dạng đủ | rẽ nhánh dạng thiếu
      Cấu trúc lặp cần có = điều kiện để dừng | hai kết quả khác nhau | một bức tranh | mật khẩu
      + Một thuật toán có thể dùng cả ba cấu trúc.
      + Cấu trúc tuần tự làm lần lượt từ trên xuống.
      + Rẽ nhánh luôn có bước kiểm tra điều kiện.
      - Cấu trúc lặp không cần điều kiện dừng. # Không dừng thì lặp mãi.
      - Rẽ nhánh dạng thiếu có hai việc để chọn. # Dạng thiếu chỉ có một việc khi điều kiện đúng.
      - “Lặp lại cho đến khi sạch” là cấu trúc tuần tự. # Đó là cấu trúc lặp.
      ~ Nếu … thì … = rẽ nhánh dạng thiếu
      ~ Nếu … thì … nếu không thì … = rẽ nhánh dạng đủ
      ~ Lặp lại … đến khi … = cấu trúc lặp
      T Lấy một ví dụ trong đời sống cho mỗi cấu trúc điều khiển. = Đủ ba ví dụ: tuần tự, rẽ nhánh, lặp.`],
    [17, 'Chương trình máy tính', ['Chương trình là thuật toán được viết bằng ngôn ngữ lập trình để máy tính hiểu và thực hiện.', 'Trong Scratch, chương trình được tạo bằng cách kéo thả, ghép các khối lệnh.'], 'Máy tính làm đúng theo lệnh, lệnh sai thì kết quả sai.', `
      Chương trình máy tính là = các lệnh để máy tính thực hiện nhiệm vụ | tờ hướng dẫn mua máy | danh sách các trang web | bộ phận bên trong máy
      Scratch là = môi trường lập trình kéo thả | phần mềm diệt vi rút | trình duyệt web | hộp thư điện tử
      Để máy tính hiểu, thuật toán phải viết bằng = ngôn ngữ lập trình | thơ lục bát | sơ đồ tư duy | tiếng địa phương
      Trong Scratch, khối “lặp lại 10” thể hiện cấu trúc = lặp | rẽ nhánh | tuần tự | nhập dữ liệu
      Trong Scratch, khối “nếu … thì … nếu không thì …” thể hiện = rẽ nhánh | lặp | phát âm thanh | vẽ hình
      Chương trình chạy ra kết quả sai, con nên = xem lại các lệnh và thứ tự lệnh | mua ngay máy tính mới | đổi màu bàn phím | tắt màn hình
      + Trong Scratch có thể điều khiển nhân vật di chuyển.
      + Một thuật toán có thể viết thành chương trình trong nhiều ngôn ngữ.
      + Máy tính thực hiện các lệnh theo trình tự.
      - Máy tính tự sửa được mọi lỗi trong chương trình. # Người lập trình phải tìm và sửa.
      - Viết chương trình không cần nghĩ thuật toán trước. # Cần có thuật toán rõ ràng.
      - Scratch chỉ dùng để nghe nhạc. # Scratch dùng để lập trình trò chơi, câu chuyện.
      ~ Khối “hỏi … và đợi” = nhập dữ liệu
      ~ Khối “nói …” = xuất kết quả
      ~ Khối “lặp lại …” = cấu trúc lặp
      > Các bước làm một chương trình : Xác định bài toán > Mô tả thuật toán > Viết chương trình > Chạy thử và sửa lỗi
      T Viết các lệnh để nhân vật Scratch hỏi tên rồi nói lời chào. = Hỏi “Bạn tên gì?” và đợi → nói “Xin chào” kết hợp câu trả lời.`],
  ]],
]);

MK.add(7, 'tin', { gk1: [1, 5], ck1: [1, 8], gk2: [9, 12], ck2: [9, 16] }, [
  ['Chủ đề 1. Máy tính và cộng đồng', [
    [1, 'Thiết bị vào – ra', ['Thiết bị vào đưa thông tin vào máy (chuột, bàn phím, micro, máy quét); thiết bị ra đưa thông tin ra ngoài (màn hình, loa, máy in).', 'Màn hình cảm ứng vừa là thiết bị vào vừa là thiết bị ra.'], 'Cắm, rút thiết bị sai cách có thể làm hỏng máy.', `
      Thiết bị nào là thiết bị vào? = Micro | Loa | Máy in | Máy chiếu
      Thiết bị nào là thiết bị ra? = Máy in | Bàn phím | Chuột | Máy quét
      Thiết bị vừa vào vừa ra là = màn hình cảm ứng | bàn phím thường | loa thùng | chuột không dây
      Máy quét đưa vào máy tính dữ liệu dạng = hình ảnh | âm thanh | mùi vị | nhiệt độ
      Trước khi tháo USB, con nên = chọn ngắt kết nối an toàn | rút thật mạnh | tắt loa | nhấn phím Enter
      Webcam dùng để = thu hình ảnh vào máy | phát âm thanh ra ngoài | in ảnh ra giấy | lưu trữ văn bản
      + Loa đưa âm thanh từ máy tính ra ngoài.
      + Nên lắp máy in khi đã đọc hướng dẫn.
      + Tay cầm trò chơi là thiết bị vào.
      - Micro là thiết bị ra. # Micro thu âm thanh vào máy.
      - Mọi màn hình đều chỉ là thiết bị ra. # Màn hình cảm ứng còn nhận thao tác chạm.
      - Cắm nhầm cổng thì cứ ấn mạnh cho vào. # Sẽ làm hỏng cổng nối.
      ~ Bàn phím = nhập văn bản, số
      ~ Loa = phát âm thanh
      ~ Máy chiếu = phóng hình ảnh lên màn lớn
      ~ Máy quét = đưa hình trên giấy vào máy
      T Kể hai thiết bị vào, hai thiết bị ra và nêu chức năng. = Đúng tên và chức năng của bốn thiết bị.`],
    [2, 'Phần mềm máy tính', ['Hệ điều hành quản lí, điều khiển mọi hoạt động của máy tính (Windows, macOS, Android).', 'Phần mềm ứng dụng giúp làm công việc cụ thể (soạn thảo, vẽ, trình duyệt).'], 'Máy tính phải có hệ điều hành trước rồi mới cài phần mềm ứng dụng.', `
      Phần mềm nào là hệ điều hành? = Windows 11 | Microsoft Word | Google Chrome | Scratch
      Phần mềm nào là phần mềm ứng dụng? = Phần mềm nghe nhạc | Android | Linux | iOS
      Chức năng của hệ điều hành là = quản lí, điều khiển mọi hoạt động | chỉ dùng để vẽ và tô màu tranh | chỉ dùng để gửi thư | chỉ để chơi trò chơi
      Tệp có phần mở rộng .docx thường là = văn bản | âm thanh | hình ảnh | video
      Tệp có phần mở rộng .mp3 là = âm thanh | văn bản | trang tính | hình ảnh
      Hệ điều hành dùng cho điện thoại là = Android | Windows XP | PowerPoint | Excel
      + Phần mở rộng cho biết loại của tệp.
      + Phần mềm ứng dụng cần hệ điều hành để chạy.
      + Trình duyệt web là phần mềm ứng dụng.
      - Có thể chạy phần mềm soạn thảo mà không cần hệ điều hành. # Hệ điều hành phải có trước.
      - Mỗi máy tính chỉ cài được một phần mềm ứng dụng. # Cài được nhiều.
      - Tệp .jpg là tệp âm thanh. # .jpg là ảnh.
      ~ .docx = văn bản
      ~ .xlsx = bảng tính
      ~ .pptx = bài trình chiếu
      ~ .jpg = hình ảnh
      T Phân biệt hệ điều hành và phần mềm ứng dụng, cho ví dụ. = Hệ điều hành quản lí máy (Windows); ứng dụng làm việc cụ thể (Word).`],
    [3, 'Quản lí dữ liệu trong máy tính', ['Đặt tên tệp, thư mục ngắn gọn, dễ nhớ; sắp xếp thành cây thư mục.', 'Bảo vệ dữ liệu: sao lưu, đặt mật khẩu, dùng phần mềm chống vi rút.'], 'Sao lưu trên cùng một ổ đĩa thì hỏng ổ vẫn mất hết.', `
      Cách nào bảo vệ dữ liệu khi ổ cứng hỏng? = Sao lưu sang thiết bị khác | Đổi hình nền máy | Tăng âm lượng loa | Đổi tên thư mục
      Mật khẩu nên = có chữ, số, kí hiệu và khó đoán | là ngày sinh của mình | giống nhau ở mọi nơi | dán lên màn hình
      Tên tệp nào hợp lí nhất? = BaiVan_Tuan5.docx | aaaa.docx | 123.docx | abcxyz.docx
      Lưu trữ đám mây là = lưu dữ liệu trên máy chủ qua Internet | ghi dữ liệu lên giấy | lưu vào ổ cứng trong máy | chụp ảnh bầu trời
      Phần mềm nào có trên Windows dùng để chống vi rút? = Windows Defender | Paint | Notepad | Calculator
      Thư mục có thể chứa = tệp và thư mục con | chỉ một tệp duy nhất | chỉ hình ảnh | chỉ phần mềm
      + Nên sao lưu dữ liệu quan trọng thường xuyên.
      + Vi rút có thể làm hỏng hoặc mất dữ liệu.
      + Có thể đổi tên thư mục.
      - Mật khẩu 123456 rất an toàn. # Đây là mật khẩu dễ đoán nhất.
      - Hai tệp cùng tên, cùng loại để được trong một thư mục. # Máy không cho phép trùng.
      - Chỉ cần diệt vi rút một lần là đủ. # Cần cập nhật và quét thường xuyên.
      ~ Sao lưu nội bộ = chép sang ổ khác của cùng máy
      ~ Sao lưu bên ngoài = chép sang USB, ổ cứng rời
      ~ Sao lưu từ xa = đưa lên đám mây
      T Nêu ba việc con làm để giữ dữ liệu học tập không bị mất. = Sao lưu USB, đám mây; cài chống vi rút; đặt tên, sắp xếp rõ ràng…`],
  ]],
  ['Chủ đề 2. Tổ chức lưu trữ, tìm kiếm và trao đổi thông tin', [
    [4, 'Mạng xã hội và một số kênh trao đổi thông tin trên Internet', ['Kênh trao đổi: thư điện tử, diễn đàn, mạng xã hội, tin nhắn.', 'Mạng xã hội giúp kết nối, chia sẻ; thường yêu cầu người dùng từ 13 tuổi trở lên.'], 'Thông tin trên mạng xã hội chưa chắc đúng, không vội chia sẻ.', `
      Đâu là một mạng xã hội? = Facebook | Excel | Windows | Scratch
      Nhiều mạng xã hội quy định tuổi tối thiểu để tạo tài khoản là = 13 tuổi | 5 tuổi | 7 tuổi | 30 tuổi
      Mặt trái của mạng xã hội là = dễ gặp tin giả, bị bắt nạt | giúp liên lạc với bạn bè | học nhóm từ xa | chia sẻ kiến thức
      Kênh nào dùng để hỏi đáp theo từng chủ đề? = Diễn đàn | Máy in | Bàn phím | Ổ cứng
      Hành vi nào nên làm trên mạng xã hội? = Chia sẻ điều tích cực, có nguồn rõ ràng | Đăng ảnh xấu của bạn để trêu | Kết bạn với mọi người lạ | Đăng số tài khoản của bố mẹ
      Trước khi chia sẻ một tin, con cần = kiểm tra tin có đúng không | đếm số lượt thích | xem ai chia sẻ trước | đổi ảnh đại diện
      + Có thể đặt chế độ riêng tư cho bài đăng.
      + Mạng xã hội giúp giữ liên lạc với người ở xa.
      + Đăng tin sai sự thật có thể bị xử phạt.
      - Xoá bài đăng là không ai còn xem được nữa. # Người khác có thể đã chụp, lưu lại.
      - Trên mạng thì nói gì cũng được. # Vẫn phải tuân theo pháp luật và lịch sự.
      - Tài khoản mạng xã hội không cần mật khẩu. # Cần mật khẩu mạnh.
      ~ Thư điện tử = gửi thư kèm tệp qua mạng
      ~ Diễn đàn = thảo luận theo chủ đề
      ~ YouTube = chia sẻ video
      T Nêu hai lợi ích và hai tác hại của mạng xã hội. = Lợi: kết nối, học hỏi. Hại: tốn thời gian, tin giả, lộ thông tin, bắt nạt.`],
  ]],
  ['Chủ đề 3. Đạo đức, pháp luật và văn hoá trong môi trường số', [
    [5, 'Ứng xử trên mạng', ['Ứng xử có văn hoá: tôn trọng, lịch sự, không xúc phạm, bảo vệ thông tin cá nhân.', 'Gặp nội dung xấu: đóng lại, chặn, báo cho người lớn. Tránh nghiện Internet.'], 'Trên mạng cũng là giao tiếp với người thật.', `
      Khi bị bạn viết lời khó nghe trên mạng, con nên = bình tĩnh, chặn và báo người lớn | chửi lại cho hả giận | rủ bạn khác vào chửi | đăng ảnh xấu của bạn
      Biểu hiện của nghiện Internet là = bồn chồn khi không được vào mạng | học bài xong mới xem mạng | chơi thể thao mỗi chiều | đọc sách trước khi ngủ
      Bất ngờ gặp trang web có nội dung xấu, con cần = đóng trang ngay và báo người lớn | xem tiếp cho biết | gửi cho các bạn | lưu lại để dành
      Tin nhắn viết TOÀN CHỮ HOA dễ bị hiểu là = đang quát mắng | rất lịch sự | đang thì thầm | đang cảm ơn
      Cách phòng tránh nghiện Internet là = giới hạn giờ dùng, tham gia thể thao | thức khuya lên mạng | bỏ bữa để chơi | giấu bố mẹ dùng máy
      Việc nào là thiếu văn hoá trên mạng? = Chế ảnh để chê bai ngoại hình bạn | Cảm ơn khi được giúp đỡ | Dùng từ ngữ lịch sự | Hỏi ý bạn trước khi đăng ảnh
      + Nên suy nghĩ kĩ trước khi bình luận.
      + Có thể nhờ thầy cô giúp khi bị bắt nạt trên mạng.
      + Nghiện Internet gây hại sức khoẻ và học tập.
      - Dùng tên giả thì không phải chịu trách nhiệm. # Cơ quan chức năng vẫn tìm ra được.
      - Im lặng chịu đựng là cách tốt nhất khi bị bắt nạt. # Cần nói với người tin cậy.
      - Ngồi máy tính 8 tiếng một ngày để giải trí là bình thường. # Hại mắt, cột sống, tinh thần.
      ~ Nên làm = nói lời lịch sự, tôn trọng
      ~ Không nên làm = lan truyền tin đồn
      ~ Khi gặp nội dung xấu = đóng lại, báo người lớn
      T Bạn con chơi điện tử tới 1 giờ sáng mỗi ngày. Con khuyên bạn điều gì? = Nêu tác hại, đề nghị đặt giờ, chơi thể thao, nhờ bố mẹ hỗ trợ.`],
  ]],
  ['Chủ đề 4. Ứng dụng tin học', [
    [6, 'Làm quen với phần mềm bảng tính', ['Trang tính gồm các hàng (1, 2, 3…) và cột (A, B, C…). Địa chỉ ô: tên cột trước, tên hàng sau, ví dụ C5.', 'Vùng dữ liệu ghi địa chỉ ô đầu và ô cuối, cách nhau dấu hai chấm: A1:C4.'], 'Viết C5, không viết 5C.', `
      Ô ở cột D, hàng 7 có địa chỉ là = D7 | 7D | D:7 | 7:D
      Vùng A1:B3 có bao nhiêu ô? = 6 | 3 | 2 | 4 # 2 cột × 3 hàng.
      Tên các cột của trang tính là = chữ cái A, B, C… | số 1, 2, 3… | số La Mã | dấu sao
      Một bảng tính có thể gồm = nhiều trang tính | đúng một ô | chỉ một hàng | không có trang nào
      Dữ liệu số khi nhập vào ô mặc định được căn = phải | trái | giữa | đều
      Dữ liệu chữ khi nhập vào ô mặc định được căn = trái | phải | giữa | trên
      + Ô đang được chọn có viền đậm bao quanh.
      + Phần mềm bảng tính giúp tính toán, sắp xếp, vẽ biểu đồ.
      + Microsoft Excel là phần mềm bảng tính.
      - Địa chỉ ô viết hàng trước, cột sau. # Cột trước, hàng sau.
      - Bảng tính chỉ nhập được số. # Nhập được chữ, số, ngày tháng, công thức.
      - Vùng dữ liệu luôn chỉ có một ô. # Vùng có thể gồm nhiều ô liền nhau.
      ~ B2 = ô ở cột B, hàng 2
      ~ A1:A5 = năm ô đầu của cột A
      ~ A1:E1 = năm ô đầu của hàng 1
      T Vùng B2:D4 gồm những ô nào? = B2, C2, D2, B3, C3, D3, B4, C4, D4 (9 ô).`],
    [7, 'Tính toán tự động trên bảng tính', ['Công thức bắt đầu bằng dấu “=”. Phép nhân *, chia /, luỹ thừa ^.', 'Dùng địa chỉ ô trong công thức thì kết quả tự cập nhật; sao chép công thức thì địa chỉ tự thay đổi theo.'], 'Quên dấu “=” thì máy coi là chữ.', `
      Công thức trong bảng tính luôn bắt đầu bằng dấu = bằng | cộng hai lần | chấm | ngoặc kép
      Kí hiệu phép nhân trong bảng tính là = * | x | · | ^
      Ô A1 có 5, B1 có 3. Công thức A1*B1 (có dấu bằng ở đầu) cho kết quả = 15 | 8 | 53 | 2
      Ô A1 có 2. Công thức A1^3 (có dấu bằng ở đầu) cho kết quả = 8 | 6 | 5 | 23
      Ô C1 chứa công thức cộng A1 với B1. Sao chép xuống C2, công thức mới cộng = A2 với B2 | A1 với B1 | A1 với B2 | C1 với C2
      Lợi ích của dùng địa chỉ ô trong công thức là = kết quả tự cập nhật khi dữ liệu đổi | chữ đẹp hơn trước | máy chạy êm hơn | không cần nhập dữ liệu
      + Kí hiệu phép chia là dấu /.
      + Có thể dùng dấu ngoặc tròn trong công thức.
      + Thay số ở ô dữ liệu thì kết quả công thức đổi theo.
      - Gõ A1+B1 không có dấu bằng máy vẫn tính. # Máy coi đó là chữ.
      - Phép nhân được viết bằng chữ x. # Phải dùng dấu *.
      - Sao chép công thức thì địa chỉ ô không bao giờ đổi. # Địa chỉ tương đối thay đổi theo vị trí.
      ~ * = phép nhân
      ~ / = phép chia
      ~ ^ = phép luỹ thừa
      T Viết công thức tính chu vi hình chữ nhật có chiều dài ở A2, chiều rộng ở B2. = =(A2+B2)*2`],
    [8, 'Công cụ hỗ trợ tính toán', ['Các hàm hay dùng: SUM (tổng), AVERAGE (trung bình), MAX (lớn nhất), MIN (nhỏ nhất), COUNT (đếm số).', 'Cách viết: =SUM(A1:A5). Các tham số cách nhau dấu phẩy hoặc chấm phẩy (tuỳ máy).'], 'COUNT chỉ đếm ô chứa số, không đếm ô chữ.', `
      Hàm tính tổng là = SUM | MAX | COUNT | MIN
      Hàm tính trung bình cộng là = AVERAGE | SUM | MIN | COUNT
      A1:A4 chứa 2, 8, 5, 1. MAX(A1:A4) cho kết quả = 8 | 16 | 1 | 4
      A1:A4 chứa 2, 8, 5, 1. AVERAGE(A1:A4) cho kết quả = 4 | 16 | 5 | 8 # (2 + 8 + 5 + 1) : 4 = 4.
      A1:A3 chứa 7, “An”, 9. COUNT(A1:A3) cho kết quả = 2 | 3 | 16 | 1 # Chỉ đếm ô có số.
      Muốn biết điểm thấp nhất của lớp, dùng hàm = MIN | MAX | SUM | AVERAGE
      + Tên hàm viết chữ hoa hay chữ thường đều được.
      + Hàm giúp tính nhanh với vùng dữ liệu lớn.
      + SUM bỏ qua các ô trống trong vùng.
      - Hàm COUNT tính tổng các số. # COUNT đếm xem có bao nhiêu số.
      - Dùng hàm không cần dấu bằng ở đầu. # Vẫn cần dấu bằng.
      - AVERAGE cho giá trị lớn nhất. # AVERAGE cho trung bình cộng.
      ~ SUM = tổng
      ~ AVERAGE = trung bình cộng
      ~ MAX = giá trị lớn nhất
      ~ COUNT = đếm ô chứa số
      T Viết công thức tính tổng và trung bình các số ở vùng B2:B11. = =SUM(B2:B11); =AVERAGE(B2:B11)`],
    [9, 'Trình bày bảng tính', ['Định dạng số: số thập phân, phần trăm, tiền tệ, ngày tháng.', 'Trình bày bảng: tiêu đề, kẻ khung, tô nền, chỉnh độ rộng cột, chèn và xoá hàng, cột.'], 'Hiện “####” là do cột quá hẹp, không phải lỗi công thức.', `
      Ô hiện toàn dấu thăng (####) là do = cột quá hẹp so với số | công thức chia cho 0 | máy bị vi rút | chưa lưu tệp
      Ô chứa 0,25 định dạng phần trăm sẽ hiện = 25% | 0,25% | 2,5% | 250%
      Gộp nhiều ô để viết tiêu đề bảng bằng lệnh = Merge & Center | Sort | Filter | Print
      Muốn số 3,14159 hiện 3,14, con = giảm số chữ số thập phân | xoá cột đi | đổi màu nền | gõ lại dấu bằng
      Nháy nút phải vào tên cột rồi chọn Insert để = chèn thêm cột | xoá cột | in cột | tô màu cột
      Kẻ khung cho bảng có tác dụng = dễ đọc, rõ từng ô khi in | tính toán nhanh hơn | giảm dung lượng tệp | chống vi rút
      + Định dạng không làm thay đổi giá trị thật trong ô.
      + Có thể tô màu nền cho hàng tiêu đề.
      + Có thể ẩn một cột tạm thời.
      - Đổi cách hiện số thập phân làm mất giá trị thật. # Giá trị trong ô vẫn giữ nguyên.
      - Không thể chèn thêm hàng vào giữa bảng. # Chèn được bằng lệnh Insert.
      - Dấu #### nghĩa là dữ liệu đã bị xoá. # Chỉ cần nới rộng cột.
      ~ % = kiểu phần trăm
      ~ Merge & Center = gộp ô và căn giữa
      ~ Borders = kẻ khung
      T Nêu ba thao tác giúp bảng điểm dễ đọc hơn. = Kẻ khung, tô nền tiêu đề, căn giữa, chỉnh độ rộng cột…`],
    [10, 'Hoàn thiện bảng tính', ['Có thể đổi tên, thêm, xoá, sao chép trang tính.', 'Trước khi in: xem trước, chọn hướng giấy, vùng cần in.'], 'Tham chiếu sang trang khác viết: =TênTrang!A1.', `
      Đổi tên trang tính bằng cách = nháy đúp vào tên trang rồi gõ | nhấn phím Delete | tắt phần mềm | nháy vào ô A1
      Công thức lấy dữ liệu ô B2 của trang Diem viết là (sau dấu bằng) = Diem!B2 | B2:Diem | Diem-B2 | B2!Diem
      Để in bảng rộng nhiều cột, nên chọn hướng giấy = ngang | dọc | chéo | bất kì
      Muốn chỉ in một phần trang tính, con chọn = vùng cần in | màu chữ | phông chữ | tên tệp
      Tên trang tính nên đặt = theo nội dung, ngắn gọn | thật dài | toàn dấu cách | bằng mật khẩu
      Thêm trang tính mới bằng cách nháy vào dấu = cộng cạnh tên trang | nhân ở góc trên | phẩy ở bàn phím | bằng ở thanh công thức
      + Nên xem trước trước khi in.
      + Có thể sao chép cả một trang tính.
      + Có thể đổi thứ tự các trang tính.
      - Mỗi bảng tính chỉ có một trang. # Có nhiều trang tính.
      - Xoá trang tính rồi luôn khôi phục được bằng Undo. # Thường không khôi phục được, phải cẩn thận.
      - Công thức chỉ dùng được dữ liệu trong cùng trang. # Có thể lấy từ trang khác.
      ~ Rename = đổi tên trang tính
      ~ Insert = thêm trang tính
      ~ Delete = xoá trang tính
      T Vì sao nên chia dữ liệu thành nhiều trang tính? = Mỗi trang một nội dung, dễ quản lí, dễ tìm, vẫn liên kết được với nhau.`],
    [11, 'Tạo bài trình chiếu', ['Bài trình chiếu gồm trang tiêu đề và các trang nội dung.', 'Dùng cấu trúc phân cấp (dấu đầu dòng) để các ý rõ ràng.'], 'Trang chiếu nên ít chữ, chỉ ghi ý chính.', `
      Phần mềm nào dùng để tạo bài trình chiếu? = PowerPoint | Excel | Windows | Chrome
      Trang tiêu đề nên có = tên bài và tên người trình bày | toàn bộ nội dung chi tiết | bảng số liệu dài | danh sách tài liệu
      Cấu trúc phân cấp giúp = làm rõ ý lớn, ý nhỏ | chữ to hơn | tệp nhẹ hơn | máy nhanh hơn
      Mẫu bố trí sẵn vị trí tiêu đề, nội dung trên trang chiếu gọi là = bố cục (Layout) | hiệu ứng | phím tắt | thư mục
      Phím để bắt đầu trình chiếu từ trang đầu là = F5 | F1 | Esc | Delete
      Phím để thoát trình chiếu là = Esc | F5 | Enter | Shift
      + Mỗi trang chiếu nên tập trung vào một ý chính.
      + Có thể chèn hình ảnh vào trang chiếu.
      + Chữ trên trang chiếu cần đủ to để đọc.
      - Nên chép cả bài văn lên một trang chiếu. # Người xem không đọc kịp.
      - Bài trình chiếu chỉ có một trang. # Có thể có nhiều trang.
      - Nền sẫm nên dùng chữ sẫm. # Cần tương phản để dễ đọc.
      ~ Trang tiêu đề = trang đầu tiên
      ~ Bố cục = cách sắp xếp nội dung trên trang
      ~ Dấu đầu dòng = phân các ý trong trang
      T Lập dàn ý bài trình chiếu 4 trang về môi trường. = Trang tiêu đề, thực trạng, nguyên nhân, giải pháp (hoặc tương tự).`],
    [12, 'Định dạng đối tượng trên trang chiếu', ['Hình ảnh cần phù hợp nội dung, rõ nét, không làm rối trang.', 'Hiệu ứng: hiệu ứng chuyển trang và hiệu ứng cho đối tượng; dùng vừa phải.'], 'Hiệu ứng chuyển trang (Transitions) khác hiệu ứng đối tượng (Animations).', `
      Hiệu ứng cho đối tượng nằm ở thẻ = Animations | Transitions | Home | View
      Hiệu ứng chuyển trang nằm ở thẻ = Transitions | Animations | Insert | Review
      Chọn hình ảnh cho trang chiếu cần = phù hợp với nội dung | càng nhiều càng tốt | càng mờ càng tốt | che hết chữ
      Lạm dụng hiệu ứng sẽ làm người xem = mất tập trung vào nội dung | nhớ bài lâu hơn | hiểu nhanh hơn | thấy chữ rõ hơn
      Chèn ảnh từ máy tính vào trang chiếu dùng thẻ = Insert | Design | Slide Show | Help
      Thay đổi kích thước ảnh mà giữ tỉ lệ, con kéo nút ở = góc ảnh | giữa cạnh trên | giữa cạnh phải | tâm ảnh
      + Có thể đặt thứ tự xuất hiện của các đối tượng.
      + Nên dùng thống nhất màu và phông chữ.
      + Có thể cắt bớt phần thừa của ảnh.
      - Mỗi dòng chữ nên có một hiệu ứng khác nhau. # Sẽ rối mắt.
      - Hình ảnh lấy trên mạng không cần ghi nguồn. # Cần ghi nguồn, tôn trọng tác giả.
      - Trang chiếu không chèn được âm thanh. # Chèn được âm thanh, video.
      ~ Animations = hiệu ứng cho đối tượng
      ~ Transitions = hiệu ứng chuyển trang
      ~ Design = chọn mẫu, màu nền
      T Nêu hai lưu ý khi dùng hiệu ứng trong bài trình chiếu. = Dùng vừa phải, thống nhất, giúp nhấn mạnh nội dung.`],
    [13, 'Thực hành tổng hợp: Hoàn thiện bài trình chiếu', ['Có thể sao chép dữ liệu từ tệp văn bản, bảng tính sang bài trình chiếu.', 'Kiểm tra lại: chính tả, hình ảnh, hiệu ứng, thời gian; tập trình bày trước.'], 'Người nói nhìn người nghe, không đọc nguyên văn trang chiếu.', `
      Sao chép và dán dùng tổ hợp phím = Ctrl + C và Ctrl + V | Ctrl + Z và Ctrl + Y | Ctrl + P và Ctrl + S | Ctrl + F và Ctrl + H
      Trước khi trình bày, nên = chạy thử toàn bộ bài | xoá trang đầu | tắt hết hình ảnh | đổi tên máy tính
      Khi trình bày, người nói nên = nhìn người nghe và nói rõ ràng | quay lưng lại đọc chữ | nói thật nhanh cho xong | cúi mặt xuống giấy
      Đưa bảng điểm từ Excel sang trang chiếu bằng cách = sao chép rồi dán | gõ mật khẩu | in rồi chụp màn hình tắt | đổi tên tệp
      Trang cuối của bài trình chiếu thường là = lời cảm ơn hoặc kết luận | bảng mục lục phần mềm | trang trắng lỗi | trang tiêu đề
      Bài trình bày 5 phút phù hợp nhất với khoảng = 5 đến 7 trang | 50 trang | 100 trang | 80 trang
      + Nên để lại thời gian cho câu hỏi.
      + Làm việc nhóm cần phân công rõ.
      + Nên lưu bản dự phòng ra USB hoặc đám mây.
      - Không cần soát chính tả vì người xem không để ý. # Lỗi chính tả làm mất thiện cảm.
      - Trang chiếu càng nhiều chữ càng dễ hiểu. # Nên ghi ý chính.
      - Không sao chép được dữ liệu giữa các phần mềm. # Sao chép được.
      ~ Trang đầu = tên bài, tên nhóm
      ~ Trang giữa = nội dung chính
      ~ Trang cuối = kết luận, cảm ơn
      T Nêu các tiêu chí con dùng để tự đánh giá bài trình chiếu. = Nội dung đúng, đủ; bố cục rõ; hình phù hợp; hiệu ứng vừa phải; đúng giờ.`],
  ]],
  ['Chủ đề 5. Giải quyết vấn đề với sự trợ giúp của máy tính', [
    [14, 'Thuật toán tìm kiếm tuần tự', ['Xét lần lượt từng phần tử từ đầu cho đến khi thấy hoặc hết danh sách.', 'Dùng được cho danh sách chưa sắp xếp.'], 'Không thấy thì phải xét hết cả danh sách.', `
      Tìm kiếm tuần tự bắt đầu từ = phần tử đầu danh sách | phần tử giữa danh sách | phần tử lớn nhất | một chỗ bất kì
      Tìm số 5 trong dãy 3, 9, 5, 1 bằng tìm kiếm tuần tự cần mấy lần so sánh? = 3 | 1 | 4 | 2
      Tìm số 8 trong dãy 3, 9, 5, 1 (không có 8) cần mấy lần so sánh? = 4 | 1 | 2 | 3
      Thuật toán dừng khi = tìm thấy hoặc hết danh sách | xét được đúng hai phần tử | gặp số chẵn đầu tiên | máy tính tắt
      Tìm kiếm tuần tự phù hợp với danh sách = chưa sắp xếp | chỉ gồm số chẵn | bắt buộc đã sắp xếp | không có phần tử
      Danh sách có 100 phần tử, nhiều nhất phải so sánh = 100 lần | 50 lần | 7 lần | 10 lần
      + Tìm kiếm tuần tự dễ hiểu, dễ làm.
      + Với danh sách rất dài, tìm kiếm tuần tự có thể chậm.
      + Thuật toán này có cấu trúc lặp.
      - Tìm kiếm tuần tự chỉ dùng được cho dãy tăng dần. # Dùng được cho mọi dãy.
      - Mỗi bước loại được một nửa danh sách. # Đó là tìm kiếm nhị phân.
      - Không tìm thấy thì thuật toán chạy mãi. # Hết danh sách thì dừng.
      ~ Tìm thấy = thông báo vị trí và dừng
      ~ Chưa thấy, còn phần tử = xét phần tử tiếp theo
      ~ Hết danh sách = thông báo không tìm thấy
      T Mô tả cách tìm tên bạn Bình trong danh sách chưa xếp theo thứ tự. = So từng tên từ đầu; đúng thì dừng, hết danh sách thì báo không có.`],
    [15, 'Thuật toán tìm kiếm nhị phân', ['Chỉ dùng cho danh sách đã sắp xếp.', 'So sánh với phần tử ở giữa rồi bỏ đi nửa không chứa giá trị cần tìm.'], 'Dãy chưa sắp xếp thì không dùng được tìm kiếm nhị phân.', `
      Điều kiện để dùng tìm kiếm nhị phân là = danh sách đã sắp xếp | danh sách có số chẵn phần tử | danh sách chỉ có chữ | danh sách có ít phần tử
      Mỗi bước, thuật toán so sánh giá trị cần tìm với = phần tử ở giữa | phần tử đầu | phần tử cuối | mọi phần tử
      Tìm 9 trong dãy 1, 3, 5, 7, 9. Bước đầu so sánh 9 với = 5 | 1 | 9 | 3
      Tìm 9 trong dãy 1, 3, 5, 7, 9. Sau bước đầu, tìm tiếp ở = nửa sau (7, 9) | nửa đầu (1, 3) | cả dãy | không tìm nữa
      Với dãy 1 000 phần tử đã sắp xếp, tìm kiếm nhị phân cần khoảng = 10 bước | 500 bước | 1 000 bước | 100 bước # Mỗi bước giảm một nửa: 2¹⁰ = 1 024.
      Tra từ điển giấy bằng cách mở giữa quyển giống với = tìm kiếm nhị phân | tìm kiếm tuần tự | sắp xếp nổi bọt | sao lưu dữ liệu
      + Mỗi bước vùng tìm kiếm giảm khoảng một nửa.
      + Tìm kiếm nhị phân thường nhanh hơn tuần tự với danh sách dài.
      + Danh sách tên xếp theo bảng chữ cái dùng được cách này.
      - Tìm kiếm nhị phân dùng được cho mọi dãy lộn xộn. # Phải sắp xếp trước.
      - Nếu giá trị cần tìm nhỏ hơn phần tử giữa thì tìm ở nửa sau. # Với dãy tăng thì tìm ở nửa trước.
      - Luôn phải xét hết tất cả phần tử. # Chỉ xét vài phần tử ở giữa.
      ~ Bằng phần tử giữa = tìm thấy, dừng
      ~ Nhỏ hơn phần tử giữa (dãy tăng) = tìm ở nửa trước
      ~ Lớn hơn phần tử giữa (dãy tăng) = tìm ở nửa sau
      T Trình bày các bước tìm số 4 trong dãy 2, 4, 6, 8, 10. = So với 6: 4 < 6, tìm nửa trước (2, 4); so tiếp cho tới khi thấy 4.`],
    [16, 'Thuật toán sắp xếp', ['Nổi bọt: so sánh hai phần tử liền kề, đổi chỗ nếu sai thứ tự, lặp lại.', 'Chọn: mỗi vòng chọn phần tử nhỏ nhất của phần còn lại đưa lên đầu.'], 'Nổi bọt đổi chỗ hai phần tử liền kề; sắp xếp chọn thì không nhất thiết liền kề.', `
      Sắp xếp nổi bọt so sánh = hai phần tử liền kề | phần tử đầu và cuối | ba phần tử một lúc | phần tử giữa và đầu
      Sắp xếp chọn (tăng dần), vòng 1 tìm = phần tử nhỏ nhất | phần tử lớn thứ hai | phần tử ở giữa | phần tử cuối cùng
      Dãy 5, 2, 8, 1 sắp xếp chọn tăng dần, sau vòng 1 thành = 1, 2, 8, 5 | 2, 5, 1, 8 | 5, 2, 1, 8 | 8, 5, 2, 1 # Số nhỏ nhất là 1, đổi chỗ với 5.
      Dãy 3, 1, 2 sắp xếp tăng dần được = 1, 2, 3 | 3, 2, 1 | 2, 1, 3 | 1, 3, 2
      Sắp xếp danh sách giúp = tìm kiếm nhanh hơn | tăng số phần tử | xoá phần tử trùng | đổi giá trị phần tử
      Trong nổi bọt tăng dần, gặp cặp (7, 4) thì = đổi chỗ thành (4, 7) | giữ nguyên | xoá số 7 | cộng lại
      + Có nhiều thuật toán sắp xếp khác nhau.
      + Sau khi sắp xếp, các phần tử vẫn giữ giá trị cũ.
      + Có thể sắp xếp tên theo bảng chữ cái.
      - Sắp xếp làm mất bớt phần tử. # Chỉ thay đổi vị trí.
      - Nổi bọt chỉ cần một vòng cho mọi dãy. # Thường cần nhiều vòng.
      - Chỉ sắp xếp được dãy số. # Chữ, ngày tháng cũng sắp xếp được.
      ~ Nổi bọt = đổi chỗ hai phần tử liền kề
      ~ Chọn = tìm phần tử nhỏ nhất đưa lên đầu
      ~ Tìm kiếm nhị phân = cần dãy đã sắp xếp
      T Viết từng vòng sắp xếp chọn tăng dần dãy 4, 3, 1, 2. = 1,3,4,2 → 1,2,4,3 → 1,2,3,4.`],
  ]],
]);
