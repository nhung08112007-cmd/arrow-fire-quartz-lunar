/* sáp màu: từng nét tô thật, sáp bám theo thớ giấy; khung 512, vẽ ở cỡ N */
window.Sap=function(N,seed){const S=N/512;let s=seed;const rnd=()=>(s=(s*16807)%2147483647)/2147483647,j=a=>(rnd()-.5)*2*a;
const mk=()=>{const c=document.createElement('canvas');c.width=c.height=N;const g=c.getContext('2d');g.scale(S,S);g.lineCap=g.lineJoin='round';return [c,g]};
/* thớ giấy: nhiễu trơn hai tầng */
const grain=(()=>{const G=new Float32Array(N*N);for(const [cell,amp] of [[1.25*S,.62],[2.9*S,.38]]){const n=Math.ceil(N/cell)+2,T=new Float32Array(n*n).map(()=>rnd());for(let y=0;y<N;y++){const fy=y/cell,iy=fy|0,ty=fy-iy,sy=ty*ty*(3-2*ty);for(let x=0;x<N;x++){const fx=x/cell,ix=fx|0,tx=fx-ix,sx=tx*tx*(3-2*tx),a=T[iy*n+ix],b=T[iy*n+ix+1],c=T[(iy+1)*n+ix],d=T[(iy+1)*n+ix+1];G[y*N+x]+=amp*((a+(b-a)*sx)*(1-sy)+(c+(d-c)*sx)*sy)}}}return G})();
const wax=(c,press)=>{const g=c.getContext('2d'),d=g.getImageData(0,0,N,N),a=d.data;for(let i=0;i<N*N;i++){const v=a[i*4+3];if(!v)continue;const k=Math.min(1,Math.max(0,(v/255*press-grain[i])/.34+.5));a[i*4+3]=v*k}g.putImageData(d,0,0)};
const [out,o]=mk();const put=(c,al=1)=>{o.save();o.setTransform(1,0,0,1,0,0);o.globalAlpha=al;o.drawImage(c,0,0);o.restore()};
const pathEl=d=>{const e=document.createElementNS('http://www.w3.org/2000/svg','path');e.setAttribute('d',d);return e};
const API={out,rnd,
 ground(f){o.fillStyle=f;o.fillRect(0,0,512,512)},
 /* tô: lớp nền mỏng rồi nhiều nét xiên, có chỗ đè tay */
 fill(d,base,tones,{a=-.6,w=15,gap=8,press=.86,wash=1,box=[0,0,512,512]}={}){const P=new Path2D(d);let [c,g]=mk();g.fillStyle=base;g.fill(P);wax(c,1.15);o.save();o.fillStyle=base;o.globalAlpha=wash;o.fill(P);o.restore();
  tones.forEach(([col,pr=press,al=1,gp=gap*1.25,ang=a],k)=>{const [c,g]=mk();g.save();g.clip(P);g.strokeStyle=col;const L=560,dx=Math.cos(ang),dy=Math.sin(ang);for(let t=-L/1.3;t<L/1.3;t+=gp*(.7+rnd()*.6)){const cx=256-dy*t,cy=256+dx*t;let u=-L/2-60+rnd()*50;while(u<L/2+60){const len=90+rnd()*170;g.lineWidth=w*.8*(.6+rnd()*.7);g.globalAlpha=.5+rnd()*.5;g.beginPath();g.moveTo(cx+dx*u+j(3),cy+dy*u+j(3));g.quadraticCurveTo(cx+dx*(u+len/2)+j(7),cy+dy*(u+len/2)+j(7),cx+dx*(u+len)+j(3),cy+dy*(u+len)+j(3));g.stroke();u+=len*(.8+rnd()*.3)}}g.restore();wax(c,pr);put(c,al)})},
 /* nét viền: bề rộng đổi theo tay, hai lượt lệch nhau */
 line(d,col,w=11,{press=.84,wob=1.6,n=2,taper=0}={}){const e=pathEl(d),L=e.getTotalLength();const [c,g]=mk();g.fillStyle=col;for(let k=0;k<n;k++){const ph=rnd()*9,p2=rnd()*9,ox=j(k?1.6:0),oy=j(k?1.6:0),ww=w*(k?.62:1);for(let t=0;t<=L;t+=1.1){const q=e.getPointAtLength(t),T=taper?Math.min(1,.45+Math.min(t,L-t)/taper):1,r=ww/2*T*(1+.26*Math.sin(t/31+ph)+.12*Math.sin(t/11+p2)+j(.07));g.globalAlpha=.72+.28*Math.sin(t/17+p2);g.beginPath();g.arc(q.x+ox+wob*Math.sin(t/24+p2),q.y+oy+wob*Math.cos(t/29+ph),r,0,7);g.fill()}}wax(c,press);put(c)},
 /* mắt: chấm đặc, mép hơi tay */
 dot(x,y,a,b,col){const [c,g]=mk();g.fillStyle=col;g.beginPath();for(let i=0;i<=40;i++){const t=i/40*6.2832,m=1+.035*Math.sin(t*3+x);g.lineTo(x+Math.cos(t)*a*m,y+Math.sin(t)*b*m)}g.fill();wax(c,1.15);put(c)},
 /* mảng nét gạch ngắn: bóng, má */
 scrib(x,y,rx,ry,col,{a=-.6,w=7,gap=6,press=.72,al=1,clip=''}={}){const d=`M${x-rx} ${y} A${rx} ${ry} 0 1 0 ${x+rx} ${y} A${rx} ${ry} 0 1 0 ${x-rx} ${y}Z`;const P=new Path2D(d),[c,g]=mk();if(clip)g.clip(new Path2D(clip));g.strokeStyle=col;const dx=Math.cos(a),dy=Math.sin(a);for(let t=-rx;t<rx;t+=gap){const k=Math.sqrt(Math.max(0,1-(t/rx)**2)),h=ry*k*(.85+rnd()*.3);g.lineWidth=w*(.8+rnd()*.4);g.beginPath();g.moveTo(x+t-dx*h*.5+j(1.5),y+h*.9);g.lineTo(x+t+dx*h*.5+j(1.5),y-h*.9);g.stroke()}wax(c,press);put(c,al)}
};return API};
