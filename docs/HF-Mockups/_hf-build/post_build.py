"""Run after build.py for all IA folders: copies the wireframe pages once to HighFidelity/wireframes and points the review strips to them."""
import os, re, shutil, glob
H = os.path.dirname(os.path.abspath(__file__)); HF = os.path.join(H, '..', 'HighFidelity'); WF = os.path.join(H, '..', '..', 'FRD', 'wireframes')
dst = os.path.join(HF, 'wireframes')
if os.path.exists(dst): shutil.rmtree(dst)
shutil.copytree(WF, dst, ignore=shutil.ignore_patterns('hf-handover.json'))
n = 0
for f in glob.glob(os.path.join(HF, '0*', '*.html')) + glob.glob(os.path.join(HF, '0*', 'assets', '*.js')):
    t = open(f, encoding='utf-8').read(); u = t.replace('"wireframes/', '"../wireframes/').replace("'wireframes/", "'../wireframes/").replace('IA-wireframes/', 'IA-wireframes/')
    if u != t: open(f, 'w', encoding='utf-8').write(u); n += 1
print('wireframes copied; files patched:', n)
