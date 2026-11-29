import re,sys
t=open(sys.argv[1]).read()
keep=[]
for s in t.split('### ')[1:]:
    lines=[l for l in s.split('\n')[1:] if l.strip() and l.strip() not in ('生 词','New Words','生词','Lesson')]
    body='\n'.join(lines)
    if re.search('听两遍|小语讲堂|课堂活动|热身|目标|课文练习|综合练习|彩蛋|学习小结|小语助力', body): keep.append(body)
    elif re.search(r'^\d+-\d+$', body, re.M) and re.search(r'\n(n|v|adj|adv|m|mod|conj|prep|pron|num|part|suf)\.', body): keep.append(body)
print('\n----\n'.join(keep))
