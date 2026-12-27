(function () {
const {useState} = React;
const STEPS = ['Company', 'Programme', 'First administrator', 'Review'];
function Screen() {
  const [list, setList] = useStore('platTenants', window.PLAT_TENANTS);
  const [hist, setHist] = useStore('platHistory', window.PLAT_HISTORY);
  const [s, setS] = useState(0); const [done, setDone] = useState(null);
  const [f, setF] = useState({name: '', code: '', region: 'India', lang: 'English', programme: '', defaults: true, aname: '', aemail: ''});
  const [err, setErr] = useState({});
  const set = (k, v) => { setF({...f, [k]: v}); setErr({...err, [k]: undefined}); };
  const check = n => {
    const e = {};
    if (n === 0) { if (!f.name.trim()) e.name = 'Enter the company name.';
      if (!/^[A-Z]{3,6}$/.test(f.code.trim().toUpperCase())) e.code = 'Use 3 to 6 letters, for example HERO.'; else if (list.some(t => t.code === f.code.trim().toUpperCase())) e.code = 'This short code is already used.'; }
    if (n === 1 && !f.programme.trim()) e.programme = 'Enter the programme name customers will see.';
    if (n === 2) { if (!f.aname.trim()) e.aname = 'Enter the administrator\'s name.'; if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.aemail.trim())) e.aemail = 'Enter a work email address.'; }
    setErr(e); return !Object.keys(e).length;
  };
  const next = () => { if (check(s)) setS(s + 1); };
  const create = () => {
    const id = 't' + (list.length + 1) + (Date.now() % 1000);
    const t = {id, name: f.name.trim(), code: f.code.trim().toUpperCase(), programme: f.programme.trim(), region: f.region, lang: f.lang, state: 'Active', since: 'Today', contact: f.aname.trim(), email: f.aemail.trim(), customers: 0, dealers: 0,
      map: f.defaults ? 'default' : 'own', engine: f.defaults ? 'Platform default' : 'Own set', usage: {q: [0, 2000], lm: [0, 400], sp: [0, 1000]}, voice: 300, fallback: true, whatsapp: false, api: false};
    setList([t].concat(list)); setHist({...hist, [id]: [{when: 'Just now', who: 'You (platform administrator)', what: 'Tenant created', why: 'Onboarding'}]}); setDone(t); wfToast('ok', t.name + ' created. The invitation is on its way.');
  };
  if (done) return <AppShell active="WF-42" title="Tenant created" subtitle={done.name}>
    <Panel title="What happens next"><ol style={{margin: 0, paddingLeft: 20, display: 'grid', gap: 6, fontSize: 14.5}}>
      <li>An invitation goes to <b>{done.email}</b> to set a password.<Mark n={7}/></li><li>The tenant starts with the platform default models and avatar, and the default limits.</li>
      <li>The administrator adds dealers, branding and content from the tenant console.</li></ol>
      <div style={{display: 'flex', gap: 10, marginTop: 14, flexWrap: 'wrap'}}><Btn variant="primary" onClick={() => WFGo('WF-44', {hash: 'view/' + done.id})}>Open the tenant</Btn><Btn onClick={() => WFGo('WF-42')}>Back to tenants</Btn></div></Panel>
  </AppShell>;
  return <AppShell active="WF-42" title="Create a tenant" subtitle="Four short steps" crumbs={<a href="#" data-wf-nav="1" onClick={e => { e.preventDefault(); WFGo('WF-42'); }}>Tenants</a>}>
    <Steps steps={STEPS} current={s}/><Mark n={1}/>
    <Panel title={STEPS[s]}>
      {s === 0 && <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 16}}>
        <Input label="Company name" required mark={<Mark n={2}/>} value={f.name} onChange={v => set('name', v)} error={err.name}/>
        <Input label="Short code" required mark={<Mark n={3}/>} value={f.code} onChange={v => set('code', v.toUpperCase())} error={err.code} hint="3 to 6 letters. Used in reports and links."/>
        <Select label="Region (where data is kept)" value={f.region} options={['India']} onChange={v => set('region', v)}/>
        <Select label="Default language" value={f.lang} options={['English', 'Hindi', 'English and Hindi']} onChange={v => set('lang', v)}/></div>}
      {s === 1 && <div style={{display: 'grid', gap: 16, maxWidth: 560}}>
        <Input label="Programme name shown to customers" required mark={<Mark n={4}/>} value={f.programme} onChange={v => set('programme', v)} error={err.programme} hint="For Hero: Suraksha Mitra. Logo and colours are set later by the tenant."/>
        <Toggle on={f.defaults} onChange={v => set('defaults', v)} label="Use the platform default models and avatar"/>
        {!f.defaults && <Note tone="info">Choose the tenant's own set on the Models and avatar page after the tenant is created.</Note>}</div>}
      {s === 2 && <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 16}}>
        <Input label="Administrator's name" required mark={<Mark n={5}/>} value={f.aname} onChange={v => set('aname', v)} error={err.aname}/>
        <Input label="Administrator's work email" required value={f.aemail} onChange={v => set('aemail', v)} error={err.aemail} hint="An invitation to set a password goes here."/></div>}
      {s === 3 && <div><KV cols={2} pairs={[['Company', f.name], ['Short code', f.code], ['Region', f.region], ['Language', f.lang], ['Programme', f.programme], ['Models and avatar', f.defaults ? 'Platform default' : 'Own set (to be chosen)'], ['First administrator', f.aname + ' (' + f.aemail + ')']]}/>
        <div style={{fontSize: 13, color: 'var(--wf-muted)', marginTop: 10}}>The tenant starts Active with the default limits. Nothing is shared with any other tenant.<Mark n={6}/></div></div>}
    </Panel>
    <div style={{display: 'flex', gap: 10, flexWrap: 'wrap'}}>{s > 0 && <Btn onClick={() => setS(s - 1)}>Back</Btn>}{s < 3 ? <Btn variant="primary" onClick={next}>Next</Btn> : <Btn variant="primary" onClick={create}>Create tenant and send invitation</Btn>}<Btn onClick={() => WFGo('WF-42')}>Cancel</Btn></div>
  </AppShell>;
}
WFScreen('WF-43', Screen);
})();
