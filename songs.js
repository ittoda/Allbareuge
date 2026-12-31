/* ---------- 동요 듣기: 저작권이 끝난 전래·고전 동요를 앱이 직접 연주 (녹음 파일 없음) ---------- */
// 음표: 이름+옥타브/박자 (박자 없으면 1박). 한 줄 = [가사, 음표들]
var SONGS=[
 {id:'nb',rg:'kr',fl:'🇰🇷',nl:'ko',ko:'나비야',en:'Butterfly (Korean)',bpm:112,L:[
  ['나비야 나비야','G4 E4 E4/2 F4 D4 D4/2'],['이리 날아오너라','C4 D4 E4 F4 G4 G4 G4/2'],
  ['노랑나비 흰나비','G4 E4 E4 E4 F4 D4 D4/2'],['춤을 추며 오너라','C4 E4 G4 G4 E4 E4 E4/2'],
  ['봄바람에 꽃잎도','D4 D4 D4 D4 D4 E4 F4/2'],['방긋방긋 웃으며','E4 E4 E4 E4 E4 F4 G4/2'],
  ['참새도 짹짹짹','G4 E4 E4/2 F4 D4 D4/2'],['노래하며 춤춘다','C4 E4 G4 G4 E4 E4 E4/2']]},
 {id:'jj',rg:'kr',fl:'🇰🇷',nl:'ko',src:1,ko:'자장가',en:'Korean Lullaby (Jajang-ga)',bpm:96,ab:3,L:[['자장 자장 자장 자장','E4/.5 E4 A4/.5 A4 A4/.5 A4 A4/.5 C5'],['우리 아기 잘도 잔다','C5/.5 C5 C5/.5 A4/.5 E4/.5 A4/.5 A4 A4/.5 A4'],['자장 자장 자장 자장','E4/.5 E4 A4/.5 A4 A4/.5 A4 A4/.5 C5'],['우리 아기 곱게 잔다','E4/.5 E4 A4/.5 A4/.5 C5/.5 A4/.5 A4 A4/.5 A4'],['뒷집 개야 짖지 마라','C5/.5 C5 C5/.5 A4/.5 E4/.5 A4/.5 A4 A4/.5 C5'],['우리 아기 잠 안 잔다','E4/.5 E4 A4/.5 A4/.5 C5/.5 A4/.5 A4 A4/.5 A4'],['자장 자장 자장 자장','E4/.5 E4 A4/.5 A4 A4/.5 A4 A4/.5 C5'],['우리 아기 곱게 잔다','E4/.5 E4 A4/.5 A4/.5 C5/.5 A4/.5 A4 A4/.5 A4'],['금자동아 은자동아','E4/.5 E4 A4/.5 A4 A4/.5 A4 A4/.5 C5'],['우리 아기 잘도 잔다','C5/.5 C5 C5/.5 A4/.5 E4/.5 A4/.5 A4 A4/.5 A4'],['금을 주면 너를 사며','C5/.5 C5 C5/.5 A4/.5 E4/.5 A4/.5 A4 A4/.5 C5'],['은을 주면 너를 사랴','E4/.5 E4 A4/.5 A4/.5 C5/.5 A4/.5 A4 A4/.5 A4'],['자장 자장 자장 자장','E4/.5 E4 A4/.5 A4 A4/.5 A4 A4/.5 C5'],['우리 아기 곱게 잔다','E4/.5 E4 A4/.5 A4/.5 C5/.5 A4/.5 A4 A4/.5 A4']]},
 {id:'dr',rg:'kr',fl:'🇰🇷',nl:'ko',src:1,ko:'도리도리 짝짜꿍',en:'Dori-dori Jjakjjakkung',bpm:126,ab:3,L:[['도리 도리 도리 도리','E4/.5 E4 A4/.5 A4 A4/.5 A4 A4/.5 A4'],['쥔 쥔 쥔 쥔','E4/1.5 A4/1.5 A4/1.5 G4/1.5'],['쪼막 쪼막 쪼막 쪼막','A4/.5 A4 C5/.5 C5 A4/.5 A4 A4/.5 A4'],['홀룰래비 홀룰래비','A4 C5/.5 D5 C5/.5 A4 C5/.5 D5 C5/.5'],['짝짜꿍 짝짜꿍','E4 E4/.5 A4/1.5 A4 A4/.5 G4/1.5'],['짝짜꿍 짝짜꿍','E4 E4/.5 A4/1.5 A4 A4/.5 A4/1.5']]},
 {id:'ns',rg:'kr',fl:'🇰🇷',nl:'ko',src:1,ko:'내 손은 약손',en:'My Hand Is a Healing Hand',bpm:112,ab:3,L:[['울 애기 배는 똥배고','E4/.5 E4/.5 E4/.5 A4/.5 A4 A4 A4/.5 A4/1.5'],['내 손은 약손이다','E4/1.5 A4/.5 A4 A4/.5 A4/.5 E4/.5 E4/.5 E4'],['쑥쑥 내려가라','E4/1.5 A4/1.5 A4/.5 A4/.5 A4/.5 R/1.5'],['울 애기 배는 똥배고','E4/.5 E4/.5 E4/.5 A4/.5 A4 A4 A4/.5 A4/1.5'],['내 손은 약손이다','E4/1.5 A4/.5 A4 A4/.5 A4/.5 E4/.5 E4/.5 E4'],['쑥쑥 내려가라','E4/1.5 A4/1.5 A4/.5 A4/.5 A4/.5 R/1.5']]},
 {id:'jm',rg:'kr',fl:'🇰🇷',nl:'ko',src:1,ko:'잠자리 꽁꽁',en:'Dragonfly, Stay Still',bpm:120,ab:3,L:[['잠자리 꽁꽁','E4/.5 A4/2 G4/.5 A4 G4/.5 E4/1.5'],['꼼자리 꽁꽁','E4/.5 A4/2 G4/.5 A4 G4/.5 E4/1.5'],['이리 와라 꽁꽁','A4 G4/.5 E4 C5/.5 A4 G4/.5 E4/1.5'],['저리 가라 꽁꽁','A4 G4/.5 E4 C5/.5 A4 G4/.5 E4/1.5']]},
 {id:'hy',rg:'kr',fl:'🇰🇷',nl:'ko',src:1,ko:'해야 해야 나오너라',en:'Sun, Sun, Come Out',bpm:126,ab:3,L:[['해야 해야 나오너라','C5/.5 C5 A4/.5 A4 A4/.5 A4 A4/.5 G4'],['짐치국에 밥 말아 묵고','A4 C5/.5 C5/.5 A4 A4/.5 A4/.5 A4/.5 A4/.5 G4'],['장기 치고 나오너라','C5 A4/.5 A4/.5 A4 A4/.5 A4/.5 A4/.5 G4/1.5'],['해야 해야 나오너라','C5/.5 C5 A4/.5 A4 A4/.5 A4 A4/.5 G4'],['짐치국에 밥 말아 묵고','A4 C5/.5 C5/.5 A4 A4/.5 A4/.5 A4/.5 A4/.5 G4'],['장기 치고 나오너라','C5 A4/.5 A4/.5 A4 A4/.5 A4/.5 A4/.5 G4/1.5']]},
 {id:'dk',rg:'kr',fl:'🇰🇷',nl:'ko',src:1,ko:'두꺼비집이 여물까',en:'Toad House in the Sand',bpm:120,ab:3,L:[['두꺼비집이 여물까','C5/.5 C5/.5 C5/.5 A4 E4/.5 A4/.5 A4 A4/1.5'],['까치집이 여물까','C5 C5/.5 A4 E4/.5 A4/.5 A4 A4/1.5'],['두꺼비는 집 짓고','C5/.5 C5/.5 C5/.5 A4 E4/.5 A4/.5 A4 A4/1.5'],['황새는 물 긷고','C5/.5 C5/.5 C5/.5 A4 E4/.5 A4/.5 A4 A4/1.5'],['동구바리 쨍쨍','C5/.5 C5/.5 C5/.5 A4 E4/.5 A4/.5 A4 A4/1.5'],['큰 애기는 밖으로','C5/.5 C5/.5 C5/.5 A4 E4/.5 A4/.5 A4 A4/1.5'],['작은 애기 안으로','C5/.5 C5/.5 C5/.5 A4 E4/.5 A4/.5 A4 A4/1.5'],['동구바리 쨍쨍','C5/.5 C5/.5 C5/.5 A4 E4/.5 A4/.5 A4 A4/1.5'],['까치가 밟아도 딴딴','C5/.5 C5/.5 C5/.5 A4 E4/.5 A4/.5 A4 A4/1.5'],['황소가 밟아도 탄탄','C5/.5 C5/.5 C5/.5 A4 E4/.5 A4/.5 A4 A4/1.5']]},
 {id:'bh',rg:'kr',fl:'🇰🇷',nl:'ko',src:1,ko:'별 하나 나 하나',en:'One Star, One Me',bpm:132,ab:2,L:[['별 하나 내 하나','A4 A4/.5 A4/.5 A4/.5 A4/.5 G4'],['별 둘이 내 둘이','A4 A4/.5 A4/.5 A4 A4/.5 G4/.5'],['별 서이 내 서이','A4 A4/.5 A4/.5 A4 A4/.5 G4/.5'],['별 너이 내 너이','A4 A4/.5 A4/.5 A4 A4/.5 G4/.5'],['별 다섯 내 다섯','A4 A4/.5 A4/.5 A4/.5 A4/.5 G4'],['별 여섯 내 여섯','A4 A4/.5 A4/.5 A4/.5 A4/.5 G4'],['별 일곱 내 일곱','A4 A4/.5 A4/.5 A4/.5 A4/.5 G4'],['별 여덟 내 여덟','A4 A4/.5 A4/.5 A4/.5 A4/.5 G4'],['별 아홉 내 아홉','A4 A4/.5 A4/.5 A4/.5 A4/.5 G4'],['별 열 내 열','A4 A4 A4/.5 G4/1.5']]},
 {id:'ba',rg:'kr',fl:'🇰🇷',nl:'ko',src:1,ko:'불아 불아',en:'Bura Bura (Baby Balance Song)',bpm:104,ab:3,L:[['불아 불아 불어라','E4/.5 E4 A4/.5 A4 A4/.5 A4 A4/1.5'],['불불 불어라','C5/1.5 A4/.25 G4/.25 E4 A4/.5 A4 A4/.5 R'],['이 쇠가 어디 쇠냐','D5/1.5 D5/.5 D5 D5/.5 C5 A4/.25 G4/.25 E4'],['경상도 초량 쇨세','A4 C5/.5 A4/.5 A4 A4/.5 A4 A4/.5 G4'],['석수 값이 얼마냐','E4/.5 E4 A4/.5 A4 A4/.5 A4 A4/1.5'],['갱피 서 되 서 말일세','C5/.5 D5/.25 C5/.25 A4/.5 E4/.5 A4 A4/.5 A4/.5 A4/.5 G4/.5 R'],['불불 불어라','E4/1.5 A4/.25 E4/.25 A4 A4/.5 A4 A4/1.5'],['불 불 불어라','C5/.5 A4/.25 G4/.25 E4/.5 A4/1.5 A4/.5 A4 A4/.5 R']]},
 {id:'ib',rg:'kr',fl:'🇰🇷',nl:'ko',src:1,ko:'아이보개',en:'Babysitter Song (Aibogae)',bpm:120,ab:3,L:[['해 넘어간다 밥 해라','A4/.5 A4/.5 A4/.5 A4 A4/.5 A4 G4/.5 E4/1.5'],['애기 운다 젖 줘라','A4 A4/.5 A4 A4/.5 A4 G4/.5 E4/1.5'],['안아줘도 깽깽','A4 G4/.5 E4 C5/.5 A4 G4/.5 E4/1.5'],['업어줘도 깽깽','A4 G4/.5 E4 C5/.5 A4 G4/.5 E4/1.5'],['성났다 골났다','A4/.5 A4/.5 A4/.5 A4 A4/.5 A4 G4/.5 E4/1.5'],['호박죽을 끓여라','A4 A4/.5 A4 A4/.5 A4 G4/.5 E4/1.5'],['너 먹자고 끓였니','A4 G4/.5 E4 C5/.5 A4 G4/.5 E4/1.5'],['나 먹자고 끓였니','A4 G4/.5 E4 C5/.5 A4 G4/.5 E4/1.5']]},
 {id:'dm',rg:'kr',fl:'🇰🇷',nl:'ko',src:1,ko:'동무 동무 일천 동무',en:'Friends, A Thousand Friends',bpm:126,ab:3,L:[['동무 동무 일천 동무','A4 A4/.5 A4 A4/.5 A4 G4/.5 E4/.5 E4'],['하늘같이 높은 동무','C5/.5 C5 A4 A4/.5 A4 G4/.5 E4/.5 E4'],['동무 동무 일천 동무','A4 A4/.5 A4 A4/.5 A4 G4/.5 E4/.5 E4'],['당사실로 맺은 동무','C5/.5 C5 A4 A4/.5 A4 G4/.5 E4/.5 E4'],['서해같이 깊은 동무','A4 A4/.5 A4 A4/.5 A4 G4/.5 E4/.5 E4'],['구름같이 뭉친 동무','C5/.5 C5 A4 A4/.5 A4 G4/.5 E4/.5 E4'],['새붓으로 그린 동무','A4 A4/.5 A4 A4/.5 A4 G4/.5 E4/.5 E4'],['옥색으로 새긴 동무','C5/.5 C5 A4 A4/.5 A4 G4/.5 E4/.5 E4']]},
 {id:'sy',rg:'kr',fl:'🇰🇷',nl:'ko',src:1,ko:'새야 새야',en:'Bird, Bird, Blue Bird',bpm:84,ab:5,L:[['새야 새야 파랑새야','F4 C4 G4 F4/2 G4 F4 C4 C4/2'],['녹두밭에 앉지 마라','G4 C5 G4 G4/2 G4 F4 C4 C4/2'],['녹두꽃이 떨어지면','F4 C4 G4 F4/2 G4 F4 C4 C4/2'],['청포 장수 울고 간다','G4 C5 G4 G4/2 G4 F4 C4 C4/2']]},
 {id:'ar',rg:'kr',fl:'🇰🇷',nl:'ko',src:1,ko:'아리랑',en:'Arirang',bpm:96,ab:4.5,L:[['아리랑 아리랑 아라리요','C4/2.5 D4/.5 C4 D4/.5 F4/2.5 G4/.5 F4 G4/.5 A4/1.5 G4/.5 A4/.5 G4/.5 F4 D4/.5 C4/2.5 D4/.5 C4/.5 D4/.5 R/.5'],['아리랑 고개로 넘어간다','F4/2.5 G4/.5 F4 G4/.5 A4 G4/.5 F4 D4/.5 C4 D4/.5 F4/2.5 G4/.5 F4/1.5 F4/3 R/1.5'],['나를 버리고 가시는 임은','C5/3 C5/1.5 C5/1.5 A4/1.5 G4/1.5 A4/1.5 G4 A4/.5 F4 D4/.5 C4/2.5 D4/.5 C4/.5 D4/.5 R/.5'],['십 리도 못 가서 발병 난다','F4/2.5 G4/.5 F4 G4/.5 A4 G4/.5 F4 D4/.5 C4 D4/.5 F4/2.5 G4/.5 F4/1.5 F4/3 R/1.5'],['아리랑 아리랑 아라리요','C4/2.5 D4/.5 C4 D4/.5 F4/2.5 G4/.5 F4 G4/.5 A4/1.5 G4/.5 A4/.5 G4/.5 F4 D4/.5 C4/2.5 D4/.5 C4/.5 D4/.5 R/.5'],['아리랑 고개로 넘어간다','F4/2.5 G4/.5 F4 G4/.5 A4 G4/.5 F4 D4/.5 C4 D4/.5 F4/2.5 G4/.5 F4/1.5 F4/3 R/1.5'],['청천 하늘엔 잔별도 많고','C5/3 C5/1.5 C5/1.5 A4/1.5 G4/1.5 A4/1.5 G4 A4/.5 F4 D4/.5 C4/2.5 D4/.5 C4/.5 D4/.5 R/.5'],['이내 가슴엔 희망도 많다','F4/2.5 G4/.5 F4 G4/.5 A4 G4/.5 F4 D4/.5 C4 D4/.5 F4/2.5 G4/.5 F4/1.5 F4/3 R/1.5'],['아리랑 아리랑 아라리요','C4/2.5 D4/.5 C4 D4/.5 F4/2.5 G4/.5 F4 G4/.5 A4/1.5 G4/.5 A4/.5 G4/.5 F4 D4/.5 C4/2.5 D4/.5 C4/.5 D4/.5 R/.5'],['아리랑 고개로 넘어간다','F4/2.5 G4/.5 F4 G4/.5 A4 G4/.5 F4 D4/.5 C4 D4/.5 F4/2.5 G4/.5 F4/1.5 F4/3 R/1.5']]},
 {id:'dj',rg:'kr',fl:'🇰🇷',nl:'ko',src:1,ko:'도라지 타령',en:'Doraji (Bellflower Song)',bpm:96,ab:4.5,L:[['도라지 도라지 백도라지','A4/1.5 A4/1.5 A4/1.5 A4/2.5 G4/.5 F4/1.5 C5/3 D5 C5/.5 A4/2.5 G4/.5 F4/1.5'],['심심산천에 백도라지','G4 A4/.5 A4/1.5 A4/1.5 G4 A4/.5 G4 F4/.5 D4/.5 C4 D4/1.5 F4/2.5 D4/.5 C4/3 R/1.5'],['에헤요 에헤요 에헤요','D4/1.5 D4 F4/.5 C4/1.5 D4/1.5 D4 F4/.5 C4/1.5 F4/1.5 F4/2.5 G4/.5 F4/3 G4/1.5'],['에헤라 난다 지화자 좋다','A4/1.5 A4/1.5 A4/1.5 A4/2.5 G4/.5 F4/1.5 C5 C5/.5 C5/1.5 D5 C5/.5 A4/2.5 G4/.5 F4/1.5'],['얼씨구 좋구나 내 사랑아','G4 A4/.5 A4/1.5 A4/1.5 G4 A4/.5 G4 F4/.5 D4/.5 C4 D4/1.5 F4/1.5 D4/1.5 C4/3 R/1.5'],['한두 뿌리만 캐어도','A4/1.5 A4/1.5 A4/1.5 A4/2.5 G4/.5 F4/1.5 C5/3 D5 C5/.5 A4/2.5 G4/.5 F4/1.5'],['대바구니 철철철 다 넘는다','G4 A4/.5 A4/1.5 A4/1.5 G4 A4/.5 G4 F4/.5 D4/.5 C4 D4/1.5 F4/2.5 D4/.5 C4/3 R/1.5'],['에헤요 에헤요 에헤요','D4/1.5 D4 F4/.5 C4/1.5 D4/1.5 D4 F4/.5 C4/1.5 F4/1.5 F4/2.5 G4/.5 F4/3 G4/1.5'],['에헤라 난다 지화자 좋다','A4/1.5 A4/1.5 A4/1.5 A4/2.5 G4/.5 F4/1.5 C5 C5/.5 C5/1.5 D5 C5/.5 A4/2.5 G4/.5 F4/1.5'],['얼씨구 좋구나 내 사랑아','G4 A4/.5 A4/1.5 A4/1.5 G4 A4/.5 G4 F4/.5 D4/.5 C4 D4/1.5 F4/1.5 D4/1.5 C4/3 R/1.5']]},
 {id:'tw',rg:'en',fl:'🇬🇧',nl:'en',ko:'반짝반짝 작은 별 (영어)',en:'Twinkle, Twinkle, Little Star',bpm:100,L:[
  ['Twinkle, twinkle, little star,','C4 C4 G4 G4 A4 A4 G4/2'],['How I wonder what you are!','F4 F4 E4 E4 D4 D4 C4/2'],
  ['Up above the world so high,','G4 G4 F4 F4 E4 E4 D4/2'],['Like a diamond in the sky.','G4 G4 F4 F4 E4 E4 D4/2'],
  ['Twinkle, twinkle, little star,','C4 C4 G4 G4 A4 A4 G4/2'],['How I wonder what you are!','F4 F4 E4 E4 D4 D4 C4/2']]},
 {id:'ml',rg:'en',fl:'🇺🇸',nl:'en',ko:'메리의 어린 양 (영어)',en:'Mary Had a Little Lamb',bpm:116,L:[
  ['Mary had a little lamb,','E4 D4 C4 D4 E4 E4 E4/2'],['Little lamb, little lamb,','D4 D4 D4/2 E4 G4 G4/2'],
  ['Mary had a little lamb, its','E4 D4 C4 D4 E4 E4 E4 E4'],['fleece was white as snow.','D4 D4 E4 D4 C4/4']]},
 {id:'rw',rg:'en',fl:'🇬🇧',nl:'en',ko:'노를 저어라 (영어)',en:'Row, Row, Row Your Boat',bpm:96,L:[
  ['Row, row, row your boat,','C4 C4 C4/.75 D4/.25 E4'],['Gently down the stream.','E4/.75 D4/.25 E4/.75 F4/.25 G4/2'],
  ['Merrily, merrily, merrily, merrily,','C5/.333 C5/.333 C5/.334 G4/.333 G4/.333 G4/.334 E4/.333 E4/.333 E4/.334 C4/.333 C4/.333 C4/.334'],['Life is but a dream.','G4/.75 F4/.25 E4/.75 D4/.25 C4/2']]},
 {id:'lb',rg:'en',fl:'🇬🇧',nl:'en',ko:'런던 다리 (영어)',en:'London Bridge Is Falling Down',bpm:112,L:[
  ['London Bridge is falling down,','G4 A4 G4 F4 E4 F4 G4/2'],['Falling down, falling down.','D4 E4 F4/2 E4 F4 G4/2'],
  ['London Bridge is falling down,','G4 A4 G4 F4 E4 F4 G4/2'],['My fair lady.','D4/2 G4/2 E4 C4/2']]},
 {id:'om',rg:'en',fl:'🇺🇸',nl:'en',ko:'맥도널드 할아버지 농장 (영어)',en:'Old MacDonald Had a Farm',bpm:120,L:[
  ['Old MacDonald had a farm,','C4 C4 C4 G3 A3 A3 G3/2'],['E-I-E-I-O!','E4 E4 D4 D4 C4/2'],
  ['And on his farm he had a cow,','G3 C4 C4 C4 G3 A3 A3 G3/2'],['E-I-E-I-O!','E4 E4 D4 D4 C4/2'],
  ['With a moo-moo here and a moo-moo there,','G3/.5 G3/.5 C4 C4 C4/2 G3/.5 G3/.5 C4 C4 C4/2'],
  ['Here a moo, there a moo, everywhere a moo-moo,','C4/.5 C4/.5 C4 C4/.5 C4/.5 C4 C4/.5 C4/.5 C4/.5 C4/.5 C4 C4'],
  ['Old MacDonald had a farm,','C4 C4 C4 G3 A3 A3 G3/2'],['E-I-E-I-O!','E4 E4 D4 D4 C4/2']]},
 {id:'it',rg:'en',fl:'🇺🇸',nl:'en',ko:'작은 거미 (영어)',en:'The Itsy Bitsy Spider',bpm:108,L:[
  ['The itsy bitsy spider','G3/.5 C4 C4/.5 C4 D4/.5 E4 E4/.5'],['climbed up the water spout.','E4 D4/.5 C4 D4/.5 E4 C4/1.5'],
  ['Down came the rain','E4 E4/.5 F4 G4/1.5'],['and washed the spider out.','G4 F4/.5 E4 F4/.5 G4 E4/1.5'],
  ['Out came the sun','C4 C4/.5 D4 E4/1.5'],['and dried up all the rain,','E4 D4/.5 C4 D4/.5 E4 C4/1.5'],
  ['And the itsy bitsy spider','G3/.5 G3/.5 C4 C4/.5 C4 D4/.5 E4 E4/.5'],['climbed up the spout again.','E4 D4/.5 C4 D4/.5 E4 C4/1.5']]},
 {id:'hc',rg:'en',fl:'🇬🇧',nl:'en',ko:'따끈따끈 빵 (영어)',en:'Hot Cross Buns',bpm:104,L:[
  ['Hot cross buns! Hot cross buns!','E4 D4 C4/2 E4 D4 C4/2'],['One a penny, two a penny,','C4/.5 C4/.5 C4/.5 C4/.5 D4/.5 D4/.5 D4/.5 D4/.5'],['Hot cross buns!','E4 D4 C4/2']]},
 {id:'to',rg:'en',fl:'🇬🇧',nl:'en',ko:'이 할아버지 (영어)',en:'This Old Man',bpm:116,L:[
  ['This old man, he played one,','G4 E4 G4/2 G4 E4 G4/2'],['He played knick-knack on my thumb;','A4 G4 F4 E4 D4 E4 F4/2'],
  ['With a knick-knack paddywhack, give a dog a bone,','G4/.5 G4/.5 G4 C4 C4 C4/.5 C4/.5 C4/.5 D4/.5 E4/.5 F4/.5 G4/2'],['This old man came rolling home.','G4 D4 D4 F4 E4 D4 C4/2']]},
 {id:'yd',rg:'en',fl:'🇺🇸',nl:'en',ko:'양키 두들 (영어)',en:'Yankee Doodle',bpm:120,L:[
  ['Yankee Doodle went to town, a-','C4 C4 D4 E4 C4 E4 D4 G3'],['riding on a pony;','C4 C4 D4 E4 C4/2 B3/2'],
  ['Stuck a feather in his cap and','C4 C4 D4 E4 F4 E4 D4 C4'],['called it macaroni.','B3 G3 A3 B3 C4/2 C4/2']]},
 {id:'jb',rg:'en',fl:'🇺🇸',nl:'en',ko:'징글벨 (영어)',en:'Jingle Bells',bpm:120,L:[
  ['Jingle bells, jingle bells,','E4 E4 E4/2 E4 E4 E4/2'],['Jingle all the way!','E4 G4 C4 D4 E4/4'],
  ['Oh, what fun it is to ride','F4 F4 F4 F4 F4 E4 E4'],['in a one-horse open sleigh, hey!','E4/.5 E4/.5 E4 D4 D4 E4 D4/2 G4/2'],
  ['Jingle bells, jingle bells,','E4 E4 E4/2 E4 E4 E4/2'],['Jingle all the way!','E4 G4 C4 D4 E4/4'],
  ['Oh, what fun it is to ride','F4 F4 F4 F4 F4 E4 E4'],['in a one-horse open sleigh!','E4/.5 E4/.5 G4 G4 F4 D4 C4/4']]},
 {id:'sk',rg:'jp',fl:'🇯🇵',nl:'ja',ko:'벚꽃 벚꽃 (일본)',en:'Sakura Sakura (Japanese folk)',bpm:72,L:[
  ['さくら さくら','A4 A4 B4/2 A4 A4 B4/2'],['やよいの空は','A4 B4 C5 B4 A4 B4/.5 A4/.5 F4/2'],
  ['見わたす限り','E4 C4 E4 F4 E4 E4/.5 C4/.5 B3/2'],['かすみか雲か','A4 B4 C5 B4 A4 B4/.5 A4/.5 F4/2'],
  ['匂いぞ出ずる','E4 C4 E4 F4 E4 E4/.5 C4/.5 B3/2'],['いざや いざや','A4 A4 B4/2 A4 A4 B4/2'],['見にゆかん','E4 F4 B4/.5 A4/.5 F4 E4/4']]},
 {id:'cc',rg:'jp',fl:'🇯🇵',nl:'ja',ko:'나비야 (일본 노래)',en:'Chōchō (Japanese)',bpm:112,L:[
  ['ちょうちょう ちょうちょう','G4 E4 E4/2 F4 D4 D4/2'],['菜の葉にとまれ','C4 D4 E4 F4 G4 G4 G4/2'],
  ['菜の葉にあいたら','G4 E4 E4 E4 F4 D4 D4 D4'],['桜にとまれ','C4 E4 G4 G4 E4 E4 E4/2'],
  ['桜の花の','D4 D4 D4 D4 D4 E4 F4/2'],['花から花へ','E4 E4 E4 E4 E4 F4 G4/2'],
  ['とまれよ遊べ','G4 E4 E4 E4 F4 D4 D4/2'],['遊べよとまれ','C4 E4 G4 G4 E4 E4 E4/2']]},
 {id:'fj',rg:'eu',fl:'🇫🇷',nl:'fr',ko:'자크 수사님 (프랑스)',en:'Frère Jacques',bpm:110,L:[
  ['Frère Jacques, frère Jacques,','C4 D4 E4 C4 C4 D4 E4 C4'],['Dormez-vous? Dormez-vous?','E4 F4 G4/2 E4 F4 G4/2'],
  ['Sonnez les matines, sonnez les matines,','G4/.5 A4/.5 G4/.5 F4/.5 E4 C4 G4/.5 A4/.5 G4/.5 F4/.5 E4 C4'],['Ding, dang, dong. Ding, dang, dong.','C4 G3 C4/2 C4 G3 C4/2']]},
 {id:'ac',rg:'eu',fl:'🇫🇷',nl:'fr',ko:'달빛 아래서 (프랑스)',en:'Au clair de la lune',bpm:100,L:[
  ['Au clair de la lune,','C4 C4 C4 D4 E4/2 D4/2'],['Mon ami Pierrot,','C4 E4 D4 D4 C4/4'],
  ['Prête-moi ta plume','C4 C4 C4 D4 E4/2 D4/2'],['Pour écrire un mot.','C4 E4 D4 D4 C4/4'],
  ['Ma chandelle est morte,','D4 D4 D4 D4 A3/2 A3/2'],['Je n\'ai plus de feu.','D4 C4 B3 A3 G3/4'],
  ['Ouvre-moi ta porte','C4 C4 C4 D4 E4/2 D4/2'],['Pour l\'amour de Dieu.','C4 E4 D4 D4 C4/4']]},
 {id:'ae',rg:'eu',fl:'🇩🇪',nl:'de',ko:'나의 아기 오리들 (독일)',en:'Alle meine Entchen',bpm:112,L:[
  ['Alle meine Entchen','C4 D4 E4 F4 G4/2 G4/2'],['schwimmen auf dem See,','A4 A4 A4 A4 G4/4'],['schwimmen auf dem See,','A4 A4 A4 A4 G4/4'],
  ['Köpfchen in das Wasser,','F4 F4 F4 F4 E4/2 E4/2'],['Schwänzchen in die Höh\'.','D4 D4 D4 D4 C4/4']]},
 {id:'hk',rg:'eu',fl:'🇩🇪',nl:'de',ko:'꼬마 한스 (독일)',en:'Hänschen klein',bpm:112,L:[
  ['Hänschen klein ging allein','G4 E4 E4/2 F4 D4 D4/2'],['in die weite Welt hinein.','C4 D4 E4 F4 G4 G4 G4/2'],
  ['Stock und Hut steht ihm gut,','G4 E4 E4/2 F4 D4 D4/2'],['ist gar wohlgemut.','C4 E4 G4 G4 C4/4'],
  ['Aber Mutter weinet sehr,','D4 D4 D4 D4 D4 E4 F4/2'],['hat ja nun kein Hänschen mehr!','E4 E4 E4 E4 E4 F4 G4/2'],
  ['Da besinnt sich das Kind,','G4 E4 E4/2 F4 D4 D4/2'],['kehrt nach Haus geschwind.','C4 E4 G4 G4 C4/4']]},
 {id:'oj',rg:'eu',fl:'🇩🇪',nl:'de',ko:'환희의 송가 (베토벤)',en:'Ode to Joy (Beethoven)',bpm:108,L:[
  ['Freude, schöner Götterfunken,','E4 E4 F4 G4 G4 F4 E4 D4'],['Tochter aus Elysium,','C4 C4 D4 E4 E4/1.5 D4/.5 D4/2'],
  ['Wir betreten feuertrunken,','E4 E4 F4 G4 G4 F4 E4 D4'],['Himmlische, dein Heiligtum!','C4 C4 D4 E4 D4/1.5 C4/.5 C4/2'],
  ['Deine Zauber binden wieder,','D4 D4 E4 C4 D4 E4/.5 F4/.5 E4 C4'],['was die Mode streng geteilt;','D4 E4/.5 F4/.5 E4 D4 C4 D4 G3/2'],
  ['alle Menschen werden Brüder,','E4 E4 F4 G4 G4 F4 E4 D4'],['wo dein sanfter Flügel weilt.','C4 C4 D4 E4 D4/1.5 C4/.5 C4/2']]}
];
var SGRG=[['all','🎵','전체'],['kr','🇰🇷','한국'],['en','🇬🇧','영어'],['jp','🇯🇵','일본'],['eu','🇪🇺','유럽']];
var SGF='all',SGI=null,SGP=null,SGINS=ls('sgins')||'vo',SGACC=ls('sgacc')!==0,SGSLOW=!!ls('sgslow'),SGREP=!!ls('sgrep');
function sgName(s){return LANG==='ko'?s.ko:s.en}
var NOTE={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
function sgFreq(n){var m=n.match(/^([A-G])(#|b)?(\d)$/);if(!m)return 0;var k=NOTE[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0)+(+m[3]+1)*12;return 440*Math.pow(2,(k-69)/12)}
function sgParse(s){var out=[],t0=0;s.L.forEach(function(l,li){l[1].trim().split(/\s+/).forEach(function(tok){var p=tok.split('/'),d=p[1]?+p[1]:1;out.push({f:sgFreq(p[0]),t:t0,d:d,li:li});t0+=d})});return {n:out,len:t0}}
var SGAC=null;
var SGSIL=null;
function sgUnmute(){try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
  try{if(!SGSIL){SGSIL=new Audio('data:audio/wav;base64,UklGRkQDAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YSADAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==');SGSIL.loop=true;SGSIL.volume=0}SGSIL.play().catch(function(){})}catch(e){}}
function sgCtx(){sgUnmute();if(!SGAC){var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;SGAC=new C();
  var g=SGAC.createGain();g.gain.value=.9;var cv=SGAC.createConvolver(),len=SGAC.sampleRate*1.6,b=SGAC.createBuffer(2,len,SGAC.sampleRate);
  for(var ch=0;ch<2;ch++){var d=b.getChannelData(ch);for(var i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3)}cv.buffer=b;
  var wet=SGAC.createGain();wet.gain.value=.22;g.connect(SGAC.destination);g.connect(cv);cv.connect(wet);wet.connect(SGAC.destination);SGAC._out=g}
  if(SGAC.state==='suspended')SGAC.resume();return SGAC}
function sgTone(ac,f,at,dur,ins){var o=ac.createOscillator(),o2=ac.createOscillator(),g=ac.createGain(),g2=ac.createGain();
  if(ins==='xy'){o.type='sine';o2.type='sine';o2.frequency.value=f*4;g2.gain.value=.12;var dec=.55}
  else{o.type='sine';o2.type='triangle';o2.frequency.value=f*2;g2.gain.value=.18;var dec=1.4}
  o.frequency.value=f;var pk=ins==='xy'?.34:.3;g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(pk,at+.008);g.gain.exponentialRampToValueAtTime(.0008,at+Math.max(dec,dur*.9));
  o.connect(g);o2.connect(g2);g2.connect(g);g.connect(ac._out);var end=at+Math.max(dec,dur)+.1;o.start(at);o2.start(at);o.stop(end);o2.stop(end)}
function sgVoice(ac,f,at,dur){var o=ac.createOscillator(),lf=ac.createOscillator(),lg=ac.createGain(),g=ac.createGain(),lp=ac.createBiquadFilter(),mix=ac.createGain();
  o.type='sawtooth';o.frequency.value=f;lf.frequency.value=5.2;lg.gain.setValueAtTime(0,at);lg.gain.linearRampToValueAtTime(f*.006,at+.35);lf.connect(lg);lg.connect(o.frequency);
  [[650,5,1],[1080,8,.45],[2650,10,.14]].forEach(function(F){var b=ac.createBiquadFilter();b.type='bandpass';b.frequency.value=F[0];b.Q.value=F[1];var bg=ac.createGain();bg.gain.value=F[2];o.connect(b);b.connect(bg);bg.connect(mix)});
  lp.type='lowpass';lp.frequency.value=3200;mix.connect(lp);lp.connect(g);
  var hold=Math.max(.12,dur*.94),pk=.8;g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(pk,at+.07);g.gain.setValueAtTime(pk*.92,at+hold);g.gain.exponentialRampToValueAtTime(.0005,at+hold+.18);
  g.connect(ac._out);var end=at+hold+.25;o.start(at);lf.start(at);o.stop(end);lf.stop(end)}
var SGCH=[[0,4,7],[2,5,9],[4,7,11],[5,9,0],[7,11,2],[9,0,4]];
function sgAcc(ac,P,t0,spb,ab){ab=ab||2;var prev=0;for(var w=0;w<P.len-1e-6;w+=ab){var pcs=P.n.filter(function(n){return n.f&&n.t>=w&&n.t<w+ab}).map(function(n){return Math.round(12*Math.log2(n.f/261.6256)+120)%12});if(!pcs.length)continue;
    var best=prev,bs=-1;SGCH.forEach(function(c,k){var sc=pcs.filter(function(p){return c.indexOf(p)>=0}).length*2+(k===prev?1:0)+(k===0||k===5||k===3||k===4?.5:0);if(sc>bs){bs=sc;best=k}});prev=best;
    var at=t0+w*spb,d=Math.min(ab,P.len-w)*spb,c=SGCH[best];
    [c[0]-24,c[0]-12,c[1]-12,c[2]-12].forEach(function(semi,k){var f=261.6256*Math.pow(2,semi/12),o=ac.createOscillator(),g=ac.createGain();o.type=k?'triangle':'sine';o.frequency.value=f;
      var v=k?.035:.09;g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(v,at+.12);g.gain.setValueAtTime(v,at+d*.8);g.gain.exponentialRampToValueAtTime(.0004,at+d+.25);o.connect(g);g.connect(ac._out);o.start(at);o.stop(at+d+.3)})}}
function sgStop(){try{SGSIL&&SGSIL.pause()}catch(e){}if(SGP){SGP.stop=1;clearTimeout(SGP.tm);cancelAnimationFrame(SGP.raf);if(SGP.ac){try{SGP.g.gain.setTargetAtTime(0,SGP.ac.currentTime,.04)}catch(e){}}}SGP=null}
function sgPlay(i){sgStop();var s=SONGS[i],ac=sgCtx();if(!ac){toast(t('이 기기에서는 소리를 낼 수 없어요'));return}SGI=i;
  var P=sgParse(s),spb=60/(s.bpm*(SGSLOW?.8:1)),t0=ac.currentTime+.15,g=ac.createGain();g.connect(ac._out);var keep=ac._out;ac._out=g;
  P.n.forEach(function(n){if(n.f){if(SGINS==='vo')sgVoice(ac,n.f,t0+n.t*spb,n.d*spb);else sgTone(ac,n.f,t0+n.t*spb,n.d*spb,SGINS)}});if(SGACC)sgAcc(ac,P,t0,spb,s.ab);ac._out=keep;
  SGP={i:i,ac:ac,g:g,t0:t0,spb:spb,P:P,li:-1};render();
  (function tick(){if(!SGP||SGP.stop)return;var b=(ac.currentTime-SGP.t0)/SGP.spb,li=-1,pr=0;
    for(var k=0;k<P.n.length;k++){if(P.n[k].t<=b)li=P.n[k].li}
    var ln=P.n.filter(function(n){return n.li===li});if(ln.length){var a=ln[0].t,e=ln[ln.length-1].t+ln[ln.length-1].d;pr=Math.max(0,Math.min(1,(b-a)/(e-a)))}
    if(li!==SGP.li){SGP.li=li;document.querySelectorAll('.sgl').forEach(function(el,k){el.classList.toggle('on',k===li);el.classList.toggle('dn',k<li)});var on=document.querySelector('.sgl.on');if(on&&on.scrollIntoView)on.scrollIntoView({block:'center',behavior:'smooth'})}
    var bar=document.querySelector('.sgl.on i');if(bar)bar.style.width=Math.round(pr*100)+'%';
    var tot=document.querySelector('.sgpb i');if(tot)tot.style.width=Math.min(100,Math.round(b/P.len*100))+'%';
    if(b>=P.len+.6){if(SGREP){sgPlay(i)}else{SGP=null;render()}return}
    SGP.raf=requestAnimationFrame(tick)})()}
function sgToggle(){if(SGP){sgStop();render()}else sgPlay(SGI)}
function sgMove(d){var L=sgList(),k=L.indexOf(SGI);var n=L[(k+d+L.length)%L.length];if(SGP)sgPlay(n);else{SGI=n;render()}}
function sgList(){var r=[];SONGS.forEach(function(s,i){if(SGF==='all'||s.rg===SGF)r.push(i)});return r}
function sgSet(k,v){if(k==='ins'){SGINS=v;ls('sgins',v)}if(k==='acc'){SGACC=!SGACC;ls('sgacc',SGACC?1:0)}if(k==='slow'){SGSLOW=!SGSLOW;ls('sgslow',SGSLOW?1:0)}if(k==='rep'){SGREP=!SGREP;ls('sgrep',SGREP?1:0)}var p=SGP?SGI:null;if(p!=null&&k!=='rep')sgPlay(p);else render()}
function songsView(){
  if(SGI!=null&&SUB.play){var s=SONGS[SGI],on=!!SGP;
    return '<div class="top"><button class="back" onclick="sgStop();SUB={};render()">← '+t('동요 목록')+'</button><b>🎵 '+t('동요 듣기')+'</b></div>'+
    '<div class="sgpl"><div class="sgfl">'+s.fl+'</div><h2>'+esc(sgName(s))+'</h2>'+(LANG==='ko'||s.nl===LANG?'':'<p class="mut" style="margin:2px 0 0">'+esc(s.L[0][0].replace(/[,;:]+$/,''))+'…</p>')+
    '<div class="sgpb"><i></i></div><div class="sgctl"><button onclick="sgMove(-1)" aria-label="prev">⏮</button><button class="pp" onclick="sgToggle()">'+(on?'⏸':'▶')+'</button><button onclick="sgMove(1)" aria-label="next">⏭</button></div>'+
    '<div class="sgopt"><button class="'+(SGINS==='vo'?'on':'')+'" onclick="sgSet(\'ins\',\'vo\')">🎤 '+t('함께 불러요')+'</button><button class="'+(SGINS==='box'?'on':'')+'" onclick="sgSet(\'ins\',\'box\')">🎁 '+t('오르골')+'</button><button class="'+(SGINS==='xy'?'on':'')+'" onclick="sgSet(\'ins\',\'xy\')">🎶 '+t('실로폰')+'</button><button class="'+(SGACC?'on':'')+'" onclick="sgSet(\'acc\')">🎹 '+t('반주')+'</button><button class="'+(SGSLOW?'on':'')+'" onclick="sgSet(\'slow\')">🐢 '+t('천천히')+'</button><button class="'+(SGREP?'on':'')+'" onclick="sgSet(\'rep\')">🔁 '+t('반복')+'</button></div></div>'+
    '<div class="box sglyr"><h2 style="font-size:15px;margin:0 0 8px">🎤 '+t('가사 따라 부르기')+'</h2>'+s.L.map(function(l){return '<div class="sgl"><span>'+esc(l[0])+'</span><i></i></div>'}).join('')+'</div>'+
    '<p class="mut sgcr">'+(SGINS==='vo'?t('「함께 불러요」는 가사 대신 「아~」 하고 부드럽게 허밍해 줘요. 가사를 보며 같이 불러 주세요.')+'<br>':'')+(s.src?t('국립국악원 교과서 표준악보집(2022)의 악보를 그대로 옮겼어요.')+'<br>':'')+t('모두 저작권이 끝난 전래·고전 동요예요. 연주는 올바르게가 직접 만든 소리예요.')+'<br>'+t('소리가 안 나면 폰 소리(볼륨)를 키워 주세요')+'</p>'}
  return hdr('🎵 '+t('동요 듣기'))+greet(t('에헴~ 세계 여러 나라 동요를 들어 보자꾸나!'),t('가사를 보면서 같이 불러 봐요!'))+
  '<div class="sgtab">'+SGRG.map(function(r){return '<button class="'+(SGF===r[0]?'on':'')+'" onclick="SGF=\''+r[0]+'\';render()">'+r[1]+' '+t(r[2])+'</button>'}).join('')+'</div>'+
  '<div class="sglist">'+sgList().map(function(i){var s=SONGS[i];return '<button class="sgit" onclick="SGI='+i+';go(\'songs\',{play:1});sgPlay('+i+')"><span class="f">'+s.fl+'</span><span class="tx"><b>'+esc(sgName(s))+'</b><small>'+t('{0}줄 · 가사 따라 부르기',s.L.length)+'</small></span><span class="pl">▶</span></button>'}).join('')+'</div>'+
  '<p class="mut sgcr">'+t('모두 저작권이 끝난 전래·고전 동요예요. 연주는 올바르게가 직접 만든 소리예요.')+'</p>'}
