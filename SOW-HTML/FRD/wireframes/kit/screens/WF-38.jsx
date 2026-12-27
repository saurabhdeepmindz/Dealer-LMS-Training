(function () {
const {useState} = React;
const DATA = {
  'This month': [['Assistant questions', 4120, 5000, 'questions'], ['Language-model calls', 340, 1000, 'calls'], ['Speech minutes', 1980, 3000, 'minutes']],
  'Last month': [['Assistant questions', 3350, 5000, 'questions'], ['Language-model calls', 810, 1000, 'calls'], ['Speech minutes', 2400, 3000, 'minutes']]};
const fmt = n => n.toLocaleString('en-IN');
function Bar({used, limit}) {
  const p = Math.round(used / limit * 100); const c = p >= 100 ? 'var(--wf-bad)' : p >= 80 ? 'var(--wf-warn)' : 'var(--wf-ok)';
  return <div role="progressbar" aria-valuenow={p} aria-valuemin="0" aria-valuemax="100" style={{height: 14, background: 'var(--wf-sunken)', border: '1px solid var(--wf-border)'}}><div style={{width: Math.min(p, 100) + '%', height: '100%', background: c}}/></div>;
}
function Screen() {
  const [period, setPeriod] = useState('This month');
  const [drawer, setDrawer] = useState(false);
  const [what, setWhat] = useState('Assistant questions'); const [want, setWant] = useState(''); const [why, setWhy] = useState(''); const [err, setErr] = useState({});
  const rows = DATA[period];
  const warn = rows.filter(r => r[1] / r[2] >= 0.8);
  const openReq = (w) => { setWhat(w || 'Assistant questions'); setWant(''); setWhy(''); setErr({}); setDrawer(true); };
  const send = () => {
    const e = {};
    if (!/^\d+$/.test(want.trim()) || Number(want) <= 0) e.want = 'Enter the new limit as a number.';
    if (why.trim().length < 5) e.why = 'Say briefly why you need it.';
    setErr(e); if (Object.keys(e).length) return;
    setDrawer(false); wfToast('ok', 'Request sent to the platform owner. You will get a reply by email.');
  };
  return <AppShell active="WF-38" title="Usage and limits" subtitle="What the programme has used against the limits for your tenant (sample figures)"
    actions={<><Select label="" value={period} options={Object.keys(DATA)} onChange={setPeriod}/><Mark n={4}/><Btn variant="primary" onClick={() => openReq()}>Request a change</Btn><Mark n={3}/></>}>
    {warn.length > 0 && <Note tone="warn">{warn.map(r => r[0]).join(' and ')} {warn.length > 1 ? 'have' : 'has'} passed 80% of the limit. <Mark n={2}/></Note>}
    <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 16}}>
      {rows.map((r, i) => { const p = Math.round(r[1] / r[2] * 100);
        return <Panel key={r[0]} title={<span>{r[0]}{i === 0 && <Mark n={1}/>}</span>} right={<Pill tone={p >= 100 ? 'bad' : p >= 80 ? 'warn' : 'ok'}>{p >= 100 ? 'Limit reached' : p >= 80 ? 'Over 80%' : 'Within limit'}</Pill>}>
          <div style={{font: '700 26px/1.2 Inter', color: 'var(--wf-heading)'}}>{fmt(r[1])} <span style={{fontSize: 14, fontWeight: 500, color: 'var(--wf-muted)'}}>of {fmt(r[2])} {r[3]}</span></div>
          <div style={{margin: '10px 0 6px'}}><Bar used={r[1]} limit={r[2]}/></div>
          <div style={{display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--wf-muted)'}}><span>{p}% used</span><span>{fmt(r[2] - r[1] > 0 ? r[2] - r[1] : 0)} left</span></div>
          <div style={{marginTop: 10}}><Btn small onClick={() => openReq(r[0])}>Ask for more</Btn></div></Panel>; })}</div>
    <Ask id="CQ-56"><Note>Limits are set by the platform owner, so you can see them but not change them. If a limit is reached, the assistant keeps answering from approved content only; this is our proposal. <Mark n={5} open/></Note></Ask>
    <Drawer open={drawer} title="Request a change to a limit" sub="Goes to the platform owner" onClose={() => setDrawer(false)} footer={<><Btn onClick={() => setDrawer(false)}>Cancel</Btn><Btn variant="primary" onClick={send}>Send request</Btn></>}>
      <div style={{display: 'grid', gap: 14}}>
        <Select label="Which limit" value={what} options={rows.map(r => r[0])} onChange={setWhat}/>
        <Input label="New limit you need" required type="number" value={want} onChange={v => { setWant(v); setErr({...err, want: undefined}); }} error={err.want} hint={'Now: ' + fmt((rows.find(r => r[0] === what) || [0, 0, 0])[2])}/>
        <TextArea label="Why do you need it" required rows={4} value={why} onChange={v => { setWhy(v); setErr({...err, why: undefined}); }}/>
        {err.why && <span style={{fontSize: 12.5, color: 'var(--wf-bad)'}}>{err.why}</span>}</div></Drawer>
  </AppShell>;
}
WFScreen('WF-38', Screen);
})();
