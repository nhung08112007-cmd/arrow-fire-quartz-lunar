import re,sys,glob,os
d=sys.argv[1]
fs=sorted(glob.glob(d+'/ppt/slides/slide*.xml'),key=lambda f:int(re.findall(r'(\d+)\.xml',f)[0]))
for f in fs:
    x=open(f,encoding='utf8').read()
    paras=[]
    for p in re.findall(r'<a:p>(.*?)</a:p>',x,flags=re.S):
        t=''.join(re.findall(r'<a:t>([^<]*)</a:t>',p)).strip()
        if t: paras.append(t)
    print('### '+os.path.basename(f))
    print('\n'.join(paras))
