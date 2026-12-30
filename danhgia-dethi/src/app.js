/* Trang thi. Dữ liệu câu hỏi ở minhhoa.js, tong*.js, chuong*.js, dungsai.js; MUC (tên mục, trang) do build.js sinh. */
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const vn=(n,k=2)=>(Math.round(n*100)/100).toLocaleString('vi-VN',{maximumFractionDigits:k});
const KHO='dgdt.';const doc=(k,d)=>{try{return JSON.parse(localStorage.getItem(KHO+k))??d}catch(e){return d}};
const ghi=(k,v)=>{try{v==null?localStorage.removeItem(KHO+k):localStorage.setItem(KHO+k,JSON.stringify(v))}catch(e){}};
function rnd(seed){let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const xao=(A,r)=>{A=[...A];for(let i=A.length-1;i>0;i--){const j=r()*(i+1)|0;[A[i],A[j]]=[A[j],A[i]]}return A};
const LA='ABCD',SAI=doc('sai',{});

/* ---- kho câu: mã ổn định để lưu bài và câu sai ---- */
const CAU={};
MH.forEach((q,i)=>CAU['mh'+(i+1)]={sec:q[0],hoi:q[1],pa:q.slice(2,6),dung:q[6],gt:q[7],luu:q[8],goc:1});
const them=(ma,A)=>A.forEach((q,i)=>CAU[ma+(i+1)]={sec:q[0],hoi:q[1],pa:q.slice(2,6),dung:0,gt:q[6]});
them('qt.',QT);them('t1.',TONG1);them('t2.',TONG2);them('t3.',TONG3);them('c1a.',C1A);them('c1b.',C1B);them('c2a.',C2A);them('c2b.',C2B);them('c3a.',C3A);them('c3b.',C3B);
const themds=(ma,A,goc)=>A.forEach((q,i)=>CAU[ma+(i+1)]={ds:1,sec:q[0],hoi:q[1],y:q[2],luu:q[3],goc});
themds('mhds',MHDS,1);for(const k in DS)themds('ds'+k+'.',DS[k]);
const day=(m,n,a=1)=>Array.from({length:n},(_,i)=>m+(i+a));
/* đề tổng theo đề cương: 34 câu + 4 câu Đúng/Sai. Bỏ vị trí 17, 21, 35 của khung cũ (trùng chủ đề), thêm 2 câu quy trình */
const VT=[...day('',16),'18','19','20',...day('',13,22)],tong=n=>[...VT.slice(0,19).map(v=>`t${n}.`+v),`qt.${n*2-1}`,`qt.${n*2}`,...VT.slice(19).map(v=>`t${n}.`+v),...day(`dst${n}.`,4)];
const DC=[['1','Khái niệm kiểm tra, đánh giá, đo lường',['khai-niem']],['2, 3','Vai trò và chức năng của đánh giá',['vai-tro-chuc-nang']],['4','Nguyên tắc đánh giá',['nguyen-tac']],['5','Triết lí và xu hướng đổi mới',['triet-li','xu-huong']],['6','Đánh giá năng lực và phẩm chất',['nang-luc','grasps-zpd','nl-chung-pc']],['7','Các hình thức đánh giá',['loai-hinh','thuong-xuyen','dinh-ki']],['8','Năm phương pháp đánh giá',['kt-viet','quan-sat','hoi-dap','san-pham','ho-so-pp']],['9','Các công cụ đánh giá',['cau-hoi','bai-tap','de-kiem-tra','bien-hinh','ho-so-cc']],['10','Quy trình một hoạt động đánh giá',['quy-trinh','smart']]];
const cauMuc=k=>Object.keys(CAU).filter(m=>DC[k][2].includes(CAU[m].sec));
const DE={
mh:{ten:'Đề minh hoạ',mo:'Nguyên văn, 35 câu + 3 Đúng/Sai',cau:[...day('mh',35),...day('mhds',3)],phut:60},
t1:{ten:'Đề tổng 1',mo:'34 câu + 4 Đúng/Sai, theo đề cương',cau:tong(1),phut:60},
t2:{ten:'Đề tổng 2',mo:'34 câu + 4 Đúng/Sai, theo đề cương',cau:tong(2),phut:60},
t3:{ten:'Đề tổng 3',mo:'34 câu + 4 Đúng/Sai, theo đề cương',cau:tong(3),phut:60}};
for(const c of [1,2,3])for(const [i,k] of [['1','a'],['2','b']])DE['c'+c+k]={ten:`Chương ${c}, đề ${i}`,cau:[...day('c'+c+k+'.',15),...day('dsc'+c+'.',2,k=='a'?1:3)],phut:25,ch:c};
DC.forEach((d,k)=>DE['m'+k]={ten:`Mục ${d[0]}. ${d[1]}`,muc:k,phut:20});
const nhieu=id=>id=='tron'||id=='sai'||DE[id]?.muc!=null;
const TENCH={1:'Những vấn đề chung về đánh giá',2:'Hình thức và phương pháp đánh giá',3:'Công cụ và kế hoạch đánh giá'};

/* ---- dựng đề ---- */
function dung(id,seed){ // trả về danh sách {ma, tt: thứ tự phương án}
  const r=rnd(seed);let ds;
  const chon=A=>A[r()*A.length|0],de=['mh','t1.','t2.','t3.'],khac={16:[16,17],20:[20,21],27:[27,35]};
  if(id=='tron'){const q=xao(day('qt.',6),r).slice(0,2),v=VT.map(x=>chon(de)+chon(khac[x]||[x]));ds=[...v.slice(0,19),...q,...v.slice(19),...[1,2,3].map(i=>chon(['mhds','dst1.','dst2.','dst3.'])+i),chon(['dst1.4','dst2.4','dst3.4'])]}
  else if(DE[id]?.muc!=null){const A=xao(cauMuc(DE[id].muc),r);ds=[...A.filter(m=>!CAU[m].ds).slice(0,15),...A.filter(m=>CAU[m].ds).slice(0,2)]}
  else if(id=='sai')ds=xao(Object.keys(SAI).filter(k=>CAU[k]),r).slice(0,30).sort((a,b)=>!!CAU[a].ds-!!CAU[b].ds);
  else ds=DE[id].cau;
  const mc=ds.filter(m=>!CAU[m].ds),vt=xao(Array.from({length:mc.length},(_,i)=>i%4),r);let n=0;
  return ds.map(ma=>{const c=CAU[ma];if(c.ds)return{ma,tt:c.goc?[0,1,2,3]:xao([0,1,2,3],r)};
    if(c.goc){n++;return{ma,tt:[0,1,2,3]}}
    const khac=xao([0,1,2,3].filter(x=>x!=c.dung),r);khac.splice(vt[n++],0,c.dung);return{ma,tt:khac}})}
const tenDe=id=>id=='tron'?'Đề trộn':id=='sai'?'Câu từng sai':DE[id].ten;
let B=null; // bài đang làm: {id,seed,kieu,tl:{},dau:{},con,xong,da:{}}
let LS=[];
const diemDS=n=>[0,.1,.25,.5,1][n];
function cham(){const mh=B.id=='mh';let d1=0,n1=0,d2=0,n2=0;const ch={},muc={};LS.forEach(({ma,tt},i)=>{const c=CAU[ma],t=B.tl[i];let tile;
  if(c.ds){const k=tt.filter((y,j)=>t&&t[j]!=null&&t[j]===c.y[y][1]).length;d2+=mh?diemDS(k):k/4;n2++;tile=k/4}else{n1++;tile=t!=null&&tt[t]==c.dung?1:0;d1+=tile}
  const h=MUC[c.sec].ch;(ch[h]??=[0,0])[0]+=c.ds?tile*4:tile;ch[h][1]+=c.ds?4:1;if(tile<1)(muc[c.sec]??=[]).push(i)});
  const w1=mh?7:n1/(n1+4*n2)*10,w2=10-w1;return{d1,n1,d2,n2,p1:n1?d1/n1*w1:0,p2:n2?d2/n2*w2:0,tong:(n1?d1/n1*w1:0)+(n2?d2/n2*w2:0),ch,muc,w1:n1?w1:0,w2:n2?w2:0}}
const dungCau=i=>{const{ma,tt}=LS[i],c=CAU[ma],t=B.tl[i];return c.ds?!!t&&tt.every((y,j)=>t[j]===c.y[y][1]):t!=null&&tt[t]==c.dung};
const daLam=i=>{const c=CAU[LS[i].ma],t=B.tl[i];return c.ds?!!t&&[0,1,2,3].every(j=>t[j]!=null):t!=null};
const lo=i=>B.xong||B.da[i];

/* ---- vẽ ---- */
const TO=['M10 22 L20 9 M10 27 L26 9 M14 29 L29 13 M20 30 L29 20 M9 15 L15 9','M9 14 L25 27 M12 9 L29 23 M8 20 L19 29 M18 8 L29 16 M9 25 L14 29'];
const o=(chu,to,moi,k=0)=>`<span class="o${moi?' moi':''}" aria-hidden="true">${chu}${to?`<svg viewBox="0 0 38 38"><path d="${TO[k%2]}"/></svg>`:''}</span>`;
const nguon=s=>`<p class="ng">Giáo trình mục ${MUC[s].num}, tr. ${MUC[s].pg}: ${esc(MUC[s].ten)}</p>`;
function veCau(i,moi=-1){const{ma,tt}=LS[i],c=CAU[ma],t=B.tl[i],h=lo(i);
  const co=B.xong?'':`<button class="co" data-co="${i}" aria-pressed="${!!B.dau[i]}" aria-label="Đánh dấu xem lại câu ${i+1}"><svg viewBox="0 0 24 24"><path d="M6 3h12v18l-6-5-6 5z"/></svg></button>`;
  let s=`<div class="hoi"><p><strong>Câu ${i+1}.</strong> ${esc(c.hoi)}</p>${co}</div>`;
  if(c.ds){s+=tt.map((y,j)=>{const[nd,dg,gt]=c.y[y],ch=t?.[j];const nut=(v,ten)=>`<button data-i="${i}" data-j="${j}" data-v="${v}" aria-pressed="${ch===!!v}"${h?' disabled':''}>${o(ten[0],ch===!!v,moi==j*2+v,j)}${ten}</button>`;
      return`<div class="y"><div><b>${'abcd'[j]})</b> ${esc(nd)}</div><div class="ds2">${nut(1,'Đúng')}${nut(0,'Sai')}</div>${h?`<div class="gt"><b class="${ch===dg?'d':'s'}">${ch==null?'Bỏ trống':ch===dg?'✓ Bạn chọn đúng':'✗ Bạn chọn chưa đúng'}. Đáp án: ${dg?'Đúng':'Sai'}.</b> ${esc(gt)}</div>`:''}</div>`}).join('');
    if(!h&&B.kieu=='luyen')s+=`<button class="nut nhe xem" data-xem="${i}"${daLam(i)?'':' disabled hidden'}>Xem đáp án câu này</button>`;
    if(h)s+=`<div class="giai">${nguon(c.sec)}${c.luu?`<p class="luu">${esc(c.luu)}</p>`:''}</div>`}
  else{s+=tt.map((p,j)=>{const ok=p==c.dung;return`<button class="pa${h&&ok?' dung':h&&t==j?' sai':''}" data-i="${i}" data-p="${j}" aria-pressed="${t==j}"${h?' disabled':''}>${o(LA[j],t==j,moi==j,i)}<span>${esc(c.pa[p])}</span>${h&&(ok||t==j)?`<span class="kq">${ok?t==j?'✓ Đúng':'✓ Đáp án':'✗ Bạn chọn'}</span>`:''}</button>`}).join('');
    if(h)s+=`<div class="giai"><p>${esc(c.gt)}</p>${nguon(c.sec)}${c.luu?`<p class="luu">${esc(c.luu)}</p>`:''}</div>`}
  return s}
function veDe(){const n1=LS.filter(x=>!CAU[x.ma].ds).length,n2=LS.length-n1,k=cham();
  let s=`<div class="tuade"><h1>${tenDe(B.id)}</h1><p>Học phần Đánh giá trong giáo dục${B.kieu=='thi'?`, ${phut()} phút`:', luyện tập'}</p></div>`;
  LS.forEach((x,i)=>{if(i==0&&n1)s+=`<h2 class="phan">Dạng 1. Trắc nghiệm nhiều lựa chọn (${vn(k.w1)} điểm)</h2><p>Chọn một phương án đúng nhất.</p>`;
    if(i==n1&&n2)s+=`<h2 class="phan">Dạng 2. Đúng/Sai (${vn(k.w2)} điểm)</h2><p>Với mỗi ý, chọn Đúng hoặc Sai.</p>`;
    s+=`<section class="cau" id="cau${i+1}">${veCau(i)}</section>`});$('#de').innerHTML=s}
function vePhieu(){const mc=[],ds=[];LS.forEach((x,i)=>(CAU[x.ma].ds?ds:mc).push(i));const lam=LS.filter((_,i)=>daLam(i)).length;
  const hang=Math.ceil(mc.length/2);
  $('#phieu').innerHTML=`<h2>Phiếu trả lời</h2><p class="mo">${B.xong?'Bấm số câu để xem lại':`Đã làm ${lam}/${LS.length} câu`}</p>`+
  (mc.length?`<div class="luoi" style="grid-template-rows:repeat(${hang},auto)">${mc.map(i=>{const{ma,tt}=LS[i],c=CAU[ma],t=B.tl[i],h=lo(i);return`<button class="dong${B.dau[i]?' dau':''}" data-toi="${i}" aria-label="Câu ${i+1}, ${t!=null?'đã chọn '+LA[t]:'chưa làm'}"><i>${i+1}</i>${[0,1,2,3].map(j=>`<u class="${t==j?h&&tt[j]!=c.dung?'s':'x':''}${h&&tt[j]==c.dung?' d':''}">${LA[j]}</u>`).join('')}</button>`}).join('')}</div>`:'')+
  (ds.length?`<div class="luoids${ds.length<3?' hai':ds.length==4?' bon':''}">${ds.map(i=>`<button data-toi="${i}" class="${B.dau[i]?'dau':''}"><b>Câu ${i+1}</b>${LS[i].tt.map((y,j)=>{const v=B.tl[i]?.[j],h=lo(i),ok=v===CAU[LS[i].ma].y[y][1],k=h?ok?'d':'s':'x';return`<span><em>${'abcd'[j]}</em><u class="${v===true?k:''}"></u><u class="${v===false?k:''}"></u></span>`}).join('')}<small style="font-size:13px">Đ &nbsp; S</small></button>`).join('')}</div>`:'')+
  (B.xong?'':`<button class="nut" id="nop">${B.kieu=='thi'?'Nộp bài':'Kết thúc và xem điểm'}</button>`)+`<button class="nut nhe" id="dongPhieu">Đóng phiếu</button>`;
  $('#moPhieu').textContent=B.xong?'Mở phiếu trả lời':`Phiếu trả lời: ${lam}/${LS.length} câu`}
function phut(){return B.id=='tron'?60:B.id=='sai'?Math.max(5,Math.ceil(LS.length*1.6)):DE[B.id].phut}
function luu(){if(B&&!B.xong)ghi('bai',B)}

/* ---- vào phòng, đồng hồ ---- */
let dem=0,an=false;
function vao(id,kieu,cu){clearInterval(dem);B=cu||{id,kieu,seed:nhieu(id)?Math.random()*2**31|0:(doc('ls',{})[id]?.lan||0)*977+[...id].reduce((a,c)=>a*31+c.charCodeAt()|0,7),tl:{},dau:{},da:{},giay:0,xong:0};
  if(cu?.ds)LS=cu.ds;else{LS=dung(B.id,B.seed);B.ds=LS}
  $('#nha').hidden=true;$('#phong').hidden=false;$('#kq').hidden=$('#loc').hidden=true;$('#ten').textContent=tenDe(B.id);
  veDe();vePhieu();luu();scrollTo(0,0);let moc=Date.now();$('#gio').hidden=false;chay();
  dem=setInterval(()=>{const g=Date.now();if(!document.hidden||B.kieu=='thi')B.giay+=(g-moc)/1000;moc=g;chay();if(Math.round(B.giay)%5==0)luu();if(B.kieu=='thi'&&B.giay>=phut()*60){nop(1)}},1000)}
function chay(){const s=B.kieu=='thi'?Math.max(0,phut()*60-B.giay):B.giay,m=s/60|0,t=`${m}:${String(s%60|0).padStart(2,'0')}`;$('#gio').textContent=an?'Hiện giờ':t;$('#gio').className=B.kieu=='thi'&&s<300?'gap':''}
function ve(){clearInterval(dem);luu();if(B?.xong)B=null;$('#phong').hidden=true;$('#nha').hidden=false;$('#phieu').classList.remove('mo2');veNha();scrollTo(0,0)}
function hop(html){const h=$('#hop');h.innerHTML=html;h.open||h.showModal()}
function nop(het){clearInterval(dem);$('#hop').open&&$('#hop').close();B.xong=1;$('#phieu').classList.remove('mo2');const k=cham();
  LS.forEach(({ma},i)=>{if(dungCau(i)){if(SAI[ma]&&--SAI[ma]<=0)delete SAI[ma]}else if(daLam(i)||B.kieu=='thi')SAI[ma]=2});ghi('sai',SAI);
  const ls=doc('ls',{}),x=ls[B.id]||{lan:0,cao:0};x.lan++;x.gan=k.tong;x.cao=Math.max(x.cao,k.tong);ls[B.id]=x;ghi('ls',ls);ghi('bai',null);
  $('#gio').hidden=true;veDe();vePhieu();veKQ(k,het);scrollTo(0,0)}
function veKQ(k,het){const m=B.giay/60|0,yeu=Object.entries(k.muc).sort((a,b)=>b[1].length-a[1].length).slice(0,4),sai=LS.filter((_,i)=>!dungCau(i)).length;
  $('#kq').innerHTML=`<div id="so"><svg viewBox="0 0 210 170"><path d="M150 18C92 2 22 28 14 82c-8 52 52 78 106 72 54-6 88-38 80-82C192 30 136 12 84 24"/></svg><span>${vn(k.tong)}</span><small>trên 10 điểm</small></div>
  <div><h1>${tenDe(B.id)}</h1><p class="tom">${het?'Đã hết giờ nên bài được nộp tự động. ':''}${sai?`Đúng trọn ${LS.length-sai}/${LS.length} câu`:'Đúng trọn tất cả các câu'}, làm trong ${m?m+' phút':'chưa tới 1 phút'}.</p>
  <div class="tk">${k.n1?`<span>Nhiều lựa chọn (đúng ${k.d1}/${k.n1})</span><div class="c"><i style="width:${k.d1/k.n1*100}%"></i></div><b>${vn(k.p1)}/${vn(k.w1)}</b>`:''}${k.n2?`<span>Đúng/Sai (${k.n2} câu)</span><div class="c"><i style="width:${k.d2/k.n2*100}%"></i></div><b>${vn(k.p2)}/${vn(k.w2)}</b>`:''}
  ${Object.keys(k.ch).length>1?Object.entries(k.ch).map(([c,[a,b]])=>`<span>Chương ${c}</span><div class="c"><i style="width:${a/b*100}%"></i></div><b>${Math.round(a/b*100)}%</b>`).join(''):''}</div>
  <div class="hang">${sai?'<button class="nut" data-loc="sai">Xem câu chưa đúng</button>':''}<button class="nut nhe" data-lai="1">${B.id=='tron'?'Trộn đề khác':'Làm lại'}</button><button class="nut nhe" data-ve="1">Về trang đề</button></div></div>
  ${yeu.length?`<div id="yeu"><h2>Nên đọc lại trong giáo trình</h2><ul>${yeu.map(([s,a])=>`<li>Mục ${MUC[s].num}, tr. ${MUC[s].pg}: ${esc(MUC[s].ten)} <small>(câu ${a.map(i=>i+1).join(', ')})</small></li>`).join('')}</ul></div>`:''}`;
  $('#kq').hidden=false;$('#loc').hidden=false;loc('het')}
function loc(k){$('#loc').innerHTML=[['het','Tất cả'],['sai','Chưa đúng'],['dau','Đã đánh dấu']].map(([v,t])=>`<button data-loc="${v}" aria-pressed="${v==k}">${t}</button>`).join('');
  $$('.cau').forEach((e,i)=>e.hidden=k=='sai'?dungCau(i):k=='dau'?!B.dau[i]:false);$$('.phan').forEach(e=>{e.hidden=e.nextElementSibling.hidden=k!='het'})
  let t=$('#trong');t?.remove();if($$('.cau').every(e=>e.hidden))$('#de').insertAdjacentHTML('beforeend','<p id="trong" class="mo" style="padding:20px 0;text-align:center">Không có câu nào trong nhóm này.</p>')}

/* ---- trang chủ ---- */
function veNha(){veMuc();const ls=doc('ls',{}),d=id=>ls[id]?`Cao nhất ${vn(ls[id].cao)}, đã làm ${ls[id].lan} lần`:'Chưa làm';
  $('#dsTong').innerHTML=['mh','t1','t2','t3'].map(id=>`<button class="de giay" data-de="${id}"><b>${DE[id].ten}</b><small>${DE[id].mo}</small><span class="diem">${d(id)}</span></button>`).join('');
  $('#dsCh').innerHTML=[1,2,3].map(c=>`<div class="ch giay"><h3>Chương ${c}</h3><p>${TENCH[c]}</p><div class="hang">${['a','b'].map((k,i)=>`<button data-de="c${c+k}">Đề ${i+1}<span>${ls['c'+c+k]?'Cao nhất '+vn(ls['c'+c+k].cao):'17 câu'}</span></button>`).join('')}</div></div>`).join('');
  const b=doc('bai',null),n=Object.keys(SAI).filter(k=>CAU[k]).length;$('#tiep').hidden=!b&&!n;
  $('#tiep').innerHTML=(b?`<span><b>${tenDe(b.id)}</b> đang làm dở, đã trả lời ${Object.keys(b.tl).length}/${b.ds.length} câu.</span><button class="nut" id="lamtiep">Làm tiếp</button>`:'')+(n?`<span>Bạn có <b>${n}</b> câu từng sai. Đúng 2 lần thì câu đó tự ra khỏi danh sách.</span><button class="nut nhe" data-de="sai">Ôn câu sai</button>`:'')}
function veMuc(){const ls=doc('ls',{});$('#dsMuc').innerHTML=DC.map((d,k)=>`<button class="mucdc giay" data-de="m${k}"><i>${d[0]}</i><span><b>${d[1]}</b><small>${cauMuc(k).length} câu${ls['m'+k]?', cao nhất '+vn(ls['m'+k].cao):''}</small></span></button>`).join('')}
function veTranh(){const r=rnd(5);let s='';for(let c=0;c<2;c++)for(let i=0;i<7;i++){const x=96+c*182,y=112+i*33,k=r()*4|0,lam=c==0||i<3;s+=`<text x="${x-12}" y="${y+5}" text-anchor="end" font-size="14" font-weight="600" fill="var(--dam)">${c*7+i+1}</text>`;
    for(let j=0;j<4;j++){s+=`<circle cx="${x+9+j*31}" cy="${y}" r="10.5" fill="none" stroke="var(--dam)" stroke-width="1.5"/>`;if(lam&&j==k)s+=`<g transform="translate(${x+9+j*31-15.5} ${y-15.5}) scale(.82)"><path d="${TO[i%2]}" fill="none" stroke="var(--chi)" stroke-width="5.4" stroke-linecap="round"/></g>`;else s+=`<text x="${x+9+j*31}" y="${y+4}" text-anchor="middle" font-size="11" fill="var(--dam)">${LA[j]}</text>`}}
  $('#tranh').innerHTML=`<svg viewBox="0 0 540 400" role="img" aria-label="Bút chì đang tô phiếu trả lời trắc nghiệm" font-family="Lexend,sans-serif">
  <g transform="rotate(-3 230 200)"><rect x="40" y="26" width="400" height="336" rx="22" fill="var(--ban2)" transform="translate(10 12)"/><rect x="40" y="26" width="400" height="336" rx="22" fill="var(--giay)"/><text x="240" y="66" text-anchor="middle" font-size="19" font-weight="650" fill="var(--dam)">Phiếu trả lời trắc nghiệm</text><g filter="url(#chi)"><path d="M60 84H420M240 92V344" stroke="var(--ke)" stroke-width="2.5"/></g><g>${s}</g></g>
  <g transform="translate(359 211) rotate(28)"><g filter="url(#chi)">
  <path d="M0 0 L-27 -52 Q0 -63 27 -52Z" fill="#f6d6b2"/><path d="M0 0L-9 -17Q0 -21 9 -17Z" fill="#4a4550"/><path d="M-27 -52Q-13 -63 0 -55Q13 -63 27 -52V-168H-27Z" fill="#ffc94d"/><path d="M-27 -52Q-19 -59 -11 -57V-168H-27Z" fill="#f4b034"/><rect x="-28" y="-186" width="56" height="20" rx="5" fill="#cfd3dc"/><path d="M-27 -186V-203Q-27 -226 0 -226T27 -203V-186Z" fill="#f2857c"/></g>
  <ellipse cx="-6" cy="-116" rx="3.8" ry="5.4" fill="#33283d"/><ellipse cx="15" cy="-116" rx="3.8" ry="5.4" fill="#33283d"/><path d="M0 -106Q5 -100 10 -106" fill="none" stroke="#33283d" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="-14" cy="-106" rx="6" ry="3.8" fill="#f2857c" opacity=".7"/><ellipse cx="22" cy="-106" rx="5" ry="3.8" fill="#f2857c" opacity=".7"/></g>
  <g transform="translate(52 372) rotate(-9)" filter="url(#chi)"><path d="M0 -26H58Q66 -26 66 -17V6Q66 14 58 14H0Z" fill="#f6b9a8"/><path d="M-26 -26H22V14H-26Q-34 14 -34 6V-17Q-34 -26 -26 -26Z" fill="#7d8fc9"/></g>
  </svg>`}

/* ---- sự kiện ---- */
function chonKieu(id){const n=id=='sai'?Math.min(30,Object.keys(SAI).length):0,p=id=='tron'?60:id=='sai'?Math.max(5,Math.ceil(n*1.6)):DE[id].phut,b=doc('bai',null);
  hop(`<h2>${tenDe(id)}</h2><p>${id=='tron'?'Mỗi vị trí câu được bốc từ đề minh hoạ và ba đề tổng, giữ đúng khung đề.':id=='sai'?`${n} câu bạn từng làm sai.`:DE[id].muc!=null?'Bốc ngẫu nhiên tối đa 15 câu chọn đáp án và 2 câu Đúng/Sai của mục này.':id=='mh'?'Giữ nguyên câu chữ và thứ tự phương án của đề trường.':'Vị trí đáp án được xáo lại mỗi lần làm.'}${b?` Bài <b>${tenDe(b.id)}</b> đang làm dở sẽ bị thay.`:''}</p>
  <div class="kieu"><button data-vao="${id}" data-kieu="thi"><b>Thi thử</b>Tính giờ ${p} phút, nộp bài mới biết đáp án.</button><button data-vao="${id}" data-kieu="luyen"><b>Luyện tập</b>Không giới hạn giờ, chọn xong thấy giải thích ngay.</button></div><div class="hang"><button class="nut nhe" data-dong>Để sau</button></div>`)}
function capNhat(i,moi){$('#cau'+(i+1)).innerHTML=veCau(i,moi);vePhieu();luu()}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b){if(e.target==$('#hop'))$('#hop').close();else if($('#phieu').classList.contains('mo2')&&!e.target.closest('#phieu'))$('#phieu').classList.remove('mo2');return}const d=b.dataset;
  if(d.de)chonKieu(d.de);
  else if(d.vao){$('#hop').close();vao(d.vao,d.kieu)}
  else if('dong' in d)$('#hop').close();
  else if(b.id=='lamtiep')vao(0,0,doc('bai',null));
  else if(d.p!=null){const i=+d.i,p=+d.p;if(B.tl[i]===p&&B.kieu=='thi')delete B.tl[i];else B.tl[i]=p;if(B.kieu=='luyen')B.da[i]=1;capNhat(i,B.tl[i]===p?p:-1);$(`#cau${i+1} [data-p="${p}"]`).focus({preventScroll:true})}
  else if(d.v!=null){const i=+d.i,j=+d.j,v=!!+d.v;(B.tl[i]??={})[j]=v;capNhat(i,j*2+ +v);$(`#cau${i+1} [data-j="${j}"][data-v="${+v}"]`).focus({preventScroll:true})}
  else if(d.xem){B.da[d.xem]=1;capNhat(+d.xem)}
  else if(d.co){const i=+d.co;B.dau[i]?delete B.dau[i]:B.dau[i]=1;capNhat(i);$(`[data-co="${i}"]`).focus({preventScroll:true})}
  else if(d.toi){$('#phieu').classList.remove('mo2');if(B.xong&&$('#cau'+(+d.toi+1)).hidden)loc('het');$('#cau'+(+d.toi+1)).scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
  else if(b.id=='moPhieu'){e.stopPropagation();$('#phieu').classList.add('mo2')}
  else if(b.id=='dongPhieu')$('#phieu').classList.remove('mo2');
  else if(b.id=='nop'){const t=LS.map((_,i)=>i).filter(i=>!daLam(i)),k=Object.keys(B.dau).length;$('#phieu').classList.remove('mo2');hop(`<h2>${B.kieu=='thi'?'Nộp bài?':'Kết thúc bài luyện?'}</h2><p>${t.length?`Còn ${t.length} câu chưa làm xong: ${t.slice(0,12).map(i=>i+1).join(', ')}${t.length>12?'…':''}.`:'Bạn đã làm hết các câu.'}${k?` Có ${k} câu đang đánh dấu xem lại.`:''}</p><div class="hang"><button class="nut" id="nopthat">${B.kieu=='thi'?'Nộp bài':'Xem điểm'}</button><button class="nut nhe" data-dong>Làm tiếp</button></div>`)}
  else if(b.id=='nopthat')nop();
  else if(b.id=='ra')ve();else if(d.ve)ve();
  else if(b.id=='gio'){an=!an;chay()}
  else if(d.loc){loc(d.loc);$('#loc').scrollIntoView({block:'start'})}
  else if(d.lai){if(B.id=='sai'&&!Object.keys(SAI).length)ve();else chonKieu(B.id)}});
addEventListener('pagehide',luu);
veTranh();veNha();
}
