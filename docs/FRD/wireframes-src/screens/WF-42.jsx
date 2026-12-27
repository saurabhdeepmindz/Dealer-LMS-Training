(function () {
const {useState} = React;
function Screen() {
  const [list, setList] = useStore('platTenants', window.PLAT_TENANTS);
  const [hist, setHist] = useStore('platHistory', window.PLAT_HISTORY);
  const [q, setQ] = useState(''); const [st, setSt] = useState('All states');
  const count = s => list.filter(t => t.state === s).length;
  const note = (id, what, why) => setHist({...hist, [id]: (hist[id] || []).concat([{when: 'Just now', who: 'You (platform administrator)', what, why}])});
  const suspend = async t => {
    const why = await wfConfirm({title: 'Suspend ' + t.name + '?', body: 'Sign-in and API access stop at once and customers see "programme paused". Nothing is deleted. A reason is required.', ok: 'Suspend', danger: true, input: {label: 'Reason', placeholder: 'For example: contract not renewed'}});
    if (why === false || why === undefined) return;
    if (!String(why).trim()) { wfToast('bad', 'A reason is required to suspend a tenant.'); return; }
    setList(list.map(x => x.id === t.id ? {...x, state: 'Suspended'} : x)); note(t.id, 'Suspended', String(why).trim()); wfToast('ok', t.name + ' suspended.');
  };
  const reactivate = async t => {
    const ok = await wfConfirm({title: 'Reactivate ' + t.name + '?', body: 'Service returns for its dealers and customers. Their progress is still there.', ok: 'Reactivate'});
    if (!ok) return;
    setList(list.map(x => x.id === t.id ? {...x, state: 'Active'} : x)); note(t.id, 'Reactivated', 'Service restored'); wfToast('ok', t.name + ' is active again.');
  };
  const rows = list.filter(t => (st === 'All states' || t.state === st) && (!q || (t.name + t.code + t.programme).toLowerCase().includes(q.toLowerCase()))).map(t => ({
    key: t.id, sort: {name: t.name, code: t.code, customers: t.customers, dealers: t.dealers}, name: <a href="#" data-wf-nav="1" onClick={e => { e.preventDefault(); WFGo('WF-44', {hash: 'view/' + t.id}); }} style={{fontWeight: 600}}>{t.name}</a>,
    code: t.code, programme: t.programme, dealers: t.dealers, customers: t.customers.toLocaleString('en-IN'), state: <Pill tone={platStateTone(t.state)}>{t.state}</Pill>,
    act: <RowMenu items={[{label: 'Open', icon: 'eye', onClick: () => WFGo('WF-44', {hash: 'view/' + t.id})},
      {label: 'Models and avatar', icon: 'bot', onClick: () => WFGo('WF-45')}, {label: 'Limits and usage', icon: 'gauge', onClick: () => WFGo('WF-46')},
      t.state === 'Active' ? {label: 'Suspend', icon: 'pause', danger: true, onClick: () => suspend(t)} : t.state === 'Suspended' ? {label: 'Reactivate', icon: 'play', onClick: () => reactivate(t)} : {label: 'Offboarded (read only)', icon: 'archive'}]}/>}));
  return <AppShell active="WF-42" title="Tenants" subtitle="Every manufacturer on the platform (sample tenants)"
    actions={<><Btn variant="primary" icon="plus" onClick={() => WFGo('WF-43')}>Create a tenant</Btn><Mark n={2}/></>}>
    <Stats items={[{label: 'Active', value: count('Active'), tone: 'ok'}, {label: 'Suspended', value: count('Suspended'), tone: 'warn'}, {label: 'Offboarded', value: count('Offboarded')},
      {label: 'Customers across tenants', value: list.reduce((n, t) => n + t.customers, 0).toLocaleString('en-IN'), note: 'Active and suspended tenants'}]}/>
    <FilterBar search="Search tenant, code or programme" query={q} onSearch={setQ} filters={[{label: 'State', value: st, options: ['All states', 'Active', 'Suspended', 'Offboarded'], onChange: setSt}]}/>
    <Panel title={<span>Tenants<Mark n={1}/></span>} pad={false}><DataTable cardTitle="name" cardSub="programme" columns={[{key: 'name', label: 'Tenant', sortable: true}, {key: 'code', label: 'Code', sortable: true, mono: true}, {key: 'programme', label: 'Programme'},
      {key: 'dealers', label: 'Dealers', sortable: true, align: 'right'}, {key: 'customers', label: 'Customers', sortable: true, align: 'right'}, {key: 'state', label: <span>State<Mark n={3}/></span>}, {key: 'act', label: 'Actions'}]} rows={rows} empty="No tenant matches. Clear the search."/></Panel>
    <Note>Suspend and Reactivate are done here. Offboarding, which removes customer data, is done on the tenant's own page after a second confirmation.<Mark n={4}/></Note>
  </AppShell>;
}
WFScreen('WF-42', Screen);
})();
