"""Ghép giáo trình Minna no Nihongo (riêng tư): data/book.js + data/lNN.js (+ lNN_wb.js) → out/minna1.json (KHÔNG đưa lên repo).
Thêm romaji tự động (jp.py), kiểm tra cấu trúc."""
import json, subprocess, glob, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from jp import to_romaji, HAS_JP
D = os.path.dirname(os.path.abspath(__file__))

def load(f):
    return json.loads(subprocess.check_output(['node', '-e', f'process.stdout.write(JSON.stringify(require({json.dumps(f)})))']))

def addpy(o):
    if isinstance(o, dict) and o.get('zh') and not o.get('py') and HAS_JP.search(o['zh']): o['py'] = to_romaji(o['zh'])

book = load(os.path.join(D, 'data/book.js'))
done = {}
for f in sorted(glob.glob(os.path.join(D, 'data/l[0-9][0-9].js'))):
    L = load(f); done[L['n']] = L
    wf = f.replace('.js', '_wb.js')
    if os.path.exists(wf): L['wb'] = load(wf)
errs = []
for L in done.values():
    for g in L.get('warm', {}).get('talk', []): addpy(g); addpy(g.get('a'))
    for T in L['texts']:
        for x in T['lines']: addpy(x)
        for q in T.get('ask', []): addpy(q); addpy(q.get('a'))
        for w in T.get('words', []):
            for e in w.get('ex', []):
                if not e.get('py') and HAS_JP.search(e['s']): e['py'] = to_romaji(e['s'])
        for j in T.get('points', []):
            if j >= len(L['points']): errs.append(f"L{L['n']}: point {j} không có")
        for q in T.get('listen', []):
            if not (0 <= q['a'] < len(q['o'])): errs.append(f"L{L['n']}: đáp án nghe sai chỉ số")
    for p in L['points']:
        for e in p.get('ex', []): addpy(e)
        for d in p.get('drill', []):
            for it in d['items']:
                if isinstance(it.get('a'), dict): addpy(it['a'])
    for s in L.get('ex', []) + L.get('wb', []):
        if s['t'] in ('words', 'chips', 'write'): continue
        for it in s['items']:
            if isinstance(it.get('a'), dict): addpy(it['a'])
            t = it.get('t') or s['t']
            if t == 'bank' and s.get('bank') and not any(x in s['bank'] for x in it['a'].split('|')): errs.append(f"L{L['n']}: đáp án {it['a']} không có trong khung từ")
            if t == 'mcq' and it.get('a') is not None and not (0 <= it['a'] < len(it.get('o') or s.get('list') or [])): errs.append(f"L{L['n']}: mcq sai chỉ số")
lessons = [done.get(toc['n'], toc) for toc in book['toc']]
book.pop('toc'); book['lessons'] = lessons
os.makedirs(os.path.join(D, 'out'), exist_ok=True)
out = os.path.join(D, 'out', book['id'] + '.json')
json.dump(book, open(out, 'w'), ensure_ascii=False, separators=(',', ':'))
nw = sum(len(T.get('words', [])) for L in done.values() for T in L['texts'])
print(f'{out}: {len(done)} bài có nội dung, {nw} từ, {os.path.getsize(out)//1024} KB', 'LỖI:' if errs else '', *errs, sep='\n' if errs else ' ')
