/* PandaSchool – Tiếng Anh lớp 1–2 (Global Success): từ vựng theo từng Unit, câu NGHE (máy đọc, chọn tranh)
   và bài NỐI TRANH với từ (q.type = 'pair', chỉ chèn vào bài học ở startLesson, xem quiz.js).
   Câu hỏi tự soạn; từ của mỗi Unit chọn theo chữ cái / vần và chủ đề của Unit. Nạp sau nghe.js. */
'use strict';
(function () {
  const w = s => s.split('|').map(x => x.split('='));
  /* [chữ cái / vần của bài, từ (en=vi=tranh), mẫu câu {w}: a/an + từ, {n}: từ trần] */
  const U = {
    1: {
      1: ['b', w('ball=quả bóng=⚽|bike=xe đạp=🚲|book=quyển sách=📘|bear=con gấu=🐻|bird=con chim=🐦'), ['This is {w}.', 'I have {w}.']],
      2: ['c', w('cake=bánh ngọt=🍰|car=ô tô=🚗|cat=con mèo=🐱|cup=cái cốc=🥤|cow=con bò=🐄'), ['I have {w}.', 'This is {w}.']],
      3: ['a', w('apple=quả táo=🍎|bag=cái túi=👜|hat=cái mũ=👒|can=cái lon=🥫|cat=con mèo=🐱'), ['This is my {n}.', 'This is {w}.']],
      4: ['d', w('dog=con chó=🐶|duck=con vịt=🦆|door=cái cửa=🚪|dinosaur=khủng long=🦕|doll=búp bê=🪆'), ['This is {w}.', 'I can see {w}.']],
      5: ['i', w('chips=khoai tây chiên=🍟|fish=con cá=🐟|milk=sữa=🥛|chicken=con gà=🐔|pig=con lợn=🐷'), ['I like {p}.']],
      6: ['e', w('bell=cái chuông=🔔|pen=bút mực=🖊️|pencil=bút chì=✏️|red=màu đỏ=🔴|egg=quả trứng=🥚'), ['It\'s {w}.', 'I have {w}.']],
      7: ['g', w('garden=khu vườn=🏡|goat=con dê=🐐|girl=bé gái=👧|grapes=chùm nho=🍇|guitar=đàn ghi-ta=🎸'), ['I can see {w}.', 'Look at the {n}.']],
      8: ['h', w('hair=tóc=💇|hand=bàn tay=✋|horse=con ngựa=🐴|hat=cái mũ=👒|house=ngôi nhà=🏠'), ['Look at the {n}.', 'Touch the {n}.']],
      9: ['o', w('clock=đồng hồ=⏰|lock=ổ khoá=🔒|pot=cái nồi=🍲|box=cái hộp=📦|dog=con chó=🐶'), ['I can see {w}.', 'This is {w}.']],
      10: ['m', w('mango=quả xoài=🥭|monkey=con khỉ=🐒|mother=mẹ=👩|mouse=con chuột=🐭|moon=mặt trăng=🌙'), ['That\'s {w}.', 'Look at the {n}.']],
      11: ['u', w('bus=xe buýt=🚌|sun=mặt trời=☀️|truck=xe tải=🚚|duck=con vịt=🦆|cup=cái cốc=🥤'), ['Look at the {n}.', 'I can see the {n}.']],
      12: ['l', w('leaf=chiếc lá=🍃|lemon=quả chanh=🍋|lion=sư tử=🦁|lamp=cái đèn=💡|lock=ổ khoá=🔒'), ['Look at the {n}.', 'That\'s {w}.']],
      13: ['n', w('noodles=mì=🍜|nuts=hạt=🥜|nurse=y tá=👩‍⚕️|nose=mũi=👃|nest=tổ chim=🪺'), ['Look at the {n}.', 'I can see the {n}.']],
      14: ['t', w('tiger=con hổ=🐯|turtle=con rùa=🐢|teddy bear=gấu bông=🧸|train=tàu hoả=🚂|tomato=cà chua=🍅'), ['I can see {w}.', 'That\'s {w}.']],
      15: ['f', w('face=khuôn mặt=🙂|father=bố=👨|foot=bàn chân=🦶|football=bóng đá=⚽|fish=con cá=🐟'), ['Point to the {n}.', 'Look at the {n}.']],
      16: ['w', w('water=nước=💧|window=cửa sổ=🪟|watch=đồng hồ đeo tay=⌚|whale=cá voi=🐋|watermelon=dưa hấu=🍉'), ['Look at the {n}.', 'I can see the {n}.']],
    },
    2: {
      1: ['p', w('popcorn=bỏng ngô=🍿|pizza=bánh pizza=🍕|pasta=mì Ý=🍝|pear=quả lê=🍐|pineapple=quả dứa=🍍'), ['The {n} is yummy.']],
      2: ['k', w('kite=con diều=🪁|bike=xe đạp=🚲|kitten=mèo con=🐱|key=chìa khoá=🔑|kangaroo=chuột túi=🦘'), ['I can see {w}.', 'Look at the {n}.']],
      3: ['s', w('sea=biển=🌊|sun=mặt trời=☀️|sailboat=thuyền buồm=⛵|star=ngôi sao=⭐|snail=con ốc sên=🐌'), ["Let's look at the {n}."]],
      4: ['r', w('rainbow=cầu vồng=🌈|river=dòng sông=🏞️|road=con đường=🛣️|rabbit=con thỏ=🐰|rose=hoa hồng=🌹'), ['I can see {w}.', 'Look at the {n}.']],
      5: ['q', w('question=câu hỏi=❓|square=hình vuông=🟥|queen=nữ hoàng=👸|book=quyển sách=📘|pencil=bút chì=✏️'), ['Look at the {n}.', 'I can see {w}.']],
      6: ['x', w('box=cái hộp=📦|fox=con cáo=🦊|ox=con bò đực=🐂|cow=con bò sữa=🐄|pig=con lợn=🐷'), ['Is there {w}? Yes, there is.', 'I can see {w}.']],
      7: ['j', w('jigsaw=mảnh ghép hình=🧩|juice=nước ép=🧃|jeans=quần bò=👖|jar=cái lọ=🫙|jet=máy bay phản lực=✈️'), ['Look at the {n}.', 'I can see the {n}.']],
      8: ['v', w('van=xe tải nhỏ=🚐|village=ngôi làng=🏘️|volleyball=bóng chuyền=🏐|violin=đàn vi-ô-lông=🎻|volcano=núi lửa=🌋'), ['Can you draw {w}? Yes, I can.', 'Look at the {n}.']],
      9: ['y', w('yo-yo=con quay yo-yo=🪀|yarn=cuộn len=🧶|yam=củ khoai=🍠|apple=quả táo=🍎|banana=quả chuối=🍌'), ['Look at the {n}.', 'I want the {n}, please.']],
      10: ['z', w('zebra=ngựa vằn=🦓|monkey=con khỉ=🐒|lion=sư tử=🦁|elephant=con voi=🐘|giraffe=hươu cao cổ=🦒'), ['I like the {n}.', 'Look at the {n}.']],
      11: ['i', w('sliding=chơi cầu trượt=🛝|riding a bike=đạp xe=🚴|driving a car=lái ô tô=🚗|running=chạy=🏃|swimming=bơi=🏊'), ["They're {n}.", 'I like {n}.']],
      12: ['a', w('cake=bánh ngọt=🍰|grapes=nho=🍇|cupcake=bánh nướng nhỏ=🧁|plate=cái đĩa=🍽️|ice cream=kem=🍦'), ['The {n} is over there.', 'Look at the {n}.']],
      13: ['n', w('eleven=mười một=11|twelve=mười hai=12|thirteen=mười ba=13|fourteen=mười bốn=14|fifteen=mười lăm=15'), ["What number is it? It's {n}.", 'Number {n}.']],
      14: ['er', w('brother=anh / em trai=👦|sister=chị / em gái=👧|grandmother=bà=👵|grandfather=ông=👴|baby=em bé=👶'), ['This is my {n}.', 'Look at my {n}.']],
      15: ['sh', w('shoes=đôi giày=👟|shorts=quần đùi=🩳|T-shirt=áo phông=👕|dress=váy=👗|socks=đôi tất=🧦'), ['Where is the {n}? Over there.', 'I like the {n}.']],
      16: ['t', w('tent=cái lều=⛺|teapot=ấm trà=🫖|tree=cái cây=🌳|fire=đống lửa=🔥|blanket=cái chăn=🛏️'), ['Look at the {n}.', 'I can see the {n}.']],
    },
  };
  // vài mẫu câu cần dạng số nhiều / không đếm được
  const PL = { pig: 'pigs', chicken: 'chicken', fish: 'fish', chips: 'chips', milk: 'milk' };
  const NOART = new Set(['red', 'mother', 'father', 'noodles', 'nuts', 'grapes', 'chips', 'milk', 'water', 'juice', 'jeans', 'popcorn', 'pasta', 'football', 'hair', 'sun', 'moon', 'sea', 'volleyball', 'yarn', 'shoes', 'shorts', 'socks']);
  const VERBY = /ing\b/;
  const an = e => (NOART.has(e) ? (/^(mother|father)$/.test(e) ? 'my ' : /^(sun|moon|sea)$/.test(e) ? 'the ' : '') : /^[aeiou]/.test(e) ? 'an ' : 'a ') + e;
  const fill = (tpl, e) => {
    if (/\{w\}/.test(tpl) && NOART.has(e) && !/^(red|mother|father)$/.test(e)) tpl = 'Look at the {n}.';
    if (e === 'red') tpl = "It's red.";
    if (/are|is \{n\}|Where is/.test(tpl) && /^(shoes|shorts|socks)$/.test(e)) tpl = 'Where are the {n}? Over there.';
    if (/^The \{n\} is/.test(tpl) && e === 'grapes') tpl = 'The {n} are over there.';
    return tpl.replace('{w}', an(e)).replace('{n}', e).replace('{p}', PL[e] || e);
  };
  const pic = x => `<span class="big-emo">${x[2]}</span>`;
  const uniqPic = L => [...new Map(L.map(x => [x[2], x])).values()];
  const others = (L, x, n) => sample(uniqPic(L).filter(y => y[2] !== x[2] && y[0] !== x[0]), n);
  const NUMW = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
  const COUNT = [['apple', '🍎'], ['ball', '⚽'], ['book', '📘'], ['car', '🚗'], ['cat', '🐱'], ['dog', '🐶'], ['duck', '🦆'], ['star', '⭐'], ['kite', '🪁'], ['banana', '🍌']];
  const COL = [['red', '🔴', 'đỏ'], ['blue', '🔵', 'xanh dương'], ['green', '🟢', 'xanh lá'], ['yellow', '🟡', 'vàng'], ['black', '⚫', 'đen'], ['orange', '🟠', 'cam'], ['brown', '🟤', 'nâu']];
  const KID = ['Lan', 'Mai', 'Nam', 'Minh', 'Bill', 'Lucy', 'Ben', 'Mary'];
  const S = (q, say) => Object.assign(q, { say, lang: 'en-US', listen: true });

  /** các dạng câu nghe; L = từ của Unit, T = mẫu câu */
  const LISTEN = [
    (L) => { const x = pick(L); return S(Q('🎧 Nghe từ rồi chọn tranh đúng.', pic(x), others(L, x, 3).map(pic), `Từ vừa đọc: <b>${x[0]}</b> – ${x[1]}.`), x[0]); },
    (L, T) => { const x = pick(L), s = fill(pick(T), x[0]); return S(Q('🎧 Nghe câu rồi chọn tranh đúng.', pic(x), others(L, x, 3).map(pic), `Câu vừa đọc: <b>${s}</b> (${x[0]} = ${x[1]})`), s); },
    (L, T) => { const x = pick(L), ok = Math.random() < .5, y = ok ? x : others(L, x, 1)[0] || x, same = x === y, s = fill(pick(T), x[0]); return S(Q(`${pic(y)}<br>🎧 Nghe câu. Câu có nói đúng về tranh không?`, same ? '✓ Đúng' : '✗ Sai', [same ? '✗ Sai' : '✓ Đúng'], `Câu vừa đọc: <b>${s}</b> Trong tranh là ${y[0]} (${y[1]}).`), s); },
    (L) => { const x = pick(L); return S(Q('🎧 Nghe rồi chọn từ con nghe được.', x[0], others(L, x, 3).map(y => y[0]), `<b>${x[0]}</b> = ${x[1]} ${x[2]}`), x[0]); },
  ];
  /** nghe số lượng / màu / hội thoại ngắn: dùng cho bài Listening và ôn tập */
  const EXTRA = [
    () => { const [e, em] = pick(COUNT), n = ri(2, 6), row = k => `<span class="cnt-emo">${em.repeat(k)}</span>`; const s = `I can see ${NUMW[n]} ${e}s.`; return S(Q('🎧 Nghe câu rồi chọn tranh có đúng số đồ vật.', row(n), [n + 1, n - 1, n + 2].map(row), `Câu vừa đọc: <b>${s}</b> (${NUMW[n]} = ${n})`), s); },
    () => { const c = pick(COL), s = `It's ${c[0]}.`; return S(Q('🎧 Nghe câu rồi chọn màu đúng.', `<span class="big-emo">${c[1]}</span>`, sample(COL.filter(x => x !== c), 3).map(x => `<span class="big-emo">${x[1]}</span>`), `Câu vừa đọc: <b>${s}</b> (${c[0]} = màu ${c[2]})`), s); },
    () => { const F = [['apples', '🍎'], ['bananas', '🍌'], ['fish', '🐟'], ['milk', '🥛'], ['chips', '🍟'], ['noodles', '🍜']], n = pick(KID), f = pick(F), s = `Hello, I'm ${n}. I like ${f[0]}.`; return S(Q(`🎧 Nghe bạn ${n} nói. Bạn ấy thích gì?`, `<span class="big-emo">${f[1]}</span>`, sample(F.filter(x => x !== f), 3).map(x => `<span class="big-emo">${x[1]}</span>`), `Câu vừa đọc: <b>${s}</b>`), s); },
    () => { const n = pick(KID), a = ri(6, 9), s = `Hi! My name is ${n}. I'm ${NUMW[a]}.`; return S(Q(`🎧 Nghe bạn ${n} giới thiệu. Bạn ấy mấy tuổi?`, String(a), [a + 1, a - 1, a === 9 ? 5 : 10].map(String), `Câu vừa đọc: <b>${s}</b> (${NUMW[a]} = ${a})`), s); },
  ];
  /** câu không nghe: chữ cái đầu, ghép nghĩa, điền chữ */
  const READ = [
    (L) => { const x = pick(L); return Q(`${pic(x)}<br>Đây là gì?`, x[0], others(L, x, 3).map(y => y[0]), `${x[2]} = <b>${x[0]}</b> (${x[1]})`); },
    (L) => { const x = pick(L); return Object.assign(Q(`“${x[0]}” là tranh nào?`, pic(x), others(L, x, 3).map(pic), `${x[0]} = ${x[1]}`), { say: x[0], lang: 'en-US' }); },
    (L) => { const x = pick(L.filter(y => /^[a-z]{3,8}$/.test(y[0]))) || L[0], i = ri(0, x[0].length - 1), c = x[0][i]; return Q(`${pic(x)}<br>Điền chữ cái còn thiếu: <b>${x[0].slice(0, i)}_${x[0].slice(i + 1)}</b>`, c, sample([...'abcdefghiklmnoprstuvw'].filter(y => y !== c), 3), `${x[0]} (${x[1]})`); },
    (L, T, k) => { const all = Object.values(U[1]).concat(Object.values(U[2])).flatMap(u => u[1]).filter(y => /^[a-z]+$/.test(y[0])), has = L.filter(y => y[0][0] === k[0] && /^[a-z]+$/.test(y[0])); if (k.length > 1 || !has.length) return null; const x = pick(has); return Q(`Từ nào bắt đầu bằng chữ <b>${k.toUpperCase()}</b>?`, x[0], sample([...new Set(all.filter(y => y[0][0] !== k).map(y => y[0]))], 3), `<b>${x[0]}</b> (${x[1]}) bắt đầu bằng chữ ${k.toUpperCase()}.`); },
  ];
  const till = (f, ...a) => { for (let i = 0; i < 20; i++) { const q = f(...a); if (q && q.ch.length > 1) return q; } return LISTEN[0](a[0]); };
  const unitsOf = (g, title) => { const m = title.match(/Unit (\d+)/i); if (m) return [+m[1]]; const f = title.match(/Funtime (\d)/i) || title.match(/Review (\d)/i); if (!f) return null; const k = +f[1]; return /Funtime/i.test(title) ? [4 * k - 3, 4 * k - 2] : [4 * k - 3, 4 * k - 2, 4 * k - 1, 4 * k]; };
  const bankOf = (g, us) => [...new Map(us.flatMap(u => U[g][u] ? U[g][u][1] : []).map(x => [x[0], x])).values()];

  /** bài nối tranh với từ: 4 cặp */
  function pairQ(g, title) {
    const us = unitsOf(g, title) || Object.keys(U[g]).map(Number), L = sample(uniqPic(bankOf(g, us)), 4), R = shuf(L);
    return { type: 'pair', q: '🔗 Nối tranh với từ đúng: chạm một tranh rồi chạm một từ.', left: L.map(x => x[2]), right: R.map(x => x[0]), ans: L.map(x => R.indexOf(x)), rsay: true, ex: L.map(x => `${x[2]} ${x[0]} = ${x[1]}`).join(' · ') };
  }

  const _en = enGenFor;
  enGenFor = function (grade, title, lessonTitle) {
    const base = _en(grade, title, lessonTitle);
    if (grade > 2) return base;
    const us = unitsOf(grade, title); if (!us || !us.every(u => U[grade][u])) return base;
    const L = lessonTitle || title, isL = /Listening/i.test(L), many = us.length > 1;
    return () => {
      const u = U[grade][pick(us)], x = Math.random();
      if (isL) return x < .75 ? till(pick(LISTEN), u[1], u[2]) : pick(EXTRA)();
      if (x < .3) return till(pick(LISTEN), u[1], u[2]);
      if (x < (many ? .45 : .35)) return pick(EXTRA)();
      return till(pick(READ), u[1], u[2], u[0]);
    };
  };
  window.EN12 = { U, pairQ, bankOf, unitsOf, listen: (g, us) => { const u = U[g][pick(us)]; return Math.random() < .7 ? till(pick(LISTEN), u[1], u[2]) : pick(EXTRA)(); } };
})();
