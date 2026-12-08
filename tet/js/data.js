"use strict";
/* ============ items ============ */
const IT={
 o_nhung:{n:'Áo dài nhung đỏ đô',a:'of:dai_nhung',p:120,w:'of:dai_nhung'},
 o_trang:{n:'Áo dài trắng thêu đào',a:'of:dai_trang',p:100,w:'of:dai_trang'},
 o_ngoc:{n:'Áo dài ngọc thêu sen',a:'of:dai_ngoc',p:110,w:'of:dai_ngoc'},
 o_ct:{n:'Áo dài cách tân',a:'of:cachtan',p:90,w:'of:cachtan'},
 khan:{n:'Khăn lụa tơ tằm',a:'🧣',p:25},giay:{n:'Giày thêu hoa',a:'👠',p:35},vai:{n:'Cuộn chỉ thêu',a:'🧵',p:15},tat:{n:'Tất đỏ may mắn',a:'🧦',p:10},
 a_tram:{n:'Trâm cài vàng',a:'ac:tram',p:45,w:'ac:tram'},a_bom:{n:'Bờm hoa đào',a:'ac:bom',p:30,w:'ac:bom'},a_bongtai:{n:'Bông tai ngọc trai',a:'ac:bongtai',p:40,w:'ac:bongtai'},a_quat:{n:'Quạt giấy',a:'ac:quat',p:25,w:'ac:quat'},
 a_canhdao:{n:'Cành đào cầm tay',a:'ac:canhdao',p:35,w:'ac:canhdao'},a_tui:{n:'Túi gấm',a:'ac:tui',p:38,w:'ac:tui'},vongtay:{n:'Vòng tay may mắn',a:'📿',p:20},son:{n:'Son đỏ Tết',a:'💄',p:30},
 dao:{n:'Cành đào',a:'#canhdao',p:40},mai:{n:'Cành mai vàng',a:'#canhmai',p:40},quat:{n:'Chậu quất',a:'🍊',p:55},cuc:{n:'Hoa cúc vạn thọ',a:'💮',p:18},truc:{n:'Trúc may mắn',a:'🎋',p:30},tung:{n:'Tùng bonsai',a:'🌲',p:50},hong:{n:'Hoa hồng',a:'🌹',p:15},dongt:{n:'Hoa đồng tiền',a:'🌺',p:25},
 bchung:{n:'Bánh chưng',a:'#banhchung',p:45},btet:{n:'Bánh tét',a:'#banhtet',p:40},mutd:{n:'Mứt dừa',a:'🥥',p:20},mutg:{n:'Mứt gừng',a:'🍬',p:20},hat:{n:'Hạt điều rang',a:'🥜',p:28},tra:{n:'Trà sen',a:'🍵',p:32},mat:{n:'Mật ong',a:'🍯',p:30},bq:{n:'Bánh quy bơ',a:'🍪',p:15},
 lixi:{n:'Bao lì xì',a:'🧧',p:10},gio:{n:'Giỏ quà Tết',a:'🧺',p:90},ruou:{n:'Rượu nếp',a:'🍾',p:80},nuoc:{n:'Nước ngọt',a:'🥤',p:12},ngu:{n:'Mâm ngũ quả',a:'#nguqua',p:65},keo:{n:'Kẹo Tết',a:'🍭',p:14},phao:{n:'Pháo giấy',a:'🧨',p:30},hop:{n:'Hộp quà',a:'🎁',p:70},
 co:{n:'Hộp cỗ Tết',a:'🍱',p:85},gioc:{n:'Giò chả',a:'🍖',p:40},canh:{n:'Canh măng',a:'🍲',p:35},nem:{n:'Nem rán',a:'🥟',p:30},xoi:{n:'Xôi gấc',a:'🍚',p:25},ga:{n:'Gà luộc',a:'🍗',p:55},dua:{n:'Dưa hành',a:'🥬',p:18},dong:{n:'Thịt đông',a:'🥩',p:45},
 tho:{n:'Tập thơ Xuân',a:'📖',p:25},lich:{n:'Lịch Tết',a:'📅',p:20},cd:{n:'Câu đối đỏ',a:'📜',p:35},thiep:{n:'Thiệp chúc Tết',a:'💌',p:12},so:{n:'Sổ tay hoa mai',a:'📓',p:18},but:{n:'Bút lông',a:'🖌️',p:22},tranh:{n:'Tranh Đông Hồ',a:'🖼️',p:50},truyen:{n:'Truyện tranh',a:'📚',p:30},
 den_do:{n:'Đèn lồng đỏ',a:'lan:#e1251b',p:28},den_vang:{n:'Đèn lồng vàng',a:'lan:#f2b632',p:28},den_hong:{n:'Đèn lồng hồng',a:'lan:#ff7aa8',p:28},den_ngoc:{n:'Đèn lồng ngọc',a:'lan:#1fa392',p:30},ongsao:{n:'Đèn ông sao',a:'⭐',p:22},co_ca:{n:'Cờ cá chép',a:'🎏',p:20},chuong:{n:'Chuông gió',a:'🎐',p:18},daypg:{n:'Dây pháo giấy',a:'🧨',p:26},
 bc_tu:{n:'Bánh chưng tự gói',a:'#banhchung',p:0},nem_tu:{n:'Nem rán tự làm',a:'🥟',p:0},mut_tu:{n:'Mứt dừa tự làm',a:'🥥',p:0},anh:{n:'Ảnh Tết của bạn',a:'#photo',p:0},chu:{n:'Chữ ông đồ cho',a:'#scroll',p:0}
};
/* ============ places on the streets ============ */
const PL={
 ao:{n:'Áo Dài Xuân Hồng',sh:'Áo Dài',k:'shop',wall:'#f9dbe3',acc:'#d94f6a',dark:'#8c1c3a',disp:['of:dai_nhung','of:dai_ngoc'],cd:['Xuân Sang','Phúc Đến']},
 phukien:{n:'Phụ Kiện Ngọc Trâm',sh:'Phụ Kiện',k:'shop',wall:'#fbe7c4',acc:'#c9952a',dark:'#7a4a10',disp:['ac:tram','ac:bom'],cd:['Ngọc Sáng','Trâm Vàng']},
 hoa:{n:'Vườn Xuân',sh:'Hoa Tết',k:'shop',wall:'#e2f3d2',acc:'#2e9e5f',dark:'#175c38',disp:['#canhdao','#canhmai'],cd:['Mai Vàng','Đào Thắm']},
 nail:{n:'Nail Móng Xinh',sh:'Tiệm Nail',k:'nail',wall:'#fde0ee',acc:'#e85a9a',dark:'#8e1f5a',disp:['💅','💖'],cd:['Xinh Tươi','Đón Xuân']},
 sach:{n:'Nhà Sách Xuân Văn',sh:'Nhà Sách',k:'shop',wall:'#ebe2ff',acc:'#7a55c9',dark:'#3b2578',disp:['📚','📜'],cd:['Chữ Hay','Sách Quý']},
 den:{n:'Phố Đèn Lồng',sh:'Đèn Lồng',k:'shop',wall:'#ffe3c2',acc:'#e1251b',dark:'#8a0c1f',disp:['lan:#e1251b','lan:#f2b632'],cd:['Đèn Sáng','Tết Vui']},
 sieu:{n:'Siêu Thị Phúc Lộc',sh:'Siêu Thị',k:'shop',wall:'#dceeff',acc:'#e63946',dark:'#1b4a91',disp:['🧧','🧺'],cd:['Phúc Lộc','Đầy Nhà']},
 banh:{n:'Bánh Mứt Hương Xưa',sh:'Bánh Mứt',k:'shop',wall:'#fff0c4',acc:'#e08a2c',dark:'#7a3a10',disp:['#banhchung','🍬'],cd:['Bánh Chưng','Mứt Ngọt']},
 bep:{n:'Lớp Nấu Cỗ Tết',sh:'Lớp Nấu Ăn',k:'cook',wall:'#fff3e0',acc:'#ff7a59',dark:'#9c3a1d',disp:['#banhchung','🍳'],cd:['Cỗ Ngon','Tết Đầm']},
 nha:{n:'Nhà Hàng Đoàn Viên',sh:'Nhà Hàng',k:'shop',wall:'#ffe0d0',acc:'#b3202e',dark:'#6a0f19',disp:['🍲','🍗'],cd:['Đoàn Viên','Sum Vầy']},
 studio:{n:'Studio Ảnh Tết',sh:'Studio',k:'studio',wall:'#e3f4f6',acc:'#2aa198',dark:'#155e5a',disp:['📸','🌸'],cd:['Lưu Giữ','Mùa Xuân']},
 tra:{n:'Quán Trà Xuân',sh:'Quán Trà',k:'closed',wall:'#eef3d8',acc:'#7d9a3a',dark:'#3f5a1a',disp:['🍵','🥮'],cd:['Trà Thơm','Xuân Ấm'],msg:'Quán trà đông khách quá, bạn ghé lại sau nhé!'},
 home:{n:'Nhà của bạn',sh:'Nhà bạn',k:'home',house:1,wall:'#f3cf7c',dark:'#7a1c14',acc:'#2e7d5b',cd:['Nhà Vui','Xuân Mới']},
 batu:{n:'Nhà bà Tư',sh:'Bà Tư',k:'closed',house:1,wall:'#cfe6f3',dark:'#285f93',acc:'#3b82c4',cd:['An Khang','Thịnh Vượng'],msg:'Bà Tư đi lễ chùa đầu năm rồi. Lần sau ghé chơi nhé!'},
 comai:{n:'Nhà cô Mai',sh:'Cô Mai',k:'closed',house:1,wall:'#f8d3de',dark:'#9a3a60',acc:'#cf5a86',cd:['Vạn Sự','Như Ý'],msg:'Cô Mai đang gói bánh chưng, đừng làm phiền cô nhé!'},
 bacba:{n:'Nhà bác Ba',sh:'Bác Ba',k:'closed',house:1,wall:'#e9e0c8',dark:'#5b4a2a',acc:'#8d6e3b',cd:['Phúc Thọ','Khang Ninh'],msg:'Bác Ba đang xem bóng đá, mời bạn mùng 2 quay lại!'},
 cho:{n:'Chợ Hoa Tết',k:'gate'},nhung:{n:'Nhà Nhung',k:'nhung'},ongdo:{n:'Ông đồ cho chữ',k:'ongdo'}
};
const STREETS={
 pho:{n:'Phố Xuân',sub:'Khu mua sắm & dịch vụ',L:['ao','phukien','hoa','nail','sach','den'],R:['sieu','banh','bep','nha','studio','tra'],end:'cho'},
 ngo:{n:'Ngõ Mai Đào',sub:'Khu dân cư',L:['home','batu'],R:['comai','bacba'],end:'nhung'}
};
/* ============ shop interiors ============ */
const SHOPS={
 ao:{fx:'rack',fit:1,keep:{skin:0,hs:1,hc:2,eye:0,ec:0,bl:2,lp:2,sh:3,st:2,of:'dai_hong',ac:['kep_dao']},hi:'Chào bạn! Áo dài Tết mới về, thử thoải mái nhé!',items:['o_nhung','o_trang','o_ngoc','o_ct','khan','giay','vai','tat']},
 phukien:{fx:'case',fit:1,keep:{skin:1,hs:3,hc:3,eye:2,ec:2,bl:3,lp:5,sh:2,st:3,of:'dai_vang',ac:['tram','bongtai']},hi:'Trâm vàng, bờm hoa, đeo vào là rạng rỡ ngay!',items:['a_tram','a_bom','a_bongtai','a_quat','a_canhdao','a_tui','vongtay','son']},
 hoa:{fx:'bucket',keep:{skin:2,hs:3,hc:1,eye:1,ec:0,bl:1,lp:0,sh:0,st:0,of:'baba',ac:['non']},hi:'Mai vàng, đào hồng, quất trĩu quả đây!',items:['dao','mai','quat','cuc','truc','tung','hong','dongt']},
 sach:{fx:'shelf',keep:{skin:1,hs:2,hc:4,eye:0,ec:3,bl:3,lp:2,sh:3,st:3,of:'vay',ac:['kinh','kep_dao']},hi:'Tặng sách, tặng câu đối cũng là quà Tết hay!',items:['tho','lich','cd','thiep','so','but','tranh','truyen']},
 den:{fx:'hang',keep:{skin:2,hs:4,hc:0,eye:0,ec:2,bl:1,lp:1,sh:1,st:1,of:'dai_do',ac:['den','khan']},hi:'Đèn lồng sáng rực cho nhà thêm ấm!',items:['den_do','den_vang','den_hong','den_ngoc','ongsao','co_ca','chuong','daypg']},
 sieu:{fx:'fridge',keep:{skin:1,hs:0,hc:1,eye:3,ec:0,bl:0,lp:1,sh:0,st:3,of:'hood',ac:['kinh']},hi:'Siêu thị Phúc Lộc giảm giá dịp Tết đó!',items:['lixi','gio','ruou','nuoc','ngu','keo','phao','hop']},
 banh:{fx:'case',keep:{skin:2,hs:1,hc:1,eye:1,ec:0,bl:3,lp:3,sh:2,st:0,of:'dai_vang',ac:['khan']},hi:'Bánh chưng, mứt Tết đủ cả, mời bạn chọn!',items:['bchung','btet','mutd','mutg','hat','tra','mat','bq']},
 nha:{fx:'case',keep:{skin:0,hs:3,hc:0,eye:0,ec:1,bl:1,lp:4,sh:1,st:1,of:'dai_do',ac:['lixi']},hi:'Mâm cỗ đoàn viên nóng hổi, mua về biếu nhé!',items:['co','gioc','canh','nem','xoi','ga','dua','dong']}
};
const NHUNG={skin:1,hs:0,hc:0,eye:3,ec:0,bl:1,lp:1,sh:1,st:1,of:'dai_do',ac:['kep_mai','bongtai'],nail:{c:'#d0102e',p:1}};
const SENSEI={skin:1,hs:1,hc:1,eye:1,ec:0,bl:1,lp:2,sh:0,st:0,of:'chef',ac:['chefhat']};
const NAILER={skin:0,hs:2,hc:4,eye:3,ec:4,bl:3,lp:2,sh:3,st:3,of:'dai_hong',ac:['bom'],nail:{c:'#ff8fb1',p:2}};
const PHOTOG={skin:2,hs:3,hc:1,eye:2,ec:0,bl:0,lp:5,sh:4,st:0,of:'hood',ac:['kinh']};
const ONGDO={skin:2,hs:3,hc:5,eye:1,ec:1,bl:0,lp:0,sh:0,st:0,of:'aothe',ac:['khanxep','rau']};
const VILL=[
 {skin:0,hs:2,hc:2,eye:0,ec:0,bl:2,lp:2,sh:0,st:2,of:'dai_hong',ac:['kep_dao','lixi']},
 {skin:2,hs:3,hc:1,eye:1,ec:1,bl:0,lp:0,sh:0,st:0,of:'hood',ac:['den']},
 {skin:1,hs:4,hc:3,eye:2,ec:2,bl:3,lp:3,sh:2,st:3,of:'dai_vang',ac:['non']},
 {skin:3,hs:1,hc:0,eye:0,ec:0,bl:1,lp:1,sh:1,st:1,of:'vay',ac:['kep_mai','quat']},
 {skin:1,hs:3,hc:5,eye:1,ec:1,bl:0,lp:0,sh:0,st:0,of:'baba_nau',ac:[]}
];
/* ============ cooking class ============ */
const ING={la:['Lá dong','#la'],gao:['Gạo nếp','🍚'],do:['Đỗ xanh','#do'],thit:['Thịt ba chỉ','🥓'],carot:['Cà rốt','🥕'],thitbam:['Thịt băm','🥩'],mien:['Miến','🍜'],mocnhi:['Mộc nhĩ','🍄'],trung:['Trứng','🥚'],hanh:['Hành lá','🧅'],dua:['Dừa sợi','🥥'],duong:['Đường','#duong'],ladua:['Lá dứa','🌿'],gac:['Màu gấc','🍅'],ot:['Ớt','🌶️']};
const RECIPES=[
 {id:'bc',n:'Bánh chưng',a:'#banhchung',item:'bc_tu',steps:[
  {t:'tap',title:'Rửa lá dong',sc:'basin',n:6,tip:'Chạm liên tục vào chậu nước để rửa sạch lá dong nhé!'},
  {t:'order',title:'Xếp nguyên liệu vào khuôn',sc:'mold',seq:['la','gao','do','thit','do','gao'],opts:['la','gao','do','thit','carot'],tip:'Thứ tự chuẩn: lá dong → gạo nếp → đỗ xanh → thịt → đỗ xanh → gạo nếp.'},
  {t:'hold',title:'Nén chặt bánh',sc:'press',zone:[66,84],tip:'Giữ nút để nén, buông tay khi kim nằm trong vùng xanh.'},
  {t:'timing',title:'Buộc lạt',sc:'tie',n:4,tip:'Bấm đúng lúc kim chạy vào vùng xanh để buộc lạt thật chặt.'},
  {t:'hold',title:'Canh lửa luộc bánh',sc:'fire',zone:[44,62],tip:'Giữ để thêm củi. Lửa vừa phải thì bánh mới rền!'}]},
 {id:'nem',n:'Nem rán',a:'🥟',item:'nem_tu',steps:[
  {t:'order',title:'Trộn nhân nem',sc:'bowl',seq:['thitbam','mien','mocnhi','carot','trung'],opts:['thitbam','mien','mocnhi','carot','trung','duong'],tip:'Cho lần lượt: thịt băm → miến → mộc nhĩ → cà rốt → trứng.'},
  {t:'tap',title:'Cuốn nem',sc:'roll',n:6,tip:'Chạm để cuốn từng chiếc nem thật đều tay.'},
  {t:'timing',title:'Rán vàng giòn',sc:'pan',n:3,tip:'Lật nem đúng lúc để nem vàng đều.'}]},
 {id:'mut',n:'Mứt dừa',a:'🥥',item:'mut_tu',steps:[
  {t:'tap',title:'Nạo dừa',sc:'coconut',n:8,tip:'Chạm liên tục để nạo dừa thành sợi.'},
  {t:'order',title:'Ướp đường và màu',sc:'bowl',seq:['dua','duong','ladua','gac'],opts:['dua','duong','ladua','gac','ot'],tip:'Dừa sợi → đường → lá dứa → màu gấc.'},
  {t:'timing',title:'Sên mứt lửa nhỏ',sc:'pan',n:3,tip:'Đảo mứt đúng nhịp để mứt khô đều, không cháy.'}]}
];
/* ============ quiz ============ */
const QUIZ=[
 {q:'Hằng năm, Nhung thường đón Tết ở đâu?',o:['Diễn Châu','Quỳnh Lưu','Vinh','Hà Nội'],a:0,h:'Một huyện ven biển của Nghệ An, không phải thành phố. Tên bắt đầu bằng chữ D.',ex:'Năm nào Nhung cũng về Diễn Châu đón Tết cùng gia đình.'},
 {q:'Nhung thích ăn món Tết nào nhất?',o:['Bánh chưng','Bánh tét','Thịt đông','Nem rán'],a:0,h:'Gói bằng lá dong, hình vuông, nấu cả đêm giao thừa.',ex:'Món Nhung mê nhất là bánh chưng!'},
 {q:'Chương trình Tết nào Nhung thích xem nhất?',o:['Táo Quân','Gala Cười Tết','Đếm ngược giao thừa','Phim chiếu Tết trên TV'],a:0,h:'Các ông Táo lên chầu Ngọc Hoàng và điểm lại chuyện cuối năm, phát đêm 30 Tết.',ex:'Nhung xem Táo Quân mỗi đêm giao thừa.'},
 {q:'Theo Nhung, Táo Quân năm nào là hay nhất?',o:['2012','2016','2019','2023'],a:1,h:'Năm Bính Thân, năm con khỉ.',ex:'Theo Nhung, Táo Quân 2016 là hay nhất.'},
 {q:'Bài hát năm mới Nhung thích nhất?',o:['As You Wish (WJSN)','Dream Come True (NCT 127)','Ngày Tết quê em','Mùa xuân đầu tiên'],a:0,h:'Một nhóm nữ K-pop, tên bài hát có nghĩa là "điều ước của bạn".',ex:'Bài năm mới Nhung thích nhất là As You Wish của WJSN.'}
];
const CHU=[['Phúc','Hạnh phúc, may mắn đong đầy'],['Lộc','Tài lộc dồi dào, làm ăn phát đạt'],['Thọ','Sống lâu, mạnh khỏe'],['An','Bình an, êm ấm cả năm'],['Tâm','Giữ lòng trong sáng, thiện lương'],['Nhẫn','Kiên nhẫn thì việc gì cũng thành'],['Hiếu','Hiếu thảo với ông bà cha mẹ'],['Tài','Tài năng tỏa sáng, học hành tấn tới']];
