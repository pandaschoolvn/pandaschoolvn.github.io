/* PandaSchool – thẻ Trọng tâm Tiếng Anh lớp 1, 2, 4, 6–9 theo Unit (Global Success). Lớp 3, 5 nằm trong en35.js.
   Cú pháp dòng: lớp.unit | ý 1 ; ý 2 ; ý 3 ! chỗ hay nhầm.  Lớp 1–2: âm, từ lấy từ EN12.U, ở đây chỉ ghi mẫu câu.
   Nạp sau en35.js; nối vào EN35.tipsFor nên quiz.js và onthi.js dùng luôn. Kiểm tra: node tools/encheck.js . */
'use strict';
window.ENTIPS = (() => {
  const SMALL = `
1.1 | This is a ball. (Đây là quả bóng.) ! Âm /b/ của tiếng Anh bật hơi ở môi, không đọc thành “bờ” kéo dài.
1.2 | I have a car. (Tớ có một chiếc ô tô.) ! Chữ c trong cake, car đọc là /k/.
1.3 | This is my bag. (Đây là cái túi của tớ.) ! Trước apple dùng an: an apple.
1.4 | This is a dog. (Đây là con chó.) ! Đừng quên đọc âm cuối /g/ trong dog.
1.5 | I like milk. (Tớ thích sữa.) ! chips, fish, chicken đều có âm i ngắn, đọc nhanh gọn.
1.6 | It's a red pen. (Đó là cái bút màu đỏ.) ! Màu sắc đứng trước đồ vật: a red pen.
1.7 | Look at the garden. (Nhìn khu vườn kìa.) ! goat (con dê) khác với coat (áo khoác).
1.8 | Touch your hair. (Hãy chạm vào tóc của bạn.) ! Chữ h phải bật hơi: hat, hand.
1.9 | How many clocks? (Có mấy cái đồng hồ?) ! Từ hai cái trở lên thêm s: two clocks.
1.10 | That's a monkey. (Kia là con khỉ.) ! this = đây (ở gần), that = kia (ở xa).
1.11 | Look at the bus. (Nhìn xe buýt kìa.) ! Đọc rõ âm cuối /s/ trong bus.
1.12 | Look at the lake. (Nhìn cái hồ kìa.) ! l đọc cong lưỡi chạm răng trên, khác với n.
1.13 | She's having noodles. (Cô ấy đang ăn mì.) ! n và l khác nhau: noodles, lemon.
1.14 | I can see a tiger. (Tớ nhìn thấy con hổ.) ! Sau can, từ chỉ hành động giữ nguyên.
1.15 | Point to your face. (Hãy chỉ vào khuôn mặt của bạn.) ! foot là một bàn chân, feet là hai bàn chân.
1.16 | How many windows can you see? (Bạn nhìn thấy mấy cái cửa sổ?) ! Hỏi bao nhiêu thì đồ vật có s: windows.
2.1 | The popcorn is yummy. (Bỏng ngô ngon tuyệt.) ! Âm /p/ bật hơi, khác với /b/.
2.2 | Is she flying a kite? – Yes, she is. (Bạn ấy đang thả diều à? – Đúng vậy.) ! Hỏi bằng Is thì trả lời bằng is.
2.3 | Let's look at the sea! (Mình cùng ngắm biển nhé!) ! Sau Let's, từ chỉ hành động giữ nguyên.
2.4 | What can you see? – I can see a rainbow. (Bạn nhìn thấy gì? – Tớ thấy cầu vồng.) ! Âm r cong lưỡi, đừng đọc thành d.
2.5 | What's he doing? – He's answering a question. (Bạn ấy đang làm gì?) ! Đang làm thì thêm -ing.
2.6 | Is there a fox? – No, there isn't. (Có con cáo không? – Không có.) ! x trong box, fox đọc là /ks/.
2.7 | Pass me the jam, please. (Đưa giúp tớ lọ mứt.) ! Nhờ ai thì nhớ thêm please.
2.8 | Can you draw a van? – Yes, I can. (Bạn vẽ được xe tải nhỏ không?) ! v chạm răng trên vào môi dưới, khác với b.
2.9 | What do you want? – I want some yogurt. (Bạn muốn gì? – Tớ muốn sữa chua.) ! some dùng cho thứ không đếm từng cái.
2.10 | Do you like the zoo? – Yes, I do. (Bạn có thích sở thú không?) ! Hỏi bằng Do thì trả lời bằng do.
2.11 | They're driving cars. (Các bạn đang lái ô tô.) ! They đi với are, không đi với is.
2.12 | Where's the cake? – It's on the table. (Bánh ở đâu? – Ở trên bàn.) ! on = trên, in = trong.
2.13 | What number is it? – It's eleven. (Số mấy? – Số mười một.) ! thirteen là 13, thirty là 30.
2.14 | How old is your brother? – He's nineteen. (Anh bạn mấy tuổi?) ! brother là anh hoặc em trai, dùng he.
2.15 | Where are the shoes? – Over there. (Đôi giày ở đâu? – Ở đằng kia.) ! shoes, shorts có hai phần nên dùng are.
2.16 | Is he near the tent? – Yes, he is. (Bạn ấy ở gần cái lều à?) ! near = ở gần, không có to.`;
  const BIG = `
3.0 | Chữ cái: đánh vần tên mình bằng 26 chữ cái tiếng Anh. ; Số đếm: one, two, three … ten. ; Màu sắc: red, blue, green, yellow. ! Chữ A đọc là /eɪ/, chữ E đọc là /iː/, chữ I đọc là /aɪ/.
5.0 | Ôn giới thiệu bản thân: I'm + tên. I'm from + nơi. ; Hỏi sở thích: What do you like doing? – I like + V-ing. ; Hỏi khả năng: Can you …? – Yes, I can. / No, I can't. ! Sau can động từ giữ nguyên, sau like thêm -ing.
4.0 | Chào hỏi và giới thiệu: Hello. I'm + tên. ; Hỏi tuổi: How old are you? – I'm + số. ; Hỏi sở thích: What's your hobby? – I like + V-ing. ! Hỏi tuổi dùng How old, không dùng How many.
4.1 | Hỏi quê quán: Where are you from? – I'm from + tên nước. ; Hỏi về bạn khác: Where's he / she from? – He's / She's from … ; Tên nước viết hoa: America, Japan, Viet Nam. ! he, she đi với is; you, they đi với are.
4.2 | Hỏi giờ: What time is it? – It's seven fifteen. ; Hỏi giờ làm việc hằng ngày: What time do you get up? – I get up at six thirty. ; Trước giờ dùng at. ! At six o'clock, không nói in six o'clock.
4.3 | Hỏi thứ: What day is it today? – It's Monday. ; Hỏi hoạt động: What do you do on Mondays? – I study at school. ; Thứ trong tuần luôn viết hoa. ! Trước thứ dùng on: on Monday.
4.4 | Hỏi ngày sinh nhật: When's your birthday? – It's in May. ; Mời ăn uống: What do you want to eat / drink? – I want some grapes. ; Trước tháng dùng in. ! want to + động từ; want some + đồ ăn.
4.5 | Hỏi khả năng: Can you ride a horse? – Yes, I can. / No, I can't. ; Sau can động từ giữ nguyên. ; Nói hai ý trái nhau: I can swim, but I can't cook. ! He can swim, không nói He can swims.
4.6 | Hỏi trường ở đâu: Where's your school? – It's in the village. ; Hỏi số lượng: How many gardens are there at your school? ; Trả lời: There is one. / There are three. ! Một thì there is, từ hai trở lên thì there are.
4.7 | Hỏi môn học hôm nay: What subjects do you have today? – I have English and maths. ; Hỏi khi nào học: When do you have science? – I have it on Tuesdays. ! Trước thứ dùng on, không dùng in.
4.8 | Hỏi môn yêu thích: What's your favourite subject? – It's IT. ; Hỏi lí do: Why do you like music? – Because I want to be a singer. ; because = bởi vì. ! Hỏi Why thì trả lời bằng Because.
4.9 | Hỏi có phải tháng đó không: Is your sports day in April? – Yes, it is. / No, it isn't. ; Hỏi khi nào: When's your sports day? – It's in October. ! Trước tháng dùng in, trước ngày cụ thể dùng on.
4.10 | Hỏi đã ở đâu: Where were you last summer? – I was in Da Nang. ; Câu hỏi có / không: Were you on the beach last weekend? – Yes, I was. ; Chuyện đã qua dùng was / were. ! I, he, she, it đi với was; you, we, they đi với were.
4.11 | Hỏi nơi ở: Where do you live? – I live at 81 Tran Hung Dao Street. ; Hỏi đặc điểm: What's the street like? – It's a busy street. ! Có số nhà dùng at; chỉ có tên phố dùng in.
4.12 | Hỏi nghề: What does he do? – He's an actor. ; Hỏi nơi làm việc: Where does she work? – She works at a nursing home. ; Trước nghề có a / an. ! Sau does động từ không thêm s: Where does she work?
4.13 | Tả dáng người: What does he look like? – He's tall. ; Tả khuôn mặt, mái tóc: She has long hair. ; tall, short, slim đi với is; hair, eyes, face đi với has. ! Không nói She is long hair.
4.14 | Hỏi khi nào: When do you watch TV? – I watch TV in the evening. ; Hỏi về người khác: What does he do in the morning? – He cleans the floor. ; Buổi trong ngày: in the morning / afternoon / evening. ! he, she thì động từ thêm s / es: watches, does.
4.15 | Hỏi đi đâu cuối tuần: Where does he go on Saturdays? – He goes to the sports centre. ; Hỏi làm gì: What does she do on Sundays? – She does yoga. ! go → goes, do → does khi chủ ngữ là he, she.
4.16 | Hỏi thời tiết đã qua: What was the weather like last weekend? – It was sunny. ; Rủ đi chơi: Do you want to go to the water park? ; Đáp: Great! Let's go. / Sorry, I can't. ! last weekend đã qua nên dùng was, không dùng is.
4.17 | Hỏi biển báo: What does it say? – It says 'Stop'. ; Hỏi đường: How can I get to the station? ; Chỉ đường: Go straight. Turn left / right. ! turn round là quay lại, go straight là đi thẳng.
4.18 | Hỏi vị trí: Where's the bookshop? – It's opposite the gift shop. ; Hỏi giá: How much is the skirt? – It's 100,000 dong. ; near, behind, between, opposite chỉ vị trí. ! Hỏi giá dùng How much, không dùng How many.
4.19 | Hỏi con vật: What are these animals? – They're giraffes. ; Hỏi lí do thích: Why do you like peacocks? – Because they dance beautifully. ; Từ chỉ cách làm: quickly, loudly, beautifully. ! Hỏi these thì trả lời They're, không trả lời It's.
4.20 | Hỏi một bạn đang làm gì: What's he doing? – He's building a campfire. ; Hỏi nhiều bạn: What are they doing? – They're putting up a tent. ; Đang làm: am / is / are + V-ing. ! Không bỏ quên is / are trước V-ing.
6.1 | Hiện tại đơn: việc lặp lại hằng ngày, chủ ngữ he / she / it thì V thêm s / es. ; Trạng từ tần suất: always, usually, often, sometimes, never đứng trước động từ thường, sau be. ; Âm /ɑː/ (smart) và /ʌ/ (subject). ! Có don't / doesn't thì động từ về nguyên thể: She doesn't like.
6.2 | Sở hữu cách: tên người + 's (Nam's room). ; Giới từ chỉ nơi chốn: in, on, under, behind, between, next to, in front of. ; Đuôi -s đọc /s/ hoặc /z/. ! Danh từ số nhiều có s chỉ thêm dấu ’: my parents' room.
6.3 | Hiện tại tiếp diễn: am / is / are + V-ing cho việc đang xảy ra. ; Tả người: She has long black hair. He's friendly. ; Âm /b/ và /p/. ! Dấu hiệu now, at the moment, Look! dùng tiếp diễn, không dùng hiện tại đơn.
6.4 | So sánh hơn, tính từ ngắn: adj + -er + than (quieter than). ; Tính từ dài: more + adj + than. ; Bất quy tắc: good → better, bad → worse. ! Không dùng more cùng với -er: more bigger là sai.
6.5 | Danh từ đếm được có số nhiều; không đếm được (water, rice) thì không thêm s. ; must + V: phải; mustn't + V: không được. ; many + đếm được, much + không đếm được. ! mustn't là cấm, khác với don't have to là không cần.
6.6 | should / shouldn't + V: nên / không nên. ; some dùng trong câu khẳng định, any trong câu phủ định và câu hỏi. ; Âm /s/ và /ʃ/. ! Sau should động từ giữ nguyên: should go, không nói should to go.
6.7 | Từ để hỏi: What, Who, Where, When, Why, How often, How many. ; Liên từ: and (và), but (nhưng), so (nên). ; Âm /θ/ (thank) và /ð/ (this). ! so chỉ kết quả, because chỉ lí do.
6.8 | Quá khứ đơn: V-ed hoặc dạng bất quy tắc (go → went). ; Câu hỏi và phủ định: did / didn't + V nguyên thể. ; Câu mệnh lệnh: V … / Don't + V … ! Sau didn't không chia quá khứ: didn't went là sai.
6.9 | Tính từ sở hữu my, your, his, her, our, their + danh từ. ; Đại từ sở hữu mine, yours, his, hers, ours, theirs đứng một mình. ; Âm /əʊ/ và /aʊ/. ! This is my book. = This book is mine. Không nói mine book.
6.10 | Tương lai đơn: will / won't + V. ; might / might not + V: có thể, chưa chắc chắn. ; Dấu hiệu: tomorrow, next year, in the future. ! Sau will, might động từ giữ nguyên, không có to.
6.11 | Mạo từ: a / an khi nhắc lần đầu, the khi đã biết rõ. ; Câu điều kiện loại 1: If + hiện tại đơn, S + will + V. ; reduce, reuse, recycle: giảm, dùng lại, tái chế. ! Sau if không dùng will: If it rains, không nói If it will rain.
6.12 | So sánh nhất, tính từ ngắn: the + adj + -est (the fastest). ; Nhân đôi phụ âm: big → the biggest; đổi y: heavy → the heaviest. ; Bất quy tắc: good → the best, bad → the worst. ! Đừng quên the trước so sánh nhất.
7.1 | Hiện tại đơn: thói quen, sự thật. ; like / love / enjoy / hate + V-ing. ; Âm /ə/ (away) và /ɜː/ (bird). ! he, she, it thì V thêm s / es.
7.2 | Câu đơn: chủ ngữ + động từ (+ tân ngữ + trạng ngữ). ; Khuyên về sức khỏe: Eat more vegetables. Avoid junk food. ; Âm /f/ và /v/. ! Câu phải có động từ chính: She healthy là sai, phải là She is healthy.
7.3 | Quá khứ đơn: V-ed / bất quy tắc; did / didn't + V. ; Dấu hiệu: yesterday, last …, … ago, in 2020. ; Đuôi -ed: /ɪd/ sau t, d; /t/ sau âm vô thanh; còn lại /d/. ! wanted, needed đọc thêm một âm tiết, còn helped thì không.
7.4 | Giống: like, the same as; khác: different from. ; as + adj + as: bằng; not as + adj + as: không bằng. ; Âm /ʃ/ và /ʒ/. ! different đi với from; giữa as … as dùng tính từ nguyên dạng.
7.5 | some, a lot of, lots of dùng được với danh từ đếm được và không đếm được. ; How many + đếm được số nhiều, How much + không đếm được. ; Âm /ɒ/ và /ɔː/. ! any dùng trong câu phủ định, câu hỏi.
7.6 | Giới từ thời gian: at + giờ, on + ngày, in + tháng / năm. ; Giới từ nơi chốn: at + địa điểm, on + bề mặt, in + bên trong. ; Âm /tʃ/ và /dʒ/. ! on Monday morning, không nói in Monday morning.
7.7 | Khoảng cách: It is about 2 km from my house to school. Hỏi How far is it? ; should / shouldn't + V: khuyên nhủ. ; Âm /aɪ/ và /eɪ/. ! Nói khoảng cách bắt đầu bằng It, không dùng There.
7.8 | although / though + mệnh đề: mặc dù. ; however: tuy nhiên, có dấu phẩy phía sau. ; Âm /ɪə/ và /eə/. ! Đã có although thì không dùng thêm but.
7.9 | Câu hỏi Yes / No: Do / Does / Did / Is / Are … ? ; Trả lời ngắn: Yes, I did. / No, I didn't. ; Danh từ, tính từ hai âm tiết thường nhấn âm đầu; động từ thường nhấn âm sau. ! Trợ động từ trong câu trả lời phải giống câu hỏi.
7.10 | Hiện tại tiếp diễn: am / is / are + V-ing. ; Năng lượng tái tạo: solar, wind, hydro; không tái tạo: coal, oil, natural gas. ; Trọng âm từ ba âm tiết. ! like, know, want, need không dùng dạng tiếp diễn.
7.11 | Tương lai đơn: will / won't + V. ; Đại từ sở hữu: mine, yours, his, hers, ours, theirs. ; Nhấn mạnh từ mang nghĩa trong câu. ! Không nói mine car; đúng là my car hoặc mine.
7.12 | a / an: nhắc lần đầu, một trong nhiều; the: đã xác định, duy nhất. ; the + tên nước dạng số nhiều hoặc có Kingdom, States: the UK, the USA. ; Câu hỏi Yes / No lên giọng, câu hỏi Wh- xuống giọng. ! Không dùng the trước Australia, Canada, Viet Nam.
8.1 | like, love, enjoy, hate, prefer + V-ing; like, love, hate, prefer cũng dùng được to V. ; enjoy, fancy, dislike, detest chỉ + V-ing. ; Âm /ʊ/ và /uː/. ! enjoy to read là sai, đúng là enjoy reading.
8.2 | So sánh hơn của trạng từ: more + trạng từ đuôi -ly + than. ; Trạng từ ngắn: fast → faster, hard → harder; well → better. ; Âm /ə/ và /ɪ/. ! Bổ nghĩa cho động từ dùng trạng từ: works more carefully, không nói more careful.
8.3 | Câu đơn có một mệnh đề; câu ghép có hai mệnh đề độc lập. ; Nối câu ghép: for, and, but, or, so; hoặc however, therefore, otherwise. ; Âm /ʊə/ và /ɔɪ/. ! Trước however, therefore dùng dấu chấm phẩy, sau có dấu phẩy.
8.4 | Câu hỏi Yes / No và câu hỏi Wh-. ; Danh từ đếm được và không đếm được. ; Âm /k/ và /g/. ! people, houses đi với many; water, rice đi với much.
8.5 | Không dùng mạo từ khi nói chung về số nhiều hoặc danh từ không đếm được: Children like toys. ; Không dùng mạo từ trước bữa ăn, môn học, môn thể thao. ; Âm /n/ và /ŋ/. ! play football (không the), play the piano (có the).
8.6 | Tương lai đơn: will + V. ; Câu điều kiện loại 1: If + hiện tại đơn, S + will + V. ; Cụm phụ âm /br/ và /pr/. ! Mệnh đề if không dùng will.
8.7 | Mệnh đề thời gian: when, while, before, after, till / until, as soon as. ; Nói về tương lai: mệnh đề thời gian dùng hiện tại đơn, mệnh đề chính dùng will. ; Cụm /bl/ và /kl/. ! When he comes, I will call you; không nói When he will come.
8.8 | Trạng từ tần suất đứng trước động từ thường, sau be. ; Hiện tại đơn cho lịch trình tương lai: The shop opens at 9 a.m. tomorrow. ; Cụm /sp/ và /st/. ! Lịch tàu xe, giờ mở cửa dùng hiện tại đơn dù là chuyện ngày mai.
8.9 | Quá khứ tiếp diễn: was / were + V-ing. ; Việc đang diễn ra thì việc khác xen vào: quá khứ tiếp diễn + when + quá khứ đơn. ; Từ đuôi -al, -ous: trọng âm không đổi so với từ gốc. ! Việc xen vào dùng quá khứ đơn: I was reading when he came.
8.10 | Giới từ nơi chốn và thời gian: at, in, on, by, for … ; Đại từ sở hữu: mine, yours, his, hers, ours, theirs. ; Từ đuôi -ese, -ee: trọng âm rơi vào chính đuôi đó. ! by + mốc giờ: muộn nhất là lúc đó; for + khoảng thời gian.
8.11 | Câu tường thuật (câu kể): said (that) / told + người. ; Lùi thì: am / is → was, will → would, can → could. ; Đổi từ: now → then, tomorrow → the next day, here → there. ! say không đi liền với người: said to me, còn told me thì không có to.
8.12 | Tường thuật câu hỏi Wh-: asked + (người) + từ để hỏi + S + V lùi thì. ; Tường thuật câu hỏi Yes / No: asked + if / whether + S + V. ; Bỏ dấu hỏi chấm. ! Không đảo trợ động từ: asked where I lived, không nói asked where did I live.
9.1 | Từ để hỏi + to V: I don't know what to do. ; Cụm động từ: get on with, look around, hand down, take care of. ; Âm /æ/, /ɑː/ và /e/. ! what to do, không nói what to doing.
9.2 | So sánh kép: The + so sánh hơn …, the + so sánh hơn … (càng … càng …). ; Cụm động từ: get around, carry out, come down with, hang out with. ; Âm /aʊ/, /əʊ/ và /eə/. ! Cả hai vế đều có the.
9.3 | Câu điều kiện loại 1 với can, must, may, might, should: If + hiện tại đơn, S + modal + V. ; Lời khuyên về sức khỏe và cân bằng thời gian. ; Âm /h/ và /r/. ! Sau can, must, should động từ giữ nguyên, không có to.
9.4 | Quá khứ tiếp diễn: was / were + V-ing. ; Điều ước ở hiện tại: S + wish + S + V quá khứ đơn. ; Âm /m/ và /l/. ! Ước cho hiện tại dùng quá khứ: I wish I knew, không nói I wish I know.
9.5 | Hiện tại hoàn thành: have / has + V3 cho trải nghiệm. ; Dấu hiệu: ever, never, already, yet, just, since, for. ; Âm /j/ và /w/. ! Có thời điểm đã qua (yesterday, in 2020) thì dùng quá khứ đơn.
9.6 | Động từ + to V: want, decide, plan, promise, learn. ; Động từ + V-ing: enjoy, avoid, mind, finish, suggest. ! decide to go nhưng suggest going.
9.7 | Tường thuật câu hỏi Yes / No: asked + if / whether + S + V lùi thì. ; Đổi đại từ, thời gian, nơi chốn cho hợp. ! Không dùng that hay do / does trong câu tường thuật câu hỏi.
9.8 | Đại từ quan hệ: who (người), which (vật), whose (sở hữu). ; whose + danh từ: the girl whose brother is a guide. ; Loại hình du lịch: homestay, package holiday, food tourism. ! whose là “của người đó”, khác với who's = who is.
9.9 | Mệnh đề quan hệ xác định: cho biết đang nói về ai, cái gì; không có dấu phẩy. ; who / that cho người, which / that cho vật. ; Có thể bỏ đại từ khi nó là tân ngữ. ! Đã có who, which thì không nhắc lại he, it.
9.10 | Mệnh đề quan hệ không xác định: thêm thông tin, đặt giữa hai dấu phẩy. ; Dùng sau tên riêng hoặc danh từ đã rõ: Ha Long Bay, which is … ; Bỏ mệnh đề đi câu vẫn đủ nghĩa. ! Sau dấu phẩy không dùng that.
9.11 | suggest / recommend + V-ing: gợi ý cùng làm. ; suggest / advise / recommend (that) + S + (should) + V. ; Tả thiết bị: be used for + V-ing, be made of … ! suggested him to go là sai, đúng là suggested (that) he should go.
9.12 | Nhượng bộ: although, though, even though. ; Kết quả: so + adj + that … ; lí do: because, since. ; Nghề nghiệp: vocational course, career path, qualification. ! Đã dùng although thì bỏ but; đã dùng because thì bỏ so.`;
  const T = {};
  const add = (txt, f) => txt.trim().split('\n').forEach(l => { const [id, r] = l.split(' | '), i = r.lastIndexOf(' ! '); T[id] = f(id, r.slice(0, i).trim(), r.slice(i + 3).trim()); });
  add(BIG, (id, a, trap) => [a.split(' ; ').map(x => x.trim()), trap]);
  add(SMALL, (id, a, trap) => { const [g, u] = id.split('.'), [k, L] = EN12.U[g][u], P = L.filter(x => k.length === 1 ? x[0].includes(k) : x[0].includes(k)); return [[`Chữ <b>${k}</b>: ${P.slice(0, 3).map(x => x[0]).join(', ')}.`, `Từ mới: ${L.map(x => `${x[0]} (${x[1]})`).join(', ')}.`, `Câu mẫu: ${a}`], trap]; });
  const REV = { 4: [[1, 5], [6, 10], [11, 15], [16, 20]] };
  function unitsOf(g, title) {
    if (g <= 2) return EN12.unitsOf(g, title) || [];
    const m = /Unit (\d+)/i.exec(title), r = /Review (\d)/i.exec(title); if (m) return [+m[1]]; if (!r) return [];
    const [a, b] = REV[g] ? REV[g][r[1] - 1] || [1, 0] : [r[1] * 3 - 2, r[1] * 3]; return Array.from({ length: b - a + 1 }, (_, i) => a + i);
  }
  const old = EN35.tipsFor;
  EN35.tipsFor = (g, title) => { const t = old(g, title); if (t) return t; const L = unitsOf(g, title).map(u => T[g + '.' + u]).filter(Boolean); return !L.length ? null : L.length === 1 ? L[0] : [L.map(x => x[0][g <= 2 ? 2 : 0]), pick(L)[1]]; };
  return { T, unitsOf };
})();
