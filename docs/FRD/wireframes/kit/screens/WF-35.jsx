(function () {
const {useState} = React;
const D0 = [
  {id: 'd1', name: 'Sharma Motors', city: 'Jaipur', code: 'HM-JP-014', active: true, customers: 212},
  {id: 'd2', name: 'Gupta Auto', city: 'Lucknow', code: 'HM-LK-007', active: true, customers: 188},
  {id: 'd3', name: 'Singh Wheels', city: 'Ludhiana', code: 'HM-LD-021', active: true, customers: 164},
  {id: 'd4', name: 'Patel Motors', city: 'Surat', code: 'HM-ST-003', active: true, customers: 150},
  {id: 'd5', name: 'Rao Two-Wheelers', city: 'Pune', code: 'HM-PN-018', active: true, customers: 133},
  {id: 'd6', name: 'Das Automobiles', city: 'Kolkata', code: 'HM-KL-009', active: false, customers: 97}];
// a sample picture that looks like a QR code; it is not a real code
function Qr({seed, size = 200}) {
  const n = 21; let h = 7; for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  const cells = [];
  const finder = (x, y) => (x < 7 && y < 7) || (x > n - 8 && y < 7) || (x < 7 && y > n - 8);
  const fOn = (x, y) => { const a = x < 7 ? x : x - (n - 7), b = y < 7 ? y : y - (n - 7); return a === 0 || a === 6 || b === 0 || b === 6 || (a >= 2 && a <= 4 && b >= 2 && b <= 4); };
  let r = h;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    r = (r * 1103515245 + 12345) >>> 0;
    const on = finder(x, y) ? fOn(x, y) : ((r >>> 16) & 1) === 1;
    if (on) cells.push(<rect key={x + '-' + y} x={x} y={y} width="1" height="1" fill="#1A1A1A"/>);
  }
  return <svg role="img" aria-label={'Sample QR code for ' + seed} width={size} height={size} viewBox={`-1 -1 ${n + 2} ${n + 2}`} style={{background: '#fff', border: '1px solid var(--wf-border)'}}>{cells}</svg>;
}
function Screen() {
  const [list, setList] = useStore('dealerList', D0);
  const [q, setQ] = useState(''); const [city, setCity] = useState('All cities');
  const [view, setView] = useState(null);          // {type: 'add' | 'qr' | 'bulk', row}
  const [name, setName] = useState(''); const [ct, setCt] = useState(''); const [code, setCode] = useState(''); const [err, setErr] = useState({});
  const openAdd = () => { setName(''); setCt(''); setCode(''); setErr({}); setView({type: 'add'}); };
  const add = () => {
    const e = {};
    if (!name.trim()) e.name = 'Enter the dealer name.';
    if (!ct.trim()) e.ct = 'Enter the city.';
    if (!/^[A-Z]{2}-[A-Z]{2}-\d{3}$/.test(code.trim().toUpperCase())) e.code = 'Use the format HM-JP-014 (sample format).';
    else if (list.some(d => d.code === code.trim().toUpperCase())) e.code = 'This dealer code already exists.';
    setErr(e); if (Object.keys(e).length) return;
    const row = {id: 'd' + (list.length + 1) + Date.now() % 1000, name: name.trim(), city: ct.trim(), code: code.trim().toUpperCase(), active: true, customers: 0};
    setList([row].concat(list)); setView({type: 'qr', row}); wfToast('ok', row.name + ' added. Its QR code is ready.');
  };
  const toggle = async d => {
    if (d.active) { const ok = await wfConfirm({title: 'Deactivate ' + d.name + '?', body: 'Customers who scan this dealer\'s QR code will see a message instead of the programme. Existing records stay.', ok: 'Deactivate', danger: true}); if (!ok) return; }
    setList(list.map(x => x.id === d.id ? {...x, active: !x.active} : x)); wfToast('ok', d.name + (d.active ? ' deactivated.' : ' activated.'));
  };
  const cities = ['All cities'].concat(Array.from(new Set(list.map(d => d.city))));
  const rows = list.filter(d => (city === 'All cities' || d.city === city) && (!q || (d.name + d.city + d.code).toLowerCase().includes(q.toLowerCase()))).map(d => ({
    key: d.id, sort: {name: d.name, city: d.city, code: d.code, customers: d.customers}, name: d.name, city: d.city, code: d.code, customers: d.customers,
    status: <Pill tone={d.active ? 'ok' : 'neutral'}>{d.active ? 'Active' : 'Inactive'}</Pill>,
    act: <span style={{display: 'flex', gap: 6, alignItems: 'center'}}><Btn small icon="qr-code" onClick={() => setView({type: 'qr', row: d})}>QR code</Btn>
      <RowMenu items={[{label: 'Customers of this dealer', icon: 'users', onClick: () => WFGo('WF-36')}, {label: d.active ? 'Deactivate' : 'Activate', icon: 'power', danger: d.active, onClick: () => toggle(d)}, {label: 'Edit dealer', icon: 'pencil'}]}/></span>}));
  const row = view && view.row;
  const link = row ? 'https://learn.example.in/start?dealer=' + row.code : '';
  return <AppShell active="WF-35" title="Dealers and QR codes" subtitle="Each dealer has its own QR code (sample dealers)"
    actions={<><Btn icon="upload" onClick={() => setView({type: 'bulk'})}>Bulk upload</Btn><Mark n={4}/><Btn variant="primary" icon="plus" onClick={openAdd}>Add dealer</Btn><Mark n={2}/></>}>
    <FilterBar search="Search dealer, city or code" query={q} onSearch={setQ} filters={[{label: 'City', value: city, options: cities, onChange: setCity}]}/>
    <Panel title={<span>Dealers<Mark n={1}/></span>} pad={false}><DataTable cardTitle="name" cardSub="city" columns={[{key: 'name', label: 'Dealer', sortable: true}, {key: 'city', label: 'City', sortable: true}, {key: 'code', label: 'Dealer code', sortable: true, mono: true},
      {key: 'customers', label: 'Customers', sortable: true, align: 'right'}, {key: 'status', label: 'Status'}, {key: 'act', label: <span>QR code<Mark n={3}/></span>}]} rows={rows} empty="No dealer matches. Clear the search."/></Panel>
    <Ask id="CQ-53"><div style={{font: '500 13px Inter', color: 'var(--wf-muted)'}}>The dealer code format and the dealer list from Hero are not yet received. <Mark n={5} open/></div></Ask>
    <Drawer open={!!view && view.type === 'add'} title="Add dealer" sub="The dealer gets a QR code as soon as it is saved" onClose={() => setView(null)}
      footer={<><Btn onClick={() => setView(null)}>Cancel</Btn><Btn variant="primary" onClick={add}>Save and show QR code</Btn></>}>
      <div style={{display: 'grid', gap: 14}}>
        <Input label="Dealer name" required value={name} onChange={setName} error={err.name} placeholder="Example: Verma Motors"/>
        <Input label="City" required value={ct} onChange={setCt} error={err.ct} placeholder="Example: Indore"/>
        <Input label="Dealer code" required mono value={code} onChange={setCode} error={err.code} hint="Sample format HM-JP-014" placeholder="HM-IN-001"/></div></Drawer>
    <Drawer open={!!view && view.type === 'qr'} title={row ? 'QR code: ' + row.name : ''} sub={row ? row.city + ' · ' + row.code : ''} onClose={() => setView(null)}
      footer={<><Btn icon="printer" onClick={() => wfToast('ok', 'Sent to the printer (sample). The print has the dealer name below the code.')}>Print</Btn><Btn variant="primary" icon="download" onClick={() => wfToast('ok', 'QR code image downloaded (sample).')}>Download</Btn></>}>
      {row && <div style={{display: 'grid', gap: 14, justifyItems: 'center', textAlign: 'center'}}>
        <Qr seed={row.code}/>
        <div style={{font: '700 17px Inter', color: 'var(--wf-heading)'}}>{row.name}, {row.city}</div>
        <div style={{fontFamily: 'var(--wf-font-mono)', fontSize: 13, wordBreak: 'break-all'}}>{link}</div>
        <Note>This is a sample picture, not a working code. The real code opens the programme with this dealer already chosen, on any phone.</Note></div>}</Drawer>
    <Drawer open={!!view && view.type === 'bulk'} title="Bulk upload dealers" sub="Placeholder: not part of the first release" onClose={() => setView(null)} footer={<Btn onClick={() => setView(null)}>Close</Btn>}>
      <div style={{display: 'grid', gap: 14}}>
        <div style={{border: '2px dashed var(--wf-border-strong)', padding: 28, textAlign: 'center', color: 'var(--wf-muted)'}}>Drop a CSV file here<div style={{marginTop: 10}}><Btn onClick={() => wfNotBuilt('Choose a file')}>Choose file</Btn></div></div>
        <a href="#" onClick={e => e.preventDefault()}>Download the CSV template (name, city, dealer code)</a></div></Drawer>
  </AppShell>;
}
WFScreen('WF-35', Screen);
})();
