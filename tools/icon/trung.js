/* Icon app: quả trứng vẽ bằng nét sáp (bút ở sap.js), khung 512. z: cỡ quả trứng trong khung */
const INK = '#33264f';
window.veNen = k => { k.ground('#ffc3dc');k.fill('M-5 -5H517V517H-5Z','#ffb4d3',[['#ff9cc5',.68],['#ffd0e3',.5,.8,13,.5]],{w:20,gap:12}); };
window.veTrung = k => {
 const egg='M262 84 C352 88 432 212 424 322 C418 424 342 476 250 472 C150 468 84 400 88 300 C92 190 172 80 262 84Z';
 const rg='M232 60 C232 20 296 20 296 60 C296 98 232 98 232 60Z',rh='M252 60 C252 44 276 44 276 60 C276 76 252 76 252 60Z';k.fill(rg,'#ffd95c',[['#ffc933',.74]]);k.fill(rh,'#ffb4d3',[]);k.line(rh,INK,9,{wob:.8});k.line(rg,INK,11.5);
 k.fill(egg,'#8fd0f2',[['#6fbce8',.76],['#b5e4fb',.5,.95,14,.55]],{w:15});k.scrib(380,390,50,80,'#4f9fd4',{a:-1,press:.6,w:9,gap:9,clip:egg});k.line(egg,INK,12.5);
 const crack='M128 262 L154 244 L150 210 L190 216 L208 186 L240 206 L268 180 L292 206 L328 190 L338 220 L376 218 L366 252 L396 272 L370 298 L388 334 L350 340 L342 372 L304 358 L274 384 L246 360 L206 376 L198 350 L156 354 L158 316 L122 296Z';
 k.fill(crack,'#ffd95c',[['#ffc933',.74]]);k.line(crack,INK,10);
 const scr='M174 236 C210 226 306 224 344 236 C354 262 354 306 344 332 C306 344 212 344 174 332 C164 306 164 262 174 236Z';
 k.fill(scr,'#fffbee',[['#f5ead2',.48,.9,15]]);k.line(scr,INK,11);
 k.scrib(192,308,18,12,'#ff8fb0',{w:5,gap:5});k.scrib(326,308,18,12,'#ff8fb0',{w:5,gap:5});
 k.dot(212,276,10,13.5,INK);k.dot(304,274,10,13.5,INK);k.line('M236 296 C238 314 256 314 259 298 C262 314 280 313 282 295',INK,9);
 [[196,416,'#fff3c2'],[256,426,'#ff8fb8'],[316,414,'#fff3c2']].forEach(([x,y,f])=>{const d=`M${x-19} ${y} C${x-19} ${y-26} ${x+19} ${y-26} ${x+19} ${y} C${x+19} ${y+25} ${x-19} ${y+25} ${x-19} ${y}Z`;k.fill(d,f,[[f,.8]]);k.line(d,INK,9)});
};
