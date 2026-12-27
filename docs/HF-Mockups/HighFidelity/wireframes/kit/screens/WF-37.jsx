(function () {
const {useState} = React;
const R0 = [
  {serial: 'SM-2026-000412', name: 'Rahul Verma', dealer: 'Sharma Motors, Jaipur', date: '22 Dec 2026', status: 'Valid'},
  {serial: 'SM-2026-000365', name: 'Sunita Devi', dealer: 'Gupta Auto, Lucknow', date: '21 Dec 2026', status: 'Valid'},
  {serial: 'SM-2026-000317', name: 'Harpreet Kaur', dealer: 'Singh Wheels, Ludhiana', date: '19 Dec 2026', status: 'Valid'},
  {serial: 'SM-2026-000298', name: 'Deepak Joshi', dealer: 'Patel Motors, Surat', date: '18 Dec 2026', status: 'Revoked', reason: 'Issued twice by mistake'},
  {serial: 'SM-2026-000276', name: 'Anjali Rao', dealer: 'Rao Two-Wheelers, Pune', date: '17 Dec 2026', status: 'Valid'},
  {serial: 'SM-2026-000251', name: 'Sourav Banerjee', dealer: 'Das Automobiles, Kolkata', date: '15 Dec 2026', status: 'Valid'}];
function Screen() {
  const [list, setList] = useStore('certList', R0);
  const [q, setQ] = useState(''); const [status, setStatus] = useState('All');
  const revoke = async r => {
    const reason = await wfConfirm({title: 'Revoke certificate ' + r.serial + '?', body: 'The public check page will say this certificate is not valid. The customer is not notified automatically.', ok: 'Revoke', danger: true, input: {label: 'Reason (required)', placeholder: 'Example: issued by mistake'}});
    if (reason === false) return;
    if (!String(reason).trim()) { wfToast('bad', 'A reason is needed to revoke a certificate.'); return; }
    setList(list.map(x => x.serial === r.serial ? {...x, status: 'Revoked', reason: String(reason).trim()} : x)); wfToast('ok', r.serial + ' revoked.');
  };
  const rows = list.filter(r => (status === 'All' || r.status === status) && (!q || (r.serial + r.name).toLowerCase().includes(q.toLowerCase()))).map(r => ({
    key: r.serial, sort: {serial: r.serial, name: r.name, dealer: r.dealer, date: r.serial}, serial: r.serial, name: r.name, dealer: r.dealer, date: r.date,
    status: <span><Pill tone={r.status === 'Valid' ? 'ok' : 'bad'}>{r.status}</Pill>{r.reason && <div style={{fontSize: 12, color: 'var(--wf-muted)', marginTop: 3}}>{r.reason}</div>}</span>,
    act: <span style={{display: 'flex', gap: 6, alignItems: 'center'}}><Btn small onClick={() => WFGo('WF-24')}>Verify</Btn>
      <RowMenu items={[{label: 'View customer', icon: 'user', onClick: () => WFGo('WF-36')}, r.status === 'Valid' ? {label: 'Revoke', icon: 'ban', danger: true, onClick: () => revoke(r)} : null]}/></span>}));
  const valid = list.filter(r => r.status === 'Valid').length;
  return <AppShell active="WF-37" title="Certificates register" subtitle={'Every "Safety Ready" certificate issued (sample content)'}
    actions={<Btn icon="download" onClick={() => wfToast('ok', 'Register exported as a spreadsheet (sample).')}>Export</Btn>}>
    <Stats items={[{label: 'Issued', value: list.length, onClick: () => setStatus('All'), hint: 'Show all'}, {label: 'Valid', value: valid, tone: 'ok', onClick: () => setStatus('Valid'), hint: 'Show valid'}, {label: 'Revoked', value: list.length - valid, tone: 'bad', onClick: () => setStatus('Revoked'), hint: 'Show revoked'}]}/>
    <FilterBar search="Search serial number or name" query={q} onSearch={setQ} filters={[{label: 'Status', value: status, options: ['All', 'Valid', 'Revoked'], onChange: setStatus}]}/>
    <Panel title={<span>Certificates<Mark n={1}/></span>} pad={false}>
      <DataTable cardTitle="serial" cardSub="name" pageSize={8} columns={[{key: 'serial', label: 'Serial number', sortable: true, mono: true}, {key: 'name', label: 'Name', sortable: true}, {key: 'dealer', label: 'Dealer', sortable: true, hide: 'tablet'},
        {key: 'date', label: 'Date issued', sortable: true}, {key: 'status', label: <span>Status<Mark n={2}/></span>}, {key: 'act', label: <span>Actions<Mark n={3}/><Mark n={4}/></span>}]} rows={rows} empty="No certificate matches. Clear the filters."/></Panel>
    <Ask id="CQ-55"><div style={{font: '500 13px Inter', color: 'var(--wf-muted)'}}>Revoking is our proposal. Who may revoke and for which reasons is not agreed. <Mark n={5} open/></div></Ask>
  </AppShell>;
}
WFScreen('WF-37', Screen);
})();
