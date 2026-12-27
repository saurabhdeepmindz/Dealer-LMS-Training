(function () {
const {useState} = React;
const fmt = n => n.toLocaleString('en-IN');
const NAMES = {q: 'Assistant questions', lm: 'Language-model calls', sp: 'Speech minutes'};
function Bar({used, limit}) {
  const p = limit ? Math.round(used / limit * 100) : 0; const c = p >= 100 ? 'var(--wf-bad)' : p >= 80 ? 'var(--wf-warn)' : 'var(--wf-ok)';
  return <div role="progressbar" aria-valuenow={p} aria-valuemin="0" aria-valuemax="100" style={{height: 10, background: 'var(--wf-sunken)', border: '1px solid var(--wf-border)', minWidth: 90}}><div style={{width: Math.min(p, 100) + '%', height: '100%', background: c}}/></div>;
}
function Screen() {
  const [list, setList] = useStore('platTenants', window.PLAT_TENANTS);
  const [period, setPeriod] = useState('This month'); const [q, setQ] = useState('');
  const [tid, setTid] = useState(null); const [f, setF] = useState(null); const [err, setErr] = useState({});
  const t = list.find(x => x.id === tid);
  const open = x => { setTid(x.id); setErr({}); setF({q: String(x.usage.q[1]), lm: String(x.usage.lm[1]), sp: String(x.usage.sp[1]), voice: String(x.voice), fallback: x.fallback, whatsapp: x.whatsapp, api: x.api}); };
  const save = () => {
    const e = {};
    ['q', 'lm', 'sp'].forEach(k => { if (!/^\d+$/.test(f[k])) e[k] = 'Enter a whole number (0 means none).'; });
    const v = Number(f.voice); if (!Number.isInteger(v) || v < 30 || v > 1800) e.voice = 'Enter seconds from 30 to 1800.';
    setErr(e); if (Object.keys(e).length) return;
    setList(list.map(x => x.id === t.id ? {...x, voice: v, fallback: f.fallback, whatsapp: f.whatsapp, api: f.api, usage: {q: [x.usage.q[0], Number(f.q)], lm: [x.usage.lm[0], Number(f.lm)], sp: [x.usage.sp[0], Number(f.sp)]}} : x));
    setTid(null); wfToast('ok', 'Limits and switches saved for ' + t.name + '.');
  };
  const pct = (u, l) => l ? Math.round(u / l * 100) : 0;
  const cell = k => x => { const [u, l] = x.usage[k]; return l ? <div><div style={{fontSize: 13}}>{fmt(u)} of {fmt(l)} ({pct(u, l)}%)</div><Bar used={u} limit={l}/></div> : <span style={{color: 'var(--wf-muted)'}}>{u ? fmt(u) + ' (no limit set)' : 'Off'}</span>; };
  const act = list.filter(x => x.state !== 'Offboarded');
  const near = act.filter(x => ['q', 'lm', 'sp'].some(k => x.usage[k][1] && pct(x.usage[k][0], x.usage[k][1]) >= 80));
  const rows = act.filter(x => !q || (x.name + x.code).toLowerCase().includes(q.toLowerCase())).map(x => ({key: x.id, sort: {name: x.name}, name: <span><b>{x.name}</b> <Pill tone={platStateTone(x.state)}>{x.state}</Pill></span>,
    q: cell('q')(x), lm: cell('lm')(x), sp: cell('sp')(x), act: <Btn small onClick={() => open(x)}>Set limits</Btn>}));
  return <AppShell active="WF-46" title="Limits and usage" subtitle="What each tenant has used against its limits (sample figures)"
    actions={<><Select label="" value={period} options={['This month', 'Last month']} onChange={setPeriod}/><Btn icon="download" onClick={() => wfToast('ok', 'Usage for ' + period.toLowerCase() + ' exported (sample).')}>Export</Btn><Mark n={4}/></>}>
    {near.length > 0 && <Note tone="warn">{near.map(x => x.name).join(' and ')} {near.length > 1 ? 'have' : 'has'} passed 80% of a limit. The tenant administrators are warned at 80%.<Mark n={2}/></Note>}
    <FilterBar search="Search tenant" query={q} onSearch={setQ} filters={[]}/>
    <Panel title={<span>All tenants · {period}<Mark n={1}/></span>} pad={false}>
      <DataTable cardTitle="name" columns={[{key: 'name', label: 'Tenant', sortable: true}, {key: 'q', label: 'Assistant questions'}, {key: 'lm', label: 'Language-model calls'}, {key: 'sp', label: 'Speech minutes'}, {key: 'act', label: <span>Limits<Mark n={3}/></span>}]} rows={rows} empty="No tenant matches."/></Panel>
    <Note>At a limit the capability stops with a clear message to the customer; the assistant keeps answering from approved content only. Invoicing is outside the platform.<Mark n={5}/></Note>
    <Drawer open={!!t} title={t ? 'Limits for ' + t.name : ''} sub="Monthly limits and switches" onClose={() => setTid(null)} footer={<><Btn onClick={() => setTid(null)}>Cancel</Btn><Btn variant="primary" onClick={save}>Save</Btn></>}>
      {f && <div style={{display: 'grid', gap: 14}}>
        <Input label="Assistant questions per month" type="number" value={f.q} onChange={v => setF({...f, q: v})} error={err.q}/>
        <Input label="Language-model calls per month" type="number" value={f.lm} onChange={v => setF({...f, lm: v})} error={err.lm}/>
        <Input label="Speech minutes per month" type="number" value={f.sp} onChange={v => setF({...f, sp: v})} error={err.sp}/>
        <Input label="Voice conversation length (seconds)" type="number" value={f.voice} onChange={v => setF({...f, voice: v})} error={err.voice} hint="Platform default is 300 seconds (5 minutes)."/>
        <Toggle on={f.fallback} onChange={v => setF({...f, fallback: v})} label="Language-model fallback for the assistant"/>
        <Toggle on={f.whatsapp} onChange={v => setF({...f, whatsapp: v})} label="WhatsApp sharing"/>
        <Toggle on={f.api} onChange={v => setF({...f, api: v})} label="Public API access"/></div>}</Drawer>
  </AppShell>;
}
WFScreen('WF-46', Screen);
})();
