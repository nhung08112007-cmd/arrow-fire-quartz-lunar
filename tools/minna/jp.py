"""Romaji tự động cho câu tiếng Nhật: janome (tách từ + cách đọc) + pykakasi (kana → romaji), sửa trợ từ は/へ/を, tách từ đúng chỗ."""
import re
import pykakasi
from janome.tokenizer import Tokenizer
_k = pykakasi.kakasi(); _t = Tokenizer()
FIX = {'は': 'wa', 'へ': 'e', 'を': 'o'}
PUNCT = {'。': '.', '、': ',', '？': '?', '！': '!', '・': ' ', '…': '...', '「': '"', '」': '"', '（': '(', '）': ')', '～': '~', '〜': '~', '　': ' ', '＿': '__'}
HAS_JP = re.compile('[぀-ヿ一-鿿]')
NAMES = {'マイク': 'Maiku', 'あの方': 'Ano kata'}  # sửa tay: chữ → romaji
KATA = re.compile('^[ァ-ヶー]+$')
PHRASE = {'Ano hou': 'Ano kata', 'Hajime mashite': 'Hajimemashite', 'Kima shita': 'Kimashita'}

def _rom(kana):
    return ''.join(i['hepburn'] for i in _k.convert(kana))

def to_romaji(s):
    parts = []  # (text, glue) glue: '' = dính vào trước, '-' = nối gạch, None = cách ra
    prev = None
    for x in _t.tokenize(s):
        sf = x.surface; pos = x.part_of_speech.split(',')
        p0, p1 = pos[0], pos[1]
        if sf in NAMES: r = NAMES[sf]
        elif p0 == '助詞' and sf in FIX: r = FIX[sf]
        elif p0 == '記号' or all(c in PUNCT for c in sf): r = ''.join(PUNCT.get(c, c) for c in sf)
        elif x.reading and x.reading != '*': r = _rom(x.reading)
        elif KATA.match(sf): r = _rom(sf).capitalize()
        else: r = sf
        glue = None
        if p0 == '記号': glue = '' if r in ('.', ',', '?', '!', ')', '...') else None
        elif prev:
            pp0, pp1 = prev
            if p1 == '接尾': glue = '-' if sf in ('さん', 'ちゃん', 'くん', '君') else ''
            elif p0 == '助動詞' and sf not in ('です', 'だ', 'で', 'に') and pp0 in ('動詞', '助動詞'): glue = ''
            elif p0 == '動詞' and pp1 == 'サ変接続': glue = ''
            elif p0 == '助動詞' and sf == 'ん' and pp0 == '助動詞': glue = ''
        if p0 == '名詞' and p1 == '固有名詞' and r: r = r[:1].upper() + r[1:]
        parts.append((r, glue)); prev = (p0, p1)
    out = ''
    for r, g in parts:
        if not out or r == '': out += r; continue
        if g == '': out += r
        elif g == '-': out += '-' + r
        else: out += ' ' + r
    out = re.sub(r'\s+([.,?!)])', r'\1', out); out = re.sub(r'([("\[])\s+', r'\1', out); out = re.sub(r'\s+([\]])', r'\1', out); out = re.sub(r'\s{2,}', ' ', out).strip()
    out = re.sub(r'(\d)(sai)', r'\1 \2', out)
    for a, b in PHRASE.items(): out = out.replace(a, b)
    return out[:1].upper() + out[1:] if out else out
