function blocks(a,many){return a.map(b=>{const[t,x,y,z]=b;
 if(t==='h')return`<h3>${gold(x)}</h3>`;if(t==='p')return`<p>${gold(x)}</p>`;
 if(t==='q')return`<blockquote><b>${x}</b>${gold(y)}</blockquote>`;
 if(t==='n')return`<p class="note"><b>Ghi nhớ.</b> ${gold(x)}</p>`;if(t==='e')return`<p class="eg"><b>Ví dụ.</b> ${gold(x)}</p>`;
 if(t==='l'||t==='o'){const g=t==='l'?'ul':'ol';return`<${g}>${x.map(i=>`<li>${gold(i)}</li>`).join('')}</${g}>`}
 if(t==='c')return`<div class="cards">${x.map(i=>`<div><h4>${gold(i[0])}</h4><p>${gold(i[1])}</p></div>`).join('')}</div>`;
 if(t==='t')return`<div class="tw stk"><table>${x?`<caption>${x}</caption>`:''}<thead><tr>${y.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${z.map(r=>`<tr>${r.map((c,i)=>i?`<td data-l="${y[i].replace(/"/g,'&quot;')}">${gold(c)}</td>`:`<th scope="row">${gold(c)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
 if(t==='d')return`<details ${many?'':'open'}><summary>${x}</summary><div>${blocks(y)}</div></details>`;return''}).join('')}

const POOL=[...ALL.flatMap(s=>s.quiz.map((q,k)=>({id:s.id+':'+k,ch:s.ch,s:s.id,q,kind:'kt'}))),...CASES.map((c,k)=>({id:'case:'+k,ch:c[0],s:c[1],q:c.slice(2),kind:'th'})),...TF.map((c,k)=>({id:'tf:'+k,ch:c[0],s:c[1],stem:c[2],items:c[3],kind:'ds'}))];
const EX={src:'all',ch:0,n:20};
function examHome(){const opt=(k,l)=>`<div class="row">${l.map(([v,t])=>`<button class="tb" data-k="${k}" data-v="${v}" aria-pressed="${String(EX[k])===String(v)}">${t}</button>`).join('')}</div>`;
 const cnt=pick().length;
 main.innerHTML=`<h1>Phòng thi</h1><p class="lead">Ngân hàng ${POOL.length} câu, gồm câu kiến thức, câu tình huống và cụm Đúng/Sai 4 ý. Mỗi lần thi là một đề khác nhau.</p><div class="opt"><fieldset><legend>Loại câu</legend>${opt('src',[['all','Tổng hợp'],['th','Chỉ tình huống'],['ds','Chỉ Đúng/Sai'],['wrong',`Câu từng sai (${SV.wrong.length})`]])}</fieldset><fieldset><legend>Phạm vi</legend>${opt('ch',[[0,'Cả 3 chương'],[1,'Chương 1'],[2,'Chương 2'],[3,'Chương 3']])}</fieldset><fieldset><legend>Số câu tối đa</legend>${opt('n',[[10,'10 câu'],[20,'20 câu'],[40,'40 câu']])}</fieldset><div><button class="btn" id="go" ${cnt?'':'disabled'}>Làm đề ${Math.min(cnt,EX.n)} câu trong ${Math.min(cnt,EX.n)} phút</button></div>${cnt?'':'<p>Chưa có câu nào trong nhóm này. Chọn phạm vi khác.</p>'}</div>`;
 $$('[data-k]').forEach(b=>b.onclick=()=>{EX[b.dataset.k]=isNaN(b.dataset.v)?b.dataset.v:+b.dataset.v;examHome()});$('#go').onclick=()=>runExam(shuf(pick()).slice(0,EX.n))}
function pick(){return POOL.filter(p=>(!EX.ch||p.ch===EX.ch)&&(EX.src==='all'||(EX.src==='wrong'?SV.wrong.includes(p.id):p.kind===EX.src)))}
const TFS=[0,.1,.25,.5,1];
function runExam(L){const A=L.map(p=>p.items?[null,null,null,null]:null),O=L.map(()=>shuf([0,1,2,3]));let c=0,left=L.length*60,over=false;
 const done=i=>L[i].items?A[i].every(x=>x!==null):A[i]!==null;
 const pt=i=>L[i].items?TFS[L[i].items.filter((x,k)=>A[i][k]===x[1]).length]:+(A[i]===0);
 const clock=()=>`${left/60|0}:${String(left%60).padStart(2,'0')}`;
 function draw(){const p=L[c];main.innerHTML=`<p class="crumb">Câu ${c+1} trên ${L.length}${over?'':`. Còn lại <b id="ck">${clock()}</b>`}</p><div class="nav">${L.map((_,i)=>`<button data-i="${i}" aria-label="Câu ${i+1}" class="${i===c?'c ':''}${over?(pt(i)===1?'g':'w'):done(i)?'d':''}">${i+1}</button>`).join('')}</div>
  <div class="q">${p.items?`<h4><small>Đúng hay Sai</small>${p.stem}</h4><div class="tf">${p.items.map((x,k)=>`<div><p>${'abcd'[k]}) ${x[0]}${over?`<small>${x[2]}</small>`:''}</p><div class="yn">${[true,false].map(v=>`<button data-t="${k}" data-v="${v}" ${over?'disabled':''} class="${over?(x[1]===v?'ok':A[c][k]===v?'no':''):A[c][k]===v?'sel':''}">${v?'Đúng':'Sai'}</button>`).join('')}</div></div>`).join('')}</div>`
  :`<h4>${p.q[0]}</h4><div class="op">${O[c].map((o,i)=>`<button data-o="${o}" ${over?'disabled':''} class="${over?(o===0?'ok':A[c]===o?'no':''):A[c]===o?'sel':''}"><b>${'ABCD'[i]}</b><span>${p.q[o+1]}</span></button>`).join('')}</div>${over?`<div class="ex"><b>${A[c]===null?'Bạn chưa trả lời.':A[c]===0?'Chính xác.':'Chưa đúng.'}</b> ${p.q[5]}</div>`:''}`}${over?`<p><button class="tb" data-film="${p.s}">Xem lại cảnh phim</button></p>`:''}</div>
  <div class="pn"><button class="btn alt" id="pv" ${c?'':'disabled'}>Câu trước</button>${c<L.length-1?'<button class="btn" id="nx">Câu sau</button>':''}${over?'<button class="btn alt" id="sum">Xem kết quả</button>':'<button class="btn alt" id="sub">Nộp bài</button>'}</div>`;
  const fl=$('[data-film]');if(fl)fl.onclick=()=>{close();toFilm(fl.dataset.film)};$$('[data-i]').forEach(b=>b.onclick=()=>{c=+b.dataset.i;draw()});$('#pv').onclick=()=>{c--;draw()};if($('#nx'))$('#nx').onclick=()=>{c++;draw()};
  if(over){$('#sum').onclick=result;return}
  $$('[data-o]').forEach(b=>b.onclick=()=>{A[c]=+b.dataset.o;draw()});$$('[data-t]').forEach(b=>b.onclick=()=>{A[c][b.dataset.t]=b.dataset.v==='true';draw()});
  let sure=false;$('#sub').onclick=e=>{const m=L.filter((_,i)=>!done(i)).length;if(m&&!sure){sure=true;e.target.textContent=`Còn ${m} câu trống. Bấm lần nữa để nộp`;return}finish()}}
 function finish(){if(over)return;over=true;stop();L.forEach((p,i)=>setWrong(p.id,pt(i)===1));result()}
 function result(){const sum=L.reduce((a,_,i)=>a+pt(i),0),sc=(sum/L.length*10);const by=[1,2,3].map(k=>{const I=L.map((p,i)=>i).filter(i=>L[i].ch===k);return[k,I.length,I.reduce((a,i)=>a+pt(i),0)]}).filter(x=>x[1]);
  main.innerHTML=`<h1>Kết quả</h1><p class="big">${sc.toFixed(1).replace('.',',')}</p><p class="lead">${L.filter((_,i)=>pt(i)===1).length}/${L.length} câu đúng trọn vẹn. Cụm Đúng/Sai tính 0,1; 0,25; 0,5; 1,0 theo số ý đúng.</p><div class="opt">${by.map(b=>`<div><b>Chương ${b[0]}: ${Math.round(b[2]/b[1]*100)}%</b><div class="bar"><i style="transform:scaleX(${b[2]/b[1]})"></i></div></div>`).join('')}</div><div class="pn"><button class="btn" id="rv">Xem lại từng câu</button><button class="btn alt" id="nw">Làm đề khác</button></div>`;
  $('#rv').onclick=()=>{c=Math.max(0,L.findIndex((_,i)=>pt(i)<1));draw()};$('#nw').onclick=examHome;top0()}
 const stop=every(1000,()=>{left--;const k=$('#ck');if(k)k.textContent=clock();if(left<=0)finish()});draw();top0()}


const shadow=(host,cls)=>{const r=host.shadowRoot||host.attachShadow({mode:'open'});r.innerHTML=`<style>${KHOCSS}</style><div class="bd0 ${cls}"><main></main></div>`;r.host.dataset.theme=document.documentElement.dataset.theme;return r};
const wake=e=>{const t=e.target;if((e.key==='Enter'||e.key===' ')&&t.classList&&(t.classList.contains('tap')||t.classList.contains('k'))){e.preventDefault();t.dispatchEvent(new MouseEvent('click',{bubbles:true}))}};
const top0=()=>{document.querySelector('#modal').scrollTop=0};let back;
function open(title){clean();back=document.activeElement;ST.modal=true;const m=document.querySelector('#modal');m.hidden=false;document.querySelector('#mTitle').textContent=title;const h=document.querySelector('#mhost');h.innerHTML='<div></div>';root=shadow(h.firstChild,'');root.addEventListener('keydown',wake);main=$('main');top0();document.querySelector('#mClose').focus()}
function close(){clean();ST.modal=false;document.querySelector('#modal').hidden=true;document.querySelector('#mhost').innerHTML='';back&&back.focus&&back.focus()}
function toFilm(id){for(let c=0;c<CHAPTERS.length;c++){const i=CHAPTERS[c].scenes.findIndex(s=>s.sec.id===id);if(i>=0){document.querySelector('#startOv').hidden=true;ST.started=true;loadScene(c,i,true);return}}}
return{close,exam(){open('Phòng thi');examHome()},
 lab(s){open('Tự tay thử: '+s.title);main.innerHTML='<section class="stage"></section><p class="lead" style="margin-top:18px">Chạm, kéo, bấm các nút trong khung để tự kiểm chứng kiến thức. Bấm Đóng để quay lại phim.</p>';LAB[s.lab]($('.stage'))},
 book(host,s,mask){host.innerHTML='<div></div>';const r=shadow(host.firstChild,'mini'+(mask?' cloze':''));r.querySelector('main').innerHTML=`<p class="crumb">Mục ${s.num}, giáo trình tr. ${s.pg}${mask?'. Chạm vào ô vàng để hiện từ khoá':''}</p><h2>${s.title}</h2><section class="know">${blocks(s.body,true)}</section>`;
  r.querySelectorAll('.k').forEach(k=>{if(mask){k.tabIndex=0;k.setAttribute('role','button');k.setAttribute('aria-label','Từ khoá đang ẩn, bấm để hiện');k.onclick=()=>{k.classList.toggle('on');k.removeAttribute('aria-label')}}});r.addEventListener('keydown',wake)},
 theme(t){document.querySelectorAll('#mhost>div,#npane>div').forEach(h=>{if(h.shadowRoot)h.dataset.theme=t})}}
})();
