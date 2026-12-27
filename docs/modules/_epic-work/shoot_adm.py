import re, glob, os, json
from playwright.sync_api import sync_playwright
from adm_epics import EPICS
HF = 'D:/Saurabh Verma/COE/Dealer-LMS-Training/docs/HF-Mockups/HighFidelity/'
OUT = 'D:/Saurabh Verma/COE/Dealer-LMS-Training/docs/modules/'
res = {}
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge')
    for eid, (mod, folder, name, frs, scr, who, itf) in EPICS.items():
        for hf, code, n in scr:
            f = glob.glob(HF + f'{hf}/HF-{code}-{n}-*.html')[0]
            t = open(f, encoding='utf-8').read()
            m = re.search(r'data-states="([^"]*)"', t)
            states = [x.split(':') for x in m.group(1).split('|')] if m else [['main', 'Main view']]
            d = OUT + f'{mod}/epics/{eid}-{folder}/images/'; os.makedirs(d, exist_ok=True)
            pg = b.new_page(viewport={'width': 1440, 'height': 900}); lst = []
            for s in states:
                sid = s[0]; label = s[1].replace('%3A', ':').replace('%7C', '|')
                pg.goto('file:///' + f.replace('\\', '/').replace(' ', '%20') + '#' + sid); pg.wait_for_timeout(600)
                pg.add_style_tag(content='.proto,.demo,.toast{display:none!important}'); pg.wait_for_timeout(200)
                pg.screenshot(path=d + f'{code.lower()}-{n}-{sid}.png', full_page=True); lst.append([sid, label])
            pg.close()
            res[f'{code}-{n}'] = {'file': os.path.basename(f), 'folder': hf, 'states': lst}
    b.close()
json.dump(res, open('adm_states.json', 'w'), indent=1)
print(sum(len(v['states']) for v in res.values()), 'pictures', len(res), 'screens')
os._exit(0)
