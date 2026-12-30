// Sinh file lý thuyết từ src/c1-3.js. Dùng: node build.js ra.docx [trang.json]
const fs=require('fs'),vm=require('vm');
const D=require('docx');
const {Paragraph:P,TextRun:R,Table,TableRow,TableCell,WidthType:W,ShadingType,BorderStyle:B,AlignmentType:A,HeadingLevel:H}=D;
const c={};vm.createContext(c);const CH=[1,2,3].map(n=>{vm.runInContext(fs.readFileSync(`${__dirname}/../src/c${n}.js`,'utf8'),c);return vm.runInContext('C'+n,c)});
const trang=process.argv[3]?JSON.parse(fs.readFileSync(process.argv[3])):{};
const TEN=['Những vấn đề chung về đánh giá trong giáo dục','Hình thức và phương pháp đánh giá','Công cụ và kế hoạch đánh giá'];
const DOI={'khai-niem':'Đo lường, kiểm tra, trắc nghiệm, đánh giá','thuong-xuyen':'Đánh giá thường xuyên','triet-li':'3 triết lí đánh giá của Earl','kt-viet':'Phương pháp kiểm tra viết','de-kiem-tra':'Công cụ 3: Đề kiểm tra, quy trình 6 bước','ke-hoach':'Lập kế hoạch đánh giá theo 4 bước'};
const F='Times New Roman',MAU='9E3A1F',NEN='FBE9E0',RONG=9638;
const run=(s,o={})=>String(s).split(/\[\[|\]\]/).map((t,i)=>new R({text:t,...o,bold:i%2==1||o.bold}));
let so=0;const p=(s,o={},r)=>new P({children:run(s,r),...o});
const ke={style:B.SINGLE,size:4,color:'D9A48E'},vien={top:ke,bottom:ke,left:ke,right:ke};
function bang(t,dau,hang){const n=Math.max(dau.length,...hang.map(h=>h.length));
  const dai=Array.from({length:n},(_,j)=>Math.min(60,Math.max(9,...[dau,...hang].map(h=>String(h[j]??'').length)))),T=dai.reduce((a,b)=>a+b);
  let w=dai.map(x=>Math.floor(RONG*x/T));w=w.map((x,j)=>Math.max(x,[dau,...hang].some(h=>String(h[j]??'').length>3)?1300:800));w[w.indexOf(Math.max(...w))]+=RONG-w.reduce((a,b)=>a+b);
  const o=(s,j,th)=>new TableCell({width:{size:w[j],type:W.DXA},borders:vien,margins:{top:60,bottom:60,left:100,right:100},shading:th?{type:ShadingType.CLEAR,fill:NEN,color:'auto'}:undefined,children:[new P({children:run(s??'',{size:23,bold:th}),spacing:{before:0,after:0,line:264}})]});
  return[...(t?[p(t,{keepNext:true,spacing:{before:160,after:80}},{bold:true,color:MAU})]:[]),new Table({width:{size:RONG,type:W.DXA},columnWidths:w,rows:[...(dau.some(Boolean)?[new TableRow({tableHeader:true,cantSplit:true,children:Array.from({length:n},(_,j)=>o(dau[j],j,true))})]:[]),...hang.map(h=>new TableRow({cantSplit:true,children:Array.from({length:n},(_,j)=>o(h[j],j,false))}))]}),new P({children:[],spacing:{before:0,after:80,line:200}})]}
function khoi(b){const[k,x,y,z]=b;switch(k){
  case'h':return[new P({heading:H.HEADING_3,children:run(x)})];
  case'p':return[p(x)];
  case'q':return[p(y,{indent:{left:340},border:{left:{style:B.SINGLE,size:14,color:'E3A78F',space:10}},children:[new R({text:x+': ',bold:true,italics:true}),...run(y,{italics:true})]})];
  case'n':return[p(x,{shading:{type:ShadingType.CLEAR,fill:NEN,color:'auto'},indent:{left:120,right:120}})];
  case'e':return[p(x,{indent:{left:340},children:[new R({text:'Ví dụ. ',bold:true,color:MAU}),...run(x)]})];
  case'c':return x.map(([a,...r])=>p('',{spacing:{before:0,after:90},indent:{left:340},children:[new R({text:a.replace(/[.:]$/,'')+(/[?!…]$/.test(a)?' ':'. '),bold:true}),...run(r.join(' '))]}));
  case'l':return x.map(s=>p(s,{numbering:{reference:'cham',level:0},spacing:{before:0,after:60}}));
  case'o':so++;{const i=so;return x.map(s=>p(s,{numbering:{reference:'so',level:0,instance:i},spacing:{before:0,after:60}}))}
  case't':return bang(x,y,z);
  case'd':return[new P({heading:H.HEADING_3,children:run(x)}),...y.flatMap(khoi)];}
  throw Error('khối lạ '+k)}
const ten=s=>DOI[s.id]||s.title,num=s=>s.num.replace(/ – /g,'–');
const muc=(t,id,dam)=>new P({spacing:{before:dam?100:0,after:20,line:264},indent:{left:dam?0:340,right:500},tabStops:[{type:D.TabStopType.RIGHT,position:RONG,leader:D.LeaderType.DOT}],children:[new D.InternalHyperlink({anchor:id,children:[new R({text:t,bold:dam})]}),new R({text:'\t'}),new D.PageReference(id)]});
const mk=(id,o)=>new P({...o,children:[new D.Bookmark({id,children:o.children})]});
const dau=[new P({heading:H.TITLE,children:[new R('Lý thuyết Đánh giá trong giáo dục')]}),
 p('Tài liệu ôn thi kết thúc học phần, soạn theo giáo trình, đủ ba chương. Chữ in đậm là từ khoá cần nhớ. Số trang ghi dưới mỗi mục là trang trong giáo trình để bạn mở ra đối chiếu.'),
 p('[[Viết tắt:]] HS học sinh; GV giáo viên; ĐG đánh giá; NL, PC năng lực, phẩm chất; YCCĐ yêu cầu cần đạt; TNKQ trắc nghiệm khách quan; TT thông tư; KHTN Khoa học tự nhiên; LS&ĐL Lịch sử và Địa lí; HK học kì; VD ví dụ.'),
 ...bang('Điểm từng phần trong đề minh hoạ của trường',['Phần','Số câu','Điểm'],[['Chương 1','21 câu nhiều lựa chọn','4,2'],['Chương 2','7 câu nhiều lựa chọn','1,4'],['Chương 3','7 câu nhiều lựa chọn','1,4'],['Đúng/Sai tổng hợp (dự án nhóm, đề kiểm tra, hồ sơ học tập)','3 câu, 12 ý','3,0']]),
 p('Mục lục',{keepNext:true,spacing:{before:200,after:80}},{bold:true,size:30,color:MAU}),
 ...CH.flatMap((C,i)=>[muc(`Chương ${i+1}. ${TEN[i]}`,'chuong'+(i+1),true),...C.map(s=>muc(`${num(s)}. ${ten(s)}`,s.id))])];
const than=CH.flatMap((C,i)=>[mk('chuong'+(i+1),{heading:H.HEADING_1,pageBreakBefore:true,children:[new R(`Chương ${i+1}. ${TEN[i]}`)]}),
 ...C.flatMap(s=>[mk(s.id,{heading:H.HEADING_2,children:[new R(`${num(s)}. ${ten(s)}`)]}),p(`Giáo trình tr. ${s.pg}`,{keepNext:true,spacing:{before:0,after:100}},{italics:true,color:'6B5A55',size:23}),
  ...s.body.flatMap(khoi),new P({heading:H.HEADING_3,children:[new R('Dễ nhầm khi làm bài')]}),...khoi(['l',s.traps])])]);
const h=(size,before,after,color)=>({run:{font:F,size,bold:true,color},paragraph:{spacing:{before,after},keepNext:true}});
const so1=(ref,format,text)=>({reference:ref,levels:[{level:0,format,text,alignment:A.LEFT,style:{paragraph:{indent:{left:680,hanging:340}}}}]});
const doc=new D.Document({title:'Lý thuyết Đánh giá trong giáo dục',creator:'',styles:{default:{document:{run:{font:F,size:26,language:{value:'vi-VN'}},paragraph:{spacing:{before:0,after:120,line:300}}},title:h(44,0,160,MAU),heading1:h(36,0,200,MAU),heading2:h(30,360,60,MAU),heading3:h(26,220,80,'2B2320')}},
 numbering:{config:[so1('cham',D.LevelFormat.BULLET,'•'),so1('so',D.LevelFormat.DECIMAL,'%1.')]},
 sections:[{properties:{page:{size:{width:11906,height:16838},margin:{top:1134,bottom:1134,left:1134,right:1134}}},footers:{default:new D.Footer({children:[new P({alignment:A.CENTER,children:[new R({children:[D.PageNumber.CURRENT],size:22})]})]})},children:[...dau,...than]}]});
D.Packer.toBuffer(doc).then(async b=>{const Z=require(require.resolve('jszip',{paths:[require.resolve('docx')]}));const z=await Z.loadAsync(b);let x=await z.file('word/document.xml').async('string');
 // ghi sẵn số trang vào mục lục để mở ra là thấy
 x=x.replace(/(<w:instrText[^>]*>PAGEREF ([\w-]+)[^<]*<\/w:instrText>)(<\/w:r><w:r>)?(<w:fldChar w:fldCharType="end"\/>)/g,(m,a,id,_,e)=>`${a}<w:fldChar w:fldCharType="separate"/><w:t>${trang[id]||''}</w:t>${e}`);
 x=x.replace(/ w:dirty="true"/g,'');let bs=0,be=0;x=x.replace(/(<w:bookmarkStart[^>]*?w:id=")[^"]*/g,(m,k)=>k+(++bs)).replace(/(<w:bookmarkEnd[^>]*?w:id=")[^"]*/g,(m,k)=>k+(++be));
 z.file('word/document.xml',x);const ra=new Z();for(const f of Object.values(z.files))if(!f.dir)ra.file(f.name,await f.async('nodebuffer'),{createFolders:false});
 fs.writeFileSync(process.argv[2],await ra.generateAsync({type:'nodebuffer',compression:'DEFLATE'}))});
