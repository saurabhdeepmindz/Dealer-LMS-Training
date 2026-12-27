import re, glob, os, json
from playwright.sync_api import sync_playwright
from cus_epics import EPICS
HF = 'D:/Saurabh Verma/COE/Dealer-LMS-Training/docs/HF-Mockups/HighFidelity/05-Customer/'
OUT = 'D:/Saurabh Verma/COE/Dealer-LMS-Training/docs/modules/CUS/epics/'
res = {}
with sync_playwright() as p:
    b = p.chromium.launch(channel='msedge')
    for eid, (folder, name, frs, scr) in EPICS.items():
        for n in scr:
            f = glob.glob(HF + f'HF-CUS-{n}-*.html')[0]
            t = open(f, encoding='utf-8').read()
            m = re.search(r'data-states="([^"]*)"', t)
            states = [x.split(':') for x in m.group(1).split('|')] if m else [['main', 'Main view']]
            d = OUT + f'{eid}-{folder}/images/'; os.makedirs(d, exist_ok=True)
            pg = b.new_page(viewport={'width': 390, 'height': 844})
            lst = []
            for s in states:
                sid = s[0]; label = re.sub(r'%3A', ':', s[1]).replace('%7C', '|')
                pg.goto('file:///' + f.replace('\\', '/').replace(' ', '%20') + '#' + sid); pg.wait_for_timeout(600)
                pg.add_style_tag(content='.proto,.demo,.toast{display:none!important}'); pg.wait_for_timeout(200); pg.screenshot(path=d + f'cus-{n}-{sid}.png', full_page=True)
                lst.append([sid, label])
            pg.close()
            res[n] = {'file': os.path.basename(f), 'states': lst}
    b.close()
json.dump(res, open('cus_states.json', 'w'), indent=1)
print(sum(len(v['states']) for v in res.values()), 'pictures')
os._exit(0)
