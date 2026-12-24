/* PandaSchool – câu Tiếng Anh lớp 3 và lớp 5 theo từng Unit (Global Success), kèm Trọng tâm của Unit. Câu tự soạn.
   Cú pháp: u lớp.unit
            w từ=nghĩa=hình|…                         từ vựng của Unit
            s câu có {đúng/sai/sai/sai} = nghĩa        một câu dùng để điền từ, nghe, dịch, xếp từ (s~ = không dùng xếp từ vì có nhiều cách xếp)
            d câu hỏi > đáp / sai / sai / sai          hỏi – đáp
            r đoạn đọc   ? câu hỏi > đúng / sai / sai / sai
            t ý trọng tâm   ! chỗ hay nhầm
   Nạp sau en5.js. Kiểm tra: node tools/encheck.js . [show 3.7] */
'use strict';
window.EN35 = (() => {
  const TEXT = `
u 3.1
w hello=xin chào=👋|hi=chào (thân mật)|goodbye=tạm biệt|bye=chào tạm biệt (thân mật)|fine=khoẻ|thank you=cảm ơn|how=như thế nào|I=tôi|you=bạn
s Hello. I'm {Ben/fine/bye/you}. = Xin chào. Mình là Ben.
s How {are/is/am/do} you? = Bạn có khoẻ không?
s I'm fine, {thank/thanks/hello/how} you. = Mình khoẻ, cảm ơn bạn.
s Hi, Ben. {I'm/You/My/It} Mai. = Chào Ben. Mình là Mai.
s {Goodbye/Hello/Fine/How}, Mai. See you tomorrow. = Tạm biệt Mai. Hẹn gặp bạn ngày mai.
s Nice to {meet/fine/are/you} you. = Rất vui được gặp bạn.
d Hello. I'm Lucy. > Hi, Lucy. I'm Nam. / Goodbye, Lucy. / I'm fine, thank you. / It's a pen.
d How are you? > Fine, thank you. / I'm Ben. / Hello, Ben. / I'm a boy.
d Goodbye, Minh. > Bye, Lucy. / Hello, Lucy. / I'm fine. / Nice to meet you.
d Nice to meet you, Mary. > Nice to meet you, too. / Fine, thank you. / Goodbye. / How are you?
r Hello. I'm Linh. I'm at school. This is my friend, Bill. Bill says, "Hi, Linh. How are you?" I say, "I'm fine, thank you."
? Who is Linh's friend? > Bill / Ben / Lucy / Mai
? Where is Linh? > At school / At home / At the zoo / In the park
? How is Linh? > She is fine. / She is sad. / She is Bill. / She is a teacher.
t Chào hỏi: Hello / Hi. I'm + tên.
t Hỏi thăm sức khoẻ: How are you? – Fine, thank you.
t Tạm biệt: Goodbye / Bye.
! How are you? hỏi sức khoẻ, không phải hỏi tên hay hỏi tuổi.
u 3.2
w name=tên|my=của tôi|your=của bạn|old=tuổi (già)|year=năm|six=số sáu=6️⃣|seven=số bảy=7️⃣|eight=số tám=8️⃣|nine=số chín=9️⃣|ten=số mười=🔟
s What's {your/you/are/I} name? = Tên bạn là gì?
s {My/I/You/Me} name's Nam. = Tên mình là Nam.
s How {old/name/fine/years} are you? = Bạn bao nhiêu tuổi?
s I'm eight {years/year/old/name} old. = Mình tám tuổi.
s My name's Lucy. I'm nine {years old/year old/old years/years}. = Tên mình là Lucy. Mình chín tuổi.
s {What's/How/Who/Where} your name? My name's Bill. = Tên bạn là gì? Tên mình là Bill.
d What's your name? > My name's Mary. / I'm eight years old. / I'm fine, thank you. / Your name's Mary.
d How old are you? > I'm seven years old. / I'm fine, thank you. / My name's Ben. / It's seven.
d My name's Ben. What's your name? > I'm Linh. / I'm ten. / I'm fine. / It's Ben.
d I'm eight years old. How old are you? > I'm eight, too. / I'm Minh, too. / Fine, thanks. / My name's eight.
r Hi. My name's Bill. I'm nine years old. This is Mai. She's eight years old. Mai's brother is Minh. He's ten.
? How old is Bill? > Nine / Eight / Ten / Seven
? Who is eight years old? > Mai / Bill / Minh / Ben
? Who is Minh? > Mai's brother / Bill's brother / Mai's friend / A teacher
t Hỏi tên: What's your name? – My name's + tên.
t Hỏi tuổi: How old are you? – I'm + số + years old.
! Hỏi tuổi dùng How old, trả lời dùng I'm, không dùng I have.
u 3.3
w friend=bạn bè=👫|teacher=giáo viên=👩‍🏫|this=đây, này|that=kia, đó|yes=đúng, vâng|no=không|Mr=thầy, ông|Ms=cô, chị
s {This/Is/What/He} is my friend Mary. = Đây là bạn Mary của mình.
s {That/Hi/It/How} is Mr Long. = Kia là thầy Long.
s {Is/Are/Am/Do} this Tony? = Đây có phải là Tony không?
s No, it {isn't/is/aren't/not}. It's Bill. = Không phải. Đó là Bill.
s Yes, {it/he's/I/that's} is. That's Ms Hoa. = Đúng rồi. Kia là cô Hoa.
s Ms Hoa is my {teacher/name/years/fine}. = Cô Hoa là cô giáo của mình.
d Is this Linh? > Yes, it is. / Yes, I am. / I'm fine. / Goodbye, Linh.
d Is that Mr Long? > No, it isn't. It's Mr Tam. / No, I'm not. I'm Tam. / Yes, it isn't. / It's a teacher's book.
d This is my friend, Ben. > Hello, Ben. / Goodbye, friend. / Yes, I am. / I'm eight.
d Is that your teacher? > Yes, it is. It's Ms Hoa. / Yes, I'm a teacher. / No, it is. / She's eight.
r Look! This is my friend Nam. He's eight years old. That is Lucy. She's my friend, too. And that is our teacher, Ms Hoa.
? Who is eight years old? > Nam / Lucy / Ms Hoa / Mr Long
? Who is Ms Hoa? > A teacher / A pupil / Nam's sister / Lucy's mother
? Is Lucy a friend? > Yes, she is. / No, she isn't. / She's a teacher. / She's Nam.
t Giới thiệu người ở gần: This is … ; ở xa: That is …
t Hỏi lại: Is this / that …? – Yes, it is. / No, it isn't.
! This chỉ người ở gần, that chỉ người ở xa. Yes đi với it is, No đi với it isn't.
u 3.4
w ear=tai=👂|eye=mắt=👁️|nose=mũi=👃|mouth=miệng=👄|hand=bàn tay=✋|hair=tóc|face=khuôn mặt|touch=chạm vào|open=mở
s What's {this/these/are/they}? It's a nose. = Đây là gì? Đây là cái mũi.
s It's {an/a/two/is} ear. = Đây là cái tai.
s {Touch/Touches/Is/What} your hair! = Hãy chạm vào tóc của bạn!
s Open your {mouth/ear/hair/nose}! = Hãy há miệng ra!
s This is {my/I/an/me} face. = Đây là khuôn mặt của mình.
s It's {a/an/two/are} hand. = Đây là bàn tay.
d What's this? > It's an eye. / They're eyes. / I'm eight. / Yes, it is.
d Is this your nose? > Yes, it is. / Yes, I am. / It's an ear. / Touch your nose!
d You see with your … > eyes / ears / hair / mouth
d You hear with your … > ears / eyes / nose / hands
r This is my picture. This is a face. It has two eyes, a nose and a mouth. The hair is brown. The mouth is big. It's my friend Bill!
? What colour is the hair? > Brown / Black / Red / Yellow
? What is big? > The mouth / The nose / The hair / The hand
? Who is in the picture? > Bill / Ben / Mary / The teacher
t Hỏi đồ vật, bộ phận: What's this? – It's a / an …
t Ra lệnh: Touch your …! Open your …!
! Trước ear, eye dùng an, không dùng a.
u 3.5
w swimming=bơi lội=🏊|singing=ca hát=🎤|dancing=nhảy múa=💃|drawing=vẽ (bút chì)=✏️|painting=tô, vẽ màu=🎨|cooking=nấu ăn=🍳|running=chạy bộ=🏃|walking=đi bộ=🚶|hobby=sở thích
s What's your {hobby/hobbies/name's/like}? = Sở thích của bạn là gì?
s I like {swimming/swim/swims/swam}. = Mình thích bơi lội.
s It's {dancing/dance/danced/dances}. = Đó là nhảy múa.
s My hobby {is/are/am/like} cooking. = Sở thích của mình là nấu ăn.
s I {like/likes/am/is} drawing. = Mình thích vẽ.
s~ I like singing {and/but not/or/is} dancing. I like both. = Mình thích hát và nhảy. Mình thích cả hai.
d What's your hobby? > It's painting. / I'm painting my name. / It's a pen. / I'm eight.
d Do you like running? > Yes, I do. / Yes, I am. / Yes, it is. / I'm a runner's friend.
d I like cooking. And you? > I like walking. / I'm fine. / It's a cook. / Yes, you do.
d I like singing. What about you? > I like singing, too. / I'm Linh, too. / It's a song. / No, you aren't.
r I'm Mary. My hobby is drawing. I draw every day. My friend Nam likes running. He runs in the park. Lucy likes cooking with her mother.
? What's Mary's hobby? > Drawing / Running / Cooking / Singing
? Where does Nam run? > In the park / At school / At home / In the classroom
? Who likes cooking? > Lucy / Mary / Nam / Bill
t Hỏi sở thích: What's your hobby? – It's / I like + V-ing.
t Thêm -ing: swim → swimming, run → running, dance → dancing.
! Sau like, động từ thêm -ing: I like swimming, không viết I like swim.
u 3.6
w school=trường học=🏫|classroom=lớp học|library=thư viện=📚|gym=phòng thể dục=🏋️|playground=sân chơi=🛝|music room=phòng âm nhạc=🎵|art room=phòng mĩ thuật=🎨|computer room=phòng máy tính=💻
s Is this {our/we/us/you} school? = Đây có phải trường của chúng mình không?
s This is {our/we/us/are} classroom. = Đây là lớp học của chúng mình.
s {Let's/Let/Lets us/Is} go to the library. = Chúng mình đến thư viện đi.
s OK, let's {go/goes/going/to}. = Được, đi thôi.
s Is that the {gym/swim/sing/eye}? Yes, it is. = Kia có phải phòng thể dục không? Đúng rồi.
s Let's go {to/for/at/of} the playground. = Chúng mình ra sân chơi đi.
d Is this our music room? > No, it isn't. / No, I'm not. / Yes, we are. / Let's sing.
d Let's go to the computer room. > OK, let's go. / Yes, it is. / It's a computer. / No, it isn't.
d Where do you read books at school? > In the library / In the gym / On the playground / In the music room
d Is that our art room? > Yes, it is. / Yes, I do. / Yes, we go. / It's painting.
r This is our school. It's big. This is the library. I like reading here. That is the gym. Ben likes the gym. The playground is new. Let's go to the playground!
? Is the school small? > No, it's big. / Yes, it's small. / It's old. / It's a gym.
? Where does the writer like reading? > In the library / In the gym / On the playground / In the art room
? What is new? > The playground / The library / The gym / The music room
t Hỏi phòng ở trường: Is this / that our …? – Yes, it is. / No, it isn't.
t Rủ bạn: Let's go to the … – OK, let's go.
! Sau Let's dùng động từ nguyên mẫu: Let's go, không viết Let's going.
u 3.7
w stand up=đứng lên=🧍|sit down=ngồi xuống=🪑|come in=đi vào|go out=đi ra|open=mở ra|close=đóng, gấp lại|speak=nói=🗣️|write=viết=✍️|listen=lắng nghe=👂|please=làm ơn
s Stand {up/down/in/out}, please! = Mời các em đứng lên!
s Sit {down/up/out/on}, please! = Mời các em ngồi xuống!
s {May/Am/Do/Is} I come in? = Em xin phép vào lớp ạ?
s Yes, you {can/are/do/is}. = Được, em vào đi.
s No, you {can't/can/don't/aren't}. Please wait. = Không được. Em chờ nhé.
s {Open/Opens/Speak/Stand} your book, please! = Các em hãy mở sách ra!
s Don't {talk/talks/talking/to talk} in class! = Không nói chuyện trong lớp!
s May I go {out/up/down/on}? I want to go to the playground. = Em xin phép ra ngoài ạ? Em muốn ra sân chơi.
d May I go out? > Yes, you can. / Yes, I am. / Yes, it is. / I'm fine.
d May I open the book? > No, you can't. / No, it isn't. / No, I'm not. / It's a book.
d You are at the classroom door. What do you say? > May I come in? / May I go out? / Sit down, please! / Close your book!
d Close your book, please. > Yes, Ms Hoa. / Yes, it is. / It's a book. / I'm eight.
d The teacher says, "Sit down, please." What do you do? > I sit on my chair. / I stand up. / I go out. / I open the door.
r Ms Hoa comes into the classroom. The pupils stand up. "Good morning, class," she says. "Sit down, please. Open your books." Nam is late. He says, "May I come in?" "Yes, you can," says Ms Hoa.
? What do the pupils do first? > They stand up. / They sit down. / They go out. / They sing.
? Who is late? > Nam / Ms Hoa / Mai / Bill
? What does Nam say? > May I come in? / May I go out? / Sit down, please. / Open your books.
t Yêu cầu lịch sự: Stand up, please! Open your book, please!
t Xin phép: May I come in / go out? – Yes, you can. / No, you can't.
t Không cho làm: Don't + động từ.
! May I …? trả lời bằng can / can't, không trả lời Yes, I may.
u 3.8
w pen=bút mực=🖊️|pencil=bút chì=✏️|ruler=thước kẻ=📏|book=quyển sách=📖|notebook=quyển vở=📓|eraser=cục tẩy|pencil case=hộp bút|school bag=cặp sách=🎒
s I {have/has/am/is} a new school bag. = Mình có một chiếc cặp sách mới.
s Do you {have/has/having/are} a ruler? = Bạn có thước kẻ không?
s Yes, I {do/am/have/is}. = Có, mình có.
s No, I {don't/am not/isn't/haven't a}. = Không, mình không có.
s I have {an/a/two/some} eraser. = Mình có một cục tẩy.
s {Do/Are/Is/Am} you have a pencil case? = Bạn có hộp bút không?
d Do you have a pen? > Yes, I do. / Yes, I am. / Yes, it is. / It's a pen.
d Do you have an eraser? > No, I don't. / No, it isn't. / No, I'm not. / I'm an eraser.
d What do you have in your school bag? > I have two books. / It's a school bag. / Yes, I do. / I'm at school.
d You want to draw a straight line. You need a … > ruler / school bag / notebook / book
r This is my school bag. It's blue. I have three books, two notebooks and a pencil case. I have a pen and a pencil in my pencil case. I don't have a ruler.
? What colour is the school bag? > Blue / Red / Black / Green
? How many books are there? > Three / Two / One / Four
? What doesn't the writer have? > A ruler / A pen / A pencil / A notebook
t Nói mình có gì: I have a / an …
t Hỏi: Do you have a …? – Yes, I do. / No, I don't.
! I đi với have, không viết I has. Câu hỏi dùng Do, không dùng Are.
u 3.9
w red=màu đỏ=🔴|blue=màu xanh da trời=🔵|green=màu xanh lá cây=🟢|yellow=màu vàng=🟡|orange=màu cam=🟠|brown=màu nâu=🟤|black=màu đen=⚫|white=màu trắng=⚪
s What colour {is/are/am/do} it? = Nó màu gì?
s It's {red/reds/a red/colour}. = Nó màu đỏ.
s What colour {are/is/am/does} they? = Chúng màu gì?
s {They're/It's/He's/I'm} blue. They are my pens. = Chúng màu xanh da trời. Chúng là bút của mình.
s My school bag {is/are/am/have} black. = Cặp sách của mình màu đen.
s The pencils {are/is/am/has} yellow. = Những chiếc bút chì màu vàng.
d What colour is your pencil case? > It's green. / They're green. / Yes, it is. / It's a pencil case.
d What colour are the books? > They're red. / It's red. / They're books. / Yes, they are.
d Is your pen blue? > No, it isn't. It's black. / No, I'm not. / No, they aren't. / It's a pen.
d What colour is the sun in your picture? > It's yellow. / It's a sun. / They're yellow. / I like it.
r Look at my school things. The school bag is brown. The rulers are white. The pencil case is orange. I have three pencils. They are red, blue and green.
? What colour is the pencil case? > Orange / Brown / White / Red
? What things are white? > The rulers / The pencils / The books / The pens
? How many pencils are there? > Three / Two / Four / One
t Một vật: What colour is it? – It's …
t Nhiều vật: What colour are they? – They're …
! Một vật dùng is / it's, nhiều vật dùng are / they're.
u 3.10
w football=bóng đá=⚽|basketball=bóng rổ=🏀|volleyball=bóng chuyền=🏐|badminton=cầu lông=🏸|table tennis=bóng bàn=🏓|chess=cờ vua=♟️|word puzzle=trò chơi ô chữ=🧩|chat=trò chuyện=💬|break time=giờ ra chơi
s I {play/plays/playing/am play} football at break time. = Mình chơi bóng đá vào giờ ra chơi.
s What {do/are/is/does} you do at break time? = Bạn làm gì vào giờ ra chơi?
s I chat {with/to with/at/in} my friends. = Mình trò chuyện với các bạn.
s I play chess {at/in/on/to} break time. = Mình chơi cờ vua vào giờ ra chơi.
s I {do/plays/am/does} word puzzles with Mai. = Mình chơi ô chữ cùng Mai.
s They {play/plays/is playing/playing} table tennis. = Các bạn ấy chơi bóng bàn.
d What do you do at break time? > I play badminton. / It's break time. / I'm fine. / Yes, I do.
d Do you play volleyball? > Yes, I do. / Yes, I am. / Yes, it is. / It's a ball.
d I play basketball at break time. What about you? > I play chess. / It's a ball. / I'm in Class 3A. / Yes, please.
d Let's play table tennis. > OK. Let's play. / It's a table. / No, it isn't. / I'm nine.
r It's break time. The pupils are on the playground. Ben plays football with Nam. Mary plays badminton. Linh and Lucy don't play. They chat under a big tree.
? Who plays football? > Ben and Nam / Mary and Lucy / Linh and Lucy / Mary and Ben
? What does Mary play? > Badminton / Chess / Football / Basketball
? Where do Linh and Lucy chat? > Under a big tree / In the classroom / In the library / In the gym
t Hỏi giờ ra chơi: What do you do at break time? – I play …
t Dùng at break time; play + môn thể thao (không có the).
! Không thêm the trước tên môn thể thao: play football.
u 3.11
w father=bố=👨|mother=mẹ=👩|brother=anh, em trai=👦|sister=chị, em gái=👧|grandfather=ông=👴|grandmother=bà=👵|family=gia đình=👨‍👩‍👧‍👦|fifteen=mười lăm|twelve=mười hai|twenty=hai mươi
s {Who's/What's/How's/Where's} this? It's my brother. = Đây là ai? Đây là anh trai mình.
s How old is {she/her/he's/they}? She's fifteen years old. = Chị ấy bao nhiêu tuổi? Chị ấy mười lăm tuổi.
s This is my {sister/brother/father/grandfather}. She's twelve. = Đây là chị gái mình. Chị ấy mười hai tuổi.
s He{'s/ are/ am/ have} my father. = Đó là bố của mình.
s How old {is/are/am/does} your brother? = Anh trai của bạn bao nhiêu tuổi?
s My brother is twenty {years/year/old/age} old. = Anh trai mình hai mươi tuổi.
d Who's this? > It's my grandmother. / It's a photo. / She's fine. / It's my book.
d How old is your sister? > She's thirteen years old. / He's thirteen years old. / She's my sister. / I'm eight years old.
d Who's that? > It's my father. / That's a house. / He's forty. / Yes, it is.
d Is that your brother? > Yes, it is. / Yes, I am. / Yes, she is. / He's old your brother.
r This is a photo of my family. This is my father. He's forty years old. This is my mother. She's thirty-eight. My brother Quang is fifteen. And this is me. I'm eight.
? How old is the father? > Forty / Thirty-eight / Fifteen / Eight
? Who is Quang? > The writer's brother / The writer's father / The writer's friend / The writer's teacher
? How many people are there in the photo? > Four / Three / Five / Two
t Hỏi người trong ảnh: Who's this / that? – It's my …
t Hỏi tuổi người khác: How old is he / she? – He's / She's …
! Bố, ông, anh em trai dùng he; mẹ, bà, chị em gái dùng she.
u 3.12
w doctor=bác sĩ=👨‍⚕️|teacher=giáo viên=👩‍🏫|driver=lái xe=🚕|farmer=nông dân=👨‍🌾|cook=đầu bếp=👨‍🍳|singer=ca sĩ=🎤|nurse=y tá|worker=công nhân=👷|job=nghề nghiệp
s What's {his/he/him/he's} job? He's a driver. = Bố bạn ấy làm nghề gì? Bác ấy là lái xe.
s She's {a/an/the a/two} nurse. = Cô ấy là y tá.
s {Is/Are/Do/Has} she a teacher? = Cô ấy có phải giáo viên không?
s No, he {isn't/is/aren't/doesn't}. He's a cook. = Không. Chú ấy là đầu bếp.
s My mother {is/are/am/has} a farmer. = Mẹ mình là nông dân.
s What's {her/she/hers/she's} job? She's a singer. = Cô ấy làm nghề gì? Cô ấy là ca sĩ.
d What's his job? > He's a worker. / She's a worker. / He's thirty. / It's his job.
d What's your mother's job? > She's a doctor. / He's a doctor. / She's my mother. / She's fine.
d Is he a farmer? > No, he isn't. / No, she isn't. / No, I'm not. / He's a farm.
d Who works in a hospital? > A nurse / A singer / A farmer / A driver
r My name's Lucy. My father is a cook. He cooks very well. My mother is a teacher at my school. My aunt is a nurse. I like singing. I want to be a singer.
? What's the father's job? > He's a cook. / He's a teacher. / He's a driver. / He's a worker.
? Who is a teacher? > Lucy's mother / Lucy's aunt / Lucy's father / Lucy
? What does Lucy want to be? > A singer / A nurse / A cook / A teacher
t Hỏi nghề: What's his / her job? – He's / She's a …
t Hỏi lại: Is he / she a …? – Yes, he is. / No, she isn't.
! Trước tên nghề phải có a: She's a nurse, không viết She's nurse.
u 3.13
w house=ngôi nhà=🏠|living room=phòng khách=🛋️|bedroom=phòng ngủ=🛏️|kitchen=phòng bếp=🍳|bathroom=phòng tắm=🛁|table=cái bàn|chair=cái ghế=🪑|lamp=đèn bàn=💡|here=ở đây|there=ở đằng kia
s Where{'s/ are/ am/ do} the bathroom? = Phòng tắm ở đâu?
s It's {here/this/that/it}. = Nó ở đây.
s Where {are/is/am/does} the chairs? = Những cái ghế ở đâu?
s They're {in/on/at the/to} the kitchen. = Chúng ở trong bếp.
s The lamp is {on/in/into/to} the table. = Cái đèn ở trên bàn.
s The living room {is/are/am/has} big. = Phòng khách rộng.
d Where's the kitchen? > It's there. / They're there. / It's a kitchen. / Yes, it is.
d Where are the books? > They're on the table. / It's on the table. / They're books. / They're blue.
d Where's the table? > It's in the living room. / They're in the living room. / It's big. / It's a table.
d Where do you sleep? > In the bedroom / In the kitchen / In the bathroom / In the gym
r This is my house. The living room is here. The kitchen is there. My mother is in the kitchen. My bedroom is small. My books are on the table. My ball is under the bed.
? Where is the mother? > In the kitchen / In the living room / In the bedroom / In the bathroom
? Where are the books? > On the table / Under the bed / On the chair / In the kitchen
? What is under the bed? > The ball / The book / The lamp / The cat
t Hỏi vị trí một vật: Where's the …? – It's …
t Hỏi vị trí nhiều vật: Where are the …? – They're …
t in: ở trong; on: ở trên mặt.
! Đồ vật nằm trên mặt bàn dùng on, ở trong phòng dùng in.
u 3.14
w bed=giường ngủ=🛏️|desk=bàn học|door=cửa ra vào=🚪|window=cửa sổ=🪟|room=căn phòng|big=to, rộng|small=nhỏ|new=mới|old=cũ
s There{'s/ are/ am/ have} a desk in the room. = Có một cái bàn học trong phòng.
s There {are/is/am/has} two windows in the room. = Có hai cửa sổ trong phòng.
s The door is {big/a big/bigs/two big}. = Cánh cửa ra vào to.
s The windows {are/is/am/has} small. = Những cửa sổ nhỏ.
s There is {a/two/some/are} bed in my bedroom. = Có một cái giường trong phòng ngủ của mình.
s There are three {chairs/chair/a chair/chaires} in the room. = Có ba cái ghế trong phòng.
d What's in your bedroom? > There's a bed and a desk. / It's my bedroom. / I'm in bed. / Yes, there is.
d Is the desk old? > No, it's new. / No, they're new. / It's a desk. / No, he isn't.
d How many windows are there? > There are two. / There is two. / They are big. / It's a window.
d What's the opposite of "big"? > small / new / old / long
r This is my bedroom. It's small but nice. There's a bed, a desk and two chairs. The bed is new. The desk is old. There's one big window. I can see trees from my window.
? How many chairs are there? > Two / One / Three / Four
? What is old? > The desk / The bed / The window / The door
? What can the writer see from the window? > Trees / Cars / The sea / The school
t Có một: There's a … ; có nhiều: There are + số + danh từ thêm -s.
t Tả đồ vật: The + danh từ + is / are + big, small, new, old.
! There is đi với một vật, There are đi với từ hai vật trở lên.
u 3.15
w rice=cơm=🍚|bread=bánh mì=🍞|chicken=thịt gà=🍗|egg=trứng=🥚|fish=cá=🐟|meat=thịt=🥩|bean=hạt đậu=🫘|milk=sữa=🥛|juice=nước ép=🧃|water=nước=💧
s Would you {like/likes/liking/to} some milk? = Bạn có muốn uống sữa không?
s Yes, {please/thank/do/like}. = Có, cho mình xin.
s No, {thanks/please/like/do}. I'm full. = Không, cảm ơn. Mình no rồi.
s What {would/are/is/am} you like to eat? = Bạn muốn ăn gì?
s I'd like {some/a/an/two} rice and meat, please. = Cho mình cơm và thịt nhé.
s What would you like to {drink/eat/read/sing}? I'd like some juice. = Bạn muốn uống gì? Mình muốn uống nước ép.
d Would you like some fish? > No, thanks. / No, it isn't. / It's a fish. / No, I'm not.
d What would you like to eat? > I'd like some chicken. / I'd like some water. / Yes, please. / I like you.
d What would you like to drink? > I'd like some juice, please. / I'd like some bread, please. / No, thanks a lot. / It's juicy.
d Would you like some bread? > Yes, please. / Yes, it is. / Yes, I am. / It's bread.
r It's lunch time. Nam's family is at the dining table. There is some rice, some fish and some beans. Nam would like some fish. His sister would like some eggs. They drink water.
? What time is it? > Lunch time / Break time / Bedtime / Breakfast time
? What would Nam like? > Some fish / Some eggs / Some beans / Some meat
? What do they drink? > Water / Milk / Juice / Tea
t Mời: Would you like some …? – Yes, please. / No, thanks.
t Hỏi: What would you like to eat / drink? – I'd like some …
! Muốn thì nói Yes, please; từ chối thì nói No, thanks. Không trả lời Yes, thanks please.
u 3.16
w dog=con chó=🐕|cat=con mèo=🐈|bird=con chim=🐦|rabbit=con thỏ=🐇|goldfish=cá vàng=🐠|parrot=con vẹt=🦜|pet=thú cưng|many=nhiều|some=một vài
s Do you have {any/a/an/much} pets? = Bạn có nuôi con vật nào không?
s How {many/much/old/any} dogs do you have? = Bạn có mấy con chó?
s I have two {dogs/dog/a dog/doges}. = Mình có hai con chó.
s~ I have {some/a/an/any} goldfish. There are five. = Mình có vài con cá vàng. Có năm con.
s How many birds {do/are/is/does} you have? = Bạn có mấy con chim?
s I {don't/am not/isn't/doesn't} have any cats. = Mình không có con mèo nào.
d Do you have any pets? > Yes, I do. / Yes, I am. / Yes, it is. / They're pets.
d How many cats do you have? > I have three. / I'm three. / It's a cat. / Yes, I do.
d Do you have any rabbits? > No, I don't. / No, they aren't. / No, I'm not. / It's a rabbit.
d Which pet can fly? > A parrot / A dog / A rabbit / A goldfish
r Mai has many pets. She has one dog, two cats and four goldfish. The dog is brown. The cats are white. Mai doesn't have any birds. She likes her dog very much.
? How many goldfish does Mai have? > Four / Two / One / Three
? What colour are the cats? > White / Brown / Black / Yellow
? What pets doesn't Mai have? > Birds / Cats / Dogs / Goldfish
t Hỏi có thú cưng: Do you have any …? – Yes, I do. / No, I don't.
t Hỏi số lượng: How many + danh từ số nhiều + do you have? – I have …
! Sau How many, danh từ phải thêm -s: How many dogs.
u 3.17
w car=ô tô=🚗|bus=xe buýt=🚌|truck=xe tải=🚚|train=tàu hoả=🚂|plane=máy bay=✈️|ship=tàu thuỷ=🚢|kite=con diều=🪁|teddy bear=gấu bông=🧸|toy=đồ chơi
s She {has/have/is/are} a teddy bear. = Bạn ấy có một con gấu bông.
s They {have/has/is/are} some ships. = Các bạn ấy có vài chiếc tàu thuỷ.
s He has two {trucks/truck/a truck/truckes}. = Bạn ấy có hai chiếc xe tải.
s We {have/has/are/is} a kite. = Chúng mình có một con diều.
s My brother {has/have/are/am} a new car. = Em trai mình có một chiếc ô tô mới.
s They have {some/a/an/one} planes. = Các bạn ấy có vài chiếc máy bay.
d What toy does he have? > He has a train. / He have a train. / It's his toy. / He's a train.
d Does she have a kite? > Yes, she does. / Yes, she has kite. / Yes, she is. / Yes, I do.
d What do they have? > They have some buses. / She has some buses. / They are buses. / Yes, they do.
d Which toy flies in the sky? > A kite / A truck / A bus / A teddy bear
r Bill and Lucy have many toys. Bill has three cars and a train. Lucy has a teddy bear and two kites. They have a big ship, too. They play with the ship together.
? How many cars does Bill have? > Three / Two / One / Four
? Who has a teddy bear? > Lucy / Bill / Ben / Mary
? What do they play with together? > The ship / The train / The kites / The cars
t He / She / tên một người + has; I / You / We / They + have.
t Nhiều đồ chơi: some + danh từ thêm -s.
! He, she đi với has: She has a kite, không viết She have a kite.
u 3.18
w reading=đang đọc=📖|writing=đang viết=✍️|singing=đang hát=🎤|dancing=đang nhảy=💃|drawing a picture=đang vẽ tranh=🖼️|watching TV=đang xem ti vi=📺|listening to music=đang nghe nhạc=🎧|playing basketball=đang chơi bóng rổ=🏀
s What are you {doing/do/does/did}? = Bạn đang làm gì vậy?
s I'm {reading/read/reads/to read} a book. = Mình đang đọc sách.
s I{'m/ is/ are/ do} watching TV. = Mình đang xem ti vi.
s I'm listening {to/at/in/with} music. = Mình đang nghe nhạc.
s What {are/is/do/does} you doing? I'm singing. = Bạn đang làm gì? Mình đang hát.
s I'm {drawing/draw/draws/drew} a picture. = Mình đang vẽ một bức tranh.
d What are you doing? > I'm dancing. / I dance every day. / I'm a dancer. / Yes, I am.
d Are you watching TV? > No, I'm not. I'm writing. / No, I don't. / No, it isn't. / It's a TV.
d Are you singing? > Yes, I am. / Yes, I do. / Yes, you are. / It's a song.
d I'm drawing a picture. What about you? > I'm reading. / I'm a picture. / I'm fine. / It's red.
r It's Sunday. Nam is at home. He is drawing a picture. His sister is listening to music. His father is reading. His mother is watching TV with his grandmother.
? What is Nam doing? > He's drawing a picture. / He's reading. / He's watching TV. / He's singing.
? Who is listening to music? > Nam's sister / Nam's mother / Nam's father / Nam's grandmother
? What day is it? > Sunday / Monday / Friday / Saturday
t Hỏi việc đang làm: What are you doing? – I'm + V-ing.
t I đi với am, you đi với are, sau đó là V-ing.
! Phải có đủ 'm và -ing: I'm reading, không viết I reading.
u 3.19
w cycling=đang đạp xe=🚴|flying a kite=đang thả diều=🪁|running=đang chạy=🏃|skating=đang trượt pa-tanh=⛸️|skipping=đang nhảy dây|walking=đang đi bộ=🚶|painting=đang tô vẽ=🎨|park=công viên=🏞️
s He{'s/ are/ am/ do} running in the park. = Bạn ấy đang chạy trong công viên.
s What's she {doing/does/do/did}? = Bạn ấy đang làm gì?
s She's {skipping/skip/skips/skiping}. = Bạn ấy đang nhảy dây.
s {Is/Are/Do/Does} he cycling? Yes, he is. = Bạn ấy đang đạp xe phải không? Đúng rồi.
s He's flying {a/an/two/some} kite. = Bạn ấy đang thả một con diều.
s She {is/are/am/does} walking with her mother. = Bạn ấy đang đi bộ cùng mẹ.
d What's he doing? > He's skating. / She's skating. / He skates every day. / He's a boy.
d What's Mary doing? > She's flying a kite. / He's flying a kite. / She's nine. / It's a kite.
d Is she painting? > No, she isn't. / No, he isn't. / No, she doesn't. / It's a painting.
d Is Ben running? > Yes, he is. / Yes, he does. / Yes, she is. / Yes, I am.
r Look! Many children are in the park. Ben is cycling. Linh is skipping with Mary. Minh is flying a big red kite. A dog is running after the kite.
? What is Ben doing? > He's cycling. / He's skipping. / He's running. / He's flying a kite.
? Who is skipping with Mary? > Linh / Ben / Minh / The dog
? What colour is the kite? > Red / Blue / Green / Yellow
t Hỏi người khác đang làm gì: What's he / she doing? – He's / She's + V-ing.
t skip → skipping, run → running (gấp đôi chữ cuối).
! Con trai dùng he's, con gái dùng she's.
u 3.20
w elephant=con voi=🐘|tiger=con hổ=🐯|monkey=con khỉ=🐒|horse=con ngựa=🐎|peacock=con công=🦚|parrot=con vẹt=🦜|swinging=đang đu|climbing=đang leo trèo=🧗|counting=đang đếm=🔢|zoo=vườn thú
s What can you {see/sees/seeing/saw}? = Bạn nhìn thấy gì?
s I {can/am/is/do can} see a tiger. = Mình nhìn thấy một con hổ.
s I can see {an/a/two/are} elephant. = Mình nhìn thấy một con voi.
s What's the monkey {doing/do/does/did}? = Con khỉ đang làm gì?
s It's {swinging/swing/swings/swung}. = Nó đang đu.
s The parrot {is/are/am/do} counting. = Con vẹt đang đếm.
d What can you see at the zoo? > I can see a horse. / I'm at the zoo. / It's running. / Yes, I can.
d What's the parrot doing? > It's counting. / It's a parrot. / They're counting. / It's green.
d Can you see the peacock? > Yes, I can. / Yes, I do. / Yes, it is. / It's dancing.
d Which animal is very big and has a long nose? > An elephant / A monkey / A peacock / A parrot
r Lucy's class is at the zoo. Lucy can see two monkeys. They are swinging. She can see a peacock. It's dancing. Ben is looking at the elephant. It's drinking water.
? How many monkeys can Lucy see? > Two / One / Three / Four
? What is the peacock doing? > It's dancing. / It's swinging. / It's drinking. / It's counting.
? Who is looking at the elephant? > Ben / Lucy / The teacher / The peacock
t Hỏi nhìn thấy gì: What can you see? – I can see a / an …
t Hỏi con vật đang làm gì: What's the … doing? – It's + V-ing.
! Sau can dùng động từ nguyên mẫu: I can see, không viết I can seeing.
`;
  const TEXT5 = `
u 5.1
w city=thành phố=🏙️|countryside=nông thôn=🌾|mountains=vùng núi=⛰️|class=lớp học|dolphin=cá heo=🐬|sandwich=bánh mì kẹp=🥪|pink=màu hồng=🩷|table tennis=bóng bàn=🏓|favourite=yêu thích nhất|yourself=bản thân bạn
s Can you tell me {about/of to/with/for} yourself? = Bạn có thể kể cho mình nghe về bản thân bạn không?
s I'm {in/on/at/of} Class 5A. = Mình học lớp 5A.
s I live in the {countryside/city/mountains/tower}. = Mình sống ở nông thôn.
s What's your favourite {animal/animals/an animal/colour}? = Con vật yêu thích nhất của bạn là gì?
s My favourite food {is/are/am/has} a sandwich. = Món ăn yêu thích nhất của mình là bánh mì kẹp.
s She {lives/live/living/is live} in the city. = Bạn ấy sống ở thành phố.
s My favourite {sport/colour/food/animal} is table tennis. = Môn thể thao yêu thích nhất của mình là bóng bàn.
d What's your favourite sport? > It's table tennis. / It's a sandwich. / I like it. / It's pink.
d Which class are you in? > I'm in Class 5B. / I'm eleven years old. / It's a big class. / I live in the city.
d Where do you live? > I live in the mountains. / I'm from Class 5A. / I like mountains. / She lives here.
d What's your favourite colour? > It's pink. / It's a dolphin. / They're pink pens. / Yes, it is.
r My name's Phong. I'm in Class 5C. I live in the countryside with my parents and my grandmother. I like animals. My favourite animal is the dolphin because it is clever. My favourite food is sandwiches.
? Where does Phong live? > In the countryside / In the city / In the mountains / In a tower
? Why does he like dolphins? > Because they are clever. / Because they are pink. / Because they are big. / Because they can sing.
? What is his favourite food? > Sandwiches / Rice / Noodles / Pizza
t Kể về bản thân: Can you tell me about yourself? – I'm in Class … I live in the …
t Hỏi điều yêu thích: What's your favourite …? – It's …
! Học lớp nào dùng in: in Class 5A.
u 5.2
w building=toà nhà=🏢|flat=căn hộ|house=ngôi nhà=🏠|tower=toà tháp=🗼|street=đường phố|address=địa chỉ|live=sống|big=to lớn|quiet=yên tĩnh|number=số
s Do you live in {this/these/those/they} house? = Bạn sống ở ngôi nhà này phải không?
s No, I don't. I live in {that/those/these/it} flat. = Không. Mình sống ở căn hộ kia.
s What's your {address/street is/live/home is}? = Địa chỉ của bạn là gì?
s I live {at/for/of/to} 81 Tran Hung Dao Street. = Mình sống ở số 81 đường Trần Hưng Đạo.
s My uncle lives {in/at to/on/of} a tall building. = Chú mình sống trong một toà nhà cao.
s {Does/Do/Is/Are} she live in this tower? = Cô ấy sống ở toà tháp này phải không?
s They {live/lives/living/are live} in a small flat. = Họ sống trong một căn hộ nhỏ.
d What's your address? > It's 15 Nguyen Hue Street. / It's a flat. / It's quiet. / I live with my family.
d Does he live in that flat? > Yes, he does. / Yes, he is. / Yes, it is. / Yes, he lives.
d Do they live in this street? > No, they don't. / No, they aren't. / No, it isn't. / No, he doesn't.
d Is your house big? > No, it's small. / No, I'm not. / No, I don't. / It's my house.
r Mary and her family live in a flat. It's on the third floor of a tall building. The address is 20 Green Street. The street is quiet. Mary's grandparents live in a small house near the building.
? Where do Mary's grandparents live? > In a small house / In a flat / In a tower / In the countryside
? What is Mary's address? > 20 Green Street / 3 Green Street / 20 Quiet Street / 12 Green Street
? What is the street like? > It's quiet. / It's noisy. / It's long. / It's new.
t Hỏi nơi ở: Do you live in this / that …? – Yes, I do. / No, I don't.
t Hỏi địa chỉ: What's your address? – It's + số nhà + tên đường.
! Có số nhà thì dùng at: live at 81 Tran Hung Dao Street; toà nhà, căn hộ dùng in.
u 5.3
w American=người Mĩ=🇺🇸|Australian=người Úc=🇦🇺|Japanese=người Nhật Bản=🇯🇵|Malaysian=người Ma-lai-xi-a=🇲🇾|nationality=quốc tịch|active=năng động|clever=thông minh|friendly=thân thiện|helpful=hay giúp đỡ|foreign=thuộc nước ngoài
s What {nationality/national/nation/country} is he? = Bạn ấy quốc tịch gì?
s He's {Japanese/Japan/from Japanese/a Japan}. = Bạn ấy là người Nhật Bản.
s What's {she/her/hers/she's} like? = Bạn ấy là người thế nào?
s She's {friendly/friend/friends/friendly's} and active. = Bạn ấy thân thiện và năng động.
s My new friend {is/are/has/does} Malaysian. = Người bạn mới của mình là người Ma-lai-xi-a.
s He is clever and {helpful/help/helps/helping}. = Bạn ấy thông minh và hay giúp đỡ.
d What nationality is she? > She's American. / She's from America. / She's active. / He's American.
d What's he like? > He's clever. / He likes music. / He's Australian. / I like him.
d Is she Japanese? > No, she's Malaysian. / No, she's in Malaysia. / No, she doesn't. / Yes, she does.
d Where is Tom from? > He's from Australia. / He's Australian friend. / He's friendly. / He's in Class 5A.
r I have two foreign friends. Aki is Japanese. She's clever and likes drawing. Jack is Australian. He's active and plays football very well. They are both friendly. We often play together after school.
? What nationality is Aki? > Japanese / Australian / American / Malaysian
? What is Jack like? > He's active. / He's quiet. / He's short. / He's Japanese.
? When do they play together? > After school / At break time / At the weekend / In the morning
t Hỏi quốc tịch: What nationality is he / she? – He's / She's Japanese.
t Hỏi tính cách: What's he / she like? – He's / She's friendly.
! Quốc tịch là Japanese, còn tên nước là Japan: She's Japanese. She's from Japan.
u 5.4
w surf the Internet=lướt mạng=💻|go for a walk=đi dạo=🚶|play the violin=chơi vi-ô-lông=🎻|ride a bike=đi xe đạp=🚲|water the flowers=tưới hoa=🌷|always=luôn luôn|usually=thường xuyên|often=hay, thường|sometimes=thỉnh thoảng|free time=thời gian rảnh
s What do you like {doing/do/does/did} in your free time? = Bạn thích làm gì lúc rảnh rỗi?
s I like {playing/play/plays/played} the violin. = Mình thích chơi vi-ô-lông.
s What do you do {at/with/of/to} the weekend? = Bạn làm gì vào cuối tuần?
s I always {ride/rides/riding/am ride} my bike in the park. = Mình luôn đạp xe trong công viên.
s She often {waters/water/watering/is water} the flowers. = Bạn ấy hay tưới hoa.
s He likes {going/goes/went/go} for a walk. = Bạn ấy thích đi dạo.
s My father {usually/usual/is usually/use} surfs the Internet. = Bố mình thường lướt mạng.
d What does she like doing in her free time? > She likes riding her bike. / She rides a bike now. / She's free. / I like riding my bike.
d What does your brother do at the weekend? > He sometimes goes for a walk. / He went for a walk. / He's walking. / It's Sunday.
d Do you like watering the flowers? > Yes, I do. / Yes, I am. / Yes, they are. / They're flowers.
d Do you play the violin every day? > No, only at the weekend. / No, it's a violin. / No, I'm not. / Yes, I am.
r Linda has a lot of free time at the weekend. On Saturday morning, she always waters the flowers with her mother. In the afternoon, she often plays the violin. On Sunday, she sometimes goes for a walk in the park. She never surfs the Internet at night.
? What does Linda do on Saturday morning? > She waters the flowers. / She plays the violin. / She goes for a walk. / She surfs the Internet.
? When does she play the violin? > On Saturday afternoon / On Sunday / At night / On Saturday morning
? What does she never do at night? > Surf the Internet / Water the flowers / Go for a walk / Play the violin
t Hỏi sở thích lúc rảnh: What do you like doing in your free time? – I like + V-ing.
t always (luôn luôn), usually, often, sometimes (thỉnh thoảng) đứng trước động từ thường.
! He / She: động từ thêm -s, trạng từ đứng trước: She often waters …
u 5.5
w firefighter=lính cứu hoả=👨‍🚒|gardener=người làm vườn=👨‍🌾|reporter=phóng viên=🎤|writer=nhà văn=✍️|teacher=giáo viên=👩‍🏫|grow flowers=trồng hoa=🌷|report the news=đưa tin tức=📰|teach children=dạy trẻ em|write stories=viết truyện|future=tương lai
s What would you like to {be/are/being/is} in the future? = Bạn muốn làm nghề gì trong tương lai?
s I'd like {to be/be/being/to} a gardener. = Mình muốn làm người làm vườn.
s Why {would/are/do/is} you like to be a writer? = Vì sao bạn muốn trở thành nhà văn?
s Because I'd like {to write/writes/wrote/write} stories for children. = Vì mình muốn viết truyện cho thiếu nhi.
s She'd like to be {a/an/the a/some} reporter. = Bạn ấy muốn làm phóng viên.
s A firefighter {helps/help/helping/are help} people. = Lính cứu hoả giúp đỡ mọi người.
d What would she like to be? > She'd like to be a teacher. / She likes her teacher. / She's a pupil. / I'd like to be a teacher.
d Why would you like to be a reporter? > Because I'd like to report the news. / Because I read the news. / I'm a reporter. / In the future.
d Would you like to be a firefighter? > Yes, I would. / Yes, I am. / Yes, I do like. / Yes, he would.
d Who writes stories? > A writer / A gardener / A firefighter / A driver
r Hoa and Tom talk about their future. Hoa loves flowers. She'd like to be a gardener because she'd like to grow flowers. Tom wants to help people. He'd like to be a firefighter like his father. He thinks it's a good job.
? Why would Hoa like to be a gardener? > Because she'd like to grow flowers. / Because she'd like to help people. / Because her father is a gardener. / Because it's a good job.
? What would Tom like to be? > A firefighter / A gardener / A teacher / A writer
? What is Tom's father's job? > A firefighter / A gardener / A reporter / A driver
t Hỏi nghề mơ ước: What would you like to be in the future? – I'd like to be a …
t Hỏi lí do: Why would you like to be a …? – Because I'd like to + động từ.
! Sau would like to dùng động từ nguyên mẫu: I'd like to be, không viết I'd like being.
u 5.6
w upstairs=trên tầng, lên tầng|downstairs=dưới tầng, xuống tầng|first floor=tầng một|second floor=tầng hai|ground floor=tầng trệt|along the corridor=dọc theo hành lang|go past=đi qua|turn left=rẽ trái=⬅️|turn right=rẽ phải=➡️|library=thư viện=📚
s Where{'s/ are/ do/ am} the library? = Thư viện ở đâu?
s It's {on/in/of/to} the second floor. = Nó ở tầng hai.
s Could you {tell/say/telling/talk} me the way to the gym, please? = Bạn làm ơn chỉ cho mình đường đến phòng thể dục được không?
s Go {along/a long/long/among} the corridor. = Hãy đi dọc theo hành lang.
s Go upstairs and {turn/turns/turning/turned} right. = Hãy lên tầng rồi rẽ phải.
s Go {past/pass/passed/paste} the music room. = Hãy đi qua phòng âm nhạc.
s The computer room is on the {third/three/threeth/thirds} floor. = Phòng máy tính ở tầng ba.
d Where's the art room? > It's on the first floor. / It's a nice room. / We paint there. / Yes, it is.
d Could you tell me the way to the music room, please? > Go downstairs and turn left. / I like music. / It's a music room. / Yes, we could sing.
d Thank you for your help. > You're welcome. / Yes, please. / I'm fine. / Go upstairs.
d Is the library on the ground floor? > No, it's upstairs. / No, they're upstairs. / No, I'm not. / It's a library.
r This is our new school. The school office is on the ground floor. The library is on the first floor. The computer room and the music room are on the second floor. To go to the gym, go along the corridor and turn left.
? Where is the library? > On the first floor / On the ground floor / On the second floor / On the third floor
? What is on the ground floor? > The school office / The computer room / The music room / The library
? How do you go to the gym? > Go along the corridor and turn left. / Go upstairs and turn right. / Go downstairs and turn right. / Go past the library.
t Hỏi vị trí phòng: Where's the …? – It's on the first / second / third floor.
t Hỏi đường: Could you tell me the way to the …, please? – Go … Turn left / right.
! Tầng dùng on the + số thứ tự: on the third floor, không viết three floor.
u 5.7
w do projects=làm dự án|play games=chơi trò chơi=🎲|read books=đọc sách=📚|solve maths problems=giải toán=🧮|use English=dùng tiếng Anh|group work=hoạt động nhóm=👥|useful=có ích|interesting=thú vị|fun=vui|activity=hoạt động
s What school activity {does/do/is/has} he like? = Bạn ấy thích hoạt động nào ở trường?
s He likes {reading/read/reads/to reading} books. = Bạn ấy thích đọc sách.
s Why {does/is/do/has} she like doing projects? = Vì sao bạn ấy thích làm dự án?
s Because she thinks {it's/its/they/is} interesting. = Vì bạn ấy nghĩ nó thú vị.
s I like {solving/solve/solves/solved} maths problems. = Mình thích giải toán.
s They like using English {in/on/of/to} class. = Các bạn ấy thích dùng tiếng Anh trong lớp.
d What school activity do you like? > I like group work. / I'm in a group. / I work at school. / Yes, I like it.
d Why do you like reading books? > Because I think it's useful. / Because it's a book. / I read every day. / In the library.
d Does he like playing games? > Yes, he does. / Yes, he is. / Yes, he plays. / Yes, I do.
d Why does she like group work? > Because it's good for making friends. / With her friends. / She works in a group. / At school.
r Mai and Ben are in Class 5A. Mai likes solving maths problems. She thinks it's interesting. Ben doesn't like maths very much. He likes doing projects because he can work with his friends. They both like using English.
? What does Mai like? > Solving maths problems / Doing projects / Playing football / Reading comics
? Why does Ben like doing projects? > Because he can work with his friends. / Because it's easy. / Because he likes maths. / Because Mai likes it.
? What do they both like? > Using English / Solving maths problems / Doing projects / Playing games
t Hỏi hoạt động yêu thích: What school activity does he / she like? – He / She likes + V-ing.
t Hỏi lí do: Why does he / she like …? – Because he / she thinks it's …
! Có does rồi thì động từ giữ nguyên: Why does she like, không viết does she likes.
u 5.8
w crayon=bút sáp màu=🖍️|glue stick=keo dán khô|pencil sharpener=gọt bút chì|set square=ê ke=📐|above=ở phía trên|beside=ở bên cạnh|in front of=ở phía trước|under=ở phía dưới|between=ở giữa hai vật|whose=của ai
s Where {are/is/am/does} the crayons? = Những chiếc bút sáp màu ở đâu?
s They're {beside/between/above/under} the books. = Chúng ở bên cạnh những quyển sách.
s {Whose/Who/Who's/Which} glue stick is this? = Keo dán này của ai?
s It's {Linh's/Linh/Linhs/of Linh}. = Nó là của Linh.
s The picture is {above/under/in/between} the board. = Bức tranh ở phía trên cái bảng.
s The set square is in front {of/to/on/at} the lamp. = Cái ê ke ở phía trước cái đèn.
s {Whose/Who/What's/Where} pencil sharpeners are these? = Những chiếc gọt bút chì này của ai?
d Where's the set square? > It's under the notebook. / They're under the notebook. / It's a set square. / It's Nam's.
d Whose crayons are these? > They're Lucy's. / It's Lucy's. / They're Lucy. / They're crayons.
d Is this your glue stick? > No, it's Ben's. / No, it's Ben. / No, I'm not Ben. / It's a glue stick.
d Where are the pencil sharpeners? > They're beside the crayons. / It's beside the crayons. / They're Mary's. / I have two.
r Our classroom is tidy. The teacher's desk is in front of the board. There's a clock above the board. The crayons are in a box beside the window. There is a set square under Minh's chair. It's Nga's.
? Where is the clock? > Above the board / Under the board / Beside the window / In a box
? Where are the crayons? > In a box beside the window / Under Minh's chair / On the teacher's desk / Above the board
? Whose set square is it? > Nga's / Minh's / The teacher's / Lan's
t Hỏi vị trí: Where's / Where are the …? – It's / They're beside, above, under, in front of …
t Hỏi của ai: Whose … is this? – It's Mary's. Whose … are these? – They're Mary's.
! Nói của ai phải có 's: It's Mary's (của Mary), khác It's Mary (đó là Mary).
u 5.9
w aquarium=thuỷ cung=🐠|campsite=khu cắm trại=🏕️|funfair=hội chợ vui chơi=🎡|theatre=nhà hát=🎭|campfire=lửa trại=🔥|yesterday=hôm qua|danced=đã nhảy múa|listened=đã lắng nghe|watched=đã xem|played=đã chơi
s Were you {at/on to/of/to} the funfair yesterday? = Hôm qua các bạn ở hội chợ vui chơi phải không?
s Yes, we {were/was/are/did}. = Đúng, chúng mình đã ở đó.
s No, we {weren't/wasn't/aren't/don't}. We were at the theatre. = Không, chúng mình đã ở nhà hát.
s What {did/do/were/was} you do there yesterday? = Hôm qua các bạn đã làm gì ở đó?
s We {danced/dance/dancing/are dance} around the campfire. = Chúng mình đã nhảy múa quanh lửa trại.
s~ They {watched/watch/watching/watches} the fish at the aquarium yesterday. = Hôm qua họ đã xem cá ở thuỷ cung.
s She {was/were/is/did} at the campsite last weekend. = Cuối tuần trước bạn ấy đã ở khu cắm trại.
d Were they at the aquarium yesterday? > No, they weren't. / No, they aren't. / No, they didn't. / No, he wasn't.
d What did you do at the funfair? > We played games. / We play games every day. / We are playing. / It was a funfair.
d Where were you yesterday? > We were at the theatre. / We are at the theatre. / It was yesterday. / We watched it.
d Was Nam at the campsite last Sunday? > Yes, he was. / Yes, he is. / Yes, he did. / Yes, they were.
r Last Saturday, Lucy and her classmates were at a campsite. In the morning, they played games. In the afternoon, they listened to a story from their teacher. In the evening, they danced and sang around the campfire. They were very happy.
? Where were they last Saturday? > At a campsite / At a funfair / At the theatre / At school
? What did they do in the morning? > They played games. / They danced. / They listened to a story. / They sang.
? When did they dance? > In the evening / In the morning / In the afternoon / At noon
t Hỏi đã ở đâu: Were you at the …? – Yes, we were. / No, we weren't.
t Hỏi đã làm gì: What did you do …? – We + động từ thêm -ed.
! I / He / She dùng was; You / We / They dùng were.
u 5.10
w pagoda=ngôi chùa|cave=hang động|lake=hồ nước|hills=những ngọn đồi=⛰️|explore the cave=khám phá hang động|plant trees=trồng cây=🌳|walk around the lake=đi dạo quanh hồ|visit the old buildings=thăm các toà nhà cổ|school trip=chuyến tham quan của trường=🚌|last week=tuần trước
s Did they {go/went/goes/going} to Ba Na Hills? = Họ đã đi Bà Nà Hills phải không?
s Yes, they {did/do/were/went}. = Đúng, họ đã đi.
s No, they {didn't/don't/weren't/aren't}. They went to Hoan Kiem Lake. = Không. Họ đã đến hồ Hoàn Kiếm.
s We {visited/visit/visiting/visits} Bai Dinh Pagoda last week. = Tuần trước chúng mình đã đến thăm chùa Bái Đính.
s What did they {do/did/does/doing} there? = Họ đã làm gì ở đó?
s They {explored/explore/exploring/explores} the cave yesterday. = Hôm qua họ đã khám phá hang động.
s Our class {planted/plant/planting/are plant} trees last Monday. = Lớp mình đã trồng cây vào thứ Hai tuần trước.
d Did your class go to Suoi Tien last month? > Yes, we did. / Yes, we do. / Yes, we were. / Yes, we go.
d What did they do at Hoan Kiem Lake? > They walked around the lake. / They walk around the lake every day. / They are walking. / It's a lake.
d Where did you go on your school trip? > We went to Ba Na Hills. / We go to school. / We had fun. / By bus.
d Did they plant trees yesterday? > No, they didn't. / No, they don't. / No, they weren't. / No, they planted.
r Class 5B went on a school trip last Friday. They went to Bai Dinh Pagoda by coach. In the morning, they visited the pagoda and took many photos. After lunch, they explored a cave. They came home at five o'clock. Everyone was tired but happy.
? How did they get there? > By coach / By train / By plane / On foot
? What did they do after lunch? > They explored a cave. / They took photos. / They visited the pagoda. / They planted trees.
? When did they come home? > At five o'clock / At four o'clock / At noon / At nine o'clock
t Hỏi chuyến đi đã qua: Did they go to …? – Yes, they did. / No, they didn't.
t Hỏi đã làm gì: What did they do there? – They + động từ quá khứ.
! Sau did, động từ về nguyên mẫu: Did they go, không viết Did they went.
u 5.11
w family trip=chuyến đi cùng gia đình|seafood=hải sản=🦐|seashells=vỏ sò=🐚|boat trip=chuyến đi thuyền=🚣|floating market=chợ nổi|fairy tales=truyện cổ tích=🧚|bought=đã mua|collected=đã nhặt, sưu tầm|ate=đã ăn|took=đã đi, đã chụp
s Did your family {go/went/goes/gone} on a trip last weekend? = Cuối tuần trước gia đình bạn có đi chơi không?
s We {took/take/taking/takes} a boat trip around the bay last summer. = Hè năm ngoái nhà mình đã đi thuyền quanh vịnh.
s My sister {collected/collect/collecting/collects} seashells yesterday. = Hôm qua chị mình đã nhặt vỏ sò.
s My mother {bought/buy/buys/buying} fruit at the floating market last week. = Tuần trước mẹ mình đã mua hoa quả ở chợ nổi.
s What did your family {do/did/does/done} in Ha Long? = Gia đình bạn đã làm gì ở Hạ Long?
s We {ate/eat/eats/eating} a lot of seafood last night. = Tối qua nhà mình đã ăn nhiều hải sản.
s~ I {read/reads/reading/am read} fairy tales with my grandmother last night. = Tối qua mình đã đọc truyện cổ tích cùng bà.
d What did your parents do last night? > They read fairy tales to us. / They are my parents. / They will read. / It was dark.
d Did your sister swim in the sea? > Yes, she did. / Yes, she does. / Yes, she was. / Yes, she swam in.
d Where did your family go last summer? > We went to Ha Long Bay. / We go there every summer. / With my family. / In June.
d Did you buy any seafood? > No, we didn't. / No, we don't. / No, we weren't. / No, we bought.
r Last summer, Nam's family went to Nha Trang. They stayed there for four days. They swam in the sea every morning. Nam and his brother collected seashells on the beach. One day, they took a boat trip to an island. In the evening, they ate seafood.
? How long did they stay in Nha Trang? > Four days / Two days / One week / Three days
? What did Nam and his brother collect? > Seashells / Flowers / Stones / Leaves
? How did they get to the island? > By boat / By plane / By train / On foot
t Kể việc đã làm cùng gia đình: We went to … We took a boat trip.
t Động từ bất quy tắc: go → went, buy → bought, eat → ate, take → took, swim → swam.
! read ở quá khứ vẫn viết là read; buy đổi thành bought, không viết buyed.
u 5.12
w Tet=Tết Nguyên đán=🧧|decorate the house=trang trí nhà cửa|make spring rolls=làm nem|flower festival=lễ hội hoa=🌸|firework show=buổi bắn pháo hoa=🎆|lucky money=tiền mừng tuổi=🧧|buy roses=mua hoa hồng=🌹|grandparents=ông bà=👵|new clothes=quần áo mới|swimming pool=bể bơi=🏊
s Will you {go/went/goes/going} to the flower festival at Tet? = Tết này bạn có đi lễ hội hoa không?
s Yes, I {will/do/am/can to}. = Có, mình sẽ đi.
s No, I {won't/don't/am not/didn't}. I'll visit my grandparents. = Không. Mình sẽ đến thăm ông bà.
s We {will/are/did/does} make spring rolls for Tet. = Nhà mình sẽ làm nem cho ngày Tết.
s Where will you {go/goes/going/went} at Tet? = Tết này bạn sẽ đi đâu?
s My father will {decorate/decorates/decorating/decorated} the house. = Bố mình sẽ trang trí nhà cửa.
s They'll {watch/watches/watching/watched} the firework show tonight. = Tối nay họ sẽ xem bắn pháo hoa.
d Will you make banh chung this Tet? > Yes, I will. / Yes, I do. / Yes, I did. / Yes, I make.
d Where will your family go at Tet? > We'll go to our grandparents' house. / We went to the park. / With my family. / At Tet.
d Will she buy new clothes? > No, she won't. / No, she doesn't. / No, she isn't. / No, I won't.
d What will you do at Tet? > I'll decorate the house. / I decorated the house. / It's in spring. / I like Tet.
r Tet is coming. Hoa's family will be very busy. On Saturday, her father will decorate the house. Her mother will buy roses at the flower market. Hoa and her brother will make spring rolls with their grandmother. On New Year's Eve, they will watch the firework show.
? Who will decorate the house? > Hoa's father / Hoa's mother / Hoa's brother / Hoa's grandmother
? What will Hoa make? > Spring rolls / Banh chung / Cakes / Lanterns
? When will they watch the firework show? > On New Year's Eve / On Saturday / On Sunday morning / After Tet
t Hỏi dự định: Will you …? – Yes, I will. / No, I won't.
t Hỏi nơi sẽ đến: Where will you go at Tet? – I'll go to …
! Sau will dùng động từ nguyên mẫu cho mọi ngôi: She will go, không viết She will goes.
u 5.13
w Children's Day=ngày Quốc tế Thiếu nhi=🎈|Teachers' Day=ngày Nhà giáo=💐|Sports Day=ngày hội thể thao=🏅|Mid-Autumn Festival=tết Trung thu=🏮|party=bữa tiệc=🎉|burgers=bánh mì kẹp thịt=🍔|apple juice=nước ép táo=🧃|milk tea=trà sữa=🧋|pizza=bánh pi-da=🍕|sing and dance=hát và nhảy múa
s What will you do {on/in/at the/of} Teachers' Day? = Bạn sẽ làm gì vào ngày Nhà giáo?
s We'll {sing/sings/sang/singing} and dance at school. = Chúng mình sẽ hát và nhảy múa ở trường.
s What {food/foods is/drink/drinks} will you have at the party? = Bữa tiệc các bạn sẽ có đồ ăn gì?
s We'll {have/has/having/had} burgers and pizza. = Chúng mình sẽ có bánh mì kẹp thịt và pi-da.
s There will {be/is/are/been} milk tea at the party. = Sẽ có trà sữa ở bữa tiệc.
s Sports Day is {in/on/at/of} April. = Ngày hội thể thao diễn ra vào tháng Tư.
d What will you do on Sports Day? > We'll play football. / We played football. / It's in April. / We like sports.
d What drinks will you have at the party? > We'll have apple juice. / We'll have burgers. / We had apple juice. / Yes, we will.
d What food will they have? > They'll have pizza. / They'll have milk tea. / They had pizza. / They like parties.
d When is Children's Day? > It's on the first of June. / It's for children. / We'll have a party. / It's fun.
r Class 5A will have a party on Children's Day. Lan will bring some pizza. Tom will bring apple juice and milk tea. The class will sing, dance and play games. The teacher will take photos. The party will start at three in the afternoon.
? What will Lan bring? > Pizza / Apple juice / Milk tea / Burgers
? Who will take photos? > The teacher / Lan / Tom / The parents
? When will the party start? > At three o'clock / At two o'clock / At eight o'clock / At five o'clock
t Hỏi sẽ làm gì vào ngày lễ: What will you do on …? – We'll …
t Hỏi đồ ăn, đồ uống: What food / drinks will you have at the party?
! Ngày cụ thể dùng on (on Children's Day), tháng dùng in (in April).
u 5.14
w do morning exercise=tập thể dục buổi sáng=🤸|do yoga=tập yô-ga=🧘|drink fresh juice=uống nước ép tươi=🧃|eat healthy food=ăn đồ tốt cho sức khoẻ=🥗|play sports=chơi thể thao=⚽|healthy=khoẻ mạnh|once a week=một lần một tuần|twice a week=hai lần một tuần|every day=mỗi ngày|vegetables=rau củ=🥦
s How {does/do/is/are} he stay healthy? = Bạn ấy giữ gìn sức khoẻ bằng cách nào?
s He {does/do/doing/is do} yoga. = Bạn ấy tập yô-ga.
s How {often/many/old/much} does she do yoga? = Bạn ấy tập yô-ga bao lâu một lần?
s She does yoga {twice/two/second/two time} a week. = Bạn ấy tập yô-ga hai lần một tuần.
s My father {plays/play/playing/are play} sports every day. = Bố mình chơi thể thao mỗi ngày.
s We {drink/drinks/drinking/are drink} fresh juice every morning. = Nhà mình uống nước ép tươi mỗi buổi sáng.
d How does your mother stay healthy? > She eats healthy food. / She's fine. / She's a doctor. / I eat healthy food.
d How often do you do morning exercise? > Every day. / At six o'clock. / In the park. / With my father.
d Does he play sports? > Yes, three times a week. / Yes, three weeks. / Yes, he is. / Yes, he plays them now.
d What food is healthy? > Vegetables and fruit / Sweets and crisps / Ice cream / Fried chicken
r Mr Hung is seventy years old, but he is very healthy. He gets up at five and does morning exercise every day. He eats a lot of vegetables and fish. He does yoga three times a week. He never drinks coffee in the evening.
? How old is Mr Hung? > Seventy / Seventeen / Sixty / Fifty
? How often does he do yoga? > Three times a week / Every day / Twice a week / Once a week
? What does he eat a lot of? > Vegetables and fish / Meat and eggs / Sweets / Rice and bread
t Hỏi cách giữ sức khoẻ: How does he / she stay healthy? – He / She …
t Hỏi mức độ thường xuyên: How often …? – Every day / Once / Twice / Three times a week.
! Một lần là once, hai lần là twice, từ ba lần mới dùng times: three times. He / She: động từ thêm -s, -es.
u 5.15
w headache=đau đầu=🤕|toothache=đau răng=🦷|stomach ache=đau bụng|sore throat=đau họng|backache=đau lưng|have a rest=nghỉ ngơi=🛌|take some medicine=uống thuốc=💊|go to the dentist=đi khám nha sĩ=🦷|drink warm water=uống nước ấm|matter=vấn đề
s What's the {matter/matters/wrong/health}? = Bạn bị làm sao vậy?
s I {have/has/am/having} a headache. = Mình bị đau đầu.
s She {has/have/is/does} a sore throat. = Bạn ấy bị đau họng.
s You {should/are/does/have} have a rest. = Bạn nên nghỉ ngơi.
s He should {go/goes/going/to go} to the dentist. = Bạn ấy nên đi khám nha sĩ.
s You {shouldn't/don't should/aren't/not should} eat ice cream. = Bạn không nên ăn kem.
s My brother has a toothache. {He/She/It/You} should see a dentist. = Em trai mình bị đau răng. Em ấy nên đi khám nha sĩ.
d What's the matter with her? > She has a stomach ache. / She's my sister. / He has a stomach ache. / She's ten.
d I have a headache. > You should have a rest. / You should watch TV all day. / You're welcome. / Yes, I should.
d He has a toothache. > He should go to the dentist. / He should eat more sweets. / She should go to the dentist. / He's a dentist.
d My back hurts. What should I do? > You shouldn't carry heavy things. / You should carry this big box. / You have a back. / It's behind you.
r Lan didn't go to school today. She has a sore throat and a headache. The doctor says, "You should take some medicine and drink warm water. You shouldn't drink cold juice." Lan's mother makes some hot soup for her. Lan will have a rest this afternoon.
? What's the matter with Lan? > She has a sore throat and a headache. / She has a toothache. / She has a backache. / She has a stomach ache.
? What shouldn't Lan drink? > Cold juice / Warm water / Hot soup / Hot tea
? What does her mother make? > Hot soup / Cold juice / Medicine / Cakes
t Hỏi bệnh: What's the matter? – I have a headache. / He has a …
t Khuyên: You should + động từ. / You shouldn't + động từ.
! Sau should không có to và không thêm -s: He should go.
u 5.16
w spring=mùa xuân=🌸|summer=mùa hè=☀️|autumn=mùa thu=🍂|winter=mùa đông=❄️|season=mùa|cool=mát mẻ|warm=ấm áp|coat=áo khoác dày=🧥|jumper=áo len chui đầu|trousers=quần dài=👖
s How many {seasons/season/a season/weather} are there in Ha Noi? = Ở Hà Nội có mấy mùa?
s What's the {weather/season/whether/weathers} like in autumn? = Thời tiết mùa thu thế nào?
s It's {usually/usual/use/usually is} cool. = Trời thường mát mẻ.
s What do you usually {wear/wears/wearing/wore} in winter? = Bạn thường mặc gì vào mùa đông?
s I usually wear a coat {in/on/at/of} winter. = Mình thường mặc áo khoác vào mùa đông.
s She usually {wears/wear/wearing/is wear} a jumper and trousers. = Bạn ấy thường mặc áo len và quần dài.
s There are two seasons in the {south/spring/southern/season} of Viet Nam. = Miền Nam Việt Nam có hai mùa.
d What's the weather like in spring? > It's warm. / It's a season. / I like spring. / It's in March.
d What do you usually wear in summer? > I wear shorts and a T-shirt. / I wear a coat and a scarf. / It's hot. / I go swimming.
d How many seasons are there in your city? > There are four. / There is four. / It's summer. / They're warm.
d Which season is usually the coldest? > Winter / Summer / Spring / Autumn
r There are four seasons in the north of Viet Nam. Spring is warm and there are many flowers. Summer is hot, so people often go to the beach. Autumn is cool. Winter is cold, and people wear coats and jumpers. In the south, there are only two seasons: the dry season and the rainy season.
? What is the weather like in autumn in the north? > It's cool. / It's hot. / It's cold. / It's rainy.
? How many seasons are there in the south? > Two / Four / Three / One
? Why do people go to the beach in summer? > Because it's hot. / Because it's cool. / Because there are many flowers. / Because it's rainy.
t Hỏi thời tiết: What's the weather like in …? – It's …
t Hỏi trang phục: What do you usually wear in …? – I usually wear …
! Mùa dùng in: in winter. Hỏi thời tiết dùng What's … like?, không dùng How's … like?
u 5.17
w fox=con cáo=🦊|crow=con quạ=🐦‍⬛|hare=con thỏ rừng=🐇|tortoise=con rùa cạn=🐢|ant=con kiến=🐜|character=nhân vật|quickly=một cách nhanh chóng|slowly=một cách chậm chạp|kindly=một cách tử tế|story=câu chuyện=📖
s Who {are/is/do/does} the main characters in the story? = Ai là những nhân vật chính trong câu chuyện?
s They're the hare {and/but/or/with is} the tortoise. = Họ là thỏ và rùa.
s Why {do/are/does/is} you like the tortoise? = Vì sao bạn thích chú rùa?
s Because he {works/work/working/is work} hard. = Vì chú làm việc chăm chỉ.
s The tortoise walked {slowly/slow/slows/slowing}. = Chú rùa đi một cách chậm chạp.
s The hare ran {quickly/quick/quicks/quicken}. = Chú thỏ chạy thật nhanh.
s She {spoke/speak/speaking/is speak} kindly to the ant. = Cô ấy đã nói chuyện tử tế với chú kiến.
d Who is the main character in the story? > It's the fox. / It's a long story. / It's in the book. / I like it.
d Why do you like the ant? > Because she works hard. / Because she's in the book. / She's an ant. / Yes, I do.
d How did the tortoise walk? > He walked slowly. / He walked quickly. / He's a tortoise. / By bus.
d Do you like reading stories? > Yes, I do. / Yes, I am. / Yes, it is. / It's a story.
r One day, the hare and the tortoise ran a race. The hare ran quickly. Soon he was far ahead, so he lay down and slept under a tree. The tortoise walked slowly, but he didn't stop. When the hare woke up, the tortoise was at the finish line.
? Who won the race? > The tortoise / The hare / The fox / The crow
? What did the hare do under a tree? > He slept. / He ate. / He read. / He sang.
? How did the tortoise walk? > Slowly / Quickly / Badly / Loudly
t Hỏi nhân vật: Who are the main characters in the story? – They are …
t Hỏi lí do thích: Why do you like …? – Because he / she …
t Trạng từ chỉ cách làm: slow → slowly, quick → quickly, kind → kindly; hard giữ nguyên.
! work hard = làm chăm chỉ; không viết work hardly.
u 5.18
w coach=xe khách=🚌|plane=máy bay=✈️|train=tàu hoả=🚆|taxi=xe tắc xi=🚕|motorbike=xe máy=🏍️|bicycle=xe đạp=🚲|on foot=đi bộ=🚶|visit=tham quan|get to=đi đến|by boat=bằng thuyền=⛵
s How can I {get/gets/getting/got} to the post office? = Mình có thể đến bưu điện bằng cách nào?
s You can get there {by/on/in a/with} bus. = Bạn có thể đến đó bằng xe buýt.
s You can go there {on/by/in/with} foot. = Bạn có thể đi bộ đến đó.
s I {want/wants/am want/wanting} to visit Phong Nha Cave. = Mình muốn tham quan động Phong Nha.
s Where {do/are/does/is} you want to visit? = Bạn muốn tham quan nơi nào?
s They went to Sa Pa by {train/a train/trains/the trains}. = Họ đã đến Sa Pa bằng tàu hoả.
d How can we get to Con Dao Island? > You can get there by plane. / You can swim there. / It's an island. / It's beautiful.
d Where does she want to visit? > She wants to visit Hue. / She visited Hue. / By coach. / With her aunt.
d How do you go to school? > On foot. / At seven o'clock. / In Class 5A. / With my bag.
d Can I get there by motorbike? > Yes, you can. / Yes, I do. / Yes, it is. / It's a motorbike.
r Bill's family wants to visit Da Nang. They live in Ha Noi. They can go there by plane or by train. The plane is fast, but Bill likes the train because he can see the countryside. In Da Nang, they will visit the beach by bicycle.
? Where does Bill's family want to visit? > Da Nang / Ha Noi / Hue / Sa Pa
? Why does Bill like the train? > Because he can see the countryside. / Because it is fast. / Because it is cheap. / Because it is new.
? How will they visit the beach? > By bicycle / By train / By plane / On foot
t Hỏi muốn đi đâu: Where do you want to visit? – I want to visit …
t Hỏi phương tiện: How can I get to …? – You can get there by …
! by + phương tiện (không có a, the), riêng đi bộ là on foot.
u 5.19
w bay=vịnh|bridge=cây cầu=🌉|cathedral=nhà thờ lớn=⛪|kilometre=ki-lô-mét|far=xa|beautiful=đẹp|exciting=thú vị, hào hứng|peaceful=yên bình|modern=hiện đại|noisy=ồn ào
s How {far/long/many/much} is it from Ha Noi to Hue? = Từ Hà Nội đến Huế bao xa?
s It's {about/above/of/under} 700 kilometres. = Khoảng 700 ki-lô-mét.
s What do you {think/thinks/thinking/thought about} of this bridge? = Bạn thấy cây cầu này thế nào?
s I think it's {beautiful/beauty/beautifully/a beautiful}. = Mình thấy nó đẹp.
s It's not far {from/to of/of/at} my house to the bay. = Từ nhà mình đến vịnh không xa.
s The village is {quieter/quiet/more quiet/quietly} than the city. = Ngôi làng yên tĩnh hơn thành phố.
d How far is it from here to the bridge? > It's about two kilometres. / It's about two hours old. / It's a long bridge. / By taxi.
d What do you think of the village? > I think it's peaceful. / I think so. / I live in a village. / It's in the north.
d Is it far from your house to the cathedral? > No, it isn't. / No, I'm not. / No, they aren't. / It's old.
d What do you think of the city? > It's modern but noisy. / It's from the city. / Yes, I do. / I went there by train.
r Last month, Tom visited Ho Chi Minh City with his uncle. They saw a big cathedral and an old market. Tom thinks the city is exciting, but it is noisy. It is about 60 kilometres from the city to his uncle's village. The village is small and peaceful.
? What does Tom think of the city? > It's exciting but noisy. / It's small and peaceful. / It's old and quiet. / It's modern but boring.
? How far is it from the city to the village? > About 60 kilometres / About 16 kilometres / About 600 kilometres / About 6 kilometres
? What is the village like? > Small and peaceful / Big and noisy / New and modern / Far and cold
t Hỏi khoảng cách: How far is it from … to …? – It's about … kilometres.
t Hỏi ý kiến: What do you think of …? – I think it's …
! Hỏi bao xa dùng How far, không dùng How long.
u 5.20
w beach=bãi biển=🏖️|island=hòn đảo=🏝️|campsite=khu cắm trại=🏕️|summer holiday=kì nghỉ hè=🌞|eat seafood=ăn hải sản=🦞|build sandcastles=xây lâu đài cát=🏰|take photos=chụp ảnh=📷|do a jigsaw=chơi ghép hình=🧩|practise swimming=tập bơi=🏊|next week=tuần sau
s Where {are/do/is/will} you going to visit this summer? = Hè này bạn định đi thăm nơi nào?
s I'm {going/go/goes/went} to visit Phu Quoc Island. = Mình định đi thăm đảo Phú Quốc.
s What are you going to {do/doing/does/did} there? = Bạn định làm gì ở đó?
s We're going to {build/builds/building/built} sandcastles. = Chúng mình định xây lâu đài cát.
s She {is/are/am/will} going to practise swimming. = Bạn ấy định tập bơi.
s They {are/is/will/do} going to take photos on the beach. = Họ định chụp ảnh trên bãi biển.
d Where is he going to visit next summer? > He's going to visit Ha Long Bay. / He visited Ha Long Bay. / He's from Ha Long. / Next summer.
d What are they going to do at the beach? > They're going to eat seafood. / They ate seafood. / They're at the beach. / They like the beach.
d Are you going to visit your grandparents? > Yes, I am. / Yes, I do. / Yes, I will to. / Yes, they are.
d Is she going to take photos? > No, she isn't. / No, she doesn't. / No, she didn't. / No, I'm not.
r Summer is coming. Mary is going to visit Phu Quoc Island with her family. They are going to stay there for a week. Mary is going to swim and build sandcastles. Her brother is going to take photos. Her parents are going to eat a lot of seafood.
? How long are they going to stay? > For a week / For a month / For two days / For three weeks
? What is Mary's brother going to do? > Take photos / Swim / Build sandcastles / Eat seafood
? Where are they going to go? > To an island / To a mountain / To a city / To a farm
t Hỏi dự định: Where are you going to visit this summer? – I'm going to visit …
t Hỏi sẽ làm gì: What are you going to do? – I'm going to + động từ.
! Phải có đủ am / is / are + going to + động từ nguyên mẫu.
`;
  const U = {};
  (TEXT + TEXT5).split('\n').map(x => x.trim()).filter(Boolean).reduce((cur, ln) => {
    const k = ln.split(' ')[0], x = ln.slice(k.length + 1).trim();
    if (k === 'u') return U[x] = { w: [], s: [], d: [], r: [], t: [], trap: '' };
    const opts = t => { const i = t.indexOf(' > '), L = t.slice(i + 3).split(' / ').map(y => y.trim()); return [t.slice(0, i).trim(), L[0], L.slice(1)]; };
    if (k === 'w') cur.w = x.split('|').map(y => y.split('='));
    else if (k === 's' || k === 's~') { const i = x.lastIndexOf(' = '), en = x.slice(0, i), m = /\{([^}]*)\}/.exec(en), L = m[1].split('/'); cur.s.push({ gap: en, full: en.replace(m[0], L[0]), ok: L[0], bad: L.slice(1), hole: m[0], vi: x.slice(i + 3), free: k === 's~' }); }
    else if (k === 'd') cur.d.push(opts(x));
    else if (k === 'r') cur.r.push({ t: x, qs: [] });
    else if (k === '?') cur.r[cur.r.length - 1].qs.push(opts(x));
    else if (k === 't') cur.t.push(x); else if (k === '!') cur.trap = x;
    return cur;
  }, null);

  /* ---------- các kiểu câu ---------- */
  const up = t => t.charAt(0).toUpperCase() + t.slice(1), tag = (q, sk) => q && Object.assign(q, { sk });
  const same = f => (x, y) => f(x) !== f(y);
  function word(u) {
    const [en, vi, emo] = pick(u.w), O = u.w.filter(x => x[0] !== en && x[1] !== vi), k = ri(0, 5), ex = `${en} = ${vi}`;
    if (k === 0) return Q(`“${up(vi)}” trong tiếng Anh là gì?`, en, sample(O, 3).map(x => x[0]), ex);
    if (k === 1) return Q(`“${en}” nghĩa là gì?`, vi, sample(O, 3).map(x => x[1]), ex);
    if (k === 2 && emo) return Q(`<span class="big-emo">${emo}</span><br>Chọn từ đúng với hình.`, en, sample(O.filter(x => x[2] !== emo), 3).map(x => x[0]), ex);
    if (k === 3) return Object.assign(Q('🔊 Nghe và chọn từ đúng:', en, sample(O, 3).map(x => x[0]), `Từ vừa đọc là “${en}” (${vi}).`), { say: en });
    if (k === 4) return Object.assign(Q('🔊 Nghe từ tiếng Anh rồi chọn nghĩa đúng:', vi, sample(O, 3).map(x => x[1]), `Từ vừa đọc là “${en}” (${vi}).`), { say: en });
    if (/^[a-z]{4,10}$/.test(en)) { const L = [...en]; let s; for (let i = 0; i < 20 && (!s || s === en); i++) s = shuf(L).join(''); if (s !== en) return Q(`Xếp các chữ cái thành từ có nghĩa “${vi}”: <b>${[...s].join(' – ')}</b>`, en, sample(O, 3).map(x => x[0]), ex); }
    return Q(`“${up(vi)}” trong tiếng Anh là gì?`, en, sample(O, 3).map(x => x[0]), ex);
  }
  const gap = u => { const x = pick(u.s), tight = /[^\s(]\{/.test(x.gap); return Q(`Chọn từ điền vào chỗ trống: ${x.gap.replace(x.hole, tight ? '<b>…</b>' : '<b>___</b>')}<br><small>(${x.vi})</small>`, x.ok.trim(), x.bad.map(y => y.trim()), `${x.full}<br><small>${x.vi}</small>`); };
  const toVi = u => { const x = pick(u.s), O = u.s.filter(same(y => y.vi).bind(null, x)); return Q(`Câu “<b>${x.full}</b>” có nghĩa là gì?`, x.vi, sample(O, 3).map(y => y.vi), `${x.full}<br><small>${x.vi}</small>`); };
  const toEn = u => { const x = pick(u.s), O = u.s.filter(y => y.vi !== x.vi && y.full !== x.full); return Q(`Chọn câu tiếng Anh có nghĩa: <b>${x.vi}</b>`, x.full, sample(O, 3).map(y => y.full), `${x.full}<br><small>${x.vi}</small>`); };
  const fix = u => { const x = pick(u.s); return Q(`Câu nào viết đúng với nghĩa: <b>${x.vi}</b>`, x.full, x.bad.map(y => x.gap.replace(x.hole, y)), `${x.full}<br><small>${x.vi}</small>`); };
  const hear = u => { const x = pick(u.s), O = u.s.filter(y => y.full !== x.full); return Object.assign(Q('🔊 Nghe và chọn câu đúng:', x.full, sample(O, 3).map(y => y.full), `Câu vừa đọc: ${x.full}<br><small>${x.vi}</small>`), { say: x.full }); };
  const talk = u => { const [q, c, w] = pick(u.d); return Q(q, c, w, `${q.replace('…', '')} – ${c}`); };
  const hearTalk = u => { const L = u.d.filter(x => /\?$/.test(x[0]) && !/…|The teacher says|at the classroom door/.test(x[0])); if (!L.length) return talk(u); const [q, c, w] = pick(L); return Object.assign(Q('🔊 Nghe câu hỏi rồi chọn câu trả lời đúng:', c, w, `Câu hỏi: ${q}<br>Trả lời: ${c}`), { say: q }); };
  const read = u => { const r = pick(u.r), [q, c, w] = pick(r.qs), key = r.t.split(/(?<=[.!?]"?)\s+/).find(z => z.toLowerCase().includes(c.toLowerCase().replace(/[.]$/, ''))); return Object.assign(Q(q, c, w, key ? `Trong bài có câu: “${key}”` : `Đáp án: ${c} Con đọc lại đoạn văn để kiểm tra nhé.`), { pass: r.t }); };
  /** câu xếp từ (chạm các ô theo thứ tự), chỉ dùng trong bài học và lượt ôn */
  function orderQ(u) {
    const L = u.s.filter(x => !x.free && x.full.split(' ').length >= 3 && x.full.split(' ').length <= 9 && !/[.?!] /.test(x.full)); if (!L.length) return null;
    const x = pick(L), end = /[.?!]$/.exec(x.full)[0], W = x.full.slice(0, -1).split(' '); let tiles = shuf(W); if (tiles.join() === W.join()) tiles = [...W].reverse();
    return { type: 'order', q: `Xếp các từ thành câu: <b>${x.vi}</b>`, tiles: [...tiles, end], ans: x.full, full: x.full, ex: `${x.full}<br><small>${x.vi}</small>`, sk: 'Xếp từ thành câu' };
  }
  const K = { word: [word, 'Từ vựng'], gap: [gap, 'Điền từ, ngữ pháp'], fix: [fix, 'Điền từ, ngữ pháp'], toVi: [toVi, 'Hiểu nghĩa câu'], toEn: [toEn, 'Hiểu nghĩa câu'], hear: [hear, 'Nghe câu'], talk: [talk, 'Hỏi – đáp'], hearTalk: [hearTalk, 'Nghe hỏi – đáp'], read: [read, 'Đọc hiểu'] };
  const make = (u, k) => tag(K[k][0](u), K[k][1]);
  const MIX = [[/Phonetics/i, 'word word hear'], [/Grammar/i, 'gap gap gap fix fix talk toEn toVi hearTalk'], [/Reading/i, 'read read toVi toEn gap'], [/Listening/i, 'hear hearTalk word'], [/Lesson 1/i, 'word word talk toVi'], [/Lesson 2/i, 'gap fix talk hear toEn word'], [/Lesson 3/i, 'read hearTalk gap toVi'], [/./, 'word gap fix talk toEn hear read']];
  /** các Unit của một ô trên bản đồ (Unit, Review, Test) */
  const REV = { 3: [[1, 5], [6, 10], [11, 15], [16, 20]], 5: [[1, 4], [5, 9], [10, 15], [16, 20]] };
  function unitsOf(g, title) {
    let m = /Unit (\d+)/i.exec(title); if (m) return U[g + '.' + m[1]] ? [U[g + '.' + m[1]]] : [];
    m = /Review (\d)/i.exec(title); if (!m || !REV[g] || !REV[g][m[1] - 1]) return []; const [a, b] = REV[g][m[1] - 1];
    return Array.from({ length: b - a + 1 }, (_, i) => U[g + '.' + (a + i)]).filter(Boolean);
  }
  const old = enGenFor;
  enGenFor = function (grade, title, lessonTitle) {
    const f = old(grade, title, lessonTitle), L = REV[grade] ? unitsOf(grade, title) : []; if (!L.length) return f;
    const kinds = MIX.find(x => x[0].test(lessonTitle || title))[1].split(' '), ph = /Phonetics/i.test(lessonTitle || '');
    return () => Math.random() < (ph ? .45 : .7) ? make(pick(L), pick(kinds)) : f();
  };
  const order = (g, title) => { const L = REV[g] ? unitsOf(g, title) : []; return L.length ? orderQ(pick(L)) : null; };
  const tipsFor = (g, title) => { const L = REV[g] ? unitsOf(g, title) : []; return !L.length ? null : L.length === 1 ? [L[0].t, L[0].trap] : [L.map(u => u.t[0]), pick(L).trap]; };
  return { U, make, K, order, orderQ, tipsFor, unitsOf };
})();
