"use strict";
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const poly=p=>p.map(q=>q[0].toFixed(1)+','+q[1].toFixed(1)).join(' ');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ===================== STATE ===================== */
const KEY='nhung-tet-island-v2';
let S={name:'',av:JSON.parse(JSON.stringify(DEF_AV)),coins:500,inv:{},owned:[],given:[],last:null,decor:null,started:false,medals:{}};
try{const x=JSON.parse(localStorage.getItem(KEY)||'null');if(x)S=Object.assign(S,x)}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),2600)}
const giftCount=()=>Object.values(S.inv).reduce((a,b)=>a+b,0);
function hud(){$$('.coins').forEach(e=>e.textContent=S.coins);$$('.giftN').forEach(e=>e.textContent=giftCount());$$('.hudName').forEach(e=>e.textContent=S.name||'Bạn');$$('.hudAv').forEach(e=>e.innerHTML=avSVG(S.av,{only:'head'}))}
const coinChip=()=>`<span class="chip"><i class="coin"></i><span class="coins">${S.coins}</span></span>`;
const topHud=(back,title)=>`<div class="topbar">${back}<div class="tb-title">${title}</div><div class="tb-r">${coinChip()}<button class="btn sm alt" data-act="bag">Túi quà (<span class="giftN">${giftCount()}</span>)</button></div></div>`;

/* petals */
(function(){const p=$('#petals'),R=rng(7);for(let i=0;i<16;i++){const e=document.createElement('i');e.className='petal';e.style.left=(R()*100)+'%';e.style.background=R()<.5?'#ffd23f':'#ff9ebb';e.style.animationDuration=(10+R()*9)+'s';e.style.animationDelay=(-R()*14)+'s';e.style.setProperty('--dx',(R()*160-80)+'px');p.appendChild(e)}})();
function burst(){const p=$('#petals');for(let i=0;i<40;i++){const e=document.createElement('i');e.className='petal';e.style.left=(Math.random()*100)+'%';e.style.background=rnd(['#ffd23f','#ff9ebb','#e63946']);e.style.animationDuration=(3+Math.random()*3)+'s';e.style.setProperty('--dx',(Math.random()*200-100)+'px');e.style.width=e.style.height=(10+Math.random()*10)+'px';p.appendChild(e);setTimeout(()=>e.remove(),6500)}}

/* ===================== SCREENS ===================== */
let cur='creator',loopStop=[];
function show(id){
 cur=id;$$('.scr').forEach(s=>s.classList.toggle('on',s.id===id));window.scrollTo(0,0);
 townOn=false;cancelAnimationFrame(raf);stOn=false;cancelAnimationFrame(stRaf);clearInterval(houseT);
 loopStop.forEach(f=>f());loopStop=[];closeModal();hud();
}
function openModal(h){$('#mcard').innerHTML=h;$('#modal').classList.add('on')}
function closeModal(){$('#modal').classList.remove('on')}

/* ===================== CREATOR ===================== */
const CRT=[['face','Gương mặt'],['hair','Mái tóc'],['mk','Trang điểm'],['fit','Trang phục'],['acc','Phụ kiện']];
let crTab='fit';
const owns=k=>S.owned.includes(k);
function card(on,ill,label,attrs,lock){
 if(lock)return`<button class="it lock" disabled title="${lock}"><span class="ill">${ill}</span><span class="lb">${label}</span><span class="lk">${lock}</span></button>`;
 return`<button class="it ${on?'on':''}" aria-pressed="${on}" ${attrs}><span class="ill">${ill}</span><span class="lb">${label}</span></button>`;
}
function renderCreator(){
 const A=S.av;
 $('#crAvatar').innerHTML=avSVG(A);
 $('#crName').value=S.name;
 $('#crTabs').innerHTML=CRT.map(t=>`<button class="tab ${crTab===t[0]?'on':''}" role="tab" aria-selected="${crTab===t[0]}" data-act="crtab" data-v="${t[0]}">${t[1]}</button>`).join('');
 const sec=(t,h)=>`<p class="sec">${t}</p><div class="grid">${h}</div>`;
 const n=(k,v)=>`data-act="set" data-k="${k}" data-v="${v}"`;
 let h='';
 if(crTab==='face'){
  h+=sec('Màu da',SKIN.map((c,i)=>card(A.skin===i,`<svg viewBox="0 0 64 64" width="52" height="52"><circle cx="32" cy="32" r="26" fill="${c}" stroke="${shade(c,-.2)}" stroke-width="2"/><ellipse cx="22" cy="36" rx="6" ry="3" fill="#ff9a9a" opacity=".5"/><ellipse cx="42" cy="36" rx="6" ry="3" fill="#ff9a9a" opacity=".5"/></svg>`,['Trắng hồng','Sáng','Ngăm','Nâu'][i],n('skin',i))).join(''));
  h+=sec('Dáng mắt',EYEN.map((t,i)=>card(A.eye===i,eyeIcon(i,(EC[A.ec]||EC[0])[0]),t,n('eye',i))).join(''));
  h+=sec('Màu mắt',EC.map((c,i)=>card(A.ec===i,eyeIcon(A.eye===1?0:A.eye,c[0]),c[1],n('ec',i))).join(''));
 }else if(crTab==='hair'){
  h+=sec('Kiểu tóc',HSN.map((t,i)=>card(A.hs===i,avSVG({...A,hs:i,ac:[]},{only:'head',w:72}),t,n('hs',i))).join(''));
  h+=sec('Màu tóc',HAIR.slice(0,5).map((c,i)=>card(A.hc===i,lockIcon(c[0]),c[1],n('hc',i))).join(''));
 }else if(crTab==='mk'){
  h+=sec('Son môi',LIP.map((c,i)=>card(A.lp===i,lipIcon(c),LIPN[i],n('lp',i))).join(''));
  h+=sec('Má hồng',BLUSH.map((c,i)=>card(A.bl===i,blushIcon(c),BLUSHN[i],n('bl',i))).join(''));
  h+=sec('Phấn mắt',SHAD.map((c,i)=>card(A.sh===i,shadIcon(c),SHADN[i],n('sh',i))).join(''));
  h+=sec('Hình dán',STKN.map((t,i)=>card(A.st===i,stkIcon(i),t,n('st',i))).join(''));
  if(A.nail)h+=`<p class="note">Móng tay: ${NAILC.find(x=>x[0]===A.nail.c)?.[1]||'đã sơn'} · ${NAILP[A.nail.p]} (sơn tại Tiệm Nail Móng Xinh)</p>`;else h+=`<p class="note">Muốn sơn móng Tết? Ghé Tiệm Nail Móng Xinh ở Phố Xuân nhé.</p>`;
 }else if(crTab==='fit'){
  h+=sec('Trang phục Tết',BASE_OUT.map(k=>card(A.of===k,avSVG({...A,of:k},{only:'outfit',w:70}),OUTFIT[k].n,`data-act="setS" data-k="of" data-v="${k}"`)).join(''));
  h+=sec('Bộ sưu tập Tiệm Áo Dài Xuân Hồng',SHOP_OUT.map(k=>card(A.of===k,avSVG({...A,of:k},{only:'outfit',w:70}),OUTFIT[k].n,`data-act="setS" data-k="of" data-v="${k}"`,owns('of:'+k)?null:'Mua ở Phố Xuân')).join(''));
 }else{
  h+=sec('Phụ kiện (chọn nhiều)',BASE_ACC.map(k=>card(A.ac.includes(k),accIcon(k),ACC[k],`data-act="tog" data-v="${k}"`)).join(''));
  h+=sec('Bộ sưu tập Phụ Kiện Ngọc Trâm',SHOP_ACC.map(k=>card(A.ac.includes(k),accIcon(k),ACC[k],`data-act="tog" data-v="${k}"`,owns('ac:'+k)?null:'Mua ở Phố Xuân')).join(''));
 }
 $('#crOpts').innerHTML=h;
 $('#goBtn').textContent=S.started?'Quay lại đảo →':'Vào đảo xuân →';
}
$('#crName').addEventListener('input',e=>{S.name=e.target.value.trim().slice(0,14);save()});

/* ===================== MAP ===================== */
const CXI=700,CYI=455,RXI=650,RYI=410;
const islandR=t=>1+.022*Math.sin(3*t+.6)+.018*Math.sin(5*t+2);
function inIsland(x,y,k){const dx=(x-CXI)/RXI,dy=(y-CYI)/RYI;return Math.hypot(dx,dy)<k*islandR(Math.atan2(dy,dx))}
function islandPath(k){let p=[];for(let t=0;t<6.2832;t+=.05){const r=islandR(t)*k;p.push((CXI+Math.cos(t)*RXI*r).toFixed(0)+' '+(CYI+Math.sin(t)*RYI*r).toFixed(0))}return'M'+p.join('L')+'Z'}
const BL=[[653,-60,40,462],[653,498,40,460]];
const OBJ=[];const DOORS={};
function addObj(y,svg,o){OBJ.push(Object.assign({y,svg},o||{}))}
function bld(o){
 const {cx,by,w,h}=o,wh=Math.round(h*.55),x0=cx-w/2,rb=by-wh,rt=by-h;
 let s=`<ellipse cx="${cx}" cy="${by+3}" rx="${w/2+12}" ry="11" fill="rgba(70,45,20,.22)"/><rect x="${x0}" y="${rb}" width="${w}" height="${wh}" fill="${o.wall}"/><rect x="${x0}" y="${by-7}" width="${w}" height="7" fill="${o.wall2}"/>`;
 const rp=`${x0-12},${rb+5} ${x0+18},${rt} ${x0+w-18},${rt} ${x0+w+12},${rb+5}`;
 s+=`<polygon points="${rp}" fill="${o.roof}"/><polygon points="${rp}" fill="url(#rt)"/><rect x="${x0+12}" y="${rt-4}" width="${w-24}" height="7" rx="3" fill="${o.roof2}"/><rect x="${x0-14}" y="${rb}" width="${w+28}" height="8" rx="3" fill="${o.roof2}"/>`;
 [[x0+14],[x0+w-40]].forEach(a=>{s+=`<rect x="${a[0]}" y="${rb+20}" width="26" height="28" rx="3" fill="#ffe7a0" stroke="#fff" stroke-width="3"/><path d="M${a[0]+13} ${rb+20}V${rb+48}M${a[0]} ${rb+34}H${a[0]+26}" stroke="#fff" stroke-width="2"/>`});
 s+=lantern(x0-2,rb+10,.8)+lantern(x0+w+2,rb+10,.8);
 s+=`<rect x="${cx-15}" y="${by-40}" width="30" height="40" rx="2" fill="#a4161a"/><rect x="${cx-22}" y="${by-44}" width="6" height="40" fill="#d0102e"/><rect x="${cx+16}" y="${by-44}" width="6" height="40" fill="#d0102e"/><circle cx="${cx+9}" cy="${by-14}" r="1.8" fill="#ffd23f"/><rect x="${cx-18}" y="${by}" width="36" height="7" rx="3" fill="#c1121f"/>`;
 return s;
}
function mini(cx,by,p){
 const w=62,x0=cx-w/2,wh=44,rt=by-82;
 return`<ellipse cx="${cx}" cy="${by+3}" rx="38" ry="8" fill="rgba(70,45,20,.22)"/><rect x="${x0}" y="${by-wh}" width="${w}" height="${wh}" fill="${p.wall}"/><polygon points="${x0-6},${by-wh+3} ${x0+8},${rt} ${x0+w-8},${rt} ${x0+w+6},${by-wh+3}" fill="${p.dark}"/><polygon points="${x0-6},${by-wh+3} ${x0+8},${rt} ${x0+w-8},${rt} ${x0+w+6},${by-wh+3}" fill="url(#rt)"/>`+
 `<rect x="${x0-4}" y="${rt+8}" width="${w+8}" height="17" rx="3" fill="#8a0c1f" stroke="#ffd23f" stroke-width="1.5"/><text x="${cx}" y="${rt+20.5}" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="10" fill="#ffe7a3">${p.sh}</text>`+
 [0,1,2,3,4].map(i=>`<rect x="${x0+i*12.4}" y="${by-wh}" width="12.4" height="8" fill="${i%2?'#fff':p.acc}"/>`).join('')+
 `<rect x="${x0+5}" y="${by-32}" width="16" height="20" fill="#ffe7a0"/><rect x="${x0+w-21}" y="${by-32}" width="16" height="20" fill="#ffe7a0"/><rect x="${cx-8}" y="${by-26}" width="16" height="26" fill="${p.dark}"/>`+lantern(x0,by-wh+6,.6)+lantern(x0+w,by-wh+6,.6);
}
let GROUND='';
function buildTown(){
 OBJ.length=0;
 const R=rng(99);let waves='';for(let i=0;i<46;i++){const x=R()*1400,y=R()*900;waves+=`<path d="M${x.toFixed(0)} ${y.toFixed(0)}q8 -7 16 0q8 7 16 0" stroke="#fff" stroke-width="2.5" fill="none" opacity=".6"/>`}
 const roads='M160 510H636M400 470V592M570 354V450H740M570 450V510M570 684H636V510M250 396V510M740 450H1170M760 450V640H1160';
 GROUND=`<defs><linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd6ea"/><stop offset="1" stop-color="#5cb8d6"/></linearGradient>
 <pattern id="rt" width="12" height="9" patternUnits="userSpaceOnUse"><path d="M0 9Q6 1 12 9" fill="none" stroke="rgba(0,0,0,.22)" stroke-width="1.6"/></pattern>
 <pattern id="pl" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#f7d7b0"/><rect width="20" height="20" fill="#f1c896"/><rect x="20" y="20" width="20" height="20" fill="#f1c896"/><circle cx="10" cy="30" r="1.6" fill="#d0102e"/><circle cx="30" cy="10" r="1.4" fill="#ffd23f"/></pattern>
 <pattern id="gr" width="64" height="64" patternUnits="userSpaceOnUse"><rect width="64" height="64" fill="#b6e39d"/><circle cx="10" cy="14" r="2.3" fill="#fff"/><circle cx="42" cy="38" r="2.3" fill="#ffd23f"/><circle cx="26" cy="54" r="2" fill="#ff8fb1"/><circle cx="56" cy="10" r="2" fill="#ffd23f"/></pattern>
 <clipPath id="ic"><path d="${islandPath(.99)}"/></clipPath></defs>
 <rect width="1400" height="900" fill="url(#sea)"/>${waves}
 <path d="${islandPath(1.075)}" fill="#f3deaa"/><path d="${islandPath(1.03)}" fill="#e9cd8d" opacity=".5"/><path d="${islandPath(1)}" fill="url(#gr)"/>
 <path d="M672 -30C655 120 695 260 672 405M672 495C652 640 695 780 676 940" stroke="#f1dea6" stroke-width="62" fill="none"/><path d="M672 -30C655 120 695 260 672 405M672 495C652 640 695 780 676 940" stroke="#7fd0e5" stroke-width="46" fill="none"/>
 <rect x="735" y="225" width="445" height="470" rx="36" fill="url(#pl)" stroke="#d0102e" stroke-width="6" clip-path="url(#ic)"/>
 <g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${roads}" stroke="#e5c990" stroke-width="32"/><path d="${roads}" stroke="#fbeccb" stroke-width="24"/><path d="M740 450H1170" stroke="#c8102e" stroke-width="10" opacity=".85"/></g>
 <g><rect x="636" y="410" width="76" height="82" rx="6" fill="#c8102e"/>${[0,1,2,3,4,5].map(i=>`<path d="M636 ${418+i*13}H712" stroke="#9a0c22" stroke-width="2"/>`).join('')}<rect x="636" y="402" width="76" height="9" rx="3" fill="#ffd23f"/><rect x="636" y="491" width="76" height="9" rx="3" fill="#ffd23f"/></g>`;
 const tr=(k,x,y,s)=>addObj(y,tree(k,x,y,s),{block:[x-9,y-8,18,10]});
 addObj(450,nhungHouse(400,450),{block:[270,282,260,176],go:'nhung',name:'Nhà Nhung'});
 addObj(370,bld({cx:250,by:370,w:130,h:120,wall:'#f3cf7c',wall2:'#d9ac56',roof:'#c8102e',roof2:'#8a0c1f'}),{block:[177,258,146,120],go:'home',name:'Nhà của bạn'});
 addObj(330,bld({cx:570,by:330,w:110,h:112,wall:'#cfe6f3',wall2:'#9fc7de',roof:'#b3202e',roof2:'#7f1520'}),{block:[507,222,126,116],go:'batu',name:'Nhà bà Tư'});
 addObj(660,bld({cx:570,by:660,w:110,h:112,wall:'#f8d3de',wall2:'#e0a9bd',roof:'#c8102e',roof2:'#8a0c1f'}),{block:[507,552,126,116],go:'comai',name:'Nhà cô Mai'});
 DOORS.nhung=[400,482];DOORS.home=[250,398];DOORS.batu=[570,356];DOORS.comai=[570,686];
 addObj(640,pond(235,640),{block:[165,604,140,72]});
 tr('mai',292,500,1);tr('dao',508,500,1);
 addObj(492,quat(342,492,.8));addObj(492,quat(458,492,.8));
 addObj(612,tung(325,612,.9),{block:[308,602,34,12]});addObj(612,cuc(370,612,.9),{block:[353,602,34,12]});addObj(612,truc(430,612,.9),{block:[413,602,34,12]});addObj(612,tree('mai',475,612,.5),{block:[458,602,34,12]});
 tr('dao',125,338,1.1);tr('mai',140,540,1.1);tr('mai',620,140,.9);tr('dao',560,185,1);tr('dao',620,600,1);tr('mai',130,250,1);
 addObj(160,signboard(380,170,'KHU DÂN CƯ'));
 STREETS.pho.L.forEach((id,i)=>{const cx=780+i*72,by=400;addObj(by,mini(cx,by,PL[id]),{block:[cx-34,by-80,68,80],go:id,name:PL[id].n});DOORS[id]=[cx,by+16]});
 STREETS.pho.R.forEach((id,i)=>{const cx=780+i*72,by=610;addObj(by,mini(cx,by,PL[id]),{block:[cx-34,by-80,68,80],go:id,name:PL[id].n});DOORS[id]=[cx,by+16]});
 [770,860,950,1040,1130].forEach(x=>addObj(470,lamp(x,470),{block:[x-4,464,8,8]}));
 addObj(175,signboard(955,190,'PHỐ XUÂN'));
 addObj(705,lamp(626,430));addObj(705,lamp(626,490));
 tr('dao',760,225,.9);tr('mai',1165,520,.9);tr('dao',1260,240,1.1);tr('mai',1250,640,1);
 BL.length=2;OBJ.forEach(o=>{if(o.block)BL.push(o.block)});
}
function nhungHouse(cx,by){
 const w=250,wh=112,x0=cx-w/2,rb=by-wh;
 let s=`<ellipse cx="${cx}" cy="${by+4}" rx="150" ry="14" fill="rgba(70,45,20,.25)"/><rect x="${x0}" y="${rb}" width="${w}" height="${wh}" fill="#f6d68a"/><rect x="${x0}" y="${by-9}" width="${w}" height="9" fill="#d9bf86"/>`;
 [x0+4,x0+w/3,x0+2*w/3-6,x0+w-12].forEach(x=>s+=`<rect x="${x}" y="${rb}" width="8" height="${wh}" fill="#a4161a"/>`);
 s+=`<rect x="${cx-34}" y="${by-88}" width="68" height="88" rx="3" fill="#a4161a" stroke="#ffd23f" stroke-width="3"/><path d="M${cx} ${by-88}V${by}" stroke="#ffd23f" stroke-width="2"/>`;
 [x0+36,x0+w-36].forEach(x=>s+=`<circle cx="${x}" cy="${by-60}" r="21" fill="#ffe7a0" stroke="#a4161a" stroke-width="5"/><path d="M${x-21} ${by-60}H${x+21}M${x} ${by-81}V${by-39}" stroke="#a4161a" stroke-width="2.5"/>`);
 [[cx-54],[cx+42]].forEach(a=>{s+=`<rect x="${a[0]}" y="${by-92}" width="12" height="62" fill="#d62839" stroke="#ffd23f" stroke-width="1.5"/>`;for(let k=0;k<4;k++)s+=`<rect x="${a[0]+3}" y="${by-86+k*14}" width="6" height="8" fill="#ffd23f"/>`});
 const roof=`${x0-28},${rb+10} ${x0+26},${rb-62} ${x0+w-26},${rb-62} ${x0+w+28},${rb+10}`;
 s+=`<polygon points="${roof}" fill="#b5382a"/><polygon points="${roof}" fill="url(#rt)"/><rect x="${x0-30}" y="${rb+4}" width="${w+60}" height="10" rx="4" fill="#7f1d14"/>`;
 const r2=`${cx-72},${rb-56} ${cx-42},${rb-108} ${cx+42},${rb-108} ${cx+72},${rb-56}`;
 s+=`<polygon points="${r2}" fill="#c0432f"/><polygon points="${r2}" fill="url(#rt)"/><rect x="${cx-48}" y="${rb-112}" width="96" height="8" rx="3" fill="#7f1d14"/>`;
 s+=`<rect x="${cx-46}" y="${rb-98}" width="92" height="26" rx="4" fill="#6a0f19" stroke="#ffd23f" stroke-width="2.5"/><text x="${cx}" y="${rb-80}" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="18" fill="#ffd23f">NHÀ NHUNG</text>`;
 s+=`<rect x="${cx-90}" y="${rb-50}" width="180" height="30" rx="6" fill="#d62839" stroke="#ffd23f" stroke-width="2.5"/><text x="${cx}" y="${rb-30}" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="700" font-size="14" fill="#fff3c4">Mời mọi người đến ăn Tết!</text>`;
 [x0-6,x0+60,x0+w-60,x0+w+6].forEach(x=>s+=lantern(x,rb+16,1));
 return s;
}
function lamp(x,y){return`<ellipse cx="${x}" cy="${y+3}" rx="9" ry="3" fill="rgba(60,40,20,.25)"/><rect x="${x-2}" y="${y-62}" width="4" height="64" fill="#6b3f1d"/><path d="M${x-10} ${y-56}H${x+10}" stroke="#6b3f1d" stroke-width="3"/>`+lantern(x,y-52,1.15)}
function signboard(x,y,t){return`<g><rect x="${x-3}" y="${y-8}" width="6" height="36" fill="#6b3f1d"/><rect x="${x-92}" y="${y-44}" width="184" height="40" rx="8" fill="#a4161a" stroke="#ffd23f" stroke-width="3"/><text x="${x}" y="${y-17}" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="22" fill="#ffd23f" letter-spacing="1">${t}</text></g>`}
function pond(x,y){let s=`<ellipse cx="${x}" cy="${y}" rx="76" ry="44" fill="#e8d8a0"/><ellipse cx="${x}" cy="${y}" rx="68" ry="37" fill="#7fd0e5"/><ellipse cx="${x-12}" cy="${y-8}" rx="40" ry="14" fill="#a5e4f2" opacity=".7"/>`;
 [[-30,6],[20,-8],[34,14],[-6,-14]].forEach(p=>s+=`<ellipse cx="${x+p[0]}" cy="${y+p[1]}" rx="11" ry="6" fill="#4aae58"/>`);
 return s+`<circle cx="${x+20}" cy="${y-9}" r="4" fill="#ff8fb1"/><circle cx="${x-30}" cy="${y+5}" r="4" fill="#fff"/><ellipse cx="${x-14}" cy="${y+16}" rx="6" ry="3" fill="#ff8c42"/>`}
const G=20,GW=70,GH=45;let WG=null;
const walkable=(x,y)=>{if(!inIsland(x,y,.95))return false;for(const b of BL){if(x>b[0]-6&&x<b[0]+b[2]+6&&y>b[1]-4&&y<b[1]+b[3]+8)return false}return true};
function buildGrid(){WG=new Uint8Array(GW*GH);for(let gy=0;gy<GH;gy++)for(let gx=0;gx<GW;gx++)WG[gy*GW+gx]=walkable(gx*G+G/2,gy*G+G/2)?1:0}
const cellOf=(x,y)=>[Math.max(0,Math.min(GW-1,Math.floor(x/G))),Math.max(0,Math.min(GH-1,Math.floor(y/G)))];
function nearestFree(gx,gy){if(WG[gy*GW+gx])return[gx,gy];for(let r=1;r<10;r++)for(let dy=-r;dy<=r;dy++)for(let dx=-r;dx<=r;dx++){const x=gx+dx,y=gy+dy;if(x>=0&&y>=0&&x<GW&&y<GH&&WG[y*GW+x])return[x,y]}return null}
function clearLine(a,b){const d=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(d/8);for(let i=1;i<=n;i++){if(!walkable(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n))return false}return true}
function findPath(sx,sy,tx,ty){
 const s=nearestFree(...cellOf(sx,sy)),t=nearestFree(...cellOf(tx,ty));if(!s||!t)return[];
 const prev=new Int32Array(GW*GH).fill(-2),q=[s[1]*GW+s[0]];prev[q[0]]=-1;let found=false;
 for(let h=0;h<q.length;h++){const c=q[h],cx=c%GW,cy=(c/GW)|0;if(cx===t[0]&&cy===t[1]){found=true;break}
  for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;const x=cx+dx,y=cy+dy;if(x<0||y<0||x>=GW||y>=GH)continue;const n=y*GW+x;if(prev[n]!==-2||!WG[n])continue;if(dx&&dy&&(!WG[cy*GW+x]||!WG[y*GW+cx]))continue;prev[n]=c;q.push(n)}}
 if(!found)return[];
 let pts=[],c=t[1]*GW+t[0];while(c!==-1){pts.push([(c%GW)*G+G/2,((c/GW)|0)*G+G/2]);c=prev[c]}pts.reverse();
 if(walkable(tx,ty))pts.push([tx,ty]);
 const out=[];let i=0,cu=[sx,sy];while(i<pts.length){let j=pts.length-1;while(j>i&&!clearLine(cu,pts[j]))j--;out.push(pts[j]);cu=pts[j];i=j+1}return out;
}
const P={x:700,y:452,path:[],enter:null,moving:false};
let NPCS=[],townOn=false,raf=0,last=0,keys={},nearDoor=null,zoneNow='';
function placeSorted(el,y){const w=$('#world');el.dataset.y=y;let ref=null;for(const ch of w.children){if(ch!==el&&+ch.dataset.y>y){ref=ch;break}}w.insertBefore(el,ref)}
function renderTown(){
 const m=$('#map');let h=GROUND+'<g id="world">';
 OBJ.slice().sort((a,b)=>a.y-b.y).forEach(o=>{h+=`<g data-y="${o.y}" ${o.go?`class="bld" data-go="${o.go}"`:''}>${o.name?`<title>${o.name}</title>`:''}${o.svg}</g>`});
 h+='</g>';
 h+=`<g class="bounce"><g transform="translate(400 262)"><path d="M-70 -22h140a8 8 0 0 1 8 8v18a8 8 0 0 1-8 8H8L0 20l-8-8h-62a8 8 0 0 1-8-8v-18a8 8 0 0 1 8-8z" fill="#ffd23f" stroke="#8f1220" stroke-width="3"/><text y="2" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="15" fill="#8f1220">Vào nhà Nhung!</text></g></g>`;
 h+=`<g pointer-events="none">`+[0,1,2,3].map(i=>{const x=760+i*120;return`<path d="M${x} 404Q${x+60} 432 ${x+120} 404" stroke="#7a3b1d" stroke-width="1.5" fill="none"/>`+[1,2,3].map(k=>lantern(x+k*30,412+(k===2?8:4),.7)).join('')}).join('')+`</g>`;
 h+=[0,1,2].map(i=>`<g class="cloud" style="animation-delay:${-i*23}s" opacity=".6" transform="translate(0 ${70+i*300})"><ellipse cx="0" cy="0" rx="70" ry="22" fill="#fff"/><ellipse cx="-30" cy="-14" rx="36" ry="20" fill="#fff"/><ellipse cx="25" cy="-18" rx="40" ry="22" fill="#fff"/></g>`).join('');
 m.innerHTML=h;
 const w=$('#world');
 const mk=(id,av)=>{const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.id=id;g.innerHTML=`<ellipse cx="0" cy="2" rx="14" ry="5" fill="rgba(60,40,20,.3)"/><g class="b"><svg x="-24" y="-72" width="47" height="72" viewBox="${VB.full}">${avatar(av)}</svg></g>`;w.appendChild(g);return g};
 mk('player',S.av);
 NPCS=[[VILL[0],[470,520]],[VILL[1],[900,520]],[VILL[2],[330,540]],[VILL[3],[1050,520]]].map((n,i)=>{const g=mk('npc'+i,n[0]);return{g,x:n[1][0],y:n[1][1],path:[],wait:Math.random()*3}});
 syncActors();
}
function syncActors(){
 const p=$('#player');if(!p)return;p.setAttribute('transform',`translate(${P.x.toFixed(1)} ${P.y.toFixed(1)})`);placeSorted(p,P.y);$('.b',p).classList.toggle('walk',P.moving);
 NPCS.forEach(n=>{n.g.setAttribute('transform',`translate(${n.x.toFixed(1)} ${n.y.toFixed(1)})`);placeSorted(n.g,n.y);$('.b',n.g).classList.toggle('walk',n.path.length>0)});
}
function setTarget(x,y,enter){P.path=findPath(P.x,P.y,x,y);P.enter=enter||null;if(!P.path.length&&enter)mapEnter(enter)}
function mapPoint(e){const m=$('#map'),pt=m.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const r=pt.matrixTransform(m.getScreenCTM().inverse());return[r.x,r.y]}
$('#map').addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b){const d=DOORS[b.dataset.go];if(d){setTarget(d[0],d[1],b.dataset.go);return}}const[x,y]=mapPoint(e);setTarget(x,y,null)});
function mapEnter(id){townOn=false;P.path=[];P.enter=null;P.moving=false;const sid=STREETS.pho.L.includes(id)||STREETS.pho.R.includes(id)?'pho':'ngo';openStreet(sid,id)}
window.addEventListener('keydown',e=>{
 if(e.target.tagName==='INPUT')return;const k=e.key.toLowerCase();
 if(['arrowup','arrowdown','arrowleft','arrowright','w','a','s','d'].includes(k)&&(townOn||stOn)){keys[k]=1;e.preventDefault()}
 if((k==='e'||k==='enter')&&townOn&&nearDoor){e.preventDefault();mapEnter(nearDoor)}
 if((k==='e'||k==='enter')&&stOn&&stNear){e.preventDefault();openPlace(stNear)}
 if(k==='escape')closeModal();
});
window.addEventListener('keyup',e=>{delete keys[e.key.toLowerCase()]});
function step(dt){
 let vx=(keys.arrowright||keys.d?1:0)-(keys.arrowleft||keys.a?1:0),vy=(keys.arrowdown||keys.s?1:0)-(keys.arrowup||keys.w?1:0);
 P.moving=false;const sp=200;
 if(vx||vy){const l=Math.hypot(vx,vy);vx=vx/l*sp*dt;vy=vy/l*sp*dt;P.path=[];P.enter=null;
  if(walkable(P.x+vx,P.y+vy)){P.x+=vx;P.y+=vy;P.moving=true}else if(walkable(P.x+vx,P.y)){P.x+=vx;P.moving=true}else if(walkable(P.x,P.y+vy)){P.y+=vy;P.moving=true}
 }else if(P.path.length){const t=P.path[0],dx=t[0]-P.x,dy=t[1]-P.y,d=Math.hypot(dx,dy),s=sp*dt;
  if(d<=s){P.x=t[0];P.y=t[1];P.path.shift();if(!P.path.length&&P.enter){mapEnter(P.enter);return}}else{P.x+=dx/d*s;P.y+=dy/d*s;P.moving=true}}
 NPCS.forEach(n=>{if(!n.path.length){n.wait-=dt;if(n.wait<=0){n.path=findPath(n.x,n.y,n.x+(Math.random()-.5)*300,n.y+(Math.random()-.5)*200);n.wait=2+Math.random()*4}}
  else{const t=n.path[0],dx=t[0]-n.x,dy=t[1]-n.y,d=Math.hypot(dx,dy),s=70*dt;if(d<=s){n.x=t[0];n.y=t[1];n.path.shift()}else{n.x+=dx/d*s;n.y+=dy/d*s}}});
 syncActors();
 let nd=null,best=62;for(const id in DOORS){const d=DOORS[id],dist=Math.hypot(P.x-d[0],P.y-d[1]);if(dist<best){best=dist;nd=id}}
 if(nd!==nearDoor){nearDoor=nd;const p=$('#prompt');if(nd){p.textContent='Đến '+(PL[nd]?PL[nd].n:'')+' (E)';p.style.display='block'}else p.style.display='none'}
 const z=P.x<650?'Khu dân cư':'Phố Xuân · mua sắm & dịch vụ';if(z!==zoneNow){zoneNow=z;$('#zoneChip').textContent=z}
}
function loop(t){if(!townOn)return;const dt=Math.min(.05,(t-last)/1000||0);last=t;step(dt);raf=requestAnimationFrame(loop)}
function openMap(){show('town');renderTown();townOn=true;last=performance.now();raf=requestAnimationFrame(loop)}

/* ===================== STREET (3D) ===================== */
const OFF=330;let K=1;const SW=540,SG=380,FH=330,GY=170,S0=430;
let SID='pho',PZ=0,PZT=null,goId=null,stOn=false,stRaf=0,stLast=0,stNear=null,stEls=[],stNPC=[],RET={sid:'pho',id:null};
const tf=(x,y,z,r='')=>`transform:translate3d(${x}px,${y}px,${z}px) ${r}`;
function stEnd(){const s=STREETS[SID];return S0+Math.max(s.L.length,s.R.length)*SG+140}
function stMax(){return stEnd()-560}
function placeMid(id){const s=STREETS[SID];let i=s.L.indexOf(id);if(i<0)i=s.R.indexOf(id);if(i>=0)return S0+i*SG+SG/2;if(id===s.end)return stEnd()+140;if(id==='ongdo')return ONGDO_Z;return 0}
const ONGDO_Z=S0+2*SG+60;
const cdHTML=t=>t.split(' ').map(w=>`<i>${w}</i>`).join('');
function facade(id){
 const p=PL[id],cd=p.cd||['An Khang','Thịnh Vượng'];
 const pots=`<svg class="fpot l" viewBox="-40 -100 80 104">${tree('mai',0,0,.9)}</svg><svg class="fpot r" viewBox="-40 -100 80 104">${tree('dao',0,0,.9)}</svg>`;
 if(p.house)return`<div class="fac house" style="--w:${p.wall};--d:${p.dark};--a:${p.acc}"><div class="eave"></div><div class="up"><div class="hwin"><i></i><i></i></div><div class="hwin"><i></i><i></i></div><div class="bal"><span>🌸</span><span>🌼</span><span>🌸</span></div></div><span class="flan" style="left:26px"></span><span class="flan" style="right:26px"></span><div class="plate">${p.n}</div><div class="gnd"><div class="hwin low"><i></i><i></i></div><div class="door"><span class="cd">${cdHTML(cd[0])}</span><div class="dg wood"></div><span class="cd">${cdHTML(cd[1])}</span></div><div class="hwin low"><i></i><i></i></div></div>${pots}</div>`;
 return`<div class="fac" style="--w:${p.wall};--a:${p.acc};--d:${p.dark}"><div class="eave"></div><div class="up"><div class="win"><i></i></div><div class="win"><i></i></div><div class="bal"></div></div><span class="flan" style="left:22px"></span><span class="flan" style="right:22px"></span><div class="fascia">${p.n}</div><div class="awn"></div><div class="gnd"><div class="disp">${art(p.disp[0],62)}</div><div class="door"><span class="cd">${cdHTML(cd[0])}</span><div class="dg"><b>MỞ CỬA</b></div><span class="cd">${cdHTML(cd[1])}</span></div><div class="disp">${art(p.disp[1],62)}</div></div>${pots}</div>`;
}
function endFacade(id){
 if(id==='nhung')return`<div class="endfac nh" data-id="nhung"><div class="r2"></div><div class="r1"></div><div class="plaque">NHÀ NHUNG</div><div class="hbody"><div class="hcol"></div><span class="bigcd">${cdHTML('Tết Đoàn Viên')}</span><div class="hdoor"><div class="inside">${svgTable()}</div></div><span class="bigcd">${cdHTML('Xuân Hạnh Phúc')}</span><div class="hcol"></div></div><div class="banner">Mời mọi người đến ăn Tết!</div><span class="flan" style="left:40px;top:150px"></span><span class="flan" style="right:40px;top:150px"></span><span class="flan" style="left:170px;top:150px"></span><span class="flan" style="right:170px;top:150px"></span><svg class="bigpot l" viewBox="-60 -150 120 156">${tree('dao',0,0,1.6)}</svg><svg class="bigpot r" viewBox="-60 -150 120 156">${tree('mai',0,0,1.6)}</svg></div>`;
 return`<div class="endfac gate" data-id="cho"><div class="groof"></div><div class="gsign">CHỢ HOA TẾT</div><div class="pil l">${cdHTML('Xuân An Khang')}</div><div class="pil r">${cdHTML('Tết Thịnh Vượng')}</div><svg class="gin" viewBox="0 -130 420 140">${tree('mai',60,0,1.2)+tree('dao',160,0,1.3)+tree('mai',260,0,1.3)+tree('dao',360,0,1.2)}</svg><span class="flan" style="left:70px;top:96px"></span><span class="flan" style="right:70px;top:96px"></span></div>`;
}
function svgTable(){return`<svg viewBox="0 0 200 110"><rect width="200" height="110" fill="#ffcf7a"/><rect x="20" y="60" width="160" height="16" fill="#b3202e"/><rect x="30" y="76" width="8" height="34" fill="#7a1c14"/><rect x="162" y="76" width="8" height="34" fill="#7a1c14"/>${svgAt('banhchung',60,50,26)}${svgAt('nguqua',100,44,34)}${svgAt('banhchung',140,50,26)}<rect x="70" y="6" width="60" height="30" fill="#d0102e" stroke="#ffd23f" stroke-width="2"/><text x="100" y="27" text-anchor="middle" font-family="Charm,serif" font-weight="700" font-size="18" fill="#ffe7a3">Phúc</text></svg>`}
function stringSVG(){let s=`<svg viewBox="0 0 ${SW} 140" width="${SW}" height="140"><path d="M0 4Q${SW/2} 70 ${SW} 4" stroke="#3a1a10" stroke-width="2" fill="none"/>`;
 for(let k=1;k<6;k++){const x=k*SW/6,y=4+66*(1-Math.pow((x-SW/2)/(SW/2),2));s+=`<path d="M${x} ${y.toFixed(0)}v10" stroke="#3a1a10" stroke-width="1.5"/><g transform="translate(${x} ${(y+34).toFixed(0)})"><circle r="34" fill="#ff8a3d" opacity=".22"/><ellipse rx="19" ry="22" fill="${k%2?'#e1251b':'#f2502a'}"/><path d="M-8 -20Q-16 0 -8 20M8 -20Q16 0 8 20M0 -22V22" stroke="#ffb27a" stroke-width="1.4" fill="none" opacity=".8"/><ellipse rx="10" ry="12" fill="#ffd27a" opacity=".45"/><rect x="-9" y="-25" width="18" height="5" rx="2" fill="#ffd23f"/><rect x="-9" y="20" width="18" height="5" rx="2" fill="#ffd23f"/><path d="M0 25v14M-4 25l-2 12M4 25l2 12" stroke="#ffd23f" stroke-width="1.6"/></g>`}
 return s+'</svg>'}
function ongdoSVG(){return`<svg viewBox="0 0 220 230" width="220" height="230"><rect x="10" y="4" width="70" height="30" rx="4" fill="#8a0c1f" stroke="#ffd23f" stroke-width="2"/><text x="45" y="25" text-anchor="middle" font-family="Charm,serif" font-weight="700" font-size="16" fill="#ffe7a3">Cho chữ</text><rect x="42" y="34" width="4" height="60" fill="#6b3f1d"/><rect x="150" y="20" width="22" height="80" fill="#d0102e" stroke="#ffd23f" stroke-width="1.5"/><text x="161" y="50" text-anchor="middle" font-family="Charm,serif" font-weight="700" font-size="14" fill="#ffe7a3">Phúc</text><text x="161" y="80" text-anchor="middle" font-family="Charm,serif" font-weight="700" font-size="14" fill="#ffe7a3">Lộc</text><rect x="178" y="20" width="22" height="80" fill="#d0102e" stroke="#ffd23f" stroke-width="1.5"/><text x="189" y="50" text-anchor="middle" font-family="Charm,serif" font-weight="700" font-size="14" fill="#ffe7a3">An</text><text x="189" y="80" text-anchor="middle" font-family="Charm,serif" font-weight="700" font-size="14" fill="#ffe7a3">Tâm</text><svg x="40" y="60" width="110" height="168" viewBox="${VB.full}">${avatar(ONGDO)}</svg><rect x="20" y="180" width="180" height="16" rx="3" fill="#8a5a2b"/><rect x="40" y="170" width="70" height="12" fill="#fff6e3"/><rect x="30" y="196" width="8" height="30" fill="#6b3f1d"/><rect x="182" y="196" width="8" height="30" fill="#6b3f1d"/><ellipse cx="140" cy="176" rx="12" ry="5" fill="#222"/></svg>`}
function openStreet(sid,atId){
 SID=sid;show('street');RET={sid,id:atId||null};
 const s=STREETS[sid],E=stEnd();let h='';
 for(let z=-260;z<E+40;z+=SG)h+=`<div class="p road" data-z="${z+SG}" style="width:${SW}px;height:${SG}px;${tf(-SW/2,GY,-(z+SG),'rotateX(90deg)')}"></div>`;
 [-1,1].forEach(side=>{h+=`<div class="p fence" data-z="${S0}" style="width:${S0+260}px;height:90px;${side<0?tf(-SW/2,GY-90,260,'rotateY(90deg)'):tf(SW/2,GY-90,-S0,'rotateY(-90deg)')}"></div>`});
 s.L.forEach((id,i)=>{const d0=S0+i*SG;h+=`<div class="p seg" data-id="${id}" data-z="${d0+SG}" style="width:${SG}px;height:${FH}px;${tf(-SW/2,GY-FH,-d0,'rotateY(90deg)')}">${facade(id)}</div><div class="p blade" data-id="${id}" data-z="${d0+20}" data-near="1" style="${tf(-SW/2,GY-FH+44,-(d0+20))}"><b>${PL[id].n}</b><span class="bl"></span><span class="bl r"></span></div>`});
 s.R.forEach((id,i)=>{const d0=S0+i*SG;h+=`<div class="p seg" data-id="${id}" data-z="${d0+SG}" style="width:${SG}px;height:${FH}px;${tf(SW/2,GY-FH,-(d0+SG),'rotateY(-90deg)')}">${facade(id)}</div><div class="p blade" data-id="${id}" data-z="${d0+20}" data-near="1" style="${tf(SW/2-168,GY-FH+44,-(d0+20))}"><b>${PL[id].n}</b><span class="bl"></span><span class="bl r"></span></div>`});
 const EW=sid==='ngo'?700:620,EH=sid==='ngo'?430:400;
 h+=`<div class="p endw" data-z="${E}" style="width:${EW}px;height:${EH}px;${tf(-EW/2,GY-EH,-E)}">${endFacade(s.end)}</div>`;
 for(let k=0;k<=Math.max(s.L.length,s.R.length);k++){const z=S0+k*SG-SG/2;if(z>0)h+=`<div class="p str" data-z="${z}" data-near="1" style="${tf(-SW/2,GY-FH-30,-z)}">${stringSVG()}</div>`}
 const trees=[];for(let k=0;k<=Math.max(s.L.length,s.R.length);k++){const z=S0+k*SG;trees.push([-SW/2+44,z,k%2?'dao':'mai']);trees.push([SW/2-44,z,k%2?'mai':'dao'])}
 trees.push([-SW/2+40,140,'dao'],[SW/2-40,140,'mai'],[-SW/2+40,300,'quat'],[SW/2-40,300,'quat']);
 trees.forEach(t=>{h+=`<div class="p sp" data-z="${t[1]}" data-near="1" style="width:120px;height:150px;${tf(t[0]-60,GY-150,-t[1])}"><svg viewBox="-60 -145 120 150" width="120" height="150">${t[2]==='quat'?quat(0,0,1.9):tree(t[2],0,0,1.25)}</svg></div>`});
 if(sid==='ngo')h+=`<div class="p sp click" data-id="ongdo" data-z="${ONGDO_Z}" data-near="1" style="width:220px;height:230px;${tf(SW/2-150,GY-226,-ONGDO_Z)}">${ongdoSVG()}</div>`;
 else h+=`<div class="p sp" data-z="${S0+3*SG}" data-near="1" style="width:150px;height:140px;${tf(-60,GY-140,-(S0+3*SG+150))}"><svg viewBox="0 0 150 140" width="150" height="140">${stallSVG()}</svg></div>`;
 h+=`<div id="npcs"></div>`;
 $('#w3').innerHTML=h;
 stNPC=VILL.slice(0,sid==='ngo'?3:5).map((v,i)=>{const el=document.createElement('div');el.className='p sp npc';el.innerHTML=`<svg viewBox="${VB.full}" width="96" height="148">${avatar(v)}</svg>`;$('#w3').appendChild(el);return{el,x:(i%2?1:-1)*(150+(i*23)%60),z:S0+i*420+200,v:(i%2?-1:1)*(40+i*8),w:96,h:148}});
 stEls=$$('#w3 .p');
 $('#stTitle').textContent=s.n;$('#stSub').textContent=s.sub;
 $('#dirList').innerHTML=[...s.L.map(id=>[id,'Bên trái']),...s.R.map(id=>[id,'Bên phải']),...(sid==='ngo'?[['ongdo','Vỉa hè']]:[]),[s.end,'Cuối phố']].map(([id,side])=>`<button class="dir-it" data-act="goto" data-v="${id}"><span class="di">${PL[id].disp?art(PL[id].disp[0],30):id==='nhung'?'🏮':id==='ongdo'?'🖌️':'🌸'}</span><span><b>${PL[id].n}</b><small>${side}</small></span></button>`).join('');
 $('#me').innerHTML=avSVG(S.av,{back:true});
 PZ=atId?Math.max(0,Math.min(stMax(),placeMid(atId)-OFF)):0;PZT=null;goId=null;
 stOn=true;stLast=performance.now();stApply();stRaf=requestAnimationFrame(stLoop);
 fwInit();
}
function stallSVG(){let s=`<ellipse cx="75" cy="134" rx="62" ry="7" fill="rgba(0,0,0,.3)"/><rect x="18" y="80" width="114" height="50" fill="#c8102e" stroke="#ffd23f" stroke-width="3"/><text x="75" y="112" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="15" fill="#ffe7a3">Hoa Tết</text>`;
 for(let i=0;i<7;i++)s+=`<rect x="${8+i*19.4}" y="18" width="19.4" height="22" fill="${i%2?'#fff6e3':'#d0102e'}"/>`;
 s+=`<path d="M8 18L26 4H124L142 18Z" fill="#d0102e"/><rect x="22" y="40" width="4" height="40" fill="#6b3f1d"/><rect x="124" y="40" width="4" height="40" fill="#6b3f1d"/>`+flower(40,72,8,'#ffd21f','#e8862b')+flower(60,66,8,'#ff8fb1','#c2185b')+flower(82,72,8,'#ffd21f','#e8862b')+flower(104,66,8,'#ff8fb1','#c2185b')+flower(118,74,6,'#fff','#e8862b');return s}
function stApply(){
 $('#w3').style.transform=`scale3d(${K},${K},1) translateZ(${PZ.toFixed(1)}px)`;
 for(const e of stEls){const z=+e.dataset.z,d=PZ-z,lim=e.dataset.near?520:760;e.style.visibility=d>lim?'hidden':''}
 const s=STREETS[SID];let best=null,bd=1e9;
 [...s.L,...s.R,s.end,...(SID==='ngo'?['ongdo']:[])].forEach(id=>{const m=placeMid(id),c=Math.abs(m-(PZ+OFF));if(c<bd){bd=c;best=id}});
 const near=bd<230?best:null;
 if(near!==stNear){stNear=near;const p=$('#stPrompt');if(near){p.textContent='Vào '+PL[near].n+' (E)';p.style.display='block'}else p.style.display='none'}
}
function stLoop(t){
 if(!stOn)return;const dt=Math.min(.05,(t-stLast)/1000||0);stLast=t;
 const fw=(keys.arrowup||keys.w||keys.fwd)?1:(keys.arrowdown||keys.s||keys.back)?-1:0;let moving=false;
 if(fw){PZT=null;goId=null;PZ=Math.max(0,Math.min(stMax(),PZ+fw*360*dt));moving=true}
 else if(PZT!==null){const d=PZT-PZ,s=520*dt;if(Math.abs(d)<=s){PZ=PZT;PZT=null;if(goId){const g=goId;goId=null;setTimeout(()=>{if(cur==='street')openPlace(g)},250)}}else{PZ+=Math.sign(d)*s;moving=true}}
 $('#me').classList.toggle('walk',moving);
 stNPC.forEach(n=>{n.z+=n.v*dt;if(n.z>stEnd()-100||n.z<80)n.v*=-1;const vis=PZ-n.z<520;n.el.style.visibility=vis?'':'hidden';n.el.style.transform=`translate3d(${n.x-n.w/2}px,${GY-n.h}px,${-n.z}px)`});
 stApply();fwStep(dt);
 stRaf=requestAnimationFrame(stLoop);
}
function stGoto(id){const m=placeMid(id);PZT=Math.max(0,Math.min(stMax(),m-OFF));goId=id}
$('#w3').addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(b)stGoto(b.dataset.id)});
['fwd','back'].forEach(k=>{const b=$('#bt-'+k);const on=e=>{e.preventDefault();keys[k]=1},off=()=>{delete keys[k]};b.addEventListener('pointerdown',on);b.addEventListener('pointerup',off);b.addEventListener('pointerleave',off);b.addEventListener('pointercancel',off)});
/* fireworks */
let FWc=null,FWx=null,FWp=[],FWt=0;
function fwInit(){FWc=$('#sky');FWx=FWc.getContext('2d');const r=()=>{FWc.width=innerWidth;FWc.height=innerHeight;K=Math.max(.62,Math.min(1.45,innerWidth/900));if(stOn)stApply()};r();window.onresize=r;FWp=[]}
function fwStep(dt){
 if(!FWx)return;FWt-=dt;const W=FWc.width,H=FWc.height;
 if(FWt<=0){FWt=.6+Math.random()*1.2;const x=W*(.12+Math.random()*.76),y=H*(.06+Math.random()*.26),c=rnd(['#ffd23f','#ff5a7a','#ff8c42','#ffffff','#7fdfff','#ff4d4d','#ffe7a3']);for(let i=0;i<70;i++){const a=Math.random()*6.283,v=60+Math.random()*120;FWp.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,c})}}
 FWx.clearRect(0,0,W,H);FWx.globalCompositeOperation='lighter';
 FWp=FWp.filter(p=>p.l>0);FWp.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=40*dt;p.vx*=.985;p.l-=dt*.7;FWx.globalAlpha=Math.max(0,p.l);FWx.fillStyle=p.c;FWx.beginPath();FWx.arc(p.x,p.y,2.2,0,6.283);FWx.fill()});
 FWx.globalAlpha=1;FWx.globalCompositeOperation='source-over';
}
function openPlace(id){
 const p=PL[id];if(!p)return;RET={sid:SID,id};
 switch(p.k){case'shop':openShop(id);break;case'nail':openNail();break;case'cook':openCook();break;case'studio':openStudio();break;case'home':openDecor();break;case'nhung':openHouse();break;case'gate':openShop('hoa');break;case'ongdo':ongdo();break;default:toast(p.msg||'Đang đóng cửa')}
}
function backStreet(){openStreet(RET.sid,RET.id)}

/* ===================== SHOP INTERIOR ===================== */
let SH=null;
const FX={
 rack:{slots:[[45,92],[115,92],[185,92],[255,92]],size:78},
 case:{slots:[[80,50],[220,50],[80,168],[220,168]],size:62},
 bucket:{slots:[[75,62],[225,62],[75,172],[225,172]],size:64},
 shelf:{slots:[[80,48],[220,48],[80,150],[220,150]],size:58},
 fridge:{slots:[[80,56],[220,56],[80,162],[220,162]],size:58},
 hang:{slots:[[50,96],[120,130],[190,100],[260,136]],size:64}
};
function fixtureHTML(type,items,x){
 const F=FX[type];let inner='';
 items.forEach((id,i)=>{const s=F.slots[i],it=IT[id];inner+=`<button class="sitem" data-act="pick" data-v="${id}" style="left:${s[0]}px;top:${s[1]}px" aria-label="${it.n}, ${it.p} xu">${type==='hang'?'<span class="cord"></span>':''}${type==='rack'?'<span class="hanger"></span>':''}<span class="sa">${art(it.a,F.size)}</span><span class="tag">${it.p} xu</span></button>`});
 return`<div class="fx fx-${type}" style="left:${x}px"><div class="fxbg"></div>${inner}</div>`;
}
function openShop(id){
 const d=SHOPS[id];SH={id,cart:[],cx:d.fit?240:180,tryAv:null,busy:false};show('shop');
 const p=PL[id],nf=Math.ceil(d.items.length/4),fx0=d.fit?260:200,RW=Math.max(1180,fx0+nf*330+380);SH.RW=RW;SH.pos={};
 let fx='';for(let f=0;f<nf;f++){const items=d.items.slice(f*4,f*4+4),x=fx0+f*330;fx+=fixtureHTML(d.fx,items,x);items.forEach((it,i)=>SH.pos[it]=x+FX[d.fx].slots[i][0])}
 SH.counter=RW-210;
 $('#shop').innerHTML=`<div class="shopscr" style="--w:${p.wall};--a:${p.acc};--d:${p.dark}">${topHud('<button class="btn sm alt" data-act="backStreet">← Ra phố</button>',`<span class="shsign">${p.n}</span>`)}
 <div class="shopmain"><div class="roomscroll" id="rs"><div class="room" style="width:${RW}px">
  <div class="rwall"></div><div class="rfloor"></div>
  <div class="garland">${Array(Math.round(RW/120)).fill('<i class="gl"></i>').join('')}</div>
  <div class="wallsign" style="left:${fx0+40}px">${p.n}<small>Chúc Mừng Năm Mới</small></div>
  <div class="wallcd" style="left:${RW-330}px">${cdHTML('Vạn Sự Như Ý')}</div>
  ${d.fit?`<div class="fitroom" id="fitroom"><div class="fsign">Phòng thử đồ</div><div class="rod"></div><div class="mirror"></div><div class="cur l"></div><div class="cur r"></div></div>`:`<svg class="shopplant" viewBox="-60 -150 120 156">${tree(id==='hoa'?'dao':'mai',0,0,1.5)}</svg>`}
  ${fx}
  <div class="counter" style="left:${RW-300}px"><div class="cashier">${avSVG(d.keep)}</div><div class="ctop"></div><div class="cbox">THU NGÂN<span class="reg"></span></div><div class="bubble" id="keepSay">${d.hi}</div></div>
  <div class="me2" id="me2" style="left:${SH.cx-75}px"></div>
 </div></div>
 <aside class="roll"><p class="sec">Hàng trong tiệm</p><div class="rlist">${d.items.map(k=>{const it=IT[k];const w=it.w;return`<div class="ri"><span class="ra">${art(it.a,46)}</span><span class="rn">${it.n}<b>${it.p} xu${w&&owns(w)?' · đã có':''}</b></span><span class="rb"><button class="btn xs" data-act="pick" data-v="${k}">Lấy</button>${w&&d.fit?`<button class="btn xs alt" data-act="try" data-v="${k}">Thử</button>`:''}</span></div>`}).join('')}</div>
 <div class="cart" id="cart"></div></aside></div></div>`;
 drawMe2();drawCart();
}
function drawMe2(){$('#me2').innerHTML=avSVG(SH.tryAv||S.av,{basket:true,bn:SH.cart.length})}
function drawCart(){
 const t=SH.cart.reduce((a,k)=>a+IT[k].p,0);
 $('#cart').innerHTML=`<p class="sec">Giỏ hàng (${SH.cart.length})</p><div class="chips">${SH.cart.map((k,i)=>`<span class="cchip">${art(IT[k].a,22)}${IT[k].n}<button data-act="unpick" data-v="${i}" aria-label="Bỏ ${IT[k].n} ra khỏi giỏ">×</button></span>`).join('')||'<span class="note">Chạm vào món đồ trên kệ hoặc nút "Lấy" để nhân vật đi lấy.</span>'}</div><div class="tot">Tổng: <b>${t} xu</b></div><button class="btn gold" data-act="pay" ${SH.cart.length?'':'disabled'}>Ra quầy thanh toán</button>${SH.tryAv?`<button class="btn sm alt" data-act="untry" style="margin-top:6px">Bỏ đồ đang thử</button>`:''}`;
}
function walkShop(x,cb){
 const el=$('#me2'),rs=$('#rs');SH.busy=true;el.classList.add('walk');
 const go=t0=>{let lt=t0;const f=t=>{if(cur!=='shop')return;const dt=Math.min(.05,(t-lt)/1000);lt=t;const d=x-SH.cx,s=300*dt;if(Math.abs(d)<=s){SH.cx=x;el.style.left=(SH.cx-75)+'px';el.classList.remove('walk');SH.busy=false;cb&&cb();return}SH.cx+=Math.sign(d)*s;el.style.left=(SH.cx-75)+'px';rs.scrollLeft=SH.cx-rs.clientWidth/2;requestAnimationFrame(f)};requestAnimationFrame(f)};
 requestAnimationFrame(go);
}
function say(t){const b=$('#keepSay');if(b)b.textContent=t}
function pick(id){
 if(SH.busy)return;walkShop(SH.pos[id],()=>{
  const src=$(`.sitem[data-v="${id}"] .sa`),dst=$('#me2');
  if(src&&dst){const a=src.getBoundingClientRect(),b=dst.getBoundingClientRect(),c=src.cloneNode(true);c.className='fly';c.style.left=a.left+'px';c.style.top=a.top+'px';document.body.appendChild(c);requestAnimationFrame(()=>{c.style.transform=`translate(${b.left+b.width*.7-a.left}px,${b.top+b.height*.72-a.top}px) scale(.3)`;c.style.opacity='.2'});setTimeout(()=>c.remove(),650)}
  SH.cart.push(id);setTimeout(()=>{drawMe2();drawCart()},500);say(rnd(['Món này đẹp lắm!','Chọn khéo ghê!','Hợp làm quà Tết đó!']));
 });
}
function tryOn(id){
 if(SH.busy)return;const w=IT[id].w;walkShop(SH.fit?240:240,()=>{
  const fr=$('#fitroom');fr.classList.add('closed');
  setTimeout(()=>{const base=JSON.parse(JSON.stringify(SH.tryAv||S.av));if(w.startsWith('of:'))base.of=w.slice(3);else if(!base.ac.includes(w.slice(3)))base.ac.push(w.slice(3));SH.tryAv=base;drawMe2();drawCart();fr.classList.remove('closed');say(rnd(['Ôi xinh quá trời!','Mặc vào sáng bừng cả tiệm!','Đúng chuẩn đi chơi Tết!']))},900);
 });
}
function pay(){
 if(SH.busy||!SH.cart.length)return;const tot=SH.cart.reduce((a,k)=>a+IT[k].p,0);
 walkShop(SH.counter-40,()=>{
  if(S.coins<tot){say('Bạn chưa đủ xu rồi. Bỏ bớt món hoặc nhận lì xì ở nhà Nhung nhé!');return}
  S.coins-=tot;const wear=[];SH.cart.forEach(k=>{const it=IT[k];if(it.w){if(!owns(it.w))S.owned.push(it.w);wear.push(k)}else S.inv[k]=(S.inv[k]||0)+1});
  SH.cart=[];save();hud();drawMe2();drawCart();say('Cảm ơn bạn! Chúc mừng năm mới, an khang thịnh vượng!');
  if(wear.length)openModal(`<h2>Mặc đồ mới luôn nhé?</h2><div class="gifts">${wear.map(k=>`<div class="gift"><div class="ico">${art(IT[k].a,56)}</div>${IT[k].n}</div>`).join('')}</div><p>Đồ đã thêm vào tủ đồ của bạn. Bạn có thể thay bất cứ lúc nào ở nút “Thay đồ”.</p><div class="row"><button class="btn gold" data-act="wearNow" data-v="${wear.join(',')}">Mặc luôn!</button><button class="btn alt" data-act="closeM">Để sau</button></div>`);
  else toast('Đã thêm vào túi quà');
 });
}

/* ===================== NAIL SALON ===================== */
let NL={c:0,p:0,painted:5,busy:false};
const FINGERS=[[80,196,78,38,-48],[118,150,108,34,-9],[157,146,124,36,-2],[195,150,110,34,6],[229,162,88,30,13]];
function nailPat(p,c,w){
 if(p===1)return flower(0,-20,5.5,'#ffd21f','#e8862b');if(p===2)return flower(0,-20,5.5,'#ff8fb1','#c2185b');
 if(p===3)return[[-5,-26],[4,-18],[-2,-12],[6,-28],[-6,-16]].map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="1.6" fill="#fff6c2"/>`).join('');
 if(p===5)return heart(0,-20,5,c==='#d0102e'?'#ffd23f':'#d0102e');return'';
}
function handSVG(){
 const c=NAILC[NL.c][0],sk=SKIN[S.av.skin]||SKIN[1];
 let s=`<svg viewBox="0 0 300 300" class="hand" role="img" aria-label="Bàn tay đang được sơn móng"><defs><linearGradient id="omb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}"/><stop offset="1" stop-color="#f6c445"/></linearGradient></defs>`;
 s+=`<rect x="112" y="248" width="120" height="52" rx="10" fill="#c8102e"/><rect x="112" y="248" width="120" height="8" fill="#ffd23f"/><path d="M92 150Q84 252 128 262H220Q254 238 248 152Z" fill="${sk}"/>`;
 FINGERS.forEach((f,i)=>{const[x,y,l,w,r]=f;const painted=i<NL.painted;const fill=painted?(NL.p===4?'url(#omb)':c):'#ffe4dc';
  s+=`<g transform="translate(${x} ${y}) rotate(${r})"><rect x="${-w/2}" y="${-l}" width="${w}" height="${l+24}" rx="${w/2}" fill="${sk}"/><path d="M${-w/2+3} ${-l+22}Q0 ${-l+28} ${w/2-3} ${-l+22}" stroke="${shade(sk,-.15)}" fill="none"/><rect x="${-w/2+5}" y="${-l+3}" width="${w-10}" height="34" rx="${(w-10)/2}" fill="${fill}" stroke="${shade(painted?c:'#ffe4dc',-.2)}" stroke-width="1"/>${painted?`<g transform="translate(0 ${-l+40})">${nailPat(NL.p,c,w)}</g><ellipse cx="${-w/2+11}" cy="${-l+14}" rx="2.5" ry="7" fill="#fff" opacity=".55"/>`:''}</g>`});
 return s+'</svg>';
}
function openNail(){
 show('nail');NL={c:0,p:0,painted:S.av.nail?5:0,busy:false};if(S.av.nail){NL.c=Math.max(0,NAILC.findIndex(x=>x[0]===S.av.nail.c));NL.p=S.av.nail.p}
 $('#nail').innerHTML=`<div class="svc pinkbg">${topHud('<button class="btn sm alt" data-act="backStreet">← Ra phố</button>','Nail Móng Xinh')}
 <div class="svcmain"><div class="salon"><div class="mirrorrow"><span></span><span></span><span></span></div><div class="tech">${avSVG(NAILER)}<div class="bubble" id="nailSay">Chào bạn! Sơn móng đón Tết nhé, chọn màu đi nào!</div></div><div class="handwrap" id="handwrap">${handSVG()}</div></div>
 <div class="svcpanel" id="nailPanel"></div></div></div>`;
 nailPanel();
}
function nailPanel(){
 $('#nailPanel').innerHTML=`<p class="sec">Màu sơn</p><div class="grid">${NAILC.map((c,i)=>card(NL.c===i,`<svg viewBox="0 0 64 64" width="48" height="48"><rect x="22" y="22" width="20" height="34" rx="4" fill="${c[0]}" stroke="${shade(c[0],-.25)}"/><rect x="26" y="6" width="12" height="18" rx="3" fill="#333"/><ellipse cx="28" cy="36" rx="2" ry="8" fill="#fff" opacity=".5"/></svg>`,c[1],`data-act="nailC" data-v="${i}"`)).join('')}</div>
 <p class="sec">Kiểu móng</p><div class="grid">${NAILP.map((t,i)=>card(NL.p===i,`<svg viewBox="-20 -50 40 56" width="40" height="56"><rect x="-14" y="-46" width="28" height="44" rx="14" fill="${i===4?'url(#omb2)':NAILC[NL.c][0]}" stroke="#ccc"/><defs><linearGradient id="omb2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${NAILC[NL.c][0]}"/><stop offset="1" stop-color="#f6c445"/></linearGradient></defs><g transform="translate(0 -2)">${nailPat(i,NAILC[NL.c][0],28)}</g></svg>`,t,`data-act="nailP" data-v="${i}"`)).join('')}</div>
 <div class="row"><button class="btn gold" data-act="nailGo">Sơn móng · 25 xu</button>${S.av.nail?'<button class="btn alt" data-act="nailOff">Tẩy sơn</button>':''}</div>`;
}
function nailGo(){
 if(NL.busy)return;if(S.coins<25){$('#nailSay').textContent='Bạn chưa đủ 25 xu rồi.';return}
 S.coins-=25;hud();NL.busy=true;NL.painted=0;$('#handwrap').innerHTML=handSVG();$('#nailSay').textContent='Ngồi yên nhé, chị sơn từng móng một...';
 const t=setInterval(()=>{NL.painted++;$('#handwrap').innerHTML=handSVG();if(NL.painted>=5){clearInterval(t);NL.busy=false;S.av.nail={c:NAILC[NL.c][0],p:NL.p};save();$('#nailSay').textContent='Xong rồi! Móng Tết lung linh quá!';burst();nailPanel()}},420);
 loopStop.push(()=>clearInterval(t));
}

/* ===================== COOKING CLASS ===================== */
let CK={r:0,step:0,stars:[],st:null};
function openCook(){show('cook');CK={r:CK.r||0,step:0,stars:[],st:null};cookSelect()}
function cookShell(inner){$('#cook').innerHTML=`<div class="svc cookbg">${topHud('<button class="btn sm alt" data-act="backStreet">← Ra phố</button>','Lớp Nấu Cỗ Tết')}${inner}</div>`}
function cookSelect(){
 const r=RECIPES[CK.r];
 cookShell(`<div class="letscook"><div class="lcbanner">Hôm nay nấu món gì?</div><div class="lcstage"><div class="sensei">${avSVG(SENSEI)}<div class="bubble">Chào học trò! Cô là Sensei Hồng. Chọn một món Tết, cô hướng dẫn từng bước nhé!</div></div>
 <div class="lccounter"><button class="arr" data-act="ckPrev" aria-label="Món trước">◀</button>${RECIPES.map((x,i)=>`<button class="dish ${i===CK.r?'on':''}" data-act="ckPick" data-v="${i}"><span class="plate">${art(x.a,70)}</span><b>${x.n}</b><small>${S.medals[x.id]?'Huy chương: '+S.medals[x.id]:'Chưa nấu'}</small></button>`).join('')}<button class="arr" data-act="ckNext" aria-label="Món sau">▶</button></div>
 <button class="btn gold big" data-act="ckStart">Vào bếp nấu ${r.n}!</button></div></div>`);
}
const ckCtx=()=>RECIPES[CK.r].steps[CK.step];
function ckStep(){
 const r=RECIPES[CK.r],st=ckCtx();CK.st={v:0,taps:0,done:[],mist:0,hits:0,tries:0,needle:0,dir:1,holding:false,fin:false};
 cookShell(`<div class="cookstep"><div class="ckhead"><b>${r.n}</b> · Bước ${CK.step+1}/${r.steps.length}: ${st.title}<div class="dots">${r.steps.map((_,i)=>`<i class="${i<CK.step?'d':i===CK.step?'c':''}"></i>`).join('')}</div></div>
 <div class="ckbody"><div class="sensei sm">${avSVG(SENSEI)}<div class="bubble" id="ckSay">${st.tip}</div></div><div class="board" id="board"></div></div><div class="ckctl" id="ckctl"></div></div>`);
 ckDraw();ckCtl();
 if(st.t==='timing'||st.t==='hold'){let lt=performance.now();const f=t=>{if(cur!=='cook'||!CK.st||CK.st.fin)return;const dt=Math.min(.05,(t-lt)/1000);lt=t;const S2=CK.st;
  if(st.t==='timing'){S2.needle+=S2.dir*dt*95;if(S2.needle>100){S2.needle=100;S2.dir=-1}if(S2.needle<0){S2.needle=0;S2.dir=1}const n=$('#needle');if(n)n.style.left=S2.needle+'%'}
  else if(S2.holding){S2.v=Math.min(100,S2.v+dt*42);const g=$('#gfill');if(g)g.style.width=S2.v+'%';ckDraw()}
  requestAnimationFrame(f)};requestAnimationFrame(f)}
}
function ckSay(t){const b=$('#ckSay');if(b)b.textContent=t}
function ckCtl(){
 const st=ckCtx(),c=$('#ckctl');
 if(st.t==='tap')c.innerHTML=`<button class="btn gold big" data-act="ckTap">Chạm! (${CK.st.taps}/${st.n})</button>`;
 else if(st.t==='order')c.innerHTML=`<div class="ings">${st.opts.map(k=>`<button class="ing" data-act="ckIng" data-v="${k}"><span>${art(ING[k][1],40)}</span>${ING[k][0]}</button>`).join('')}</div><div class="seqdots">${st.seq.map((_,i)=>`<i class="${i<CK.st.done.length?'d':''}"></i>`).join('')}</div>`;
 else if(st.t==='hold')c.innerHTML=`<div class="gauge"><div class="gzone" style="left:${st.zone[0]}%;width:${st.zone[1]-st.zone[0]}%"></div><div class="gfill" id="gfill" style="width:${CK.st.v}%"></div></div><button class="btn gold big" id="holdBtn">Giữ để ${st.sc==='fire'?'thêm củi':'nén bánh'}</button>`;
 else c.innerHTML=`<div class="gauge"><div class="gzone" style="left:40%;width:20%"></div><div class="needle" id="needle"></div></div><button class="btn gold big" data-act="ckHit">Bấm! (${CK.st.tries}/${st.n})</button>`;
 const hb=$('#holdBtn');if(hb){const dn=e=>{e.preventDefault();if(!CK.st.fin)CK.st.holding=true},up=()=>{if(CK.st.holding){CK.st.holding=false;ckRelease()}};hb.addEventListener('pointerdown',dn);hb.addEventListener('pointerup',up);hb.addEventListener('pointerleave',up)}
}
function ckRelease(){const st=ckCtx(),v=CK.st.v,[a,b]=st.zone;const s=v>=a&&v<=b?3:(v>=a-10&&v<=b+10)?2:1;ckSay(s===3?'Hoàn hảo! Đúng độ luôn!':s===2?(v<a?'Hơi non tay một chút, nhưng ổn!':'Hơi quá tay, nhưng vẫn ổn!'):(v<a?'Còn non quá con ơi!':'Quá tay mất rồi!'));ckFinish(s)}
function ckFinish(stars){CK.st.fin=true;CK.stars.push(stars);$('#ckctl').innerHTML=`<div class="stars">${'★'.repeat(stars)}${'☆'.repeat(3-stars)}</div><button class="btn gold big" data-act="ckNextStep">${CK.step<RECIPES[CK.r].steps.length-1?'Bước tiếp theo →':'Xem thành quả'}</button>`;ckDraw()}
function ckAct(a,v){
 const st=ckCtx(),S2=CK.st;if(!S2||S2.fin)return;
 if(a==='ckTap'){S2.taps++;ckDraw();if(S2.taps>=st.n){ckSay(rnd(['Giỏi lắm!','Nhanh tay ghê!','Đẹp quá!']));ckFinish(3)}else{ckCtl();if(S2.taps===Math.ceil(st.n/2))ckSay('Cố lên, được một nửa rồi!')}}
 if(a==='ckIng'){const need=st.seq[S2.done.length];if(v===need){S2.done.push(v);ckSay(rnd(['Đúng rồi!','Chuẩn luôn!','Tốt lắm!']));ckDraw();if(S2.done.length>=st.seq.length)ckFinish(Math.max(1,3-S2.mist));else ckCtl()}else{S2.mist++;ckSay(`Ơ, chưa đến lượt ${ING[v][0]} đâu! Bây giờ cần ${ING[need][0]}.`)}}
 if(a==='ckHit'){S2.tries++;const ok=S2.needle>=40&&S2.needle<=60;if(ok)S2.hits++;ckSay(ok?rnd(['Chuẩn!','Đẹp lắm!','Tuyệt!']):'Hụt mất rồi, lần sau nhé!');ckDraw();if(S2.tries>=st.n)ckFinish(S2.hits===st.n?3:S2.hits>=Math.ceil(st.n/2)?2:1);else ckCtl()}
}
function ckDraw(){
 const st=ckCtx(),S2=CK.st,b=$('#board');if(!b)return;let s='';
 const W=520,H=300;s+=`<rect width="${W}" height="${H}" rx="18" fill="#fff6e3"/><rect y="200" width="${W}" height="100" rx="0" fill="#f4d9b0"/>`;
 if(st.sc==='basin'){const cl=S2.taps/st.n;s+=`<ellipse cx="260" cy="200" rx="190" ry="60" fill="#c0c7cf"/><ellipse cx="260" cy="192" rx="174" ry="50" fill="#8fd3ef"/>`;for(let i=0;i<5;i++){const x=150+i*55;s+=`<g transform="translate(${x} 188) rotate(${-20+i*10})"><path d="M-34 0Q0 -26 34 0Q0 26 -34 0Z" fill="#3f9b4a"/><path d="M-34 0H34" stroke="#2c7a43" stroke-width="2"/><circle cx="-8" cy="-6" r="5" fill="#7a5a3a" opacity="${(1-cl)*.9}"/><circle cx="12" cy="6" r="4" fill="#7a5a3a" opacity="${(1-cl)*.9}"/></g>`}for(let i=0;i<S2.taps;i++)s+=`<circle cx="${140+((i*67)%240)}" cy="${150-(i%3)*12}" r="${6+i%4}" fill="#fff" opacity=".7"/>`}
 else if(st.sc==='mold'||st.sc==='press'||st.sc==='tie'||st.sc==='fire'){
  if(st.sc==='fire'){const v=S2.v;s+=`<rect x="170" y="70" width="180" height="120" rx="12" fill="#5a5a66"/><rect x="160" y="62" width="200" height="16" rx="6" fill="#77778a"/>${[0,1,2].map(i=>`<path d="M${200+i*60} 70q-14 -${20+v/3} 0 -${40+v/2}q14 ${20+v/3} 0 ${40+v/2}" fill="none" stroke="#fff" stroke-width="5" opacity=".5"/>`).join('')}<rect x="190" y="196" width="140" height="26" fill="#6b3f1d"/>`;const fh=20+v*1.1;for(let i=0;i<5;i++)s+=`<path d="M${200+i*28} 230q-14 -${fh*.6} 0 -${fh}q14 ${fh*.4} 6 ${fh}z" fill="${v>62?'#ff3b1f':'#ff8c1a'}"/><path d="M${204+i*28} 230q-6 -${fh*.4} 0 -${fh*.6}q6 ${fh*.3} 2 ${fh*.6}z" fill="#ffd23f"/>`;s+=`<text x="260" y="40" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="18" fill="${v>62?'#c8102e':v>=44?'#1f8a3b':'#8a5a2b'}">${v>62?'Lửa to quá!':v>=44?'Lửa vừa!':'Lửa còn nhỏ'}</text>`}
  else{s+=`<rect x="160" y="60" width="200" height="170" rx="6" fill="#c98b4b" stroke="#8a5a2b" stroke-width="6"/>`;
   if(st.sc==='mold'){const cols={la:'#3f9b4a',gao:'#fffaf0',do:'#f2c94c',thit:'#f3b2a6'};S2.done.forEach((k,i)=>{s+=`<rect x="172" y="${214-(i+1)*26}" width="176" height="24" rx="4" fill="${cols[k]}" stroke="rgba(0,0,0,.1)"/>${k==='thit'?'<path d="M180 '+(214-(i+1)*26+12)+'H340" stroke="#fff" stroke-width="3"/>':''}`});}
   else{const press=st.sc==='press'?S2.v:100;s+=`<rect x="172" y="${90+press*.3}" width="176" height="${130-press*.3}" rx="6" fill="#3f9b4a"/><path d="M172 ${120+press*.3}H348M172 ${160+press*.15}H348" stroke="#2c7a43" stroke-width="2"/>`;
    if(st.sc==='press')s+=`<rect x="150" y="${40+press*.3}" width="220" height="20" rx="4" fill="#6b3f1d"/><rect x="246" y="10" width="28" height="${30+press*.3}" fill="#8a5a2b"/>`;
    if(st.sc==='tie')[200,240,280,320].slice(0,S2.hits).forEach(x=>s+=`<path d="M${x} 110V230" stroke="#e8d28a" stroke-width="6"/>`);}
  }}
 else if(st.sc==='bowl'){s+=`<ellipse cx="260" cy="150" rx="170" ry="40" fill="#f2f2f5"/><path d="M90 150Q100 250 260 252Q420 250 430 150Z" fill="#ffb3c7"/><ellipse cx="260" cy="150" rx="156" ry="32" fill="#fff0e6"/>`;S2.done.forEach((k,i)=>s+=`<foreignObject x="${150+(i%5)*46}" y="${118+(i>4?16:0)}" width="50" height="50"><div xmlns="http://www.w3.org/1999/xhtml" style="font-size:34px;text-align:center">${ING[k][1][0]==='#'?'🟡':ING[k][1]}</div></foreignObject>`)}
 else if(st.sc==='roll'){for(let i=0;i<6;i++){const done=i<S2.taps;s+=done?`<rect x="${70+i*66}" y="150" width="56" height="26" rx="13" fill="#f4e1b5" stroke="#d6b77a" stroke-width="2"/>`:`<circle cx="${98+i*66}" cy="162" r="28" fill="#fdf4e3" stroke="#e6d4b0" stroke-width="2"/>`}}
 else if(st.sc==='pan'){const g=S2.hits/st.n;s+=`<ellipse cx="260" cy="170" rx="170" ry="52" fill="#3a3a44"/><ellipse cx="260" cy="164" rx="156" ry="42" fill="#55555f"/><rect x="420" y="160" width="100" height="16" rx="8" fill="#6b3f1d"/>`;const isNem=RECIPES[CK.r].id==='nem';const col=g>=1?'#d98a2b':g>0?'#e9b45c':'#f6e2b4';for(let i=0;i<5;i++)s+=isNem?`<rect x="${150+i*44}" y="${150+(i%2)*10}" width="38" height="20" rx="10" fill="${col}"/>`:`<circle cx="${170+i*40}" cy="${160+(i%2)*10}" r="16" fill="${g>=1?'#f5f0e1':g>0?'#fff':'#fff'}" stroke="#ff8fb1" stroke-width="${2+g*4}"/>`}
 else if(st.sc==='coconut'){s+=`<ellipse cx="190" cy="170" rx="80" ry="64" fill="#6b4226"/><ellipse cx="190" cy="160" rx="64" ry="48" fill="#fff"/>`;for(let i=0;i<S2.taps*4;i++)s+=`<path d="M${330+(i*13)%120} ${210-(i%6)*6}q6 -4 12 0" stroke="#fff" stroke-width="3" fill="none"/>`;s+=`<ellipse cx="380" cy="222" rx="80" ry="14" fill="#f2f2f5"/>`}
 if(S2.fin){const n=CK.stars[CK.stars.length-1];s+=`<g transform="translate(260 40)">${[0,1,2].map(i=>`<path transform="translate(${(i-1)*42} 0)" d="M0 -16L5 -5L17 -5L7 2L11 14L0 7L-11 14L-7 2L-17 -5L-5 -5Z" fill="${i<n?'#ffd23f':'#e6d8c2'}" stroke="#c9952a"/>`).join('')}</g>`}
 b.innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${st.title}">${s}</svg>`;
}
function ckResult(){
 const r=RECIPES[CK.r],avg=CK.stars.reduce((a,b)=>a+b,0)/CK.stars.length,m=avg>=2.7?'Vàng':avg>=2?'Bạc':'Đồng';
 S.medals[r.id]=m;S.inv[r.item]=(S.inv[r.item]||0)+1;S.coins+=20;save();hud();if(m!=='Đồng')burst();
 cookShell(`<div class="letscook"><div class="lcbanner">Hoàn thành ${r.n}!</div><div class="lcstage"><div class="sensei">${avSVG(SENSEI)}<div class="bubble">${m==='Vàng'?'Xuất sắc! Cô chấm huy chương Vàng, nấu ngon như cô luôn!':m==='Bạc'?'Giỏi lắm! Huy chương Bạc nhé, tập thêm chút là thành đầu bếp!':'Làm được rồi đó! Huy chương Đồng, lần sau sẽ ngon hơn!'}</div></div>
 <div class="medal m-${m}"><span>${art(r.a,90)}</span><b>Huy chương ${m}</b><small>${CK.stars.map(s=>'★'.repeat(s)+'☆'.repeat(3-s)).join(' · ')}</small></div>
 <p class="note center">“${IT[r.item].n}” đã được thêm vào túi quà, mang đến tặng nhà Nhung nhé! (+20 xu học phí thưởng)</p>
 <div class="row center"><button class="btn gold" data-act="ckMenu">Nấu món khác</button><button class="btn alt" data-act="backStreet">Ra phố</button></div></div></div>`);
}

/* ===================== STUDIO ===================== */
let STU={bg:0};
const BACKS=[['Vườn đào',()=>`<rect width="300" height="380" fill="#ffe3ec"/>${tree('dao',60,380,2.6)}${tree('dao',250,390,2.4)}`],['Mai vàng',()=>`<rect width="300" height="380" fill="#fff3c4"/>${tree('mai',50,380,2.6)}${tree('mai',260,380,2.5)}`],['Pháo hoa',()=>{let s='<rect width="300" height="380" fill="#1c1240"/>';const R=rng(3);for(let k=0;k<4;k++){const x=40+R()*220,y=40+R()*140,c=['#ffd23f','#ff5a7a','#7fdfff','#ff8c42'][k];for(let i=0;i<18;i++){const a=i/18*6.283;s+=`<path d="M${x} ${y}L${(x+Math.cos(a)*36).toFixed(0)} ${(y+Math.sin(a)*36).toFixed(0)}" stroke="${c}" stroke-width="2" stroke-linecap="round"/>`}}return s}],['Câu đối đỏ',()=>`<rect width="300" height="380" fill="#b3101f"/><rect x="18" y="30" width="40" height="300" fill="#d0102e" stroke="#ffd23f" stroke-width="3"/><rect x="242" y="30" width="40" height="300" fill="#d0102e" stroke="#ffd23f" stroke-width="3"/>`+['Xuân','An','Khang'].map((w,i)=>`<text x="38" y="${100+i*80}" text-anchor="middle" font-family="Charm" font-weight="700" font-size="20" fill="#ffe7a3">${w}</text>`).join('')+['Tết','Thịnh','Vượng'].map((w,i)=>`<text x="262" y="${100+i*80}" text-anchor="middle" font-family="Charm" font-weight="700" font-size="20" fill="#ffe7a3">${w}</text>`).join('')+[90,150,210].map(x=>lantern(x,24,2.2)).join('')]];
function photoSVG(){return`<svg viewBox="0 0 300 420" class="photo"><rect width="300" height="420" fill="#fff"/><g transform="translate(0 0)">${BACKS[STU.bg][1]()}</g><svg x="60" y="70" width="180" height="300" viewBox="${VB.full}">${avatar(S.av)}</svg><rect y="380" width="300" height="40" fill="#fff"/><text x="150" y="398" text-anchor="middle" font-family="Charm" font-weight="700" font-size="16" fill="#c8102e">Xuân Đinh Mùi 2027</text><text x="150" y="414" text-anchor="middle" font-family="Baloo 2" font-weight="700" font-size="12" fill="#5a2a1a">${esc(S.name||'Bạn')} · Đảo Xuân</text></svg>`}
function openStudio(){show('studio');stuRender()}
function stuRender(){
 $('#studio').innerHTML=`<div class="svc tealbg">${topHud('<button class="btn sm alt" data-act="backStreet">← Ra phố</button>','Studio Ảnh Tết')}<div class="svcmain"><div class="salon"><div class="tech">${avSVG(PHOTOG)}<div class="bubble">Chọn phông nền đi, mình chụp cho bạn tấm ảnh Tết thật xinh!</div></div><div class="frame" id="frame">${photoSVG()}<div class="flash" id="flash"></div></div></div>
 <div class="svcpanel"><p class="sec">Phông nền</p><div class="grid">${BACKS.map((b,i)=>card(STU.bg===i,`<svg viewBox="0 0 300 380" width="54" height="68">${b[1]()}</svg>`,b[0],`data-act="stuBg" data-v="${i}"`)).join('')}</div><p class="note">Muốn đổi trang phục trước khi chụp? Bấm “Thay đồ” ở ngoài phố.</p><button class="btn gold big" data-act="snap">Chụp ảnh · 15 xu</button></div></div></div>`;
}
function snap(){if(S.coins<15){toast('Bạn chưa đủ 15 xu');return}S.coins-=15;S.inv.anh=(S.inv.anh||0)+1;save();hud();const f=$('#flash');f.classList.add('on');setTimeout(()=>{f.classList.remove('on');openModal(`<h2>Ảnh Tết của bạn!</h2><div class="center">${photoSVG()}</div><p>Ảnh đã được thêm vào túi quà, có thể mang tặng Nhung.</p><button class="btn gold" data-act="closeM">Tuyệt vời</button>`)},350)}

/* ===================== ÔNG ĐỒ ===================== */
function ongdo(){openModal(`<div class="host">${avSVG(ONGDO)}<div class="say">Đầu năm xin chữ lấy may. Cháu muốn xin chữ gì nào?</div></div><div class="chugrid">${CHU.map((c,i)=>`<button class="chu" data-act="xinchu" data-v="${i}"><b>${c[0]}</b><small>${c[1]}</small></button>`).join('')}</div><button class="btn alt" data-act="closeM">Để sau</button>`)}
function xinchu(i){const c=CHU[i];S.inv.chu=(S.inv.chu||0)+1;save();hud();openModal(`<div class="scrollwrap"><div class="scroll"><span>${c[0]}</span></div></div><p class="center"><b>Chữ “${c[0]}”</b>: ${c[1]}.</p><p class="center note">Ông đồ tặng cháu bức chữ này. Đã thêm vào túi quà!</p><div class="row center"><button class="btn gold" data-act="closeM">Cảm ơn ông!</button></div>`)}

/* ===================== ISO ROOM ENGINE ===================== */
const NG=8,WHT=170;
const gp=(i,j)=>[450+(i-j)*48,150+(i+j)*24];
const gc=(i,j)=>gp(i+.5,j+.5);
function boxAt(cx,cy,a,b,h,top,fi,fj,z=0){const q=(i,j,e=0)=>[cx+(i-j)*48,cy+(i+j)*24-z-e],i1=a/2,i0=-i1,j1=b/2,j0=-j1;
 return`<polygon points="${poly([q(i1,j0),q(i1,j1),q(i1,j1,h),q(i1,j0,h)])}" fill="${fi}"/><polygon points="${poly([q(i0,j1),q(i1,j1),q(i1,j1,h),q(i0,j1,h)])}" fill="${fj}"/><polygon points="${poly([q(i0,j0,h),q(i1,j0,h),q(i1,j1,h),q(i0,j1,h)])}" fill="${top}"/>`}
const WALLS=[{n:'Đỏ hoa mai',c:'#d93a3a',dot:'#ffd23f'},{n:'Hồng đào',c:'#ffc7d6',dot:'#ffffff'},{n:'Vàng kem',c:'#ffe9a8',dot:'#f2a65a'},{n:'Xanh ngọc',c:'#9fe3d5',dot:'#ffffff'}];
const FLOORS=[{n:'Sàn gỗ',a:'#dca56a',b:'#c9915a'},{n:'Gạch hoa',a:'#fff1d0',b:'#eab9a2'},{n:'Gạch đỏ',a:'#e25d4a',b:'#cb4a3c'}];
function roomBase(wi,fi,uid){
 const W=WALLS[wi]||WALLS[0],F=FLOORS[fi]||FLOORS[0],T=gp(0,0),L=gp(0,NG),Rr=gp(NG,0),C=gp(NG,NG),u=p=>[p[0],p[1]-WHT];
 let s=`<defs><pattern id="wp${uid}" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r="2.4" fill="${W.dot}" opacity=".85"/><circle cx="20" cy="20" r="2.4" fill="${W.dot}" opacity=".85"/></pattern></defs>`;
 s+=`<polygon points="${poly([T,L,u(L),u(T)])}" fill="${W.c}"/><polygon points="${poly([T,L,u(L),u(T)])}" fill="url(#wp${uid})"/><polygon points="${poly([T,L,u(L),u(T)])}" fill="rgba(0,0,0,.1)"/><polygon points="${poly([T,Rr,u(Rr),u(T)])}" fill="${W.c}"/><polygon points="${poly([T,Rr,u(Rr),u(T)])}" fill="url(#wp${uid})"/>`;
 s+=`<path d="M${u(L)[0]} ${u(L)[1]}L${u(T)[0]} ${u(T)[1]}L${u(Rr)[0]} ${u(Rr)[1]}" fill="none" stroke="#ffd23f" stroke-width="5"/><polygon points="${poly([T,L,[L[0],L[1]-12],[T[0],T[1]-12]])}" fill="rgba(0,0,0,.2)"/><polygon points="${poly([T,Rr,[Rr[0],Rr[1]-12],[T[0],T[1]-12]])}" fill="rgba(0,0,0,.13)"/>`;
 for(let i=0;i<NG;i++)for(let j=0;j<NG;j++)s+=`<polygon points="${poly([gp(i,j),gp(i+1,j),gp(i+1,j+1),gp(i,j+1)])}" fill="${(F.n==='Sàn gỗ'?i%2:(i+j)%2)?F.b:F.a}" stroke="rgba(0,0,0,.08)"/>`;
 s+=`<path d="M${L[0]} ${L[1]}L${C[0]} ${C[1]}L${Rr[0]} ${Rr[1]}" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="3"/>`;
 return s;
}
const dia=t=>`<polygon points="0,-36 36,0 0,36 -36,0" fill="#c1121f" stroke="#ffd23f" stroke-width="3"/><polygon points="0,-28 28,0 0,28 -28,0" fill="none" stroke="#ffd23f" stroke-width="1" opacity=".8"/><text y="7" text-anchor="middle" font-family="Charm,serif" font-weight="700" font-size="22" fill="#ffe27a">${t}</text>`;
const strip=(x,w)=>`<rect x="${x-13}" y="-52" width="26" height="104" rx="2" fill="#c1121f" stroke="#ffd23f" stroke-width="2"/>`+w.map((t,i)=>`<text x="${x}" y="${-30+i*24}" text-anchor="middle" font-family="Charm,serif" font-weight="700" font-size="13" fill="#ffe27a">${t}</text>`).join('');
const lanS=(x,y)=>`<path d="M${x} -85V${y-12}" stroke="#7a3b1d" stroke-width="1.5"/><ellipse cx="${x}" cy="${y}" rx="10" ry="12" fill="#d62828"/><rect x="${x-6}" y="${y-14}" width="12" height="3" fill="#ffd23f"/><rect x="${x-6}" y="${y+11}" width="12" height="3" fill="#ffd23f"/><path d="M${x} ${y+14}v8" stroke="#ffd23f" stroke-width="1.4"/>`;
const WL={
 phuc:{n:'Chữ Phúc',g:()=>dia('Phúc')},loc:{n:'Chữ Lộc',g:()=>dia('Lộc')},xuan:{n:'Chữ Xuân',g:()=>dia('Xuân')},tho:{n:'Chữ Thọ',g:()=>dia('Thọ')},
 doi:{n:'Câu đối',g:()=>strip(-22,['Năm','mới','an','khang'])+strip(22,['Tết','đến','phát','tài'])},
 thuphap:{n:'Thư pháp',g:()=>`<rect x="-66" y="-26" width="132" height="52" fill="#fff3d0" stroke="#8d5a2b" stroke-width="2"/><rect x="-70" y="-30" width="8" height="60" rx="3" fill="#8d5a2b"/><rect x="62" y="-30" width="8" height="60" rx="3" fill="#8d5a2b"/><text y="7" text-anchor="middle" font-family="Charm,serif" font-weight="700" font-size="19" fill="#b3202e">Vạn sự như ý</text>`},
 tranh:{n:'Tranh Đông Hồ',g:()=>`<rect x="-36" y="-28" width="72" height="56" fill="#7a4a21"/><rect x="-31" y="-23" width="62" height="46" fill="#fff0c8"/><ellipse cx="-6" cy="6" rx="16" ry="10" fill="#d9381e"/><circle cx="10" cy="-6" r="7" fill="#d9381e"/><path d="M8 -13l3 -5l3 5z" fill="#ffc83d"/><path d="M17 -5l7 3l-7 2z" fill="#ff9f1c"/><circle cx="-20" cy="14" r="4" fill="#ffc83d"/><circle cx="-12" cy="17" r="3.5" fill="#ffc83d"/>`},
 den3:{n:'Dây đèn lồng',g:()=>lanS(-34,-48)+lanS(0,-30)+lanS(34,-44)},
 lixi:{n:'Cành lì xì',g:()=>`<path d="M-50 -66Q0 -78 52 -60" stroke="#6d4224" stroke-width="4" fill="none"/>`+[-36,-12,14,38].map((x,i)=>`<path d="M${x} -68V${-40+i%2*10}" stroke="#d62839" stroke-width="1.5"/><rect x="${x-8}" y="${-40+i%2*10}" width="16" height="24" rx="2" fill="#d62839" stroke="#ffd23f" stroke-width="1.2"/><circle cx="${x}" cy="${-28+i%2*10}" r="3.5" fill="#ffd23f"/>`).join('')},
 cuaso:{n:'Cửa sổ',g:()=>`<rect x="-28" y="-38" width="56" height="76" fill="#bfe9ff" stroke="#fff" stroke-width="6"/><path d="M0 -38V38M-28 0H28" stroke="#fff" stroke-width="3"/><path d="M-34 -42Q-20 0 -34 42H-18Q-24 0 -18 -42Z" fill="#ff9ebb"/><path d="M34 -42Q20 0 34 42H18Q24 0 18 -42Z" fill="#ff9ebb"/>`}
};
function wallItem(k,w,t){const x=450+(w==='L'?-t:t)*48,y=150+t*24-85;return`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) skewY(${w==='L'?-26.565:26.565})">${WL[k].g()}</g>`}
const woodBox=(x,y,a,b,h)=>boxAt(x,y,a,b,h,'#c68642','#a9693a','#8c5530');
const FL={
 dao:{n:'Cây đào',g:(x,y)=>tree('dao',x,y+10,.85)},mai:{n:'Cây mai',g:(x,y)=>tree('mai',x,y+10,.85)},quat:{n:'Chậu quất',g:(x,y)=>quat(x,y+10,1.1)},tung:{n:'Cây tùng',g:(x,y)=>tung(x,y+10,1.1)},cuc:{n:'Chậu cúc',g:(x,y)=>cuc(x,y+10,1.1)},truc:{n:'Trúc may mắn',g:(x,y)=>truc(x,y+10,1)},
 ngu:{n:'Mâm ngũ quả',g:(x,y)=>boxAt(x,y,.4,.4,26,'#a76a2f','#8a5624','#6f4419')+svgAt('nguqua',x,y-48,46)},
 banh:{n:'Bánh chưng',g:(x,y)=>`<ellipse cx="${x}" cy="${y+8}" rx="26" ry="8" fill="rgba(0,0,0,.18)"/>`+svgAt('banhchung',x-8,y-4,38)+svgAt('banhchung',x+8,y-20,32)},
 denl:{n:'Đèn lồng đứng',g:(x,y)=>`<ellipse cx="${x}" cy="${y+8}" rx="14" ry="5" fill="rgba(0,0,0,.2)"/><rect x="${x-2}" y="${y-70}" width="4" height="78" fill="#6b3f1d"/>`+lantern(x,y-82,1.6)},
 de:{n:'Dê Đinh Mùi',g:(x,y)=>`<ellipse cx="${x}" cy="${y+8}" rx="18" ry="6" fill="rgba(0,0,0,.18)"/><text x="${x}" y="${y+6}" text-anchor="middle" font-size="46">🐐</text>`},
 tham:{n:'Thảm đỏ',z:-1,g:(x,y)=>boxAt(x,y,.98,.98,2,'#c1121f','#8f0d17','#740b12')+boxAt(x,y,.72,.72,.6,'#ffd23f','#ffd23f','#ffd23f',2)+boxAt(x,y,.52,.52,.6,'#c1121f','#c1121f','#c1121f',2.6)},
 sofa:{n:'Ghế sofa',g:(x,y)=>`<ellipse cx="${x}" cy="${y+8}" rx="26" ry="8" fill="rgba(0,0,0,.18)"/><text x="${x}" y="${y+8}" text-anchor="middle" font-size="52">🛋️</text>`},
 giuong:{n:'Giường',g:(x,y)=>`<ellipse cx="${x}" cy="${y+8}" rx="28" ry="9" fill="rgba(0,0,0,.18)"/><text x="${x}" y="${y+8}" text-anchor="middle" font-size="52">🛏️</text>`},
 ban:{n:'Bàn trà',g:(x,y)=>woodBox(x,y,.9,.9,28)+`<text x="${x}" y="${y-30}" text-anchor="middle" font-size="20">🍵</text>`},
 ghe:{n:'Ghế đẩu',g:(x,y)=>woodBox(x,y,.55,.55,18)},
 tu:{n:'Tủ sách',g:(x,y)=>woodBox(x,y,.8,.6,76)+`<text x="${x}" y="${y-70}" text-anchor="middle" font-size="22">📚</text>`}
};
const DCAT=[['Cây & hoa',['dao','mai','quat','tung','cuc','truc']],['Đồ Tết',['ngu','banh','denl','de','tham']],['Nội thất',['sofa','giuong','ban','ghe','tu']],['Tường',['phuc','loc','xuan','tho','doi','thuphap','tranh','den3','lixi','cuaso']]];
const isWall=k=>!!WL[k];
function roomItems(list){return list.map(it=>{if(it.w)return{d:-2,s:wallItem(it.k,it.w,it.t)};const[c0,c1]=gc(it.i,it.j);return{d:FL[it.k].z!==undefined?-1:it.i+it.j,s:FL[it.k].g(c0,c1)}})}
const drawArr=arr=>arr.sort((a,b)=>a.d-b.d).map(o=>o.s).join('');

/* ===================== NHUNG HOUSE ===================== */
let houseT=0;
const GUESTS=[
 {id:'ba',av:{skin:1,hs:1,hc:5,eye:1,ec:0,bl:0,lp:0,sh:0,st:0,of:'baba_nau',ac:['vong']},i:1.4,j:4.4,say:['Bánh chưng năm nay dẻo quá!','Chúc cả nhà năm mới bình an nhé!']},
 {id:'mai',av:VILL[0],i:3.4,j:2.2,say:['Cây đào nhà Nhung đẹp ghê!','Mai đi chùa đầu năm không nè?']},
 {id:'bin',av:VILL[1],i:5.8,j:3.6,say:['Em muốn nhận lì xì!','Pháo hoa đêm giao thừa nè!']},
 {id:'me',av:{skin:1,hs:1,hc:1,eye:0,ec:0,bl:1,lp:4,sh:1,st:1,of:'dai_vang',ac:['vong','khan']},i:3.2,j:5.9,say:['Mời cả nhà ăn cơm Tết!','Gói bánh chưng cả đêm mới xong đó!']},
 {id:'nhung',av:NHUNG,i:4.5,j:6.3,say:['Cảm ơn mọi người đã đến!','Mời bạn ngồi chơi, ăn Tết cùng nhà mình nhé!']}
];
function avAt(av,i,j,id){const[x,y]=gp(i,j);return`<svg x="${(x-31).toFixed(1)}" y="${(y-90).toFixed(1)}" width="62" height="95" viewBox="${VB.full}"><ellipse cx="100" cy="302" rx="48" ry="9" fill="rgba(0,0,0,.18)"/>${avatar(av)}</svg>`+(id?`<g id="b_${id}" class="bub" style="display:none" transform="translate(${x.toFixed(1)} ${(y-96).toFixed(1)})"><rect x="-40" y="-24" width="80" height="24" rx="8"/><path d="M-5 0l5 7l5 -7z" fill="#fff" stroke="#8f1220" stroke-width="2"/><rect x="-6" y="-2" width="12" height="3" fill="#fff" stroke="none"/><text y="-8"></text></g>`:'')}
function houseScene(){
 const arr=[];
 const rug=`<polygon points="${poly([gp(1,2),gp(7,2),gp(7,7),gp(1,7)])}" fill="#b3202e" opacity=".92"/><polygon points="${poly([gp(1.25,2.25),gp(6.75,2.25),gp(6.75,6.75),gp(1.25,6.75)])}" fill="none" stroke="#ffd23f" stroke-width="3"/>`;
 const tc=gp(3.5,4),T=34;
 let tb=boxAt(tc[0],tc[1],3,2,T,'#c1121f','#a50f1b','#860b16')+`<polygon points="${poly([[gp(2.3,3.8)[0],gp(2.3,3.8)[1]-T],[gp(4.7,3.8)[0],gp(4.7,3.8)[1]-T],[gp(4.7,4.2)[0],gp(4.7,4.2)[1]-T],[gp(2.3,4.2)[0],gp(2.3,4.2)[1]-T]])}" fill="#ffd23f" opacity=".85"/>`;
 [[2.55,3.35,'#banhchung'],[3.5,3.3,'🍲'],[4.45,3.35,'🍗'],[2.55,4.65,'🥟'],[3.5,4.7,'🍚'],[4.45,4.65,'🥬'],[3.05,4.0,'#nguqua'],[4.0,4.0,'🥩']].forEach(d=>{const p=gp(d[0],d[1]),y=p[1]-T;tb+=`<ellipse cx="${p[0].toFixed(1)}" cy="${(y+1).toFixed(1)}" rx="19" ry="9" fill="#fff" stroke="#e8cfa8"/>`;tb+=d[2][0]==='#'?svgAt(d[2].slice(1),p[0],y-9,28):`<text x="${p[0].toFixed(1)}" y="${(y+1).toFixed(1)}" text-anchor="middle" font-size="22">${d[2]}</text>`});
 arr.push({d:8.7,s:tb});
 GUESTS.forEach(g=>arr.push({d:g.i+g.j,s:avAt(g.av,g.i,g.j,g.id)}));
 arr.push({d:12.1,s:avAt(S.av,6.3,5.8,null)});
 arr.push({d:2,s:tree('dao',...gp(1.2,1.2),1.25)});arr.push({d:7,s:tree('mai',...gp(6.2,.9),1.1)});
 arr.push({d:8,s:quat(...gp(7.2,3),1.2)});arr.push({d:8,s:quat(...gp(.9,7),1.2)});
 let gifts='';(S.given||[]).slice(-6).forEach((k,i)=>{const p=gp(1.7+i*.35,6.6-i*.25);gifts+=`<text x="${p[0].toFixed(1)}" y="${p[1].toFixed(1)}" text-anchor="middle" font-size="24">🎁</text>`});if(gifts)arr.push({d:9,s:gifts});
 [{k:'doi',w:'L',t:1.9},{k:'thuphap',w:'L',t:4.8},{k:'cuaso',w:'L',t:7.2},{k:'xuan',w:'R',t:1.4},{k:'tranh',w:'R',t:3.5},{k:'phuc',w:'R',t:5.4},{k:'den3',w:'R',t:7.1}].forEach(w=>arr.push({d:-2,s:wallItem(w.k,w.w,w.t)}));
 let lan='';[1,3,5,7].forEach(t=>{const L=gp(0,t),Rr=gp(t,0);lan+=lantern(L[0],L[1]-WHT+4,1)+lantern(Rr[0],Rr[1]-WHT+4,1)});
 return roomBase(0,0,'h')+rug+drawArr(arr)+lan;
}
function openHouse(){
 show('house');
 $('#house').innerHTML=`<div class="roomwrap">${topHud('<button class="btn sm alt" data-act="backStreet">← Ra ngõ</button>','Nhà Nhung · Mâm cỗ Tết')}
 <div class="roomsvg"><svg viewBox="0 -40 900 620" role="img" aria-label="Căn phòng nhà Nhung với bàn tiệc Tết, cây đào, chữ thư pháp và các vị khách">${houseScene()}</svg></div>
 <div class="roombar"><button class="btn gold big" data-act="giveStart">Tặng quà & chúc Tết</button>${S.last!==null?`<span class="chip">Lượt gần nhất: ${S.last}/5</span>`:''}</div></div>`;
 const sayB=()=>{if(cur!=='house')return;$$('.bub').forEach(b=>b.style.display='none');const g=rnd(GUESTS),t=rnd(g.say),b=$('#b_'+g.id);if(!b)return;b.querySelector('text').textContent=t;const w=Math.max(70,t.length*6.3+16),r=b.querySelector('rect');r.setAttribute('x',-w/2);r.setAttribute('width',w);b.style.display=''};
 sayB();houseT=setInterval(sayB,2800);
}

/* ===================== QUIZ ===================== */
let QZ=null;
const hostBox=t=>`<div class="host">${avSVG(NHUNG)}<div class="say">${t}</div></div>`;
function giveStart(){
 const ks=Object.keys(S.inv).filter(k=>S.inv[k]>0);
 if(!ks.length){openModal(`${hostBox('Bạn đến tay không à? Ra Phố Xuân mua quà, tự nấu một món ở Lớp Nấu Cỗ, hoặc xin chữ ông đồ ngoài ngõ rồi quay lại nhé!')}<button class="btn" data-act="closeM">Để mình đi chuẩn bị quà</button>`);return}
 openModal(`${hostBox('Chào '+esc(S.name||'bạn')+'! Bạn mang quà gì đến chúc Tết nhà Nhung vậy?')}<div class="gifts">${ks.map(k=>`<button class="gift" data-act="gift" data-v="${k}"><div class="ico">${art(IT[k].a,44)}</div>${IT[k].n} (x${S.inv[k]})</button>`).join('')}</div><button class="btn alt" data-act="closeM">Để sau</button>`);
}
const GREET=['Chúc Nhung năm mới vạn sự như ý!','An khang thịnh vượng, tiền vô như nước!','Sức khỏe dồi dào, mọi điều ước đều thành sự thật!'];
function greetStep(k){QZ={gift:k,i:0,score:0};openModal(`${hostBox('Ôi, '+IT[k].n+' hả? Cảm ơn bạn nhiều! Giờ bạn chúc Tết Nhung đi nào.')}<div class="ans one">${GREET.map((g,i)=>`<button class="a" data-act="greet" data-v="${i}"><b>${i+1}</b>${g}</button>`).join('')}</div>`)}
function startQuiz(){S.inv[QZ.gift]--;if(S.inv[QZ.gift]<=0)delete S.inv[QZ.gift];S.given=(S.given||[]).concat([QZ.gift]);save();hud();openModal(`${hostBox('Cảm ơn lời chúc! Trước khi vào tiệc, thử xem bạn hiểu Nhung đến đâu nhé: 5 câu thôi!')}<button class="btn gold" data-act="q0">Bắt đầu quiz</button>`)}
function qStart(){const q=QUIZ[QZ.i],ord=q.o.map((t,i)=>i);for(let i=ord.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[ord[i],ord[j]]=[ord[j],ord[i]]}QZ.ord=ord;QZ.done=false;QZ.off=[];QZ.hint=false;QZ.pick=-1;qRender()}
function qRender(){
 const q=QUIZ[QZ.i];
 const opts=QZ.ord.map((oi,pos)=>{let c='a';if(QZ.done){if(oi===q.a)c+=' ok';else if(oi===QZ.pick)c+=' bad'}else if(QZ.off.includes(oi))c+=' off';return`<button class="${c}" data-act="ans" data-v="${oi}" ${QZ.done||QZ.off.includes(oi)?'disabled':''}><b>${'ABCD'[pos]}</b>${q.o[oi]}</button>`}).join('');
 let fb='';if(QZ.done)fb=QZ.pick===q.a?`<div class="fb">Chính xác! ${q.ex}</div>`:`<div class="fb">Tiếc quá! Đáp án đúng là <b>${q.o[q.a]}</b>. ${q.ex}</div>`;
 openModal(`<div class="dots">${QUIZ.map((_,i)=>`<i class="${i<QZ.i?'d':i===QZ.i?'c':''}"></i>`).join('')}</div><div class="host">${avSVG(NHUNG)}<div class="say"><b>Câu ${QZ.i+1}/5</b><div class="q">${q.q}</div></div></div><div class="ans">${opts}</div>${QZ.hint?`<div class="hint">Gợi ý: ${q.h}</div>`:''}${fb}<div class="row">${QZ.done?`<button class="btn gold" data-act="next">${QZ.i<4?'Câu tiếp theo →':'Xem kết quả'}</button>`:`<button class="btn alt" data-act="hint" ${QZ.hint?'disabled':''}>Phân vân? Xem gợi ý</button>`}</div>`);
}
function answer(oi){const q=QUIZ[QZ.i];QZ.pick=oi;QZ.done=true;if(oi===q.a)QZ.score++;qRender()}
function hint(){const q=QUIZ[QZ.i];QZ.hint=true;const wrong=q.o.map((_,i)=>i).filter(i=>i!==q.a&&!QZ.off.includes(i));QZ.off.push(rnd(wrong));qRender()}
function nextQ(){QZ.i++;if(QZ.i<5)qStart();else result()}
function result(){
 const sc=QZ.score,gain=30+20*sc;S.coins+=gain;S.last=sc;save();hud();
 const msg=sc===5?'Bạn đúng là tri kỷ của Nhung!':sc>=3?'Hiểu Nhung khá rồi đó, ăn thêm miếng bánh chưng nữa nào!':'Cần ăn Tết với Nhung nhiều hơn để hiểu Nhung nha!';
 if(sc>=3)burst();
 openModal(`${hostBox(msg)}<h2>Kết quả: ${sc}/5</h2><p>Nhung lì xì cho bạn <b><i class="coin"></i>${gain} xu</b>. Dùng xu để mua thêm quà ở Phố Xuân nhé!</p><div class="row"><button class="btn gold" data-act="giveStart">Chúc Tết thêm lượt nữa</button><button class="btn alt" data-act="closeM">Vào tiệc ăn Tết</button></div>`);
 if(cur==='house'){const s=$('#house .roomsvg svg');if(s)s.innerHTML=houseScene()}
}

/* ===================== DECOR ===================== */
function presetDecor(){return{wall:0,floor:0,items:[{k:'tham',i:3,j:3},{k:'tham',i:4,j:3},{k:'tham',i:3,j:4},{k:'tham',i:4,j:4},{k:'dao',i:0,j:0},{k:'mai',i:7,j:0},{k:'quat',i:0,j:7},{k:'ngu',i:4,j:3},{k:'banh',i:3,j:4},{k:'ghe',i:2,j:4},{k:'denl',i:7,j:7},{k:'doi',w:'L',t:2},{k:'thuphap',w:'L',t:5},{k:'xuan',w:'R',t:2},{k:'den3',w:'R',t:5.5}]}}
let dSel=null,dTab=0,dErase=false;
function openDecor(){if(!S.decor)S.decor=presetDecor();show('decor');renderDecor()}
function decorSVG(){
 const D=S.decor;let s=roomBase(D.wall,D.floor,'d')+drawArr(roomItems(D.items));
 s+=`<polygon class="wallhit" data-w="L" points="${poly([gp(0,0),gp(0,NG),[gp(0,NG)[0],gp(0,NG)[1]-WHT],[gp(0,0)[0],gp(0,0)[1]-WHT]])}"/><polygon class="wallhit" data-w="R" points="${poly([gp(0,0),gp(NG,0),[gp(NG,0)[0],gp(NG,0)[1]-WHT],[gp(0,0)[0],gp(0,0)[1]-WHT]])}"/>`;
 for(let i=0;i<NG;i++)for(let j=0;j<NG;j++)s+=`<polygon class="cell" data-c="${i},${j}" points="${poly([gp(i,j),gp(i+1,j),gp(i+1,j+1),gp(i,j+1)])}"/>`;
 return s;
}
function renderDecor(){
 const D=S.decor,cat=DCAT[dTab];
 $('#decor').innerHTML=`<div class="roomwrap">${topHud('<button class="btn sm alt" data-act="backStreet">← Ra ngõ</button>',`Nhà của ${esc(S.name||'bạn')} · Trang trí Tết`)}
 <div class="dlayout"><div class="roomsvg"><svg id="dsvg" viewBox="0 -40 900 620" role="img" aria-label="Căn phòng để trang trí. Chạm vào ô sàn hoặc tường để đặt đồ.">${decorSVG()}</svg></div>
 <div class="dpanel"><div class="tabs">${DCAT.map((c,i)=>`<button class="tab sm ${i===dTab?'on':''}" data-act="dtab" data-v="${i}">${c[0]}</button>`).join('')}</div>
 <div class="grid">${cat[1].map(k=>{const w=isWall(k),n=w?WL[k].n:FL[k].n;return card(dSel===k&&!dErase,`<svg viewBox="${w?'-62 -90 124 124':'-52 -104 104 124'}" width="60" height="60">${w?WL[k].g():FL[k].g(0,0)}</svg>`,n,`data-act="dsel" data-v="${k}"`)}).join('')}</div>
 <p class="sec">Màu tường</p><div class="row">${WALLS.map((w,i)=>`<button class="sw ${D.wall===i?'on':''}" style="background:${w.c}" data-act="dwall" data-v="${i}" aria-label="${w.n}" title="${w.n}"></button>`).join('')}</div>
 <p class="sec">Sàn nhà</p><div class="row">${FLOORS.map((f,i)=>`<button class="tab sm ${D.floor===i?'on':''}" data-act="dfloor" data-v="${i}">${f.n}</button>`).join('')}</div>
 <div class="row"><button class="btn sm ${dErase?'gold':'alt'}" data-act="derase" aria-pressed="${dErase}">${dErase?'Đang xóa':'Chế độ xóa'}</button><button class="btn sm alt" data-act="dpreset">Mẫu Tết</button><button class="btn sm alt" data-act="dclear">Dọn trống</button></div>
 <p class="note">${dErase?'Chạm vào món đồ trên sàn hoặc tường để xóa.':dSel?(isWall(dSel)?'Chạm vào tường để treo.':'Chạm vào ô sàn để đặt.'):'Chọn một món ở trên, rồi chạm vào phòng để đặt.'}</p></div></div></div>`;
}
$('#decor').addEventListener('click',e=>{
 const svg=e.target.closest('#dsvg');if(!svg)return;const D=S.decor;
 const c=e.target.closest('[data-c]'),w=e.target.closest('[data-w]');
 if(c){const[i,j]=c.dataset.c.split(',').map(Number);
  if(dErase){const x=D.items.findIndex(it=>!it.w&&it.i===i&&it.j===j);if(x>=0)D.items.splice(x,1)}
  else if(dSel&&!isWall(dSel)){const rugNew=FL[dSel].z!==undefined;D.items=D.items.filter(it=>it.w||!(it.i===i&&it.j===j&&((FL[it.k].z!==undefined)===rugNew)));D.items.push({k:dSel,i,j})}
  else toast(dSel?'Món này treo trên tường nhé':'Hãy chọn một món đồ trước');
 }else if(w){const pt=svg.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const p=pt.matrixTransform(svg.getScreenCTM().inverse()),side=w.dataset.w,t=Math.max(.8,Math.min(7.2,Math.round(((side==='L'?450-p.x:p.x-450)/48)*2)/2));
  if(dErase){let b=-1,bd=1.3;D.items.forEach((it,x)=>{if(it.w===side&&Math.abs(it.t-t)<bd){bd=Math.abs(it.t-t);b=x}});if(b>=0)D.items.splice(b,1)}
  else if(dSel&&isWall(dSel)){D.items=D.items.filter(it=>!(it.w===side&&Math.abs(it.t-t)<1.4));D.items.push({k:dSel,w:side,t})}
  else toast(dSel?'Món này đặt trên sàn nhé':'Hãy chọn một món đồ trước');
 }
 save();$('#dsvg').innerHTML=decorSVG();
});

/* ===================== BAG ===================== */
function bagModal(){
 const ks=Object.keys(S.inv).filter(k=>S.inv[k]>0);
 openModal(`<h2>Túi quà của bạn</h2>${ks.length?`<div class="gifts">${ks.map(k=>`<div class="gift"><div class="ico">${art(IT[k].a,44)}</div>${IT[k].n}<br>x${S.inv[k]}</div>`).join('')}</div>`:'<p>Túi còn trống. Ghé các cửa hàng ở Phố Xuân, Lớp Nấu Cỗ hoặc ông đồ để có quà nhé!</p>'}${S.owned.length?`<p class="sec">Tủ đồ đã mua</p><div class="gifts">${S.owned.map(w=>`<div class="gift"><div class="ico">${art(w,44)}</div>${w.startsWith('of:')?OUTFIT[w.slice(3)].n:ACC[w.slice(3)]}</div>`).join('')}</div>`:''}<p>Mang quà đến nhà Nhung (cuối Ngõ Mai Đào) để chúc Tết nhé.</p><button class="btn" data-act="closeM">Đóng</button>`);
}

/* ===================== ACTIONS ===================== */
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]');if(!b||b.disabled)return;const a=b.dataset.act,v=b.dataset.v;
 switch(a){
  case'set':S.av[b.dataset.k]=+v;save();renderCreator();break;
  case'setS':S.av[b.dataset.k]=v;save();renderCreator();break;
  case'tog':{const l=S.av.ac,i=l.indexOf(v);i>=0?l.splice(i,1):l.push(v);save();renderCreator();break}
  case'crtab':crTab=v;renderCreator();break;
  case'rand':{const A=S.av,r=n=>Math.floor(Math.random()*n);A.skin=r(4);A.hs=r(5);A.hc=r(5);A.eye=r(4);A.ec=r(5);A.bl=r(4);A.lp=r(6);A.sh=r(5);A.st=r(5);A.of=rnd(BASE_OUT.concat(S.owned.filter(x=>x.startsWith('of:')).map(x=>x.slice(3))));A.ac=BASE_ACC.filter(()=>Math.random()<.25);save();renderCreator();break}
  case'enter':{if(!S.name){$('#crName').focus();toast('Hãy đặt tên cho nhân vật nhé');break}const first=!S.started;S.started=true;save();if(RET.back&&S.started&&!first){const r=RET.back;RET.back=null;r()}else openMap();if(first)toast('Chào '+S.name+'! Chạm vào Phố Xuân để mua sắm, hoặc Nhà Nhung để chúc Tết.');break}
  case'outfit':{const from=cur;RET.back=from==='street'?()=>openStreet(RET.sid,RET.id):from==='town'?openMap:null;show('creator');renderCreator();break}
  case'map':openMap();break;
  case'bag':bagModal();break;
  case'closeM':closeModal();break;
  case'interact':if(nearDoor)mapEnter(nearDoor);break;
  case'stEnter':if(stNear)openPlace(stNear);break;
  case'goto':stGoto(v);if(innerWidth<800)$('#dir').classList.remove('open');break;
  case'dirT':$('#dir').classList.toggle('open');break;
  case'backStreet':backStreet();break;
  case'pick':if(cur==='shop')pick(v);break;
  case'unpick':SH.cart.splice(+v,1);drawMe2();drawCart();break;
  case'try':tryOn(v);break;
  case'untry':SH.tryAv=null;drawMe2();drawCart();break;
  case'pay':pay();break;
  case'wearNow':v.split(',').forEach(k=>{const w=IT[k].w;if(w.startsWith('of:'))S.av.of=w.slice(3);else if(!S.av.ac.includes(w.slice(3)))S.av.ac.push(w.slice(3))});SH.tryAv=null;save();hud();closeModal();drawMe2();drawCart();toast('Đã thay đồ mới!');break;
  case'nailC':NL.c=+v;if(!NL.busy){NL.painted=5;$('#handwrap').innerHTML=handSVG()}nailPanel();break;
  case'nailP':NL.p=+v;if(!NL.busy){NL.painted=5;$('#handwrap').innerHTML=handSVG()}nailPanel();break;
  case'nailGo':nailGo();break;
  case'nailOff':S.av.nail=null;save();NL.painted=0;$('#handwrap').innerHTML=handSVG();nailPanel();break;
  case'ckPrev':CK.r=(CK.r+RECIPES.length-1)%RECIPES.length;cookSelect();break;
  case'ckNext':CK.r=(CK.r+1)%RECIPES.length;cookSelect();break;
  case'ckPick':CK.r=+v;cookSelect();break;
  case'ckStart':CK.step=0;CK.stars=[];ckStep();break;
  case'ckTap':case'ckIng':case'ckHit':ckAct(a,v);break;
  case'ckNextStep':CK.step++;if(CK.step<RECIPES[CK.r].steps.length)ckStep();else ckResult();break;
  case'ckMenu':cookSelect();break;
  case'stuBg':STU.bg=+v;stuRender();break;
  case'snap':snap();break;
  case'xinchu':xinchu(+v);break;
  case'giveStart':giveStart();break;
  case'gift':greetStep(v);break;
  case'greet':startQuiz();break;
  case'q0':qStart();break;
  case'ans':answer(+v);break;
  case'hint':hint();break;
  case'next':nextQ();break;
  case'dtab':dTab=+v;renderDecor();break;
  case'dsel':dSel=v;dErase=false;renderDecor();break;
  case'dwall':S.decor.wall=+v;save();renderDecor();break;
  case'dfloor':S.decor.floor=+v;save();renderDecor();break;
  case'derase':dErase=!dErase;renderDecor();break;
  case'dpreset':S.decor=presetDecor();save();renderDecor();break;
  case'dclear':S.decor.items=[];save();renderDecor();break;
 }
});
$('#modal').addEventListener('click',e=>{if(e.target.id==='modal')closeModal()});

/* boot */
buildTown();buildGrid();renderCreator();hud();
