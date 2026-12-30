/* Bút tô: tự highlight ở mọi trang. Khoá theo chính nội dung đoạn văn, nên cùng một đoạn hiện ở đâu cũng giữ màu tô.
   Lưu riêng ở localStorage 'phuongdong-to': {khoá:{r:[[từ,đến,màu]],t:nội dung đoạn,u:trang,n:tên trang}} */
window.TO=(()=>{
const app=document.querySelector('#app'),KEY='phuongdong-to',TEN=['Ý chính','Dẫn chứng','Thuật ngữ','Học lại'];
const BL='p,li,td,th,dd,h3',NO='a,button,summary,label,textarea,.ai,.nl,.num,.pg,.st,[data-khong]';
let D={},on=false,tool=0,sv=null,den=null,loc=-1,luu=true;
try{D=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(_){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(D));luu=true}catch(_){luu=false}};
const esc=s=>s.replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const bam=s=>{let a=5381,b=52711;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=a*33^c;b=b*31^c}return(a>>>0).toString(36)+(b>>>0).toString(36)};
const nodes=el=>{const w=document.createTreeWalker(el,4),o=[];let n;while(n=w.nextNode())if(n.parentElement.closest(BL)===el&&!n.parentElement.closest(NO))o.push(n);return o};
const chu=el=>nodes(el).map(n=>n.data).join('');
/* đoạn ngắn (ô bảng, gạch đầu dòng) thêm ngữ cảnh để không tô lây chỗ trùng chữ */
const khoa=(el,t)=>{const p=t.length<40&&el.closest('tr,.dc,.tho,ul,ol,dl');return bam(p?t+'|'+p.textContent.slice(0,300):t)};
const CH=c=>/[\p{Script=Latin}\p{M}\d]/u.test(c);
const khoi=()=>[...app.querySelectorAll(BL)].filter(e=>!e.closest(NO));
function ve(el,k){
 el.querySelectorAll('mark[data-k]').forEach(m=>{if(m.closest(BL)===el)m.replaceWith(...m.childNodes)});el.normalize();
 for(const[s,e,c]of D[k]?.r||[]){let p=0;for(const n of nodes(el)){const a=Math.max(s-p,0),b=Math.min(e-p,n.data.length),L=n.data.length;p+=L;if(a>=b)continue;
  const r=document.createRange(),m=document.createElement('mark');r.setStart(n,a);r.setEnd(n,b);m.className='t'+c;m.dataset.k=k;m.dataset.s=s;r.surroundContents(m)}}}
function veHet(){if(!Object.keys(D).length)return;for(const el of khoi()){const k=khoa(el,chu(el));if(D[k])ve(el,k)}
 if(den){const m=app.querySelector(`mark[data-k="${den[0]}"][data-s="${den[1]}"]`);den=null;if(m){for(let d=m.closest('details');d;d=d.parentElement.closest('details'))d.open=true;const h=m.closest('[hidden]');if(h)h.hidden=false;m.scrollIntoView({block:'center'})}}}
/* bỏ [s,e) khỏi các khoảng cũ rồi thêm màu mới (c<0 là tẩy) */
function doi(k,s,e,c,t){const r=[];for(const[a,b,x]of D[k]?.r||[]){if(b<=s||a>=e)r.push([a,b,x]);else{if(a<s)r.push([a,s,x]);if(b>e)r.push([e,b,x])}}
 if(c>=0)r.push([s,e,c]);r.sort((a,b)=>a[0]-b[0]);const g=[];for(const x of r){const l=g.at(-1);if(l&&l[1]===x[0]&&l[2]===x[2])l[1]=x[1];else g.push(x)}
 if(!g.length){delete D[k];return}
 const h=location.hash.slice(1).split('-');D[k]={u:D[k]?.u||(h[0]==='lt'?h.slice(0,3):h).join('-')||'home',n:D[k]?.n||app.querySelector('h1')?.textContent||'',t:t||D[k].t,r:g}}
function to(R,c){
 let co=0;for(const el of khoi()){if(!R.intersectsNode(el)||(el.checkVisibility&&!el.checkVisibility()))continue;
  let p=0,s=-1,e=-1;for(const n of nodes(el)){const L=n.data.length;if(R.intersectsNode(n)){const a=n===R.startContainer?R.startOffset:0,b=n===R.endContainer?R.endOffset:L;if(a<b){if(s<0)s=p+a;e=p+b}}p+=L}
  if(s<0)continue;const t=chu(el);while(s<e&&/\s/.test(t[s]))s++;while(e>s&&/\s/.test(t[e-1]))e--;if(s>=e)continue;
  while(s>0&&CH(t[s])&&CH(t[s-1]))s--;while(e<t.length&&CH(t[e-1])&&CH(t[e]))e++;/* tròn chữ */
  const k=khoa(el,t);doi(k,s,e,c,t);for(const x of khoi())if(x===el||khoa(x,chu(x))===k)ve(x,k);co=1}
 if(co){save();getSelection().removeAllRanges();sv=null}
 noi(!co?'Chỗ này không tô được.':!luu?'Trình duyệt không cho lưu, màu sẽ mất khi đóng trang.':c<0?'Đã tẩy.':'Đã tô: '+TEN[c].toLowerCase()+'.')}
/* ---- thanh công cụ ---- */
const box=document.createElement('div');box.className='to-b';document.body.append(box);
const cam=()=>matchMedia('(pointer:coarse)').matches,noi=t=>{const s=box.querySelector('output');if(s)s.textContent=t};
const huong=()=>tool<0?(cam()?'Chạm vào chỗ đã tô để tẩy.':'Bấm vào chỗ đã tô để tẩy.'):cam()?'Bôi đen chữ rồi chạm một màu.':'Kéo chuột qua chữ để tô.';
function thanh(){box.classList.toggle('mo',on);document.body.classList.toggle('dang-to',on);
 box.innerHTML=on?`<div class="to-r" role="group" aria-label="Màu tô">${TEN.map((t,i)=>`<button data-c="${i}" aria-pressed="${tool===i}"><i class="t${i}"></i>${t}</button>`).join('')}<button data-c="-1" aria-pressed="${tool<0}"><i class="tay"></i>Tẩy</button></div><div class="to-r2"><output>${huong()}</output><a class="btn" href="#to">Đoạn đã tô</a><button class="btn main" data-tat>Xong</button></div>`:'<button class="btn main" data-bat>Bút tô</button>'}
box.addEventListener('pointerdown',e=>{if(e.target.closest('button'))e.preventDefault()});
box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if('bat'in b.dataset){on=true;thanh();box.querySelector('button').focus({preventScroll:true})}
 else if('tat'in b.dataset){on=false;sv=null;thanh();box.querySelector('button').focus({preventScroll:true})}
 else{tool=+b.dataset.c;const R=sv;thanh();box.querySelector(`[data-c="${tool}"]`).focus({preventScroll:true});if(R)to(R,tool)}});
document.addEventListener('selectionchange',()=>{const s=getSelection();if(!on||!s.rangeCount)return;const r=s.getRangeAt(0);if(!s.isCollapsed&&app.contains(r.commonAncestorContainer)&&!document.activeElement?.matches('textarea,input'))sv=r.cloneRange()});
document.addEventListener('pointerdown',e=>{if(!box.contains(e.target))sv=null});
document.addEventListener('pointerup',e=>{if(!on||e.pointerType!=='mouse'||box.contains(e.target)||e.target.closest?.('textarea,input'))return;setTimeout(()=>{const s=getSelection();if(s.rangeCount&&!s.isCollapsed&&app.contains(s.getRangeAt(0).commonAncestorContainer))to(s.getRangeAt(0).cloneRange(),tool)})});
app.addEventListener('click',e=>{const m=e.target.closest('mark[data-k]');if(!m||!on||tool>=0||!getSelection().isCollapsed)return;const k=m.dataset.k,x=D[k]?.r.find(r=>r[0]===+m.dataset.s);if(!x)return;doi(k,x[0],x[1],-1);save();khoi().forEach(el=>{if(khoa(el,chu(el))===k)ve(el,k)});noi('Đã tẩy.')});
/* gõ bài trên điện thoại thì cất thanh đi cho khỏi che */
document.addEventListener('focusin',e=>box.hidden=cam()&&e.target.matches('textarea,input[type=search]'));document.addEventListener('focusout',()=>box.hidden=false);
/* ---- trang ôn lại ---- */
function trang(){
 const A=Object.entries(D).flatMap(([k,v])=>v.r.map(r=>({k,v,s:r[0],c:r[2],x:v.t.slice(r[0],r[1])}))),B=A.filter(a=>loc<0||a.c===loc),G=new Map;B.forEach(a=>{const g=a.v.u;G.has(g)||G.set(g,[]);G.get(g).push(a)});
 app.innerHTML=`<div class="wrap" data-khong><h1>Đoạn đã tô</h1><p class="read">${A.length?'Những chỗ bạn tự tô, gom theo trang. Bấm vào đoạn để về đúng chỗ.':'Chưa có đoạn nào. Mở một mục bất kỳ, bấm “Bút tô” ở góc dưới, rồi chọn chữ.'}</p>
 ${A.length?`<div class="row">${['Tất cả',...TEN].map((t,i)=>`<button class="btn" data-loc="${i-1}" aria-pressed="${loc===i-1}">${t} (${i?A.filter(a=>a.c===i-1).length:A.length})</button>`).join('')}<button class="btn" data-chep>Chép danh sách</button></div>`:'<a class="btn main" href="#lt">Mở lý thuyết</a>'}
 ${[...G.values()].map(g=>`<h2>${esc(g[0].v.n)}</h2>${g.map(a=>`<div class="to-d"><a href="#${esc(a.v.u)}" data-k="${a.k}" data-s="${a.s}"><mark class="t${a.c}">${esc(a.x)}</mark></a><button class="btn" data-bo="${a.k}" data-s="${a.s}" aria-label="Bỏ tô đoạn này">Bỏ</button></div>`).join('')}`).join('')}${A.length&&!B.length?'<p>Chưa tô màu này.</p>':''}</div>`;
 app.firstChild.onclick=async e=>{const l=e.target.closest('a[data-k]'),b=e.target.closest('button');if(l){den=[l.dataset.k,l.dataset.s];return}if(!b)return;
  if(b.dataset.loc){loc=+b.dataset.loc;trang()}
  else if(b.dataset.bo){const r=D[b.dataset.bo].r.find(r=>r[0]===+b.dataset.s);doi(b.dataset.bo,r[0],r[1],-1);save();const y=scrollY;trang();scrollTo(0,y)}
  else{const t=[...G.values()].map(g=>g[0].v.n+'\n'+g.map(a=>`- [${TEN[a.c]}] ${a.x}`).join('\n')).join('\n\n');try{await navigator.clipboard.writeText(t);b.textContent='Đã chép'}catch(_){const o=document.createElement('textarea');o.value=t;b.closest('.row').after(o);o.select()}}}}
new MutationObserver(()=>{sv=null;veHet()}).observe(app,{childList:true});thanh();
return{trang}})();
