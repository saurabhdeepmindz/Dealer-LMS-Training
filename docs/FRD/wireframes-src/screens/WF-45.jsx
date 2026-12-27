(function () {
const {useState} = React;
function Screen() {
  const [list, setList] = useStore('platTenants', window.PLAT_TENANTS);
  const [def, setDef] = useStore('platDefaults', window.PLAT_DEFAULTS);
  const [d, setD] = useState(def); const [err, setErr] = useState({});
  const [tid, setTid] = useState(null); const [use, setUse] = useState('default');
  const dirty = JSON.stringify(d) !== JSON.stringify(def);
  const save = () => {
    const secs = Number(d.voice);
    if (!Number.isInteger(secs) || secs < 30 || secs > 1800) { setErr({voice: 'Enter seconds from 30 to 1800.'}); wfToast('bad', 'Some settings need a change.'); return; }
    setErr({}); setDef(d); wfToast('ok', 'Platform defaults saved. Tenants on the default set use them from their next session.');
  };
  const open = t => { setTid(t.id); setUse(t.map); };
  const t = list.find(x => x.id === tid);
  const apply = () => { setList(list.map(x => x.id === t.id ? {...x, map: use, engine: use === 'default' ? 'Platform default' : 'Own set'} : x)); setTid(null); wfToast('ok', t.name + ' now uses ' + (use === 'default' ? 'the platform default set.' : 'its own set.')); };
  const rows = list.filter(x => x.state !== 'Offboarded').map(x => ({key: x.id, sort: {name: x.name}, name: x.name, set: <Pill tone={x.map === 'default' ? 'neutral' : 'ok'}>{x.map === 'default' ? 'Platform default' : 'Own set'}</Pill>,
    voice: Math.round(x.voice / 60 * 10) / 10 + ' min', act: <Btn small onClick={() => open(x)}>Change</Btn>}));
  return <AppShell active="WF-45" title="Models and avatar" subtitle="The set every tenant uses unless it is mapped to its own"
    actions={<><Btn disabled={!dirty} onClick={() => { setD(def); setErr({}); }}>Discard changes</Btn><Btn variant="primary" disabled={!dirty} onClick={save}>Save defaults</Btn><Mark n={3}/></>}>
    {dirty && <Note tone="warn">You have unsaved changes.</Note>}
    <Panel title={<span>Platform default set<Mark n={1}/></span>} sub="Chosen from the catalogue of engines, speech services and avatars">
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))', gap: 16}}>
        <Select label="Answer engine" value={d.answer} options={PLAT_CATALOGUE.answer} onChange={v => setD({...d, answer: v})}/>
        <Select label="Speech to text (customer speaks)" value={d.speechIn} options={PLAT_CATALOGUE.speechIn} onChange={v => setD({...d, speechIn: v})}/>
        <Select label="Text to speech (assistant speaks)" value={d.speechOut} options={PLAT_CATALOGUE.speechOut} onChange={v => setD({...d, speechOut: v})}/>
        <Select label="Avatar" value={d.avatar} options={PLAT_CATALOGUE.avatar} onChange={v => setD({...d, avatar: v})}/>
        <Input label="Voice conversation length (seconds)" mark={<Mark n={2}/>} type="number" value={d.voice} onChange={v => setD({...d, voice: v})} error={err.voice} hint={'Default 300 seconds (5 minutes). A tenant can set its own.'}/></div>
      <div style={{fontSize: 13, color: 'var(--wf-muted)', marginTop: 10}}>Whatever the set, the assistant answers only from the tenant's approved content, says it is an AI and always shows subtitles.</div></Panel>
    <Panel title={<span>Tenants<Mark n={4}/></span>} sub="Each tenant uses the default set or its own" pad={false}>
      <DataTable cardTitle="name" cardSub="set" columns={[{key: 'name', label: 'Tenant', sortable: true}, {key: 'set', label: 'Models and avatar'}, {key: 'voice', label: 'Voice length'}, {key: 'act', label: 'Mapping'}]} rows={rows} empty="No active tenant."/></Panel>
    <Drawer open={!!t} title={t ? 'Mapping for ' + t.name : ''} sub="Takes effect from the tenant's next session" onClose={() => setTid(null)} footer={<><Btn onClick={() => setTid(null)}>Cancel</Btn><Btn variant="primary" onClick={apply}>Apply</Btn></>}>
      <div style={{display: 'grid', gap: 14}}>
        <Select label="Use" value={use} onChange={setUse} options={[{value: 'default', label: 'Platform default set'}, {value: 'own', label: 'This tenant\'s own set'}]}/>
        {use === 'own' && <Note>The tenant's own engines, speech services and avatar are picked from the catalogue and its own keys are stored in the secrets store. The pick list is not drawn here.<Mark n={5}/></Note>}
        {use === 'default' && <Note>{d.answer}. {d.avatar}. Voice length {Math.round(d.voice / 60 * 10) / 10} minutes unless the tenant sets its own.</Note>}</div></Drawer>
  </AppShell>;
}
WFScreen('WF-45', Screen);
})();
