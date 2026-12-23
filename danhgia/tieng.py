"""Ghép các câu đã thu (thư mục WAV: <chương>-<cảnh>-<câu>.wav, đếm từ 0) thành audio/*.mp3 và src/tieng.js.
Dùng: python3 tieng.py <thư mục wav>   (cần ffmpeg)"""
import sys, os, glob, json, wave, subprocess, collections, concurrent.futures as cf
src = sys.argv[1]; here = os.path.dirname(os.path.abspath(__file__)); os.makedirs(here + '/audio', exist_ok=True)
G = collections.defaultdict(list)
for f in glob.glob(src + '/*.wav'):
    c, s, k = map(int, os.path.basename(f)[:-4].split('-')); G[c, s].append((k, f))
def one(it):
    (c, s), L = it; L.sort(); assert [k for k, _ in L] == list(range(len(L))), (c, s)
    pcm = b''; marks = []; sr = 0
    for _, f in L:
        with wave.open(f) as w: sr = w.getframerate(); d = w.readframes(w.getnframes())
        pcm += bytes(int(sr * .35) * 2); marks.append([round(len(pcm) / 2 / sr - .08, 2), round(len(d) / 2 / sr + .2, 2)]); pcm += d
    pcm += bytes(int(sr * .6) * 2); key = f'{c+1}-{s+1}'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-f', 's16le', '-ar', str(sr), '-ac', '1', '-i', '-', '-af', 'highpass=f=70,loudnorm=I=-16:TP=-1.5:LRA=7', '-ar', '32000', '-b:a', '48k', f'{here}/audio/{key}.mp3'], input=pcm, check=True)
    return key, marks
with cf.ThreadPoolExecutor(4) as ex: T = dict(ex.map(one, sorted(G.items())))
open(here + '/src/tieng.js', 'w', encoding='utf8').write('/* Tự sinh bởi tieng.py: mốc [bắt đầu, độ dài] (giây) của từng câu trong audio/<chương>-<cảnh>.mp3 */\nconst TIENG = ' + json.dumps(T, separators=(',', ':')) + ';\n')
print(len(T), 'tệp,', sum(len(v) for v in T.values()), 'câu,', round(sum(m[1] for v in T.values() for m in v) / 60, 1), 'phút,', round(sum(os.path.getsize(f) for f in glob.glob(here + '/audio/*.mp3')) / 1e6, 1), 'MB')
