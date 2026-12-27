(function () {
const {useState} = React;
function Screen() {
  const [list, setList] = useStore('platTenants', window.PLAT_TENANTS);
  const [hist, setHist] = useStore('platHistory', window.PLAT_HISTORY);
  const [route] = useRoute(); const r = parseRoute(route);
  const t = list.find(x => x.id === r.code) || list[0];
  const h = hist[t.id] || [];
  const change = (state, what, why) => { setList(list.map(x => x.id === t.id ? {...x, state, ...(state === 'Offboarded' ? {customers: 0, dealers: 0} : {})} : x)); setHist({...hist, [t.id]: h.concat([{when: 'Just now', who: 'You (platform administrator)', what, why}])}); };
  const suspend = async () => {
    const why = await wfConfirm({title: 'Suspend ' + t.name + '?', body: 'Sign-in and API access stop at once. Nothing is deleted.', ok: 'Suspend', danger: true, input: {label: 'Reason', placeholder: 'For example: contract not renewed'}});
    if (why === false || why === undefined) return; if (!String(why).trim()) { wfToast('bad', 'A reason is required.'); return; }
    change('Suspended', 'Suspended', String(why).trim()); wfToast('ok', t.name + ' suspended.');
  };
  const reactivate = async () => { if (!(await wfConfirm({title: 'Reactivate ' + t.name + '?', body: 'Service returns and all progress is still there.', ok: 'Reactivate'}))) return; change('Active', 'Reactivated', 'Service restored'); wfToast('ok', t.name + ' is active again.'); };
  const offboard = async () => {
    const why = await wfConfirm({title: 'Offboard ' + t.name + '?', body: 'This removes the tenant\'s customers, progress and keys for good. A record of the offboarding is kept. Type a reason, then confirm with the tenant code on the next step.', ok: 'Continue', danger: true, input: {label: 'Reason', placeholder: 'For example: contract ended'}});
    if (why === false || why === undefined) return; if (!String(why).trim()) { wfToast('bad', 'A reason is required.'); return; }
    const code = await wfConfirm({title: 'Type ' + t.code + ' to confirm', body: 'This cannot be undone.', ok: 'Offboard ' + t.name, danger: true, input: {label: 'Tenant code', placeholder: t.code}});
    if (code === false || code === undefined) return; if (String(code).trim().toUpperCase() !== t.code) { wfToast('bad', 'The code does not match. Nothing was changed.'); return; }
    change('Offboarded', 'Offboarded', String(why).trim()); wfToast('ok', t.name + ' offboarded. Customer data removed.');
  };
  return <AppShell active="WF-42" title={t.name} subtitle={t.programme + ' · ' + t.code} crumbs={<a href="#" data-wf-nav="1" onClick={e => { e.preventDefault(); WFGo('WF-42'); }}>Tenants</a>}
    actions={<>{t.state === 'Active' && <Btn onClick={suspend}>Suspend</Btn>}{t.state === 'Suspended' && <Btn variant="primary" onClick={reactivate}>Reactivate</Btn>}{t.state !== 'Offboarded' && <Btn style={{color: "var(--wf-bad)"}} onClick={offboard}>Offboard</Btn>}<Mark n={2}/></>}>
    {t.state === 'Suspended' && <Note tone="warn">This tenant is suspended. Its dealers and customers see "programme paused". Nothing has been deleted.</Note>}
    {t.state === 'Offboarded' && <Note>This tenant is offboarded. Customer data and keys were removed; only the record below is kept.</Note>}
    <Panel title={<span>Details<Mark n={1}/></span>} right={<Pill tone={platStateTone(t.state)}>{t.state}</Pill>}>
      <KV cols={3} pairs={[['Company', t.name], ['Short code', t.code], ['Programme', t.programme], ['Region', t.region], ['Language', t.lang], ['Created', t.since], ['Primary contact', t.contact], ['Email', t.email], ['Dealers', String(t.dealers)], ['Customers', t.customers.toLocaleString('en-IN')]]}/></Panel>
    <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 16}}>
      <Panel title={<span>Models and avatar<Mark n={3}/></span>}><div style={{fontSize: 14.5, marginBottom: 10}}>{t.engine}</div><Btn small onClick={() => WFGo('WF-45')}>Change mapping</Btn></Panel>
      <Panel title={<span>Limits and usage<Mark n={4}/></span>}><div style={{fontSize: 14.5, marginBottom: 10}}>{t.usage.q[0].toLocaleString('en-IN')} of {t.usage.q[1].toLocaleString('en-IN')} assistant questions this month</div><Btn small onClick={() => WFGo('WF-46')}>See limits and usage</Btn></Panel></div>
    <Panel title={<span>History<Mark n={5}/></span>} sub="Every change of state, with who made it and why" pad={false}>
      <DataTable cardTitle="what" cardSub="when" columns={[{key: 'when', label: 'When'}, {key: 'what', label: 'Change'}, {key: 'who', label: 'By'}, {key: 'why', label: 'Reason'}]} rows={h.map((x, i) => ({key: i, ...x}))} empty="No changes yet."/></Panel>
  </AppShell>;
}
WFScreen('WF-44', Screen);
})();
