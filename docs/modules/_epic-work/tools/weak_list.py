import sys,re,glob
root=sys.argv[1]
import collections
res=collections.OrderedDict()
for f in sorted(glob.glob(root+'/**/*',recursive=True)):
    try: t=open(f,encoding='utf8').read()
    except: continue
    if 'follow the LLD slice' not in t: continue
    cl=re.search(r'@class (\w+)',t); 
    ms=re.findall(r'(\w+): [^\n]*follow the LLD slice',t)
    sub=re.search(r'@subtask (\S+)',t)
    print(f.replace(root,''), '|', cl.group(1) if cl else '?', '|', sub.group(1) if sub else '')
    for m in re.finditer(r'In plain words: ([^\n]*follow the LLD slice[^\n]*)',t): print('    ',m.group(1)[:200])
