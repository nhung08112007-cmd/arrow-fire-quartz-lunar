"""Sinh pinyin kiểu sách giáo khoa: nhóm theo từ, biến điệu 一/不, 儿 hoá, thanh nhẹ, viết hoa tên riêng.
Không dùng biến điệu thanh 3 (sách không ghi)."""
import re
from pypinyin import pinyin, Style, load_phrases_dict
from pypinyin.seg.mmseg import seg
import json as _j, os as _o
HSK = _j.load(open(_o.path.join(_o.path.dirname(_o.path.abspath(__file__)), 'hskwords.json')))
BAD_END = set('了的着过吧吗呢啊呀个')

NEUTRAL = {
 '不客气': 'bú|kè qi', '画画': 'huà hua', '画板': 'huà bǎn', '画笔': 'huà bǐ',
 '雨伞': 'yǔ sǎn', '下起来': 'xià qǐ lái',
 '只能': 'zhǐ|néng',
 '就得': 'jiù děi', '还给': 'huán gěi', '还书': 'huán|shū', '今天还': 'jīn tiān|huán', '还得帮': 'hái|děi|bāng', '我得一点': 'wǒ|děi|yì diǎn', '一点儿给': 'yì diǎnr|gěi', '有关系': 'yǒu|guān xi',
 '我得慢慢': 'wǒ|děi|màn màn', '春节': 'Chūnjié', '中秋节': 'Zhōngqiūjié', '熊猫馆': 'xióngmāo guǎn', '大猫熊': 'dà māo xióng', '国宝': 'guó bǎo', '大学生活': 'dà xué|shēnghuó', '那只好像': 'nà zhī|hǎoxiàng', '一会儿': 'yíhuìr',
 '教你': 'jiāo nǐ', '游完泳': 'yóu wán yǒng', '睡一觉': 'shuì yí jiào', '还得': 'hái děi', '还你': 'huán nǐ', '球员': 'qiú yuán', '奥运会': 'ào yùn huì',
 '充电宝': 'chōng diàn bǎo', '爸妈': 'bà ma',
 '草原': 'cǎo yuán', '海边': 'hǎi biān', '不好意思': 'bù|hǎo yì si', '有意思': 'yǒu|yì si', '张张': 'zhāng zhāng', '阴天': 'yīn tiān', '哈哈': 'hā hā', '后边': 'hòu bian', '树上': 'shù shang', '打个': 'dǎ ge', '几只': 'jǐ zhī', '音乐会': 'yīn yuè huì', '没关系': 'méi|guān xi',
 '慢慢还': 'màn man|huán',  # từ → pinyin chuẩn sách (cách nhau bằng dấu cách = từng âm tiết)
 '朋友': 'péng you', '东西': 'dōng xi', '衣服': 'yī fu', '头发': 'tóu fa', '行李': 'xíng li', '箱子': 'xiāng zi', '时候': 'shí hou', '什么': 'shén me',
 '怎么': 'zěn me', '他们': 'tā men', '我们': 'wǒ men', '你们': 'nǐ men', '她们': 'tā men', '咱们': 'zán men', '喜欢': 'xǐ huan', '漂亮': 'piào liang', '认识': 'rèn shi',
 '知道': 'zhī dào', '明白': 'míng bai', '告诉': 'gào su', '先生': 'xiān sheng', '妈妈': 'mā ma', '爸爸': 'bà ba', '哥哥': 'gē ge', '姐姐': 'jiě jie',
 '弟弟': 'dì di', '妹妹': 'mèi mei', '看上去': 'kàn shang qu', '看起来': 'kàn qi lai', '关系': 'guān xi', '舒服': 'shū fu', '休息': 'xiū xi', '意思': 'yì si',
 '事情': 'shì qing', '地方': 'dì fang', '名字': 'míng zi', '早上': 'zǎo shang', '晚上': 'wǎn shang', '一下': 'yí xià', '一点儿': 'yì diǎnr', '有点儿': 'yǒu diǎnr',
 '聊天儿': 'liáo tiānr', '玩儿': 'wánr', '哪儿': 'nǎr', '这儿': 'zhèr', '那儿': 'nàr', '一会儿': 'yí huìr', '点儿': 'diǎnr', '孩子': 'hái zi', '桌子': 'zhuō zi',
 '椅子': 'yǐ zi', '杯子': 'bēi zi', '本子': 'běn zi', '裙子': 'qún zi', '裤子': 'kù zi', '房子': 'fáng zi', '饺子': 'jiǎo zi', '包子': 'bāo zi', '儿子': 'ér zi',
 '女儿': 'nǚ' + "'ér", '个子': 'gè zi', '日子': 'rì zi', '样子': 'yàng zi', '盘子': 'pán zi', '筷子': 'kuài zi', '勺子': 'sháo zi', '学生': 'xué sheng', '医生': 'yī shēng',
 '眼睛': 'yǎn jing', '耳朵': 'ěr duo', '月亮': 'yuè liang', '太阳': 'tài yáng', '客气': 'kè qi', '便宜': 'pián yi', '清楚': 'qīng chu', '暖和': 'nuǎn huo', '凉快': 'liáng kuai',
 '热闹': 'rè nao', '麻烦': 'má fan', '马虎': 'mǎ hu', '聪明': 'cōng ming', '生意': 'shēng yi', '打扮': 'dǎ ban', '收拾': 'shōu shi', '商量': 'shāng liang', '觉得': 'jué de',
 '记得': 'jì de', '晚上好': 'wǎn shang hǎo', '出来': 'chū lai', '起来': 'qǐ lai', '回来': 'huí lai', '进来': 'jìn lai', '下来': 'xià lai', '上来': 'shàng lai', '过来': 'guò lai',
 '出去': 'chū qu', '进去': 'jìn qu', '回去': 'huí qu', '上去': 'shàng qu', '下去': 'xià qu', '为什么': 'wèi shén me', '多少': 'duō shao', '已经': 'yǐ jīng', '一起': 'yì qǐ',
 '高个子': 'gāo gè zi',
 '长得': 'zhǎng de', '着急': 'zháo jí', '睡着': 'shuì zháo', '得到': 'dé dào', '了解': 'liǎo jiě', '不了': 'bù liǎo', '音乐': 'yīn yuè', '快乐': 'kuài lè', '同乐': 'Tóng lè',
 '时间': 'shí jiān', '中间': 'zhōng jiān', '房间': 'fáng jiān', '服务台': 'fú wù tái', '身高': 'shēn gāo', '号码': 'hào mǎ', '好像': 'hǎo xiàng', '重要': 'zhòng yào',
 '应该': 'yīng gāi', '年轻': 'nián qīng', '发现': 'fā xiàn', '不见': 'bú jiàn', '帮助': 'bāng zhù', '照片': 'zhào piàn', '以为': 'yǐ wéi', '机票': 'jī piào', '机场': 'jī chǎng',
 '大厅': 'dà tīng', '宾馆': 'bīn guǎn', '日记': 'rì jì', '还没': 'hái|méi', '还是': 'hái shi', '一样': 'yí yàng', '一定': 'yí dìng', '一共': 'yí gòng', '一半': 'yí bàn',
 '一边': 'yì biān', '一直': 'yì zhí', '一些': 'yì xiē', '一天': 'yì|tiān', '一般': 'yì bān', '一切': 'yí qiè', '不错': 'bú cuò', '不过': 'bú guò', '不用': 'bú yòng',
 '不要': 'bú yào', '不会': 'bú huì', '不是': 'bú shì', '对不起': 'duì bu qǐ', '差不多': 'chà bu duō', '看见': 'kàn jiàn', '听见': 'tīng jiàn',
 '打算': 'dǎ suàn', '电话': 'diàn huà', '电视': 'diàn shì', '手机': 'shǒu jī', '黑色': 'hēi sè', '白色': 'bái sè', '红色': 'hóng sè', '新买': 'xīn|mǎi',
 '后面': 'hòu mian', '前面': 'qián mian', '外面': 'wài mian', '里面': 'lǐ mian', '上面': 'shàng mian', '下面': 'xià mian', '旁边': 'páng biān', '左边': 'zuǒ bian', '右边': 'yòu bian',
 '那边': 'nà bian', '这边': 'zhè bian', '东边': 'dōng bian', '西边': 'xī bian', '路上': 'lù shang', '晚上': 'wǎn shang', '身上': 'shēn shang', '早就': 'zǎo jiù',
 '行李箱': 'xíng li xiāng', '走错': 'zǒu cuò', '拿错': 'ná cuò', '坐在': 'zuò zài', '站在': 'zhàn zài', '写着': 'xiě zhe', '穿着': 'chuān zhe', '拿着': 'ná zhe', '带着': 'dài zhe',
 '十几': 'shí jǐ', '多长': 'duō cháng', 
 '聊天': 'liáo tiān', '沙发': 'shā fā', '领取处': 'lǐng qǔ chù', '西安': "Xī'ān", '北京': 'Běi jīng', '中国': 'Zhōng guó', '上海': 'Shàng hǎi', '南京': 'Nán jīng', '英国': 'Yīng guó',
 '法国': 'Fǎ guó', '美国': 'Měi guó', '泰国': 'Tài guó', '加拿大': 'Jiā ná dà', '小语': 'Xiǎo yǔ', '有时候': 'yǒu shí hou', '有时间': 'yǒu|shí jiān', '没时间': 'méi|shí jiān', '服务员': 'fú wù yuán', '鸡肉': 'jī ròu', '鸡肉饭': 'jī ròu fàn', '国外': 'guó wài', '饭菜': 'fàn cài', '记住': 'jì zhù', '喜不喜欢': 'xǐ bu xǐ huan', '好几': 'hǎo jǐ', '外国': 'wài guó', '绿茶': 'lǜ chá', '红茶': 'hóng chá', '奶茶': 'nǎi chá', '冰激凌': 'bīng jī líng', '牛肉': 'niú ròu', '羊肉': 'yáng ròu', '鱼肉': 'yú ròu', '面条儿': 'miàn tiáor', '一块': 'yí kuài',  '很长': 'hěn cháng', '太长': 'tài cháng', '长时间': 'cháng shí jiān', '长头发': 'cháng|tóu fa', '慢慢': 'màn màn', '长大': 'zhǎng dà', '很短': 'hěn duǎn', '是不是': 'shì|bu|shì', '问问': 'wèn wen', '看看': 'kàn kan', '想想': 'xiǎng xiang', '试试': 'shì shi', '找找': 'zhǎo zhao', '说说': 'shuō shuo', '听听': 'tīng ting', '尝尝': 'cháng chang', '走走': 'zǒu zou', '谢谢': 'xiè xie', '玩儿玩儿': 'wánr wanr', '但是': 'dàn shì', '谁': 'shéi', '虽然': 'suī rán', '所以': 'suǒ yǐ', '因为': 'yīn wèi', '如果': 'rú guǒ', '可以': 'kě yǐ', '可能': 'kě néng', '现在': 'xiàn zài', '昨天': 'zuó tiān', '今天': 'jīn tiān', '明天': 'míng tiān', '星期': 'xīng qī', '好吃': 'hǎo chī', '好看': 'hǎo kàn', '好找': 'hǎo zhǎo',
}
NAMES = {'蓝天小区': 'Lántiān xiǎoqū', '黄河': 'Huáng Hé', '刘小明': 'Liú Xiǎomíng', '小明': 'Xiǎomíng', '老张': 'Lǎo Zhāng', '李老师': 'Lǐ lǎoshī', '刘长春': 'Liú Chángchūn', '天中': 'Tiānzhōng', '北京南站': 'Běijīng Nán Zhàn', '一飞': 'Yīfēi', '小白': 'Xiǎo Bái', '小雪': 'Xiǎoxuě', '刘明': 'Liú Míng', '王一雪': 'Wáng Yīxuě', '一雪': 'Yīxuě', '白家月': 'Bái Jiāyuè', '家月': 'Jiāyuè', '李文': 'Lǐ Wén', '杨同乐': 'Yáng Tónglè', '王一飞': 'Wáng Yīfēi',
         '安妮': 'Ānní', '陈天中': 'Chén Tiānzhōng', '刘小雪': 'Liú Xiǎoxuě', '刘小明': 'Liú Xiǎomíng', '小王': 'Xiǎo Wáng', '小刘': 'Xiǎo Liú', '小李': 'Xiǎo Lǐ', '小明': 'Xiǎomíng', '小文': 'Xiǎowén', '王老师': 'Wáng lǎoshī'}
TONE4 = re.compile('[àèìòùǜ]')

def _syl_list(word):
    if word in NAMES: return [NAMES[word]], True
    if word in NEUTRAL: return NEUTRAL[word].split(' '), False
    if word in HSK and len(HSK[word].replace(' ', '')) > 0: return [HSK[word].replace(' ', '')] + [''] * (len(word) - 1), False
    return [p[0] for p in pinyin(word, style=Style.TONE, heteronym=False, errors=lambda x: list(x))], False

def tone(s):
    for i, ch in enumerate('āáǎà'): pass
    m = re.search('[āēīōūǖ]', s); m2 = re.search('[áéíóúǘ]', s); m3 = re.search('[ǎěǐǒǔǚ]', s); m4 = TONE4.search(s)
    return 1 if m else 2 if m2 else 3 if m3 else 4 if m4 else 0

def to_py(text):
    """trả chuỗi pinyin theo từ, giữ dấu câu"""
    # tách tên riêng trước để seg không cắt sai
    parts = re.split('(' + '|'.join(sorted(map(re.escape, NAMES), key=len, reverse=True)) + ')', text)
    words = []
    for p in parts:
        if not p: continue
        if p in NAMES: words.append(p); continue
        i = 0
        while i < len(p):
            hit = None
            for L in (4, 3, 2):
                w = p[i:i + L]
                if len(w) == L and (w in NEUTRAL or w in HSK):
                    hit = w; break
            w = hit or p[i]; words.append(w); i += len(w)
    out = []   # [(word, [syllables], isname)]
    for w in words:
        if not re.search('[一-鿿]', w): out.append((w, [w], False)); continue
        s, nm = _syl_list(w); out.append((w, s, nm))
    # biến điệu 一/不, 儿 hoá, 得/着/个/了 nhẹ — theo chuỗi âm tiết phẳng
    flat = [[w, syls, nm] for w, syls, nm in out]
    chars = []
    for wi, (w, syls, nm) in enumerate(flat):
        if len(syls) == len(w):
            for ci, ch in enumerate(w): chars.append([wi, ci, ch, nm])
    seq = [(wi, ci, ch) for wi, ci, ch, nm in chars]
    def syl(wi, ci): return flat[wi][1][ci]
    def setsyl(wi, ci, v): flat[wi][1][ci] = v
    for k, (wi, ci, ch) in enumerate(seq):
        w, nm = flat[wi][0], flat[wi][2]
        if nm or w in NEUTRAL or w in HSK: continue
        nxt = seq[k + 1] if k + 1 < len(seq) else None
        prev = seq[k - 1] if k > 0 else None
        if ch == '一':
            if prev and prev[2] in '第十' or (nxt is None) or (nxt and nxt[2] in '月号二三四五六七八九十零'): setsyl(wi, ci, 'yī')
            elif nxt and syl(*nxt[:2]) and (tone(syl(*nxt[:2])) == 4 or syl(*nxt[:2]) == 'ge'): setsyl(wi, ci, 'yí')
            else: setsyl(wi, ci, 'yì')
        elif ch == '不':
            if nxt and tone(syl(*nxt[:2])) == 4: setsyl(wi, ci, 'bú')
            elif nxt and prev and nxt[2] in '起了': setsyl(wi, ci, 'bu')
            else: setsyl(wi, ci, 'bù')
        elif ch == '得' and prev and len(w) == 1: setsyl(wi, ci, 'de')
        elif ch == '着' and prev and len(w) == 1: setsyl(wi, ci, 'zhe')
        elif ch == '了' and len(w) == 1: setsyl(wi, ci, 'le')
        elif ch == '个' and len(w) == 1 and prev and prev[2] in '一两三四五六七八九十几这那哪每半上下': setsyl(wi, ci, 'ge')
        elif ch == '的' and len(w) == 1: setsyl(wi, ci, 'de')
        elif ch == '地' and len(w) == 1 and prev and nxt and prev[2] not in '这那哪本外': pass
    # 儿 hoá: 儿 đứng riêng sau một âm tiết → gộp r
    res = []
    for w, syls, nm in flat:
        if w == '儿' and res and re.search('[a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]$', res[-1]):
            res[-1] += 'r'; continue
        if not re.search('[一-鿿]', w):
            p = {'，': ',', '。': '.', '？': '?', '！': '!', '、': ',', '：': ':', '；': ';', '“': '"', '”': '"', '（': '(', '）': ')', '…': '…', '—': '—'}
            t = ''.join(p.get(c, c) for c in w).strip()
            if res and t and (not t[0].isalnum() or re.fullmatch('[A-Za-z0-9]+', res[-1])): res[-1] += t
            elif t: res.append(t)
            continue
        res.append((''.join(syls) if not nm else syls[0]).replace('|', ' '))
    s = ' '.join(x for x in res if x)
    s = re.sub(r'([a-zāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ])(\d)', r'\1 \2', s)
    s = re.sub(r'([.?!])\s+(\w)', lambda m: m.group(1) + ' ' + m.group(2).upper(), s)
    return s[:1].upper() + s[1:] if s else s

if __name__ == '__main__':
    import sys
    for t in sys.argv[1:] or ['这是杨同乐吗？他怎么跟白家月在一起？', '我还以为是同乐呢，他们看上去有点儿像。', '是长得有点儿像，但是他比同乐高，身高有一米八。', '那个穿着黑衣服的短头发的年轻人？', '晚上，一雪姐带我们去吃了一家很好吃的中国菜。', '我们快找谁问一下吧，箱子里有不少重要的东西。']:
        print(to_py(t))
