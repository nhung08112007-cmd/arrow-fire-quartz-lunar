/* Khung ứng dụng: định tuyến, hiển thị nội dung, quiz, phòng thi, tiến độ */
const CH=[['Chương 1','Những vấn đề chung về đánh giá trong giáo dục',C1,'Khái niệm, chức năng, loại hình, nguyên tắc, quy trình 8 bước, triết lí Earl và đánh giá năng lực.'],['Chương 2','Hình thức và phương pháp đánh giá',C2,'Đánh giá thường xuyên, định kì, hai thông tư và 5 phương pháp.'],['Chương 3','Công cụ và kế hoạch đánh giá',C3,'7 công cụ, Công văn 7991 và kế hoạch đánh giá 4 bước.']];
const ALL=CH.flatMap((c,i)=>c[2].map(s=>Object.assign(s,{ch:i+1})));
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const gold=s=>String(s).replace(/\[\[(.*?)\]\]/g,'<span class="k">$1</span>');
const shuf=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const KEY='dggd.v1';let ST={ans:{},wrong:[],theme:null,cloze:false};
try{Object.assign(ST,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(ST))}catch(e){}};
const frac=s=>Math.min(1,Object.keys(ST.ans[s.id]||{}).length/s.quiz.length);
const total=()=>ALL.reduce((a,s)=>a+frac(s),0)/ALL.length;
/* dọn hoạt cảnh khi đổi trang */
let trash=[];const onLeave=f=>trash.push(f);
const every=(ms,f)=>{const t=setInterval(f,ms);onLeave(()=>clearInterval(t));return()=>clearInterval(t)};
const later=(ms,f)=>{const t=setTimeout(f,ms);onLeave(()=>clearTimeout(t));return()=>clearTimeout(t)};
function tween(ms,f,done){let id,s,dead=false;const go=t=>{if(dead)return;s??=t;const p=calm?1:Math.min(1,(t-s)/ms);f(p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2);if(p<1)id=requestAnimationFrame(go);else done&&done()};id=requestAnimationFrame(go);const stop=()=>{dead=true;cancelAnimationFrame(id)};onLeave(stop);return stop}

const ic={menu:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',eye:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6zM4 20 20 4"/></svg>',sun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5"/></svg>',exam:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3h9l4 4v14H6zM9 12l2 2 4-4M9 18h6"/></svg>',warn:'<svg viewBox="0 0 24 24"><path d="M12 2.5 22.5 21H1.500z" fill="var(--amb-b)" stroke="var(--amb-b)" stroke-width="2" stroke-linejoin="round"/><path d="M12 9v5.500M12 17.500v.2" stroke="#3b2500" stroke-width="2.400" stroke-linecap="round"/></svg>'};
const ring=f=>`<svg class="ring" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><circle class="v" cx="12" cy="12" r="9.5" pathLength="100" stroke-dasharray="100" stroke-dashoffset="${100-f*100}"/></svg>`;

function blocks(a,many){return a.map(b=>{const[t,x,y,z]=b;
 if(t==='h')return`<h3>${gold(x)}</h3>`;if(t==='p')return`<p>${gold(x)}</p>`;
 if(t==='q')return`<blockquote><b>${x}</b>${gold(y)}</blockquote>`;
 if(t==='n')return`<p class="note"><b>Ghi nhớ.</b> ${gold(x)}</p>`;if(t==='e')return`<p class="eg"><b>Ví dụ.</b> ${gold(x)}</p>`;
 if(t==='l'||t==='o'){const g=t==='l'?'ul':'ol';return`<${g}>${x.map(i=>`<li>${gold(i)}</li>`).join('')}</${g}>`}
 if(t==='c')return`<div class="cards">${x.map(i=>`<div><h4>${gold(i[0])}</h4><p>${gold(i[1])}</p></div>`).join('')}</div>`;
 if(t==='t')return`<div class="tw stk"><table>${x?`<caption>${x}</caption>`:''}<thead><tr>${y.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${z.map(r=>`<tr>${r.map((c,i)=>i?`<td data-l="${y[i].replace(/"/g,'&quot;')}">${gold(c)}</td>`:`<th scope="row">${gold(c)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
 if(t==='d')return`<details ${many?'':'open'}><summary>${x}</summary><div>${blocks(y)}</div></details>`;return''}).join('')}

/* ---- câu hỏi ---- */
function qCard(q,head,onAns){const el=document.createElement('div');el.className='q';const ops=shuf([0,1,2,3]);
 el.innerHTML=`<h4><small>${head}</small>${q[0]}</h4><div class="op">${ops.map((o,i)=>`<button data-o="${o}"><b>${'ABCD'[i]}</b><span>${q[o+1]}</span></button>`).join('')}</div>`;
 el.onclick=e=>{const b=e.target.closest('.op button');if(!b||b.disabled)return;const ok=b.dataset.o==='0';
  $$('.op button',el).forEach(x=>{x.disabled=true;if(x.dataset.o==='0')x.classList.add('ok')});if(!ok)b.classList.add('no');
  el.insertAdjacentHTML('beforeend',`<div class="ex" role="status"><b>${ok?'Chính xác.':'Chưa đúng.'}</b> ${q[5]}</div>`);onAns&&onAns(ok)};return el}
const setWrong=(id,ok)=>{const s=new Set(ST.wrong);ok?s.delete(id):s.add(id);ST.wrong=[...s];save()};

/* ---- trang ---- */
const main=$('main');
function home(){const n=ALL.find(s=>frac(s)<1)||ALL[0],started=total()>0;
 main.innerHTML=`<div class="hero"><div><h1>Đánh giá trong giáo dục, học bằng cách chạm và xem nó chuyển động</h1><p class="lead">25 cảnh tương tác theo trọn 3 chương giáo trình. Mỗi cảnh có hoạt hình, kiến thức chi tiết, bẫy trắc nghiệm và câu hỏi luyện.</p><a class="btn" href="#${n.id}">${started?'Học tiếp: '+n.num:'Bắt đầu cảnh đầu tiên'}</a><a class="btn alt" href="#phong-thi">Vào phòng thi</a></div>
 <svg viewBox="0 0 400 400" role="img" aria-label="Đo lường nằm trong kiểm tra, kiểm tra nằm trong đánh giá"><g class="beat"><circle cx="200" cy="200" r="185" fill="var(--ind)"/></g><circle class="spin" cx="200" cy="200" r="172" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-dasharray="3 14"/><circle cx="200" cy="245" r="125" fill="var(--teal)"/><circle class="spin" cx="200" cy="245" r="113" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2" stroke-dasharray="2 11" style="animation-direction:reverse"/><g class="beat"><circle cx="200" cy="292" r="62" fill="var(--amb-b)"/></g><g text-anchor="middle" font-weight="600" font-size="23"><text x="200" y="82" fill="var(--sf)">Đánh giá</text><text x="200" y="172" fill="var(--sf)">Kiểm tra</text><text x="200" y="299" fill="#2b1c00">Đo lường</text></g></svg></div>
 ${CH.map(c=>`<section class="ch"><h2>${c[0]}. ${c[1]}</h2><p>${c[3]}</p><div class="path">${c[2].map(s=>`<a href="#${s.id}"><span class="rg">${ring(frac(s))}<b>${Math.round(frac(s)*100)}%</b></span><span><strong>${s.title}</strong><small>Mục ${s.num}, tr. ${s.pg}</small></span></a>`).join('')}</div></section>`).join('')}`}

function scene(s){const i=ALL.indexOf(s),pv=ALL[i-1],nx=ALL[i+1],many=s.body.filter(b=>b[0]==='d').length>4;
 main.innerHTML=`<p class="crumb">Chương ${s.ch}, mục ${s.num}. Giáo trình tr. ${s.pg}</p><h1>${s.title}</h1><p class="lead">${s.lead}</p>
 <div class="jump">${[['lab','Hoạt cảnh'],['kien-thuc','Kiến thức'],['bay','Bẫy trắc nghiệm'],['quiz','Luyện câu hỏi']].map(x=>`<button class="tb" data-j="${x[0]}">${x[1]}</button>`).join('')}</div>
 <section class="stage" id="s-lab" aria-label="Hoạt cảnh tương tác"></section>
 <section class="know" id="s-kien-thuc"><h2 class="sec">Kiến thức chi tiết ${many?'<button class="tb" id="opall">Mở tất cả phần</button>':''}</h2>${blocks(s.body,many)}</section>
 <section id="s-bay"><h2 class="sec">Cảnh báo bẫy trắc nghiệm</h2><div class="traps">${s.traps.map(t=>`<div class="trap">${ic.warn}<div>${gold(t)}</div></div>`).join('')}</div></section>
 <section id="s-quiz"><h2 class="sec">Luyện câu hỏi</h2><div class="qz"></div></section>
 <div class="pn">${pv?`<a class="btn alt" href="#${pv.id}">Trước: ${pv.num}</a>`:'<span></span>'}${nx?`<a class="btn" href="#${nx.id}">Tiếp: ${nx.title}</a>`:'<a class="btn" href="#phong-thi">Vào phòng thi</a>'}</div>`;
 try{LAB[s.lab]($('#s-lab'))}catch(e){console.error(e)}
 const qz=$('.qz');function draw(){qz.innerHTML='';let n=0,ok=0;s.quiz.forEach((q,k)=>qz.append(qCard(q,`Câu ${k+1} trên ${s.quiz.length}`,r=>{n++;ok+=r;(ST.ans[s.id]??={})[k]=r?1:0;setWrong(s.id+':'+k,r);save();sync();
  if(n===s.quiz.length){qz.insertAdjacentHTML('beforeend',`<div class="q in" role="status"><h4>Bạn đúng ${ok}/${n} câu${ok===n?'. Nắm chắc phần này rồi.':'. Đọc lại giải thích ở câu sai rồi thử lại.'}</h4><button class="btn alt" id="again">Làm lại</button></div>`);$('#again').onclick=()=>{draw();$('#s-quiz').scrollIntoView()}}})))}draw();
 $$('[data-j]').forEach(b=>b.onclick=()=>$('#s-'+b.dataset.j).scrollIntoView({behavior:calm?'auto':'smooth'}));
 if(many)$('#opall').onclick=()=>$$('.know details').forEach(d=>d.open=true)}

/* ---- phòng thi ---- */
const POOL=[...ALL.flatMap(s=>s.quiz.map((q,k)=>({id:s.id+':'+k,ch:s.ch,s:s.id,q,kind:'kt'}))),...CASES.map((c,k)=>({id:'case:'+k,ch:c[0],s:c[1],q:c.slice(2),kind:'th'})),...TF.map((c,k)=>({id:'tf:'+k,ch:c[0],s:c[1],stem:c[2],items:c[3],kind:'ds'}))];
const EX={src:'all',ch:0,n:20};
function examHome(){const opt=(k,l)=>`<div class="row">${l.map(([v,t])=>`<button class="tb" data-k="${k}" data-v="${v}" aria-pressed="${String(EX[k])===String(v)}">${t}</button>`).join('')}</div>`;
 const cnt=pick().length;
 main.innerHTML=`<h1>Phòng thi</h1><p class="lead">Ngân hàng ${POOL.length} câu, gồm câu kiến thức, câu tình huống và cụm Đúng/Sai 4 ý. Mỗi lần thi là một đề khác nhau.</p><div class="opt"><fieldset><legend>Loại câu</legend>${opt('src',[['all','Tổng hợp'],['th','Chỉ tình huống'],['ds','Chỉ Đúng/Sai'],['wrong',`Câu từng sai (${ST.wrong.length})`]])}</fieldset><fieldset><legend>Phạm vi</legend>${opt('ch',[[0,'Cả 3 chương'],[1,'Chương 1'],[2,'Chương 2'],[3,'Chương 3']])}</fieldset><fieldset><legend>Số câu tối đa</legend>${opt('n',[[10,'10 câu'],[20,'20 câu'],[40,'40 câu']])}</fieldset><div><button class="btn" id="go" ${cnt?'':'disabled'}>Làm đề ${Math.min(cnt,EX.n)} câu trong ${Math.min(cnt,EX.n)} phút</button></div>${cnt?'':'<p>Chưa có câu nào trong nhóm này. Chọn phạm vi khác.</p>'}</div>`;
 $$('[data-k]').forEach(b=>b.onclick=()=>{EX[b.dataset.k]=isNaN(b.dataset.v)?b.dataset.v:+b.dataset.v;examHome()});$('#go').onclick=()=>runExam(shuf(pick()).slice(0,EX.n))}
function pick(){return POOL.filter(p=>(!EX.ch||p.ch===EX.ch)&&(EX.src==='all'||(EX.src==='wrong'?ST.wrong.includes(p.id):p.kind===EX.src)))}
const TFS=[0,.1,.25,.5,1];
function runExam(L){const A=L.map(p=>p.items?[null,null,null,null]:null),O=L.map(()=>shuf([0,1,2,3]));let c=0,left=L.length*60,over=false;
 const done=i=>L[i].items?A[i].every(x=>x!==null):A[i]!==null;
 const pt=i=>L[i].items?TFS[L[i].items.filter((x,k)=>A[i][k]===x[1]).length]:+(A[i]===0);
 const clock=()=>`${left/60|0}:${String(left%60).padStart(2,'0')}`;
 function draw(){const p=L[c];main.innerHTML=`<p class="crumb">Câu ${c+1} trên ${L.length}${over?'':`. Còn lại <b id="ck">${clock()}</b>`}</p><div class="nav">${L.map((_,i)=>`<button data-i="${i}" aria-label="Câu ${i+1}" class="${i===c?'c ':''}${over?(pt(i)===1?'g':'w'):done(i)?'d':''}">${i+1}</button>`).join('')}</div>
  <div class="q">${p.items?`<h4><small>Đúng hay Sai</small>${p.stem}</h4><div class="tf">${p.items.map((x,k)=>`<div><p>${'abcd'[k]}) ${x[0]}${over?`<small>${x[2]}</small>`:''}</p><div class="yn">${[true,false].map(v=>`<button data-t="${k}" data-v="${v}" ${over?'disabled':''} class="${over?(x[1]===v?'ok':A[c][k]===v?'no':''):A[c][k]===v?'sel':''}">${v?'Đúng':'Sai'}</button>`).join('')}</div></div>`).join('')}</div>`
  :`<h4>${p.q[0]}</h4><div class="op">${O[c].map((o,i)=>`<button data-o="${o}" ${over?'disabled':''} class="${over?(o===0?'ok':A[c]===o?'no':''):A[c]===o?'sel':''}"><b>${'ABCD'[i]}</b><span>${p.q[o+1]}</span></button>`).join('')}</div>${over?`<div class="ex"><b>${A[c]===null?'Bạn chưa trả lời.':A[c]===0?'Chính xác.':'Chưa đúng.'}</b> ${p.q[5]}</div>`:''}`}${over?`<p><a href="#${p.s}">Học lại cảnh liên quan</a></p>`:''}</div>
  <div class="pn"><button class="btn alt" id="pv" ${c?'':'disabled'}>Câu trước</button>${c<L.length-1?'<button class="btn" id="nx">Câu sau</button>':''}${over?'<button class="btn alt" id="sum">Xem kết quả</button>':'<button class="btn alt" id="sub">Nộp bài</button>'}</div>`;
  $$('[data-i]').forEach(b=>b.onclick=()=>{c=+b.dataset.i;draw()});$('#pv').onclick=()=>{c--;draw()};if($('#nx'))$('#nx').onclick=()=>{c++;draw()};
  if(over){$('#sum').onclick=result;return}
  $$('[data-o]').forEach(b=>b.onclick=()=>{A[c]=+b.dataset.o;draw()});$$('[data-t]').forEach(b=>b.onclick=()=>{A[c][b.dataset.t]=b.dataset.v==='true';draw()});
  let sure=false;$('#sub').onclick=e=>{const m=L.filter((_,i)=>!done(i)).length;if(m&&!sure){sure=true;e.target.textContent=`Còn ${m} câu trống. Bấm lần nữa để nộp`;return}finish()}}
 function finish(){if(over)return;over=true;stop();L.forEach((p,i)=>setWrong(p.id,pt(i)===1));result()}
 function result(){const sum=L.reduce((a,_,i)=>a+pt(i),0),sc=(sum/L.length*10);const by=[1,2,3].map(k=>{const I=L.map((p,i)=>i).filter(i=>L[i].ch===k);return[k,I.length,I.reduce((a,i)=>a+pt(i),0)]}).filter(x=>x[1]);
  main.innerHTML=`<h1>Kết quả</h1><p class="big">${sc.toFixed(1).replace('.',',')}</p><p class="lead">${L.filter((_,i)=>pt(i)===1).length}/${L.length} câu đúng trọn vẹn. Cụm Đúng/Sai tính 0,1; 0,25; 0,5; 1,0 theo số ý đúng.</p><div class="opt">${by.map(b=>`<div><b>Chương ${b[0]}: ${Math.round(b[2]/b[1]*100)}%</b><div class="bar"><i style="transform:scaleX(${b[2]/b[1]})"></i></div></div>`).join('')}</div><div class="pn"><button class="btn" id="rv">Xem lại từng câu</button><button class="btn alt" id="nw">Làm đề khác</button></div>`;
  $('#rv').onclick=()=>{c=Math.max(0,L.findIndex((_,i)=>pt(i)<1));draw()};$('#nw').onclick=examHome;scrollTo(0,0)}
 const stop=every(1000,()=>{left--;const k=$('#ck');if(k)k.textContent=clock();if(left<=0)finish()});draw();scrollTo(0,0)}

/* ---- khung ---- */
const toc=$('.toc');
function sync(){const f=total(),cur=location.hash.slice(1);$('#pt').textContent=Math.round(f*100)+'%';$('#pb').style.transform=`scaleX(${f})`;
 toc.innerHTML=`<a href="#home" ${!cur||cur==='home'?'aria-current="page"':''}>Bản đồ học tập</a><a href="#phong-thi" ${cur==='phong-thi'?'aria-current="page"':''}>Phòng thi</a>`+CH.map(c=>`<h2>${c[0]}. ${c[1]}</h2>${c[2].map(s=>`<a href="#${s.id}" ${cur===s.id?'aria-current="page"':''}>${ring(frac(s))}<span>${s.num} ${s.title}</span></a>`).join('')}`).join('')}
function theme(t){document.documentElement.dataset.theme=t;$('#th').setAttribute('aria-label',t==='dark'?'Chuyển sang nền sáng':'Chuyển sang nền tối')}
function cloze(on){document.body.classList.toggle('cloze',on);$('#cz').setAttribute('aria-pressed',on);$$('.know .k,.trap .k').forEach(k=>{k.classList.remove('on');if(on){k.tabIndex=0;k.setAttribute('role','button');k.setAttribute('aria-label','Từ khoá đang ẩn, bấm để hiện')}else['tabindex','role','aria-label'].forEach(a=>k.removeAttribute(a))})}
function route(){trash.forEach(f=>f());trash=[];const h=location.hash.slice(1),s=ALL.find(x=>x.id===h);if(s)scene(s);else if(h==='phong-thi')examHome();else home();toc.classList.remove('open');$('#mn').setAttribute('aria-expanded','false');sync();cloze(ST.cloze);scrollTo(0,0);const c=$('[aria-current]',toc);if(c){const y=c.offsetTop;if(y<toc.scrollTop||y>toc.scrollTop+toc.clientHeight-80)toc.scrollTop=y-160}}
$('#mn').innerHTML=ic.menu;$('#cz').innerHTML=ic.eye+'<span>Ẩn từ khoá</span>';$('#th').innerHTML=ic.sun;$('#xt').innerHTML=ic.exam+'<span>Phòng thi</span>';
$('#mn').onclick=()=>$('#mn').setAttribute('aria-expanded',toc.classList.toggle('open'));$('.shade').onclick=()=>toc.classList.remove('open');
$('#cz').onclick=()=>{ST.cloze=!ST.cloze;save();cloze(ST.cloze)};
$('#th').onclick=()=>{ST.theme=document.documentElement.dataset.theme==='dark'?'light':'dark';save();theme(ST.theme)};
const flip=k=>{if(ST.cloze&&!k.closest('.stage')){k.classList.toggle('on');k.setAttribute('aria-label',k.classList.contains('on')?k.textContent:'Từ khoá đang ẩn, bấm để hiện')}};
document.addEventListener('click',e=>{const k=e.target.closest('.k');if(k)flip(k)});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&(e.target.classList.contains('k')||e.target.classList.contains('tap'))){e.preventDefault();e.target.classList.contains('k')?flip(e.target):e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))}if(e.key==='Escape')toc.classList.remove('open')});
theme(ST.theme||document.documentElement.dataset.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'));
addEventListener('hashchange',route);route();
