(function () {
const {useState} = React;
const DEALERS = ['Sharma Motors, Jaipur', 'Gupta Auto, Lucknow', 'Singh Wheels, Ludhiana', 'Patel Motors, Surat', 'Rao Two-Wheelers, Pune', 'Das Automobiles, Kolkata'];
const STAGES = ['Awareness', 'Education', 'Assessment', 'Completed'];
const C0 = [
  {id: 'C-100412', name: 'Rahul Verma', mobile: '9812340412', dealer: DEALERS[0], stage: 'Completed', quiz: 9, cert: 'SM-2026-000412', date: '22 Dec 2026'},
  {id: 'C-100388', name: 'Priya Nair', mobile: '9845120388', dealer: DEALERS[3], stage: 'Assessment', quiz: null, cert: null, date: '23 Dec 2026'},
  {id: 'C-100371', name: 'Amit Singh', mobile: '9988770371', dealer: DEALERS[2], stage: 'Education', quiz: null, cert: null, date: '23 Dec 2026'},
  {id: 'C-100365', name: 'Sunita Devi', mobile: '9415560365', dealer: DEALERS[1], stage: 'Completed', quiz: 8, cert: 'SM-2026-000365', date: '21 Dec 2026'},
  {id: 'C-100350', name: 'Kiran Patil', mobile: '9822210350', dealer: DEALERS[4], stage: 'Awareness', quiz: null, cert: null, date: '24 Dec 2026'},
  {id: 'C-100341', name: 'Mohit Das', mobile: '9830030341', dealer: DEALERS[5], stage: 'Assessment', quiz: 5, cert: null, date: '20 Dec 2026'},
  {id: 'C-100329', name: 'Neha Gupta', mobile: '9936660329', dealer: DEALERS[1], stage: 'Education', quiz: null, cert: null, date: '24 Dec 2026'},
  {id: 'C-100317', name: 'Harpreet Kaur', mobile: '9876540317', dealer: DEALERS[2], stage: 'Completed', quiz: 10, cert: 'SM-2026-000317', date: '19 Dec 2026'}];
const mask = m => '+91 ******' + String(m).slice(-4);
const pct = s => ({Awareness: 15, Education: 45, Assessment: 75, Completed: 100})[s];
const tone = s => s === 'Completed' ? 'ok' : s === 'Awareness' ? 'neutral' : 'info';
function Screen() {
  const [base] = useStore('customerList', C0);
  const [cust] = useStore('cust', {name: '', mobile: ''});
  const list = cust && cust.name ? [{id: 'C-100430', name: cust.name, mobile: cust.mobile || '0000000000', dealer: DEALERS[0], stage: 'Awareness', quiz: null, cert: null, date: 'Today'}].concat(base) : base;
  const [q, setQ] = useState(''); const [dealer, setDealer] = useState('All dealers'); const [stage, setStage] = useState('All stages');
  const [open, setOpen] = useState(null);
  const rows = list.filter(c => (dealer === 'All dealers' || c.dealer === dealer) && (stage === 'All stages' || c.stage === stage) && (!q || (c.name + c.id).toLowerCase().includes(q.toLowerCase()))).map(c => ({
    key: c.id, c, sort: {name: c.name, dealer: c.dealer, progress: pct(c.stage), date: c.id}, name: c.name, id: c.id, dealer: c.dealer, mobile: mask(c.mobile), date: c.date,
    stage: <Pill tone={tone(c.stage)}>{c.stage}</Pill>,
    progress: <span style={{display: 'inline-flex', alignItems: 'center', gap: 8}}><span style={{display: 'inline-block', width: 80, height: 8, background: 'var(--wf-sunken)'}}><span style={{display: 'block', width: pct(c.stage) + '%', height: 8, background: 'var(--wf-primary)'}}/></span>{pct(c.stage)}%</span>}));
  const c = open;
  const st = i => c ? (STAGES.indexOf(c.stage) > i ? 'Done' : STAGES.indexOf(c.stage) === i ? 'In progress' : 'Not started') : '';
  const stp = s => <Pill tone={s === 'Done' ? 'ok' : s === 'In progress' ? 'info' : 'neutral'}>{s}</Pill>;
  return <AppShell active="WF-36" title="Customers and progress" subtitle="Who registered and where each one is (sample customers)"
    actions={<Btn icon="download" onClick={() => wfToast('ok', 'List exported as a spreadsheet (sample).')}>Export</Btn>}>
    <FilterBar search="Search name or customer ID" query={q} onSearch={setQ} count={(dealer !== 'All dealers') + (stage !== 'All stages')}
      filters={[{label: 'Dealer', value: dealer, options: ['All dealers'].concat(DEALERS), onChange: setDealer}, {label: 'Stage', value: stage, options: ['All stages'].concat(STAGES), onChange: setStage}]}/>
    <Panel title={<span>Customers ({rows.length})<Mark n={1}/></span>} pad={false}>
      <DataTable cardTitle="name" cardSub="id" pageSize={6} onRow={r => setOpen(r.c)} columns={[{key: 'name', label: 'Name', sortable: true}, {key: 'id', label: 'Customer ID', mono: true, hide: 'tablet'}, {key: 'mobile', label: <span>Mobile<Mark n={2}/></span>, mono: true, hide: 'mobile'},
        {key: 'dealer', label: 'Dealer', sortable: true, hide: 'tablet'}, {key: 'stage', label: <span>Stage<Mark n={3}/></span>}, {key: 'progress', label: 'Progress', sortable: true}, {key: 'date', label: 'Registered'}]} rows={rows} empty="No customer matches these filters."/></Panel>
    <Ask id="CQ-54"><div style={{font: '500 13px Inter', color: 'var(--wf-muted)'}}>Whether staff may ever see the full mobile number is not agreed. <Mark n={5} open/></div></Ask>
    <Drawer open={!!c} title={c ? c.name : ''} sub={c ? 'Customer ' + c.id : ''} onClose={() => setOpen(null)} footer={<Btn onClick={() => setOpen(null)}>Close</Btn>}>
      {c && <div style={{display: 'grid', gap: 16}}>
        <KV cols={2} pairs={[['Name', c.name], ['Mobile (masked)', mask(c.mobile), true], ['Dealer', c.dealer], ['Registered', c.date]]}/>
        <div><div style={{font: '700 15px Inter', marginBottom: 8}}>Stages<Mark n={4}/></div>
          {['Awareness', 'Education', 'Assessment'].map((s, i) => <div key={s} style={{display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--wf-border-soft)'}}><span>{i + 1}. {s}</span>{stp(st(i))}</div>)}</div>
        <KV cols={2} pairs={[['Quiz score', c.quiz == null ? 'Not taken' : c.quiz + ' out of 10'], ['Certificate', c.cert ? c.cert : 'Not issued', true]]}/>
        {c.cert && <div style={{display: 'flex', gap: 8, flexWrap: 'wrap'}}><Btn onClick={() => { setOpen(null); WFGo('WF-37'); }}>See in certificates register</Btn><Btn onClick={() => { setOpen(null); WFGo('WF-24'); }}>Public check page</Btn></div>}
        <Note>The full mobile number is not shown to staff. Customers can ask for their data to be deleted.</Note></div>}</Drawer>
  </AppShell>;
}
WFScreen('WF-36', Screen);
})();
