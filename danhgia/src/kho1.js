/* ================== KHO: phòng thi, hoạt cảnh tự thao tác, giáo trình (chạy trong shadow DOM) ================== */
const KHO=(()=>{
let root=document,main;
const $=(s,r=root)=>r.querySelector(s),$$=(s,r=root)=>[...r.querySelectorAll(s)];
const calm=CALM,gold=s=>String(s).replace(/\[\[(.*?)\]\]/g,'<span class="k">$1</span>'),shuf=mix;
const ALL=[C1,C2,C3].flatMap((c,i)=>c.map(s=>Object.assign(s,{ch:i+1})));
const setWrong=(id,ok)=>{const s=new Set(SV.wrong);ok?s.delete(id):s.add(id);SV.wrong=[...s];save()};
let trash=[];const onLeave=f=>trash.push(f),clean=()=>{trash.forEach(f=>f());trash=[]};
const every=(ms,f)=>{const t=setInterval(f,ms);onLeave(()=>clearInterval(t));return()=>clearInterval(t)};
const later=(ms,f)=>{const t=setTimeout(f,ms);onLeave(()=>clearTimeout(t));return()=>clearTimeout(t)};
function tween(ms,f,done){let id,s,dead=false;const go=t=>{if(dead)return;s??=t;const p=calm?1:Math.min(1,(t-s)/ms);f(p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2);if(p<1)id=requestAnimationFrame(go);else done&&done()};id=requestAnimationFrame(go);const stop=()=>{dead=true;cancelAnimationFrame(id)};onLeave(stop);return stop}
