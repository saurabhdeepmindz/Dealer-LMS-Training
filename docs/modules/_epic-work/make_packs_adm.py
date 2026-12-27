import json, re
from adm_epics import EPICS
D='D:/Saurabh Verma/COE/Dealer-LMS-Training/docs/'
m=json.load(open(D+'FRD/DealerLMS_FRD.master.json',encoding='utf-8'))
secs={s['fr_ids'][0]:s for s in m['sections']}
wfs={w['id']:w for w in m['structure']['wireframes']}
st=json.load(open('adm_states.json'))
reg=[l for l in open(D+'openapi/CONTRACT-REGISTER.md',encoding='utf-8') if l.startswith('| API-') and ('/admin/v1' in l)]
for eid,(mod,folder,name,frs,scr,who,itf) in EPICS.items():
    o=[f'# Source pack - {eid} {name}\n']
    o.append('## FRD features and requirements (id | kind: black = stated, blue = suggested | text)\n')
    for f in frs:
        s=secs[f]; o.append(f'### {f} {s["title"]} (module {s["module"]})')
        for x in s.get('overview',[]):
            if x.get('text'): o.append('Overview: '+x['text'])
        if s.get('layman'): o.append('Plain words: '+json.dumps(s['layman'],ensure_ascii=False)[:600])
        for r in s['requirements']: o.append(f'- {r["id"]} | {r["kind"]} | {r["text"]}')
        for t in s.get('tables',[]):
            o.append(f'Table: {t.get("title")}'); o.append(' | '.join(t.get('headers',[])))
            for row in t.get('rows',[])[:25]: o.append(' | '.join(str(c) for c in (row if isinstance(row,list) else row.values())))
        o.append('')
    o.append('## Screens (wireframe notes; high-fidelity pages exist for every state)\n')
    for hf,code,n in scr:
        w=wfs[f'WF-{n}']; sp=w['spec']
        o.append(f'### {code}-{n} {w["title"]} (wireframe {w["id"]}) - {sp.get("headline","")}')
        o.append('States (id: label): '+'; '.join(f'{a}: {b}' for a,b in st[f'{code}-{n}']['states']))
        for it in sp.get('items',[]): o.append(f'- item {it["n"]} {it["label"]} [{it.get("ref","")}] ({it.get("control","")}): {it.get("description","")}')
        for fl in sp.get('flows',[]): o.append(f'- flow: {fl.get("action")} -> {fl.get("to")} {fl.get("note","")}')
        ms=sp.get('missing') or {}
        if ms: o.append('- not drawn / open: '+json.dumps(ms,ensure_ascii=False))
        o.append('')
    o.append('## Admin API operations (all areas; take those of your screens) (docs/openapi/CONTRACT-REGISTER.md; cite the ID)\n')
    o+= [l.strip() for l in reg]
    open(f'packs/{eid}.md','w',encoding='utf-8').write('\n'.join(o))
    print(eid,len('\n'.join(o)))
