/* Sơ đồ niêm luật tương tác. Thanh tính theo dấu của âm Hán Việt: ngang, huyền là bằng. */
window.LUAT=(()=>{
const P=[
{id:'thuhung',t:'Thu hứng (bài 1), Đỗ Phủ',L:['Ngọc lộ điêu thương phong thụ lâm','Vu Sơn Vu Giáp khí tiêu sâm','Giang gian ba lãng kiêm thiên dũng','Tái thượng phong vân tiếp địa âm','Tùng cúc lưỡng khai tha nhật lệ','Cô chu nhất hệ cố viên tâm','Hàn y xứ xứ thôi đao xích','Bạch Đế thành cao cấp mộ châm'],d:{2:[2,2,1,2],4:[2,2,3]},n:'Bài mẫu của đề cương (tr. 8): đúng niêm, đúng luật ở cả tám câu.'},
{id:'dangcao',t:'Đăng cao, Đỗ Phủ',g:'1.5.46',L:['Phong cấp thiên cao viên khiếu ai','Chử thanh sa bạch điểu phi hồi','Vô biên lạc mộc tiêu tiêu hạ','Bất tận trường giang cổn cổn lai','Vạn lý bi thu thường tác khách','Bách niên đa bệnh độc đăng đài','Gian nan khổ hận phồn sương mấn','Lạo đảo tân đình trọc tửu bôi'],d:{0:[2,2,3],2:[2,2,2,1],4:[2,2,3],6:[2,2,3]},n:'Không chỉ hai liên giữa, cả liên đầu và liên cuối cũng đối.'},
{id:'hoanghac',t:'Hoàng Hạc lâu, Thôi Hiệu (phá luật)',g:'1.5.26',L:['Tích nhân dĩ thừa hoàng hạc khứ','Thử địa không dư Hoàng Hạc lâu','Hoàng hạc nhất khứ bất phục phản','Bạch vân thiên tải không du du','Tình xuyên lịch lịch Hán Dương thụ','Phương thảo thê thê Anh Vũ châu','Nhật mộ hương quan hà xứ thị','Yên ba giang thượng sử nhân sầu'],d:{4:[2,2,3]},no:'Liên 2 (câu 3–4) không đối chỉnh, cũng là chỗ phá luật.',n:'Đề cương coi hai câu đầu là thất luật có dụng ý. Câu 3 gần như toàn trắc, câu 4 kết bằng ba thanh bằng “không du du”: khuôn thơ vỡ ra để nói cái còn, mất nghìn năm.'},
{id:'xuanvong',t:'Xuân vọng, Đỗ Phủ (ngũ ngôn)',g:'1.5.39',L:['Quốc phá sơn hà tại','Thành xuân thảo mộc thâm','Cảm thời hoa tiễn lệ','Hận biệt điểu kinh tâm','Phong hỏa liên tam nguyệt','Gia thư để vạn kim','Bạch đầu tao cánh đoản','Hồn dục bất thắng trâm'],d:{2:[2,1,2],4:[2,1,2]},o:{'7.3':'B'},n:'Chữ “thắng” ở câu 8 mang nghĩa “chịu nổi”, vốn đọc thanh bằng (thăng), nên vẫn đúng luật dù âm quen đọc có dấu sắc.'},
{id:'luson',t:'Vọng Lư sơn bộc bố, Lý Bạch',g:'1.5.20',L:['Nhật chiếu Hương Lô sinh tử yên','Dao khan bộc bố quải tiền xuyên','Phi lưu trực há tam thiên xích','Nghi thị Ngân Hà lạc cửu thiên']},
{id:'tongmanh',t:'Tống Mạnh Hạo Nhiên, Lý Bạch',g:'1.5.33',L:['Cố nhân tây từ Hoàng Hạc lâu','Yên hoa tam nguyệt há Dương Châu','Cô phàm viễn ảnh bích không tận','Duy kiến Trường Giang thiên tế lưu'],n:'Câu 1 lệch khuôn: chữ 2 và chữ 4 cùng bằng, vì thế câu 4 cũng không niêm được với câu 1. Ba câu sau đúng.'},
{id:'phongkieu',t:'Phong Kiều dạ bạc, Trương Kế',g:'1.5.68',L:['Nguyệt lạc ô đề sương mãn thiên','Giang phong ngư hỏa đối sầu miên','Cô Tô thành ngoại Hàn San tự','Dạ bán chung thanh đáo khách thuyền']},
{id:'khueoan',t:'Khuê oán, Vương Xương Linh',g:'1.5.74',L:['Khuê trung thiếu phụ bất tri sầu','Xuân nhật ngưng trang thướng thúy lâu','Hốt kiến mạch đầu dương liễu sắc','Hối giao phu tế mịch phong hầu']},
{id:'tanhoai',t:'Bạc Tần Hoài, Đỗ Mục',g:'1.5.79',L:['Yên lung hàn thủy nguyệt lung sa','Dạ bạc Tần Hoài cận tửu gia','Thương nữ bất tri vong quốc hận','Cách giang do xướng Hậu đình hoa']},
{id:'tinhda',t:'Tĩnh dạ tứ, Lý Bạch (ngũ ngôn, lệch khuôn)',g:'1.5.14',L:['Sàng tiền minh nguyệt quang','Nghi thị địa thượng sương','Cử đầu vọng minh nguyệt','Đê đầu tư cố hương'],n:'Bài này có hình thức tuyệt cú nhưng không theo khuôn niêm luật. Khi phân tích đừng viết là “đúng niêm luật”.'}];
const K=[['kt7','Khuôn thất ngôn bát cú, luật trắc',7,8,'T'],['kb7','Khuôn thất ngôn bát cú, luật bằng',7,8,'B'],['kt5','Khuôn ngũ ngôn bát cú, luật trắc',5,8,'T'],['kb5','Khuôn ngũ ngôn bát cú, luật bằng',5,8,'B'],['kt4','Khuôn thất ngôn tứ tuyệt, luật trắc',7,4,'T'],['kb4','Khuôn thất ngôn tứ tuyệt, luật bằng',7,4,'B']];
const op=x=>x==='B'?'T':'B',tone=w=>/[\u0301\u0303\u0309\u0323]/.test(w.normalize('NFD'))?'T':'B',ten={B:'bằng',T:'trắc'};
/* mẫu thanh: chữ 2 theo niêm, 4 trái 2, 6 giống 2, chữ cuối theo vần */
const mau=(n,rows,f)=>Array.from({length:rows},(_,r)=>{const a=((r+1)>>1)%2?op(f):f;return Array.from({length:n},(_,c)=>c===n-1?(r===0||r%2?'B':'T'):c===1||c===5?a:c===3?op(a):'')});
const LAY=[['thanh','Bằng trắc'],['niem','Niêm'],['luat','Luật'],['van','Vần'],['doi','Đối'],['nhip','Nhịp'],['bocuc','Bố cục']];
let st={id:'thuhung',lay:'niem',play:false,g:{},done:false};
function data(){
 const k=K.find(x=>x[0]===st.id);
 if(k){const s=mau(k[2],k[3],k[4]);return{k:true,t:k[1],n:k[2],rows:k[3],w:null,s,first:k[4]}}
 const p=P.find(x=>x.id===st.id)||P[0],w=p.L.map(l=>l.split(' ')),s=w.map((l,r)=>l.map((x,c)=>p.o?.[r+'.'+c]||tone(x)));
 return{p,t:p.t,n:w[0].length,rows:w.length,w,s,first:s[0][1]}}
const pairs=R=>[...Array(R/2-1).keys()].map(i=>[2*i+1,2*i+2]).concat([[R-1,0]]);
const key=(D,c)=>c===1||c===3||(D.n===7&&c===5);
const badLuat=(D,r)=>{const s=D.s[r];return s[3]===s[1]||(D.n===7&&s[5]===s[3])};
function why(D){
 const S=D.s,cap=i=>`câu ${i+1}`,l=[];
 if(st.lay==='thanh'){l.push('<b>Bằng</b> là chữ không dấu hoặc dấu huyền. <b>Trắc</b> là chữ mang dấu sắc, hỏi, ngã, nặng.');l.push(`Chữ thứ hai câu 1 ${D.k?'':`là “${D.w[0][1]}”, `}thanh ${ten[D.first]}, nên bài thuộc <b>luật ${ten[D.first]}</b>.`);l.push('Bấm vào một chữ để xem chữ ấy giữ việc gì.')}
 if(st.lay==='niem'){l.push('Niêm nghĩa là “dính”: nối các câu theo chiều dọc, xét ở <b>chữ thứ hai</b>. Hai câu niêm với nhau thì chữ thứ hai cùng thanh.');
  l.push(pairs(D.rows).map(([a,b])=>{const ok=S[a][1]===S[b][1];return`${cap(a)[0].toUpperCase()+cap(a).slice(1)} với ${cap(b)}: ${D.k?ten[S[a][1]]:`${D.w[a][1]} – ${D.w[b][1]}, ${ok?'cùng '+ten[S[a][1]]:'<b class="sai">khác thanh, thất niêm</b>'}`}`}).join('<br>'));
  l.push(`Câu ${D.rows} quay về câu 1 nên bài thơ khép thành một vòng.`)}
 if(st.lay==='luat'){l.push(D.n===7?'“Nhất tam ngũ bất luận, nhị tứ lục phân minh”: chữ 1, 3, 5 tự do; chữ 2, 4, 6 bắt buộc.':'Câu năm chữ thì xét chữ 2 và chữ 4; chữ 1, 3 tự do.');l.push(`Chữ 4 phải trái thanh với chữ 2${D.n===7?' và chữ 6, làm tâm của “đòn cân thanh điệu”':''}.`);
  if(!D.k){const b=S.map((_,r)=>r).filter(r=>badLuat(D,r));l.push(b.length?`<b class="sai">Thất luật ở ${b.map(cap).join(', ')}.</b>`:'Bài này đúng luật ở mọi câu.')}}
 if(st.lay==='van'){const v=S.map((s,r)=>r).filter(r=>r%2||(r===0&&S[0].at(-1)==='B'));l.push(`Chỉ gieo một vần bằng, ở chữ cuối ${D.rows===8?'các câu 1, 2, 4, 6, 8':'câu 1, 2, 4'}. Câu 1 có thể không gieo.`);if(!D.k){l.push('Bài này: '+v.map(r=>`<b>${D.w[r].at(-1)}</b> (câu ${r+1})`).join(', ')+'.');if(S[0].at(-1)==='T')l.push('Câu 1 không gieo vần.')}}
 if(st.lay==='doi'){if(D.rows===8){l.push('Bắt buộc ở <b>liên 2 (câu 3–4, thực)</b> và <b>liên 3 (câu 5–6, luận)</b>: đối cả thanh, từ loại và ý.');if(D.p?.d)l.push('Các nhóm chữ đối nhau:<br>'+Object.entries(D.p.d).map(([r,g])=>{r=+r;let a=0;return`Câu ${r+1}–${r+2}: `+g.map(n=>{const t=`${D.w[r].slice(a,a+n).join(' ')} / ${D.w[r+1].slice(a,a+n).join(' ')}`;a+=n;return t}).join('; ')}).join('<br>'));if(D.p?.no)l.push(`<b class="sai">${D.p.no}</b>`)}else l.push('Tuyệt cú chỉ có bốn câu, có thể đối nhưng không bắt buộc như hai liên giữa của bát cú.')}
 if(st.lay==='nhip')l.push(D.n===7?'Nhịp chẵn trước lẻ sau: <b>4/3</b>, chia nhỏ hơn là <b>2/2/3</b>.':'Nhịp chẵn trước lẻ sau: <b>2/3</b>.','Bích Hải coi chẵn, lẻ đan xen là âm dương luân chuyển, hô ứng với nhịp vũ trụ. Đây là nhịp khuôn; khi đọc từng câu có thể ngắt khác theo ý.');
 if(st.lay==='bocuc')l.push(D.rows===8?'Bốn phần <b>đề, thực, luận, kết</b>, mỗi phần hai câu. Còn có cách chia 2/4/2 và 4/4 (Kim Thánh Thán: bốn câu trước tả cảnh, bốn câu sau tả tình).':'<b>Khởi, thừa, chuyển, hợp</b>, mỗi câu một việc. Câu 3 thường là câu chuyển.','Người Đường trọng “nhất khí”: mạch đi từ ngoại cảnh vào nội tâm.');
 if(D.p?.n&&['niem','luat','doi','thanh'].includes(st.lay))l.push(D.p.n);
 return l.map(x=>`<p>${x}</p>`).join('')}
function chu(D,r,c){
 const t=D.s[r][c],w=D.k?`Chữ ${c+1}, câu ${r+1}`:`“${D.w[r][c]}” (câu ${r+1}, chữ ${c+1})`,o=[];
 if(D.k&&!t)return`${w}: vị trí tự do, bằng hay trắc đều được.`;
 if(c===1){const q=pairs(D.rows).find(p=>p.includes(r)),x=q[0]===r?q[1]:q[0];o.push(`giữ niêm với câu ${x+1}`);if(r===0)o.push(`quyết định bài thuộc luật ${ten[D.first]}`)}
 if(key(D,c))o.push(c===3?'phải trái thanh với chữ 2'+(D.n===7?' và chữ 6':''):'phải trái thanh với chữ 4');else if(c<D.n-1)o.push('vị trí tự do, không xét luật');
 if(c===D.n-1)o.push(r%2||r===0&&t==='B'?'gieo vần':'câu này không gieo vần, thường kết bằng thanh trắc');
 return`${w}: thanh ${ten[t]}; ${o.join('; ')}.`}
let root;
function draw(){
 const D=data(),y=st.lay,part=D.rows===8?['Đề','Thực','Luận','Kết']:['Khởi','Thừa','Chuyển','Hợp'];
 const need=(r,c)=>D.k?!!D.s[r][c]:key(D,c)||c===D.n-1;
 const on=(r,c)=>y==='thanh'||y==='nhip'||y==='bocuc'||(y==='niem'&&c===1)||(y==='luat'&&key(D,c))||(y==='van'&&c===D.n-1&&(r%2||(r===0&&D.s[0].at(-1)==='B')))||(y==='doi'&&(D.k?D.rows===8&&r>1&&r<6:Object.keys(D.p.d||{}).some(k=>+k===r||+k+1===r)));
 const grp=(r,c)=>{const e=Object.entries(D.p?.d||{}).find(([k])=>+k===r||+k+1===r);if(!e)return'';let a=0;for(let i=0;i<e[1].length;i++){a+=e[1][i];if(c<a)return' g'+i}return''};
 const cell=(r,c)=>{const id=r+'.'+c,t=D.s[r][c],pl=st.play&&need(r,c),v=pl?st.g[id]||'':t,hide=st.play;
  const cut=y==='nhip'&&!st.play&&(D.n===7?(c===2?' c1':c===4?' c2':''):c===2?' c2':'');
  const wrong=st.play?st.done&&pl&&v!==t:(y==='luat'&&badLuat(D,r)&&key(D,c))||(y==='niem'&&c===1&&!D.k&&pairs(D.rows).some(q=>q.includes(r)&&D.s[q[0]][1]!==D.s[q[1]][1]));
  const cls=['nl-c',v&&!(hide&&!pl)?v:'o',!hide&&!on(r,c)?'mo':'',!hide&&y==='doi'?grp(r,c):'',cut||'',wrong?'err':'',st.play&&st.done&&pl&&!wrong?'dung':''].join(' ');
  return`<button class="${cls}" data-c="${id}" ${hide&&!pl?'disabled':''} aria-label="Câu ${r+1} chữ ${c+1}${D.k?'':' '+D.w[r][c]}${v&&!(hide&&!pl)?', '+ten[v]:''}">${D.k?'':`<span>${D.w[r][c]}</span>`}<b>${hide&&!pl?'·':v||(pl?'?':'–')}</b></button>`};
 const H=54,arc=(a,b,ok)=>{const y1=a*H+25,y2=b*H+25,far=Math.abs(a-b)>1;return`<path d="M34 ${y1}C${far?-8:8} ${y1} ${far?-8:8} ${y2} 34 ${y2}" class="${ok?'':'x'}"/><circle cx="35" cy="${y1}" r="3.5"/><circle cx="35" cy="${y2}" r="3.5"/>`};
 const showN=!st.play&&y==='niem',total=D.s.flat().length;
 const side=showN?`<svg viewBox="0 0 38 ${D.rows*H}" width="38" height="${D.rows*H}" aria-hidden="true">${pairs(D.rows).map(([a,b])=>arc(a,b,D.s[a][1]===D.s[b][1])).join('')}</svg>`
  :`<div class="nl-no">${D.s.map((_,r)=>`<i>${y==='bocuc'&&!st.play?(D.rows===8?(r%2?'':part[r/2]):part[r]):r+1}</i>`).join('')}</div>`;
 root.innerHTML=`<div class="nl"><div class="row"><select class="btn" id="nl-p" aria-label="Chọn bài thơ hoặc khuôn"><optgroup label="Bài trong đề cương">${P.map(p=>`<option value="${p.id}" ${p.id===st.id?'selected':''}>${p.t}</option>`).join('')}</optgroup><optgroup label="Khuôn trống">${K.map(k=>`<option value="${k[0]}" ${k[0]===st.id?'selected':''}>${k[1]}</option>`).join('')}</optgroup></select><button class="btn" id="nl-play" aria-pressed="${st.play}">${st.play?'Về sơ đồ':'Tự điền bằng trắc'}</button></div>
 ${st.play?'':`<div class="row" role="group" aria-label="Lớp cần xem">${LAY.map(l=>`<button class="btn" data-l="${l[0]}" aria-pressed="${l[0]===y}">${l[1]}</button>`).join('')}</div>`}
 <div class="nl-w"><div class="nl-b">${side}<div class="nl-g" style="grid-template-columns:repeat(${D.n},minmax(0,1fr))">${D.s.map((l,r)=>l.map((_,c)=>cell(r,c)).join('')).join('')}</div></div>
 <div class="nl-t">${st.play?`<p>${D.k?`Điền khuôn <b>luật ${ten[D.first]}</b>, câu 1 có gieo vần. Bắt đầu từ chữ 2 câu 1, suy chữ 4${D.n===7?', chữ 6':''}, rồi dùng niêm để sang câu sau.`:'Đọc từng chữ rồi chọn bằng (B) hay trắc (T) cho các ô có dấu hỏi.'}</p><p>Bấm một lần ra B, lần nữa ra T.</p><div class="row"><button class="btn main" id="nl-ok">Kiểm tra</button><button class="btn" id="nl-re">Làm lại</button></div>`:why(D)}<p id="nl-m" class="nl-m" aria-live="polite">${st.msg||''}</p></div></div></div>`;
 const $=s=>root.querySelector(s),re=f=>{f();draw()},foc=(s)=>root.querySelector(s)?.focus({preventScroll:true});
 $('#nl-p').onchange=e=>{re(()=>{st.id=e.target.value;st.g={};st.done=false;st.msg=''});foc('#nl-p')};
 $('#nl-play').onclick=()=>{re(()=>{st.play=!st.play;st.g={};st.done=false;st.msg=''});foc('#nl-play')};
 root.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{const l=b.dataset.l;re(()=>{st.lay=l;st.msg=''});foc(`[data-l="${l}"]`)});
 root.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{const i=b.dataset.c,[r,c]=i.split('.').map(Number);re(()=>{if(st.play){st.g[i]=st.g[i]==='B'?'T':'B';st.done=false;st.msg=''}else st.msg=chu(D,r,c)});foc(`[data-c="${i}"]`)});
 if(st.play){$('#nl-ok').onclick=()=>{re(()=>{let n=0,ok=0;D.s.forEach((l,r)=>l.forEach((t,c)=>{if(need(r,c)){n++;if(st.g[r+'.'+c]===t)ok++}}));st.done=true;st.msg=ok===n?`Đúng cả ${n} ô.`:`Đúng ${ok}/${n} ô. Ô viền đứt là chỗ cần xem lại.`+(D.k?'':'')});foc('#nl-ok')};$('#nl-re').onclick=()=>re(()=>{st.g={};st.done=false;st.msg=''})}}
return{mount(el,id){root=el;if(id&&(P.some(p=>p.id===id)||K.some(k=>k[0]===id)))st={...st,id,play:false,g:{},done:false};st.msg='';draw()},theoGoc:g=>g&&P.find(p=>p.g===g)?.id,P,data:id=>{const o=st.id;st.id=id;const d=data();st.id=o;return d},badLuat,pairs};
})();
