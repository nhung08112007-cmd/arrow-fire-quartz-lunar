"use strict";
/* ============ helpers ============ */
const shade=(h,p)=>{const n=parseInt(h.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const t=p<0?0:255,a=Math.abs(p);r=Math.round(r+(t-r)*a);g=Math.round(g+(t-g)*a);b=Math.round(b+(t-b)*a);return'#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1)};
const rng=seed=>{let t=seed>>>0;return()=>{t+=0x6D2B79F5;let r=Math.imul(t^t>>>15,1|t);r^=r+Math.imul(r^r>>>7,61|r);return((r^r>>>14)>>>0)/4294967296}};
const F1=v=>(+v).toFixed(1);
function flower(x,y,r,c1,c2){let s=`<g transform="translate(${F1(x)} ${F1(y)})">`;for(let k=0;k<5;k++){const a=k*1.2566-1.5708;s+=`<circle cx="${F1(Math.cos(a)*r*.9)}" cy="${F1(Math.sin(a)*r*.9)}" r="${F1(r*.72)}" fill="${c1}"/>`}return s+`<circle r="${F1(r*.42)}" fill="${c2}"/></g>`}
function heart(x,y,r,c){return`<path d="M${x} ${F1(y+r*.9)}C${F1(x-r*1.6)} ${F1(y-r*.2)} ${F1(x-r*.8)} ${F1(y-r*1.4)} ${x} ${F1(y-r*.5)}C${F1(x+r*.8)} ${F1(y-r*1.4)} ${F1(x+r*1.6)} ${F1(y-r*.2)} ${x} ${F1(y+r*.9)}Z" fill="${c}"/>`}
function star4(x,y,r,c){return`<path d="M${x} ${y-r}Q${x} ${y} ${x+r} ${y}Q${x} ${y} ${x} ${y+r}Q${x} ${y} ${x-r} ${y}Q${x} ${y} ${x} ${y-r}Z" fill="${c}"/>`}
function cloudM(x,y,c){return`<path d="M${x-11} ${y}a5 5 0 0 1 4-7a6.5 6.5 0 0 1 12-1a5 5 0 0 1 6 8z" fill="none" stroke="${c}" stroke-width="1.6"/><path d="M${x-4} ${y-3}a2.5 2.5 0 1 1 3 2" fill="none" stroke="${c}" stroke-width="1.2"/>`}

/* ============ palettes ============ */
const SKIN=['#ffe7d6','#f9d3b4','#eab48f','#c98d66'];
const HAIR=[['#2a1b1f','Đen tuyền'],['#5b3322','Nâu hạt dẻ'],['#80342a','Nâu đỏ'],['#c18b45','Vàng mật'],['#e783a5','Hồng đào'],['#cfcfd8','Bạc']];
const HSN=['Xõa dài','Búi cao','Hai búi','Tóc bob','Tết bím'];
const EYEN=['Tròn long lanh','Cười híp','Mắt mèo','Mắt to lấp lánh'];
const EC=[['#5a3420','Nâu'],['#1c1b2e','Đen'],['#a2601f','Hổ phách'],['#2f6aa0','Xanh biển'],['#8a3a6e','Tím mận']];
const BLUSH=[null,'#ff8fa3','#ff7b54','#ffadc6'],BLUSHN=['Không','Hồng đào','Cam đào','Hồng phấn'];
const LIP=[null,'#d0102e','#ff5f8a','#ff8c42','#9e1030','#e0707e'],LIPN=['Tự nhiên','Đỏ Tết','Hồng đào','Cam đào','Đỏ mận','Hồng đất'];
const SHAD=[null,'#e05a6d','#f2b632','#ff9ec4','#c98a5a'],SHADN=['Không','Đỏ mai','Vàng ánh kim','Hồng đào','Nâu cam'];
const STKN=['Không','Hoa mai','Hoa đào','Kim tuyến','Tim đỏ'];
const OUTFIT={
 dai_do:{n:'Áo dài đỏ hoa mai',t:'dai',c:'#d0122f',t2:'#ffd23f',pat:'mai'},
 dai_hong:{n:'Áo dài hồng đào',t:'dai',c:'#ffa3bd',t2:'#ffffff',pat:'dao'},
 dai_vang:{n:'Áo dài vàng gấm',t:'dai',c:'#f8c537',t2:'#c8102e',pat:'gam'},
 vay:{n:'Váy Tết đỏ',t:'vay',c:'#d61f3a',t2:'#ffd23f',pat:'mai'},
 hood:{n:'Hoodie lì xì',t:'hood',c:'#c8102e',t2:'#ffd23f'},
 baba:{n:'Áo bà ba lụa ngọc',t:'baba',c:'#2aa198',t2:'#ffe7a3',pant:'#1d1d22'},
 dai_nhung:{n:'Áo dài nhung đỏ đô',t:'dai',c:'#7d0a1c',t2:'#f6c445',pat:'may',pant:'#f6c445',shop:1},
 dai_trang:{n:'Áo dài trắng thêu đào',t:'dai',c:'#fffaf2',t2:'#ff7aa8',pat:'dao',shop:1},
 dai_ngoc:{n:'Áo dài ngọc thêu sen',t:'dai',c:'#159a8c',t2:'#ffd23f',pat:'sen',shop:1},
 cachtan:{n:'Áo dài cách tân',t:'ct',c:'#ff4d5e',t2:'#ffd23f',pat:'mai',shop:1},
 baba_nau:{n:'Áo bà ba nâu',t:'baba',c:'#8d5a3b',t2:'#e9d8a6',pant:'#1d1d22',npc:1},
 aothe:{n:'Áo the',t:'dai',c:'#1d2b53',t2:'#d9b95a',pat:'gam',pant:'#f4f0e6',npc:1},
 chef:{n:'Áo bếp',t:'chef',c:'#ffffff',t2:'#e0455c',npc:1}
};
const BASE_OUT=['dai_do','dai_hong','dai_vang','vay','hood','baba'],SHOP_OUT=['dai_nhung','dai_trang','dai_ngoc','cachtan'];
const ACC={kep_mai:'Kẹp hoa mai',kep_dao:'Kẹp hoa đào',khan:'Khăn vấn đỏ',non:'Nón lá',vong:'Vòng ngọc',kinh:'Kính tròn',lixi:'Bao lì xì',den:'Đèn lồng',tram:'Trâm cài vàng',bom:'Bờm hoa đào',bongtai:'Bông tai ngọc trai',quat:'Quạt giấy',canhdao:'Cành đào cầm tay',tui:'Túi gấm'};
const BASE_ACC=['kep_mai','kep_dao','khan','non','vong','kinh','lixi','den'],SHOP_ACC=['tram','bom','bongtai','quat','canhdao','tui'];
const NAILC=[['#d0102e','Đỏ Tết'],['#f6c445','Vàng kim'],['#ff8fb1','Hồng đào'],['#ffffff','Trắng sữa'],['#159a8c','Ngọc bích'],['#9e1030','Đỏ rượu'],['#ff8c42','Cam'],['#b9a2f0','Tím pastel']];
const NAILP=['Trơn','Hoa mai','Hoa đào','Kim tuyến','Ombre vàng','Tim'];

/* ============ avatar parts ============ */
function hairBack(hs,c,d){
 switch(hs){
  case 0:return`<path d="M30 100C20 24 68 4 100 4C132 4 180 24 170 100L178 232Q172 248 156 244Q148 254 134 247Q120 255 108 247L92 247Q80 255 66 247Q52 254 44 244Q28 248 22 232Z" fill="${c}"/><path d="M46 150Q44 200 48 238M154 150Q156 200 152 238" stroke="${d}" stroke-width="3" opacity=".45" fill="none"/>`;
  case 1:return`<circle cx="100" cy="14" r="27" fill="${c}"/><path d="M80 8Q100 -6 120 8" stroke="${shade(c,.35)}" stroke-width="4" fill="none" opacity=".6"/><path d="M34 100C26 34 68 14 100 14C132 14 174 34 166 100L168 142Q100 158 32 142Z" fill="${c}"/><path d="M78 36Q100 46 122 36" stroke="#ffd23f" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  case 2:return`<circle cx="44" cy="36" r="24" fill="${c}"/><circle cx="156" cy="36" r="24" fill="${c}"/><path d="M30 34Q44 20 58 30M142 30Q156 20 170 34" stroke="${shade(c,.35)}" stroke-width="3.5" fill="none" opacity=".6"/><path d="M34 100C26 34 68 14 100 14C132 14 174 34 166 100L168 146Q100 160 32 146Z" fill="${c}"/><path d="M28 50l-8 10 12-2zM172 50l8 10-12-2z" fill="#d0102e"/>`;
  case 3:return`<path d="M28 100C22 28 68 8 100 8C132 8 178 28 172 100L176 160Q168 172 152 166Q140 176 126 168L74 168Q60 176 48 166Q32 172 24 160Z" fill="${c}"/>`;
  default:return`<path d="M34 100C26 34 68 14 100 14C132 14 174 34 166 100L168 150Q100 164 32 150Z" fill="${c}"/>`;
 }
}
function hairFront(hs,c,d,l){
 const cap='M34 106C24 42 62 14 100 14C138 14 176 42 166 106Q160 84 150 76Q148 94 138 98Q134 76 120 66Q118 88 104 94Q100 74 88 66Q86 88 70 96Q68 80 54 74Q46 90 34 106Z';
 const sweep='M34 106C24 42 62 14 100 14C138 14 176 42 166 106Q162 80 148 64Q132 84 104 80Q120 72 122 58Q94 82 58 74Q44 88 34 106Z';
 let s=`<path d="${hs===1||hs===4?sweep:cap}" fill="${c}"/>`;
 if(hs===0)s+=`<path d="M37 94Q27 150 42 196Q50 150 52 108Z" fill="${c}"/><path d="M163 94Q173 150 158 196Q150 150 148 108Z" fill="${c}"/>`;
 else if(hs===3)s+=`<path d="M36 96Q30 142 48 166Q50 130 52 108Z" fill="${c}"/><path d="M164 96Q170 142 152 166Q150 130 148 108Z" fill="${c}"/>`;
 else s+=`<path d="M38 98Q34 132 44 150Q47 124 49 108Z" fill="${c}"/><path d="M162 98Q166 132 156 150Q153 124 151 108Z" fill="${c}"/>`;
 s+=`<path d="M58 40Q100 20 142 40" stroke="${l}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/><path d="M66 50Q72 45 80 45" stroke="${l}" stroke-width="3" opacity=".55" stroke-linecap="round" fill="none"/>`;
 if(hs===4){for(let k=0;k<8;k++){const y=150+k*14,x=50+(k%2?6:0);s+=`<ellipse cx="${x}" cy="${y}" rx="10" ry="9" fill="${c}" stroke="${d}" stroke-width="1.4"/>`}s+=`<path d="M53 262l-12 6 4-10zM53 262l12 6-4-10z" fill="#d0102e"/><circle cx="53" cy="262" r="3.5" fill="#ffd23f"/>`}
 return s;
}
function eye(st,ex,col,f){
 if(st===1)return`<path d="M${ex-12} 110Q${ex} 95 ${ex+12} 110" stroke="#2a1a1a" stroke-width="3.8" fill="none" stroke-linecap="round"/><path d="M${ex+12*f} 109l${5*f}-4" stroke="#2a1a1a" stroke-width="2.4" stroke-linecap="round"/>`;
 const big=st===3,rx=big?12.5:11,ry=big?16:14,cy=big?107:106;
 let s=`<ellipse cx="${ex}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${col}"/><ellipse cx="${ex}" cy="${cy+5}" rx="${F1(rx*.78)}" ry="${F1(ry*.55)}" fill="${shade(col,.3)}" opacity=".75"/><ellipse cx="${ex}" cy="${cy}" rx="${F1(rx*.42)}" ry="${F1(ry*.5)}" fill="${shade(col,-.6)}"/>`;
 s+=`<circle cx="${ex+4}" cy="${cy-6}" r="${big?5:4.3}" fill="#fff"/><circle cx="${ex-4.5}" cy="${cy+6}" r="2" fill="#fff" opacity=".85"/>`;
 if(big)s+=star4(ex-5,cy-7,3.2,'#fff');
 if(st===2)s+=`<path d="M${ex-13*f} ${cy-6}Q${ex} ${cy-ry-4} ${ex+15*f} ${cy-12}" stroke="#2a1a1a" stroke-width="3.8" fill="none" stroke-linecap="round"/><path d="M${ex+15*f} ${cy-12}l${7*f}-6" stroke="#2a1a1a" stroke-width="2.6" stroke-linecap="round"/>`;
 else s+=`<path d="M${ex-13*f} ${cy-8}Q${ex} ${cy-ry-6} ${ex+14*f} ${cy-9}" stroke="#2a1a1a" stroke-width="3.6" fill="none" stroke-linecap="round"/><path d="M${ex+14*f} ${cy-9}l${5*f}-4" stroke="#2a1a1a" stroke-width="2.4" stroke-linecap="round"/>`;
 s+=`<path d="M${ex+7*f} ${cy+ry-2}q${3*f} 0 ${5*f}-3" stroke="#2a1a1a" stroke-width="1.4" fill="none" opacity=".6"/>`;
 return s;
}
function face(a,sk,brow){
 const sd=shade(sk,-.14);
 let s=`<ellipse cx="41" cy="106" rx="7" ry="10" fill="${sd}"/><ellipse cx="159" cy="106" rx="7" ry="10" fill="${sd}"/><path d="M40 94C40 52 68 34 100 34C132 34 160 52 160 94C160 132 134 158 100 158C66 158 40 132 40 94Z" fill="${sk}"/>`;
 const bl=BLUSH[a.bl];
 s+=bl?`<ellipse cx="62" cy="126" rx="13" ry="7" fill="${bl}" opacity=".5"/><ellipse cx="138" cy="126" rx="13" ry="7" fill="${bl}" opacity=".5"/><path d="M55 127l4-5M61 128l4-5M67 127l4-5M133 127l4-5M139 128l4-5M145 127l4-5" stroke="${shade(bl,-.25)}" stroke-width="1.4" stroke-linecap="round" opacity=".7"/>`:`<ellipse cx="62" cy="126" rx="12" ry="6" fill="#ff9a9a" opacity=".22"/><ellipse cx="138" cy="126" rx="12" ry="6" fill="#ff9a9a" opacity=".22"/>`;
 const sh=SHAD[a.sh],ec=(EC[a.ec]||EC[0])[0];
 [[74,-1],[126,1]].forEach(([ex,f])=>{if(sh)s+=`<ellipse cx="${ex}" cy="98" rx="16" ry="8" fill="${sh}" opacity=".5"/>`;s+=eye(a.eye||0,ex,ec,f)});
 s+=`<path d="M63 85Q74 79 85 84M115 84Q126 79 137 85" stroke="${brow}" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M98 123Q100 125.5 102 123" stroke="#d08a70" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
 const lp=LIP[a.lp];
 s+=lp?`<path d="M91 133Q96 129 100 131.5Q104 129 109 133Q104 141.5 100 141.5Q96 141.5 91 133Z" fill="${lp}"/><path d="M91 133Q100 136 109 133" stroke="${shade(lp,-.3)}" stroke-width="1" fill="none"/><ellipse cx="103.5" cy="137" rx="2.2" ry="1" fill="#fff" opacity=".55"/>`:`<path d="M93 133Q100 140 107 133" stroke="#c0605a" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
 if(a.st===1)s+=flower(148,94,4.6,'#ffd21f','#e8862b');
 if(a.st===2)s+=flower(148,94,4.6,'#ff8fb1','#c2185b');
 if(a.st===3)s+=star4(57,113,3.2,'#ffd23f')+star4(65,118,2,'#ffd23f')+star4(143,113,3.2,'#ffd23f')+star4(135,118,2,'#ffd23f');
 if(a.st===4)s+=heart(147,117,4.2,'#e0102e');
 return s;
}
function arms(kind,c,sk){
 if(kind==='long')return`<path d="M71 176Q55 196 51 248L65 250Q67 212 79 190Z" fill="${c}"/><path d="M129 176Q145 196 149 248L135 250Q133 212 121 190Z" fill="${c}"/>`;
 if(kind==='puff')return(sk?`<path d="M68 188Q60 216 57 246M132 188Q140 216 143 246" stroke="${sk}" stroke-width="11" stroke-linecap="round" fill="none"/>`:'')+`<ellipse cx="71" cy="185" rx="14" ry="12" fill="${c}"/><ellipse cx="129" cy="185" rx="14" ry="12" fill="${c}"/><path d="M60 194Q71 199 82 194M118 194Q129 199 140 194" stroke="${shade(c,-.2)}" stroke-width="1.6" fill="none"/>`;
 return`<path d="M68 180Q56 206 55 242M132 180Q144 206 145 242" stroke="${c}" stroke-width="20" stroke-linecap="round" fill="none"/><path d="M48 243H62M138 243H152" stroke="${shade(c,-.2)}" stroke-width="6" stroke-linecap="round"/>`;
}
function hands(sk,nail){
 let s=`<circle cx="58" cy="253" r="7.5" fill="${sk}"/><circle cx="142" cy="253" r="7.5" fill="${sk}"/>`;
 if(nail)[[53,258],[58,260.5],[63,258],[137,258],[142,260.5],[147,258]].forEach(p=>s+=`<ellipse cx="${p[0]}" cy="${p[1]}" rx="2" ry="2.4" fill="${nail.c}" stroke="${shade(nail.c,-.3)}" stroke-width=".5"/>`);
 return s;
}
function motif(O,pts,branch){
 const p=O.pat,t=O.t2;let s='';
 if(p==='mai'||p==='dao'){const c1=p==='mai'?'#ffd21f':'#ff8fb1',c2=p==='mai'?'#e8862b':'#c2185b';if(branch)s+=`<path d="${branch}" stroke="#6b3f1d" stroke-width="2" fill="none" stroke-linecap="round"/>`;pts.forEach((q,i)=>s+=flower(q[0],q[1],i%3===0?5.5:4.3,c1,c2));}
 else if(p==='gam')pts.forEach(q=>s+=`<circle cx="${q[0]}" cy="${q[1]}" r="3.6" fill="none" stroke="${t}" stroke-width="1.3"/><circle cx="${q[0]}" cy="${q[1]}" r="1.1" fill="${t}"/>`);
 else if(p==='may')pts.forEach(q=>s+=cloudM(q[0],q[1],t));
 else if(p==='sen')pts.slice(0,3).forEach(q=>s+=`<ellipse cx="${q[0]-6}" cy="${q[1]+6}" rx="8" ry="3.5" fill="#3f9b5a"/><g transform="translate(${q[0]} ${q[1]})"><ellipse rx="3" ry="8" fill="#ff8fb1"/><ellipse rx="3" ry="7" fill="#ffb3c9" transform="rotate(-35)"/><ellipse rx="3" ry="7" fill="#ffb3c9" transform="rotate(35)"/></g>`);
 return s;
}
const PTS_DAI=[[92,242],[104,226],[116,208],[84,262],[110,240],[78,280],[124,272],[96,284]];
const BR_DAI='M62 292Q86 266 92 242Q98 222 118 206';
function body(O,sk,nail,bare,back){
 const c=O.c,t=O.t2,cd=shade(c,-.18);let s='';
 const neck=bare?'':`<rect x="90" y="148" width="20" height="30" fill="${sk}"/><ellipse cx="100" cy="160" rx="11" ry="4" fill="${shade(sk,-.15)}" opacity=".6"/>`;
 const H=bare?'':hands(sk,nail);
 if(O.t==='dai'){const pant=O.pant||'#fff3dc';
  s+=neck+`<path d="M66 212Q58 252 52 293L148 293Q142 252 134 212Z" fill="${cd}"/><path d="M74 228L67 299L97 299L100 254L103 299L133 299L126 228Z" fill="${pant}"/><path d="M100 254V299" stroke="${shade(pant,-.15)}" stroke-width="1.5"/><ellipse cx="82" cy="300" rx="12" ry="4.5" fill="${t}"/><ellipse cx="118" cy="300" rx="12" ry="4.5" fill="${t}"/>`;
  s+=arms('long',c)+H+`<path d="M70 174Q100 164 130 174L135 213Q100 221 65 213Z" fill="${c}"/><path d="M70 210Q100 218 130 210Q134 252 143 293L57 293Q66 252 70 210Z" fill="${c}"/>`;
  s+=motif(O,PTS_DAI,BR_DAI)+(O.pat==='mai'||O.pat==='dao'?motif(O,[[84,192]]):motif(O,[[84,192],[114,196]]));
  s+=`<path d="M65 213Q100 221 135 213" stroke="${shade(c,-.25)}" stroke-width="1.6" fill="none" opacity=".7"/><path d="M57 292H143" stroke="${t}" stroke-width="4"/><path d="M78 222Q74 256 68 286" stroke="#fff" stroke-width="3" opacity=".2" fill="none"/>`;
  s+=back?`<path d="M87 158H113V172Q100 176 87 172Z" fill="${c}" stroke="${t}" stroke-width="2"/>`:`<path d="M87 158H113V174Q100 179 87 174Z" fill="${c}" stroke="${t}" stroke-width="2"/><path d="M112 172Q123 181 133 186" stroke="${t}" stroke-width="2" fill="none"/><circle cx="119" cy="178" r="1.8" fill="${t}"/><circle cx="127" cy="183" r="1.8" fill="${t}"/>`;
 }else if(O.t==='vay'){
  if(!bare)s+=`<rect x="81" y="250" width="14" height="42" rx="5" fill="${sk}"/><rect x="105" y="250" width="14" height="42" rx="5" fill="${sk}"/><rect x="81" y="274" width="14" height="18" fill="#fff"/><rect x="105" y="274" width="14" height="18" fill="#fff"/>`;
  s+=`<ellipse cx="87" cy="295" rx="11" ry="5" fill="#a3132a"/><ellipse cx="113" cy="295" rx="11" ry="5" fill="#a3132a"/>`+neck+arms('puff',c,bare?null:sk)+H;
  s+=`<path d="M72 176Q100 166 128 176L131 214Q100 220 69 214Z" fill="${c}"/><path d="M69 212Q100 220 131 212L154 264Q100 278 46 264Z" fill="${c}"/>`;
  s+=motif(O,[[80,238],[112,232],[96,254],[126,252],[70,256]])+`<path d="M46 264Q100 278 154 264" stroke="#fff" stroke-width="4" stroke-dasharray="1 6" stroke-linecap="round" fill="none"/><path d="M69 213Q100 220 131 213" stroke="${t}" stroke-width="4" fill="none"/>`;
  if(!back)s+=`<path d="M84 166Q90 182 100 170Q110 182 116 166Q100 173 84 166Z" fill="#fff"/><circle cx="100" cy="190" r="2.2" fill="${t}"/><circle cx="100" cy="200" r="2.2" fill="${t}"/>`;
 }else if(O.t==='ct'){
  if(!bare)s+=`<rect x="86" y="280" width="12" height="14" fill="${sk}"/><rect x="102" y="280" width="12" height="14" fill="${sk}"/>`;
  s+=`<ellipse cx="90" cy="296" rx="10" ry="4.5" fill="${t}"/><ellipse cx="110" cy="296" rx="10" ry="4.5" fill="${t}"/><path d="M70 232L58 284H142L130 232Z" fill="#fff6ea"/>`;for(let x=70;x<=130;x+=10)s+=`<path d="M${x} 234L${x+(x-100)*.25} 284" stroke="#ead9c2" stroke-width="1.4"/>`;
  s+=neck+arms('puff',c,bare?null:sk)+H+`<path d="M70 174Q100 164 130 174L134 212Q100 220 66 212Z" fill="${c}"/><path d="M68 210Q100 218 132 210Q136 236 140 262L60 262Q64 236 68 210Z" fill="${c}"/><path d="M60 261H140" stroke="${t}" stroke-width="4"/>`;
  s+=motif(O,[[90,238],[112,226],[80,252],[120,250]],'M64 260Q88 244 96 228Q102 216 116 210')+(back?'':`<path d="M87 158H113V174Q100 179 87 174Z" fill="${c}" stroke="${t}" stroke-width="2"/>`);
 }else if(O.t==='hood'){
  if(!bare)s+=`<rect x="84" y="262" width="13" height="30" rx="4" fill="${sk}"/><rect x="103" y="262" width="13" height="30" rx="4" fill="${sk}"/>`;
  s+=`<path d="M78 292h22v6H74q0-6 4-6zM100 292h22q4 0 4 6H100z" fill="#fff" stroke="#ddd"/><path d="M66 236L56 268H144L134 236Z" fill="#fff3dc"/>`;for(let x=66;x<=134;x+=11)s+=`<path d="M${x} 238L${x+(x-100)*.15} 268" stroke="#e6d4b4" stroke-width="1.3"/>`;
  s+=neck+arms('thick',c)+H+`<path d="M64 176Q100 162 136 176L142 240Q100 250 58 240Z" fill="${c}"/><ellipse cx="100" cy="171" rx="26" ry="8" fill="${shade(c,-.25)}"/>`;
  if(!back)s+=`<path d="M80 218H120L114 236H86Z" fill="${shade(c,-.12)}"/><path d="M94 176V196M106 176V196" stroke="#fff" stroke-width="1.6"/><circle cx="100" cy="202" r="11" fill="${t}"/><text x="100" y="206" text-anchor="middle" font-family="Charm,serif" font-weight="700" font-size="9" fill="#a3132a">Phúc</text>`;
 }else if(O.t==='chef'){
  s+=`<path d="M72 236L66 299H97L100 258L103 299H134L128 236Z" fill="#33333d"/><ellipse cx="82" cy="300" rx="11" ry="4" fill="#222"/><ellipse cx="118" cy="300" rx="11" ry="4" fill="#222"/>`+neck+arms('long',c)+H+`<path d="M68 174Q100 164 132 174L138 244Q100 252 62 244Z" fill="${c}" stroke="#e6e6e6"/><path d="M76 196H124L128 258Q100 266 72 258Z" fill="#ffb3c7"/><path d="M84 168L100 188L116 168Z" fill="${t}"/><circle cx="92" cy="208" r="2" fill="#ccc"/>`;
 }else{const pant=O.pant||'#1d1d22';
  s+=`<path d="M72 234L65 299H97L100 258L103 299H135L128 234Z" fill="${pant}"/><ellipse cx="82" cy="300" rx="11" ry="4" fill="#5b3a22"/><ellipse cx="118" cy="300" rx="11" ry="4" fill="#5b3a22"/>`+neck+arms('long',c)+H;
  s+=`<path d="M70 174Q100 164 130 174L137 240L118 244L100 238L82 244L63 240Z" fill="${c}"/><path d="M70 176Q100 182 130 176" stroke="${shade(c,-.2)}" stroke-width="1.5" fill="none"/>`;
  if(!back)s+=`<path d="M100 172V238" stroke="${shade(c,-.25)}" stroke-width="1.2"/>`+[186,200,214,228].map(y=>`<circle cx="100" cy="${y}" r="2" fill="${t}"/>`).join('');
 }
 return s;
}
function accFront(ac,sk){
 let s='';const has=k=>ac.includes(k);
 if(has('khan'))s+=`<path d="M36 72Q100 18 164 72" stroke="#c8102e" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M40 66Q100 16 160 66" stroke="#ffd23f" stroke-width="2" fill="none"/><path d="M46 78Q100 32 154 78" stroke="#8a0c1f" stroke-width="1.6" fill="none"/>`;
 if(has('khanxep'))s+=`<path d="M36 70Q100 14 164 70" stroke="#1a1a22" stroke-width="18" fill="none" stroke-linecap="round"/><path d="M40 62Q100 12 160 62M42 74Q100 24 158 74" stroke="#3a3a48" stroke-width="2" fill="none"/>`;
 if(has('bom')){s+=`<path d="M38 74Q100 14 162 74" stroke="#ff8fb1" stroke-width="7" fill="none" stroke-linecap="round"/>`;[[50,52],[72,34],[100,28],[128,34],[150,52]].forEach((p,i)=>s+=flower(p[0],p[1],i===2?8:6,'#ff8fb1','#c2185b'))}
 if(has('tram'))s+=`<path d="M128 40L174 8" stroke="#d4a017" stroke-width="4" stroke-linecap="round"/><circle cx="130" cy="40" r="7" fill="#ffd23f" stroke="#b8860b" stroke-width="1.5"/>`+flower(130,40,4,'#d0102e','#ffd23f')+`<path d="M136 46v14M142 42v12" stroke="#d4a017" stroke-width="1.2"/><circle cx="136" cy="61" r="2.4" fill="#fff" stroke="#d4a017"/><circle cx="142" cy="55" r="2.4" fill="#fff" stroke="#d4a017"/>`;
 if(has('kep_mai'))s+=flower(152,48,8,'#ffd21f','#e8862b')+flower(166,62,6,'#ffd21f','#e8862b')+flower(146,64,5,'#ffe97a','#e8862b');
 if(has('kep_dao'))s+=flower(48,48,8,'#ff8fb1','#c2185b')+flower(34,62,6,'#ff8fb1','#c2185b')+flower(54,64,5,'#ffc1d6','#c2185b');
 if(has('bongtai'))s+=`<path d="M41 114v6M159 114v6" stroke="#d4a017" stroke-width="1.5"/><circle cx="41" cy="124" r="4.5" fill="#fff" stroke="#e0d6c8"/><circle cx="159" cy="124" r="4.5" fill="#fff" stroke="#e0d6c8"/>`;
 if(has('kinh'))s+=`<circle cx="74" cy="106" r="18" fill="rgba(255,255,255,.18)" stroke="#5a2a1a" stroke-width="2.6"/><circle cx="126" cy="106" r="18" fill="rgba(255,255,255,.18)" stroke="#5a2a1a" stroke-width="2.6"/><path d="M92 104Q100 99 108 104" stroke="#5a2a1a" stroke-width="2.6" fill="none"/>`;
 if(has('rau'))s+=`<path d="M78 138Q100 150 122 138Q118 176 100 190Q82 176 78 138Z" fill="#f2f2f2"/><path d="M86 134Q100 128 114 134" stroke="#f2f2f2" stroke-width="5" fill="none" stroke-linecap="round"/>`;
 if(has('chefhat'))s+=`<rect x="58" y="34" width="84" height="22" rx="6" fill="#fff" stroke="#e6e6e6"/><circle cx="72" cy="22" r="20" fill="#fff"/><circle cx="100" cy="12" r="24" fill="#fff"/><circle cx="128" cy="22" r="20" fill="#fff"/>`;
 if(has('non'))s+=`<path d="M44 70Q54 130 92 158M156 70Q146 130 108 158" stroke="#d0102e" stroke-width="2.4" fill="none"/><path d="M100 -20L12 66Q100 86 188 66Z" fill="#f3dca0" stroke="#c9a45c" stroke-width="2"/><path d="M100 -20L60 74M100 -20L140 74M100 -20V80M100 -20L30 70M100 -20L170 70" stroke="#d6b66f" stroke-width="1.2"/><path d="M16 64Q100 84 184 64" stroke="#d0102e" stroke-width="3" fill="none"/>`;
 if(has('vong')){for(let k=0;k<=8;k++){const t=k/8;s+=`<circle cx="${F1(80+40*t)}" cy="${F1(170+16*4*t*(1-t))}" r="3.4" fill="#3dd6a4" stroke="#1f9c78" stroke-width=".8"/>`}s+=`<path d="M100 186l5 6-5 6-5-6z" fill="#ffd23f"/>`}
 return s;
}
function accHands(ac,sk){
 let s='';const has=k=>ac.includes(k);
 if(has('lixi'))s+=`<rect x="34" y="236" width="24" height="32" rx="3" fill="#d0102e" stroke="#ffd23f" stroke-width="1.6"/><path d="M34 236L46 249L58 236" fill="#a3132a"/><circle cx="46" cy="256" r="5" fill="#ffd23f"/><circle cx="58" cy="253" r="7.5" fill="${sk}"/>`;
 if(has('canhdao'))s+=`<path d="M58 252Q44 214 26 178M40 214L20 206M34 196L46 178" stroke="#6b3f1d" stroke-width="3" fill="none" stroke-linecap="round"/>`+[[26,178],[20,206],[46,178],[36,196],[44,224],[30,190]].map(p=>flower(p[0],p[1],5.5,'#ff8fb1','#c2185b')).join('')+`<circle cx="58" cy="253" r="7.5" fill="${sk}"/>`;
 if(has('den'))s+=`<path d="M142 252L170 222" stroke="#8a5a2b" stroke-width="3" stroke-linecap="round"/><path d="M170 222V236" stroke="#8a5a2b" stroke-width="1.6"/><circle cx="170" cy="252" r="22" fill="#ffb347" opacity=".25"/><ellipse cx="170" cy="252" rx="14" ry="16" fill="#e1251b"/><path d="M164 238Q158 252 164 266M176 238Q182 252 176 266" stroke="#ff8a6b" stroke-width="1.4" fill="none"/><rect x="163" y="235" width="14" height="4" rx="1" fill="#ffd23f"/><rect x="163" y="266" width="14" height="4" rx="1" fill="#ffd23f"/><path d="M170 270v10M166 270l-2 8M174 270l2 8" stroke="#ffd23f" stroke-width="1.5"/><circle cx="142" cy="253" r="7.5" fill="${sk}"/>`;
 else if(has('quat'))s+=`<path d="M142 252L116 210A46 46 0 0 1 172 206Z" fill="#d0102e" stroke="#ffd23f" stroke-width="2"/><path d="M142 252L126 207M142 252L138 203M142 252L150 202M142 252L162 204" stroke="#ffd23f" stroke-width="1.2"/>`+flower(140,216,4,'#ffd21f','#e8862b')+`<circle cx="142" cy="253" r="7.5" fill="${sk}"/>`;
 else if(has('tui'))s+=`<path d="M142 256L150 270M142 256L162 270" stroke="#ffd23f" stroke-width="1.5"/><path d="M144 270H168L172 292Q156 300 140 292Z" fill="#c8102e" stroke="#ffd23f" stroke-width="1.6"/>`+cloudM(158,284,'#ffd23f')+`<circle cx="142" cy="253" r="7.5" fill="${sk}"/>`;
 return s;
}
function basketSVG(n,sk){
 let s=`<path d="M124 258Q142 224 160 258" stroke="#8a5a2b" stroke-width="4" fill="none"/>`;
 const cols=['#ffd23f','#ff8fb1','#d0102e','#3f9b5a','#ff8c42'];for(let i=0;i<Math.min(n,5);i++)s+=`<circle cx="${130+i*6}" cy="${258-(i%2)*4}" r="6" fill="${cols[i]}"/>`;
 s+=`<path d="M120 258H164L158 290H126Z" fill="#c98b4b" stroke="#8a5a2b" stroke-width="1.5"/><path d="M122 268H162M124 278H160M132 258L134 290M142 258V290M152 258L150 290" stroke="#8a5a2b" stroke-width="1" opacity=".7"/><rect x="118" y="255" width="48" height="6" rx="3" fill="#a86f38"/>`;
 return s+`<circle cx="142" cy="253" r="7.5" fill="${sk}"/>`;
}
function avatar(a,o={}){
 const sk=SKIN[a.skin]??SKIN[1],hc=(HAIR[a.hc]||HAIR[0])[0],hd=shade(hc,-.35),hl=shade(hc,.42),O=OUTFIT[a.of]||OUTFIT.dai_do,ac=a.ac||[];
 if(o.only==='outfit')return body(O,sk,null,true,false);
 if(o.back)return avBack(a,sk,hc,hd,hl,O,ac);
 let s='';
 s+=hairBack(a.hs,hc,hd);
 if(o.only!=='head'){s+=body(O,sk,a.nail,false,false)}
 s+=face(a,sk,shade(hc,-.15))+hairFront(a.hs,hc,hd,hl)+accFront(ac,sk);
 if(o.only!=='head'){s+=accHands(ac,sk);if(o.basket)s+=basketSVG(o.bn||0,sk)}
 return s;
}
function avBack(a,sk,hc,hd,hl,O,ac){
 let s=body(O,sk,null,false,true);
 s+=`<ellipse cx="41" cy="106" rx="7" ry="10" fill="${shade(sk,-.14)}"/><ellipse cx="159" cy="106" rx="7" ry="10" fill="${shade(sk,-.14)}"/><circle cx="100" cy="96" r="60" fill="${sk}"/>`;
 const cap=`<path d="M38 112C30 40 70 12 100 12C130 12 170 40 162 112Q156 156 100 162Q44 156 38 112Z" fill="${hc}"/>`;
 switch(a.hs){
  case 0:s+=`<path d="M30 100C20 24 68 4 100 4C132 4 180 24 170 100L178 232Q172 248 156 244Q148 254 134 247Q120 255 108 247L92 247Q80 255 66 247Q52 254 44 244Q28 248 22 232Z" fill="${hc}"/><path d="M100 8V240M70 30Q60 140 64 240M130 30Q140 140 136 240" stroke="${hd}" stroke-width="2.4" opacity=".45" fill="none"/>`;break;
  case 1:s+=cap+`<circle cx="100" cy="22" r="27" fill="${hc}"/><path d="M76 44Q100 54 124 44" stroke="#ffd23f" stroke-width="5" fill="none"/><path d="M100 50V150" stroke="${hd}" stroke-width="2" opacity=".4"/>`;break;
  case 2:s+=cap+`<circle cx="46" cy="38" r="24" fill="${hc}"/><circle cx="154" cy="38" r="24" fill="${hc}"/><path d="M100 14V156" stroke="${hd}" stroke-width="2.2" opacity=".5"/><path d="M26 54l-8 10 12-2zM174 54l8 10-12-2z" fill="#d0102e"/>`;break;
  case 3:s+=`<path d="M28 100C22 28 68 8 100 8C132 8 178 28 172 100L176 160Q168 172 152 166Q140 176 126 168L74 168Q60 176 48 166Q32 172 24 160Z" fill="${hc}"/><path d="M100 10V166" stroke="${hd}" stroke-width="2.2" opacity=".45"/>`;break;
  default:s+=cap;for(let k=0;k<8;k++){s+=`<ellipse cx="${100+(k%2?4:-4)}" cy="${150+k*14}" rx="11" ry="9" fill="${hc}" stroke="${hd}" stroke-width="1.4"/>`}s+=`<path d="M100 262l-12 6 4-10zM100 262l12 6-4-10z" fill="#d0102e"/><circle cx="100" cy="262" r="3.5" fill="#ffd23f"/>`;
 }
 s+=`<path d="M58 44Q100 24 142 44" stroke="${hl}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/>`;
 const has=k=>ac.includes(k);
 if(has('khan'))s+=`<path d="M36 74Q100 20 164 74" stroke="#c8102e" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M40 68Q100 18 160 68" stroke="#ffd23f" stroke-width="2" fill="none"/>`;
 if(has('bom'))s+=`<path d="M38 76Q100 16 162 76" stroke="#ff8fb1" stroke-width="7" fill="none" stroke-linecap="round"/>`;
 if(has('kep_mai'))s+=flower(48,50,8,'#ffd21f','#e8862b')+flower(36,64,6,'#ffd21f','#e8862b');
 if(has('kep_dao'))s+=flower(152,50,8,'#ff8fb1','#c2185b')+flower(164,64,6,'#ff8fb1','#c2185b');
 if(has('tram'))s+=`<path d="M72 40L26 8" stroke="#d4a017" stroke-width="4" stroke-linecap="round"/><circle cx="70" cy="40" r="7" fill="#ffd23f"/>`;
 if(has('non'))s+=`<path d="M100 -20L12 66Q100 86 188 66Z" fill="#f3dca0" stroke="#c9a45c" stroke-width="2"/><path d="M100 -20L60 74M100 -20L140 74M100 -20V80M100 -20L30 70M100 -20L170 70" stroke="#d6b66f" stroke-width="1.2"/><path d="M16 64Q100 84 184 64" stroke="#d0102e" stroke-width="3" fill="none"/>`;
 if(has('den'))s+=`<path d="M58 252L30 222V236" stroke="#8a5a2b" stroke-width="2.4" fill="none"/><circle cx="30" cy="252" r="22" fill="#ffb347" opacity=".25"/><ellipse cx="30" cy="252" rx="14" ry="16" fill="#e1251b"/><rect x="23" y="235" width="14" height="4" fill="#ffd23f"/><rect x="23" y="266" width="14" height="4" fill="#ffd23f"/>`;
 return s;
}
const VB={full:'-8 -24 216 332',head:'20 -14 160 180',outfit:'40 150 120 154'};
function avSVG(a,o={}){return`<svg class="${o.cls||'av'}" viewBox="${o.vb||VB[o.only]||VB.full}" ${o.w?`width="${o.w}"`:''} aria-hidden="true">${avatar(a,o)}</svg>`}

/* ============ illustrated icons for the dress-up menu ============ */
const ACCI={
 kep_mai:()=>flower(24,26,11,'#ffd21f','#e8862b')+flower(42,20,8,'#ffd21f','#e8862b')+flower(40,40,7,'#ffe97a','#e8862b')+`<rect x="12" y="46" width="40" height="6" rx="3" fill="#c9a227"/>`,
 kep_dao:()=>flower(24,26,11,'#ff8fb1','#c2185b')+flower(42,20,8,'#ff8fb1','#c2185b')+flower(40,40,7,'#ffc1d6','#c2185b')+`<rect x="12" y="46" width="40" height="6" rx="3" fill="#c9a227"/>`,
 khan:()=>`<ellipse cx="32" cy="34" rx="24" ry="14" fill="none" stroke="#c8102e" stroke-width="10"/><ellipse cx="32" cy="34" rx="24" ry="14" fill="none" stroke="#ffd23f" stroke-width="1.6"/><path d="M14 30Q32 18 50 30" stroke="#8a0c1f" stroke-width="1.4" fill="none"/>`,
 non:()=>`<path d="M32 6L3 46Q32 58 61 46Z" fill="#f3dca0" stroke="#c9a45c" stroke-width="2"/><path d="M32 6L18 50M32 6L46 50M32 6V54" stroke="#d1b06a" stroke-width="1.2"/><path d="M6 45Q32 55 58 45" stroke="#c8102e" stroke-width="2.5" fill="none"/>`,
 vong:()=>{let s='';for(let k=0;k<16;k++){const a=k/16*6.283;s+=`<circle cx="${F1(32+20*Math.cos(a))}" cy="${F1(28+17*Math.sin(a))}" r="3.6" fill="#3dd6a4" stroke="#1f9c78" stroke-width=".8"/>`}return s+`<path d="M32 46l6 7-6 7-6-7z" fill="#ffd23f"/>`},
 kinh:()=>`<circle cx="18" cy="32" r="12" fill="#e9f6ff" stroke="#5a2a1a" stroke-width="3"/><circle cx="46" cy="32" r="12" fill="#e9f6ff" stroke="#5a2a1a" stroke-width="3"/><path d="M30 30Q32 26 34 30M6 30L2 26M58 30L62 26" stroke="#5a2a1a" stroke-width="3" fill="none"/>`,
 lixi:()=>`<rect x="16" y="8" width="32" height="46" rx="3" fill="#d0102e" stroke="#ffd23f" stroke-width="2"/><path d="M16 8L32 26L48 8" fill="#a3132a"/><circle cx="32" cy="36" r="8" fill="#ffd23f"/><text x="32" y="40" text-anchor="middle" font-family="Charm,serif" font-weight="700" font-size="8" fill="#a3132a">Lộc</text>`,
 den:()=>`<circle cx="32" cy="32" r="26" fill="#ffb347" opacity=".25"/><path d="M32 2v8" stroke="#7a3b1d" stroke-width="2"/><ellipse cx="32" cy="32" rx="18" ry="20" fill="#e1251b"/><path d="M24 14Q16 32 24 50M40 14Q48 32 40 50" stroke="#ff8a6b" stroke-width="1.6" fill="none"/><rect x="23" y="10" width="18" height="5" rx="2" fill="#ffd23f"/><rect x="23" y="49" width="18" height="5" rx="2" fill="#ffd23f"/><path d="M32 54v8M28 54l-2 7M36 54l2 7" stroke="#ffd23f" stroke-width="1.6"/>`,
 tram:()=>`<path d="M8 56L52 14" stroke="#d4a017" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="16" r="9" fill="#ffd23f" stroke="#b8860b" stroke-width="1.5"/>`+flower(50,16,5,'#d0102e','#ffd23f')+`<path d="M42 24v14M48 26v10" stroke="#d4a017" stroke-width="1.2"/><circle cx="42" cy="40" r="3" fill="#fff" stroke="#d4a017"/><circle cx="48" cy="38" r="3" fill="#fff" stroke="#d4a017"/>`,
 bom:()=>`<path d="M8 52Q32 2 56 52" stroke="#ff8fb1" stroke-width="6" fill="none" stroke-linecap="round"/>`+flower(16,30,6,'#ff8fb1','#c2185b')+flower(32,16,8,'#ff8fb1','#c2185b')+flower(48,30,6,'#ff8fb1','#c2185b'),
 bongtai:()=>`<path d="M20 10q-6 4 0 10v10M44 10q-6 4 0 10v10" stroke="#d4a017" stroke-width="2" fill="none"/><circle cx="20" cy="40" r="9" fill="#fff" stroke="#e0d6c8" stroke-width="1.5"/><circle cx="44" cy="40" r="9" fill="#fff" stroke="#e0d6c8" stroke-width="1.5"/><circle cx="17" cy="37" r="2.5" fill="#fff"/><circle cx="41" cy="37" r="2.5" fill="#fff"/>`,
 quat:()=>`<path d="M32 58L4 18A42 42 0 0 1 60 18Z" fill="#d0102e" stroke="#ffd23f" stroke-width="2"/><path d="M32 58L16 10M32 58L28 4M32 58L38 4M32 58L50 10" stroke="#ffd23f" stroke-width="1.3"/>`+flower(30,22,5,'#ffd21f','#e8862b'),
 canhdao:()=>`<path d="M6 58Q24 34 30 22Q36 10 54 4M24 38L40 40M30 22L18 14" stroke="#6b3f1d" stroke-width="3" fill="none" stroke-linecap="round"/>`+[[54,4],[40,40],[18,14],[30,22],[20,44],[44,14],[12,52]].map(p=>flower(p[0],p[1],5.5,'#ff8fb1','#c2185b')).join(''),
 tui:()=>`<path d="M22 14Q32 4 42 14" stroke="#ffd23f" stroke-width="2.5" fill="none"/><path d="M16 18H48L54 52Q32 62 10 52Z" fill="#c8102e" stroke="#ffd23f" stroke-width="2"/>`+cloudM(34,40,'#ffd23f')
};
const accIcon=(k,s=56)=>`<svg viewBox="0 0 64 64" width="${s}" height="${s}" aria-hidden="true">${ACCI[k]()}</svg>`;
function lipIcon(c){return`<svg viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><path d="M8 32Q20 20 32 27Q44 20 56 32Q44 48 32 48Q20 48 8 32Z" fill="${c||'#e8958a'}"/><path d="M8 32Q32 38 56 32" stroke="${shade(c||'#e8958a',-.3)}" stroke-width="1.6" fill="none"/><ellipse cx="38" cy="40" rx="6" ry="2.4" fill="#fff" opacity=".5"/></svg>`}
function blushIcon(c){return`<svg viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><circle cx="32" cy="32" r="28" fill="#f9d3b4"/><ellipse cx="32" cy="34" rx="18" ry="10" fill="${c||'#f9d3b4'}" opacity=".7"/>${c?`<path d="M20 36l5-6M28 37l5-6M36 37l5-6" stroke="${shade(c,-.25)}" stroke-width="2" stroke-linecap="round"/>`:'<path d="M18 46L46 18" stroke="#c8102e" stroke-width="3"/>'}</svg>`}
function shadIcon(c){return`<svg viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><rect width="64" height="64" rx="12" fill="#f9d3b4"/>${c?`<ellipse cx="32" cy="26" rx="24" ry="11" fill="${c}" opacity=".6"/>`:''}<ellipse cx="32" cy="36" rx="12" ry="14" fill="#5a3420"/><circle cx="36" cy="30" r="4" fill="#fff"/><path d="M14 30Q32 12 52 28l5-4" stroke="#2a1a1a" stroke-width="3.6" fill="none" stroke-linecap="round"/></svg>`}
function eyeIcon(st,col){return`<svg viewBox="40 80 120 50" width="84" height="35" aria-hidden="true"><rect x="40" y="80" width="120" height="50" fill="#f9d3b4"/>${eye(st,74,col,-1)}${eye(st,126,col,1)}</svg>`}
function stkIcon(i){const b='<svg viewBox="0 0 64 64" width="48" height="48" aria-hidden="true"><circle cx="32" cy="32" r="28" fill="#fff4ea"/>';return b+(i===1?flower(32,32,14,'#ffd21f','#e8862b'):i===2?flower(32,32,14,'#ff8fb1','#c2185b'):i===3?star4(24,26,9,'#f6c445')+star4(42,40,7,'#f6c445')+star4(42,20,4,'#f6c445'):i===4?heart(32,32,12,'#e0102e'):'<path d="M14 50L50 14" stroke="#c8102e" stroke-width="4"/>')+'</svg>'}
function lockIcon(c){return`<svg viewBox="0 0 64 64" width="52" height="52" aria-hidden="true"><path d="M22 8C40 6 52 22 46 40C42 52 48 58 52 60C36 60 22 50 22 38C22 26 14 18 22 8Z" fill="${c}"/><path d="M28 14Q38 16 42 28" stroke="${shade(c,.45)}" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`}

/* ============ props ============ */
function tree(kind,x,y,s){
 const m=kind==='mai',R=rng(m?11:23),main=m?'#ffd21f':'#ff7aa8',light=m?'#ffe97a':'#ffc1d6',cen=m?'#e8862b':'#c2185b',base=m?'#f2b705':'#f06a9a';
 let g=`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="2" rx="34" ry="9" fill="rgba(60,40,20,.2)"/><path d="M0 0C-3 -18 4 -30 -2 -48M-2 -32L-24 -54M1 -26L24 -50M-2 -46L-6 -74" stroke="#6b4226" stroke-width="6" stroke-linecap="round" fill="none"/>`;
 [[0,-72,38],[-27,-52,23],[27,-52,23]].forEach(c=>g+=`<circle cx="${c[0]}" cy="${c[1]}" r="${c[2]}" fill="${base}" opacity=".85"/>`);
 [[0,-72,40,34],[-27,-52,24,14],[27,-52,24,14]].forEach(c=>{for(let i=0;i<c[3];i++){const a=R()*6.283,d=Math.sqrt(R())*c[2],px=c[0]+Math.cos(a)*d,py=c[1]+Math.sin(a)*d*.85;g+=`<circle cx="${F1(px)}" cy="${F1(py)}" r="${F1(4+R()*3)}" fill="${R()<.35?light:main}"/>`;if(R()<.55)g+=`<circle cx="${F1(px)}" cy="${F1(py)}" r="1.5" fill="${cen}"/>`}});
 return g+'</g>';
}
function pot(x,y,w,col){return`<path d="M${x-w} ${y-20}L${x-w+4} ${y}L${x+w-4} ${y}L${x+w} ${y-20}Z" fill="${col||'#c8322b'}"/><rect x="${x-w-2}" y="${y-24}" width="${2*w+4}" height="6" rx="2" fill="#ffd23f"/>`}
function quat(x,y,s){const R=rng(5);let g=`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="2" rx="24" ry="6" fill="rgba(60,40,20,.2)"/>${pot(0,0,16)}<circle cx="0" cy="-42" r="24" fill="#3f9b4a"/><circle cx="-15" cy="-34" r="16" fill="#4aae58"/><circle cx="15" cy="-34" r="16" fill="#4aae58"/>`;
 for(let i=0;i<9;i++){const a=R()*6.283,d=8+R()*18;g+=`<circle cx="${F1(Math.cos(a)*d)}" cy="${F1(-38+Math.sin(a)*d*.8)}" r="5.2" fill="#ff9f1c"/><circle cx="${F1(Math.cos(a)*d-1.5)}" cy="${F1(-39.5+Math.sin(a)*d*.8)}" r="1.4" fill="#ffd27a"/>`}return g+'</g>'}
function tung(x,y,s){return`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="2" rx="22" ry="6" fill="rgba(60,40,20,.2)"/>${pot(0,0,15,'#8a5a2b')}<path d="M0 -76L-22 -40H22Z" fill="#1f6b41"/><path d="M0 -62L-27 -26H27Z" fill="#2a8a52"/><path d="M0 -46L-32 -22H32Z" fill="#35a862"/></g>`}
function cuc(x,y,s){let g=`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="2" rx="22" ry="6" fill="rgba(60,40,20,.2)"/>${pot(0,0,15,'#b5651d')}<path d="M-8 -22L-12 -40M0 -22V-46M8 -22L12 -38" stroke="#3f9b4a" stroke-width="3"/>`;
 [[-12,-42,'#ffd23f'],[0,-50,'#fff'],[12,-40,'#ffd23f'],[-3,-36,'#ffb703'],[6,-30,'#fff']].forEach(f=>g+=flower(f[0],f[1],6,f[2],'#c47f00'));return g+'</g>'}
function truc(x,y,s){let g=`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="2" rx="22" ry="6" fill="rgba(60,40,20,.2)"/>${pot(0,0,15,'#2e7d6b')}`;
 [[-8,70],[0,86],[8,62]].forEach(b=>{g+=`<rect x="${b[0]-3}" y="${-b[1]-20}" width="6" height="${b[1]}" rx="2" fill="#7bc96f"/>`;for(let k=1;k<4;k++)g+=`<path d="M${b[0]-3} ${F1(-20-b[1]*k/4)}H${b[0]+3}" stroke="#3f8f3a" stroke-width="1.5"/>`;g+=`<path d="M${b[0]} ${-20-b[1]+10}l12 -6M${b[0]} ${-20-b[1]+22}l-12 -6" stroke="#4aae58" stroke-width="3" stroke-linecap="round"/>`});return g+'</g>'}
function lantern(x,y,s,sway=true,col='#d62828'){return`<g transform="translate(${x} ${y}) scale(${s||1})"><g class="${sway?'sway':''}"><path d="M0 -12V-4" stroke="#7a3b1d" stroke-width="1.5"/><rect x="-5" y="-5" width="10" height="3" fill="#ffd23f"/><ellipse cx="0" cy="6" rx="8.5" ry="10" fill="${col}"/><path d="M-3 -3Q-6 6 -3 15M3 -3Q6 6 3 15" stroke="rgba(255,255,255,.35)" stroke-width="1" fill="none"/><rect x="-5" y="14" width="10" height="3" fill="#ffd23f"/><path d="M0 17V26M-3 17L-4 24M3 17L4 24" stroke="#ffd23f" stroke-width="1.3"/></g></g>`}
function lanternIcon(col,s=48){return`<svg viewBox="0 0 64 64" width="${s}" height="${s}" aria-hidden="true"><circle cx="32" cy="32" r="28" fill="${col}" opacity=".2"/><path d="M32 2v8" stroke="#7a3b1d" stroke-width="2"/><ellipse cx="32" cy="32" rx="19" ry="21" fill="${col}"/><path d="M24 13Q15 32 24 51M40 13Q49 32 40 51M32 11V53" stroke="rgba(255,255,255,.35)" stroke-width="1.6" fill="none"/><rect x="22" y="9" width="20" height="5" rx="2" fill="#ffd23f"/><rect x="22" y="50" width="20" height="5" rx="2" fill="#ffd23f"/><path d="M32 55v8M28 55l-2 7M36 55l2 7" stroke="#ffd23f" stroke-width="1.6"/></svg>`}
const ICON={
 banhchung:'<rect x="6" y="8" width="36" height="34" rx="5" fill="#4aa564" stroke="#2c7a43" stroke-width="2"/><path d="M6 8L16 18M42 8L32 18" stroke="#2c7a43" stroke-width="1.5"/><path d="M6 20H42M6 31H42M18 8V42M30 8V42" stroke="#efd99a" stroke-width="2.2"/>',
 banhtet:'<rect x="4" y="15" width="40" height="19" rx="9" fill="#4aa564" stroke="#2c7a43" stroke-width="2"/><path d="M13 15V34M24 15V34M35 15V34" stroke="#efd99a" stroke-width="2"/><ellipse cx="42" cy="24.5" rx="2" ry="6" fill="#f4e7a8"/>',
 nguqua:'<ellipse cx="24" cy="38" rx="19" ry="6" fill="#d6a23a"/><circle cx="14" cy="31" r="7" fill="#f7a31c"/><circle cx="34" cy="31" r="7" fill="#e53935"/><circle cx="24" cy="26" r="8" fill="#8bc34a"/><circle cx="19" cy="19" r="6" fill="#ffd54f"/><circle cx="30" cy="18" r="6" fill="#ec407a"/>',
 canhdao:'<path d="M5 43C16 31 25 20 41 7" stroke="#6d4224" stroke-width="3" fill="none"/>'+[[14,34],[22,27],[30,19],[38,10],[19,36],[33,25],[27,12]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#ff7aa8"/><circle cx="${p[0]}" cy="${p[1]}" r="1.6" fill="#c2185b"/>`).join(''),
 canhmai:'<path d="M5 43C16 31 25 20 41 7" stroke="#6d4224" stroke-width="3" fill="none"/>'+[[14,34],[22,27],[30,19],[38,10],[19,36],[33,25],[27,12]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="#ffd21f"/><circle cx="${p[0]}" cy="${p[1]}" r="1.6" fill="#e8862b"/>`).join(''),
 do:'<circle cx="16" cy="26" r="9" fill="#f2c94c"/><circle cx="30" cy="22" r="9" fill="#f5d66b"/><circle cx="24" cy="34" r="9" fill="#e8b93a"/><circle cx="34" cy="34" r="7" fill="#f2c94c"/>',
 la:'<path d="M8 40Q4 14 40 6Q44 34 8 40Z" fill="#3f9b4a"/><path d="M8 40Q22 24 40 6" stroke="#2c7a43" stroke-width="2" fill="none"/>',
 duong:'<rect x="6" y="22" width="14" height="14" fill="#fff" stroke="#ddd"/><rect x="22" y="22" width="14" height="14" fill="#fff" stroke="#ddd"/><rect x="14" y="8" width="14" height="14" fill="#fff" stroke="#ddd"/>',
 scroll:'<rect x="8" y="6" width="32" height="36" fill="#d0102e" stroke="#ffd23f" stroke-width="2"/><rect x="5" y="4" width="38" height="4" rx="2" fill="#8a5a2b"/><rect x="5" y="40" width="38" height="4" rx="2" fill="#8a5a2b"/><text x="24" y="29" text-anchor="middle" font-family="Charm,serif" font-weight="700" font-size="13" fill="#ffe7a3">Phúc</text>',
 photo:'<rect x="5" y="8" width="38" height="32" rx="2" fill="#fff" stroke="#ddd"/><rect x="9" y="12" width="30" height="20" fill="#ffc1d6"/><circle cx="24" cy="22" r="6" fill="#f9d3b4"/><path d="M14 32Q24 22 34 32" fill="#d0102e"/>'
};
const icoSVG=(k,s=48)=>`<svg viewBox="0 0 48 48" width="${s}" height="${s}" aria-hidden="true">${ICON[k]}</svg>`;
const svgAt=(k,x,y,s)=>`<svg x="${F1(x-s/2)}" y="${F1(y-s/2)}" width="${s}" height="${s}" viewBox="0 0 48 48">${ICON[k]}</svg>`;
const DEF_AV={skin:1,hs:0,hc:0,eye:0,ec:0,bl:1,lp:1,sh:1,st:1,of:'dai_do',ac:['kep_mai'],nail:null};
function art(k,s=48){
 if(k.startsWith('of:'))return avSVG({...DEF_AV,of:k.slice(3)},{only:'outfit',cls:'ia',w:s});
 if(k.startsWith('ac:'))return accIcon(k.slice(3),s);
 if(k.startsWith('lan:'))return lanternIcon(k.slice(4),s);
 if(k[0]==='#')return icoSVG(k.slice(1),s);
 return`<span class="emo" style="font-size:${Math.round(s*.82)}px">${k}</span>`;
}
