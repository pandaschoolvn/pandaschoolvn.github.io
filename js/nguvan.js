/* PandaSchool – Ngữ văn lớp 6–9 (bộ Kết nối tri thức). Câu hỏi và ngữ liệu đọc hiểu tự soạn,
   chia theo bài: tác phẩm, thực hành tiếng Việt, viết – nói, đọc hiểu. Mỗi dòng: câu hỏi|đúng|sai|sai|sai */
'use strict';
(() => {
  const L = s => s.trim().split('\n').map(x => { const [b, ex] = x.trim().split(' # '), r = b.trim().split('|'); if (ex) r.ex = ex.trim(); return r; });

  /* ================= TÁC PHẨM (khóa là một phần tên bài) ================= */
  const W = {}, WG = {}; // WG: thể loại của từng văn bản (vanthem.js), dùng khi khác thể loại chung của chủ đề
  const work = (lop, key, s) => { W[lop + ':' + key] = L(s); };

  work(6, 'Bài học đường đời đầu tiên', `
    Đoạn trích “Bài học đường đời đầu tiên” được trích từ tác phẩm nào?|Dế Mèn phiêu lưu kí|Đất rừng phương Nam|Quê nội|Tuổi thơ dữ dội
    Tác giả của “Dế Mèn phiêu lưu kí” là ai?|Tô Hoài|Võ Quảng|Đoàn Giỏi|Nguyễn Nhật Ánh
    Người kể chuyện trong đoạn trích là ai?|Dế Mèn, xưng “tôi”|Dế Choắt|Chị Cốc|Một người giấu mình
    Vì trò trêu chọc của Dế Mèn, ai phải chịu hậu quả đau đớn?|Dế Choắt|Chị Cốc|Dế Mèn|Anh Gọng Vó
    Bài học mà Dế Mèn rút ra là gì?|Không nên hung hăng, bậy bạ; phải biết nghĩ trước khi làm|Phải luôn tỏ ra mạnh mẽ để kẻ khác nể sợ mình|Chỉ nên kết bạn với những người khỏe mạnh như mình|Phải luôn khoe sức mạnh`);
  work(6, 'người bạn', `
    Văn bản “Nếu cậu muốn có một người bạn...” được trích từ tác phẩm nào?|Hoàng tử bé|Dế Mèn phiêu lưu kí|Cô bé bán diêm|Nhóc Ni-cô-la
    Tác giả của “Hoàng tử bé” là nhà văn nước nào?|Pháp|Anh|Đan Mạch|Nga
    Nhân vật nào giải thích cho hoàng tử bé thế nào là “cảm hóa”?|Con cáo|Con rắn|Bông hoa hồng|Người phi công
    Theo con cáo, “cảm hóa” có nghĩa là gì?|Tạo nên những mối liên hệ gắn bó|Bắt người khác nghe lời|Đi thật xa|Giữ bí mật`);
  work(6, 'Bắt nạt', `
    Bài thơ “Bắt nạt” là của tác giả nào?|Nguyễn Thế Hoàng Linh|Xuân Quỳnh|Trần Đăng Khoa|Định Hải
    Bài thơ thể hiện thái độ nào đối với chuyện bắt nạt?|Phản đối, khuyên không nên bắt nạt|Coi đó là trò đùa bình thường|Cho rằng người bị bắt nạt có lỗi|Sợ hãi
    Giọng điệu của bài thơ như thế nào?|Hồn nhiên, dí dỏm|Bi thương|Trang nghiêm|Giận dữ gay gắt`);
  work(6, 'Chuyện cổ tích về loài người', `
    “Chuyện cổ tích về loài người” là thơ của ai?|Xuân Quỳnh|Trần Đăng Khoa|Lâm Thị Mỹ Dạ|Nguyễn Khoa Điềm
    Theo bài thơ, ai được sinh ra đầu tiên trên Trái Đất?|Trẻ con|Mẹ|Bố|Thầy giáo
    Vì sao mẹ được sinh ra?|Vì trẻ cần tình yêu và lời ru|Vì trẻ cần chữ viết|Vì mặt trời cần bạn|Vì trẻ cần đồ chơi
    Điểm đặc biệt của bài thơ là gì?|Thơ có yếu tố tự sự: kể lại sự ra đời của con người|Là một bài văn nghị luận|Là truyện cười|Không có hình ảnh`);
  work(6, 'Mây và sóng', `
    Tác giả bài thơ “Mây và sóng” là ai?|Ra-bin-đra-nát Ta-go|An-đéc-xen|Ra-xun Gam-da-tốp|Pu-skin
    Vì sao em bé từ chối lời mời của những người trên mây và trong sóng?|Vì không muốn rời xa mẹ|Vì sợ độ cao|Vì không biết bơi|Vì đang buồn ngủ
    Trò chơi em bé tự nghĩ ra có ý nghĩa gì?|Được vui chơi mà vẫn ở bên mẹ|Để hơn các bạn|Để đi xa nhà|Để quên mẹ
    Bài thơ ca ngợi điều gì?|Tình mẫu tử thiêng liêng|Tình bạn|Tình thầy trò|Lòng yêu nước`);
  work(6, 'Bức tranh của em gái tôi', `
    Tác giả truyện “Bức tranh của em gái tôi” là ai?|Tạ Duy Anh|Thạch Lam|Tô Hoài|Nguyễn Quang Sáng
    Người kể chuyện trong truyện là ai?|Người anh trai|Kiều Phương|Người bố|Chú Tiến Lê
    Kiều Phương có tài năng gì?|Vẽ tranh|Hát|Làm thơ|Đánh đàn
    Đứng trước bức tranh được giải của em, người anh cảm thấy thế nào?|Ngỡ ngàng, hãnh diện rồi xấu hổ|Tức giận vì em vẽ mình xấu xí|Vui vì mình cũng được giải thưởng|Buồn cười
    Truyện muốn ca ngợi điều gì ở cô em gái?|Tâm hồn trong sáng và lòng nhân hậu|Sự khéo léo trong giao tiếp với mọi người|Ý chí vượt qua hoàn cảnh nghèo khó|Tính bướng bỉnh`);
  work(6, 'Cô bé bán diêm', `
    “Cô bé bán diêm” là truyện của ai?|An-đéc-xen|Anh em Grimm|Pu-skin|Ta-go
    Câu chuyện diễn ra vào thời điểm nào?|Đêm giao thừa giá rét|Đêm Trung thu|Một trưa hè|Buổi khai trường
    Mỗi lần quẹt diêm, cô bé thấy gì?|Những điều em mong ước|Những con thú dữ|Ngôi trường cũ|Cảnh chiến trận
    Người duy nhất yêu thương em mà em nhìn thấy trong ánh diêm là ai?|Bà nội|Mẹ|Bố|Cô giáo
    Truyện gửi gắm điều gì?|Niềm thương cảm với những em bé bất hạnh|Khuyên đi bán diêm|Ca ngợi mùa đông|Chê trẻ con mơ mộng`);
  work(6, 'Gió lạnh đầu mùa', `
    Tác giả “Gió lạnh đầu mùa” là ai?|Thạch Lam|Nguyên Hồng|Nguyễn Tuân|Tô Hoài
    Hai chị em Sơn đã làm gì khi thấy Hiên rét?|Đem chiếc áo bông cũ cho Hiên|Rủ Hiên về ăn cơm|Trêu Hiên|Làm như không thấy
    Truyện đề cao điều gì?|Sự đồng cảm, sẻ chia giữa con người|Sự giàu có|Tính tiết kiệm|Lòng dũng cảm đánh giặc`);
  work(6, 'Con chào mào', `
    Tác giả bài thơ “Con chào mào” là ai?|Mai Văn Phấn|Xuân Quỳnh|Trần Đăng Khoa|Tế Hanh
    Bài thơ được viết theo thể thơ nào?|Thơ tự do|Lục bát|Bốn chữ|Đường luật
    Hình ảnh con chim chào mào gợi điều gì?|Vẻ đẹp của thiên nhiên mà con người muốn giữ gìn, nâng niu|Nỗi cô đơn của con người khi phải sống xa quê hương|Sự nguy hiểm của việc săn bắt chim trong rừng sâu|Nghề nuôi chim`);
  work(6, 'ca dao về quê hương', `
    Ca dao thường được sáng tác theo thể thơ nào?|Lục bát và lục bát biến thể|Thất ngôn bát cú|Thơ tự do|Năm chữ
    Ca dao về quê hương đất nước chủ yếu thể hiện điều gì?|Tình yêu, niềm tự hào về quê hương|Kinh nghiệm trồng trọt, chăn nuôi|Lời than về cuộc sống nghèo khó|Cách làm ruộng
    Tác giả của ca dao là ai?|Nhân dân lao động (truyền miệng, không rõ tên)|Các nhà nho đỗ đạt làm quan trong triều|Một nhóm nhà thơ nổi tiếng thời Lý – Trần|Vua chúa`);
  work(6, 'Chuyện cổ nước mình', `
    Bài thơ “Chuyện cổ nước mình” là của ai?|Lâm Thị Mỹ Dạ|Xuân Quỳnh|Nguyễn Duy|Tố Hữu
    Bài thơ được viết theo thể thơ nào?|Lục bát|Tự do|Năm chữ|Bảy chữ
    Vì sao nhà thơ yêu chuyện cổ nước mình?|Vì chuyện cổ nhân hậu, chứa lời dạy của cha ông|Vì chuyện rất dài|Vì chuyện kể về nước ngoài|Vì dễ quên`);
  work(6, 'Cây tre Việt Nam', `
    Tác giả văn bản “Cây tre Việt Nam” là ai?|Thép Mới|Nguyễn Tuân|Vũ Bằng|Đoàn Giỏi
    Cây tre trong bài tượng trưng cho điều gì?|Con người và dân tộc Việt Nam|Sự giàu sang|Mùa thu|Người nước ngoài
    Những phẩm chất nào của tre được ca ngợi?|Ngay thẳng, thủy chung, can đảm|Kiêu kì, yếu đuối|Lười biếng|Xa hoa
    Biện pháp nổi bật khi viết “Tre giữ làng, giữ nước” là gì?|Nhân hóa và điệp ngữ|Nói giảm|Chơi chữ|Đảo ngữ`);
  work(6, 'Cô Tô', `
    Tác giả bài kí “Cô Tô” là ai?|Nguyễn Tuân|Thép Mới|Tô Hoài|Hà My
    Cô Tô là quần đảo thuộc tỉnh, thành phố nào?|Quảng Ninh|Khánh Hòa|An Giang|Thanh Hóa
    Đoạn trích thuộc thể loại nào?|Kí|Truyện cổ tích|Truyện ngụ ngôn|Thơ
    Cảnh nào được miêu tả đặc biệt rực rỡ?|Mặt trời mọc trên biển|Đêm trăng trên núi|Mưa trong rừng|Chợ phiên`);
  work(6, 'Hang Én', `
    Hang Én thuộc vườn quốc gia nào?|Phong Nha – Kẻ Bàng|Cúc Phương|Cát Tiên|Ba Vì
    Văn bản “Hang Én” thuộc thể loại nào?|Du kí|Truyền thuyết|Truyện cười|Thơ lục bát
    Du kí là thể loại ghi chép về điều gì?|Những điều tai nghe mắt thấy trong chuyến đi|Chuyện hoàn toàn tưởng tượng|Các bài toán|Lời ru con`);
  work(6, 'Cửu Long Giang', `
    Tác giả bài thơ “Cửu Long Giang ta ơi” là ai?|Nguyên Hồng|Tố Hữu|Tế Hanh|Hoàng Tố Nguyên
    Bài thơ viết về dòng sông nào?|Sông Mê Công (Cửu Long)|Sông Hồng|Sông Hương|Sông Đà
    Cảm xúc chính của bài thơ là gì?|Yêu mến, tự hào về đất nước|Sợ lũ lụt|Nhớ trường cũ|Chán nản`);
  work(6, 'Thánh Gióng', `
    Truyện “Thánh Gióng” thuộc thể loại nào?|Truyền thuyết|Cổ tích|Ngụ ngôn|Truyện cười
    Gióng đánh đuổi giặc nào?|Giặc Ân|Giặc Thanh|Giặc Minh|Giặc Nguyên
    Chi tiết Gióng vươn vai thành tráng sĩ có ý nghĩa gì?|Sức mạnh phi thường của dân tộc khi đất nước lâm nguy|Trẻ em nếu được ăn uống đầy đủ sẽ lớn rất nhanh|Nhà vua có phép thuật làm người ta to lớn hơn|Phép của giặc
    Khi roi sắt gãy, Gióng dùng gì đánh giặc?|Những cụm tre bên đường|Gậy gỗ|Đá tảng|Tay không
    Đánh tan giặc, Gióng làm gì?|Bay về trời|Lên làm vua|Về nhà cày ruộng|Ra biển`);
  work(6, 'Sơn Tinh', `
    Truyện “Sơn Tinh, Thủy Tinh” nhằm giải thích hiện tượng nào?|Lũ lụt hằng năm|Động đất|Nhật thực|Sấm chớp
    Vua Hùng kén rể cho người con gái nào?|Mị Nương|Mị Châu|Tiên Dung|Âu Cơ
    Chi tiết nào thể hiện ước mơ chế ngự thiên tai?|Sơn Tinh nâng núi cao lên, ngăn dòng nước|Vua Hùng thách cưới voi chín ngà, gà chín cựa|Thủy Tinh hô mưa gọi gió, dâng nước lên cao|Mị Nương về núi`);
  work(6, 'mồng 9 tháng 4', `
    Văn bản “Ai ơi mồng 9 tháng 4” giới thiệu lễ hội nào?|Hội Gióng|Hội Lim|Giỗ Tổ Hùng Vương|Hội chùa Hương
    Đây là kiểu văn bản nào?|Văn bản thông tin thuật lại một sự kiện|Văn bản nghị luận bàn về lòng yêu nước|Truyền thuyết kể về người anh hùng|Văn bản nghị luận
    Văn bản thông tin thuật lại sự kiện thường trình bày theo trật tự nào?|Trình tự thời gian|Ngẫu nhiên|Theo vần|Theo độ dài câu`);
  work(6, 'Thạch Sanh', `
    Truyện “Thạch Sanh” thuộc thể loại nào?|Truyện cổ tích|Truyền thuyết|Ngụ ngôn|Truyện đồng thoại
    Ai nhiều lần lừa dối, cướp công Thạch Sanh?|Lí Thông|Đại bàng|Chằn tinh|Nhà vua
    Vũ khí đặc biệt nào giúp Thạch Sanh lui quân mười tám nước?|Cây đàn thần|Cung tên|Thanh gươm|Cái búa
    Truyện thể hiện ước mơ gì?|Người hiền được hạnh phúc, kẻ ác bị trừng trị|Được giàu mà không làm|Được bay lên trời|Được sống mãi`);
  work(6, 'Cây khế', `
    Trong truyện “Cây khế”, người em được chia tài sản gì?|Một túp lều và cây khế|Ruộng vườn rộng|Vàng bạc|Đàn trâu
    Chim thần dặn người em may túi mấy gang để đựng vàng?|Ba gang|Hai gang|Sáu gang|Mười gang
    Vì sao người anh gặp nạn?|Vì tham lam, mang theo quá nhiều vàng|Vì không biết bơi|Vì ăn khế|Vì ngủ quên
    Bài học của truyện là gì?|Tham lam sẽ chuốc họa, hiền lành được đền đáp|Nên chia gia tài không đều|Không nên trồng khế|Chim luôn đem lại rủi ro`);
  work(6, 'Vua chích chòe', `
    “Vua chích chòe” là truyện cổ tích do ai sưu tầm?|Anh em Grimm|An-đéc-xen|Pu-skin|Ê-dốp
    Nàng công chúa trong truyện có tính xấu nào?|Kiêu ngạo, hay chế giễu người khác|Lười biếng, suốt ngày chỉ thích ngủ|Tham lam, muốn có thật nhiều của cải|Nói dối cha
    Cuối truyện, công chúa đã thế nào?|Nhận ra lỗi lầm và thay đổi|Càng kiêu ngạo hơn|Bỏ đi mãi mãi|Thành phù thủy`);
  work(6, 'Xem người ta kìa', `
    “Xem người ta kìa!” thuộc kiểu văn bản nào?|Nghị luận|Truyện ngắn|Thơ|Du kí
    Văn bản bàn về vấn đề gì?|Sự khác biệt và gần gũi giữa mỗi người|Bảo vệ rừng|Cách học toán|An toàn giao thông
    Ý kiến của tác giả là gì?|Mỗi người nên biết hòa đồng nhưng vẫn giữ nét riêng|Ai cũng phải giống hệt nhau|Không cần học ai|Chỉ người khác mới đúng`);
  work(6, 'Hai loại khác biệt', `
    “Hai loại khác biệt” phân biệt hai loại nào?|Khác biệt vô nghĩa và khác biệt có ý nghĩa|Khác biệt giàu và nghèo|Khác biệt nam và nữ|Khác biệt già và trẻ
    Theo văn bản, sự khác biệt đáng quý là gì?|Khác biệt có ý nghĩa, đến từ phẩm chất, thái độ|Ăn mặc kì quặc|Nói thật to|Cố làm ngược mọi người`);
  work(6, 'Bài tập làm văn', `
    Nhân vật chính trong “Bài tập làm văn” là cậu bé nào?|Ni-cô-la|Hoàng tử bé|An|Sơn
    Ni-cô-la nhờ ai giúp làm bài tập làm văn?|Bố|Mẹ|Thầy giáo|Bạn thân
    Câu chuyện cho thấy điều gì về việc làm bài?|Bài văn phải là suy nghĩ của chính mình|Nên chép bài người khác|Bố luôn viết hay nhất|Không cần làm bài`);
  work(6, 'cái nôi của sự sống', `
    “Trái Đất – cái nôi của sự sống” thuộc kiểu văn bản nào?|Văn bản thông tin|Truyện ngắn|Thơ trữ tình|Kịch
    Vì sao Trái Đất được gọi là “hành tinh xanh”?|Vì phần lớn bề mặt là nước|Vì trời luôn xanh|Vì toàn cây cỏ|Vì ở gần mặt trời nhất
    Phần in đậm ngay dưới nhan đề văn bản thông tin gọi là gì?|Sa-pô|Cước chú|Đề từ|Lời thoại`);
  work(6, 'chung sống với nhau', `
    Văn bản “Các loài chung sống với nhau như thế nào?” đề cập điều gì?|Trật tự trong đời sống muôn loài và vai trò của con người|Nguyên nhân khiến các loài khủng long bị tuyệt chủng|Cách thuần hóa động vật hoang dã làm vật nuôi|Chuyện cổ tích loài vật
    Theo văn bản, con người cần làm gì?|Biết tôn trọng sự sống của muôn loài|Khai thác tối đa|Diệt hết loài nhỏ|Sống tách khỏi thiên nhiên`);
  work(6, 'Trái Đất', `
    Bài thơ “Trái Đất” là của nhà thơ nào?|Ra-xun Gam-da-tốp|Ta-go|Pu-skin|Ê-xê-nin
    Bài thơ bộc lộ thái độ gì với những kẻ tàn phá Trái Đất?|Phê phán|Ca ngợi|Thờ ơ|Khuyến khích
    Với Trái Đất, nhà thơ có tình cảm thế nào?|Yêu thương, xót xa|Sợ hãi|Coi thường|Giận dữ`);

  work(7, 'Bầy chim chìa vôi', `
    Tác giả truyện “Bầy chim chìa vôi” là ai?|Nguyễn Quang Thiều|Đoàn Giỏi|Võ Quảng|Nguyễn Nhật Ánh
    Hai anh em trong truyện tên là gì?|Mên và Mon|An và Cò|Sơn và Lan|Tí và Tèo
    Điều gì khiến hai anh em lo lắng trong đêm mưa?|Bầy chim non ở bãi giữa sông bị nước dâng|Con đò của ông Hảo bị nước lũ cuốn trôi|Bố đi đánh cá giữa sông chưa kịp về nhà|Mất con chó
    Cảnh bầy chim non bay lên gợi cảm xúc gì?|Xúc động trước sức sống và sự dũng cảm|Nuối tiếc vì không bắt được chim|Lo sợ nước sông tràn vào nhà|Tức giận`);
  work(7, 'Đi lấy mật', `
    “Đi lấy mật” trích từ tác phẩm nào?|Đất rừng phương Nam|Quê nội|Tuổi thơ dữ dội|Dế Mèn phiêu lưu kí
    Tác giả của đoạn trích là ai?|Đoàn Giỏi|Võ Quảng|Sơn Nam|Phùng Quán
    Người kể chuyện là cậu bé nào?|An|Cò|Mon|Tí
    An đi lấy mật cùng ai?|Tía nuôi và Cò|Bố mẹ đẻ|Thầy giáo|Một mình
    Đoạn trích làm hiện lên vẻ đẹp của nơi nào?|Rừng U Minh phương Nam|Núi rừng Tây Bắc|Biển miền Trung|Phố cổ Hà Nội`);
  work(7, 'Ngàn sao làm việc', `
    Tác giả bài thơ “Ngàn sao làm việc” là ai?|Võ Quảng|Trần Đăng Khoa|Xuân Quỳnh|Tế Hanh
    Các chòm sao trong bài được miêu tả bằng biện pháp nào?|Nhân hóa|Nói giảm|Chơi chữ|Đảo ngữ
    Bài thơ gợi vẻ đẹp của cảnh gì?|Bầu trời đêm ở làng quê|Phố xá ban ngày|Biển lúc bão|Núi tuyết`);
  work(7, 'Đồng dao mùa xuân', `
    Tác giả “Đồng dao mùa xuân” là ai?|Nguyễn Khoa Điềm|Thanh Hải|Thanh Thảo|Hữu Thỉnh
    Bài thơ được viết theo thể thơ nào?|Bốn chữ|Năm chữ|Lục bát|Bảy chữ
    Nhân vật trung tâm của bài thơ là ai?|Người lính trẻ đã hi sinh|Người nông dân|Cô giáo|Em bé đánh giày
    Tình cảm của tác giả là gì?|Tiếc thương, biết ơn người lính|Trách móc người lính ra đi quá sớm|Vui mừng đón người lính trở về|Sợ hãi`);
  work(7, 'Gặp lá cơm nếp', `
    Tác giả “Gặp lá cơm nếp” là ai?|Thanh Thảo|Thanh Hải|Thanh Tịnh|Y Phương
    Bài thơ viết theo thể thơ nào?|Năm chữ|Bốn chữ|Lục bát|Tự do
    Mùi lá cơm nếp gợi người con nhớ đến ai?|Người mẹ và bát xôi quê nhà|Người thầy|Bạn học|Người bán hàng`);
  work(7, 'Trở gió', `
    Tác giả văn bản “Trở gió” là ai?|Nguyễn Ngọc Tư|Vũ Bằng|Thạch Lam|Nguyễn Ngọc Thuần
    Loại gió được nhắc trong bài là gió gì?|Gió chướng|Gió Lào|Gió heo may|Gió mùa đông bắc
    Văn bản thể hiện điều gì?|Nỗi mong ngóng, gắn bó với quê hương khi mùa gió về|Nỗi lo lắng mùa màng thất bát khi gió bão kéo về|Mong muốn được rời quê lên thành phố sinh sống|Chuyện buôn bán`);
  work(7, 'mở cửa sổ', `
    “Vừa nhắm mắt vừa mở cửa sổ” là tác phẩm của ai?|Nguyễn Ngọc Thuần|Nguyễn Nhật Ánh|Nguyễn Ngọc Tư|Tô Hoài
    Người bố dạy con nhận ra các loài hoa bằng cách nào?|Nhắm mắt, chạm tay và ngửi hương|Đọc tên các loài hoa trong sách|Quan sát màu sắc và đếm số cánh|Đếm cánh
    Truyện đề cao điều gì?|Tình cha con và cách cảm nhận thế giới bằng cả tâm hồn|Tinh thần vượt khó của người nông dân khi trồng hoa|Tình bạn giữa những đứa trẻ sống cùng một xóm nhỏ|Cuộc đua hơn thua`);
  work(7, 'Người thầy đầu tiên', `
    Tác giả “Người thầy đầu tiên” là ai?|Ai-tơ-ma-tốp|Lép Tôn-xtôi|Mác-xim Go-rơ-ki|Véc-nơ
    Người thầy trong truyện tên là gì?|Đuy-sen|Ha-men|Giuốc-đanh|Pa-ven
    Cô học trò được thầy hết lòng giúp đỡ là ai?|An-tư-nai|Xa-ra|Cô-dét|Na-ta-sa
    Thầy Đuy-sen hiện lên với phẩm chất nào?|Yêu thương học trò, giàu hi sinh|Nghiêm khắc, lạnh lùng|Ham tiền|Lười biếng`);
  work(7, 'Quê hương', `
    Tác giả bài thơ “Quê hương” là ai?|Tế Hanh|Đỗ Trung Quân|Giang Nam|Hữu Thỉnh
    Quê hương của nhà thơ là làng làm nghề gì?|Chài lưới|Làm gốm|Trồng chè|Dệt lụa
    Hình ảnh “cánh buồm giương to như mảnh hồn làng” dùng biện pháp nào?|So sánh|Hoán dụ|Nói quá|Điệp ngữ
    Khi xa quê, nhà thơ nhớ nhất điều gì?|Màu nước, cá bạc, buồm vôi và mùi biển mặn|Phiên chợ đông vui và mái trường tuổi thơ|Cánh đồng lúa chín và tiếng sáo diều chiều|Tiếng tàu hỏa`);
  work(7, 'Mùa xuân nho nhỏ', `
    Tác giả “Mùa xuân nho nhỏ” là ai?|Thanh Hải|Thanh Thảo|Xuân Diệu|Nguyễn Bính
    Bài thơ ra đời năm nào?|1980|1945|1954|1969
    Hình ảnh “mùa xuân nho nhỏ” biểu tượng cho điều gì?|Ước nguyện cống hiến khiêm nhường cho đời|Mong ước được sống mãi ở tuổi thanh xuân|Khung cảnh thiên nhiên nhỏ bé ở làng quê|Tuổi thơ
    Bài thơ viết theo thể thơ nào?|Năm chữ|Bốn chữ|Lục bát|Bảy chữ`);
  work(7, 'Gò me', `
    Tác giả bài thơ “Gò Me” là ai?|Hoàng Tố Nguyên|Tế Hanh|Anh Thơ|Nguyên Hồng
    Gò Me gắn với vùng quê nào?|Nam Bộ|Tây Bắc|Đồng bằng Bắc Bộ|Tây Nguyên
    Cảm xúc chính của bài thơ là gì?|Nỗi nhớ quê hương tha thiết|Niềm vui đi chợ|Sự chán ghét đồng ruộng|Nỗi sợ biển`);
  work(7, 'Đường núi', `
    Văn bản về bài thơ “Đường núi” bàn về tác phẩm của ai?|Nguyễn Đình Thi|Tố Hữu|Quang Dũng|Chính Hữu
    Đây là kiểu văn bản nào?|Nghị luận văn học|Truyện ngắn|Văn bản thông tin|Kịch
    Trong nghị luận văn học, dẫn chứng thường lấy từ đâu?|Từ chính tác phẩm được bàn đến|Từ lời đồn|Từ bảng giá|Từ tưởng tượng`);
  work(7, 'Tháng Giêng', `
    “Tháng Giêng, mơ về trăng non rét ngọt” là văn của ai?|Vũ Bằng|Thạch Lam|Nguyễn Tuân|Hoàng Phủ Ngọc Tường
    Đoạn văn thuộc tập nào?|Thương nhớ mười hai|Hà Nội băm sáu phố phường|Vang bóng một thời|Gió đầu mùa
    Văn bản thể hiện nỗi nhớ mùa xuân ở đâu?|Hà Nội, miền Bắc|Sài Gòn|Huế|Tây Nguyên
    Thể loại của văn bản là gì?|Tùy bút|Truyện ngụ ngôn|Thơ Đường|Kịch`);
  work(7, 'cơm hến', `
    “Chuyện cơm hến” là văn của ai?|Hoàng Phủ Ngọc Tường|Vũ Bằng|Nguyễn Tuân|Thạch Lam
    Cơm hến là đặc sản của địa phương nào?|Huế|Hải Phòng|Cần Thơ|Đà Lạt
    Qua món cơm hến, tác giả muốn nói điều gì?|Trân trọng, giữ gìn bản sắc văn hóa ẩm thực quê hương|Hướng dẫn người đọc cách nấu cơm hến ngon tại nhà|Kêu gọi du khách đến Huế ăn cơm hến nhiều hơn|Cách làm giàu`);
  work(7, 'Hội lồng tồng', `
    “Lồng tồng” là lễ hội có nghĩa là gì?|Hội xuống đồng|Hội đua thuyền|Hội cầu mưa trên biển|Hội chọi trâu
    Hội lồng tồng gắn với đồng bào nào?|Tày, Nùng|Chăm|Khơ-me|Ê-đê
    Lễ hội thường tổ chức vào thời gian nào?|Đầu năm, sau Tết|Giữa mùa hè|Cuối thu|Đêm giao thừa`);
  work(7, 'Đẽo cày giữa đường', `
    “Đẽo cày giữa đường” thuộc thể loại nào?|Truyện ngụ ngôn|Truyền thuyết|Truyện cười|Cổ tích thần kì
    Người thợ mộc mắc sai lầm gì?|Ai nói gì cũng làm theo, không có chính kiến|Quá tin vào tay nghề nên không chịu hỏi ai|Chọn loại gỗ quá mềm, không hợp để làm cày|Bán quá đắt
    Kết quả người thợ nhận được là gì?|Mất hết vốn gỗ, cày không bán được|Trở nên giàu có|Được vua khen|Mở thêm cửa hàng`);
  work(7, 'Ếch ngồi đáy giếng', `
    Sống lâu dưới đáy giếng, con ếch tưởng điều gì?|Bầu trời chỉ bé bằng cái vung|Giếng rộng hơn biển|Mình bay được|Trời không có thật
    Vì sao ếch bị trâu giẫm bẹp?|Vì nghênh ngang, chủ quan, không để ý xung quanh|Vì ngủ quên dưới giếng|Vì đánh nhau với trâu|Vì trời tối
    Bài học của truyện là gì?|Không chủ quan, kiêu ngạo; phải mở rộng hiểu biết|Nên ở yên một chỗ|Không nên đến gần giếng|Trời rất nhỏ`);
  work(7, 'Con mối và con kiến', `
    Trong truyện thơ “Con mối và con kiến”, mối sống thế nào?|Hưởng thụ, đục khoét, chỉ lo thân|Chăm chỉ xây tổ|Giúp đỡ kiến|Đi kiếm mồi xa
    Kiến quan niệm thế nào?|Phải chịu khó lao động, lo cho đàn, cho tổ lâu bền|Ăn no ngủ kĩ mới là cuộc sống đáng mong ước|Chỉ cần lo cho bản thân, không phải lo cho ai|Phá nhà để ở
    Truyện phê phán điều gì?|Lối sống ích kỉ, chỉ biết hưởng thụ|Sự chăm chỉ|Tinh thần đoàn kết|Việc tiết kiệm`);
  work(7, 'tục ngữ', `
    Tục ngữ là gì?|Câu nói ngắn gọn, có vần, đúc kết kinh nghiệm của nhân dân|Câu chuyện ngắn mượn loài vật để nêu bài học cho con người|Bài hát dân gian thể hiện tình cảm, tâm trạng của người lao động|Lời bài hát hiện đại
    “Chuồn chuồn bay thấp thì mưa” nói về kinh nghiệm gì?|Dự báo thời tiết|Ứng xử|Chọn bạn|Buôn bán
    “Đói cho sạch, rách cho thơm” khuyên điều gì?|Giữ phẩm giá dù nghèo khó|Chăm tắm giặt|Ăn thật no|Mặc đồ mới
    “Nhất nước, nhì phân, tam cần, tứ giống” nói về gì?|Kinh nghiệm trồng lúa|Nấu ăn|Đi biển|Dạy học`);
  work(7, 'chạm trán trên đại dương', `
    “Cuộc chạm trán trên đại dương” trích từ tác phẩm nào?|Hai vạn dặm dưới đáy biển|Tám mươi ngày vòng quanh thế giới|Đất rừng phương Nam|Rô-bin-xơn Cru-xô
    Tác giả là nhà văn nào?|Giuyn Véc-nơ|Đi-phô|Ai-tơ-ma-tốp|Đô-đê
    Thứ mọi người tưởng là con cá lớn thực ra là gì?|Một chiếc tàu ngầm|Một hòn đảo|Một con cá voi thật|Một chiếc thuyền buồm
    Đây là thể loại truyện gì?|Khoa học viễn tưởng|Ngụ ngôn|Truyền thuyết|Trinh thám`);
  work(7, 'trung tâm vũ trụ', `
    “Đường vào trung tâm vũ trụ” thuộc thể loại nào?|Truyện khoa học viễn tưởng|Truyện cổ tích|Tùy bút|Thơ
    Đặc trưng của truyện khoa học viễn tưởng là gì?|Tưởng tượng dựa trên cơ sở khoa học|Chỉ kể chuyện có thật|Luôn có ông Bụt|Không có nhân vật
    Không gian trong truyện viễn tưởng thường là gì?|Vũ trụ, đáy biển, tương lai|Sân đình|Phiên chợ quê|Lớp học bình thường`);
  work(7, 'Bản đồ dẫn đường', `
    “Bản đồ dẫn đường” thuộc kiểu văn bản nào?|Nghị luận|Truyện ngắn|Thơ|Thông tin
    “Tấm bản đồ” trong văn bản ẩn dụ cho điều gì?|Cách nhìn về cuộc sống và về bản thân|Con đường ngắn nhất để đi tới trường|Những lời khuyên do người khác viết sẵn|Sơ đồ nhà
    Theo văn bản, ai là người cuối cùng vẽ tấm bản đồ đời mình?|Chính mỗi người|Bố mẹ|Bạn bè|Thầy cô`);
  work(7, 'Hãy cầm lấy và đọc', `
    Văn bản “Hãy cầm lấy và đọc” kêu gọi điều gì?|Đọc sách|Trồng cây|Tập thể thao|Tiết kiệm điện
    Tác giả văn bản là ai?|Huỳnh Như Phương|Vũ Bằng|Y Phương|Trần Đình Sử
    Theo văn bản, sách mang lại điều gì?|Mở mang hiểu biết và nuôi dưỡng tâm hồn|Sự nổi tiếng và nhiều tiền bạc hơn|Cách giải trí nhanh, không phải suy nghĩ|Thay cho ăn uống`);
  work(7, 'Nói với con', `
    Tác giả bài thơ “Nói với con” là ai?|Y Phương|Thanh Hải|Nguyễn Duy|Chế Lan Viên
    Nhà thơ là người dân tộc nào?|Tày|Thái|Mường|Ê-đê
    Người cha mong con điều gì?|Sống mạnh mẽ, gắn bó và tự hào về quê hương|Rời quê hương để tìm cuộc sống giàu sang|Nối nghiệp cha đan lờ, làm nhà cả đời|Sống một mình
    Cụm “người đồng mình” có nghĩa là gì?|Người cùng vùng, cùng quê với mình|Người có cùng tuổi, cùng lớp với mình|Người có vóc dáng giống như mình|Bạn đồng nghiệp`);
  work(7, 'Thủy tiên', `
    “Thủy tiên tháng Một” bàn về hiện tượng nào?|Biến đổi khí hậu với thời tiết cực đoan|Kĩ thuật trồng hoa thủy tiên vào dịp Tết|Lễ hội hoa tổ chức hằng năm ở Mĩ|Giá hoa Tết
    Việc hoa thủy tiên nở sớm vào tháng Một cho thấy điều gì?|Khí hậu đang biến đổi bất thường|Người trồng giỏi|Đất rất tốt|Hoa giả
    Đây là kiểu văn bản nào?|Văn bản thông tin|Truyện cười|Thơ trữ tình|Kịch`);
  work(7, 'Lễ rửa làng', `
    Lễ rửa làng là phong tục của đồng bào nào?|Lô Lô|Kinh|Chăm|Khơ-me
    Mục đích của lễ rửa làng là gì?|Xua điều xấu, cầu may mắn, bình yên|Quét dọn đường cho sạch|Chọn trưởng thôn|Bán nông sản
    Văn bản giới thiệu lễ hội thuộc kiểu nào?|Văn bản thông tin|Ngụ ngôn|Tùy bút|Thơ`);
  work(7, 'hoa anh đào', `
    Hoa anh đào là loài hoa biểu tượng của nước nào?|Nhật Bản|Hà Lan|Thái Lan|Pháp
    Bản tin là loại văn bản dùng để làm gì?|Đưa thông tin ngắn gọn, kịp thời về sự việc|Kể chuyện cổ tích|Bộc lộ cảm xúc riêng|Sáng tác thơ
    Yếu tố nào thường có trong bản tin?|Thời gian, địa điểm, sự việc|Nhân vật thần tiên|Vần điệu|Lời thoại kịch`);

  work(8, 'sáu chữ vàng', `
    “Lá cờ thêu sáu chữ vàng” là tác phẩm của ai?|Nguyễn Huy Tưởng|Ngô gia văn phái|Tô Hoài|Nguyễn Đình Thi
    Người anh hùng nhỏ tuổi trong truyện là ai?|Trần Quốc Toản|Trần Quốc Tuấn|Lê Lai|Kim Đồng
    Sáu chữ thêu trên cờ là gì?|Phá cường địch, báo hoàng ân|Quyết chiến quyết thắng giặc|Nam quốc sơn hà định phận|Vì nước quên thân mình
    Chi tiết bóp nát quả cam thể hiện điều gì?|Nỗi uất ức và chí đánh giặc|Sự tham ăn|Tính đãng trí|Nỗi sợ vua`);
  work(8, 'Quang Trung đại phá', `
    Đoạn trích “Quang Trung đại phá quân Thanh” thuộc tác phẩm nào?|Hoàng Lê nhất thống chí|Đại Việt sử kí toàn thư|Truyền kì mạn lục|Vũ trung tùy bút
    Tác giả của tác phẩm là nhóm nào?|Ngô gia văn phái|Tự Lực văn đoàn|Hội Tao Đàn|Nhóm Xuân Thu
    Quân Tây Sơn đánh thắng quân Thanh vào dịp nào?|Tết Kỉ Dậu 1789|Mùa hè 1802|Năm 1288|Năm 1428
    Vua Quang Trung hiện lên là người thế nào?|Quyết đoán, mưu lược, cầm quân như thần|Do dự, nhát gan|Ham hưởng lạc|Chỉ ngồi trong cung`);
  work(8, 'Ta đi tới', `
    Tác giả bài thơ “Ta đi tới” là ai?|Tố Hữu|Chế Lan Viên|Nguyễn Đình Thi|Chính Hữu
    Bài thơ ra đời sau chiến thắng nào?|Kháng chiến chống Pháp (1954)|Chiến thắng 1975|Cách mạng 1930|Chống Mông – Nguyên
    Cảm hứng chính của bài thơ là gì?|Niềm vui, niềm tin vào đất nước độc lập|Nỗi đau thương trước cảnh làng quê bị tàn phá|Tâm trạng cô đơn của người đi xa|Nỗi cô đơn`);
  work(8, 'Thu điếu', `
    “Thu điếu” là bài thơ của ai?|Nguyễn Khuyến|Trần Tế Xương|Hồ Xuân Hương|Bà Huyện Thanh Quan
    Bài thơ viết theo thể thơ nào?|Thất ngôn bát cú Đường luật|Thất ngôn tứ tuyệt|Lục bát|Song thất lục bát
    “Thu điếu” có nghĩa là gì?|Mùa thu câu cá|Mùa thu uống rượu|Mùa thu làm thơ|Mùa thu gặt lúa
    Cảnh thu trong bài mang đặc điểm gì?|Trong, tĩnh, đặc trưng làng quê Bắc Bộ|Rực rỡ, nhộn nhịp như ngày hội mùa|Hoang vu, lạnh lẽo của núi rừng xa|Rực rỡ phố phường
    Biện pháp lấy động tả tĩnh thể hiện ở chi tiết nào?|Tiếng cá đớp động dưới chân bèo|Ao thu lạnh lẽo|Trời xanh ngắt|Thuyền bé tẻo teo`);
  work(8, 'Thiên Trường', `
    Tác giả “Thiên Trường vãn vọng” là ai?|Trần Nhân Tông|Trần Quang Khải|Nguyễn Trãi|Lý Thường Kiệt
    Bài thơ viết theo thể thơ nào?|Thất ngôn tứ tuyệt Đường luật|Thất ngôn bát cú|Ngũ ngôn bát cú|Lục bát
    Cảnh trong bài được quan sát vào lúc nào?|Buổi chiều tà|Sáng sớm|Giữa trưa|Nửa đêm
    Bức tranh quê trong bài gợi điều gì?|Cuộc sống thanh bình, tâm hồn gắn bó của vị vua|Cảnh kinh thành tráng lệ, đông vui dưới thời nhà Trần|Nỗi buồn của người lữ khách nhớ nhà lúc chiều tà|Nỗi lưu đày`);
  work(8, 'Ca Huế', `
    “Ca Huế trên sông Hương” là văn bản của ai?|Hà Ánh Minh|Hoàng Phủ Ngọc Tường|Vũ Bằng|Thạch Lam
    Ca Huế thường được thưởng thức ở đâu trong bài?|Trên thuyền giữa sông Hương|Trong rạp hát lớn|Trên đỉnh Ngự Bình|Ở chợ Đông Ba
    Văn bản cho thấy ca Huế là gì?|Một nét sinh hoạt văn hóa tao nhã cần gìn giữ|Một loại hình ca nhạc hiện đại mới du nhập|Một trò chơi dân gian của trẻ em xứ Huế|Một nghề thủ công`);
  work(8, 'Hịch tướng sĩ', `
    Tác giả “Hịch tướng sĩ” là ai?|Trần Quốc Tuấn|Trần Quốc Toản|Nguyễn Trãi|Lý Công Uẩn
    Hịch là thể văn dùng để làm gì?|Kêu gọi, cổ vũ tướng sĩ đánh giặc|Ban bố thay đổi kinh đô|Tâu trình lên vua|Ghi chép cảnh đẹp
    Bài hịch ra đời trong bối cảnh nào?|Trước cuộc kháng chiến chống quân Mông – Nguyên|Sau khi đã đánh tan quân Thanh xâm lược|Khi vua Lý chuẩn bị dời đô về Đại La|Thời chống Pháp
    Bài hịch thể hiện điều gì?|Lòng yêu nước và ý chí quyết chiến quyết thắng|Nỗi nhớ quê hương của người lính nơi biên ải|Niềm vui chiến thắng sau khi đánh tan giặc|Lời ru con`);
  work(8, 'Tinh thần yêu nước', `
    Tác giả “Tinh thần yêu nước của nhân dân ta” là ai?|Hồ Chí Minh|Trường Chinh|Phạm Văn Đồng|Tố Hữu
    Đây là kiểu văn bản nào?|Nghị luận xã hội|Truyện ngắn|Thơ tự do|Hồi kí
    Câu nêu luận đề của văn bản là gì?|Dân ta có một lòng nồng nàn yêu nước|Trời hôm nay rất đẹp|Lịch sử rất dài|Ai cũng phải đọc sách
    Tinh thần yêu nước được ví với gì?|Các thứ của quý|Ngọn núi|Dòng sông|Cánh chim`);
  work(8, 'Nam quốc sơn hà', `
    “Nam quốc sơn hà” viết theo thể thơ nào?|Thất ngôn tứ tuyệt Đường luật|Lục bát|Thất ngôn bát cú|Ngũ ngôn
    Bài thơ được coi là gì của dân tộc?|Bản tuyên ngôn độc lập đầu tiên|Bài ca dao đầu tiên|Truyện thơ Nôm|Bài hát ru
    Hai câu đầu khẳng định điều gì?|Chủ quyền của nước Nam đã được định rõ|Vẻ đẹp nên thơ của núi sông nước Nam|Tội ác của quân giặc với nhân dân|Sức mạnh của giặc`);
  work(8, 'khoa Đinh Dậu', `
    Tác giả bài “Lễ xướng danh khoa Đinh Dậu” là ai?|Trần Tế Xương|Nguyễn Khuyến|Hồ Xuân Hương|Cao Bá Quát
    Bài thơ thuộc loại thơ nào?|Thơ trào phúng|Thơ tình|Thơ điền viên thuần túy|Sử thi
    Tiếng cười trong bài nhằm vào điều gì?|Cảnh thi cử nhốn nháo thời thực dân nửa phong kiến|Cảnh học trò lười học, chỉ mải mê rong chơi|Thói khoe của của những nhà buôn giàu có|Cảnh đẹp mùa thu`);
  work(8, 'Lai Tân', `
    “Lai Tân” trích trong tập thơ nào?|Nhật kí trong tù|Từ ấy|Gió lộng|Lửa thiêng
    Tác giả của “Lai Tân” là ai?|Hồ Chí Minh|Tố Hữu|Sóng Hồng|Phan Bội Châu
    Bài thơ châm biếm đối tượng nào?|Bộ máy quan lại thối nát ở Lai Tân|Những người tù nghèo khổ ở Lai Tân|Các thương nhân giàu có, keo kiệt|Thương nhân`);
  work(8, 'Trưởng giả học làm sang', `
    Tác giả vở hài kịch “Trưởng giả học làm sang” là ai?|Mô-li-e|Sếch-xpia|Coóc-nây|Sê-khốp
    Nhân vật chính bị chế giễu là ai?|Ông Giuốc-đanh|Ông phó may|Rô-mê-ô|Đuy-sen
    Thói xấu nào của ông Giuốc-đanh bị cười?|Dốt nát mà học đòi làm quý tộc|Keo kiệt, không dám tiêu một đồng|Lười biếng, chỉ thích ăn và ngủ|Nhút nhát
    Trong kịch, lời chỉ dẫn hành động in nghiêng gọi là gì?|Chỉ dẫn sân khấu|Sa-pô|Cước chú|Đề từ`);
  work(8, 'truyền cười', `
    Truyện cười dân gian chủ yếu nhằm mục đích gì?|Gây cười để mua vui hoặc phê phán thói hư tật xấu|Giải thích nguồn gốc các hiện tượng tự nhiên quanh ta|Ghi lại công lao của các vị anh hùng dân tộc|Dạy trồng trọt
    Truyện cười thường có đặc điểm nào?|Ngắn gọn, kết thúc bất ngờ|Rất dài, nhiều chương|Viết bằng thơ Đường|Không có tình huống
    “Lợn cưới, áo mới” cười thói gì?|Thích khoe khoang|Tham ăn|Lười làm|Nói dối cha mẹ`);
  work(8, 'ca dao trào phúng', `
    Ca dao trào phúng dùng tiếng cười để làm gì?|Phê phán thói xấu trong xã hội|Ru em ngủ|Cúng tế|Ghi chép lịch sử
    Biện pháp nào thường gặp để gây cười trong ca dao trào phúng?|Nói quá, nói ngược|Nói giảm nói tránh|Liệt kê số liệu|Đảo ngữ trang trọng`);
  work(8, 'Mắt sói', `
    Tác giả “Mắt sói” là ai?|Đa-ni-en Pen-nắc|Giắc Lân-đơn|Ai-tơ-ma-tốp|Véc-nơ
    Hai nhân vật nhìn vào mắt nhau và hiểu nhau là ai?|Sói Lam và cậu bé Phi Châu|Mèo và Kiều Phương|Cáo và hoàng tử bé|Hổ và bà đỡ
    Truyện gợi điều gì?|Sự thấu hiểu, đồng cảm giữa con người và loài vật|Cuộc chiến không thể hòa giải giữa người và thú dữ|Cách chăm sóc động vật hoang dã trong vườn thú|Chuyện buôn thú`);
  work(8, 'Lặng lẽ', `
    Tác giả “Lặng lẽ Sa Pa” là ai?|Nguyễn Thành Long|Kim Lân|Nguyễn Quang Sáng|Lê Minh Khuê
    Nhân vật anh thanh niên làm công việc gì?|Khí tượng kiêm vật lí địa cầu|Kĩ sư trồng rau ở vườn ươm|Họa sĩ vẽ cảnh ở vùng cao|Trồng rau
    Anh thanh niên sống và làm việc ở đâu?|Trên đỉnh Yên Sơn|Giữa thị trấn đông đúc|Trên đảo xa|Trong hầm mỏ
    Truyện ca ngợi điều gì?|Những con người lao động thầm lặng cống hiến|Vẻ đẹp của hoa và rau trong vườn Sa Pa|Những chiến công oanh liệt ngoài mặt trận|Tài hội họa`);
  work(8, 'Bếp lửa', `
    Tác giả bài thơ “Bếp lửa” là ai?|Bằng Việt|Chính Hữu|Hữu Thỉnh|Huy Cận
    Hình ảnh bếp lửa gợi người cháu nhớ về ai?|Người bà|Người mẹ|Người cha|Cô giáo
    Bếp lửa trong bài còn tượng trưng cho điều gì?|Tình bà ấm áp, niềm tin và cội nguồn|Sự nguy hiểm|Cảnh nghèo đáng quên|Chiến tranh tàn phá
    Khi viết bài thơ, tác giả đang ở đâu?|Đang học ở nước ngoài (Liên Xô)|Đang sống cùng bà ở quê nhà|Đang chiến đấu ở chiến trường|Ở Sa Pa`);
  work(8, 'Đồng chí', `
    Tác giả “Đồng chí” là ai?|Chính Hữu|Quang Dũng|Phạm Tiến Duật|Nguyễn Đình Thi
    Bài thơ sáng tác năm nào?|1948|1930|1969|1980
    Hình ảnh kết bài “Đầu súng trăng treo” gợi điều gì?|Vẻ đẹp vừa hiện thực vừa lãng mạn của người lính|Nỗi sợ hãi của người lính trong đêm phục kích|Cảnh săn bắn trong rừng vào một đêm trăng|Đêm hội làng
    Cơ sở của tình đồng chí là gì?|Cùng cảnh ngộ, cùng lí tưởng, chung chiến hào|Cùng tuổi, cùng tên và cùng đơn vị cũ|Quen biết nhau từ khi còn học ở trường làng|Cùng quê phố`);
  work(8, 'Lá đỏ', `
    Tác giả bài thơ “Lá đỏ” là ai?|Nguyễn Đình Thi|Tố Hữu|Chính Hữu|Xuân Quỳnh
    Bài thơ khắc họa cuộc gặp gỡ ở đâu?|Trên đường Trường Sơn|Ở Hà Nội|Trên biển|Trong lớp học
    Người con gái trong bài làm nhiệm vụ gì?|Thanh niên xung phong, tiền phương|Bác sĩ thành phố|Giáo viên|Người bán hàng`);
  work(8, 'ngôi sao xa xôi', `
    Tác giả “Những ngôi sao xa xôi” là ai?|Lê Minh Khuê|Nguyễn Thành Long|Nguyễn Minh Châu|Kim Lân
    Ba cô gái làm công việc gì?|Trinh sát mặt đường, phá bom|Chữa bệnh cho thương binh|Lái xe chở hàng ra mặt trận|Lái xe tải
    Nhân vật kể chuyện là ai?|Phương Định|Nho|Chị Thao|Đại đội trưởng
    Vẻ đẹp nổi bật của ba cô gái là gì?|Dũng cảm, lạc quan, giàu tình đồng đội|Khéo tay, giỏi may vá và nấu nướng|Hiền lành, nhút nhát, ít nói|Thờ ơ`);
  work(8, 'làng cảnh', `
    “Nhà thơ của quê hương làng cảnh Việt Nam” viết về ai?|Nguyễn Khuyến|Nguyễn Du|Nguyễn Trãi|Tản Đà
    Tác giả bài nghị luận này là ai?|Xuân Diệu|Hoài Thanh|Chế Lan Viên|Nguyễn Tuân
    Chùm thơ nổi tiếng của Nguyễn Khuyến viết về mùa nào?|Mùa thu|Mùa xuân|Mùa hạ|Mùa đông`);
  work(8, 'cuộc chơi tìm ý nghĩa', `
    “Đọc văn – cuộc chơi tìm ý nghĩa” thuộc kiểu văn bản nào?|Nghị luận văn học|Truyện ngắn|Thơ|Kịch
    Theo văn bản, vì sao một tác phẩm có thể được hiểu nhiều cách?|Vì mỗi người đọc có trải nghiệm và cảm nhận riêng|Vì nhà văn viết sai chính tả nên khó hiểu đúng|Vì mỗi lần in lại, nhà xuất bản sửa nội dung|Vì sách cũ`);
  work(8, 'Xe đêm', `
    Tác giả truyện “Xe đêm” là nhà văn nào?|Pau-xtốp-xki|Sê-khốp|Đô-đê|O Hen-ri
    Nhà văn trong truyện gắn với người kể chuyện cổ tích nổi tiếng nào?|An-đéc-xen|Grimm|Ê-dốp|La Phông-ten
    Truyện gợi suy nghĩ về điều gì?|Vai trò của trí tưởng tượng với người viết và cuộc đời|Sự nguy hiểm của những chuyến đi vào ban đêm|Cuộc sống nghèo khổ của người đánh xe ngựa|Luật đi đêm`);
  work(8, 'Cửu Long', `
    Văn bản về miền châu thổ sông Cửu Long đề nghị chuyển từ “sống chung” sang gì?|“Chào đón lũ”|“Chống lũ triệt để”|“Bỏ đi nơi khác”|“Lấp sông”
    Theo cách nhìn mới, lũ có thể mang lại gì?|Phù sa và nguồn lợi thủy sản|Chỉ thiệt hại|Tuyết|Than đá
    Đây là kiểu văn bản nào?|Văn bản thông tin bàn về môi trường|Truyện ngắn về người dân chài|Bài thơ ca ngợi dòng sông lớn|Hài kịch`);
  work(8, 'Hành tinh của chúng ta', `
    Loạt phim “Hành tinh của chúng ta” cảnh báo điều gì?|Thiên nhiên đang bị con người tàn phá|Người ngoài hành tinh|Giá vé xem phim|Lịch sử điện ảnh
    Cảm xúc “choáng ngợp và đau đớn” đến từ đâu?|Vẻ đẹp kì vĩ của tự nhiên và sự hủy hoại nó|Âm thanh, hình ảnh của phim quá hiện đại|Số tiền rất lớn dùng để làm loạt phim|Diễn viên đóng kém`);
  work(8, 'Xi-át-tơn', `
    Người phát biểu trong diễn từ là ai?|Thủ lĩnh da đỏ Xi-át-tơn|Tổng thống Mỹ|Một nhà thơ Nga|Một thuyền trưởng
    Với người da đỏ, đất đai là gì?|Mẹ, là điều thiêng liêng|Hàng hóa để bán|Vật vô tri|Chiến lợi phẩm
    Biện pháp nổi bật trong diễn từ là gì?|Nhân hóa, so sánh và điệp ngữ|Nói ngược|Chơi chữ|Số liệu bảng biểu`);

  work(9, 'Chuyện người con gái Nam Xương', `
    “Chuyện người con gái Nam Xương” được trích từ tập nào?|Truyền kì mạn lục|Hoàng Lê nhất thống chí|Liêu trai chí dị|Vũ trung tùy bút
    Tác giả là ai?|Nguyễn Dữ|Nguyễn Du|Nguyễn Trãi|Đoàn Thị Điểm
    Vật gì gây nên nỗi oan của Vũ Nương?|Cái bóng trên tường|Chiếc lược|Bức thư|Chiếc nón
    Lời của ai khiến Trương Sinh nghi ngờ vợ?|Bé Đản|Mẹ chồng|Phan Lang|Linh Phi
    Yếu tố kì ảo cuối truyện có ý nghĩa gì?|Thể hiện ước mơ Vũ Nương được giải oan|Làm truyện đáng sợ|Ca ngợi Trương Sinh|Kể chuyện đi biển`);
  work(9, 'Dế chọi', `
    “Dế chọi” trích từ tập truyện nào?|Liêu trai chí dị|Truyền kì mạn lục|Tây du kí|Nghìn lẻ một đêm
    Tác giả là ai?|Bồ Tùng Linh|La Quán Trung|Nguyễn Dữ|Ngô Thừa Ân
    Truyện phê phán điều gì?|Thú vui xa xỉ của vua quan khiến dân khổ|Thói quen nuôi côn trùng của trẻ em|Tính lười biếng của người nông dân|Nghề nông`);
  work(9, 'Sơn Tinh - Thủy Tinh', `
    Bài thơ “Sơn Tinh – Thủy Tinh” trong bài là của ai?|Nguyễn Nhược Pháp|Nguyễn Bính|Xuân Diệu|Huy Cận
    Bài thơ lấy cảm hứng từ đâu?|Truyền thuyết dân gian|Sự kiện thời sự|Truyện phương Tây|Ca dao trào phúng
    Nét riêng của bài thơ so với truyền thuyết là gì?|Giọng điệu hóm hỉnh, hình ảnh sinh động|Không có nhân vật|Viết bằng văn xuôi|Kể chuyện hiện đại`);
  work(9, 'chinh phụ', `
    “Chinh phụ ngâm” nguyên tác chữ Hán là của ai?|Đặng Trần Côn|Nguyễn Gia Thiều|Nguyễn Du|Cao Bá Quát
    Bản diễn Nôm được viết theo thể thơ nào?|Song thất lục bát|Lục bát|Thất ngôn bát cú|Thơ tự do
    “Chinh phụ” là người thế nào?|Người vợ có chồng đi chinh chiến|Người lính ra trận|Người cung nữ|Người hát rong
    Đoạn trích thể hiện tâm trạng gì?|Cô đơn, mong nhớ chồng|Hân hoan|Giận dỗi trẻ con|Thờ ơ`);
  work(9, 'Tiếng đàn mưa', `
    Tác giả bài thơ “Tiếng đàn mưa” là ai?|Bích Khê|Hàn Mặc Tử|Nguyễn Bính|Huy Cận
    Bài thơ được viết theo thể thơ nào?|Song thất lục bát|Lục bát|Năm chữ|Đường luật
    Tiếng mưa trong bài được cảm nhận như gì?|Tiếng đàn|Tiếng trống trận|Tiếng chuông chùa|Tiếng còi`);
  work(9, 'thể thơ độc đáo', `
    “Một thể thơ độc đáo của người Việt” bàn về thể thơ nào?|Song thất lục bát|Haiku|Xon-nê|Ngũ ngôn
    Một khổ song thất lục bát gồm những dòng nào?|Hai câu bảy tiếng, một câu sáu và một câu tám|Một câu sáu, một câu tám và hai câu bốn tiếng|Bốn câu bảy tiếng viết liền nhau|Tám câu bảy tiếng`);
  work(9, 'Kim - Kiều', `
    “Truyện Kiều” là tác phẩm của ai?|Nguyễn Du|Nguyễn Đình Chiểu|Nguyễn Trãi|Đoàn Thị Điểm
    “Truyện Kiều” được viết bằng chữ gì, theo thể nào?|Chữ Nôm, thể lục bát|Chữ Hán, thất ngôn|Chữ Quốc ngữ, tự do|Chữ Nôm, song thất lục bát
    Trong đoạn gặp gỡ, Kiều gặp ai?|Kim Trọng|Từ Hải|Thúc Sinh|Mã Giám Sinh
    Kim Trọng được giới thiệu là người thế nào?|Văn nhân phong nhã, hào hoa|Võ tướng thô kệch|Thương nhân|Quan già`);
  work(9, 'Lục Vân Tiên', `
    Tác giả “Truyện Lục Vân Tiên” là ai?|Nguyễn Đình Chiểu|Nguyễn Du|Nguyễn Khuyến|Phan Bội Châu
    Lục Vân Tiên đánh cướp để cứu ai?|Kiều Nguyệt Nga|Thúy Vân|Vũ Nương|Thị Kính
    Hành động của Vân Tiên thể hiện phẩm chất nào?|Nghĩa hiệp, trọng nghĩa khinh tài|Khôn ngoan, tính toán hơn thiệt|Nhẫn nhịn, tránh xa nguy hiểm|Tính toán
    Khi Nguyệt Nga muốn đền ơn, Vân Tiên thế nào?|Từ chối, cho rằng làm ơn không cần trả|Nhận lời, theo nàng về nhà dự tiệc|Xin nàng một ít vàng để đi thi|Nhận ngay`);
  work(9, 'Tự tình', `
    Tác giả bài “Tự tình” (bài 2) là ai?|Hồ Xuân Hương|Bà Huyện Thanh Quan|Đoàn Thị Điểm|Xuân Quỳnh
    Bài thơ viết theo thể thơ nào?|Thất ngôn bát cú Đường luật|Lục bát|Song thất lục bát|Tứ tuyệt
    Hồ Xuân Hương được mệnh danh là gì?|Bà chúa thơ Nôm|Thi tiên|Thi thánh|Trạng Trình
    Bài thơ bộc lộ điều gì?|Nỗi buồn duyên phận và khát vọng hạnh phúc|Niềm vui của người phụ nữ được chồng yêu|Nỗi nhớ quê hương của người xa xứ|Cảnh làm ruộng`);
  work(9, 'lầu Ngưng Bích', `
    Ở lầu Ngưng Bích, Kiều trong cảnh ngộ nào?|Bị giam lỏng, cô đơn|Đang hạnh phúc đoàn viên|Đi chơi xuân|Xét xử ân oán
    Nghệ thuật tiêu biểu của đoạn trích là gì?|Tả cảnh ngụ tình|Trào phúng|Đối thoại kịch|Liệt kê số liệu
    Cụm từ nào được điệp lại ở tám câu cuối?|Buồn trông|Nhớ người|Ngậm ngùi|Xót thương`);
  work(9, 'một bi kịch', `
    Bài nghị luận về “Người con gái Nam Xương” nhìn câu chuyện như thế nào?|Là bi kịch của con người|Là truyện cười|Là bài ca lao động|Là kí sự đi đường
    Bố cục bài nghị luận văn học cần làm rõ điều gì?|Luận đề, luận điểm, lí lẽ và bằng chứng|Nhân vật, cốt truyện, ngôi kể và lời thoại|Thể thơ, vần, nhịp và số khổ thơ|Số trang sách`);
  work(9, 'Thằng quỷ nhỏ', `
    “Thằng quỷ nhỏ” là tác phẩm của ai?|Nguyễn Nhật Ánh|Nguyễn Ngọc Thuần|Tô Hoài|Võ Quảng
    Văn bản bàn về điều gì?|Phẩm chất của một tác phẩm viết cho thiếu nhi|Cách xuất bản và bán sách cho trẻ em|Những trò nghịch ngợm của học sinh|Biến đổi khí hậu`);
  work(9, 'Ngày xưa', `
    Thơ gợi “ngày xưa” thường bộc lộ cảm xúc gì?|Hoài niệm, trân trọng kí ức|Mong đợi, háo hức về tương lai|Tức giận trước cảnh bất công|Thờ ơ
    Khi đọc bài thơ “Ngày xưa”, nên chú ý điều gì?|Hình ảnh gợi kỉ niệm và cảm xúc của người viết|Số lượng câu thơ và năm bài thơ được in|Các sự kiện lịch sử được kể theo thứ tự|Cỡ chữ`);
  work(9, 'Rô-mê-ô', `
    Tác giả “Rô-mê-ô và Giu-li-ét” là ai?|Sếch-xpia|Mô-li-e|Coóc-nây|Gơ-tơ
    Trở ngại lớn nhất của tình yêu hai người là gì?|Mối thù giữa hai dòng họ|Chiến tranh với nước khác|Cách xa đại dương|Nghèo đói
    Tác phẩm thuộc thể loại nào?|Bi kịch|Hài kịch|Truyện thơ Nôm|Tùy bút
    Đất nước quê hương của Sếch-xpia là đâu?|Anh|Pháp|Ý|Đức`);
  work(9, 'Lơ Xít', `
    Tác giả vở kịch “Lơ Xít” là ai?|Coóc-nây|Mô-li-e|Ra-xin|Sếch-xpia
    Xung đột chính của vở kịch là gì?|Giữa tình yêu và danh dự, bổn phận|Giữa giàu và nghèo|Giữa người và máy|Giữa thầy và trò`);
  work(9, 'làn nước', `
    Tác giả truyện “Bí ẩn của làn nước” là ai?|Bảo Ninh|Lê Lựu|Nguyễn Huy Thiệp|Ma Văn Kháng
    Sự việc trung tâm của truyện diễn ra trong hoàn cảnh nào?|Một trận lũ dữ|Một đám cháy rừng|Một trận đấu bóng|Một chuyến bay
    Người kể chuyện giữ kín điều gì suốt nhiều năm?|Bí mật về đứa con mình cứu được|Nơi giấu vàng|Công thức gia truyền|Tên ngôi làng`);
  work(9, 'Ba chàng sinh viên', `
    “Ba chàng sinh viên” có nhân vật thám tử nổi tiếng nào?|Sơ-lốc Hôm|Poa-rô|Cô-nan|Mê-grê
    Tác giả tạo ra nhân vật ấy là ai?|Cô-nan Đoi-lơ|A-ga-tha Crít-xti|Ét-ga Pô|Véc-nơ
    Đặc trưng của truyện trinh thám là gì?|Điều tra, suy luận để giải bí ẩn|Phép thuật của Bụt|Giãi bày cảm xúc bằng vần|Ghi chép phong tục`);
  work(9, 'đồng sáu xu', `
    “Bài hát đồng sáu xu” là truyện của ai?|A-ga-tha Crít-xti|Cô-nan Đoi-lơ|Mô-li-e|Bảo Ninh
    Đây thuộc thể loại nào?|Trinh thám|Truyền kì|Hài kịch|Du kí
    Chi tiết trong truyện trinh thám quan trọng vì sao?|Có thể là manh mối để phá án|Để kéo dài truyện|Để tả cảnh cho đẹp|Để gieo vần`);
  work(9, 'Phạm Xuân Ẩn', `
    Phạm Xuân Ẩn được biết đến là ai?|Nhà tình báo nổi tiếng|Nhà thơ trung đại|Họa sĩ|Vận động viên
    Trong vỏ bọc công khai, ông làm nghề gì?|Nhà báo|Bác sĩ|Kĩ sư cầu đường|Diễn viên`);
  work(9, 'Tiếng Việt', `
    Tác giả bài thơ “Tiếng Việt” là ai?|Lưu Quang Vũ|Xuân Quỳnh|Nguyễn Duy|Hữu Thỉnh
    Bài thơ thể hiện điều gì?|Tình yêu, niềm biết ơn đối với tiếng mẹ đẻ|Nỗi sợ học ngoại ngữ|Cảnh chiến trận|Thú vui câu cá`);
  work(9, 'Mưa xuân', `
    Tác giả bài thơ “Mưa xuân” là ai?|Nguyễn Bính|Xuân Diệu|Huy Cận|Anh Thơ
    Nguyễn Bính được gọi là nhà thơ của điều gì?|Hồn quê, chân quê|Biển cả|Phố thị hiện đại|Chiến trường
    Cô gái trong bài chờ đợi điều gì?|Người hẹn gặp ở đêm hội chèo|Người cha đi buôn xa trở về|Lá thư của người bạn cũ|Mẹ đi chợ về`);
  work(9, 'Vội vàng', `
    Bài thơ “Vội vàng” là của ai?|Xuân Diệu|Huy Cận|Chế Lan Viên|Hàn Mặc Tử
    Xuân Diệu thường được gọi là gì?|Nhà thơ mới nhất trong các nhà Thơ mới|Bà chúa thơ Nôm|Thi sĩ đồng quê|Nhà thơ trào phúng
    Cảm hứng của “Vội vàng” là gì?|Yêu đời, gấp gáp sống trọn tuổi trẻ|Chán nản, muốn xa lánh cuộc đời|Nhớ quê, mong được trở về nhà|Căm giận`);
  work(9, 'thế giới hòa bình', `
    Tác giả “Đấu tranh cho một thế giới hòa bình” là ai?|Mác-két|Hê-minh-uê|Ai-tơ-ma-tốp|Ta-go
    Văn bản cảnh báo nguy cơ gì?|Chiến tranh hạt nhân|Thiếu sách|Ô nhiễm tiếng ồn|Nghiện trò chơi
    Tác giả kêu gọi điều gì?|Ngăn chặn chạy đua vũ trang, giữ hòa bình|Đầu tư thêm vào vũ khí hạt nhân để tự vệ|Đưa con người lên hành tinh khác sinh sống|Im lặng`);
  work(9, 'Biến đổi khí hậu', `
    Nguyên nhân chính của biến đổi khí hậu hiện nay là gì?|Khí thải nhà kính từ hoạt động của con người|Trái Đất quay nhanh hơn|Trăng tròn|Người ta đọc ít sách
    Hệ quả nào gắn với biến đổi khí hậu?|Băng tan, nước biển dâng|Ngày dài 30 giờ|Mất trọng lực|Sông chảy ngược
    Đây là kiểu văn bản nào?|Nghị luận / thông tin về vấn đề thời sự|Truyện ngắn về một chuyến thám hiểm|Văn bản hướng dẫn cách trồng cây|Hài kịch`);
  work(9, 'chúc tết thanh niên', `
    Tác giả “Bài ca chúc tết thanh niên” là ai?|Phan Bội Châu|Phan Châu Trinh|Tản Đà|Nguyễn Khuyến
    Bài thơ kêu gọi thanh niên điều gì?|Thức tỉnh, gánh vác việc nước|Vui chơi ngày Tết|Đi buôn|Ẩn cư`);
  work(9, 'Yên Tử', `
    Yên Tử thuộc tỉnh, thành phố nào?|Quảng Ninh|Tuyên Quang|Nghệ An|Đồng Tháp
    Yên Tử gắn với vị vua nào đến tu hành?|Trần Nhân Tông|Lý Thái Tổ|Lê Thánh Tông|Quang Trung
    Văn bản ghi lại chuyến đi và cảm nghĩ thuộc thể loại nào?|Kí|Truyện ngụ ngôn|Kịch|Truyện thơ`);
  work(9, 'cây cảnh', `
    “Văn hóa hoa – cây cảnh” bàn về điều gì?|Thú chơi hoa, cây cảnh như một nét văn hóa|Kĩ thuật ghép cành, chiết cành cho cây|Giá cả các loại cây cảnh ngày Tết|Luật giao thông
    Loài hoa nào đặc trưng cho Tết miền Bắc?|Hoa đào|Hoa phượng|Hoa sữa|Hoa gạo`);
  work(9, 'Tình sông núi', `
    Tác giả bài thơ “Tình sông núi” là ai?|Trần Mai Ninh|Quang Dũng|Hoàng Cầm|Tố Hữu
    Cảm hứng chính của bài thơ là gì?|Tình yêu quê hương đất nước|Nỗi buồn thi trượt|Tiếng cười giễu cợt|Chuyện ngụ ngôn`);

  /* ================= TRI THỨC THỂ LOẠI ================= */
  const GEN = {
    truyen: `Ngôi kể thứ nhất là khi nào?|Người kể xưng “tôi” và tham gia câu chuyện|Người kể giấu mình, gọi nhân vật bằng tên|Người kể gọi nhân vật chính là “bạn”|Người kể là độc giả
      Đề tài của truyện là gì?|Phạm vi đời sống được phản ánh trong truyện|Thứ tự các sự việc được kể trong truyện|Bài học mà người đọc rút ra được|Kiểu chữ
      Nhân vật truyện được khắc họa qua đâu?|Ngoại hình, lời nói, hành động, suy nghĩ|Tên gọi, tuổi tác và quê quán của tác giả|Số chương, số trang và nhan đề truyện|Qua mục lục
      Cốt truyện là gì?|Chuỗi sự việc được sắp xếp có chủ ý|Lời bình của bạn đọc|Bảng số liệu|Tên chương
      Chủ đề của tác phẩm là gì?|Vấn đề chính mà tác phẩm muốn nêu lên|Chuỗi sự việc diễn ra từ đầu đến cuối|Nhân vật xuất hiện nhiều lần nhất|Màu bìa`,
    tho: `Vần trong thơ có tác dụng gì?|Tạo sự liên kết và nhạc điệu|Làm câu dài ra|Thay cho dấu câu|Chia đoạn văn xuôi
      Nhịp thơ là gì?|Cách ngắt, nghỉ khi đọc các dòng thơ|Số tiếng có trong mỗi dòng thơ|Sự lặp lại vần ở cuối dòng thơ|Chữ viết hoa
      Người bộc lộ cảm xúc trong bài thơ gọi là gì?|Nhân vật trữ tình|Người kể chuyện|Đạo diễn|Nhân vật phản diện
      Thơ tự do có đặc điểm gì?|Không quy định số chữ, số dòng|Luôn 4 chữ|Luôn 8 câu|Bắt buộc theo luật bằng trắc
      Thơ lục bát gồm những dòng thế nào?|Một dòng 6 tiếng, một dòng 8 tiếng xen kẽ|Toàn dòng 7 tiếng|Toàn dòng 5 tiếng|Hai dòng 7 rồi dòng 6`,
    duongluat: `Bài thất ngôn bát cú Đường luật có mấy câu, mỗi câu mấy chữ?|8 câu, mỗi câu 7 chữ|4 câu, mỗi câu 5 chữ|8 câu, mỗi câu 5 chữ|6 câu, mỗi câu 7 chữ
      Bố cục thường gặp của thất ngôn bát cú là gì?|Đề – thực – luận – kết|Mở – thân – kết – bạt|Khai – diễn – kịch|Sáu – tám
      Những cặp câu nào bắt buộc đối trong bát cú?|Câu 3–4 và câu 5–6|Câu 1–2 và câu 7–8|Tất cả các câu|Không cặp nào
      Thất ngôn tứ tuyệt có mấy câu?|4 câu|6 câu|8 câu|10 câu`,
    truyenthuyet: `Truyền thuyết kể về điều gì?|Nhân vật, sự kiện có liên quan đến lịch sử, mang yếu tố kì ảo|Con vật biết nói để khuyên răn|Chuyện gây cười|Cảm xúc riêng của tác giả
      Truyện cổ tích thường kết thúc thế nào?|Cái thiện thắng cái ác|Cái ác thắng|Bỏ lửng|Ai cũng buồn
      Chi tiết kì ảo là chi tiết thế nào?|Khác thường, không có trong thực tế|Ghi đúng sổ sách|Là số liệu|Là lời chú thích
      Văn học dân gian được lưu truyền chủ yếu bằng cách nào?|Truyền miệng|In sách ngay từ đầu|Phát thanh|Thư tín`,
    ngungon: `Truyện ngụ ngôn thường mượn chuyện gì để nêu bài học?|Loài vật, đồ vật hoặc con người|Chỉ các vị vua|Số liệu khoa học|Lịch chiến trận
      Mục đích chính của truyện ngụ ngôn là gì?|Khuyên nhủ, rút ra bài học sống|Giải thích lịch sử|Quảng cáo|Ghi nhật kí
      Tục ngữ thường có đặc điểm nào?|Ngắn gọn, cân đối, có vần|Dài nhiều trang|Có nhiều nhân vật|Không có nghĩa bóng`,
    ki: `Kí là thể loại ghi chép điều gì?|Người thật, việc thật qua cảm nhận của tác giả|Chuyện tưởng tượng về các vị thần và loài vật|Cuộc điều tra một vụ án có nhiều bí ẩn|Bài toán
      Tùy bút, tản văn nổi bật ở điểm nào?|Bộc lộ cảm xúc, suy nghĩ riêng một cách tự do|Có cốt truyện trinh thám|Theo luật Đường|Chỉ liệt kê số liệu
      “Cái tôi” trong tùy bút là gì?|Cảm xúc, cá tính của tác giả|Nhân vật phản diện|Người đọc|Tên riêng địa danh`,
    nghiluan: `Văn bản nghị luận viết ra để làm gì?|Thuyết phục người đọc về một ý kiến|Kể lại một câu chuyện có đầu có cuối|Miêu tả vẻ đẹp của cảnh vật|Tả cảnh
      Lí lẽ và bằng chứng dùng để làm gì?|Làm sáng tỏ ý kiến|Trang trí|Kéo dài bài|Tạo vần
      Luận đề là gì?|Vấn đề chính được bàn trong văn bản|Một ví dụ nhỏ|Phần kết|Tên nhà xuất bản
      Câu nào là bằng chứng?|Năm ngoái, lớp em quyên góp được 200 quyển sách|Theo tôi, mỗi người nên có thói quen đọc sách|Đọc sách chắc chắn là việc làm rất tuyệt vời|Sách thật tuyệt
      Câu nào nêu ý kiến?|Theo em, học sinh nên đọc sách mỗi ngày|Thư viện mở cửa lúc 7 giờ|Cuốn sách có 200 trang|Hôm nay là thứ Hai`,
    thongtin: `Văn bản thông tin có mục đích chính là gì?|Cung cấp thông tin chính xác, khách quan|Bộc lộ tình cảm riêng của người viết|Thuyết phục người đọc bằng cảm xúc|Gây cười
      Phương tiện phi ngôn ngữ trong văn bản gồm gì?|Hình ảnh, sơ đồ, bảng số liệu|Từ láy, từ ghép, từ Hán Việt|Câu hỏi, câu cảm, câu khiến|Lời thoại
      Sa-pô nằm ở đâu?|Ngay dưới nhan đề|Cuối trang|Trong mục lục|Ngoài bìa
      Văn bản trình bày theo quan hệ nhân quả nghĩa là gì?|Nêu nguyên nhân rồi đến kết quả (hoặc ngược lại)|Nêu sự việc xảy ra trước rồi đến sự việc sau|Nêu ý quan trọng nhất rồi đến các ý phụ|Ngẫu nhiên`,
    vientuong: `Truyện khoa học viễn tưởng dựa trên cơ sở nào?|Tri thức khoa học và trí tưởng tượng|Phép màu của Tiên|Chuyện có thật hoàn toàn|Kinh nghiệm làm ruộng
      Sự kiện trong truyện viễn tưởng thường thế nào?|Chưa xảy ra trong thực tế|Đã ghi trong sử sách|Lặp lại hằng ngày|Chỉ là số liệu`,
    truyenky: `Truyện truyền kì là gì?|Truyện văn xuôi thời trung đại có yếu tố kì ảo|Truyện hiện đại về máy móc|Thơ trào phúng|Kịch phương Tây
      Truyện thơ Nôm là gì?|Truyện viết bằng thơ (chủ yếu lục bát) bằng chữ Nôm|Truyện văn xuôi viết bằng chữ Hán có yếu tố kì ảo|Vở kịch có lời thoại được viết thành văn vần|Kịch nói
      Yếu tố kì ảo trong truyền kì thường để làm gì?|Gửi gắm ước mơ, phản ánh hiện thực|Làm sai lịch sử cho vui|Thay cho nhân vật|Chia đoạn`,
    kich: `Văn bản kịch gồm chủ yếu những gì?|Lời thoại và chỉ dẫn sân khấu|Số liệu và biểu đồ|Vần lục bát|Lời người kể là chính
      Bi kịch thường kết thúc thế nào?|Nhân vật đẹp đẽ chịu mất mát, đau thương|Người xấu hối lỗi, mọi người vui vẻ|Bí mật được giải đáp, kẻ gian bị bắt|Không có xung đột
      Hài kịch dùng tiếng cười để làm gì?|Phê phán cái xấu, cái lạc hậu|Ca ngợi những người anh hùng|Gợi nỗi buồn thương sâu sắc|Ghi nhật kí
      Lời thoại một mình nói ra suy nghĩ gọi là gì?|Độc thoại|Đối thoại|Bàng quan|Chú thích`,
    trinhtham: `Truyện trinh thám xoay quanh điều gì?|Quá trình điều tra một vụ việc bí ẩn|Chuyện tình thần tiên|Cảnh làm ruộng|Lễ hội
      Người điều tra phá án chủ yếu nhờ đâu?|Quan sát và suy luận logic|Lời mách bảo của người quen|Sự may mắn và linh cảm|Lời đồn
      Không gian thường gặp trong truyện trinh thám là gì?|Hiện trường vụ việc, nơi có manh mối|Cõi tiên|Đồng lúa mùa gặt|Sân trường ngày khai giảng`,
  };

  /* ================= THỰC HÀNH TIẾNG VIỆT ================= */
  const GR = {
    tudon: `Từ nào là từ đơn?|cây|cây cối|xanh xao|bàn ghế
      Từ nào là từ láy?|lấp lánh|bàn ghế|quần áo|sách vở
      Từ nào là từ ghép?|xe đạp|long lanh|xào xạc|mênh mông
      Câu “Em yêu quê hương” có mấy từ?|3 từ|2 từ|4 từ|5 từ
      Từ phức gồm những loại nào?|Từ ghép và từ láy|Từ đơn và từ ghép|Từ láy và từ đơn|Danh từ và động từ
      Từ nào KHÔNG phải từ láy?|hoa hồng|rì rào|thăm thẳm|nhanh nhẹn`,
    tutu: `“Mặt trời xuống biển như hòn lửa” dùng biện pháp gì?|So sánh|Nhân hóa|Hoán dụ|Nói giảm
      “Ông trời mặc áo giáp đen” dùng biện pháp gì?|Nhân hóa|So sánh|Điệp ngữ|Hoán dụ
      “Thuyền về có nhớ bến chăng” – “thuyền”, “bến” là biện pháp gì?|Ẩn dụ|Nhân hóa đơn thuần|Liệt kê|Nói quá
      “Áo chàm đưa buổi phân li” – “áo chàm” là biện pháp gì?|Hoán dụ|Ẩn dụ|So sánh|Điệp ngữ
      “Tre giữ làng, giữ nước, giữ mái nhà tranh” có biện pháp nào nổi bật?|Điệp ngữ|Nói giảm|Chơi chữ|Câu hỏi tu từ
      “Ẩn dụ” là gì?|Gọi tên sự vật này bằng tên sự vật khác có nét tương đồng|Gọi bằng tên sự vật có quan hệ gần gũi|So sánh có từ “như”|Phóng đại sự việc
      “Hoán dụ” dựa trên quan hệ nào?|Gần gũi, liên quan|Tương đồng|Trái ngược|Đồng âm`,
    cumtu: `Đâu là cụm danh từ?|những bông hoa đỏ|đang chạy nhanh|rất đẹp|sẽ học bài
      Đâu là cụm động từ?|đang học bài|một ngôi nhà|rất cao|cái bàn gỗ
      Đâu là cụm tính từ?|đẹp vô cùng|đã ăn cơm|ba con mèo|đi về nhà
      Trong cụm “những em học sinh ấy”, phần trung tâm là gì?|em học sinh|những|ấy|những em
      Mở rộng chủ ngữ bằng cụm từ có tác dụng gì?|Làm thông tin cụ thể, chi tiết hơn|Làm câu chuyển thành câu hỏi|Giúp câu không cần vị ngữ nữa|Thay dấu câu`,
    tudongam: `Từ đồng âm là gì?|Âm giống nhau nhưng nghĩa không liên quan|Nghĩa giống nhau|Nghĩa trái ngược|Một từ có nhiều nghĩa liên quan
      Từ “chân” trong “chân núi” mang nghĩa gì?|Nghĩa chuyển|Nghĩa gốc|Đồng âm|Trái nghĩa
      Cặp nào có từ đồng âm?|đường ăn – con đường|chân người – chân bàn|mũi người – mũi thuyền|lá cây – lá phổi
      Từ đa nghĩa là từ thế nào?|Có một nghĩa gốc và các nghĩa chuyển liên quan|Chỉ một nghĩa|Các nghĩa không liên quan|Luôn là từ láy
      Muốn hiểu nghĩa từ trong câu, cần dựa vào đâu?|Ngữ cảnh|Số chữ cái|Dấu thanh|Kiểu chữ`,
    daucau: `Dấu ngoặc kép có thể dùng để làm gì?|Đánh dấu từ ngữ được hiểu theo nghĩa đặc biệt hoặc lời dẫn trực tiếp|Ngăn cách trạng ngữ với các thành phần chính ở trong câu|Kết thúc câu hỏi hoặc câu cảm trong đoạn đối thoại|Ngăn chủ ngữ với vị ngữ
      Dấu chấm phẩy dùng để làm gì?|Ngăn các vế hoặc bộ phận liệt kê phức tạp|Báo trước lời nói trực tiếp của nhân vật|Kết thúc một câu bộc lộ cảm xúc|Đánh dấu câu hỏi
      Dấu chấm lửng có tác dụng nào?|Tỏ ý còn nhiều sự vật chưa liệt kê hết|Kết thúc bài|Nối hai từ trong liên danh|Thay dấu phẩy mọi nơi
      Dấu gạch ngang giữa câu thường để làm gì?|Đánh dấu phần chú thích, giải thích|Kết thúc câu kể hoặc câu khiến|Ngăn cách trạng ngữ với chủ ngữ|Tạo vần
      Dấu ngoặc đơn thường dùng để làm gì?|Đánh dấu phần chú thích, bổ sung|Kết thúc câu hỏi|Thay dấu chấm|Bộc lộ cảm xúc
      Câu nào dùng dấu ngoặc kép đánh dấu tên tác phẩm?|Em thích truyện “Cô bé bán diêm”.|Em thích: đọc, vẽ.|Em đi học!|Bạn khỏe không?
      Trong liệt kê “Hà Nội – Huế – Sài Gòn”, dấu gạch ngang dùng để làm gì?|Nối các từ ngữ trong một liên danh|Đánh dấu lời thoại|Kết thúc câu|Chú thích`,
    trangngu: `Trạng ngữ trong câu “Sáng nay, em đi học sớm.” là gì?|Sáng nay|em|đi học|sớm
      Trạng ngữ “Vì trời mưa” bổ sung ý gì?|Nguyên nhân|Nơi chốn|Phương tiện|Mục đích
      Câu nào có trạng ngữ được mở rộng bằng cụm từ?|Trong những ngày hè rực nắng, chúng em về quê.|Hôm qua, chúng em cùng nhau về thăm quê.|Chúng em về quê thăm ông bà và cô chú.|Quê đẹp.
      Mở rộng trạng ngữ có tác dụng gì?|Làm rõ hơn hoàn cảnh diễn ra sự việc|Làm cho câu có thêm một vị ngữ|Giúp chuyển câu kể thành câu cảm|Thay động từ
      Lựa chọn từ ngữ trong câu cần dựa vào đâu?|Nghĩa muốn diễn đạt và ngữ cảnh|Độ dài của từ|Thứ tự chữ cái|Sở thích viết tắt
      Trạng ngữ “Để đạt kết quả tốt” chỉ điều gì?|Mục đích|Thời gian|Nơi chốn|Nguyên nhân
      Trạng ngữ thường được ngăn với thành phần chính bằng dấu gì khi đứng đầu câu?|Dấu phẩy|Dấu chấm hỏi|Dấu ngoặc kép|Dấu hai chấm`,
    photu: `Phó từ trong câu “Em đang học bài” là từ nào?|đang|Em|học|bài
      Phó từ trong câu “Trời vẫn còn mưa” gồm những từ nào?|vẫn, còn|Trời|mưa|Trời, mưa
      Số từ trong cụm “ba quyển vở” là từ nào?|ba|quyển|vở|quyển vở
      Phó từ “rất” bổ sung ý nghĩa gì?|Mức độ|Thời gian|Phủ định|Cầu khiến
      Từ nào chỉ số lượng ước chừng?|vài|hai mươi|thứ nhất|một trăm
      Phó từ đi kèm loại từ nào?|Động từ, tính từ|Chỉ đại từ|Chỉ quan hệ từ|Chỉ danh từ riêng`,
    noiqua: `“Mồ hôi thánh thót như mưa ruộng cày” có biện pháp gì?|So sánh và nói quá|Nói giảm|Hoán dụ|Chơi chữ
      “Bác Dương thôi đã thôi rồi” dùng biện pháp gì?|Nói giảm nói tránh|Nói quá|Liệt kê|Điệp ngữ
      Thành ngữ nào dùng nói quá?|Nghĩ nát óc|Ăn ở hiền lành|Lá rụng về cội|Uống nước nhớ nguồn
      Thành ngữ là gì?|Cụm từ cố định, có nghĩa bóng|Câu đầy đủ đúc kết kinh nghiệm|Bài thơ ngắn|Tên riêng
      “Đẽo cày giữa đường” chỉ điều gì?|Làm việc không có chính kiến|Làm mộc giỏi|Đi đường xa|Cày ruộng chăm chỉ`,
    lienket: `Mạch lạc trong văn bản là gì?|Các phần, câu cùng hướng về một chủ đề theo trình tự hợp lí|Mỗi câu nói về một chủ đề khác nhau để đoạn văn phong phú|Các câu có độ dài bằng nhau và cùng bắt đầu bằng một từ|Viết hoa đúng
      “Trời mưa to. Vì thế, trận bóng hoãn.” dùng phép liên kết nào?|Phép nối|Phép lặp|Phép thế|Phép liên tưởng
      “Lan rất chăm. Bạn ấy được khen.” dùng phép liên kết nào?|Phép thế|Phép nối|Phép lặp|Đảo ngữ
      Thuật ngữ là gì?|Từ ngữ biểu thị khái niệm khoa học, công nghệ|Từ ngữ chỉ dùng ở một địa phương|Từ ngữ có hai tiếng giống nhau về âm|Từ láy
      Từ nào là thuật ngữ?|quang hợp|xinh xắn|mẹ hiền|chạy nhảy
      Cước chú nằm ở đâu?|Cuối trang|Đầu nhan đề|Giữa dòng thơ|Ngoài bìa`,
    diaphuong: `“Má” (chỉ mẹ) là loại từ ngữ nào?|Từ ngữ địa phương|Biệt ngữ xã hội|Thuật ngữ|Từ Hán Việt
      “Trứng ngỗng” (điểm 0) trong lời học sinh là gì?|Biệt ngữ xã hội|Từ địa phương|Thuật ngữ|Từ tượng hình
      Biệt ngữ xã hội là từ ngữ thế nào?|Dùng trong một nhóm người nhất định|Dùng ở mọi nơi|Chỉ dùng trong khoa học|Chỉ dùng trong thơ cổ
      “Bắp” ở miền Nam là gì ở miền Bắc?|Ngô|Khoai|Sắn|Đậu
      Khi nào không nên dùng từ địa phương, biệt ngữ?|Trong văn bản hành chính, giao tiếp trang trọng|Khi nói chuyện thân mật cùng quê|Trong lời nhân vật truyện|Không bao giờ có
      “Heo” trong phương ngữ Nam Bộ là con gì?|Lợn|Bò|Chó|Dê
      Từ địa phương trong tác phẩm văn học có tác dụng gì?|Tạo màu sắc vùng miền cho lời văn|Làm sai chính tả|Thay cho dấu câu|Giấu nội dung`,
    tuonghinh: `Từ nào là từ tượng thanh?|róc rách|lom khom|lênh khênh|mấp mô
      Từ nào là từ tượng hình?|lom khom|rì rào|ào ào|leng keng
      “Lom khom dưới núi, tiều vài chú” dùng biện pháp gì?|Đảo ngữ|Nói quá|Hoán dụ|Chơi chữ
      Đảo ngữ có tác dụng gì?|Nhấn mạnh, làm câu giàu hình ảnh|Làm câu sai ngữ pháp|Bỏ chủ ngữ|Giải nghĩa từ
      Từ tượng hình là từ thế nào?|Gợi tả hình dáng, vẻ, trạng thái|Mô phỏng âm thanh|Chỉ số lượng|Nối các vế
      “Lao xao” gợi tả điều gì?|Âm thanh|Màu sắc|Kích thước|Mùi vị
      Câu nào dùng đảo ngữ?|Rực rỡ đầu cành những đóa hoa.|Những đóa hoa rực rỡ đầu cành.|Hoa nở trên cành.|Em ngắm hoa.`,
    doanvan: `Đoạn văn diễn dịch có câu chủ đề ở đâu?|Đầu đoạn|Cuối đoạn|Giữa đoạn|Không có
      Đoạn văn quy nạp có câu chủ đề ở đâu?|Cuối đoạn|Đầu đoạn|Không có|Ngoài đoạn
      Đoạn văn song song là đoạn thế nào?|Các câu ngang hàng, không có câu chủ đề|Câu chủ đề đặt ở đầu và ở cuối đoạn|Câu cuối cùng khái quát ý cả đoạn|Chỉ một câu
      Đoạn văn phối hợp có câu chủ đề ở đâu?|Cả đầu và cuối đoạn|Chỉ giữa đoạn|Không có|Ở đoạn khác
      Câu chủ đề của đoạn văn có vai trò gì?|Nêu ý chính của cả đoạn|Trang trí|Kể một ví dụ nhỏ|Chuyển sang chuyện khác
      Đoạn mở bằng ý khái quát rồi nêu dẫn chứng là kiểu gì?|Diễn dịch|Quy nạp|Song song|Đối thoại
      Đoạn nêu các dẫn chứng rồi mới chốt ý là kiểu gì?|Quy nạp|Diễn dịch|Song song|Độc thoại`,
    sacthai: `Từ Hán Việt “phu nhân” so với “vợ” có sắc thái gì?|Trang trọng|Suồng sã|Mỉa mai|Thô tục
      “Hi sinh” so với “chết” thể hiện sắc thái gì?|Trân trọng, kính phục|Coi thường|Hài hước|Trung tính hoàn toàn
      Tiếng “gia” trong “gia đình” nghĩa là gì?|Nhà|Thêm|Giá cả|Già
      “Thiên” trong “thiên lí mã” nghĩa là gì?|Nghìn|Trời|Dời|Lệch
      Từ nào có sắc thái mỉa mai, chê?|nịnh bợ|chăm chỉ|hiền hậu|thông minh
      Từ “nhi đồng” so với “trẻ con” có sắc thái gì?|Trang trọng hơn|Suồng sã hơn|Mỉa mai|Khinh thường
      Trong câu văn trang trọng, nên thay “đàn bà” bằng từ nào?|phụ nữ|mụ|con mẹ|bà ta`,
    hamngon: `Nghĩa hàm ẩn là gì?|Ý người nói muốn gửi gắm nhưng không nói trực tiếp|Nghĩa được ghi rõ trong từ điển tiếng Việt|Nghĩa thể hiện trực tiếp qua từng từ ngữ|Dấu câu
      “Trời này mà không mang áo mưa à?” hàm ý gì?|Nên mang áo mưa|Khen trời đẹp|Hỏi giá áo|Cấm ra ngoài
      Câu hỏi tu từ là câu hỏi thế nào?|Hỏi để khẳng định, bộc lộ cảm xúc, không cần trả lời|Hỏi về điều chưa biết, cần người nghe trả lời ngay|Hỏi để kiểm tra kiến thức của người đối diện|Bắt buộc phải đáp
      Câu nào là câu hỏi tu từ?|Ai lại nỡ quên công cha mẹ?|Bạn mấy tuổi?|Nhà bạn ở đâu?|Mấy giờ rồi?
      Nghĩa tường minh là gì?|Phần được nói trực tiếp bằng từ ngữ trong câu|Phần người nghe phải tự suy ra từ hoàn cảnh|Ý mỉa mai được giấu trong câu nói|Dấu câu
      “Muộn rồi đấy!” nói khi bạn còn xem ti vi có hàm ý gì?|Nhắc bạn đi ngủ|Khen ti vi hay|Hỏi giờ|Mời xem tiếp
      Muốn hiểu nghĩa hàm ẩn, cần dựa vào đâu?|Ngữ cảnh giao tiếp|Số tiếng trong câu|Kiểu chữ|Thứ tự bảng chữ cái`,
    troTu: `Trợ từ trong câu “Chính bạn ấy đã giúp tôi.” là từ nào?|Chính|bạn|đã|giúp
      Thán từ trong câu “Ôi, hoa nở rồi!” là từ nào?|Ôi|hoa|nở|rồi
      Thán từ dùng để làm gì?|Bộc lộ cảm xúc hoặc gọi đáp|Nối hai câu|Chỉ số lượng|Gọi tên sự vật
      Câu nào có trợ từ “những”?|Nó ăn những ba bát cơm.|Những bông hoa đã nở.|Em thăm những người bạn.|Có những ngày mưa.
      Câu nào có thán từ gọi đáp?|Vâng, em hiểu rồi ạ.|Em hiểu bài.|Hôm nay trời mưa.|Bạn Lan học giỏi.`,
    bietlap: `Thành phần tình thái trong câu “Có lẽ, trời sắp mưa.” là gì?|Có lẽ|trời|sắp mưa|mưa
      “Ôi, mùa thu đẹp quá!” – “Ôi” là thành phần gì?|Cảm thán|Tình thái|Gọi đáp|Phụ chú
      “Lan – lớp trưởng lớp em – hát rất hay.” phần giữa hai gạch là gì?|Phụ chú|Cảm thán|Gọi đáp|Trạng ngữ
      “Này, bạn đi đâu đấy?” – “Này” là thành phần gì?|Gọi đáp|Phụ chú|Tình thái|Chủ ngữ
      Thành phần biệt lập có đặc điểm gì?|Không tham gia diễn đạt nghĩa sự việc của câu|Luôn làm chủ ngữ hoặc vị ngữ trong câu|Luôn đứng ở cuối câu và có dấu chấm than|Bắt buộc phải có`,
    phudinh: `Câu phủ định thường chứa từ nào?|không, chưa, chẳng|hãy, đừng, chớ|ôi, chao|ai, gì, nào
      Câu nào là câu phủ định?|Em chưa làm xong bài.|Em làm xong bài rồi.|Em làm bài đi!|Em làm bài chưa?
      “Bạn ấy không phải là không giỏi.” có ý gì?|Khẳng định bạn ấy giỏi|Chê bạn ấy kém|Hỏi bạn ấy|Ra lệnh
      Câu cầu khiến dùng để làm gì?|Ra lệnh, yêu cầu, đề nghị|Kể sự việc|Bộc lộ cảm xúc là chính|Hỏi
      Câu cảm thán thường kết thúc bằng dấu gì?|Dấu chấm than|Dấu chấm hỏi|Dấu phẩy|Dấu hai chấm
      Câu “Đâu có chuyện đó!” dùng để làm gì?|Phủ định, bác bỏ|Ra lệnh|Cảm ơn|Chào hỏi`,
    dientich: `Điển tích, điển cố là gì?|Câu chuyện, sự việc xưa được dẫn lại ngắn gọn để gửi ý|Từ ngữ mới được tạo ra để gọi tên các sự vật hiện đại|Câu nói ngắn, có vần, đúc kết kinh nghiệm của nhân dân|Từ mượn tiếng Anh
      Dùng điển cố trong thơ văn có tác dụng gì?|Lời ít ý nhiều, trang nhã|Làm câu dễ hiểu với mọi người|Gây cười|Thay dấu câu
      Cụm “sân Lai” gợi điều gì?|Lòng hiếu thảo với cha mẹ|Cảnh mua bán|Sự giàu sang|Chiến trận
      Chữ Nôm là gì?|Chữ ghi tiếng Việt, tạo trên cơ sở chữ Hán|Chữ dùng chữ cái Latinh để ghi tiếng Việt|Chữ do người Trung Quốc dùng để viết văn|Chữ của người Pháp
      Điển tích “Ngưu Lang – Chức Nữ” gợi điều gì?|Tình yêu đôi lứa bị chia cách|Tình bạn gắn bó từ thuở nhỏ|Lòng biết ơn với cha mẹ|Nghề buôn
      Muốn hiểu điển cố, người đọc nên làm gì?|Đọc chú thích, tìm hiểu câu chuyện gốc|Bỏ qua câu có điển cố khi đọc|Đoán nghĩa dựa vào số chữ trong câu|Đổi từ khác
      Cụm “chín chữ cù lao” nói về điều gì?|Công ơn nuôi dưỡng của cha mẹ|Công lao đánh giặc|Lời thầy dạy|Tình bạn`,
    choichu: `“Bà già đi chợ Cầu Đông, xem bói một quẻ lấy chồng lợi chăng” chơi chữ ở từ nào?|lợi|chợ|bói|chồng
      Chơi chữ dựa vào đâu?|Đặc sắc về âm, về nghĩa của từ|Số lượng tiếng trong câu văn|Trật tự các câu trong đoạn|Hình vẽ
      Điệp vần là gì?|Lặp lại phần vần để tạo nhạc điệu|Lặp cả câu|Đảo trật tự câu|Bỏ thanh điệu
      “Sương nương theo trăng ngừng lưng trời” giàu nhạc điệu chủ yếu nhờ gì?|Nhiều thanh bằng và điệp vần|Nhiều thanh trắc|Dấu chấm than|Số từ
      Chơi chữ thường được dùng để làm gì?|Tạo sắc thái dí dỏm, hài hước, thú vị|Trình bày thông tin thật chính xác|Tăng tính trang trọng cho văn bản|Chỉ đường
      “Con cá đối bỏ trong cối đá” chơi chữ bằng cách nào?|Nói lái|Đồng nghĩa|Trái nghĩa|Dùng số từ
      Điệp thanh bằng liên tiếp thường gợi cảm giác gì?|Nhẹ nhàng, lâng lâng|Gấp gáp, dữ dội|Khô khan|Buồn cười`,
    dantt: `Lời dẫn trực tiếp được đặt trong dấu gì?|Dấu ngoặc kép|Dấu ngoặc đơn|Không dấu|Dấu chấm phẩy
      Câu nào dẫn gián tiếp?|Mẹ dặn rằng con phải mặc ấm.|Mẹ dặn: “Con mặc ấm nhé!”|“Con mặc ấm nhé!” – mẹ nói.|Mẹ bảo: “Đi đi.”
      Khi chuyển sang gián tiếp, cần làm gì?|Đổi ngôi xưng hô, bỏ ngoặc kép cho phù hợp|Giữ nguyên lời nói và thêm dấu hai chấm|Thêm dấu ngoặc kép và dấu chấm than|Viết thành thơ
      Câu rút gọn là câu thế nào?|Lược bỏ một thành phần mà ngữ cảnh đã rõ|Không bao giờ có vị ngữ|Câu có hai chủ ngữ|Câu sai
      Câu đặc biệt là câu thế nào?|Không cấu tạo theo mô hình chủ ngữ – vị ngữ|Lược bớt chủ ngữ vì ngữ cảnh đã rõ|Có hai cụm chủ ngữ – vị ngữ trở lên|Luôn là câu hỏi
      Lời dẫn gián tiếp có đặt trong ngoặc kép không?|Không|Luôn luôn|Chỉ khi là câu hỏi|Chỉ ở đầu đoạn
      “Ăn cơm chưa?” – “Chưa.” Câu “Chưa.” là loại câu gì?|Câu rút gọn|Câu ghép|Câu cảm thán|Câu cầu khiến
      “Mưa! Gió!” là loại câu gì?|Câu đặc biệt|Câu ghép|Câu hỏi|Câu phủ định`,
    hanviet: `Tiếng “hải” trong “hải đảo” nghĩa là gì?|Biển|Hại|Hai|Cỏ
      Tiếng “quốc” nghĩa là gì?|Nước|Cuốc|Quả|Quan
      “Đại” trong “đại diện” nghĩa là gì?|Thay|To|Đời|Đợi
      “Tử” trong “phụ tử” nghĩa là gì?|Con|Chết|Màu tím|Chữ
      Tên viết tắt “UNESCO” chỉ tổ chức nào?|Tổ chức Giáo dục, Khoa học và Văn hóa của Liên hợp quốc|Tổ chức Y tế và Chăm sóc sức khỏe của các nước trên thế giới|Tổ chức Lương thực và Nông nghiệp của Liên hợp quốc|Ngân hàng Thế giới
      “WHO” là viết tắt của tổ chức nào?|Tổ chức Y tế Thế giới|Quỹ Nhi đồng|Hiệp hội ASEAN|Tổ chức Thương mại`,
  };

  /* thứ tự bài Thực hành tiếng Việt trong từng chủ đề (xếp gần đúng) */
  const UNIT = {
    6: { 0: ['truyen', 'tudon,tutu'], 1: ['tho', 'tutu,tutu'], 2: ['truyen', 'cumtu,cumtu'], 3: ['tho', 'tudongam,tutu'], 4: ['ki', 'daucau,tutu'], 6: ['truyenthuyet', 'tudon,daucau'], 7: ['truyenthuyet', 'trangngu,cumtu'], 8: ['nghiluan', 'trangngu,trangngu'], 9: ['thongtin', 'tudongam,hanviet'], 10: ['nghiluan', 'tutu'] },
    7: { 0: ['truyen', 'trangngu,cumtu'], 1: ['tho', 'tutu,photu'], 2: ['truyen', 'photu,cumtu'], 3: ['tho', 'tudongam,tutu'], 4: ['ki', 'daucau,diaphuong'], 6: ['ngungon', 'noiqua,noiqua'], 7: ['vientuong', 'lienket,photu'], 8: ['nghiluan', 'lienket,lienket'], 9: ['thongtin', 'lienket,daucau'], 10: ['truyen', 'lienket'] },
    8: { 0: ['truyen', 'diaphuong,diaphuong'], 1: ['duongluat', 'tuonghinh,tuonghinh'], 2: ['nghiluan', 'doanvan,doanvan'], 3: ['duongluat', 'sacthai,sacthai'], 4: ['kich', 'hamngon,hamngon'], 6: ['truyen', 'troTu,troTu'], 7: ['tho', 'tutu,tuonghinh'], 8: ['nghiluan', 'bietlap'], 9: ['thongtin', 'phudinh,phudinh'] },
    9: { 0: ['truyenky', 'dientich,dientich'], 1: ['tho', 'choichu,choichu'], 2: ['truyenky', 'dientich,tutu'], 3: ['nghiluan', 'dantt,dantt'], 4: ['kich', 'hanviet,dantt'], 6: ['trinhtham', 'dantt,lienket'], 7: ['tho', 'tutu,choichu'], 8: ['nghiluan', 'hanviet,hanviet'], 9: ['ki', 'hanviet,bietlap'], 10: ['nghiluan', 'dantt'] },
  };

  /* ================= VIẾT – NÓI VÀ NGHE ================= */
  const WR = [
    [/trải nghiệm|kể lại một chuyến đi/i, `Bài văn kể lại trải nghiệm của em dùng ngôi kể nào?|Ngôi thứ nhất|Ngôi thứ hai|Ngôi thứ ba giấu mình|Không ngôi
      Mở bài văn kể trải nghiệm cần làm gì?|Giới thiệu trải nghiệm định kể|Liệt kê mọi bài đã học|Nêu kết luận của người khác|Chép thơ dài
      Thân bài kể theo trình tự nào là hợp lí?|Theo diễn biến thời gian của sự việc|Ngẫu nhiên|Theo bảng chữ cái|Từ cuối lên mà không báo
      Kết bài nên nêu điều gì?|Cảm xúc, ý nghĩa của trải nghiệm|Sự việc mới hoàn toàn|Số liệu|Mục lục`],
    [/cảm xúc|cảm nghĩ|biểu cảm/i, `Đoạn văn ghi lại cảm xúc về bài thơ cần nêu gì đầu tiên?|Tên bài thơ, tác giả và cảm nghĩ chung|Số khổ thơ, số dòng thơ và cách in|Bài học lịch sử có liên quan đến thơ|Tiểu sử người đọc
      Cảm xúc trong đoạn văn cần dựa vào đâu?|Từ ngữ, hình ảnh cụ thể của bài thơ|Lời đồn|Bìa sách|Sở thích ăn uống
      Văn biểu cảm chủ yếu nhằm làm gì?|Bộc lộ tình cảm, suy nghĩ của người viết|Cung cấp thông tin chính xác, khách quan|Hướng dẫn các bước làm một việc|Lập biên bản
      Khi viết đoạn văn, chữ đầu đoạn viết thế nào?|Viết hoa và lùi đầu dòng|Viết thường sát lề|Viết toàn chữ hoa|Không cần dấu chấm`],
    [/thơ lục bát|bốn chữ|tự do|tám chữ|Tập làm/i, `Trong thơ lục bát, tiếng cuối câu sáu vần với tiếng thứ mấy của câu tám?|Thứ sáu|Thứ nhất|Thứ hai|Thứ ba
      Để bài thơ giàu hình ảnh, nên dùng gì?|So sánh, nhân hóa, từ láy gợi tả|Số liệu, bảng biểu, thuật ngữ|Câu ghép dài, nhiều quan hệ từ|Từ viết tắt
      Thơ bốn chữ, năm chữ thường ngắt nhịp thế nào?|Nhịp ngắn, đều như 2/2, 3/2, 2/3|Không ngắt nhịp|Nhịp 7/7|Nhịp 6/8
      Thơ tám chữ mỗi dòng có mấy tiếng?|8|6|7|5`],
    [/tả cảnh sinh hoạt/i, `Bài văn tả cảnh sinh hoạt cần tả điều gì?|Không gian và hoạt động của con người|Chỉ tiểu sử tác giả|Công thức tính|Lời bài hát
      Trình tự tả hợp lí là gì?|Từ khái quát đến cụ thể, hoặc theo thời gian|Từ chi tiết nhỏ này nhảy sang chi tiết khác|Tả kết thúc trước rồi mới tả mở đầu|Chỉ tả kết thúc
      Yếu tố nào làm cảnh sinh động?|Từ gợi hình, gợi thanh và phép so sánh|Số liệu thống kê và bảng biểu rõ ràng|Lời bàn luận dài về ý nghĩa của cảnh|Chữ viết tắt`],
    [/truyền thuyết|cổ tích|ngụ ngôn|đóng vai|truyện kể sáng tạo|tưởng tượng/i, `Khi đóng vai nhân vật kể lại truyện, người kể xưng thế nào?|Xưng “tôi” hoặc “ta” phù hợp nhân vật|Xưng tên tác giả|Không xưng|Xưng “họ” cho mình
      Khi kể lại truyện, điều gì phải giữ?|Các sự việc chính và chủ đề|Từng chữ trong sách|Số trang|Tên nhà in
      Kể chuyện miệng hay hơn khi nào?|Có giọng điệu, cử chỉ phù hợp|Đọc thật nhanh|Quay lưng lại|Nói thật nhỏ`],
    [/thuyết minh|giải thích|thuật lại|quy tắc|luật lệ/i, `Văn thuyết minh yêu cầu thông tin thế nào?|Chính xác, khách quan|Bịa cho hấp dẫn|Toàn cảm xúc riêng|Mơ hồ
      Thuyết minh quy tắc trò chơi nên trình bày ra sao?|Theo từng bước, rõ điều được và không được làm|Kể lại một trận đấu mà em nhớ nhất từ trước đến nay|Nêu cảm xúc của em khi được chơi trò chơi đó|Chỉ nêu tên trò chơi
      Thuyết minh giải thích hiện tượng tự nhiên trả lời câu hỏi nào?|Vì sao hiện tượng xảy ra, xảy ra thế nào|Ai là người đầu tiên nhìn thấy hiện tượng đó|Em có cảm xúc gì khi ngắm hiện tượng đó|Ai thắng
      Sơ đồ, hình ảnh trong bài thuyết minh có tác dụng gì?|Giúp người đọc dễ hình dung|Thay hết chữ|Tạo vần|Giấu thông tin`],
    [/biên bản|tường trình|kiến nghị|phỏng vấn|quảng cáo/i, `Biên bản cần đảm bảo điều gì?|Ghi trung thực, đầy đủ diễn biến|Viết theo tưởng tượng|Bằng thơ|Không cần chữ kí
      Văn bản tường trình dùng để làm gì?|Trình bày lại sự việc đã xảy ra với người có thẩm quyền|Đề nghị người có thẩm quyền giải quyết một vấn đề chung|Ghi lại diễn biến và kết luận của một cuộc họp|Mời dự tiệc
      Văn bản kiến nghị cần nêu gì?|Vấn đề, lí do và đề xuất cụ thể|Cảm xúc, kỉ niệm và ước mơ của em|Diễn biến, kết thúc và bài học|Truyện ngắn
      Phần đầu văn bản hành chính thường có gì?|Quốc hiệu, tiêu ngữ, tên văn bản|Lời chào, lời hỏi thăm sức khỏe|Lời đề từ, tên tập truyện|Ảnh thần tượng`],
    [/phân tích|nhân vật|tác phẩm/i, `Bài phân tích tác phẩm văn học cần có gì?|Ý kiến về tác phẩm, lí lẽ và bằng chứng từ tác phẩm|Chỉ tóm tắt truyện|Chỉ chép thơ|Ý kiến không cần giải thích
      Phân tích nhân vật nên dựa vào đâu?|Ngoại hình, lời nói, hành động, suy nghĩ của nhân vật|Số lần nhân vật được nhắc tên trong tác phẩm|Ý kiến của bạn bè về cuốn sách đó|Giá sách
      Mở bài nghị luận văn học cần làm gì?|Giới thiệu tác phẩm, tác giả và ý kiến khái quát|Kết luận ngay rồi dừng|Kể chuyện riêng|Liệt kê từ khó
      Phân tích thơ cần chú ý gì?|Thể thơ, hình ảnh, biện pháp tu từ, cảm xúc|Số trang, khổ giấy, màu bìa, giá bán|Nhân vật, cốt truyện, ngôi kể, bối cảnh|Nơi bán sách`],
    [/tóm tắt|sơ đồ|giới thiệu|cuốn sách/i, `Tóm tắt văn bản cần đảm bảo điều gì?|Đúng nội dung chính, ngắn gọn|Thêm ý kiến riêng thật nhiều|Chép nguyên văn|Bỏ ý chính
      Sơ đồ tóm tắt giúp gì?|Thấy rõ các ý và quan hệ giữa chúng|Làm văn bản dài ra|Gieo vần|Đổi nội dung
      Giới thiệu một cuốn sách nên nêu gì?|Tên sách, tác giả, nội dung chính và điều đáng đọc|Kích thước, số trang, loại giấy và giá bán sách|Toàn bộ diễn biến câu chuyện từ đầu đến cuối|Tên cửa hàng`],
    [/ý kiến|vấn đề|thảo luận|nghị luận|trao đổi|chia sẻ|suy nghĩ/i, `Khi trình bày ý kiến, điều gì quan trọng nhất?|Ý kiến rõ ràng, có lí lẽ và bằng chứng|Giọng nói to và nói thật lâu|Nhiều từ hoa mĩ, câu văn dài|Chê người nghe
      Khi không đồng ý với bạn, nên làm gì?|Tôn trọng, nêu lí do của mình nhẹ nhàng|Nói to hơn để bạn phải nghe theo|Im lặng rồi nói xấu sau lưng bạn|Bỏ đi
      Bài nghị luận phản đối cần làm gì?|Nêu ý kiến không tán thành và chứng minh vì sao|Trình bày cả hai phía mà không nêu ý kiến của mình|Chê trách những người có suy nghĩ khác mình|Tả cảnh
      Người nghe tốt là người thế nào?|Chăm chú, ghi ý chính và hỏi lại lịch sự|Gật đầu liên tục dù không hiểu gì|Ngắt lời ngay khi có ý khác mình|Ngắt lời liên tục`],
  ];

  const COMMON = L(`
    Bước đầu tiên trước khi viết bài là gì?|Xác định đề tài, mục đích và người đọc|Viết ngay phần kết bài cho kịp giờ|Tìm một bài văn mẫu để chép theo|Chép bài mẫu
    Lập dàn ý giúp ích gì?|Sắp xếp ý mạch lạc, không bỏ sót|Làm bài ngắn lại bằng cách bỏ ý chính|Thay cho bài viết|Trang trí vở
    Bài văn thường gồm mấy phần?|Ba phần: mở bài, thân bài, kết bài|Hai phần: phần đầu và phần cuối|Bốn phần: đề, thực, luận, kết|Không cần chia
    Viết xong, em nên làm gì?|Đọc lại, sửa ý và lỗi chính tả, dùng từ|Nộp ngay không đọc|Xóa mở bài|Thêm chữ cho dài
    Mỗi đoạn trong thân bài nên thế nào?|Tập trung vào một ý chính|Gộp mọi ý|Không liên quan đề|Chỉ một từ
    Khi dùng ý hoặc câu của người khác, cần làm gì?|Ghi rõ nguồn, đặt trong ngoặc kép nếu trích nguyên văn|Đổi vài từ ngữ rồi coi như ý kiến của chính mình|Chép lại nguyên văn, không cần báo cho người đọc biết|Không cần làm gì`);

  /* ================= ĐỌC HIỂU (ngữ liệu tự viết) ================= */
  const P = (g, t, s) => ({ g, t, qs: L(s) });
  const PASS = [
    P('truyen', 'Trời sẩm tối, Hải mới phát hiện mình làm rơi chiếc ví của mẹ trên đường đi chợ. Cậu chạy ngược lại, mắt dán xuống từng viên gạch. Đến đầu ngõ, bà cụ bán nước gọi: “Có phải cháu tìm cái này không?”. Chiếc ví còn nguyên. Hải lúng túng rút tờ tiền định biếu, bà xua tay: “Cất đi, lần sau cẩn thận là bà vui rồi.”. Từ hôm ấy, ngày nào đi qua Hải cũng chào bà thật to.', `
      Sự việc chính của câu chuyện là gì?|Hải làm rơi ví và được bà cụ trả lại|Hải đi mua nước|Bà cụ làm mất tiền|Mẹ đi chợ về muộn
      Câu chuyện được kể theo ngôi nào?|Ngôi thứ ba|Ngôi thứ nhất|Ngôi thứ hai|Không xác định
      Chi tiết bà cụ từ chối tiền cho thấy bà là người thế nào?|Thật thà, nhân hậu|Kiêu kì|Giận Hải|Không cần tiền vì giàu
      Vì sao từ đó Hải luôn chào bà thật to?|Vì biết ơn và quý mến bà|Vì bà bị điếc|Vì mẹ bắt|Vì muốn mua nước`),
    P('tho', 'Mẹ đem nắng xuống đồng xa<br>Gánh về bóng mát cho nhà, cho con<br>Lưng gầy như dáng núi non<br>Che bao mưa gió, vẫn còn chở che.', `
      Đoạn thơ viết theo thể thơ nào?|Lục bát|Tự do|Năm chữ|Bảy chữ
      “Lưng gầy như dáng núi non” dùng biện pháp gì?|So sánh|Nhân hóa|Hoán dụ|Nói giảm
      Hình ảnh người mẹ hiện lên thế nào?|Vất vả, giàu hi sinh|Nhàn hạ|Nghiêm khắc|Vô tâm
      Cảm xúc của người viết là gì?|Yêu thương, biết ơn mẹ|Trách móc|Thờ ơ|Sợ hãi`),
    P('ngungon', 'Hai cái xô cùng được thả xuống giếng. Xô thứ nhất than: “Lần nào đầy rồi tôi cũng bị đổ hết.”. Xô thứ hai cười: “Còn tôi lần nào rỗng đi xuống, cũng được đầy đi lên.”.', `
      Hai cái xô làm cùng một việc nhưng khác nhau ở đâu?|Cách nhìn sự việc|Màu sắc|Kích thước|Chất liệu
      Xô thứ hai là kiểu người nào?|Lạc quan|Hay than vãn|Lười biếng|Tham lam
      Bài học rút ra là gì?|Cách nhìn tích cực giúp ta vui sống hơn|Không nên múc nước|Phải thay xô mới|Nên than phiền nhiều
      Truyện thuộc thể loại nào?|Ngụ ngôn|Truyền thuyết|Du kí|Truyện trinh thám`),
    P('nghiluan', 'Nhiều bạn cho rằng đọc sách chỉ để thi cử. Theo tôi, đó là cách nghĩ hẹp. Sách cho ta đi qua những miền đất chưa từng đặt chân, sống thử những cuộc đời khác mình. Một bạn đọc truyện về người khuyết tật có thể bớt vô tư khi trêu chọc bạn cùng lớp. Vì vậy, hãy đọc cả khi không có bài kiểm tra nào chờ phía trước.', `
      Vấn đề văn bản bàn đến là gì?|Ý nghĩa của việc đọc sách|Cách làm bài thi|Giá sách|Trêu chọc bạn bè là vui
      Ý kiến của người viết là gì?|Đọc sách không chỉ để thi cử|Chỉ đọc khi sắp thi|Không cần đọc|Sách chỉ để du lịch
      Ví dụ về bạn đọc truyện người khuyết tật đóng vai trò gì?|Bằng chứng|Luận đề|Nhan đề|Lời chào
      Cụm “Vì vậy” dùng để liên kết theo phép nào?|Phép nối|Phép lặp|Phép thế|Phép liên tưởng`),
    P('thongtin', '<b>Vì sao lá cây đổi màu?</b><br>Lá có màu xanh nhờ chất diệp lục. Khi trời lạnh và ngày ngắn lại, cây tạo ít diệp lục hơn, chất cũ dần phân hủy. Lúc đó, những sắc tố vàng và cam vốn có trong lá mới lộ ra. Ở một số loài, đường còn lại trong lá tạo thêm sắc đỏ.', `
      Mục đích chính của văn bản là gì?|Giải thích hiện tượng lá đổi màu|Kể chuyện về mùa thu|Bộc lộ nỗi buồn|Quảng cáo cây cảnh
      Chất làm lá có màu xanh là gì?|Diệp lục|Đường|Sắc tố cam|Nước mưa
      Thông tin được trình bày theo quan hệ nào?|Nguyên nhân – kết quả|Theo bảng chữ cái|So sánh hai nước|Theo thứ tự nhân vật
      Vì sao sắc vàng, cam lộ ra?|Vì diệp lục giảm đi|Vì cây được tưới nhiều|Vì trời nóng hơn|Vì lá mọc mới`),
    P('ki', 'Tôi đến chợ nổi khi trời còn mờ sương. Ghe xuồng chen nhau, mũi ghe nào cũng treo một thứ quả làm “biển hiệu”. Chị bán bún đưa tô qua mạn thuyền, khói bay thơm cả khúc sông. Tôi chợt hiểu vì sao người xa xứ nhớ mãi cái mùi ấy.', `
      Đoạn văn thuộc thể loại nào?|Kí (du kí)|Truyện cổ tích|Ngụ ngôn|Kịch
      “Biển hiệu” của các ghe là gì?|Quả treo ở mũi ghe|Bảng gỗ sơn chữ|Cờ đỏ|Đèn lồng
      Dấu ngoặc kép ở “biển hiệu” dùng để làm gì?|Đánh dấu từ được hiểu theo nghĩa đặc biệt|Dẫn lời chị bán bún|Ghi tên tác phẩm|Kết thúc câu
      Cái “tôi” trong đoạn bộc lộ điều gì?|Sự gắn bó, rung động trước cảnh sống miền sông nước|Sự khó chịu khi phải dậy sớm đi chợ trên sông|Nỗi lo lắng cho công việc buôn bán của bà con|Sự thờ ơ`),
    P('vientuong', 'Năm 2150, lớp của Na học dưới đáy biển. Qua cửa kính vòm, đàn cá phát sáng bơi ngang. Rô-bốt giám thị nhắc: “Mười phút nữa tàu đưa đón nổi lên, ai quên bình ô-xi phải ở lại.”. Na vội lục cặp, tim đập thình thịch.', `
      Vì sao đây là truyện viễn tưởng?|Vì kể điều tưởng tượng dựa trên khoa học, chưa có thật|Vì kể chuyện có thật đã xảy ra trong lịch sử|Vì có ông Bụt, bà Tiên dùng phép màu giúp Na|Vì viết bằng thơ
      Không gian câu chuyện là ở đâu?|Dưới đáy biển|Trên núi|Trong rừng|Trên sao Hỏa
      “Tim đập thình thịch” cho thấy Na thế nào?|Lo lắng|Vui sướng|Buồn ngủ|Tức giận
      Từ “thình thịch” là loại từ gì?|Từ tượng thanh|Từ tượng hình|Thuật ngữ|Từ địa phương`),
    P('kich', '<b>ÔNG BA</b> (<i>vuốt tấm áo mới, soi gương</i>): Bác thợ, áo này sao hoa lại chúc đầu xuống?<br><b>THỢ MAY</b>: Thưa ngài, người sang bây giờ ai cũng mặc thế ạ.<br><b>ÔNG BA</b> (<i>vội vàng</i>): Thế thì may thêm cho ta hai cái nữa, chúc đầu cả!', `
      Văn bản trên thuộc loại nào?|Hài kịch|Du kí|Thơ|Truyền thuyết
      Phần in nghiêng trong ngoặc là gì?|Chỉ dẫn sân khấu|Lời độc giả|Cước chú|Sa-pô
      Ông Ba đáng cười ở điểm nào?|Sính sang đến mức bị lừa mà vẫn vui|Quá keo kiệt|Quá chăm chỉ|Không thích áo mới
      Lời của thợ may nhằm mục đích gì?|Lợi dụng thói học đòi để che lỗi|Khuyên ông tiết kiệm|Xin nghỉ việc|Dạy may vá`),
  ];

  /* ================= GHÉP VÀO BÀI ================= */
  const rows = k => L(GEN[k] || GR[k]);
  const toQ = r => { const [q, c, ...w] = r; return Q((r.of ? `<small>📘 ${r.of}</small><br>` : '') + q, c, w, r.ex || `Đáp án đúng: ${c}.`); };
  /* câu hỏi về một văn bản: ghi rõ tên bài khi câu hỏi chưa nhắc tới (đề ôn tập trộn nhiều bài) */
  const NAME = {};
  const nameOf = k => { if (NAME[k]) return NAME[k]; const [g, key] = k.split(/:(.*)/); for (const T of topicsOf(+g, 'van')) for (const t of T.l) if (workOf(+g, t) === k && !/^Đọc hiểu/.test(t)) return NAME[k] = t.replace(/^Thực hành đọc: /, ''); return NAME[k] = key; };
  const ofWork = k => W[k].map(r => { if (r.of == null) r.of = r[0].toLowerCase().includes(k.slice(2).toLowerCase()) ? '' : nameOf(k); return r; });
  const passQ = list => () => { const p = pick(list), r = pick(p.qs); return Object.assign(toQ(r), { pass: p.t, ex: r.ex || 'Đọc lại ngữ liệu, tìm câu chữ làm căn cứ.' }); };
  const poolGen = (...pools) => { const all = pools.flat(); return () => toQ(pick(all)); };
  const mix = list => () => { let r = Math.random() * list.reduce((s, x) => s + x[0], 0); for (const [w, f] of list) { if ((r -= w) <= 0) return f(); } return list[0][1](); };
  const unitOf = (g, ci) => (UNIT[g] && UNIT[g][ci]) || null;
  const workOf = (g, title) => {
    const keys = Object.keys(W).filter(k => k.startsWith(g + ':') && title.toLowerCase().includes(k.slice(2).toLowerCase()));
    return keys.sort((a, b) => b.length - a.length)[0];
  };
  const genreByTitle = t => [[/truyền thuyết|cổ tích/i, 'truyenthuyet'], [/đường luật|trào phúng/i, 'duongluat'], [/truyền kì|Nôm/i, 'truyenky'], [/ngụ ngôn|tục ngữ/i, 'ngungon'], [/viễn tưởng/i, 'vientuong'], [/trinh thám/i, 'trinhtham'], [/kịch|truyện cười/i, 'kich'], [/du kí|hồi kí|tùy bút|tản văn/i, 'ki'], [/nghị luận/i, 'nghiluan'], [/thông tin/i, 'thongtin'], [/thơ/i, 'tho'], [/truyện|tiểu thuyết/i, 'truyen']].find(([re]) => re.test(t))?.[1];
  const tips = {};
  window.vanGenFor = (g, topic, title, li, ci) => {
    title = title || topic;
    const u = unitOf(g, ci), genre = u ? u[0] : null, grams = u ? u[1].split(',') : [];
    const set = (gen, lines, miss) => { tips[g + '|' + title] = [lines, miss]; return gen; };
    const sample3 = k => rows(k).slice(0, 3).map(r => `${r[0]} → ${r[1]}`);
    if (/Thực hành tiếng Việt/i.test(title)) {
      const idx = topicsOf(g, 'van')[ci].l.slice(0, Math.max(0, li)).filter(t => /Thực hành tiếng Việt/i.test(t)).length;
      const k = grams[idx] || grams[0] || 'tutu';
      return set(poolGen(rows(k)), sample3(k), 'Đọc lướt ví dụ mà không xét cả câu.');
    }
    if (/^Đọc hiểu Văn/i.test(title)) {
      const k = genreByTitle(title.replace(/^Đọc hiểu Văn \d+ phần/i, '')) || 'truyen';
      const own = /song thất/i.test(title) ? 'songthat' : /Nôm/i.test(title) ? 'nom' : /truyện cười/i.test(title) ? 'cuoi' : /trào phúng/i.test(title) ? 'traophung' : k, ps = PASS.filter(p => p.g === own);
      return set(mix([[1, passQ(ps.length ? ps : PASS)], [1, poolGen(rows(k))]]), sample3(k), 'Trả lời theo trí nhớ, không bám vào ngữ liệu.');
    }
    const wk = workOf(g, title);
    if (!wk) {
      const w = WR.find(([re]) => re.test(title));
      if (w && /^(Viết|Trình bày|Kể|Thảo luận|Chia sẻ|Tập làm|Tóm tắt|Trao đổi|Giải thích|Thực hành nói|Thực hành Viết|Từ ý tưởng|Giới thiệu)/i.test(title)) { const pool = L(w[1]); return set(mix([[3, poolGen(pool)], [2, poolGen(COMMON)]]), pool.slice(0, 3).map(r => `${r[0]} → ${r[1]}`), 'Viết hoặc nói mà chưa lập dàn ý.'); }
    }
    /* bài ôn tập, phiếu học tập, dự án đọc sách (không thuộc bài nào): lấy câu của cả học kì */
    if (!wk && !u) {
      const us = Object.keys(UNIT[g] || {}).map(Number).filter(i => ci > 5 ? i > 5 : i < 5), T = topicsOf(g, 'van');
      if (us.length) {
        const gs = [...new Set(us.map(i => UNIT[g][i][0]))], grs = [...new Set(us.flatMap(i => UNIT[g][i][1].split(',')))];
        const works = [...new Set(us.flatMap(i => (T[i] ? T[i].l : []).map(t => workOf(g, t)).filter(Boolean)))].map(ofWork);
        const ps = PASS.filter(p => gs.includes(p.g));
        return set(mix([[4, poolGen(...works, [])], [3, poolGen(...gs.map(rows))], [3, poolGen(...grs.map(rows))], [2, passQ(ps.length ? ps : PASS)]]), gs.slice(0, 3).map(x => rows(x)[0]).map(r => `${r[0]} → ${r[1]}`), 'Nhầm lẫn đặc điểm giữa các thể loại.');
      }
    }
    const k = (wk && WG[wk]) || genre || genreByTitle(title) || pick(['truyen', 'tho', 'nghiluan', 'thongtin']);
    const gr = grams.length ? poolGen(...grams.map(rows)) : poolGen(rows('tutu'));
    if (wk) return set(mix([[6, poolGen(ofWork(wk))], [3, poolGen(rows(k))], [1, gr]]), W[wk].slice(0, 3).map(r => `${r[0]} → ${r[1]}`), 'Nhầm tác giả, thể loại hoặc chi tiết giữa các văn bản.');
    const unitWorks = (topicsOf(g, 'van')[ci]?.l || []).filter(t => !/Thực hành tiếng Việt/i.test(t)).map(t => workOf(g, t)).filter(Boolean).map(ofWork);
    return set(mix([[unitWorks.length ? 4 : 0, unitWorks.length ? poolGen(...unitWorks) : gr], [3, poolGen(rows(k))], [2, gr], [PASS.some(p => p.g === k) ? 1 : 0, passQ(PASS.filter(p => p.g === k))]]), sample3(k), 'Nhầm lẫn đặc điểm giữa các thể loại.');
  };
  window.vanTipsFor = (g, title) => tips[g + '|' + title] || null;
  window.VAN_DATA = { W, WG, GEN, GR, PASS, WR, L, COMMON };
})();
