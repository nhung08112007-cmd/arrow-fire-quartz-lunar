// Vẽ mindmap từ noidung.txt ra PDF + PNG. Dùng: node build.js
const fs=require('fs'),{chromium}=require('playwright');const f=n=>fs.readFileSync(__dirname+'/../src/fonts/'+n).toString('base64');
const C=[];for(const l of fs.readFileSync(__dirname+'/noidung.txt','utf8').split('\n')){if(l.startsWith('# '))C.push({t:l.slice(2).split('|'),s:[]});else if(l.startsWith('== ')){const m=l.slice(3).match(/^(\S+) (.*)/);C.at(-1).s.push({n:m[1],t:m[2],y:[]})}else if(l){const i=l.indexOf(': ');C.at(-1).s.at(-1).y.push([l.slice(0,i),l.slice(i+2).split(' | ')])}}
const face=(n,w,a)=>a.map(x=>`@font-face{font-family:"${n}";font-weight:${w};src:url(data:font/woff2;base64,${f(x)})${x.includes('vietnamese')?';unicode-range:U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0309,U+0323,U+1EA0-1EF9':''}}`).join('');
const css=face('B',400,['be-vietnam-pro-latin-400-normal.woff2','be-vietnam-pro-vietnamese-400-normal.woff2'])+face('B',600,['be-vietnam-pro-latin-600-normal.woff2','be-vietnam-pro-vietnamese-600-normal.woff2'])+face('L','100 900',['lexend-latin-wght-normal.woff2','lexend-vietnamese-wght-normal.woff2']);
function ve(C){const MAU=[['#e8795a','#fde3da'],['#d99a1f','#fdeec9'],['#3f9b83','#d9f0e8'],['#5b7fc7','#e0e9fa'],['#a56bb0','#f2e2f4'],['#cf5f86','#fbe0e9']];
 const cv=document.createElement('canvas').getContext('2d'),do_=(t,ft)=>{cv.font=ft;return cv.measureText(t).width};
 const FL='600 19px B',FT='400 19px B',H=28,GY=12,GS=34,esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
 return C.map((c,ci)=>{c.s.forEach((s,i)=>{s.m=MAU[i%6];s.y=s.y.map(([a,b])=>({a,b,h:b.length*H,w:do_(a,FL),wb:Math.max(...b.map(x=>do_(x,FT)))}));s.h=Math.max(70,s.y.reduce((t,y)=>t+y.h+GY,-GY));s.wa=Math.max(...s.y.map(y=>y.w));s.wb=Math.max(...s.y.map(y=>y.wb));s.ws=Math.max(do_(s.t,'600 21px L'),60)+36});
  // chia hai bên theo thứ tự: bên phải trước, sao cho cân
  const tong=c.s.reduce((t,s)=>t+s.h+GS,0);let k=0,a=0;while(k<c.s.length&&Math.abs(a+c.s[k].h+GS-tong/2)<=Math.abs(a-tong/2)){a+=c.s[k].h+GS;k++}
  const ben=[c.s.slice(0,k),c.s.slice(k)],cao=ben.map(b=>b.reduce((t,s)=>t+s.h+GS,-GS)),HH=Math.max(...cao)+110;
  const rong=ben.map(b=>Math.max(...b.map(s=>s.ws))+44+Math.max(...b.map(s=>s.wa+34+s.wb)));const R=190,GAP=100;
  const W=rong[0]+rong[1]+2*(R+GAP)+100,cx=50+rong[1]+GAP+R,cy=HH/2;let L='',T='';
  ben.forEach((b,bi)=>{const d=bi?-1:1,anc=bi?'end':'start',dan=cao[bi]<HH-110?(HH-110-cao[bi])/Math.max(1,b.length-1):0;let y=55;const wsm=Math.max(...b.map(s=>s.ws));
   b.forEach((s,i)=>{const [m,n]=s.m,sy=y+s.h/2,x0=cx+d*R*.8,x1=cx+d*(R+GAP),xe=x1+d*s.ws;
    const y0=cy+(i-(b.length-1)/2)*16;L+=`<path d="M${x0} ${y0}C${x0+d*120} ${y0} ${x1-d*110} ${sy} ${x1+d*8} ${sy}" stroke="${m}" stroke-width="8" filter="url(#sap)"/>`;
    T+=`<g filter="url(#sap)"><rect x="${bi?xe:x1}" y="${sy-34}" width="${s.ws}" height="68" rx="24" fill="${n}" stroke="${m}" stroke-width="3"/></g><text x="${(x1+xe)/2}" y="${sy-9}" text-anchor="middle" font="" style="font:500 15px L" fill="#5b4d63">${s.n}</text><text x="${(x1+xe)/2}" y="${sy+16}" text-anchor="middle" style="font:600 21px L" fill="#33283d">${esc(s.t)}</text>`;
    let yy=y+(s.h-(s.y.reduce((t,q)=>t+q.h+GY,-GY)))/2;const xa=xe+d*44,xb=xa+d*(s.wa+34);
    s.y.forEach(q=>{const my=yy+q.h/2;L+=`<path d="M${xe} ${sy}C${xe+d*26} ${sy} ${xa-d*30} ${my} ${xa-d*6} ${my}" stroke="${m}" stroke-width="2.6"/>`;
     T+=`<text x="${xa}" y="${my+6}" text-anchor="${anc}" style="font:${FL}" fill="#33283d">${esc(q.a)}</text>`;
     const xl=xa+d*(q.w+8);L+=`<path d="M${xl} ${my}H${xb-d*12}" stroke="${m}" stroke-width="1.6" stroke-dasharray="1 6"/>`;
     if(q.b.length>1)L+=`<path d="M${xb-d*4} ${yy+3}q${-d*7} 0 ${-d*7} 7V${yy+q.h-10}q0 7 ${d*7} 7" stroke="${m}" stroke-width="2"/>`;
     q.b.forEach((t,j)=>{T+=`<text x="${xb+d*4}" y="${yy+j*H+21}" text-anchor="${anc}" style="font:${FT}" fill="#33283d">${esc(t)}</text>`});yy+=q.h+GY});
    y+=s.h+GS+dan})});
  const mat=`<g filter="url(#sap)"><ellipse cx="${cx}" cy="${cy}" rx="${R}" ry="118" fill="#ffd9c9" stroke="#e8795a" stroke-width="5"/></g><text x="${cx}" y="${cy-42}" text-anchor="middle" style="font:700 36px L" fill="#33283d">${c.t[0]}</text><text x="${cx}" y="${cy-10}" text-anchor="middle" style="font:500 21px L" fill="#33283d">${c.t[1]}</text><g fill="#33283d"><ellipse cx="${cx-26}" cy="${cy+22}" rx="5" ry="7"/><ellipse cx="${cx+26}" cy="${cy+22}" rx="5" ry="7"/></g><path d="M${cx-10} ${cy+30}q10 11 20 0" stroke="#33283d" stroke-width="3.5"/><g fill="#f2857c" opacity=".55"><ellipse cx="${cx-48}" cy="${cy+36}" rx="12" ry="7"/><ellipse cx="${cx+48}" cy="${cy+36}" rx="12" ry="7"/></g><text x="${cx}" y="${cy+74}" text-anchor="middle" style="font:500 16px B" fill="#7a3a22">${c.t[2]}/35 trong đề minh hoạ</text>`;
  return{w:Math.ceil(W),h:Math.ceil(HH),svg:`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${Math.ceil(W)} ${Math.ceil(HH)}" width="${Math.ceil(W)}" height="${Math.ceil(HH)}" fill="none" stroke-linecap="round"><filter id="sap" x="-10%" y="-20%" width="120%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="2" seed="3" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="4"/></filter>${L}${T.replace(/ font=""/g,'')}${mat}</svg>`}})}
(async()=>{const b=await chromium.launch(),p=await b.newPage({deviceScaleFactor:2});await p.setContent(`<style>${css}</style><p style="font:400 9px B">ă<b style="font:600 9px B">ăa</b><i style="font:600 9px L">ăa</i>a`);await p.evaluate(()=>document.fonts.ready);
 const M=await p.evaluate(`(${ve})(${JSON.stringify(C)})`);
 for(const [i,m] of M.entries()){console.log(m.w,m.h,(m.w/m.h).toFixed(2));await p.setViewportSize({width:m.w,height:m.h});await p.evaluate(s=>{document.body.style.cssText='margin:0;background:#fff';document.body.innerHTML=s},m.svg);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:`${__dirname}/mindmap-chuong-${i+1}.png`})}
 const px=1587,py=1122; // A3 ngang
 await p.evaluate(([M,px,py])=>{document.body.innerHTML=M.map(m=>`<div style="width:${px}px;height:${py}px;display:grid;place-items:center;break-after:page;overflow:hidden">${m.svg.replace(/width="\d+" height="\d+" fill="none"/,`style="width:${px-40}px;height:${py-40}px" fill="none"`)}</div>`).join('')},[M,px,py]);
 await p.pdf({path:__dirname+'/Mindmap-Danh-gia-trong-giao-duc.pdf',width:'420mm',height:'297mm',printBackground:true,margin:{top:0,left:0,right:0,bottom:0}});await b.close()})();
