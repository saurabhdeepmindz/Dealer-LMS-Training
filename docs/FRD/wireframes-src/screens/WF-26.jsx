(function () {
const {useState} = React;
const DEALERS = [['Sharma Motors, Jaipur', 212, 148, 131], ['Gupta Auto, Lucknow', 188, 120, 104], ['Singh Wheels, Ludhiana', 164, 102, 96], ['Patel Motors, Surat', 150, 99, 90], ['Rao Two-Wheelers, Pune', 133, 71, 60], ['Das Automobiles, Kolkata', 97, 40, 31]];
function Screen() {
  const [range, setRange] = useState('Last 30 days');
  return <AppShell active="WF-26" title="Dashboard" subtitle="Programme progress (sample figures)" actions={<Select label="" value={range} options={['Today', 'Last 7 days', 'Last 30 days', 'Programme to date']} onChange={setRange}/>}>
    <Stats items={[{label: 'Registered', value: '1,284', hint: 'customers', onClick: () => WFGo('WF-36')}, {label: 'Learning now', value: '412'}, {label: 'Completed quiz', value: '612'},
      {label: 'Certificates issued', value: '540', onClick: () => WFGo('WF-37')}]}/><Mark n={1}/>
    <Panel title={<span>Progress by dealer<Mark n={3}/></span>} pad={false}>
      <DataTable cardTitle="d" columns={[{key: 'd', label: 'Dealer', sortable: true}, {key: 'r', label: 'Registered', sortable: true}, {key: 'c', label: 'Completed', sortable: true, hide: 'mobile'}, {key: 'p', label: 'Certificates', sortable: true}]}
        rows={DEALERS.map(x => ({key: x[0], sort: {d: x[0], r: x[1], c: x[2], p: x[3]}, d: x[0], r: x[1], c: x[2], p: x[3]}))}/></Panel>
    <Panel title={<span>Assistant answers, {range.toLowerCase()}<Mark n={4}/></span>} right={<a href="#" data-wf-nav="1" onClick={e => { e.preventDefault(); WFGo('WF-32'); }}>See unanswered questions</a>}>
      <div style={{display: 'flex', height: 18, borderRadius: 9, overflow: 'hidden'}}><div style={{width: '91%', background: '#08B44A'}}/><div style={{width: '7%', background: '#E2963C'}}/><div style={{width: '2%', background: '#C00014'}}/></div>
      <div style={{display: 'flex', gap: 18, flexWrap: 'wrap', marginTop: 10, font: '500 13px Inter'}}><span>Approved answers 91%</span><span>Language-model answers 7%</span><span>Not answered 2%</span></div></Panel>
    <Ask id="CQ-09"><div style={{font: '500 13px Inter', color: 'var(--wf-muted)'}}>Figures shown here are our proposal. <Mark n={2} open/></div></Ask>
  </AppShell>;
}
WFScreen('WF-26', Screen);
})();
