"""Sinh thu/gloss.js (nghĩa từng từ trong lời thoại) và thu/font.css (font đã cắt gọn, nhúng thẳng).
Chạy: python3 tools/thu/build.py <thư mục chứa gói @fontsource fp/ và vt/ đã giải nén>   (cần fonttools, brotli)
Font: Fusion Pixel 12px (OFL 1.1, TakWolf), VT323 (OFL 1.1, Peter Hull)."""
import re, json, sys, base64, glob, io, subprocess
from fontTools.ttLib import TTFont
from fontTools import subset
R = __file__.rsplit('/tools/', 1)[0]; src = ''.join(open(f, encoding='utf8').read() for f in sorted(glob.glob(R + '/thu/case*.js'))) + open(R + '/thu/game.js', encoding='utf8').read()
OV = {'话': ['huà', 'lời nói'], '杯': ['bēi', 'cốc (lượng từ)'], '地图': ['dìtú', 'bản đồ'], '只': ['zhǐ', 'chỉ'], '绵绵': ['Miánmian', 'Miên Miên (tên)'], '青青': ['Qīngqing', 'Thanh Thanh (tên)'], '花店': ['huādiàn', 'tiệm hoa'], '二楼': ['èr lóu', 'tầng hai'], '小声': ['xiǎoshēng', 'nhỏ tiếng'], '唱歌': ['chànggē', 'hát'], '有时候': ['yǒu shíhou', 'có lúc'], '还书': ['huán shū', 'trả sách'], '首': ['shǒu', 'bài (lượng từ cho bài hát)'], '关': ['guān', 'tắt; đóng'], '开': ['kāi', 'mở, bật'], '借来': ['jièlái', 'mượn về'], '日子': ['rìzi', 'ngày'], '好听': ['hǎotīng', 'hay, dễ nghe'], '听一听': ['tīng yi tīng', 'nghe thử'], '不行': ['bùxíng', 'không được'], '小小': ['xiǎoxiǎo', 'nho nhỏ'], '绿色': ['lǜsè', 'màu xanh lá'], '忘记还': None, '案子': ['ànzi', 'vụ án'], '不见': ['bú jiàn', 'biến mất, không thấy'], '没了': ['méi le', 'không còn nữa'], '没': ['méi', 'không, chưa'], '了': ['le', '(trợ từ) đã, rồi'], '把': ['bǎ', 'cái (lượng từ cho ô, ghế); đưa tân ngữ lên trước động từ'], '过': ['guo', '(trợ từ) đã từng'], '着': ['zhe', '(trợ từ) đang'], '得': ['de', '(trợ từ nối động từ với mức độ)'], '还': ['hái', 'vẫn, còn'], '上': ['shang', 'trên'], '里': ['li', 'trong'], '里面': ['lǐmiàn', 'bên trong'], '面包店': ['miànbāodiàn', 'tiệm bánh mì'], '拿走': ['názǒu', 'lấy đi'], '修好': ['xiūhǎo', 'sửa xong, sửa được'], '写好': ['xiěhǎo', 'viết xong'], '帮帮': ['bāngbang', 'giúp một tay'], '看看': ['kànkan', 'xem thử'], '问问': ['wènwen', 'hỏi thử'], '想一想': ['xiǎng yi xiǎng', 'nghĩ thử'], '看一看': ['kàn yi kàn', 'nhìn thử'], '没想到': ['méi xiǎngdào', 'không ngờ'], '看不见': ['kàn bu jiàn', 'không nhìn thấy'], '找到': ['zhǎodào', 'tìm thấy'], '怎么了': ['zěnme le', 'bị làm sao'], '什么样': ['shénmeyàng', 'trông thế nào'], '地上': ['dìshang', 'dưới đất'], '红': ['hóng', 'đỏ'], '红色': ['hóngsè', 'màu đỏ'], '都': ['dōu', 'đều, toàn là'], '东西': ['dōngxi', 'đồ, thứ'], '生日快乐': ['shēngrì kuàilè', 'chúc mừng sinh nhật'], '信': ['xìn', 'thư'], '封': ['fēng', 'lá (lượng từ cho thư)'], '张': ['zhāng', 'tấm (lượng từ)'], '双': ['shuāng', 'đôi'], '圆圆': ['Yuányuan', 'Viên Viên (tên)'], '老高': ['Lǎo Gāo', 'Lão Cao (tên)'], '小黑': ['Xiǎo Hēi', 'Tiểu Hắc (tên)'], '信信': ['Xìnxin', 'Tín Tín (tên)'], '分': ['fēn', 'phút'], '点': ['diǎn', 'giờ'], '就': ['jiù', 'thì, ngay, chính'], '会': ['huì', 'sẽ; biết'], '钟表店': ['zhōngbiǎodiàn', 'tiệm đồng hồ'], '有点儿': ['yǒudiǎnr', 'hơi, có chút'], '一点儿': ['yìdiǎnr', 'một chút'], '点儿': ['diǎnr', 'một chút'], '呢': ['ne', '(trợ từ hỏi) thế, đâu'], '啊': ['a', 'à, mà'], '嗯': ['ǹg', 'hả, ừm'], '动': ['dòng', 'cử động'], '事': ['shì', 'việc, chuyện'], '跟': ['gēn', 'với'], '件': ['jiàn', '(lượng từ cho việc, áo)'], '说': ['shuō', 'nói'], '说话': ['shuōhuà', 'nói chuyện'], '写信': ['xiě xìn', 'viết thư'], '里没有': None, '送给': ['sònggěi', 'tặng cho'], '出门': ['chūmén', 'ra khỏi nhà'], '修': ['xiū', 'sửa'], '丢': ['diū', 'mất, làm rơi'], '洗': ['xǐ', 'giặt, rửa'], '脸': ['liǎn', 'mặt'], '头': ['tóu', 'đầu'], '哪': ['nǎ', 'nào'], '次': ['cì', 'lần'], '来过': ['láiguo', 'đã tới'], '出去过': ['chūqùguo', 'đã ra ngoài'], '走过': ['zǒuguò', 'đi qua'], '日历': ['rìlì', 'lịch'], '还有': ['háiyǒu', 'còn nữa'], '不会': ['bú huì', 'sẽ không; không biết'], '老高的': None, '人是': None, '上个星期': ['shàng ge xīngqī', 'tuần trước'], '那个': ['nàge', 'cái đó'], '这么多': ['zhème duō', 'nhiều thế này'], '下雨天': ['xiàyǔtiān', 'ngày mưa'], '下大雨': ['xià dàyǔ', 'mưa to'], '看见': ['kànjiàn', 'nhìn thấy'], '一定': ['yídìng', 'chắc chắn'], '大家': ['dàjiā', 'mọi người'], '邮局': ['yóujú', 'bưu cục']}
A = json.loads(subprocess.run(['node', '-e', 'const fs=require("fs");const o=new Function(fs.readFileSync("dao/words1.js","utf8")+fs.readFileSync("dao/words2.js","utf8")+";return [...W1,...W2]")();console.log(JSON.stringify(o.map(a=>[a[0],a[1],a[6],a[3]])))'], cwd=R, capture_output=True, text=True).stdout)
D = {}; L = {}
for w, py, vi, l in A:
    D.setdefault(w, [py, vi[:1].lower() + vi[1:]]); L[w] = min(L.get(w, 9), l)
for k, v in OV.items():
    if v: D[k] = v
for k in ('本地', '图', '不下', '的话', '关门', '关灯', '开灯', '借书', '关好', '写着', '个人', '别看', '人是'): D.pop(k, None)
G = {}; miss = set(); high = {}
for s in re.findall(r"'([^']*[\u4e00-\u9fff][^']*)'", src):
    for part in re.findall('[\u4e00-\u9fff]+', s.replace('{', '|').replace('}', '|')):
        i = 0
        while i < len(part):
            for n in range(6, 0, -1):
                w = part[i:i + n]
                if len(w) == n and w in D: G[w] = D[w]; i += n; high.setdefault(L.get(w, 0), set()).add(w); break
            else: miss.add(part[i]); i += 1
open(R + '/thu/gloss.js', 'w', encoding='utf8').write('/* sinh bằng tools/thu/build.py: từ → [pinyin, nghĩa] */\nconst GLOSS = ' + json.dumps(G, ensure_ascii=False, separators=(',', ':')) + ';\n')
print(len(G), 'từ; thiếu:', ''.join(miss)); print('trên HSK 3:', {k: ' '.join(v) for k, v in high.items() if k > 3}); print('ngoài danh sách:', ' '.join(high.get(0, [])))
F = sys.argv[1]; css = '/* Fusion Pixel 12px (OFL 1.1, TakWolf) và VT323 (OFL 1.1, Peter Hull), đã cắt gọn */\n'
def cut(f, chars):
    o = subset.Options(); o.flavor = 'woff2'; o.layout_features = ['*']; t = TTFont(f); z = subset.Subsetter(o); z.populate(text=chars); z.subset(t); b = io.BytesIO(); t.flavor = 'woff2'; t.save(b); return base64.b64encode(b.getvalue()).decode()
chars = set(re.findall('[\u4e00-\u9fff\u3000-\u303f\uff00-\uffef‘’“”…·▼▶]', src + open(R + '/thu/gloss.js', encoding='utf8').read())) | set(map(chr, range(32, 127))) | set('āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜüǹńňḿ（）“”')
css += "@font-face{font-family:Fusion;font-display:block;src:url(data:font/woff2;base64,%s) format('woff2')}\n" % cut(glob.glob(F + '/fp/package/files/*.woff2')[0], ''.join(chars))
RG = {'latin-400': 'U+0-FF,U+2000-206F', 'latin-ext': 'U+100-19F,U+1B1-1EFF', 'vietnamese': 'U+102-103,U+110-111,U+128-129,U+168-169,U+1A0-1A1,U+1AF-1B0,U+300-301,U+303-304,U+308-309,U+323,U+329,U+1EA0-1EF9'}
for k, r in RG.items():
    f = [x for x in glob.glob(F + '/vt/package/files/*.woff2') if k in x][0]; css += "@font-face{font-family:VT;font-display:block;src:url(data:font/woff2;base64,%s) format('woff2');unicode-range:%s}\n" % (base64.b64encode(open(f, 'rb').read()).decode(), r)
open(R + '/thu/font.css', 'w', encoding='utf8').write(css); print('font.css', len(css) // 1024, 'KB')
